const Store = require('electron-store')

const schema = {
  settings: {
    type: 'object',
    properties: {
      pomodoroDuration: { type: 'number', default: 25 },
      shortBreakDuration: { type: 'number', default: 5 },
      longBreakDuration: { type: 'number', default: 15 },
      longBreakInterval: { type: 'number', default: 4 },
      autoStartBreaks: { type: 'boolean', default: false },
      autoStartPomodoros: { type: 'boolean', default: false },
      soundEnabled: { type: 'boolean', default: true },
      notificationEnabled: { type: 'boolean', default: true },
      soundVolume: { type: 'number', default: 0.8 }
    },
    default: {}
  },
  todos: {
    type: 'array',
    default: []
  },
  stats: {
    type: 'array',
    default: []
  }
}

const store = new Store({ schema })
module.exports = store
