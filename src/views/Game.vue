<template>
  <div class="game-page">
    <div class="game-header">
      <div class="game-info">
        <h2 class="game-title">三国杀</h2>
        <div class="game-phase">
          <span class="phase-label">当前阶段：</span>
          <el-tag type="warning" size="large">{{ currentPhase }}</el-tag>
        </div>
      </div>
      <div class="header-actions">
        <GameButton
          variant="secondary"
          size="small"
          icon="QuestionFilled"
          @click="showHelp = true"
        >
          帮助
        </GameButton>
        <GameButton
          variant="danger"
          size="small"
          icon="Back"
          @click="confirmQuit"
        >
          退出
        </GameButton>
      </div>
    </div>

    <div class="game-board">
      <div class="opponent-area top">
        <div class="player-container" v-if="topPlayer">
          <PlayerPanel
            :player="topPlayer"
            :is-selected="selectedTarget?.id === topPlayer.id"
            @click="selectTarget(topPlayer)"
            @skill-click="handleSkillClick"
          />
        </div>
      </div>

      <div class="middle-row">
        <div class="opponent-area left">
          <div class="player-container" v-if="leftPlayer">
            <PlayerPanel
              :player="leftPlayer"
              :is-selected="selectedTarget?.id === leftPlayer.id"
              @click="selectTarget(leftPlayer)"
              @skill-click="handleSkillClick"
            />
          </div>
        </div>

        <div class="center-area">
          <div class="deck-area">
            <div class="deck-info">
              <div class="deck-pile">
                <div class="pile-card back" v-for="i in 3" :key="i" :style="{ '--offset': `${i * 2}px` }"></div>
              </div>
              <div class="pile-count">{{ deckCount }} 张</div>
              <div class="pile-label">牌堆</div>
            </div>

            <div class="discard-info">
              <div class="discard-pile">
                <div class="pile-card" v-if="lastDiscardedCard">
                  <div class="pile-card-content">
                    <span class="pile-card-icon">{{ lastDiscardedCard.icon }}</span>
                    <span class="pile-card-name">{{ lastDiscardedCard.name }}</span>
                  </div>
                </div>
                <div class="pile-card empty" v-else></div>
              </div>
              <div class="pile-count">{{ discardCount }} 张</div>
              <div class="pile-label">弃牌堆</div>
            </div>
          </div>

          <div class="action-hint" v-if="actionHint">
            <el-alert :title="actionHint" :type="hintType" show-icon />
          </div>
        </div>

        <div class="opponent-area right">
          <div class="player-container" v-if="rightPlayer">
            <PlayerPanel
              :player="rightPlayer"
              :is-selected="selectedTarget?.id === rightPlayer.id"
              @click="selectTarget(rightPlayer)"
              @skill-click="handleSkillClick"
            />
          </div>
        </div>
      </div>

      <div class="player-area bottom">
        <div class="player-info-section">
          <PlayerPanel
            v-if="bottomPlayer"
            :player="bottomPlayer"
            :is-selected="false"
            @click="deselectAll"
            @skill-click="handlePlayerSkillClick"
          />
        </div>

        <div class="hand-cards-section">
          <div class="hand-cards-header">
            <span class="hand-label">手牌</span>
            <span class="hand-count">({{ handCards.length }} 张)</span>
          </div>
          <div class="hand-cards-container">
            <div
              v-for="(card, index) in handCards"
              :key="card.id"
              class="hand-card-wrapper"
              :style="getCardTransform(index, handCards.length)"
            >
              <GameCard
                :card="card"
                :selected="selectedCard?.id === card.id"
                :disabled="!isPlayerTurn"
                size="normal"
                @click="selectCard(card)"
                @hover="hoverCard(card)"
                @leave="leaveCard"
              />
            </div>
          </div>
        </div>

        <div class="action-section">
          <div class="action-buttons">
            <GameButton
              variant="primary"
              size="normal"
              icon="Check"
              :disabled="!canPlayCard"
              :loading="playingCard"
              @click="playSelectedCard"
            >
              出牌
            </GameButton>
            <GameButton
              variant="success"
              size="normal"
              icon="Next"
              :disabled="!isPlayerTurn"
              @click="endPlayerTurn"
            >
              结束回合
            </GameButton>
            <GameButton
              variant="info"
              size="normal"
              icon="RefreshRight"
              @click="deselectAll"
            >
              取消选择
            </GameButton>
          </div>
        </div>
      </div>
    </div>

    <el-dialog
      v-model="showHelp"
      title="游戏帮助"
      width="600px"
    >
      <div class="help-content">
        <h4>基本操作</h4>
        <ul>
          <li>点击手牌选择要使用的卡牌</li>
          <li>点击目标玩家选择攻击对象</li>
          <li>点击"出牌"按钮使用选中的卡牌</li>
          <li>点击"结束回合"按钮结束当前回合</li>
        </ul>

        <h4>卡牌说明</h4>
        <ul>
          <li><strong>杀</strong>：对一名玩家造成1点伤害</li>
          <li><strong>闪</strong>：躲避【杀】或【万箭齐发】</li>
          <li><strong>桃</strong>：回复1点体力</li>
          <li><strong>酒</strong>：下一张【杀】伤害+1</li>
          <li><strong>装备</strong>：提供特殊效果</li>
          <li><strong>锦囊</strong>：特殊效果卡牌</li>
        </ul>

        <h4>技能使用</h4>
        <ul>
          <li>蓝色标签：主动技能，需要手动触发</li>
          <li>绿色标签：被动技能，自动触发</li>
          <li>红色标签：限定技能，每局游戏限用一次</li>
          <li>橙色标签：觉醒技能，满足条件后激活</li>
        </ul>
      </div>
    </el-dialog>

    <el-dialog
      v-model="gameEnded"
      :title="gameResult"
      width="400px"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <div class="game-end-content">
        <div class="result-icon">{{ isWinner ? '🏆' : '💀' }}</div>
        <p class="result-text">{{ isWinner ? '恭喜你获得胜利！' : '很遗憾，你失败了...' }}</p>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <GameButton
            variant="primary"
            size="normal"
            icon="Refresh"
            @click="restartGame"
          >
            再来一局
          </GameButton>
          <GameButton
            variant="secondary"
            size="normal"
            icon="HomeFilled"
            @click="goToHome"
          >
            返回首页
          </GameButton>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { Player, Card, Skill } from '@/types'
