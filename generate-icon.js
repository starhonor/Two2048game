const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// 检查ImageMagick是否安装
try {
  execSync('magick -version');
} catch (e) {
  console.error('ImageMagick未安装，请先安装ImageMagick');
  process.exit(1);
}

// 定义需要的尺寸
const sizes = [16, 32, 48, 64, 128, 256];

// 临时目录
const tempDir = path.join(__dirname, 'temp-icons');
if (!fs.existsSync(tempDir)) {
  fs.mkdirSync(tempDir);
}

// 从app-icon.png生成各个尺寸的图标
console.log('正在生成图标尺寸...');
sizes.forEach(size => {
  const outputPath = path.join(tempDir, `icon-${size}x${size}.png`);
  execSync(`magick convert icons/app-icon.png -resize ${size}x${size} ${outputPath}`);
});

// 合并所有尺寸到一个.ico文件
console.log('正在创建.ico文件...');
const icoPath = path.join(__dirname, 'icons', 'app-icon.ico');
const inputFiles = sizes.map(size => path.join(tempDir, `icon-${size}x${size}.png`)).join(' ');
execSync(`magick convert ${inputFiles} ${icoPath}`);

// 清理临时文件
fs.rmSync(tempDir, { recursive: true, force: true });

console.log(`成功生成新的.ico文件: ${icoPath}`);
console.log('请重新运行打包命令以应用新的图标文件。');