const { contextBridge, ipcRenderer } = require('electron');

// 暴露安全的API到渲染进程
contextBridge.exposeInMainWorld('electronAPI', {
  // 窗口控制
  minimizeWindow: () => ipcRenderer.send('minimize-window'),
  closeWindow: () => ipcRenderer.send('close-window'),
  
  // 窗口拖动相关
  startDrag: (x, y) => ipcRenderer.send('start-drag', x, y),
  dragMove: (x, y) => ipcRenderer.send('drag-move', x, y),
  stopDrag: () => ipcRenderer.send('stop-drag')
});

// 添加标题栏拖动功能
document.addEventListener('DOMContentLoaded', () => {
  const titlebar = document.querySelector('.titlebar');
  let isDragging = false;
  
  titlebar.addEventListener('mousedown', (e) => {
    isDragging = true;
    window.electronAPI.startDrag(e.screenX, e.screenY);
  });
  
  document.addEventListener('mousemove', (e) => {
    if (isDragging) {
      window.electronAPI.dragMove(e.screenX, e.screenY);
    }
  });
  
  document.addEventListener('mouseup', () => {
    if (isDragging) {
      isDragging = false;
      window.electronAPI.stopDrag();
    }
  });
});
