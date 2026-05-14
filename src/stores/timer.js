import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useTimer } from '../composables/useTimer'
import { useSettingsStore } from './settings'
import { useStatsStore } from './stats'
import { useTodosStore } from './todos'
import { MODES, MODE_LABELS, MODE_COLORS } from '../utils/constants'
import { formatTime } from '../utils/time'

export const useTimerStore = defineStore('timer', () => {
  const mode = ref(MODES.POMODORO)
  const completedPomodoros = ref(0)
  const timer = useTimer()

  const modeLabel = computed(() => MODE_LABELS[mode.value])
  const modeColor = computed(() => MODE_COLORS[mode.value])
  const timeText = computed(() => formatTime(timer.remaining.value))

  function getDuration() {
    const s = useSettingsStore()
    switch (mode.value) {
      case MODES.POMODORO: return s.settings.pomodoroDuration * 60
      case MODES.SHORT_BREAK: return s.settings.shortBreakDuration * 60
      case MODES.LONG_BREAK: return s.settings.longBreakDuration * 60
    }
  }

  function init() {
    if (timer.remaining.value <= 0 && timer.total.value <= 0) {
      const dur = getDuration()
      timer.remaining.value = dur
      timer.total.value = dur
    }
  }

  function start() {
    if (timer.remaining.value <= 0) {
      const dur = getDuration()
      timer.remaining.value = dur
      timer.total.value = dur
    }
    timer.start(onTick, onComplete)
  }

  function pause() {
    timer.pause()
  }

  function reset() {
    timer.reset(getDuration())
  }

  function switchMode(newMode) {
    mode.value = newMode
    timer.reset(getDuration())
  }

  function onTick(remaining) {
    // Update tray tooltip every 5 seconds
    if (remaining % 5 === 0) {
      try {
        window.electronAPI.updateTrayTooltip(`${modeLabel.value} - ${formatTime(remaining)}`)
      } catch { /* ignore */ }
    }
  }

  function onComplete() {
    const settings = useSettingsStore().settings
    const stats = useStatsStore()
    const todos = useTodosStore()

    if (mode.value === MODES.POMODORO) {
      completedPomodoros.value++

      // Record stats
      stats.addRecord({
        type: 'pomodoro',
        duration: useSettingsStore().settings.pomodoroDuration
      })

      // Increment active todo
      if (todos.activeTodoId) {
        todos.incrementPomodoro(todos.activeTodoId)
      }

      // Sound
      playSound(settings)

      // Notification
      if (settings.notificationEnabled) {
        showNotif('番茄钟完成', '休息一下吧！')
      }

      // Auto transition to break
      if (completedPomodoros.value % settings.longBreakInterval === 0) {
        switchMode(MODES.LONG_BREAK)
      } else {
        switchMode(MODES.SHORT_BREAK)
      }

      if (settings.autoStartBreaks) {
        start()
      }
    } else {
      // Break complete
      playSound(settings)

      if (settings.notificationEnabled) {
        showNotif('休息结束', '开始新的番茄钟吧！')
      }

      switchMode(MODES.POMODORO)

      if (settings.autoStartPomodoros) {
        start()
      }
    }
  }

  function playSound(settings) {
    if (!settings.soundEnabled) return
    try {
      const audio = new Audio()
      audio.volume = settings.soundVolume
      // Use a simple beep via Web Audio API
      const ctx = new (window.AudioContext || window.webkitAudioContext)()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.frequency.value = 800
      gain.gain.value = settings.soundVolume * 0.3
      osc.start()
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5)
      osc.stop(ctx.currentTime + 0.5)
    } catch { /* ignore */ }
  }

  function showNotif(title, body) {
    try {
      window.electronAPI.showNotification({ title, body })
    } catch { /* ignore */ }
  }

  return {
    mode, completedPomodoros,
    modeLabel, modeColor, timeText,
    isRunning: timer.isRunning,
    isPaused: timer.isPaused,
    progress: timer.progress,
    remaining: timer.remaining,
    total: timer.total,
    start, pause, reset, switchMode, init
  }
})
