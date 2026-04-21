<template>
  <div
    class="general-card"
    :class="{ selected, disabled, hoverable: !disabled }"
    :style="cardStyle"
    @click="handleClick"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
  >
    <div class="faction-badge" :style="{ background: factionColor }">
      {{ general.faction }}
    </div>

    <div class="general-avatar">
      <img :src="general.avatar" :alt="general.name" />
      <div class="avatar-overlay"></div>
    </div>

    <div class="general-info">
      <div class="general-name">
        {{ general.name }}
        <span class="general-title">{{ general.title }}</span>
      </div>
      
      <div class="general-stats">
        <div class="stat-item">
          <span class="stat-icon">❤️</span>
          <span class="stat-value">{{ general.maxHealth }}</span>
        </div>
        <div class="stat-item">
          <span class="stat-icon">⚡</span>
          <span class="stat-value">{{ general.skills.length }}</span>
        </div>
      </div>
    </div>

    <div class="general-skills" v-if="showSkills">
      <div
        v-for="skill in general.skills"
        :key="skill.id"
        class="skill-tag"
        :class="`skill-${skill.type.toLowerCase()}`"
      >
        {{ skill.name }}
      </div>
    </div>

    <div class="custom-badge" v-if="general.isCustom">
      自制
    </div>

    <div class="card-glow" v-if="selected"></div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { General } from '@/types'
import { factionColors } from '@/data/generals'

interface Props {
  general: General
  selected?: boolean
  disabled?: boolean
  size?: 'small' | 'normal' | 'large'
  showSkills?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  selected: false,
  disabled: false,
  size: 'normal',
  showSkills: true
})

const emit = defineEmits<{
  (e: 'click', general: General): void
  (e: 'hover', general: General): void
  (e: 'leave'): void
}>()

const sizeStyles = {
  small: {
    width: '140px',
    height: '200px',
    fontSize: '10px'
  },
  normal: {
    width: '180px',
    height: '250px',
    fontSize: '12px'
  },
  large: {
    width: '240px',
    height: '340px',
    fontSize: '14px'
  }
}

const cardStyle = computed(() => sizeStyles[props.size])

const factionColor = computed(() => {
  return factionColors[props.general.faction] || '#666'
})

const handleClick = () => {
  if (!props.disabled) {
    emit('click', props.general)
  }
}

const handleMouseEnter = () => {
  if (!props.disabled) {
    emit('hover', props.general)
  }
}

const handleMouseLeave = () => {
  emit('leave')
}
</script>

<style scoped>
.general-card {
  position: relative;
  border-radius: 12px;
  background: linear-gradient(145deg, #2a2a4a, #1a1a2e);
  border: 3px solid var(--text-secondary);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.5);
  cursor: pointer;
  transition: all 0.3s ease;
  overflow: hidden;
  font-family: 'Microsoft YaHei', sans-serif;
}

.general-card.hoverable:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.6);
  z-index: 10;
}

.general-card.selected {
  border-color: var(--accent-color);
  box-shadow: 0 0 30px var(--accent-color), 0 6px 20px rgba(0, 0, 0, 0.5);
  transform: translateY(-12px) scale(1.05);
  z-index: 20;
}

.general-card.disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.general-card.disabled:hover {
  transform: none;
}

.faction-badge {
  position: absolute;
  top: 8px;
  left: 8px;
  padding: 4px 8px;
  border-radius: 4px;
  font-weight: bold;
  color: white;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
  z-index: 2;
}

.custom-badge {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 4px 8px;
  border-radius: 4px;
  background: linear-gradient(135deg, #9b59b6, #8e44ad);
  font-weight: bold;
  color: white;
  font-size: 0.9em;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
  z-index: 2;
}

.general-avatar {
  position: relative;
  width: 100%;
  height: 60%;
  overflow: hidden;
}

.general-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 40%;
  background: linear-gradient(transparent, rgba(26, 26, 46, 0.9));
}

.general-info {
  padding: 10px 12px;
  background: linear-gradient(180deg, rgba(26, 26, 46, 0.9), rgba(26, 26, 46, 1));
}

.general-name {
  font-size: 1.3em;
  font-weight: bold;
  color: var(--text-primary);
  margin-bottom: 5px;
}

.general-title {
  font-size: 0.8em;
  color: var(--text-secondary);
  margin-left: 8px;
  font-weight: normal;
}

.general-stats {
  display: flex;
  gap: 15px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 4px;
}

.stat-icon {
  font-size: 1em;
}

.stat-value {
  font-weight: bold;
  color: var(--text-primary);
  font-size: 1.1em;
}

.general-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 5px 12px 10px;
  background: rgba(0, 0, 0, 0.2);
}

.skill-tag {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 0.85em;
  color: white;
  text-shadow: 1px 1px 1px rgba(0, 0, 0, 0.5);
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

.card-glow {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border-radius: 12px;
  box-shadow: inset 0 0 30px var(--accent-color);
  pointer-events: none;
  animation: glow 1.5s ease-in-out infinite;
}

@keyframes glow {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}
</style>
