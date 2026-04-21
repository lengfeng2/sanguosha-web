<template>
  <div class="home-page">
    <div class="hero-section">
      <div class="hero-content">
        <h1 class="game-title">三国杀</h1>
        <p class="game-subtitle">网页版卡牌策略游戏</p>
        <div class="hero-buttons">
          <GameButton
            variant="primary"
            size="large"
            icon="Swords"
            @click="startGame"
          >
            开始游戏
          </GameButton>
          <GameButton
            variant="secondary"
            size="large"
            icon="User"
            @click="goToCustomGeneral"
          >
            自制武将
          </GameButton>
        </div>
      </div>

      <div class="hero-decoration">
        <div class="decoration-card" v-for="i in 3" :key="i">
          <div class="card-placeholder" :style="{ '--delay': `${i * 0.3}s` }">
            <div class="card-suit">♥</div>
            <div class="card-center">⚔️</div>
            <div class="card-suit">♥</div>
          </div>
        </div>
      </div>
    </div>

    <div class="features-section">
      <h2 class="section-title">游戏特色</h2>
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon">👥</div>
          <h3 class="feature-title">海量武将</h3>
          <p class="feature-description">
            汇集魏、蜀、吴、群四大势力的经典武将，每个武将都有独特的技能和战术定位。
          </p>
        </div>

        <div class="feature-card">
          <div class="feature-icon">🎨</div>
          <h3 class="feature-title">自制武将</h3>
          <p class="feature-description">
            自由创建属于你的专属武将，自定义技能、血量、阵营，打造独一无二的战斗体验。
          </p>
        </div>

        <div class="feature-card">
          <div class="feature-icon">🎮</div>
          <h3 class="feature-title">策略对战</h3>
          <p class="feature-description">
            丰富的卡牌类型：杀、闪、桃、装备、锦囊，考验你的策略思维和临场应变能力。
          </p>
        </div>

        <div class="feature-card">
          <div class="feature-icon">🔊</div>
          <h3 class="feature-title">语音系统</h3>
          <p class="feature-description">
            每个武将都有专属的技能台词，让游戏体验更加沉浸，感受三国风云的豪情壮志。
          </p>
        </div>
      </div>
    </div>

    <div class="preview-section">
      <h2 class="section-title">精选武将</h2>
      <div class="generals-preview">
        <GeneralCard
          v-for="general in previewGenerals"
          :key="general.id"
          :general="general"
          :size="'normal'"
          @click="selectGeneral(general)"
        />
      </div>
      <div class="preview-action">
        <GameButton
          variant="info"
          size="normal"
          icon="View"
          @click="goToSelectGeneral"
        >
          查看全部武将
        </GameButton>
      </div>
    </div>

    <div class="footer-section">
      <p class="footer-text">三国杀网页版 - 以牌会友，策略制胜</p>
      <div class="footer-links">
        <a @click="goToHelp" class="footer-link">游戏帮助</a>
        <span class="separator">|</span>
        <span class="footer-link">关于我们</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import GameButton from '@/components/GameButton.vue'
import GeneralCard from '@/components/GeneralCard.vue'
import { generals } from '@/data/generals'
import type { General } from '@/types'
import { useGameStore } from '@/stores/game'
import { voiceService } from '@/services/voiceService'

const router = useRouter()
const gameStore = useGameStore()

const previewGenerals = computed(() => generals.slice(0, 4))

const startGame = () => {
  voiceService.playGameEventVoice('gameStart')
  router.push('/select-general')
}

const selectGeneral = (general: General) => {
  ElMessage.info(`已选择武将：${general.name} - ${general.title}`)
  if (general.skills.length > 0 && general.skills[0].voice) {
    voiceService.playSkillVoice(general.skills[0].name, general.skills[0].voice)
  }
}

const goToCustomGeneral = () => {
  router.push('/custom-general')
}

const goToSelectGeneral = () => {
  router.push('/select-general')
}

const goToHelp = () => {
  router.push('/help')
}
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  overflow-y: auto;
  overflow-x: hidden;
}

/* Hero Section */
.hero-section {
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 40px 60px;
  position: relative;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(
    ellipse at center,
    rgba(26, 26, 46, 0.8) 0%,
    rgba(15, 52, 96, 0.9) 100%
  );
  z-index: -1;
}

.hero-content {
  flex: 1;
  max-width: 500px;
  z-index: 1;
}

