<template>
  <div class="controls">
    <button
      v-if="!isRunning"
      class="btn primary"
      @click="$emit('start')"
    >
      <svg v-if="!isPaused" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
        <polygon points="6,3 17,10 6,17" />
      </svg>
      <svg v-else width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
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
  gap: 16px;
  align-items: center;
  justify-content: center;
  margin-top: 8px;
}

.btn {
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  color: var(--text);
}

.btn.primary {
  width: 64px;
  height: 64px;
  background: var(--tomato);
  box-shadow: 0 4px 20px rgba(224,136,80,0.3);
}

.btn.primary:hover {
  background: var(--tomato-dark);
  transform: scale(1.05);
}

.btn.secondary {
  width: 40px;
  height: 40px;
  background: var(--surface);
  color: var(--text-dim);
}

.btn.secondary:hover {
  background: var(--surface-light);
  color: var(--text);
}
</style>
