<template>
  <div class="timer-display">
    <svg class="ring" viewBox="0 0 200 200">
      <circle
        class="ring-bg"
        cx="100" cy="100" r="90"
        fill="none"
        :stroke="color + '22'"
        stroke-width="8"
      />
      <circle
        class="ring-progress"
        cx="100" cy="100" r="90"
        fill="none"
        :stroke="color"
        stroke-width="8"
        stroke-linecap="round"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="dashOffset"
        transform="rotate(-90 100 100)"
      />
    </svg>
    <div class="center-content">
      <div class="time-text">{{ timeText }}</div>
      <div class="mode-label">{{ modeLabel }}</div>
    </div>
  </div>

  <div class="pomodoro-dots">
    <span
      v-for="i in longBreakInterval"
      :key="i"
      :class="['dot', { filled: i <= cycleCount }]"
      :style="i <= cycleCount ? { background: color } : {}"
    ></span>
  </div>

  <div class="stats-card">
    <div class="stat-item">
      <span class="stat-val">{{ todayCount }}</span>
      <span class="stat-lbl">已完成</span>
    </div>
    <div class="stat-divider"></div>
    <div class="stat-item">
      <span class="stat-val">{{ todayMinutes }}</span>
      <span class="stat-lbl">专注分钟</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  timeText: String,
  modeLabel: String,
  color: String,
  progress: Number,
  cycleCount: Number,
  longBreakInterval: Number,
  todayCount: Number,
  todayMinutes: Number
})

const circumference = 2 * Math.PI * 90
const dashOffset = computed(() => circumference * (1 - props.progress))
</script>

<style scoped>
.timer-display {
  position: relative;
  width: 240px;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ring {
  position: absolute;
  width: 100%;
  height: 100%;
}

.ring-progress {
  transition: stroke-dashoffset 0.3s ease;
}

.center-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 1;
}

.time-text {
  font-size: 52px;
  font-weight: 700;
  letter-spacing: 2px;
  line-height: 1;
}

.mode-label {
  font-size: 13px;
  color: var(--text-dim);
  margin-top: 4px;
}

.pomodoro-dots {
  display: flex;
  gap: 8px;
  justify-content: center;
  margin-top: 4px;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255,255,255,0.12);
  transition: background 0.3s;
}

.dot.filled {
  box-shadow: 0 0 6px rgba(224,136,80,0.4);
}

.stats-card {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-top: 16px;
  padding: 12px 24px;
  background: var(--surface);
  border-radius: 12px;
}

.stat-item {
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.stat-val {
  font-size: 22px;
  font-weight: 700;
  color: var(--tomato);
}

.stat-lbl {
  font-size: 12px;
  color: var(--text-dim);
}

.stat-divider {
  width: 1px;
  height: 24px;
  background: var(--border);
}
</style>
