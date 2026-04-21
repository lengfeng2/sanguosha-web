<template>
  <div
    class="player-panel"
    :class="[
      position,
      {
        current: isCurrentTurn,
        dead: isDead,
        selected: isSelected,
        'is-ai': isAI
      }
    ]"
    @click="handleClick"
  >
    <div class="player-avatar" :style="{ borderColor: factionColor }">
      <img v-if="player.general" :src="player.general.avatar" :alt="player.general.name" />
      <div v-else class="avatar-placeholder">
        <el-icon><User /></el-icon>
      </div>
    </div>

    <div class="player-info">
      <div class="player-name-row">
        <span class="player-name">{{ player.name }}</span>
        <span v-if="player.general" class="faction-badge" :style="{ background: factionColor }">
          {{ player.general.faction }}
        </span>
        <span v-if="player.general" class="general-name">{{ player.general.name }}</span>
      </div>

      <div class="player-health" v-if="player.general">
        <HealthBar
          :current-health="player.general.currentHealth"
          :max-health="player.general.maxHealth"
          size="small"
          :show-label="false"
        />
      </div>

      <div class="player-cards">
        <div class="card-count">
          <span class="card-icon">🎴</span>
          <span>{{ player.handCards.length }} 张手牌</span>
        </div>
        <div v-if="player.equipmentCards.length > 0" class="equipment-count">
          <span class="equipment-icon">⚔️</span>
          <span>{{ player.equipmentCards.length }} 件装备</span>
        </div>
      </div>

      <div class="player-skills" v-if="player.general && player.general.skills.length > 0">
        <div
          v-for="skill in player.general.skills"
          :key="skill.id"
          class="skill-chip"
          :class="`skill-${skill.type.toLowerCase()}`"
          @click.stop="handleSkillClick(skill)"
        >
          {{ skill.name }}
        </div>
      </div>
    </div>

    <div class="turn-indicator" v-if="isCurrentTurn">
      <div class="indicator-pulse"></div>
      <span>行动中</span>
    </div>

    <div class="dead-overlay" v-if="isDead">
      <span>阵亡</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Player, Skill } from '@/types'
import { factionColors } from '@/data/generals'
import HealthBar from './HealthBar.vue'

interface Props {
  player: Player
  isSelected?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isSelected: false
})

const emit = defineEmits<{
  (e: 'click', player: Player): void
  (e: 'skill-click', skill: Skill): void
}>()

const isCurrentTurn = computed(() => props.player.isCurrentTurn)
const isAI = computed(() => props.player.isAI)
const position = computed(() => props.player.position)

const isDead = computed(() => {
  return props.player.general && props.player.general.currentHealth <= 0
})

const factionColor = computed(() => {
  return props.player.general ? factionColors[props.player.general.faction] || '#666' : '#666'
})

const handleClick = () => {
  if (!isDead.value) {
    emit('click', props.player)
  }
}

const handleSkillClick = (skill: Skill) => {
  if (skill.type === '主动' && !isDead.value && isCurrentTurn.value) {
    emit('skill-click', skill)
  }
}
</script>

<style scoped>
.player-panel {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: linear-gradient(145deg, rgba(42, 42, 74, 0.9), rgba(26, 26, 46, 0.95));
  border-radius: 12px;
  border: 2px solid var(--text-secondary);
  transition: all 0.3s ease;
  cursor: pointer;
  min-width: 280px;
}

.player-panel:hover:not(.dead) {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.4);
  border-color: var(--accent-color);
}

.player-panel.current {
  border-color: var(--accent-color);
  box-shadow: 0 0 20px rgba(255, 215, 0, 0.3);
}

.player-panel.selected {
  border-color: #3498db;
  box-shadow: 0 0 15px rgba(52, 152, 219, 0.5);
}

.player-panel.dead {
  opacity: 0.5;
  filter: grayscale(0.8);
  cursor: not-allowed;
}

/* Position styles */
.player-panel.bottom {
  flex-direction: row;
}

.player-panel.top {
  flex-direction: row-reverse;
}

.player-panel.left,
.player-panel.right {
  flex-direction: column;
  min-width: 150px;
}

.player-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  border: 3px solid;
  overflow: hidden;
  flex-shrink: 0;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.3);
}

.player-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.1);
  font-size: 24px;
}

.player-info {
  flex: 1;
  min-width: 0;
}

.player-name-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
  flex-wrap: wrap;
}

.player-name {
  font-weight: bold;
  font-size: 14px;
  color: var(--text-primary);
}

.faction-badge {
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: bold;
  color: white;
}

.general-name {
  font-size: 12px;
  color: var(--text-secondary);
}

.player-health {
  margin-bottom: 6px;
}

.player-cards {
  display: flex;
  gap: 12px;
  font-size: 11px;
  color: var(--text-secondary);
  margin-bottom: 6px;
}

.card-count,
.equipment-count {
  display: flex;
  align-items: center;
  gap: 4px;
}

.card-icon,
.equipment-icon {
  font-size: 12px;
}

.player-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.skill-chip {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: bold;
  color: white;
  cursor: pointer;
  transition: all 0.2s ease;
}

.skill-chip:hover {
  transform: scale(1.05);
}

.skill-主动 {
  background: linear-gradient(135deg, #3498db, #2980b9);
}

.skill-被动 {
  background: linear-gradient(135deg, #2ecc71, #27ae60);
}

.skill-限定 {
  background: linear-gradient(135deg, #e74c3c, #c0392b);
}

.skill-觉醒 {
  background: linear-gradient(135deg, #f39c12, #d68910);
}

.turn-indicator {
  position: absolute;
  top: -8px;
  right: -8px;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  background: linear-gradient(135deg, var(--accent-color), #ffed4a);
  border-radius: 12px;
  font-size: 10px;
  font-weight: bold;
  color: #333;
  box-shadow: 0 2px 8px rgba(255, 215, 0, 0.5);
}

.indicator-pulse {
  width: 8px;
  height: 8px;
  background: #e74c3c;
  border-radius: 50%;
  animation: pulse-red 1s ease-in-out infinite;
}

@keyframes pulse-red {
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.2);
    opacity: 0.7;
  }
}

.dead-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.7);
  border-radius: 10px;
  pointer-events: none;
}

.dead-overlay span {
  font-size: 24px;
  font-weight: bold;
  color: #e74c3c;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .player-panel {
    min-width: 200px;
    padding: 8px 12px;
  }

  .player-avatar {
    width: 45px;
    height: 45px;
  }

  .player-name {
    font-size: 12px;
  }
}
</style>
