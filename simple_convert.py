import os
from PIL import Image

# 输入输出路径
png_path = os.path.join('icons', 'app-icon.png')
ico_path = os.path.join('icons', 'app-icon.ico')

# 直接转换，不验证
img = Image.open(png_path)
img.save(ico_path, format='ICO')

print(f"ICO文件已生成: {ico_path}")
print("请重新运行打包命令")