import { useGameStore } from '@/stores/game'
import { voiceService } from '@/services/voiceService'
import GameButton from '@/components/GameButton.vue'
import GameCard from '@/components/GameCard.vue'
import PlayerPanel from '@/components/PlayerPanel.vue'

const router = useRouter()
const gameStore = useGameStore()

const showHelp = ref(false)
const gameEnded = ref(false)
const isWinner = ref(false)
const playingCard = ref(false)
const actionHint = ref('')
const hintType = ref<'success' | 'warning' | 'info' | 'error'>('info')

const selectedCard = ref<Card | null>(null)
const selectedTarget = ref<Player | null>(null)

const gameState = computed(() => gameStore.gameState)
const currentPlayer = computed(() => gameStore.currentPlayer)

const bottomPlayer = computed(() => {
  return gameState.value.players.find(p => p.position === 'bottom') || null
})

const topPlayer = computed(() => {
  return gameState.value.players.find(p => p.position === 'top') || null
})

const leftPlayer = computed(() => {
  return gameState.value.players.find(p => p.position === 'left') || null
})

const rightPlayer = computed(() => {
  return gameState.value.players.find(p => p.position === 'right') || null
})

const handCards = computed(() => {
  return bottomPlayer.value?.handCards || []
})

const deckCount = computed(() => gameState.value.deck.length)
const discardCount = computed(() => gameState.value.discardPile.length)

