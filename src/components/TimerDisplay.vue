<template>
  <div class="timer-display">
    <div class="ring-bg-texture"></div>
    <svg class="ring" viewBox="0 0 200 200">
      <circle
        class="ring-bg"
        cx="100" cy="100" r="90"
        fill="none"
        stroke="rgba(255,255,255,0.04)"
        stroke-width="6"
      />
      <circle
        class="ring-track"
        cx="100" cy="100" r="90"
        fill="none"
        :stroke="color + '18'"
        stroke-width="6"
      />
      <circle
        class="ring-progress"
        cx="100" cy="100" r="90"
        fill="none"
        :stroke="color"
        stroke-width="6"
        stroke-linecap="round"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="dashOffset"
        transform="rotate(-90 100 100)"
        :style="{ filter: `drop-shadow(0 0 6px ${color}80)` }"
      />
    </svg>
    <div class="center-content">
      <div class="time-text" :style="{ textShadow: `0 0 20px ${color}60, 0 0 40px ${color}30` }">{{ timeText }}</div>
      <div class="mode-label">{{ modeLabel }}</div>
    </div>
  </div>

  <div class="pomodoro-dots" :style="{ color: color }">
    <span
      v-for="i in longBreakInterval"
      :key="i"
      :class="['dot', { filled: i <= cycleCount }]"
    ></span>
  </div>

  <div class="stats-card">
    <div class="stat-item">
      <span class="stat-val" :style="{ color: 'var(--neon-pink)', textShadow: '0 0 8px rgba(247,37,133,0.5)' }">{{ todayCount }}</span>
      <span class="stat-lbl">已完成</span>
    </div>
    <div class="stat-divider"></div>
    <div class="stat-item">
      <span class="stat-val" :style="{ color: 'var(--neon-cyan)', textShadow: '0 0 8px rgba(0,245,212,0.5)' }">{{ todayMinutes }}</span>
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
  width: 220px;
  height: 220px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ring-bg-texture {
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, rgba(255,255,255,0.02), transparent 60%);
  pointer-events: none;
}

.ring {
  position: absolute;
  width: 100%;
  height: 100%;
}

.ring-progress {
  transition: stroke-dashoffset var(--ease-slow) ease;
}

.center-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 1;
}

.time-text {
  font-family: 'Orbitron', monospace;
  font-size: 48px;
  font-weight: 700;
  letter-spacing: 3px;
  line-height: 1;
  color: var(--text);
}

.mode-label {
  font-size: 12px;
  color: var(--text-dim);
  margin-top: 6px;
  letter-spacing: 2px;
  text-transform: uppercase;
  font-weight: 500;
}

.pomodoro-dots {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-top: 6px;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.1);
  transition: all var(--ease-slow);
  color: var(--neon-pink);
}

.dot.filled {
  background: currentColor;
  border-color: currentColor;
  box-shadow: 0 0 8px currentColor;
}

.stats-card {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-top: 14px;
  padding: 10px 22px;
  background: var(--surface);
  border-radius: var(--radius-md);
  border: 1px solid var(--border);
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.stat-val {
  font-family: 'Orbitron', monospace;
  font-size: 20px;
  font-weight: 700;
}

.stat-lbl {
  font-size: 11px;
  color: var(--text-dim);
  letter-spacing: 0.5px;
}

.stat-divider {
  width: 1px;
  height: 28px;
  background: linear-gradient(180deg, transparent, rgba(255,255,255,0.08), transparent);
}
</style>
