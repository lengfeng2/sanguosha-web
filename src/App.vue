<template>
  <div id="app">
    <router-view v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
  </div>
</template>

<script setup lang="ts">
</script>

<style>
#app {
  width: 100%;
  height: 100%;
}

/* 页面切换动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

/* 全局样式覆盖 */
.el-message-box {
  border-radius: 12px;
}

.el-message-box__title {
  color: var(--text-primary);
  font-weight: bold;
}

.el-message-box__message {
  color: var(--text-secondary);
}

.el-button {
  border-radius: 8px;
  font-weight: bold;
}

.el-dialog {
  border-radius: 16px;
  background: linear-gradient(145deg, #2a2a4a, #1a1a2e);
  border: 2px solid var(--text-secondary);
}

.el-dialog__header {
  border-bottom: 1px solid rgba(212, 175, 55, 0.3);
}

.el-dialog__title {
  color: var(--text-primary);
  font-weight: bold;
}

.el-dialog__body {
  color: var(--text-secondary);
}

.el-card {
  background: linear-gradient(145deg, #2a2a4a, #1a1a2e);
  border: 2px solid var(--text-secondary);
  border-radius: 12px;
}

.el-card__header {
  border-bottom: 1px solid rgba(212, 175, 55, 0.3);
  color: var(--text-primary);
  font-weight: bold;
}

.el-card__body {
  color: var(--text-secondary);
}

.el-tabs__item {
  color: var(--text-secondary);
}

.el-tabs__item.is-active {
  color: var(--accent-color);
}

.el-tabs__active-bar {
  background-color: var(--accent-color);
}

.el-form-item__label {
  color: var(--text-primary);
}

.el-input__wrapper {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--text-secondary);
}

.el-input__wrapper:hover {
  border-color: var(--accent-color);
}

.el-input__wrapper.is-focus {
  border-color: var(--accent-color);
  box-shadow: 0 0 0 1px var(--accent-color);
}

.el-input__inner {
  color: var(--text-primary);
}

.el-textarea__inner {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--text-secondary);
  color: var(--text-primary);
}

.el-textarea__inner:hover {
  border-color: var(--accent-color);
}

.el-textarea__inner:focus {
  border-color: var(--accent-color);
  box-shadow: 0 0 0 1px var(--accent-color);
}

.el-select__wrapper {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--text-secondary);
}

.el-select__wrapper:hover {
  border-color: var(--accent-color);
}

.el-select__wrapper.is-focused {
  border-color: var(--accent-color);
  box-shadow: 0 0 0 1px var(--accent-color);
}

.el-select__selected-item {
  color: var(--text-primary);
}

.el-tag {
  border-radius: 6px;
  font-weight: bold;
}

.el-tag--primary {
  background: linear-gradient(135deg, #3498db, #2980b9);
  border: none;
}

.el-tag--success {
  background: linear-gradient(135deg, #2ecc71, #27ae60);
  border: none;
}

.el-tag--danger {
  background: linear-gradient(135deg, #e74c3c, #c0392b);
  border: none;
}

.el-tag--warning {
  background: linear-gradient(135deg, #f39c12, #d68910);
  border: none;
}

.el-divider {
  --el-divider-text-color: var(--text-secondary);
  --el-divider-border-color: rgba(212, 175, 55, 0.3);
}
</style>
