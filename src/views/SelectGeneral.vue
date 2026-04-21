<template>
  <div class="select-general-page">
    <div class="page-header">
      <h1 class="page-title">选择武将</h1>
      <p class="page-subtitle">选择一名武将开始你的游戏</p>
    </div>

    <div class="filter-section">
      <div class="filter-tabs">
        <el-tabs v-model="activeTab" @tab-change="handleTabChange">
          <el-tab-pane label="全部武将" value="all">
            <template #label>
              <span>全部武将</span>
              <el-tag type="info" size="small">{{ allGenerals.length }}</el-tag>
            </template>
          </el-tab-pane>
          <el-tab-pane label="蜀国" value="蜀">
            <template #label>
              <span>蜀国</span>
              <el-tag type="danger" size="small">{{ getGeneralCountByFaction('蜀') }}</el-tag>
            </template>
          </el-tab-pane>
          <el-tab-pane label="魏国" value="魏">
            <template #label>
              <span>魏国</span>
              <el-tag type="primary" size="small">{{ getGeneralCountByFaction('魏') }}</el-tag>
            </template>
          </el-tab-pane>
          <el-tab-pane label="吴国" value="吴">
            <template #label>
              <span>吴国</span>
              <el-tag type="success" size="small">{{ getGeneralCountByFaction('吴') }}</el-tag>
            </template>
          </el-tab-pane>
          <el-tab-pane label="群雄" value="群">
            <template #label>
              <span>群雄</span>
              <el-tag type="warning" size="small">{{ getGeneralCountByFaction('群') }}</el-tag>
            </template>
          </el-tab-pane>
          <el-tab-pane v-if="customGenerals.length > 0" label="自制武将" value="custom">
            <template #label>
              <span>自制武将</span>
              <el-tag type="warning" size="small">{{ customGenerals.length }}</el-tag>
            </template>
          </el-tab-pane>
        </el-tabs>
      </div>

      <div class="search-box">
        <el-input
          v-model="searchQuery"
          placeholder="搜索武将名称..."
          clearable
          prefix-icon="Search"
          @input="handleSearch"
        />
      </div>
    </div>

    <div class="generals-grid">
      <GeneralCard
        v-for="general in filteredGenerals"
        :key="general.id"
        :general="general"
        :selected="selectedGeneral?.id === general.id"
        :size="'normal'"
        @click="selectGeneral(general)"
        @hover="showGeneralDetail(general)"
        @leave="hideGeneralDetail"
      />

      <div v-if="filteredGenerals.length === 0" class="empty-state">
        <el-icon class="empty-icon"><Warning /></el-icon>
        <p class="empty-text">没有找到匹配的武将</p>
      </div>
    </div>

    <div class="action-bar">
      <div class="selected-info" v-if="selectedGeneral">
        <span class="selected-label">已选择：</span>
        <span class="selected-name">{{ selectedGeneral.name }} - {{ selectedGeneral.title }}</span>
      </div>
      <div class="action-buttons">
        <GameButton
          variant="secondary"
          size="normal"
          icon="ArrowLeft"
          @click="goBack"
        >
          返回
        </GameButton>
        <GameButton
          variant="primary"
          size="normal"
          icon="Check"
          :disabled="!selectedGeneral"
          @click="confirmSelection"
        >
          开始游戏
        </GameButton>
      </div>
    </div>

    <el-dialog
      v-model="detailVisible"
      :title="`${detailGeneral?.name} - ${detailGeneral?.title}`"
      width="500px"
      :close-on-click-modal="true"
    >
      <div class="general-detail" v-if="detailGeneral">
        <div class="detail-header">
          <img :src="detailGeneral.avatar" :alt="detailGeneral.name" class="detail-avatar" />
          <div class="detail-info">
            <el-tag :type="getFactionTagType(detailGeneral.faction)" size="large">
              {{ detailGeneral.faction }}国
            </el-tag>
            <div class="detail-stats">
              <div class="stat-item">
                <span class="stat-icon">❤️</span>
                <span class="stat-value">血量：{{ detailGeneral.maxHealth }}</span>
              </div>
              <div class="stat-item">
                <span class="stat-icon">⚡</span>
                <span class="stat-value">技能：{{ detailGeneral.skills.length }} 个</span>
              </div>
            </div>
          </div>
        </div>

        <el-divider>技能详情</el-divider>

        <div class="skills-detail">
          <div
            v-for="skill in detailGeneral.skills"
            :key="skill.id"
            class="skill-item"
          >
            <div class="skill-header">
              <span class="skill-name">{{ skill.name }}</span>
              <el-tag :type="getSkillTagType(skill.type)" size="small">
                {{ skill.type }}
              </el-tag>
            </div>
            <p class="skill-description">{{ skill.description }}</p>
            <div v-if="skill.voice" class="skill-voice">
              <el-icon class="voice-icon"><Microphone /></el-icon>
              <span class="voice-text">"{{ skill.voice }}"</span>
            </div>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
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

const activeTab = ref('all')
const searchQuery = ref('')
const selectedGeneral = ref<General | null>(null)
const detailGeneral = ref<General | null>(null)
const detailVisible = ref(false)

const customGenerals = computed(() => gameStore.customGenerals)

const allGenerals = computed(() => [...generals, ...customGenerals.value])

const filteredGenerals = computed(() => {
  let result = allGenerals.value

  if (activeTab.value !== 'all') {
    if (activeTab.value === 'custom') {
      result = customGenerals.value
    } else {
      result = result.filter(g => g.faction === activeTab.value)
    }
  }

  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(
      g => g.name.toLowerCase().includes(query) || 
           g.title.toLowerCase().includes(query)
    )
  }

  return result
})

