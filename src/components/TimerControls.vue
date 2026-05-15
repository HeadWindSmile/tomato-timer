<template>
  <div class="controls">
    <button
      v-if="!isRunning"
      class="btn primary"
      @click="$emit('start')"
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
        <polygon points="6,3 17,10 6,17" />
      </svg>
    </button>
    <button v-else class="btn primary" @click="$emit('pause')">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
        <rect x="5" y="3" width="3" height="14" rx="1" />
        <rect x="12" y="3" width="3" height="14" rx="1" />
      </svg>
    </button>
    <button class="btn secondary" @click="$emit('reset')">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
        <path d="M13.65 2.35A8 8 0 1 0 16 8h-2a6 6 0 1 1-1.76-4.24L10 6h6V0l-2.35 2.35z" />
      </svg>
    </button>
  </div>
</template>

<script setup>
defineProps({
  isRunning: Boolean,
  isPaused: Boolean
})
defineEmits(['start', 'pause', 'reset'])
</script>

<style scoped>
.controls {
  display: flex;
  gap: 18px;
  align-items: center;
  justify-content: center;
  margin-top: 8px;
}

.btn {
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--ease-normal);
  color: var(--text);
}

.btn.primary {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, var(--neon-pink), #b5179e);
  box-shadow: 0 0 15px rgba(247,37,133,0.4), 0 4px 12px rgba(0,0,0,0.4);
  animation: neon-pulse 4s ease-in-out infinite;
}

.btn.primary:hover {
  box-shadow: 0 0 25px rgba(247,37,133,0.6), 0 4px 16px rgba(0,0,0,0.5);
  transform: scale(1.06);
}

.btn.primary:active {
  transform: scale(0.95);
}

.btn.secondary {
  width: 38px;
  height: 38px;
  background: var(--surface-light);
  color: var(--text-dim);
  border: 1px solid var(--border);
}

.btn.secondary:hover {
  color: var(--neon-cyan);
  border-color: rgba(0,245,212,0.2);
  box-shadow: 0 0 10px rgba(0,245,212,0.15);
}

.btn.secondary:active {
  transform: scale(0.95);
}

.btn.secondary:hover svg {
  transform: rotate(-90deg);
}

.btn.secondary svg {
  transition: transform var(--ease-normal);
}
</style>
