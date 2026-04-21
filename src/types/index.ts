export interface General {
  id: string
  name: string
  title: string
  faction: '魏' | '蜀' | '吴' | '群'
  maxHealth: number
  currentHealth: number
  skills: Skill[]
  avatar: string
  isCustom?: boolean
}

export interface Skill {
  id: string
  name: string
  description: string
  type: '主动' | '被动' | '限定' | '觉醒'
  cost?: number
  effect: SkillEffect
  voice?: string
}

export interface SkillEffect {
  type: 'damage' | 'heal' | 'draw' | 'discard' | 'buff' | 'debuff' | 'special'
  value?: number
  target: 'self' | 'enemy' | 'ally' | 'all' | 'any'
}

export interface Card {
  id: string
  name: string
  type: '杀' | '闪' | '桃' | '酒' | '装备' | '锦囊'
  subtype?: '武器' | '防具' | '马' | '延时锦囊' | '非延时锦囊'
  suit: '黑桃' | '红桃' | '梅花' | '方块'
  number: string
  description: string
  icon: string
  effect?: CardEffect
}

export interface CardEffect {
  type: 'damage' | 'heal' | 'draw' | 'discard' | 'equipment' | 'special'
  value?: number
  range?: number
  attackBonus?: number
  defenseBonus?: number
}

export interface Player {
  id: string
  name: string
  general: General | null
  handCards: Card[]
  equipmentCards: Card[]
  judgeCards: Card[]
  isCurrentTurn: boolean
  position: 'bottom' | 'top' | 'left' | 'right'
  isAI: boolean
}

export interface GameState {
  phase: 'idle' | 'selecting' | 'playing' | 'ended'
  currentPlayerId: string | null
  turnPhase: '准备' | '判定' | '摸牌' | '出牌' | '弃牌' | '结束'
  players: Player[]
  selectedCard: Card | null
  selectedTarget: Player | null
  deck: Card[]
  discardPile: Card[]
  winner: string | null
}

export interface FactionColor {
  [key: string]: string
}