const lastDiscardedCard = computed(() => {
  const pile = gameState.value.discardPile
  return pile.length > 0 ? pile[pile.length - 1] : null
})

const isPlayerTurn = computed(() => {
  return bottomPlayer.value?.isCurrentTurn || false
})

const currentPhase = computed(() => {
  return gameState.value.turnPhase
})

const canPlayCard = computed(() => {
  return isPlayerTurn.value && 
         selectedCard.value !== null && 
         gameState.value.turnPhase === '出牌'
})

const gameResult = computed(() => {
  return isWinner.value ? '胜利！' : '失败...'
})

const getCardTransform = (index: number, total: number) => {
  const centerOffset = (total - 1) / 2
  const offset = (index - centerOffset) * 25
  const rotate = (index - centerOffset) * 5
  
  return {
    transform: `translateX(${offset}px) rotate(${rotate}deg)`,
    zIndex: index
  }
}

const showHint = (message: string, type: 'success' | 'warning' | 'info' | 'error' = 'info') => {
  actionHint.value = message
  hintType.value = type
}

const clearHint = () => {
  actionHint.value = ''
}

const selectCard = (card: Card) => {
  if (!isPlayerTurn.value) {
    ElMessage.warning('现在不是你的回合')
    return
  }

  if (selectedCard.value?.id === card.id) {
    selectedCard.value = null
    clearHint()
  } else {
    selectedCard.value = card
    voiceService.playCardVoice(card.name)
    
    if (card.name === '杀') {
      showHint('请选择一名目标玩家', 'warning')
    } else if (card.name === '桃') {
      showHint('点击出牌按钮使用【桃】恢复体力', 'info')
    } else {
      showHint(`已选择【${card.name}】`, 'info')
    }
  }
}

const selectTarget = (player: Player) => {
  if (!isPlayerTurn.value) {
    return
  }

  if (player.position === 'bottom') {
    return
  }

  if (player.general && player.general.currentHealth <= 0) {
    ElMessage.warning('该玩家已经阵亡')
    return
  }

  if (selectedTarget.value?.id === player.id) {
    selectedTarget.value = null
    clearHint()
  } else {
    selectedTarget.value = player
    
    if (selectedCard.value?.name === '杀') {
      showHint(`已选择目标：${player.name}，点击出牌按钮使用【杀】`, 'success')
    }
  }
}

const deselectAll = () => {
  selectedCard.value = null
  selectedTarget.value = null
  clearHint()
}

const hoverCard = (card: Card) => {
  // 可以在这里显示卡牌详情
}

const leaveCard = () => {
  // 隐藏卡牌详情
}

const playSelectedCard = async () => {
  if (!selectedCard.value) {
    ElMessage.warning('请先选择一张卡牌')
    return
  }

  const card = selectedCard.value

  if (card.name === '杀' && !selectedTarget.value) {
    ElMessage.warning('请选择一名目标玩家')
    return
  }

  if (card.name === '桃' && bottomPlayer.value?.general) {
    if (bottomPlayer.value.general.currentHealth >= bottomPlayer.value.general.maxHealth) {
      ElMessage.warning('你的体力已满，不需要使用【桃】')
      return
    }
  }

  playingCard.value = true
  voiceService.playCardVoice(card.name)

  try {
    gameStore.playCard(card, selectedTarget.value || undefined)
    
    if (card.name === '杀' && selectedTarget.value) {
      ElMessage.success(`对 ${selectedTarget.value.name} 使用了【杀】`)
    } else if (card.name === '桃') {
      ElMessage.success('使用了【桃】，恢复1点体力')
      voiceService.playGameEventVoice('heal')
    } else {
      ElMessage.success(`使用了【${card.name}】`)
    }

    deselectAll()
  } catch (error) {
    ElMessage.error('出牌失败，请重试')
  } finally {
    playingCard.value = false
  }
}

