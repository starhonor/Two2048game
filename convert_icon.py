import os
import sys
from PIL import Image

def convert_png_to_ico():
    # 定义需要的尺寸
    sizes = [(16,16), (32,32), (48,48), (64,64), (128,128), (256,256)]
    
    # 输入输出路径
    png_path = os.path.join('icons', 'app-icon.png')
    ico_path = os.path.join('icons', 'app-icon.ico')
    
    try:
        # 检查PNG文件是否存在
        if not os.path.exists(png_path):
            print(f"错误: 找不到PNG文件 {png_path}")
            return False
            
        # 打开原始PNG图像
        img = Image.open(png_path)
        
        # 创建包含所有尺寸的ICO文件
        img.save(ico_path, sizes=sizes)
        
        # 验证生成的ICO文件
        if os.path.exists(ico_path):
            print(f"成功生成ICO文件: {ico_path}")
            
            # 检查ICO文件内容
            try:
                ico_img = Image.open(ico_path)
                print("ICO文件包含以下尺寸:")
                for size in ico_img.ico.sizes:
                    print(f"  - {size[0]}x{size[1]}")
                ico_img.close()
                return True
            except Exception as e:
                print(f"ICO文件验证失败: {str(e)}")
                return False
        else:
            print("错误: ICO文件生成失败")
            return False
            
    except Exception as e:
        print(f"转换过程中出错: {str(e)}")
        return False

if __name__ == "__main__":
    print("正在将PNG转换为ICO...")
    if convert_png_to_ico():
        print("转换成功完成！")
        print("请重新运行打包命令以应用新的图标文件。")
    else:
        print("转换失败，请检查错误信息。")
        sys.exit(1)