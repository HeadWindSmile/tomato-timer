<template>
  <div class="app">
    <header class="header">
      <div class="header-glow"></div>
      <button
        v-for="tab in tabs"
        :key="tab.id"
        :class="['tab', { active: activeTab === tab.id }]"
        @click="activeTab = tab.id"
      >
        {{ tab.label }}
      </button>
    </header>

    <main class="main">
      <TimerView v-if="activeTab === 'timer'" />
      <StatsView v-if="activeTab === 'stats'" />
      <SettingsView v-if="activeTab === 'settings'" />
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import TimerView from './views/TimerView.vue'
import StatsView from './views/StatsView.vue'
import SettingsView from './views/SettingsView.vue'

const tabs = [
  { id: 'timer', label: '番茄钟' },
  { id: 'stats', label: '统计' },
  { id: 'settings', label: '设置' }
]

const activeTab = ref('timer')
</script>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  height: 100vh;
  position: relative;
}

.header {
  position: relative;
  display: flex;
  justify-content: center;
  gap: 4px;
  padding: 14px 16px 12px;
  background: var(--surface);
  border-bottom: 1px solid rgba(0,245,212,0.08);
  overflow: hidden;
}

.header-glow {
  position: absolute;
  bottom: -20px;
  left: 50%;
  transform: translateX(-50%);
  width: 60%;
  height: 40px;
  background: radial-gradient(ellipse, rgba(0,245,212,0.08), transparent);
  pointer-events: none;
}

.tab {
  position: relative;
  padding: 8px 18px;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-dim);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
  transition: color var(--ease-normal), text-shadow var(--ease-normal);
}

.tab::after {
  content: '';
  position: absolute;
  bottom: -12px;
  left: 50%;
  width: 0;
  height: 2px;
  background: var(--neon-cyan);
  border-radius: 1px;
  box-shadow: 0 0 8px var(--neon-cyan);
  transition: all var(--ease-normal);
  transform: translateX(-50%);
}

.tab:hover {
  color: var(--text);
}

.tab.active {
  color: var(--neon-cyan);
  text-shadow: 0 0 8px rgba(0,245,212,0.4);
}

.tab.active::after {
  width: 70%;
}

.main {
  flex: 1;
  overflow-y: auto;
  background: linear-gradient(180deg, var(--bg) 0%, #08080d 100%);
}
</style>