const endPlayerTurn = () => {
  if (!isPlayerTurn.value) {
    ElMessage.warning('现在不是你的回合')
    return
  }

  ElMessageBox.confirm('确定要结束当前回合吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'info'
  }).then(() => {
    gameStore.endTurn()
    voiceService.playGameEventVoice('enemyTurn')
    showHint('敌方回合中...', 'warning')
  }).catch(() => {
    // 用户取消
  })
}

const handleSkillClick = (skill: Skill) => {
  ElMessage.info(`敌方技能：${skill.name}`)
}

const handlePlayerSkillClick = (skill: Skill) => {
  if (!isPlayerTurn.value) {
    ElMessage.warning('现在不是你的回合')
    return
  }

  if (skill.type !== '主动') {
    ElMessage.info(`${skill.name} 是${skill.type}技能，无法主动使用`)
    return
  }

  if (bottomPlayer.value?.general) {
    gameStore.useSkill(skill.id, selectedTarget.value || undefined)
    voiceService.playSkillVoice(skill.name, skill.voice)
    ElMessage.success(`使用了技能：${skill.name}`)
  }
}

const confirmQuit = () => {
  ElMessageBox.confirm('确定要退出当前游戏吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    gameStore.resetGame()
    router.push('/')
  }).catch(() => {
    // 用户取消
  })
}

const restartGame = () => {
  gameEnded.value = false
  gameStore.resetGame()
  router.push('/select-general')
}

const goToHome = () => {
  gameEnded.value = false
  gameStore.resetGame()
  router.push('/')
}

const checkGameEnd = () => {
  if (gameState.value.phase === 'ended') {
    gameEnded.value = true
    
    if (bottomPlayer.value?.id === gameState.value.winner) {
      isWinner.value = true
      voiceService.playGameEventVoice('victory')
    } else {
      isWinner.value = false
      voiceService.playGameEventVoice('defeat')
    }
  }
}

onMounted(() => {
  if (gameState.value.phase === 'idle') {
    ElMessage.warning('请先选择武将')
    router.push('/select-general')
    return
  }

  if (isPlayerTurn.value) {
    showHint('轮到你了！请选择卡牌使用', 'success')
    voiceService.playGameEventVoice('yourTurn')
  } else {
    showHint('敌方回合中...', 'warning')
    voiceService.playGameEventVoice('enemyTurn')
  }
})

watch(() => gameState.value.phase, () => {
  checkGameEnd()
})

watch(() => gameState.value.currentPlayerId, () => {
  if (isPlayerTurn.value) {
    showHint('轮到你了！请选择卡牌使用', 'success')
    voiceService.playGameEventVoice('yourTurn')
  } else {
    showHint('敌方回合中...', 'warning')
  }
})

onUnmounted(() => {
  voiceService.stop()
})
</script>

<style scoped>
.game-page {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.game-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 30px;
  background: linear-gradient(90deg, rgba(26, 26, 46, 0.95), rgba(15, 52, 96, 0.95));
  border-bottom: 2px solid rgba(212, 175, 55, 0.3);
  z-index: 10;
}

.game-info {
  display: flex;
  align-items: center;
  gap: 30px;
}

.game-title {
  font-size: 1.5rem;
  color: var(--accent-color);
  margin: 0;
  text-shadow: 0 0 10px rgba(255, 215, 0, 0.3);
}

.game-phase {
  display: flex;
  align-items: center;
  gap: 10px;
}

.phase-label {
  color: var(--text-secondary);
}

.header-actions {
  display: flex;
  gap: 10px;
}

.game-board {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 15px;
  gap: 10px;
  position: relative;
}

.opponent-area {
  display: flex;
  justify-content: center;
  align-items: center;
}

.opponent-area.top {
  height: 140px;
}

.opponent-area.left,
.opponent-area.right {
  width: 200px;
  justify-content: center;
}

.middle-row {
  flex: 1;
  display: flex;
  justify-content: space-between;
  align-items: stretch;
  gap: 20px;
}

.center-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 20px;
}

