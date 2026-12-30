const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('protodesk', {
  isDesktop: true,
  getConfig: () => ipcRenderer.invoke('config:get'),
  saveConfig: (payload) => ipcRenderer.invoke('config:save', payload),
  openExternal: (url) => ipcRenderer.invoke('shell:openExternal', url),
  saveFile: (payload) => ipcRenderer.invoke('file:save', payload),
  generateAI: (payload) => ipcRenderer.invoke('ai:generate', payload)
});
