const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  // Settings
  getSettings: () => ipcRenderer.invoke('settings:get'),
  saveSettings: (settings) => ipcRenderer.invoke('settings:save', settings),

  // Todos
  getTodos: () => ipcRenderer.invoke('todos:get'),
  saveTodos: (todos) => ipcRenderer.invoke('todos:save', todos),

  // Stats
  getStats: () => ipcRenderer.invoke('stats:get'),
  recordCompletion: (record) => ipcRenderer.invoke('stats:record', record),

  // Window
  minimizeToTray: () => ipcRenderer.invoke('window:minimize'),

  // Notification
  showNotification: (options) => ipcRenderer.invoke('notification:show', options),

  // Tray tooltip update
  updateTrayTooltip: (tooltip) => ipcRenderer.invoke('tray:tooltip', tooltip)
})
