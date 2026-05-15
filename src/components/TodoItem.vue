<template>
  <div
    :class="['todo-item', { active: isActive, completed: todo.completed }]"
    @click="$emit('select', todo.id)"
  >
    <button class="checkbox" @click.stop="$emit('toggle', todo.id)">
      <span v-if="todo.completed" class="check">
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
          <path d="M2 5l2.5 2.5L8 3" />
        </svg>
      </span>
    </button>
    <span :class="['title', { done: todo.completed }]">{{ todo.title }}</span>
    <span :class="['pomodoro-badge', { complete: todo.completedPomodoros >= todo.estimatedPomodoros }]">
      {{ todo.completedPomodoros }}/{{ todo.estimatedPomodoros }}
    </span>
    <button class="delete-btn" @click.stop="$emit('remove', todo.id)">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
        <path d="M3 3l6 6M9 3l-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"/>
      </svg>
    </button>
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
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 12px;
  padding-left: 14px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: background var(--ease-fast);
  background: transparent;
}

.todo-item::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  width: 2px;
  height: 0;
  border-radius: 1px;
  background: var(--neon-pink);
  box-shadow: 0 0 6px var(--neon-pink);
  transform: translateY(-50%);
  transition: all var(--ease-normal);
}

.todo-item:hover {
  background: rgba(255,255,255,0.02);
}

.todo-item.active {
  background: rgba(247,37,133,0.06);
}

.todo-item.active::before {
  height: 60%;
}

.checkbox {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 1.5px solid var(--text-dim);
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all var(--ease-normal);
  padding: 0;
}

.checkbox:hover {
  border-color: var(--neon-cyan);
  box-shadow: 0 0 6px rgba(0,245,212,0.3);
}

.todo-item.completed .checkbox {
  background: var(--neon-cyan);
  border-color: var(--neon-cyan);
  box-shadow: 0 0 6px rgba(0,245,212,0.4);
}

.check {
  color: #fff;
  opacity: 0;
  transform: scale(0);
  transition: all var(--ease-fast);
}

.todo-item.completed .check {
  opacity: 1;
  transform: scale(1);
}

.title {
  flex: 1;
  font-size: 13px;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--text);
  transition: color var(--ease-normal);
}

.title.done {
  text-decoration: line-through;
  color: var(--text-dim);
  opacity: 0.5;
}

.pomodoro-badge {
  font-size: 10px;
  font-family: 'Orbitron', monospace;
  font-weight: 500;
  color: var(--text-dim);
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.06);
  padding: 2px 7px;
  border-radius: var(--radius-pill);
  flex-shrink: 0;
  transition: all var(--ease-normal);
}

.pomodoro-badge.complete {
  color: #fff;
  background: var(--neon-pink);
  border-color: var(--neon-pink);
  box-shadow: 0 0 6px rgba(247,37,133,0.4);
}

.delete-btn {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: transparent;
  color: var(--text-dim);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  opacity: 0;
  padding: 0;
  transition: all var(--ease-normal);
}

.todo-item:hover .delete-btn {
  opacity: 1;
}

.delete-btn:hover {
  color: var(--neon-pink);
  background: rgba(247,37,133,0.15);
}
</style>
