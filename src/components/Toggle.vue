<template>
  <button :class="['toggle', { on: modelValue }]" @click="$emit('update:modelValue', !modelValue)">
    <span class="toggle-knob"></span>
  </button>
</template>

<script setup>
defineProps({ modelValue: Boolean })
defineEmits(['update:modelValue'])
</script>

<style scoped>
.toggle {
  width: 38px;
  height: 20px;
  border-radius: 10px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.1);
  position: relative;
  transition: all var(--ease-normal);
  flex-shrink: 0;
  cursor: pointer;
  padding: 0;
}

.toggle:hover {
  background: rgba(255,255,255,0.12);
  border-color: rgba(255,255,255,0.2);
}

.toggle.on {
  background: var(--neon-cyan);
  border-color: var(--neon-cyan);
  box-shadow: 0 0 8px rgba(0,245,212,0.4);
  animation: neon-pulse 4s ease-in-out infinite;
}

.toggle.on:hover {
  box-shadow: 0 0 14px rgba(0,245,212,0.5);
}

.toggle-knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0,0,0,0.4);
  transition: transform var(--ease-normal) cubic-bezier(0.4, 0, 0.2, 1);
}

.toggle.on .toggle-knob {
  transform: translateX(18px);
}
</style>
