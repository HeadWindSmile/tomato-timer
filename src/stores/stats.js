import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { toDateStr, getLast7Days } from '../utils/time'

export const useStatsStore = defineStore('stats', () => {
  const records = ref([])
  const loaded = ref(false)

  async function load() {
    try {
      const saved = await window.electronAPI.getStats()
      if (saved) records.value = saved
    } catch { /* ignore */ }
    loaded.value = true
  }

  const todayCount = computed(() => {
    const today = toDateStr()
    return records.value.filter(r => r.date === today && r.type === 'pomodoro').length
  })

  const todayMinutes = computed(() => {
    const today = toDateStr()
    return records.value
      .filter(r => r.date === today && r.type === 'pomodoro')
      .reduce((sum, r) => sum + r.duration, 0)
  })

  const totalCount = computed(() => {
    return records.value.filter(r => r.type === 'pomodoro').length
  })

  const weeklyData = computed(() => {
    const days = getLast7Days()
    return days.map(date => ({
      date,
      count: records.value.filter(r => r.date === date && r.type === 'pomodoro').length
    }))
  })

  const streak = computed(() => {
    let count = 0
    const today = new Date()
    for (let i = 0; i < 365; i++) {
      const d = new Date(today)
      d.setDate(d.getDate() - i)
      const ds = toDateStr(d)
      const hasRecord = records.value.some(r => r.date === ds && r.type === 'pomodoro')
      if (hasRecord) {
        count++
      } else if (i > 0) {
        break
      }
    }
    return count
  })

  async function addRecord(record) {
    const full = {
      ...record,
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      date: toDateStr(),
      completedAt: new Date().toISOString()
    }
    records.value.push(full)
    try {
      await window.electronAPI.recordCompletion(full)
    } catch { /* ignore */ }
  }

  return { records, loaded, load, todayCount, todayMinutes, totalCount, weeklyData, streak, addRecord }
})
