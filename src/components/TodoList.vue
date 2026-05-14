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
  padding: 0 20px 16px;
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 10px;
  color: var(--text-dim);
}

.items {
  margin-top: 10px;
  max-height: 200px;
  overflow-y: auto;
}

.empty {
  text-align: center;
  padding: 24px 0;
  color: var(--text-dim);
  font-size: 13px;
}
</style>
