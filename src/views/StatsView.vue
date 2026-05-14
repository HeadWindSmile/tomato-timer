<template>
  <div class="stats-view">
    <div class="stats-header">统计数据</div>

    <div class="stat-cards">
      <div class="stat-card">
        <div class="stat-value">{{ statsStore.todayCount }}</div>
        <div class="stat-label">今日番茄</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">{{ statsStore.todayMinutes }}</div>
        <div class="stat-label">今日分钟</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">{{ statsStore.totalCount }}</div>
        <div class="stat-label">累计番茄</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">{{ statsStore.streak }}</div>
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
  padding: 20px;
}

.stats-header {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 16px;
}

.stat-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 24px;
}

.stat-card {
  background: var(--surface);
  border-radius: var(--radius);
  padding: 16px;
  text-align: center;
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  color: var(--tomato);
}

.stat-label {
  font-size: 12px;
  color: var(--text-dim);
  margin-top: 4px;
}

.chart-section {
  background: var(--surface);
  border-radius: var(--radius);
  padding: 16px;
}

.chart-title {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 12px;
  color: var(--text-dim);
}
</style>
