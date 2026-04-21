import type { General } from '@/types'

export const factionColors: Record<string, string> = {
  '魏': '#4169e1',
  '蜀': '#dc143c',
  '吴': '#228b22',
  '群': '#9932cc'
}

export const generals: General[] = [
  {
    id: 'guanyu',
    name: '关羽',
    title: '武圣',
    faction: '蜀',
    maxHealth: 5,
    currentHealth: 5,
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20Three%20Kingdoms%20warrior%20Guan%20Yu%20with%20green%20robe%20and%20long%20beard%20holding%20Green%20Dragon%20Yue%20Blade%20traditional%20Chinese%20art%20style&image_size=square',
    skills: [
      {
        id: 'wusheng',
        name: '武圣',
        description: '你可以将一张红色牌当【杀】使用或打出。',
        type: '被动',
        effect: {
          type: 'special',
          target: 'self'
        },
        voice: '观尔乃插标卖首！'
      }
    ]
  },
  {
    id: 'caocao',
    name: '曹操',
    title: '魏武帝',
    faction: '魏',
    maxHealth: 4,
    currentHealth: 4,
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20Three%20Kingdoms%20warlord%20Cao%20Cao%20with%20royal%20attire%20strategic%20and%20majestic%20traditional%20Chinese%20art%20style&image_size=square',
    skills: [
      {
        id: 'jianxiong',
        name: '奸雄',
        description: '当你受到伤害后，你可以获得造成此伤害的牌。',
        type: '被动',
        effect: {
          type: 'special',
          target: 'self'
        },
        voice: '宁教我负天下人，休教天下人负我！'
      },
      {
        id: 'hujia',
        name: '护驾',
        description: '主公技，其他魏势力角色可以在你需要响应【闪】时选择是否打出一张【闪】。',
        type: '被动',
        effect: {
          type: 'special',
          target: 'ally'
        },
        voice: '魏将何在？'
      }
    ]
  },
  {
    id: 'zhouyu',
    name: '周瑜',
    title: '大都督',
    faction: '吴',
    maxHealth: 3,
    currentHealth: 3,
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20Three%20Kingdoms%20strategist%20Zhou%20Yu%20with%20elegant%20scholar%20attire%20handsome%20and%20confident%20traditional%20Chinese%20art%20style&image_size=square',
    skills: [
      {
        id: 'yingzi',
        name: '英姿',
        description: '摸牌阶段，你可以多摸一张牌。',
        type: '被动',
        effect: {
          type: 'draw',
          value: 1,
          target: 'self'
        },
        voice: '哈哈哈哈！'
      },
      {
        id: 'fanjian',
        name: '反间',
        description: '出牌阶段，你可以选择一名其他角色，让其猜你手牌中一张牌的花色。',
        type: '主动',
        cost: 1,
        effect: {
          type: 'damage',
          value: 1,
          target: 'enemy'
        },
        voice: '既生瑜，何生亮？'
      }
    ]
  },
  {
    id: 'zhangjiao',
    name: '张角',
    title: '天公将军',
    faction: '群',
    maxHealth: 3,
    currentHealth: 3,
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20Three%20Kingdoms%20Yellow%20Turban%20leader%20Zhang%20Jiao%20with%20mystical%20Taoist%20attire%20holding%20lightning%20staff%20traditional%20Chinese%20art%20style&image_size=square',
    skills: [
      {
        id: 'leiji',
        name: '雷击',
        description: '当你使用或打出一张【闪】时，你可以令一名其他角色进行判定。',
        type: '被动',
        effect: {
          type: 'damage',
          value: 2,
          target: 'enemy'
        },
        voice: '以我之真气，合天地之造化！'
      },
      {
        id: 'guidao',
        name: '鬼道',
        description: '当一名角色的判定牌生效前，你可以打出一张黑色牌替换之。',
        type: '主动',
        effect: {
          type: 'special',
          target: 'any'
        },
        voice: '鬼道大开，天地万象听我号令！'
      },
      {
        id: 'huangtian',
        name: '黄天',
        description: '主公技，其他群势力角色的出牌阶段限一次，其可以将一张【闪】或【闪电】交给你。',
        type: '被动',
        effect: {
          type: 'special',
          target: 'ally'
        },
        voice: '苍天已死，黄天当立！'
      }
    ]
  },
  {
    id: 'zhugeliang',
    name: '诸葛亮',
    title: '卧龙',
    faction: '蜀',
    maxHealth: 3,
    currentHealth: 3,
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20Three%20Kingdoms%20strategist%20Zhuge%20Liang%20with%20feather%20fan%20and%20Taoist%20robes%20wise%20and%20calm%20traditional%20Chinese%20art%20style&image_size=square',
    skills: [
      {
        id: 'guanxing',
        name: '观星',
        description: '准备阶段，你可以观看牌堆顶的X张牌，然后以任意顺序放回牌堆顶或牌堆底。',
        type: '被动',
        effect: {
          type: 'special',
          target: 'self'
        },
        voice: '知天易，逆天难。'
      },
      {
        id: 'kongcheng',
        name: '空城',
        description: '锁定技，若你没有手牌，你不能被选择为【杀】或【决斗】的目标。',
        type: '被动',
        effect: {
          type: 'special',
          target: 'self'
        },
        voice: '（琴声）'
      }
    ]
  },
  {
    id: 'simayi',
    name: '司马懿',
    title: '冢虎',
    faction: '魏',
    maxHealth: 3,
    currentHealth: 3,
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20Three%20Kingdoms%20strategist%20Sima%20Yi%20with%20scheming%20expression%20and%20scholar%20attire%20cunning%20and%20calculating%20traditional%20Chinese%20art%20style&image_size=square',
    skills: [
      {
        id: 'fankui',
        name: '反馈',
        description: '当你受到伤害后，你可以获得伤害来源的一张牌。',
        type: '被动',
        effect: {
          type: 'special',
          target: 'enemy'
        },
        voice: '下次注意点！'
      },
      {
        id: 'guicai',
        name: '鬼才',
        description: '当一名角色的判定牌生效前，你可以打出一张手牌代替之。',
        type: '主动',
        effect: {
          type: 'special',
          target: 'any'
        },
        voice: '天命？哈哈哈哈！'
      }
    ]
  },
  {
    id: 'sunquan',
    name: '孙权',
    title: '大皇帝',
    faction: '吴',
    maxHealth: 4,
    currentHealth: 4,
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20Three%20Kingdoms%20warlord%20Sun%20Quan%20with%20purple%20beard%20and%20royal%20attire%20majestic%20and%20wise%20traditional%20Chinese%20art%20style&image_size=square',
    skills: [
      {
        id: 'zhiheng',
        name: '制衡',
        description: '出牌阶段限一次，你可以弃置任意数量的牌，然后摸等量的牌。',
        type: '主动',
        effect: {
          type: 'special',
          target: 'self'
        },
        voice: '容我三思。'
      },
      {
        id: 'jiuyuan',
        name: '救援',
        description: '主公技，其他吴势力角色可以在你进入濒死状态时选择是否使你回复1点体力。',
        type: '被动',
        effect: {
          type: 'heal',
          value: 1,
          target: 'self'
        },
        voice: '有汝辅佐，甚好！'
      }
    ]
  },
  {
    id: 'lvbu',
    name: '吕布',
    title: '飞将',
    faction: '群',
    maxHealth: 4,
    currentHealth: 4,
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20Three%20Kingdoms%20warrior%20Lu%20Bu%20with%20Fangtian%20Halberd%20and%20red%20horse%20fierce%20and%20powerful%20traditional%20Chinese%20art%20style&image_size=square',
    skills: [
      {
        id: 'wushuang',
        name: '无双',
        description: '锁定技，你使用的【杀】需要连续使用两张【闪】才能抵消；与你进行【决斗】的角色每次需要连续打出两张【杀】。',
        type: '被动',
        effect: {
          type: 'special',
          target: 'enemy'
        },
        voice: '谁能挡我！'
      }
    ]
  }
]

export const getGeneralById = (id: string): General | undefined => {
  return generals.find(g => g.id === id)
}

export const getGeneralsByFaction = (faction: string): General[] => {
  return generals.filter(g => g.faction === faction)
}
