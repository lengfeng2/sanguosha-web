import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import type { General, Player, GameState, Card } from '@/types'
import { generals } from '@/data/generals'
import { deck, drawCards } from '@/data/cards'
import { v4 as uuidv4 } from 'uuid'

const STORAGE_KEY = 'sanguosha-custom-generals'

const loadCustomGenerals = (): General[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      return JSON.parse(stored)
    }
  } catch (e) {
    console.error('Failed to load custom generals:', e)
  }
  return []
}

const saveCustomGenerals = (generals: General[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(generals))
  } catch (e) {
    console.error('Failed to save custom generals:', e)
  }
}

export const useGameStore = defineStore('game', () => {
  const gameState = ref<GameState>({
    phase: 'idle',
    currentPlayerId: null,
    turnPhase: '准备',
    players: [],
    selectedCard: null,
    selectedTarget: null,
    deck: [...deck],
    discardPile: [],
    winner: null
  })

  const selectedGeneral = ref<General | null>(null)
  const customGenerals = ref<General[]>(loadCustomGenerals())

  watch(customGenerals, (newValue) => {
    saveCustomGenerals(newValue)
  }, { deep: true })

  const currentPlayer = computed(() => {
    return gameState.value.players.find(p => p.id === gameState.value.currentPlayerId) || null
  })

  const playerHandsCount = computed(() => {
    return gameState.value.players.map(p => ({
      id: p.id,
      count: p.handCards.length
    }))
  })

  const startNewGame = (playerGeneral: General) => {
    gameState.value.phase = 'selecting'
    selectedGeneral.value = playerGeneral
    initializePlayers(playerGeneral)
  }

  const initializePlayers = (playerGeneral: General) => {
    const aiGenerals = generals.filter(g => g.id !== playerGeneral.id)
    
    const positions: Player['position'][] = ['bottom', 'top', 'left', 'right']
    
    gameState.value.players = [
      {
        id: uuidv4(),
        name: '玩家',
        general: { ...playerGeneral },
        handCards: [],
        equipmentCards: [],
        judgeCards: [],
        isCurrentTurn: false,
        position: 'bottom',
        isAI: false
      }
    ]

    const shuffledGenerals = [...aiGenerals].sort(() => Math.random() - 0.5)
    
    for (let i = 0; i < 3 && i < shuffledGenerals.length; i++) {
      gameState.value.players.push({
        id: uuidv4(),
        name: `AI-${i + 1}`,
        general: { ...shuffledGenerals[i] },
        handCards: [],
        equipmentCards: [],
        judgeCards: [],
        isCurrentTurn: false,
        position: positions[i + 1],
        isAI: true
      })
    }

    gameState.value.phase = 'playing'
    gameState.value.currentPlayerId = gameState.value.players[0].id
    gameState.value.players[0].isCurrentTurn = true

    dealInitialCards()
    startPlayerTurn()
  }

  const dealInitialCards = () => {
    gameState.value.players.forEach(player => {
      if (player.general) {
        const cardCount = player.general.maxHealth
        player.handCards = drawCards(cardCount)
      }
    })
  }

  const startPlayerTurn = () => {
    const player = currentPlayer.value
    if (!player) return

    gameState.value.turnPhase = '准备'

    setTimeout(() => {
      gameState.value.turnPhase = '判定'
    }, 500)

    setTimeout(() => {
      gameState.value.turnPhase = '摸牌'
      player.handCards.push(...drawCards(2))
    }, 1000)

    setTimeout(() => {
      gameState.value.turnPhase = '出牌'
    }, 1500)
  }

  const playCard = (card: Card, targetPlayer?: Player) => {
    const player = currentPlayer.value
    if (!player || gameState.value.turnPhase !== '出牌') return

    const cardIndex = player.handCards.findIndex(c => c.id === card.id)
    if (cardIndex === -1) return

    player.handCards.splice(cardIndex, 1)
    gameState.value.discardPile.push(card)

    executeCardEffect(card, player, targetPlayer)
  }

  const executeCardEffect = (card: Card, player: Player, targetPlayer?: Player) => {
    if (!card.effect) return

    switch (card.effect.type) {
      case 'damage':
        if (targetPlayer && targetPlayer.general) {
          targetPlayer.general.currentHealth -= card.effect.value || 1
          checkDeath(targetPlayer)
        }
        break
      case 'heal':
        if (player.general) {
          player.general.currentHealth = Math.min(
            player.general.currentHealth + (card.effect.value || 1),
            player.general.maxHealth
          )
        }
        break
      case 'draw':
        player.handCards.push(...drawCards(card.effect.value || 0))
        break
      case 'discard':
        if (targetPlayer && targetPlayer.handCards.length > 0) {
          targetPlayer.handCards.pop()
        }
        break
    }
  }

  const checkDeath = (player: Player) => {
    if (!player.general) return
    
    if (player.general.currentHealth <= 0) {
      const hasPeach = player.handCards.some(c => c.name === '桃')
      if (hasPeach) {
        const peachIndex = player.handCards.findIndex(c => c.name === '桃')
        player.handCards.splice(peachIndex, 1)
        player.general.currentHealth = 1
      } else {
        const alivePlayers = gameState.value.players.filter(p => 
          p.general && p.general.currentHealth > 0
        )
        
        if (alivePlayers.length === 1) {
          gameState.value.phase = 'ended'
          gameState.value.winner = alivePlayers[0].id
        }
      }
    }
  }

  const endTurn = () => {
    const player = currentPlayer.value
    if (!player) return

    gameState.value.turnPhase = '弃牌'
    
    if (player.general && player.handCards.length > player.general.currentHealth) {
      const cardsToDiscard = player.handCards.splice(
        player.general.currentHealth,
        player.handCards.length - player.general.currentHealth
      )
      gameState.value.discardPile.push(...cardsToDiscard)
    }

    gameState.value.turnPhase = '结束'

    setTimeout(() => {
      nextPlayer()
    }, 1000)
  }

  const nextPlayer = () => {
    const currentIndex = gameState.value.players.findIndex(
      p => p.id === gameState.value.currentPlayerId
    )
    
    let nextIndex = (currentIndex + 1) % gameState.value.players.length
    let attempts = 0
    
    while (attempts < gameState.value.players.length) {
      const nextPlayer = gameState.value.players[nextIndex]
      if (nextPlayer.general && nextPlayer.general.currentHealth > 0) {
        gameState.value.players[currentIndex].isCurrentTurn = false
        gameState.value.currentPlayerId = nextPlayer.id
        nextPlayer.isCurrentTurn = true
        
        startPlayerTurn()
        
        if (nextPlayer.isAI) {
          simulateAITurn(nextPlayer)
        }
        return
      }
      nextIndex = (nextIndex + 1) % gameState.value.players.length
      attempts++
    }
  }

  const simulateAITurn = (aiPlayer: Player) => {
    setTimeout(() => {
      if (aiPlayer.handCards.length > 0) {
        const killCard = aiPlayer.handCards.find(c => c.name === '杀')
        if (killCard) {
          const targetPlayer = gameState.value.players.find(
            p => !p.isAI && p.general && p.general.currentHealth > 0
          )
          if (targetPlayer) {
            playCard(killCard, targetPlayer)
          }
        }
      }
      
      setTimeout(() => {
        endTurn()
      }, 2000)
    }, 1500)
  }

  const useSkill = (skillId: string, targetPlayer?: Player) => {
    const player = currentPlayer.value
    if (!player || !player.general) return

    const skill = player.general.skills.find(s => s.id === skillId)
    if (!skill || skill.type !== '主动') return

    if (skill.cost && player.handCards.length < skill.cost) {
      return
    }

    if (skill.cost) {
      for (let i = 0; i < skill.cost; i++) {
        const card = player.handCards.pop()
        if (card) gameState.value.discardPile.push(card)
      }
    }

    executeSkillEffect(skill.effect, player, targetPlayer)
  }

  const executeSkillEffect = (effect: { type: string; value?: number; target: string }, player: Player, targetPlayer?: Player) => {
    switch (effect.type) {
      case 'damage':
        if (targetPlayer && targetPlayer.general) {
          targetPlayer.general.currentHealth -= effect.value || 1
          checkDeath(targetPlayer)
        }
        break
      case 'heal':
        if (player.general) {
          player.general.currentHealth = Math.min(
            player.general.currentHealth + (effect.value || 1),
            player.general.maxHealth
          )
        }
        break
      case 'draw':
        player.handCards.push(...drawCards(effect.value || 0))
        break
    }
  }

  const addCustomGeneral = (general: General) => {
    customGenerals.value.push({
      ...general,
      isCustom: true
    })
  }

  const removeCustomGeneral = (generalId: string) => {
    const index = customGenerals.value.findIndex(g => g.id === generalId)
    if (index !== -1) {
      customGenerals.value.splice(index, 1)
    }
  }

  const resetGame = () => {
    gameState.value = {
      phase: 'idle',
      currentPlayerId: null,
      turnPhase: '准备',
      players: [],
      selectedCard: null,
      selectedTarget: null,
      deck: [...deck],
      discardPile: [],
      winner: null
    }
    selectedGeneral.value = null
  }

  return {
    gameState,
    selectedGeneral,
    customGenerals,
    currentPlayer,
    playerHandsCount,
    startNewGame,
    playCard,
    endTurn,
    useSkill,
    addCustomGeneral,
    removeCustomGeneral,
    resetGame
  }
})
