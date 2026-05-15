<template>
  <div class="stats-chart">
    <div class="bar-wrapper" v-for="d in data" :key="d.date">
      <div class="bar-label">{{ weekdayLabel(d.date) }}</div>
      <div class="bar-track">
        <div
          class="bar-fill"
          :style="{ height: barHeight(d.count) }"
        >
          <span v-if="d.count > 0" class="bar-value">{{ d.count }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { weekdayLabel } from '../utils/time'
import { useStatsStore } from '../stores/stats'

const statsStore = useStatsStore()
const data = computed(() => statsStore.weeklyData)

const maxCount = computed(() => {
  const m = Math.max(...data.value.map(d => d.count), 1)
  return m
})

function barHeight(count) {
  if (count === 0) return '2px'
  return `${Math.max((count / maxCount.value) * 100, 8)}%`
}
</script>

<style scoped>
.stats-chart {
  display: flex;
  gap: 6px;
  align-items: flex-end;
  justify-content: space-between;
  height: 110px;
  padding: 0 4px;
}

.bar-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  gap: 5px;
}

.bar-wrapper:hover .bar-fill {
  filter: brightness(1.3);
  box-shadow: 0 0 10px rgba(0,245,212,0.4);
}

.bar-label {
  font-size: 10px;
  color: var(--text-dim);
  font-weight: 500;
}

.bar-track {
  flex: 1;
  width: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.bar-fill {
  width: 60%;
  max-width: 24px;
  min-height: 2px;
  background: linear-gradient(180deg, var(--neon-cyan), var(--neon-blue));
  border-radius: 4px 4px 2px 2px;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  transition: all var(--ease-slow);
  position: relative;
  box-shadow: 0 0 4px rgba(0,245,212,0.2);
}

.bar-value {
  font-size: 9px;
  font-family: 'Orbitron', monospace;
  font-weight: 600;
  color: #fff;
  position: absolute;
  transform: translateY(calc(-100% - 4px));
  text-shadow: 0 0 4px rgba(0,245,212,0.6);
}
</style>
