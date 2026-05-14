const { Tray, Menu, app } = require('electron')
const path = require('path')

let tray = null

function createTray(mainWindow) {
  // Use a simple icon - create inline or use placeholder
  const iconPath = path.join(__dirname, '../src/assets/icons/tray-icon.png')
  try {
    tray = new Tray(iconPath)
  } catch {
    // Fallback: no icon if file doesn't exist yet
    return
  }

  const contextMenu = Menu.buildFromTemplate([
    {
      label: '显示窗口',
      click: () => {
        mainWindow.show()
        mainWindow.focus()
      }
    },
    { type: 'separator' },
    {
      label: '退出应用',
      click: () => {
        app.isQuitting = true
        app.quit()
      }
    }
  ])

  tray.setToolTip('番茄钟')
  tray.setContextMenu(contextMenu)

  tray.on('click', () => {
    mainWindow.show()
    mainWindow.focus()
  })
}

function updateTrayTooltip(text) {
  if (tray) {
    tray.setToolTip(text)
  }
}

module.exports = { createTray, updateTrayTooltip }
