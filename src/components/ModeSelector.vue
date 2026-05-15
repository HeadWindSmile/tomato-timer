<template>
  <div class="mode-selector">
    <button
      v-for="m in modes"
      :key="m.id"
      :class="['mode-btn', { active: modelValue === m.id }]"
      :style="modelValue === m.id ? { '--mode-color': MODE_COLORS[m.id], '--mode-glow': MODE_COLORS[m.id] + '60' } : {}"
      @click="$emit('update:modelValue', m.id)"
    >
      {{ m.label }}
    </button>
  </div>
</template>

<script setup>
import { MODES, MODE_LABELS, MODE_COLORS } from '../utils/constants'

defineProps({ modelValue: String })
defineEmits(['update:modelValue'])

const modes = Object.values(MODES).map(id => ({ id, label: MODE_LABELS[id] }))
</script>

<style scoped>
.mode-selector {
  display: flex;
  gap: 6px;
  justify-content: center;
  padding: 4px;
  background: var(--surface);
  border-radius: var(--radius-pill);
  border: 1px solid var(--border);
}

.mode-btn {
  padding: 7px 18px;
  border-radius: var(--radius-pill);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.5px;
  background: transparent;
  color: var(--text-dim);
  transition: all var(--ease-normal);
  position: relative;
}

.mode-btn:hover:not(.active) {
  color: var(--text);
  background: rgba(255,255,255,0.05);
}

.mode-btn.active {
  background: var(--mode-color);
  color: #fff;
  box-shadow: 0 0 12px var(--mode-glow), 0 2px 8px rgba(0,0,0,0.4);
  animation: neon-pulse 3s ease-in-out infinite;
}

.mode-btn:active {
  transform: scale(0.96);
}
</style>
