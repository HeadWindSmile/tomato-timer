import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import electron from 'vite-plugin-electron'

export default defineConfig({
  plugins: [
    vue(),
    electron({
      entry: 'electron/main.js',
      onstart({ startup }) {
        startup()
      },
      vite: {
        build: {
          rollupOptions: {
            external: ['electron-store', 'electron']
          }
        }
      }
    })
  ]
})
