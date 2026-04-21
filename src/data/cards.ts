import type { Card } from '@/types'
import { v4 as uuidv4 } from 'uuid'

const suits: ('黑桃' | '红桃' | '梅花' | '方块')[] = ['黑桃', '红桃', '梅花', '方块']
const numbers = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']

const createCard = (
  name: string,
  type: Card['type'],
  description: string,
  icon: string,
  effect?: Card['effect']
): Omit<Card, 'id' | 'suit' | 'number'> => ({
  name,
  type,
  description,
  icon,
  effect
})

const basicCards = [
  createCard('杀', '杀', '出牌阶段，对一名其他角色使用。你对目标角色造成1点伤害。', '⚔️', {
    type: 'damage',
    value: 1
  }),
  createCard('闪', '闪', '当你需要躲避【杀】或【万箭齐发】时，可以使用此牌。', '🛡️'),
  createCard('桃', '桃', '出牌阶段，对你自己使用。你回复1点体力。', '🍑', {
    type: 'heal',
    value: 1
  }),
  createCard('酒', '酒', '出牌阶段，对你自己使用。本回合你使用的下一张【杀】伤害+1。', '🍶')
]

const equipCards = [
  createCard('诸葛连弩', '装备', '出牌阶段，你可以使用任意数量的【杀】。', '🏹', {
    type: 'equipment',
    attackBonus: 0
  }),
  createCard('青釭剑', '装备', '锁定技，当你使用【杀】指定一名目标角色后，无视其防具。', '⚔️', {
    type: 'equipment',
    attackBonus: 0
  }),
  createCard('古锭刀', '装备', '锁定技，当你使用【杀】对目标角色造成伤害时，若其没有手牌，此伤害+1。', '🗡️', {
    type: 'equipment',
    attackBonus: 0
  }),
  createCard('麒麟弓', '装备', '当你使用【杀】对目标角色造成伤害时，你可以弃置其装备区里的一张马。', '🎯', {
    type: 'equipment',
    attackBonus: 0
  }),
  createCard('八卦阵', '装备', '每当你需要使用或打出一张【闪】时，你可以进行一次判定：若结果为红色，则视为你使用或打出了一张【闪】。', '🔮', {
    type: 'equipment',
    defenseBonus: 0
  }),
  createCard('仁王盾', '装备', '锁定技，黑色【杀】对你无效。', '🛡️', {
    type: 'equipment',
    defenseBonus: 0
  }),
  createCard('赤兔', '装备', '你计算与其他角色的距离-1。', '🐴', {
    type: 'equipment'
  }),
  createCard('的卢', '装备', '其他角色计算与你的距离+1。', '🦄', {
    type: 'equipment'
  })
]

const trickCards = [
  createCard('南蛮入侵', '锦囊', '除你以外的每名角色需要打出一张【杀】，否则受到1点伤害。', '🐘', {
    type: 'damage',
    value: 1
  }),
  createCard('万箭齐发', '锦囊', '除你以外的每名角色需要打出一张【闪】，否则受到1点伤害。', '🏹', {
    type: 'damage',
    value: 1
  }),
  createCard('桃园结义', '锦囊', '每名角色回复1点体力。', '🌸', {
    type: 'heal',
    value: 1
  }),
  createCard('五谷丰登', '锦囊', '你从牌堆亮出等同于现存角色数量的牌，每名角色选择并获得其中的一张。', '🌾', {
    type: 'draw',
    value: 1
  }),
  createCard('无中生有', '锦囊', '摸两张牌。', '✨', {
    type: 'draw',
    value: 2
  }),
  createCard('顺手牵羊', '锦囊', '你获得目标角色的一张牌。', '🤚', {
    type: 'special'
  }),
  createCard('过河拆桥', '锦囊', '你弃置目标角色的一张牌。', '👋', {
    type: 'discard',
    value: 1
  }),
  createCard('决斗', '锦囊', '由目标角色开始，你与其轮流打出一张【杀】。首先不打出【杀】的一方受到另一方造成的1点伤害。', '🤺', {
    type: 'damage',
    value: 1
  }),
  createCard('借刀杀人', '锦囊', '你让一名装备区内有武器的角色对其攻击范围内的另一名角色使用一张【杀】。', '🗡️', {
    type: 'special'
  }),
  createCard('无懈可击', '锦囊', '在目标锦囊生效前，抵消其对一名角色产生的效果。', '✋', {
    type: 'special'
  }),
  createCard('乐不思蜀', '锦囊', '将【乐不思蜀】横置于目标角色判定区里。目标角色回合判定阶段，进行判定；若判定结果不为红桃，则跳过目标角色的出牌阶段。', '🎵', {
    type: 'special'
  }),
  createCard('闪电', '锦囊', '将【闪电】横置于目标角色判定区里。目标角色回合判定阶段，进行判定；若判定结果为黑桃2~9之间，则目标角色受到3点伤害，将闪电弃置。否则，将【闪电】移动到当前目标角色下家的判定区。', '⚡', {
    type: 'damage',
    value: 3
  })
]

