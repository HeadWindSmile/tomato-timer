<template>
  <div class="app">
    <header class="header">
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
}

.header {
  display: flex;
  justify-content: center;
  gap: 4px;
  padding: 12px 16px;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}

.tab {
  padding: 6px 16px;
  border-radius: var(--radius);
  background: transparent;
  color: var(--text-dim);
  font-size: 14px;
  transition: all 0.2s;
}

.tab:hover {
  color: var(--text);
  background: rgba(255,255,255,0.05);
}

.tab.active {
  color: var(--text);
  background: rgba(255,255,255,0.1);
}

.main {
  flex: 1;
  overflow-y: auto;
}
</style>