const getGeneralCountByFaction = (faction: string): number => {
  return allGenerals.value.filter(g => g.faction === faction).length
}

const getFactionTagType = (faction: string): 'primary' | 'success' | 'warning' | 'danger' | 'info' => {
  const typeMap: Record<string, 'primary' | 'success' | 'warning' | 'danger' | 'info'> = {
    '魏': 'primary',
    '蜀': 'danger',
    '吴': 'success',
    '群': 'warning'
  }
  return typeMap[faction] || 'info'
}

const getSkillTagType = (type: string): 'primary' | 'success' | 'warning' | 'danger' | 'info' => {
  const typeMap: Record<string, 'primary' | 'success' | 'warning' | 'danger' | 'info'> = {
    '主动': 'primary',
    '被动': 'success',
    '限定': 'danger',
    '觉醒': 'warning'
  }
  return typeMap[type] || 'info'
}

const handleTabChange = () => {
  searchQuery.value = ''
}

const handleSearch = () => {
  // Filtering is handled by computed property
}

const selectGeneral = (general: General) => {
  selectedGeneral.value = general
  ElMessage.success(`已选择：${general.name}`)
  
  if (general.skills.length > 0 && general.skills[0].voice) {
    voiceService.playSkillVoice(general.skills[0].name, general.skills[0].voice)
  }
}

const showGeneralDetail = (general: General) => {
  detailGeneral.value = general
}

const hideGeneralDetail = () => {
  // Keep for now, detail shown in dialog on click
}

const goBack = () => {
  router.push('/')
}

const confirmSelection = () => {
  if (!selectedGeneral.value) {
    ElMessage.warning('请先选择一名武将')
    return
  }

  gameStore.startNewGame(selectedGeneral.value)
  voiceService.playGameEventVoice('gameStart')
  router.push('/game')
}

onMounted(() => {
  gameStore.resetGame()
})
</script>

<style scoped>
.select-general-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding: 30px 50px;
  overflow-y: auto;
}

.page-header {
  text-align: center;
  margin-bottom: 30px;
}

.page-title {
  font-size: 2.5rem;
  color: var(--text-primary);
  margin-bottom: 10px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.page-subtitle {
  font-size: 1.1rem;
  color: var(--text-secondary);
}

.filter-section {
  background: linear-gradient(145deg, rgba(42, 42, 74, 0.8), rgba(26, 26, 46, 0.9));
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 30px;
  border: 1px solid rgba(212, 175, 55, 0.3);
}

.filter-tabs {
  margin-bottom: 15px;
}

.filter-tabs :deep(.el-tabs__nav-wrap::after) {
  background-color: rgba(212, 175, 55, 0.3);
}

.filter-tabs :deep(.el-tabs__item) {
  color: var(--text-secondary);
}

.filter-tabs :deep(.el-tabs__item.is-active) {
  color: var(--accent-color);
}

.filter-tabs :deep(.el-tabs__active-bar) {
  background-color: var(--accent-color);
}

.search-box {
  max-width: 400px;
}

.generals-grid {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 25px;
  padding-bottom: 100px;
  justify-items: center;
}

.empty-state {
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px;
  color: var(--text-secondary);
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 20px;
  opacity: 0.5;
}

.empty-text {
  font-size: 1.2rem;
}

.action-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 50px;
  background: linear-gradient(180deg, transparent, rgba(26, 26, 46, 0.95), rgba(15, 52, 96, 0.98));
  border-top: 1px solid rgba(212, 175, 55, 0.3);
  z-index: 100;
}

.selected-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.selected-label {
  color: var(--text-secondary);
}

.selected-name {
  color: var(--accent-color);
  font-weight: bold;
  font-size: 1.1rem;
}

.action-buttons {
  display: flex;
  gap: 15px;
}

/* Detail Dialog */
.general-detail {
  color: var(--text-secondary);
}

.detail-header {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
}

.detail-avatar {
  width: 120px;
  height: 120px;
  border-radius: 12px;
  object-fit: cover;
  border: 3px solid var(--text-secondary);
}

.detail-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.detail-stats {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.stat-icon {
  font-size: 1.2rem;
}

.stat-value {
  color: var(--text-primary);
  font-weight: bold;
}

.skills-detail {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.skill-item {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 15px;
  border: 1px solid rgba(212, 175, 55, 0.2);
}

.skill-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.skill-name {
  color: var(--accent-color);
  font-weight: bold;
  font-size: 1.1rem;
}

.skill-description {
  line-height: 1.6;
  margin-bottom: 10px;
}

.skill-voice {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background: rgba(255, 215, 0, 0.1);
  border-radius: 6px;
  font-style: italic;
}

.voice-icon {
  color: var(--accent-color);
}

.voice-text {
  color: var(--text-primary);
}

/* Responsive */
@media (max-width: 1024px) {
  .select-general-page {
    padding: 20px 30px;
  }

  .generals-grid {
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
    gap: 20px;
  }
}

@media (max-width: 768px) {
  .select-general-page {
    padding: 15px 20px;
  }

  .page-title {
    font-size: 2rem;
  }

  .generals-grid {
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 15px;
  }

  .action-bar {
    flex-direction: column;
    gap: 15px;
    padding: 15px 20px;
  }

  .selected-info {
    justify-content: center;
  }

  .action-buttons {
    width: 100%;
    justify-content: center;
  }

  .detail-header {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .detail-info {
    align-items: center;
  }
}
</style>
