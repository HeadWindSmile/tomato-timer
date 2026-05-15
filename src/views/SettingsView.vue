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
        <label>长休息间隔</label>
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
  padding: 18px;
}

.settings-header {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 18px;
  letter-spacing: 1px;
  color: var(--neon-cyan);
  text-shadow: 0 0 10px rgba(0,245,212,0.3);
}

.setting-group {
  margin-bottom: 20px;
  background: var(--surface);
  border-radius: var(--radius);
  padding: 12px;
  border: 1px solid var(--border);
}

.group-title {
  font-size: 10px;
  color: var(--text-dim);
  margin-bottom: 10px;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
}

.setting-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 6px;
  border-radius: var(--radius-sm);
  transition: background var(--ease-fast);
}

.setting-row:hover {
  background: rgba(255,255,255,0.02);
}

.setting-row label {
  flex: 1;
  font-size: 13px;
  color: var(--text);
}

.setting-row input[type="range"] {
  width: 90px;
  height: 4px;
  -webkit-appearance: none;
  appearance: none;
  background: linear-gradient(90deg, var(--neon-pink), var(--neon-purple));
  border-radius: 2px;
  outline: none;
}

.setting-row input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 6px rgba(247,37,133,0.5);
  cursor: pointer;
  transition: box-shadow var(--ease-normal);
}

.setting-row input[type="range"]:hover::-webkit-slider-thumb {
  box-shadow: 0 0 10px rgba(247,37,133,0.7);
}

.val {
  font-family: 'Orbitron', monospace;
  font-size: 12px;
  font-weight: 600;
  color: var(--neon-pink);
  min-width: 36px;
  text-align: right;
  text-shadow: 0 0 6px rgba(247,37,133,0.4);
}
</style>
