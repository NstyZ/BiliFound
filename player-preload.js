'use strict';
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('playerBridge', {
  exitFs: () => ipcRenderer.send('player:exit-fs'),
  toggleFs: () => ipcRenderer.send('player:toggle-fs'),
  wheel: (dy) => ipcRenderer.send('player:wheel', dy),
  volume: (v) => ipcRenderer.send('player:volume', v),
  sendDanmaku: (payload) => ipcRenderer.invoke('danmaku:send', payload),
  dmConfig: (cfg) => ipcRenderer.send('player:dm-config', cfg),
  rate: (v) => ipcRenderer.send('player:rate', v),
  setQuality: (qn) => ipcRenderer.send('player:quality-view', { qn }),
  ended: () => ipcRenderer.send('player:ended'),
  next: () => ipcRenderer.send('player:next'),
  toggleWide: () => ipcRenderer.send('player:widescreen'),
  danmakuOn: (on) => ipcRenderer.send('player:danmaku-on', !!on),
});