.deck-area {
  display: flex;
  justify-content: center;
  gap: 60px;
}

.deck-info,
.discard-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.deck-pile,
.discard-pile {
  position: relative;
  width: 100px;
  height: 140px;
}

.pile-card {
  position: absolute;
  width: 100px;
  height: 140px;
  border-radius: 8px;
  border: 2px solid var(--text-secondary);
  background: linear-gradient(145deg, #2a2a4a, #1a1a2e);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
}

.pile-card.back {
  background: linear-gradient(145deg, #8b0000, #c41e3a);
  background-image: repeating-linear-gradient(
    45deg,
    transparent,
    transparent 5px,
    rgba(0, 0, 0, 0.1) 5px,
    rgba(0, 0, 0, 0.1) 10px
  );
  transform: translateY(calc(-1 * var(--offset))) translateX(calc(-1 * var(--offset)));
}

.pile-card.empty {
  background: rgba(255, 255, 255, 0.05);
  border-style: dashed;
  border-color: rgba(212, 175, 55, 0.3);
}

.pile-card-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  gap: 10px;
}

.pile-card-icon {
  font-size: 2rem;
}

.pile-card-name {
  font-size: 0.9rem;
  color: var(--text-secondary);
  font-weight: bold;
}

.pile-count {
  color: var(--text-primary);
  font-weight: bold;
  font-size: 1.1rem;
}

.pile-label {
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.action-hint {
  width: 100%;
  max-width: 500px;
}

.player-area {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 15px;
  background: linear-gradient(180deg, transparent, rgba(26, 26, 46, 0.9), rgba(15, 52, 96, 0.95));
  border-radius: 16px 16px 0 0;
  border-top: 2px solid rgba(212, 175, 55, 0.3);
}

.player-info-section {
  display: flex;
  justify-content: flex-start;
}

.hand-cards-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.hand-cards-header {
  display: flex;
  gap: 8px;
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.hand-label {
  color: var(--text-primary);
  font-weight: bold;
}

.hand-cards-container {
  position: relative;
  display: flex;
  justify-content: center;
  min-height: 180px;
  padding: 20px;
}

.hand-card-wrapper {
  position: relative;
  transition: all 0.3s ease;
}

.hand-card-wrapper:hover {
  z-index: 100 !important;
  transform: translateY(-30px) !important;
}

.action-section {
  display: flex;
  justify-content: center;
}

.action-buttons {
  display: flex;
  gap: 15px;
}

/* Help Dialog */
.help-content {
  color: var(--text-secondary);
  line-height: 1.8;
}

.help-content h4 {
  color: var(--accent-color);
  margin-top: 20px;
  margin-bottom: 10px;
}

.help-content h4:first-child {
  margin-top: 0;
}

.help-content ul {
  margin: 0;
  padding-left: 20px;
}

.help-content li {
  margin-bottom: 5px;
}

.help-content strong {
  color: var(--text-primary);
}

/* Game End Dialog */
.game-end-content {
  text-align: center;
  padding: 20px;
}

.result-icon {
  font-size: 5rem;
  margin-bottom: 20px;
}

.result-text {
  font-size: 1.3rem;
  color: var(--text-secondary);
}

.dialog-footer {
  display: flex;
  justify-content: center;
  gap: 15px;
}

/* Responsive */
@media (max-width: 1200px) {
  .middle-row {
    gap: 10px;
  }

  .opponent-area.left,
  .opponent-area.right {
    width: 160px;
  }
}

@media (max-width: 900px) {
  .game-header {
    padding: 10px 15px;
  }

  .game-title {
    font-size: 1.2rem;
  }

  .game-info {
    gap: 15px;
  }

  .deck-area {
    gap: 30px;
  }

  .deck-pile,
  .discard-pile {
    width: 70px;
    height: 100px;
  }

  .pile-card {
    width: 70px;
    height: 100px;
  }

  .hand-cards-container {
    min-height: 140px;
  }
}
</style>
