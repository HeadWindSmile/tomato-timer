import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useTodosStore = defineStore('todos', () => {
  const items = ref([])
  const activeTodoId = ref(null)
  const loaded = ref(false)

  async function load() {
    try {
      const saved = await window.electronAPI.getTodos()
      if (saved) items.value = saved
    } catch { /* ignore */ }
    loaded.value = true
  }

  async function save() {
    try {
      await window.electronAPI.saveTodos(items.value)
    } catch { /* ignore */ }
  }

  watch(items, save, { deep: true })

  function add(title, estimatedPomodoros = 1) {
    items.value.push({
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      title,
      completed: false,
      estimatedPomodoros,
      completedPomodoros: 0,
      createdAt: new Date().toISOString()
    })
  }

  function remove(id) {
    items.value = items.value.filter(t => t.id !== id)
    if (activeTodoId.value === id) activeTodoId.value = null
  }

  function toggle(id) {
    const todo = items.value.find(t => t.id === id)
    if (todo) todo.completed = !todo.completed
  }

  function incrementPomodoro(id) {
    const todo = items.value.find(t => t.id === id)
    if (todo) todo.completedPomodoros++
  }

  return { items, activeTodoId, loaded, load, add, remove, toggle, incrementPomodoro }
})
