'use strict';
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('liveBridge', {
  exitFs: () => ipcRenderer.send('live:exit-fs'),
  toggleFs: () => ipcRenderer.send('live:toggle-fs'),
  toggleWide: () => ipcRenderer.send('live:toggle-wide'),
  danmakuOn: (on) => ipcRenderer.send('live:danmaku-on', on),
  volume: (v) => ipcRenderer.send('live:volume-change', v),
  setQuality: (qn) => ipcRenderer.send('live:quality-view', qn),
  sendDanmaku: (payload) => ipcRenderer.invoke('live:send-dm-view', payload),
  shot: () => ipcRenderer.invoke('live:shot'),
});
