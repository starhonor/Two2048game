/**
 * 修复Windows任务栏图标的专用脚本
 * 
 * 这个脚本修改package.json和main.js文件，确保Windows任务栏图标正确显示
 */
const fs = require('fs');
const path = require('path');

// 读取package.json文件
const packageJsonPath = path.join(__dirname, 'package.json');
let packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));

// 添加build配置
if (!packageJson.build) {
  packageJson.build = {};
}

// 设置Windows图标配置
packageJson.build.appId = 'com.electron.two2048';
packageJson.build.productName = 'Two2048';
packageJson.build.win = {
  icon: './icons/app-icon.ico',
  target: [
    {
      target: 'nsis',
      arch: ['x64']
    }
  ]
};

// 添加NSIS配置
packageJson.build.nsis = {
  oneClick: false,
  perMachine: true,
  allowToChangeInstallationDirectory: true,
  deleteAppDataOnUninstall: true,
  createDesktopShortcut: true,
  createStartMenuShortcut: true,
  shortcutName: 'Two2048'
};

// 写回package.json文件
fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2), 'utf8');

// 创建electron-builder配置文件
const builderConfigPath = path.join(__dirname, 'electron-builder.yml');
const builderConfig = `appId: com.electron.two2048
productName: Two2048
copyright: Copyright © 2025
directories:
  output: dist
  buildResources: icons
files:
  - "**/*"
  - "!**/*.{iml,o,hprof,orig,pyc,pyo,rbc,swp,csproj,sln,xproj}"
  - "!.editorconfig"
  - "!**/._*"
  - "!**/electron-builder.{yaml,yml,json,json5,toml}"
  - "!{.eslintignore,.eslintrc.cjs,.eslintrc.js,.eslintrc.json,.eslintrc.yaml,.eslintrc.yml,.prettierignore,.prettierrc,.prettierrc.cjs,.prettierrc.js,.prettierrc.json,.prettierrc.toml,.prettierrc.yaml,.prettierrc.yml}"
  - "!{.env,.env.*,.npmrc,.yarnrc,.yarnrc.yml}"
  - "!{yarn.lock,package-lock.json,npm-shrinkwrap.json,pnpm-lock.yaml}"
  - "!*.{iml,hprof,orig,pyc,pyo,rbc,swp}"
win:
  icon: icons/app-icon.ico
  target:
    - target: nsis
      arch:
        - x64
nsis:
  oneClick: false
  perMachine: true
  allowToChangeInstallationDirectory: true
  deleteAppDataOnUninstall: true
  createDesktopShortcut: true
  createStartMenuShortcut: true
  shortcutName: Two2048
`;

fs.writeFileSync(builderConfigPath, builderConfig, 'utf8');

// 创建一个新的打包脚本
const packageWinPath = path.join(__dirname, 'package-win.js');
const packageWinScript = `const builder = require('electron-builder');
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
`;

fs.writeFileSync(packageWinPath, packageWinScript, 'utf8');

// 更新package.json中的scripts
packageJson.scripts['build-win'] = 'node package-win.js';
fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2), 'utf8');

console.log('Windows图标配置已更新！');
console.log('请运行以下命令安装electron-builder并打包应用：');
console.log('npm install --save-dev electron-builder');
console.log('npm run build-win');