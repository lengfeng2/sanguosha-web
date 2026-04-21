<template>
  <div class="health-bar-container" :style="containerStyle">
    <div class="health-label">
      <span class="health-icon">❤️</span>
      <span class="health-text">{{ currentHealth }}/{{ maxHealth }}</span>
    </div>
    
    <div class="health-bar" :class="{ animated, lowHealth }">
      <div
        class="health-bar-fill"
        :style="fillStyle"
      ></div>
      <div class="health-bar-text">{{ healthPercentage }}%</div>
    </div>

    <div class="health-dots" v-if="showDots">
      <div
        v-for="i in maxHealth"
        :key="i"
        class="health-dot"
        :class="{ filled: i <= currentHealth, empty: i > currentHealth }"
      ></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  currentHealth: number
  maxHealth: number
  size?: 'small' | 'normal' | 'large'
  animated?: boolean
  showDots?: boolean
  showLabel?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'normal',
  animated: true,
  showDots: false,
  showLabel: true
})

const sizeStyles = {
  small: {
    height: '15px',
    fontSize: '10px'
  },
  normal: {
    height: '20px',
    fontSize: '12px'
  },
  large: {
    height: '30px',
    fontSize: '14px'
  }
}

const containerStyle = computed(() => ({
  fontSize: sizeStyles[props.size].fontSize
}))

const healthPercentage = computed(() => {
  return Math.round((props.currentHealth / props.maxHealth) * 100)
})

const lowHealth = computed(() => {
  return healthPercentage.value <= 30
})

const fillStyle = computed(() => {
  let gradient = ''
  if (lowHealth.value) {
    gradient = 'linear-gradient(90deg, #8b0000, #ff4444)'
  } else if (healthPercentage.value <= 60) {
    gradient = 'linear-gradient(90deg, #ff6b00, #ff9900)'
  } else {
    gradient = 'linear-gradient(90deg, var(--danger-color), #ff6b6b)'
  }

  return {
    width: `${healthPercentage.value}%`,
    background: gradient
  }
})
</script>

<style scoped>
.health-bar-container {
  width: 100%;
}

.health-label {
  display: flex;
  align-items: center;
  margin-bottom: 5px;
  gap: 5px;
}

.health-icon {
  font-size: 1.2em;
}

.health-text {
  font-weight: bold;
  color: var(--text-primary);
}

.health-bar {
  width: 100%;
  height: 20px;
  background: rgba(0, 0, 0, 0.6);
  border-radius: 10px;
  border: 2px solid var(--text-secondary);
  overflow: hidden;
  position: relative;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.3);
}

.health-bar.lowHealth {
  border-color: #ff4444;
  animation: pulse-danger 1s ease-in-out infinite;
}

.health-bar.animated .health-bar-fill {
  transition: width 0.5s ease, background 0.3s ease;
}

.health-bar-fill {
  height: 100%;
  border-radius: 8px;
  position: relative;
}

.health-bar-fill::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 5px;
  right: 5px;
  height: 6px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.3), transparent);
  border-radius: 4px;
}

.health-bar-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-weight: bold;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
  color: var(--text-primary);
  z-index: 1;
}

.health-dots {
  display: flex;
  justify-content: center;
  gap: 5px;
  margin-top: 5px;
}

.health-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.health-dot.filled {
  background: linear-gradient(135deg, var(--danger-color), #ff6b6b);
  box-shadow: 0 0 5px var(--danger-color);
}

.health-dot.empty {
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

@keyframes pulse-danger {
  0%, 100% { box-shadow: 0 0 5px rgba(255, 68, 68, 0.5); }
  50% { box-shadow: 0 0 15px rgba(255, 68, 68, 0.8); }
}
</style>
