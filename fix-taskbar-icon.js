/**
 * 修复Windows任务栏图标的脚本
 * 
 * 这个脚本修改main.js文件，确保Windows任务栏图标正确显示
 */
const fs = require('fs');
const path = require('path');

// 读取main.js文件
const mainJsPath = path.join(__dirname, 'main.js');
let mainJsContent = fs.readFileSync(mainJsPath, 'utf8');

// 修改图标设置部分
const updatedContent = mainJsContent.replace(
  `icon: path.join(__dirname, 'icons', process.platform === 'win32' ? 'app-icon.ico' : 'app-icon.icns'),`,
  `icon: path.join(__dirname, 'icons', process.platform === 'win32' ? 'app-icon.ico' : 'app-icon.icns'),
    // 确保Windows任务栏图标正确显示
    taskbarIcon: path.join(__dirname, 'icons', 'app-icon.ico'),`
);

// 添加任务栏图标设置
const updatedContent2 = updatedContent.replace(
  `// 加载index.html
  mainWindow.loadFile('index.html');`,
  `// 加载index.html
  mainWindow.loadFile('index.html');
  
  // 设置任务栏图标
  if (process.platform === 'win32') {
    mainWindow.setThumbarButtons([]);
    mainWindow.setIcon(path.join(__dirname, 'icons', 'app-icon.ico'));
  }`
);

// 写回文件
fs.writeFileSync(mainJsPath, updatedContent2, 'utf8');

console.log('任务栏图标设置已更新！请重新打包应用程序以应用更改。');