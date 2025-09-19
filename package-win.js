const builder = require('electron-builder');
const Platform = builder.Platform;

// 使用electron-builder打包Windows应用
builder.build({
  targets: Platform.WINDOWS.createTarget(),
  config: {
    appId: 'com.electron.two2048',
    productName: 'Two2048',
    win: {
      icon: './icons/app-icon.ico',
      target: [
        {
          target: 'nsis',
          arch: ['x64']
        }
      ]
    },
    nsis: {
      oneClick: false,
      perMachine: true,
      allowToChangeInstallationDirectory: true,
      deleteAppDataOnUninstall: true,
      createDesktopShortcut: true,
      createStartMenuShortcut: true,
      shortcutName: 'Two2048'
    }
  }
})
  .then(() => {
    console.log('打包成功！');
  })
  .catch((error) => {
    console.error('打包失败:', error);
  });
