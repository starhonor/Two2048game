const fs = require('fs');
const path = require('path');

// 1. 优化package.json配置
const packagePath = path.join(__dirname, 'package.json');
const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));

// 添加优化配置
packageJson.build = {
  ...packageJson.build,
  asar: true,
  compression: 'maximum',
  removePackageScripts: true,
  win: {
    target: [
      {
        target: 'appx',
        arch: ['x64']
      }
    ],
    icon: 'icons/app-icon.ico'
  },
  appx: {
    identityName: 'Two2048',
    publisher: 'CN=YourPublisherName',
    publisherDisplayName: 'Your Company Name',
    applicationId: 'Two2048',
    showNameOnTiles: true
  },
  extraResources: [
    {
      from: "assets",
      to: "assets",
      filter: ["**/*"]
    }
  ]
};

// 添加商店发布脚本
packageJson.scripts = {
  ...packageJson.scripts,
  "build-store": "electron-builder build --publish always",
  "pack-appx": "electron-builder build --win --x64 --appx"
};

fs.writeFileSync(packagePath, JSON.stringify(packageJson, null, 2));

// 2. 创建AppX清单文件
const manifestContent = `<?xml version="1.0" encoding="utf-8"?>
<Package xmlns="http://schemas.microsoft.com/appx/manifest/foundation/windows10"
         xmlns:uap="http://schemas.microsoft.com/appx/manifest/uap/windows10"
         xmlns:rescap="http://schemas.microsoft.com/appx/manifest/foundation/windows10/restrictedcapabilities">
  <Identity Name="${packageJson.name}"
            Publisher="CN=YourPublisherName"
            Version="1.0.0.0"/>
  <Properties>
    <DisplayName>${packageJson.name}</DisplayName>
    <PublisherDisplayName>Your Company Name</PublisherDisplayName>
    <Logo>icons\\icon-150x150.png</Logo>
  </Properties>
  <Resources>
    <Resource Language="en-us"/>
  </Resources>
  <Dependencies>
    <TargetDeviceFamily Name="Windows.Desktop" MinVersion="10.0.16299.0" MaxVersionTested="10.0.19041.0"/>
  </Dependencies>
  <Capabilities>
    <rescap:Capability Name="runFullTrust"/>
  </Capabilities>
  <Applications>
    <Application Id="App" Executable="Two2048.exe" EntryPoint="Windows.FullTrustApplication">
      <uap:VisualElements DisplayName="${packageJson.name}"
                         Description="${packageJson.description}"
                         BackgroundColor="transparent"
                         Square150x150Logo="icons\\icon-150x150.png"
                         Square44x44Logo="icons\\icon-44x44.png">
        <uap:DefaultTile Wide310x150Logo="icons\\icon-310x310.png"/>
      </uap:VisualElements>
    </Application>
  </Applications>
</Package>`;

fs.writeFileSync(path.join(__dirname, 'appx-manifest.xml'), manifestContent);

console.log('优化配置已完成！');
console.log('请运行以下命令进行AppX打包：');
console.log('npm run pack-appx');
console.log('如需发布到微软商店，请先获取开发者账号并配置签名证书');