<template>
  <div class="settings-view">
    <div class="settings-header">设置</div>

    <div class="setting-group">
      <div class="group-title">时长（分钟）</div>
      <div class="setting-row">
        <label>番茄钟</label>
        <input type="range" min="5" max="120" step="5"
          v-model.number="s.pomodoroDuration" />
        <span class="val">{{ s.pomodoroDuration }}</span>
      </div>
      <div class="setting-row">
        <label>短休息</label>
        <input type="range" min="1" max="30" step="1"
          v-model.number="s.shortBreakDuration" />
        <span class="val">{{ s.shortBreakDuration }}</span>
      </div>
      <div class="setting-row">
        <label>长休息</label>
        <input type="range" min="5" max="60" step="5"
          v-model.number="s.longBreakDuration" />
        <span class="val">{{ s.longBreakDuration }}</span>
      </div>
      <div class="setting-row">
        <label>长休息间隔（番茄数）</label>
        <input type="range" min="2" max="10" step="1"
          v-model.number="s.longBreakInterval" />
        <span class="val">{{ s.longBreakInterval }}</span>
      </div>
    </div>

    <div class="setting-group">
      <div class="group-title">自动化</div>
      <div class="setting-row">
        <label>自动开始休息</label>
        <Toggle v-model="s.autoStartBreaks" />
      </div>
      <div class="setting-row">
        <label>自动开始番茄</label>
        <Toggle v-model="s.autoStartPomodoros" />
      </div>
    </div>

    <div class="setting-group">
      <div class="group-title">通知与音效</div>
      <div class="setting-row">
        <label>系统通知</label>
        <Toggle v-model="s.notificationEnabled" />
      </div>
      <div class="setting-row">
        <label>提示音</label>
        <Toggle v-model="s.soundEnabled" />
      </div>
      <div class="setting-row" v-if="s.soundEnabled">
        <label>音量</label>
        <input type="range" min="0" max="100" step="5"
          v-model.number="volumePercent" />
        <span class="val">{{ volumePercent }}%</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useSettingsStore } from '../stores/settings'
import Toggle from '../components/Toggle.vue'

const store = useSettingsStore()
const s = store.settings

const volumePercent = computed({
  get: () => Math.round(s.soundVolume * 100),
  set: (v) => { s.soundVolume = v / 100 }
})

onMounted(() => { store.load() })
</script>

<style scoped>
.settings-view {
  padding: 20px;
}

.settings-header {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 20px;
}

.setting-group {
  margin-bottom: 24px;
}

.group-title {
  font-size: 13px;
  color: var(--text-dim);
  margin-bottom: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.setting-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 0;
}

.setting-row label {
  flex: 1;
  font-size: 14px;
}

.setting-row input[type="range"] {
  width: 100px;
  accent-color: var(--tomato);
}

.val {
  font-size: 14px;
  color: var(--tomato);
  min-width: 30px;
  text-align: right;
}
</style>
