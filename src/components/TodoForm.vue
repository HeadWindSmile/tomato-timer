<template>
  <form class="todo-form" @submit.prevent="handleSubmit">
    <input
      v-model="title"
      class="input"
      type="text"
      placeholder="输入任务..."
      maxlength="50"
    />
    <select v-model="estimated" class="select">
      <option :value="1">1</option>
      <option :value="2">2</option>
      <option :value="3">3</option>
      <option :value="4">4</option>
      <option :value="5">5</option>
      <option :value="6">6</option>
    </select>
    <button type="submit" class="add-btn">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
        <path d="M8 2v12M2 8h12" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>
      </svg>
    </button>
  </form>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add'])
const title = ref('')
const estimated = ref(1)

function handleSubmit() {
  const t = title.value.trim()
  if (!t) return
  emit('add', t, estimated.value)
  title.value = ''
  estimated.value = 1
}
</script>

<style scoped>
.todo-form {
  display: flex;
  gap: 6px;
  align-items: center;
}

.input {
  flex: 1;
  height: 34px;
  padding: 0 12px;
  border-radius: var(--radius);
  background: var(--surface);
  color: var(--text);
  font-size: 13px;
  border: 1px solid var(--border);
  transition: all var(--ease-normal);
}

.input:hover {
  border-color: rgba(0,245,212,0.2);
}

.input:focus {
  border-color: var(--neon-cyan);
  box-shadow: 0 0 0 1px var(--neon-cyan), 0 0 8px rgba(0,245,212,0.2);
}

.input::placeholder {
  color: var(--text-dim);
  font-style: italic;
}

.select {
  height: 34px;
  padding: 0 8px;
  border-radius: var(--radius);
  background: var(--surface);
  color: var(--neon-cyan);
  font-size: 12px;
  font-family: 'Orbitron', monospace;
  font-weight: 500;
  cursor: pointer;
  border: 1px solid var(--border);
  transition: all var(--ease-normal);
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%236a6a8a'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 6px center;
  padding-right: 24px;
}

.select:hover {
  border-color: rgba(0,245,212,0.3);
}

.select:focus {
  border-color: var(--neon-cyan);
  box-shadow: 0 0 0 1px var(--neon-cyan);
}

.add-btn {
  width: 34px;
  height: 34px;
  border-radius: var(--radius);
  background: linear-gradient(135deg, var(--neon-cyan), #00b4d8);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all var(--ease-normal);
  box-shadow: 0 0 8px rgba(0,245,212,0.3);
}

.add-btn:hover {
  box-shadow: 0 0 14px rgba(0,245,212,0.5);
  transform: scale(1.05);
}

.add-btn:active {
  transform: scale(0.92);
}
</style>
