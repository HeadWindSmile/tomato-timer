<template>
  <div class="timer-view">
    <div class="timer-section">
      <ModeSelector :model-value="timerStore.mode" @update:model-value="timerStore.switchMode" />
      <div class="display-wrap">
        <TimerDisplay
          :time-text="timerStore.timeText"
          :mode-label="timerStore.modeLabel"
          :color="timerStore.modeColor"
          :progress="timerStore.progress"
          :cycle-count="timerStore.completedPomodoros % settingsStore.settings.longBreakInterval"
          :long-break-interval="settingsStore.settings.longBreakInterval"
          :today-count="statsStore.todayCount"
          :today-minutes="statsStore.todayMinutes"
        />
      </div>
      <TimerControls
        :is-running="timerStore.isRunning"
        :is-paused="timerStore.isPaused"
        @start="timerStore.start"
        @pause="timerStore.pause"
        @reset="timerStore.reset"
      />
    </div>
    <TodoList />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useTimerStore } from '../stores/timer'
import { useStatsStore } from '../stores/stats'
import { useTodosStore } from '../stores/todos'
import { useSettingsStore } from '../stores/settings'
import ModeSelector from '../components/ModeSelector.vue'
import TimerDisplay from '../components/TimerDisplay.vue'
import TimerControls from '../components/TimerControls.vue'
import TodoList from '../components/TodoList.vue'

const timerStore = useTimerStore()
const statsStore = useStatsStore()
const todosStore = useTodosStore()
const settingsStore = useSettingsStore()

onMounted(async () => {
  await settingsStore.load()
  await statsStore.load()
  await todosStore.load()
  timerStore.init()
})
</script>

<style scoped>
.timer-view {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.timer-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 20px 12px;
  gap: 8px;
}

.display-wrap {
  margin: 4px 0;
}
</style>
