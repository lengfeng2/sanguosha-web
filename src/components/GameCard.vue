<template>
  <div
    class="game-card"
    :class="{
      selected,
      disabled,
      hoverable: !disabled
    }"
    :style="cardStyle"
    @click="handleClick"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
  >
    <div class="card-header">
      <div class="card-number">{{ card.number }}</div>
      <div class="card-suit" :style="{ color: suitColor }">{{ suitSymbol }}</div>
    </div>

    <div class="card-body">
      <div class="card-icon">{{ card.icon }}</div>
      <div class="card-name">{{ card.name }}</div>
    </div>

    <div class="card-footer">
      <div class="card-type">{{ card.type }}</div>
    </div>

    <div class="card-glow" v-if="selected"></div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Card } from '@/types'

interface Props {
  card: Card
  selected?: boolean
  disabled?: boolean
  size?: 'small' | 'normal' | 'large'
}

const props = withDefaults(defineProps<Props>(), {
  selected: false,
  disabled: false,
  size: 'normal'
})

const emit = defineEmits<{
  (e: 'click', card: Card): void
  (e: 'hover', card: Card): void
  (e: 'leave'): void
}>()

const sizeStyles = {
  small: {
    width: '80px',
    height: '115px',
    fontSize: '10px'
  },
  normal: {
    width: '120px',
    height: '170px',
    fontSize: '12px'
  },
  large: {
    width: '160px',
    height: '230px',
    fontSize: '14px'
  }
}

const cardStyle = computed(() => sizeStyles[props.size])

const suitColor = computed(() => {
  return props.card.suit === '红桃' || props.card.suit === '方块' ? '#dc143c' : '#000000'
})

const suitSymbol = computed(() => {
  const symbols: Record<string, string> = {
    '黑桃': '♠',
    '红桃': '♥',
    '梅花': '♣',
    '方块': '♦'
  }
  return symbols[props.card.suit] || ''
})

const handleClick = () => {
  if (!props.disabled) {
    emit('click', props.card)
  }
}

const handleMouseEnter = () => {
  if (!props.disabled) {
    emit('hover', props.card)
  }
}

const handleMouseLeave = () => {
  emit('leave')
}
</script>

<style scoped>
.game-card {
  position: relative;
  border-radius: 8px;
  background: linear-gradient(145deg, #f5f5dc, #e8e8c8);
  border: 3px solid var(--text-secondary);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
  cursor: pointer;
  transition: all 0.3s ease;
  overflow: hidden;
  font-family: 'Microsoft YaHei', sans-serif;
}

.game-card.hoverable:hover {
  transform: translateY(-10px) scale(1.05);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.4);
  z-index: 10;
}

.game-card.selected {
  border-color: var(--accent-color);
  box-shadow: 0 0 20px var(--accent-color), 0 4px 15px rgba(0, 0, 0, 0.3);
  transform: translateY(-15px) scale(1.08);
  z-index: 20;
}

.game-card.disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.game-card.disabled:hover {
  transform: none;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 5px 8px;
  font-weight: bold;
}

.card-number {
  font-size: 1.2em;
  font-weight: bold;
}

.card-suit {
  font-size: 1.5em;
}

.card-body {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 10px;
  height: calc(100% - 80px);
}

.card-icon {
  font-size: 2.5em;
  margin-bottom: 5px;
}

.card-name {
  font-size: 1.2em;
  font-weight: bold;
  color: #333;
}

.card-footer {
  position: absolute;
  bottom: 5px;
  left: 0;
  right: 0;
  text-align: center;
}

.card-type {
  display: inline-block;
  padding: 2px 8px;
  background: rgba(212, 175, 55, 0.3);
  border-radius: 4px;
  font-size: 0.8em;
  color: #8b6914;
}

.card-glow {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border-radius: 8px;
  box-shadow: inset 0 0 20px var(--accent-color);
  pointer-events: none;
  animation: glow 1.5s ease-in-out infinite;
}

@keyframes glow {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}
</style>
