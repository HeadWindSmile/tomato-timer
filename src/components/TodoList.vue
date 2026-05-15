<template>
  <div class="todo-list">
    <div class="section-title">任务列表</div>
    <TodoForm @add="handleAdd" />
    <div class="items">
      <TodoItem
        v-for="todo in todosStore.items"
        :key="todo.id"
        :todo="todo"
        :is-active="todo.id === todosStore.activeTodoId"
        @select="todosStore.activeTodoId = $event"
        @toggle="todosStore.toggle"
        @remove="todosStore.remove"
      />
      <div v-if="todosStore.items.length === 0" class="empty">
        暂无任务，添加一个开始吧
      </div>
    </div>
  </div>
</template>

<script setup>
import { useTodosStore } from '../stores/todos'
import TodoForm from './TodoForm.vue'
import TodoItem from './TodoItem.vue'

const todosStore = useTodosStore()

function handleAdd(title, estimated) {
  todosStore.add(title, estimated)
}
</script>

<style scoped>
.todo-list {
  padding: 0 18px 14px;
}

.section-title {
  font-size: 11px;
  font-weight: 600;
  margin-bottom: 8px;
  color: var(--text-dim);
  letter-spacing: 1.5px;
  text-transform: uppercase;
}

.items {
  margin-top: 8px;
  max-height: 280px;
  overflow-y: auto;
  scroll-behavior: smooth;
}

.empty {
  text-align: center;
  padding: 24px 0;
  color: var(--text-dim);
  font-size: 12px;
  font-style: italic;
}
</style>
