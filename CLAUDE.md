# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Desktop Pomodoro Timer (番茄钟) built with Electron + Vue 3 + Pinia. Window size 420x700, non-resizable, dark warm coffee-tone theme.

## Development Commands

```bash
npm run dev          # Start Vite + Electron (auto-reload on changes)
npm run build        # Build Vue frontend only
npm run electron:build  # Build frontend + package NSIS Windows installer (output: release/)
```

## Architecture

### Two-Process Structure

**Electron Main** (`electron/`) handles OS-level concerns: window lifecycle, system tray, file persistence, notifications. **Renderer** (`src/`) runs Vue 3 UI, timer countdown, and all state management.

### IPC Communication

All renderer-to-main communication flows through `electron/preload.js` via `contextBridge`. Renderer calls `window.electronAPI.*` methods. IPC handlers are in `electron/ipc.js`, persisted data is managed by `electron/store.js` (electron-store with schema). Three data domains: **settings**, **todos**, **stats** — each with `get`/`save` (or `record`) IPC channels.

### State Management (Pinia)

Four stores in `src/stores/`:
- **timer** — core state machine. Manages mode (pomodoro/shortBreak/longBreak), start/pause/reset/switchMode, completion transitions. On pomodoro completion: records stats, increments active todo's pomodoro count, plays sound, shows notification, auto-transitions to break (short or long based on `longBreakInterval`).
- **settings** — synced with electron-store via IPC. `deep: true` watch auto-saves on every change.
- **todos** — CRUD + `activeTodoId` tracking. Pomodoro count auto-incremented by timer store.
- **stats** — daily/weekly aggregation: `todayCount`, `todayMinutes`, `totalCount`, `weeklyData` (last 7 days), `streak` (consecutive days).

### Timer Engine

`src/composables/useTimer.js` — countdown engine using `Date.now()` to prevent setInterval drift. `start(onTick, onComplete)` computes `endTime = Date.now() + remaining * 1000` and ticks every 250ms. `pause()` recalculates remaining before clearing interval. No seconds parameter on `start()` — uses existing `remaining.value` to correctly handle resume from pause.

### UI

- `src/App.vue` — simple tab-based navigation (番茄钟/统计/设置), no Vue Router.
- Timer uses SVG animated circular progress ring (`stroke-dasharray`/`stroke-dashoffset`).
- Global CSS custom properties define warm coffee color scheme (`--bg`, `--surface`, `--tomato`, `--green`, `--blue`).

### Data Persistence

```js
// Settings: pomodoroDuration(25), shortBreakDuration(5), longBreakDuration(15),
// longBreakInterval(4), autoStartBreaks, autoStartPomodoros, soundEnabled,
// notificationEnabled, soundVolume(0.8)

// Todo: { id, title, completed, estimatedPomodoros, completedPomodoros, createdAt }

// Stat record: { id, date: 'YYYY-MM-DD', completedAt: ISO, duration: min, type }
```

### Tray

`electron/tray.js` — close-to-tray (window hidden, not destroyed), tray right-click menu: 显示窗口 / 退出应用. Click tray icon to show window. Tooltip updates with timer progress every 5 seconds.

### Build

`vite-plugin-electron` bundles Electron main process. `electron-builder` creates NSIS installer for Windows. `nodeIntegration: false`, `contextIsolation: true`. External: `electron`, `electron-store`.
