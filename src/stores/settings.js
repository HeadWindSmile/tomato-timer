import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useSettingsStore = defineStore('settings', () => {
  const settings = ref({
    pomodoroDuration: 25,
    shortBreakDuration: 5,
    longBreakDuration: 15,
    longBreakInterval: 4,
    autoStartBreaks: false,
    autoStartPomodoros: false,
    soundEnabled: true,
    notificationEnabled: true,
    soundVolume: 0.8
  })

  const loaded = ref(false)

  async function load() {
    try {
      const saved = await window.electronAPI.getSettings()
      if (saved) {
        Object.assign(settings.value, saved)
      }
    } catch { /* ignore */ }
    loaded.value = true
  }

  async function save() {
    try {
      await window.electronAPI.saveSettings(settings.value)
    } catch { /* ignore */ }
  }

  watch(settings, save, { deep: true })

  return { settings, loaded, load, save }
})