const generateDeck = (): Card[] => {
  const deck: Card[] = []
  
  for (let i = 0; i < 30; i++) {
    const cardData = basicCards[0]
    const suit = suits[Math.floor(Math.random() * suits.length)]
    const number = numbers[Math.floor(Math.random() * numbers.length)]
    deck.push({
      id: uuidv4(),
      ...cardData,
      suit,
      number
    })
  }
  
  for (let i = 0; i < 24; i++) {
    const cardData = basicCards[1]
    const suit = suits[Math.floor(Math.random() * suits.length)]
    const number = numbers[Math.floor(Math.random() * numbers.length)]
    deck.push({
      id: uuidv4(),
      ...cardData,
      suit,
      number
    })
  }
  
  for (let i = 0; i < 12; i++) {
    const cardData = basicCards[2]
    const suit = suits[Math.floor(Math.random() * suits.length)]
    const number = numbers[Math.floor(Math.random() * numbers.length)]
    deck.push({
      id: uuidv4(),
      ...cardData,
      suit,
      number
    })
  }
  
  for (let i = 0; i < 5; i++) {
    const cardData = basicCards[3]
    const suit = suits[Math.floor(Math.random() * suits.length)]
    const number = numbers[Math.floor(Math.random() * numbers.length)]
    deck.push({
      id: uuidv4(),
      ...cardData,
      suit,
      number
    })
  }
  
  equipCards.forEach(cardData => {
    const suit = suits[Math.floor(Math.random() * suits.length)]
    const number = numbers[Math.floor(Math.random() * numbers.length)]
    deck.push({
      id: uuidv4(),
      ...cardData,
      subtype: cardData.name === '赤兔' || cardData.name === '的卢' ? '马' : 
                cardData.icon === '🔮' || cardData.icon === '🛡️' ? '防具' : '武器',
      suit,
      number
    })
  })
  
  trickCards.forEach(cardData => {
    const suit = suits[Math.floor(Math.random() * suits.length)]
    const number = numbers[Math.floor(Math.random() * numbers.length)]
    deck.push({
      id: uuidv4(),
      ...cardData,
      subtype: cardData.name === '乐不思蜀' || cardData.name === '闪电' ? '延时锦囊' : '非延时锦囊',
      suit,
      number
    })
  })
  
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]]
  }
  
  return deck
}

export const deck = generateDeck()

export const getCardById = (id: string): Card | undefined => {
  return deck.find(c => c.id === id)
}

export const drawCards = (count: number): Card[] => {
  const drawnCards: Card[] = []
  for (let i = 0; i < count && deck.length > 0; i++) {
    const card = deck.pop()
    if (card) drawnCards.push(card)
  }
  return drawnCards
}
