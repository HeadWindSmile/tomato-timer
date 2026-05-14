<template>
  <form class="todo-form" @submit.prevent="handleSubmit">
    <input
      v-model="title"
      class="input"
      type="text"
      placeholder="添加新任务..."
      maxlength="50"
    />
    <select v-model="estimated" class="select">
      <option :value="1">1🍅</option>
      <option :value="2">2🍅</option>
      <option :value="3">3🍅</option>
      <option :value="4">4🍅</option>
      <option :value="5">5🍅</option>
      <option :value="6">6🍅</option>
    </select>
    <button type="submit" class="add-btn">+</button>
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
  gap: 8px;
  align-items: center;
}

.input {
  flex: 1;
  padding: 8px 12px;
  border-radius: var(--radius);
  background: var(--surface-light);
  color: var(--text);
  font-size: 14px;
}

.input::placeholder {
  color: var(--text-dim);
}

.select {
  padding: 8px 6px;
  border-radius: var(--radius);
  background: var(--surface-light);
  color: var(--text);
  font-size: 13px;
  cursor: pointer;
}

.add-btn {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--tomato);
  color: #fff;
  font-size: 20px;
  font-weight: 300;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background 0.2s;
}

.add-btn:hover {
  background: var(--tomato-dark);
}
</style>
