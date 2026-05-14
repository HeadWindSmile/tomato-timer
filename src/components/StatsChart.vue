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
  if (count === 0) return '0%'
  return `${Math.max((count / maxCount.value) * 100, 8)}%`
}
</script>

<style scoped>
.stats-chart {
  display: flex;
  gap: 8px;
  align-items: flex-end;
  justify-content: space-between;
  height: 120px;
  padding: 0 8px;
}

.bar-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  gap: 6px;
}

.bar-label {
  font-size: 11px;
  color: var(--text-dim);
}

.bar-track {
  flex: 1;
  width: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.bar-fill {
  width: 70%;
  max-width: 32px;
  min-height: 0;
  background: var(--tomato);
  border-radius: 4px 4px 0 0;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  transition: height 0.4s ease;
  position: relative;
}

.bar-value {
  font-size: 10px;
  color: #fff;
  margin-top: -16px;
  position: absolute;
}
</style>
