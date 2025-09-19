const { app, BrowserWindow, ipcMain, nativeImage } = require('electron');
const path = require('path');

// 保持对window对象的全局引用，如果不这样做，当JavaScript对象被垃圾回收时，window将自动关闭
let mainWindow;

function createWindow() {
  // 预先加载图标
  const iconPath = path.join(__dirname, 'icons', process.platform === 'win32' ? 'app-icon.ico' : 'app-icon.icns');
  const icon = nativeImage.createFromPath(iconPath);
  
  // 创建浏览器窗口
  mainWindow = new BrowserWindow({
    width: 1024,
    height: 768,
    frame: false, // 无边框窗口
    icon: icon, // 设置窗口图标
    resizable: true, // 允许窗口大小调整
    backgroundColor: '#e0e5ec', // 与页面背景色匹配
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true, // 启用上下文隔离
      nodeIntegration: false, // 禁用Node集成
      enableRemoteModule: false // 禁用远程模块
    },
    // 窗口阴影 - 增强拟物效果
    shadow: true
  });
  
  // 为Windows设置应用ID和任务栏图标
  if (process.platform === 'win32') {
    app.setAppUserModelId('com.electron.two2048');
  }

  // 加载index.html
  mainWindow.loadFile('index.html');
  
  // 设置任务栏图标
  if (process.platform === 'win32') {
    mainWindow.setThumbarButtons([]);
    mainWindow.setIcon(path.join(__dirname, 'icons', 'app-icon.ico'));
  }

  // 窗口移动功能 - 通过拖动标题栏实现
  let isDragging = false;
  let startX, startY;

  // 监听渲染进程的鼠标事件
  ipcMain.on('start-drag', (event, x, y) => {
    isDragging = true;
    startX = x;
    startY = y;
  });

  ipcMain.on('drag-move', (event, x, y) => {
    if (isDragging && mainWindow) {
      const [windowX, windowY] = mainWindow.getPosition();
      mainWindow.setPosition(
        windowX + (x - startX),
        windowY + (y - startY)
      );
    }
  });

  ipcMain.on('stop-drag', () => {
    isDragging = false;
  });

  // 窗口控制功能
  ipcMain.on('minimize-window', () => {
    if (mainWindow) {
      mainWindow.minimize();
    }
  });

  ipcMain.on('close-window', () => {
    if (mainWindow) {
      mainWindow.close();
    }
  });

  // 当窗口关闭时触发
  mainWindow.on('closed', () => {
    // 取消引用window对象，如果你的应用支持多窗口的话，通常会把多个window对象存放在一个数组里面，与此同时，你应该删除相应的元素
    mainWindow = null;
  });
}

// Electron会在初始化后并准备好创建浏览器窗口时，调用这个函数
// 部分API在ready事件触发后才能使用。
app.on('ready', createWindow);

// 当全部窗口关闭时退出。
app.on('window-all-closed', () => {
  // 在 macOS 上，除非用户用 Cmd + Q 确定地退出，否则绝大部分应用及其菜单栏会保持激活。
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  // 在macOS上，当单击dock图标并且没有其他窗口打开时，通常在应用程序中重新创建一个窗口。
  if (mainWindow === null) {
    createWindow();
  }
});
