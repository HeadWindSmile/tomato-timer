<template>
  <div class="stats-view">
    <div class="stats-header">统计数据</div>

    <div class="stat-cards">
      <div class="stat-card">
        <div class="stat-icon">🍅</div>
        <div class="stat-value" style="--stat-color: var(--neon-pink)">{{ statsStore.todayCount }}</div>
        <div class="stat-label">今日番茄</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">⏱</div>
        <div class="stat-value" style="--stat-color: var(--neon-orange)">{{ statsStore.todayMinutes }}</div>
        <div class="stat-label">今日分钟</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">📊</div>
        <div class="stat-value" style="--stat-color: var(--neon-blue)">{{ statsStore.totalCount }}</div>
        <div class="stat-label">累计番茄</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">🔥</div>
        <div class="stat-value" style="--stat-color: var(--neon-green)">{{ statsStore.streak }}</div>
        <div class="stat-label">连续天数</div>
      </div>
    </div>

    <div class="chart-section">
      <div class="chart-title">近7天</div>
      <StatsChart />
    </div>
  </div>
</template>

<script setup>
import { useStatsStore } from '../stores/stats'
import StatsChart from '../components/StatsChart.vue'

const statsStore = useStatsStore()
</script>

<style scoped>
.stats-view {
  padding: 18px;
}

.stats-header {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 14px;
  letter-spacing: 1px;
  color: var(--neon-cyan);
  text-shadow: 0 0 10px rgba(0,245,212,0.3);
}

.stat-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 20px;
}

.stat-card {
  background: var(--surface);
  border-radius: var(--radius);
  padding: 14px 12px;
  text-align: center;
  border: 1px solid var(--border);
  transition: all var(--ease-normal);
}

.stat-card:hover {
  transform: translateY(-2px);
  border-color: rgba(0,245,212,0.15);
  box-shadow: 0 4px 12px rgba(0,0,0,0.4), 0 0 8px rgba(0,245,212,0.08);
}

.stat-icon {
  font-size: 16px;
  margin-bottom: 4px;
  opacity: 0.7;
}

.stat-value {
  font-family: 'Orbitron', monospace;
  font-size: 26px;
  font-weight: 700;
  color: var(--stat-color, var(--neon-pink));
  text-shadow: 0 0 10px var(--stat-color);
}

.stat-label {
  font-size: 11px;
  color: var(--text-dim);
  margin-top: 4px;
  letter-spacing: 0.5px;
}

.chart-section {
  background: var(--surface);
  border-radius: var(--radius);
  padding: 14px;
  border: 1px solid var(--border);
}

.chart-title {
  font-size: 11px;
  font-weight: 600;
  margin-bottom: 10px;
  color: var(--text-dim);
  letter-spacing: 1px;
  text-transform: uppercase;
}
</style>
