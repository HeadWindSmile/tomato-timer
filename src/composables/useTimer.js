import { ref, computed } from 'vue'

export function useTimer() {
  const remaining = ref(0)
  const total = ref(0)
  const isRunning = ref(false)
  const isPaused = ref(false)
  let intervalId = null
  let endTime = null

  const progress = computed(() => {
    if (total.value === 0) return 1
    return remaining.value / total.value
  })

  function start(onTick, onComplete) {
    if (isRunning.value) return
    if (remaining.value <= 0) return

    endTime = Date.now() + remaining.value * 1000
    isRunning.value = true
    isPaused.value = false

    intervalId = setInterval(() => {
      const msLeft = endTime - Date.now()
      remaining.value = Math.max(0, Math.ceil(msLeft / 1000))
      onTick?.(remaining.value)

      if (msLeft <= 0) {
        stop()
        remaining.value = 0
        onComplete?.()
      }
    }, 250)
  }

  function pause() {
    if (!isRunning.value) return
    // Recalculate remaining before clearing interval
    if (endTime) {
      remaining.value = Math.max(0, Math.ceil((endTime - Date.now()) / 1000))
    }
    clearInterval(intervalId)
    intervalId = null
    endTime = null
    isRunning.value = false
    isPaused.value = true
  }

  function stop() {
    clearInterval(intervalId)
    intervalId = null
    endTime = null
    isRunning.value = false
    isPaused.value = false
  }

  function reset(seconds) {
    stop()
    remaining.value = seconds
    total.value = seconds
  }

  return { remaining, total, isRunning, isPaused, progress, start, pause, stop, reset }
}