.game-title {
  font-size: 5rem;
  font-weight: bold;
  color: var(--accent-color);
  text-shadow: 
    0 0 10px rgba(255, 215, 0, 0.5),
    0 0 20px rgba(255, 215, 0, 0.3),
    2px 2px 4px rgba(0, 0, 0, 0.5);
  margin-bottom: 10px;
  letter-spacing: 8px;
}

.game-subtitle {
  font-size: 1.5rem;
  color: var(--text-secondary);
  margin-bottom: 40px;
  letter-spacing: 2px;
}

.hero-buttons {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.hero-decoration {
  display: flex;
  gap: -30px;
  transform: rotate(-10deg);
}

.decoration-card {
  position: relative;
  width: 140px;
  height: 200px;
}

.card-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(145deg, #f5f5dc, #e8e8c8);
  border: 3px solid var(--text-secondary);
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 10px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  animation: float 3s ease-in-out infinite;
  animation-delay: var(--delay);
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-15px);
  }
}

.card-suit {
  font-size: 1.5rem;
  color: #dc143c;
}

.card-center {
  font-size: 3rem;
  text-align: center;
}

/* Features Section */
.features-section {
  padding: 60px;
  background: linear-gradient(180deg, rgba(26, 26, 46, 0.95), rgba(15, 52, 96, 0.95));
}

.section-title {
  text-align: center;
  font-size: 2.5rem;
  color: var(--text-primary);
  margin-bottom: 50px;
  position: relative;
}

.section-title::after {
  content: '';
  position: absolute;
  bottom: -15px;
  left: 50%;
  transform: translateX(-50%);
  width: 80px;
  height: 3px;
  background: linear-gradient(90deg, transparent, var(--accent-color), transparent);
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
  max-width: 1200px;
  margin: 0 auto;
}

.feature-card {
  background: linear-gradient(145deg, rgba(42, 42, 74, 0.8), rgba(26, 26, 46, 0.9));
  border: 2px solid rgba(212, 175, 55, 0.3);
  border-radius: 16px;
  padding: 30px;
  text-align: center;
  transition: all 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
  border-color: var(--accent-color);
  box-shadow: 0 10px 30px rgba(255, 215, 0, 0.2);
}

.feature-icon {
  font-size: 3.5rem;
  margin-bottom: 20px;
}

.feature-title {
  font-size: 1.4rem;
  color: var(--text-primary);
  margin-bottom: 15px;
}

.feature-description {
  color: var(--text-secondary);
  line-height: 1.7;
}

/* Preview Section */
.preview-section {
  padding: 60px;
  background: linear-gradient(180deg, rgba(15, 52, 96, 0.95), rgba(26, 26, 46, 0.95));
}

.generals-preview {
  display: flex;
  justify-content: center;
  gap: 30px;
  flex-wrap: wrap;
  margin-bottom: 40px;
}

.preview-action {
  text-align: center;
}

/* Footer Section */
.footer-section {
  padding: 40px;
  text-align: center;
  background: rgba(0, 0, 0, 0.3);
  border-top: 1px solid rgba(212, 175, 55, 0.2);
}

.footer-text {
  color: var(--text-secondary);
  margin-bottom: 15px;
  font-size: 1rem;
}

.footer-links {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
}

.footer-link {
  color: var(--text-secondary);
  cursor: pointer;
  transition: color 0.3s ease;
}

.footer-link:hover {
  color: var(--accent-color);
}

.separator {
  color: var(--text-secondary);
  opacity: 0.5;
}

/* Responsive */
@media (max-width: 1024px) {
  .hero-section {
    flex-direction: column;
    text-align: center;
    padding: 40px 30px;
  }

  .hero-content {
    max-width: 100%;
    margin-bottom: 40px;
  }

  .hero-buttons {
    justify-content: center;
  }

  .hero-decoration {
    transform: none;
  }

  .game-title {
    font-size: 3.5rem;
  }
}

@media (max-width: 768px) {
  .hero-section {
    padding: 30px 20px;
  }

  .features-section,
  .preview-section {
    padding: 40px 20px;
  }

  .game-title {
    font-size: 2.5rem;
    letter-spacing: 4px;
  }

  .game-subtitle {
    font-size: 1.2rem;
  }

  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }

  .hero-decoration {
    display: none;
  }

  .section-title {
    font-size: 2rem;
  }

  .generals-preview {
    gap: 20px;
  }
}
</style>
