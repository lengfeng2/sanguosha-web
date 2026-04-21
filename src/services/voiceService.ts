class VoiceService {
  private speechSynthesis: SpeechSynthesis
  private voices: SpeechSynthesisVoice[] = []
  private isSupported: boolean

  constructor() {
    this.speechSynthesis = window.speechSynthesis
    this.isSupported = !!this.speechSynthesis

    if (this.isSupported) {
      this.loadVoices()
      if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = () => this.loadVoices()
      }
    }
  }

  private loadVoices(): void {
    this.voices = this.speechSynthesis.getVoices()
  }

  private getChineseVoice(): SpeechSynthesisVoice | null {
    return this.voices.find(
      voice => voice.lang.startsWith('zh') || voice.lang.startsWith('cmn')
    ) || this.voices.find(voice => voice.lang === 'zh-CN') || null
  }

  speak(text: string, options: { rate?: number; pitch?: number; volume?: number } = {}): void {
    if (!this.isSupported) {
      console.warn('Speech synthesis is not supported in this browser')
      return
    }

    this.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    const chineseVoice = this.getChineseVoice()

    if (chineseVoice) {
      utterance.voice = chineseVoice
    }

    utterance.rate = options.rate || 0.9
    utterance.pitch = options.pitch || 1
    utterance.volume = options.volume || 1

    this.speechSynthesis.speak(utterance)
  }

  stop(): void {
    if (this.isSupported) {
      this.speechSynthesis.cancel()
    }
  }

  playCardVoice(cardName: string): void {
    const cardVoices: Record<string, string> = {
      '杀': '杀！',
      '闪': '闪！',
      '桃': '桃！',
      '酒': '酒！',
      '南蛮入侵': '南蛮入侵！',
      '万箭齐发': '万箭齐发！',
      '桃园结义': '桃园结义！',
      '五谷丰登': '五谷丰登！',
      '无中生有': '无中生有！',
      '顺手牵羊': '顺手牵羊！',
      '过河拆桥': '过河拆桥！',
      '决斗': '决斗！',
      '借刀杀人': '借刀杀人！',
      '无懈可击': '无懈可击！',
      '乐不思蜀': '乐不思蜀！',
      '闪电': '闪电！'
    }

    const voiceText = cardVoices[cardName]
    if (voiceText) {
      this.speak(voiceText, { rate: 0.8 })
    }
  }

  playSkillVoice(skillName: string, voice?: string): void {
    if (voice) {
      this.speak(voice, { rate: 0.85, pitch: 1.1 })
    } else {
      this.speak(`使用${skillName}`, { rate: 0.85 })
    }
  }

  playGameEventVoice(event: string): void {
    const eventVoices: Record<string, string> = {
      'gameStart': '游戏开始！',
      'yourTurn': '轮到你了',
      'enemyTurn': '敌方回合',
      'victory': '胜利！',
      'defeat': '失败...',
      'damage': '受到伤害',
      'heal': '恢复体力',
      'draw': '摸牌',
      'discard': '弃牌'
    }

    const voiceText = eventVoices[event]
    if (voiceText) {
      this.speak(voiceText, { rate: 0.9 })
    }
  }

  isVoiceSupported(): boolean {
    return this.isSupported
  }
}

export const voiceService = new VoiceService()
