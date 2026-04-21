<template>
  <button
    class="game-button"
    :class="[
      variant,
      size,
      { loading, disabled: disabled || loading, glow: animated }
    ]"
    :disabled="disabled || loading"
    @click="handleClick"
  >
    <span v-if="loading" class="loading-spinner">
      <el-icon class="is-loading"><Loading /></el-icon>
    </span>
    <span v-else-if="icon" class="button-icon">
      <component :is="iconComponent" />
    </span>
    <span class="button-text">
      <slot></slot>
    </span>
  </button>
</template>

<script setup lang="ts">
import { computed, h } from 'vue'
import * as Icons from '@element-plus/icons-vue'
import type { Component } from 'vue'

interface Props {
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info'
  size?: 'small' | 'normal' | 'large'
  disabled?: boolean
  loading?: boolean
  animated?: boolean
  icon?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'normal',
  disabled: false,
  loading: false,
  animated: true,
  icon: ''
})

const emit = defineEmits<{
  (e: 'click'): void
}>()

const iconComponent = computed((): Component | null => {
  if (props.icon && Icons[props.icon as keyof typeof Icons]) {
    return h(Icons[props.icon as keyof typeof Icons])
  }
  return null
})

const handleClick = () => {
  if (!props.disabled && !props.loading) {
    emit('click')
  }
}
</script>

<style scoped>
.game-button {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 2px solid;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
  overflow: hidden;
}

.game-button::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.2),
    transparent
  );
  transition: left 0.5s ease;
}

.game-button:hover::before {
  left: 100%;
}

.game-button:hover:not(.disabled) {
  transform: translateY(-2px);
}

.game-button:active:not(.disabled) {
  transform: translateY(0);
}

.game-button.disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.game-button.glow {
  box-shadow: 0 0 10px rgba(255, 215, 0, 0.3);
}

.game-button.glow:hover {
  box-shadow: 0 0 20px rgba(255, 215, 0, 0.5);
}

/* Variants */
.game-button.primary {
  background: linear-gradient(145deg, var(--primary-color), var(--secondary-color));
  border-color: var(--accent-color);
  color: var(--text-primary);
  box-shadow: 0 4px 15px rgba(196, 30, 58, 0.4);
}

.game-button.primary:hover:not(.disabled) {
  background: linear-gradient(145deg, var(--secondary-color), var(--primary-color));
  box-shadow: 0 6px 20px rgba(196, 30, 58, 0.6);
}

.game-button.secondary {
  background: linear-gradient(145deg, #2c3e50, #1a252f);
  border-color: var(--text-secondary);
  color: var(--text-primary);
  box-shadow: 0 4px 15px rgba(44, 62, 80, 0.4);
}

.game-button.secondary:hover:not(.disabled) {
  background: linear-gradient(145deg, #1a252f, #2c3e50);
  box-shadow: 0 6px 20px rgba(44, 62, 80, 0.6);
}

.game-button.success {
  background: linear-gradient(145deg, #27ae60, #1e8449);
  border-color: #2ecc71;
  color: var(--text-primary);
  box-shadow: 0 4px 15px rgba(39, 174, 96, 0.4);
}

.game-button.success:hover:not(.disabled) {
  background: linear-gradient(145deg, #1e8449, #27ae60);
  box-shadow: 0 6px 20px rgba(39, 174, 96, 0.6);
}

.game-button.danger {
  background: linear-gradient(145deg, #c0392b, #922b21);
  border-color: #e74c3c;
  color: var(--text-primary);
  box-shadow: 0 4px 15px rgba(192, 57, 43, 0.4);
}

.game-button.danger:hover:not(.disabled) {
  background: linear-gradient(145deg, #922b21, #c0392b);
  box-shadow: 0 6px 20px rgba(192, 57, 43, 0.6);
}

.game-button.warning {
  background: linear-gradient(145deg, #d68910, #b9770e);
  border-color: #f39c12;
  color: var(--text-primary);
  box-shadow: 0 4px 15px rgba(214, 137, 16, 0.4);
}

.game-button.warning:hover:not(.disabled) {
  background: linear-gradient(145deg, #b9770e, #d68910);
  box-shadow: 0 6px 20px rgba(214, 137, 16, 0.6);
}

.game-button.info {
  background: linear-gradient(145deg, #2980b9, #1f618d);
  border-color: #3498db;
  color: var(--text-primary);
  box-shadow: 0 4px 15px rgba(41, 128, 185, 0.4);
}

.game-button.info:hover:not(.disabled) {
  background: linear-gradient(145deg, #1f618d, #2980b9);
  box-shadow: 0 6px 20px rgba(41, 128, 185, 0.6);
}

/* Sizes */
.game-button.small {
  padding: 6px 12px;
  font-size: 12px;
  border-radius: 6px;
}

.game-button.normal {
  padding: 10px 20px;
  font-size: 14px;
  border-radius: 8px;
}

.game-button.large {
  padding: 14px 28px;
  font-size: 16px;
  border-radius: 10px;
}

.button-text {
  position: relative;
  z-index: 1;
}

.button-icon {
  font-size: 1.2em;
  position: relative;
  z-index: 1;
}

.loading-spinner {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
