const { ipcMain, Notification } = require('electron')
const store = require('./store')

function registerIpcHandlers(mainWindow) {
  // Settings
  ipcMain.handle('settings:get', () => {
    return store.get('settings')
  })

  ipcMain.handle('settings:save', (_e, settings) => {
    store.set('settings', settings)
  })

  // Todos
  ipcMain.handle('todos:get', () => {
    return store.get('todos')
  })

  ipcMain.handle('todos:save', (_e, todos) => {
    store.set('todos', todos)
  })

  // Stats
  ipcMain.handle('stats:get', () => {
    return store.get('stats')
  })

  ipcMain.handle('stats:record', (_e, record) => {
    const stats = store.get('stats')
    stats.push(record)
    store.set('stats', stats)
  })

  // Window
  ipcMain.handle('window:minimize', () => {
    if (mainWindow) mainWindow.hide()
  })

  // Notification
  ipcMain.handle('notification:show', (_e, { title, body }) => {
    const notif = new Notification({ title, body })
    notif.show()
  })

  // Tray tooltip
  ipcMain.handle('tray:tooltip', (_e, tooltip) => {
    const { updateTrayTooltip } = require('./tray')
    updateTrayTooltip(tooltip)
  })
}

module.exports = { registerIpcHandlers }
