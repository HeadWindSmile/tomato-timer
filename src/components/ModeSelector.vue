<template>
  <div class="mode-selector">
    <button
      v-for="m in modes"
      :key="m.id"
      :class="['mode-btn', { active: modelValue === m.id }]"
      :style="modelValue === m.id ? { background: MODE_COLORS[m.id], color: '#fff' } : {}"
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
  gap: 8px;
  justify-content: center;
}

.mode-btn {
  padding: 8px 20px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
  background: var(--surface);
  color: var(--text-dim);
  transition: all 0.2s;
}

.mode-btn:hover:not(.active) {
  background: var(--surface-light);
  color: var(--text);
}
</style>
