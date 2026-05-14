<template>
  <div
    :class="['todo-item', { active: isActive, completed: todo.completed }]"
    @click="$emit('select', todo.id)"
  >
    <button class="checkbox" @click.stop="$emit('toggle', todo.id)">
      <span v-if="todo.completed" class="check">✓</span>
    </button>
    <span :class="['title', { done: todo.completed }]">{{ todo.title }}</span>
    <span class="pomodoro-badge">{{ todo.completedPomodoros }}/{{ todo.estimatedPomodoros }}</span>
    <button class="delete-btn" @click.stop="$emit('remove', todo.id)">×</button>
  </div>
</template>

<script setup>
defineProps({
  todo: Object,
  isActive: Boolean
})
defineEmits(['select', 'toggle', 'remove'])
</script>

<style scoped>
.todo-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-radius: var(--radius);
  cursor: pointer;
  transition: background 0.15s;
}

.todo-item:hover {
  background: rgba(255,255,255,0.04);
}

.todo-item.active {
  background: rgba(224,136,80,0.1);
  border-left: 3px solid var(--tomato);
}

.checkbox {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 2px solid var(--text-dim);
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all 0.2s;
}

.check {
  font-size: 12px;
  color: var(--green);
}

.title {
  flex: 1;
  font-size: 14px;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.title.done {
  text-decoration: line-through;
  color: var(--text-dim);
}

.pomodoro-badge {
  font-size: 12px;
  color: var(--text-dim);
  background: rgba(255,255,255,0.06);
  padding: 2px 8px;
  border-radius: 10px;
  flex-shrink: 0;
}

.delete-btn {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: transparent;
  color: var(--text-dim);
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  opacity: 0;
  transition: all 0.15s;
}

.todo-item:hover .delete-btn {
  opacity: 1;
}

.delete-btn:hover {
  background: rgba(224,136,80,0.2);
  color: var(--tomato);
}
</style>
