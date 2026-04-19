import os
import json
from PIL import Image

# 配置路径
PUBLIC_DIR = "public"
MEMES_DIR = os.path.join(PUBLIC_DIR, "memes")
OUTPUT_FILE = os.path.join(PUBLIC_DIR, "meme-manifest.json")

# 支持的图片格式
IMAGE_EXTENSIONS = {".gif", ".jpg", ".jpeg", ".png", ".webp", ".bmp"}

def get_image_size(file_path):
    """获取图片宽高，失败返回默认值"""
    try:
        with Image.open(file_path) as img:
            return img.width, img.height
    except Exception as e:
        print(f"⚠️ 无法读取尺寸: {os.path.basename(file_path)} - 使用默认值 300x200")
        return 300, 200

def scan_memes():
    manifest = []
    if not os.path.exists(MEMES_DIR):
        print(f"❌ 目录不存在: {MEMES_DIR}")
        return manifest

    for root, dirs, files in os.walk(MEMES_DIR):
        # 当前文件夹相对于 memes 的路径，用于提取 character 标签
        rel_dir = os.path.relpath(root, MEMES_DIR)
        if rel_dir == ".":
            character = "unknown"
        else:
            # 取第一级子目录名作为人物标签
            character = rel_dir.split(os.sep)[0]

        for file in files:
            ext = os.path.splitext(file)[1].lower()
            if ext not in IMAGE_EXTENSIONS:
                continue

            full_path = os.path.join(root, file)
            width, height = get_image_size(full_path)

            # 生成 URL 路径（统一使用正斜杠）
            rel_path = os.path.relpath(full_path, PUBLIC_DIR).replace("\\", "/")
            public_url = "/" + rel_path

            # 格式：去掉点号
            fmt = ext[1:]
            if fmt == "jpeg":
                fmt = "jpg"

            manifest.append({
                "path": public_url,
                "character": character,
                "format": fmt,
                "width": width,
                "height": height,
                "tags": []   # 可后续手动添加
            })

    return manifest

if __name__ == "__main__":
    data = scan_memes()
    with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    print(f"✅ 生成完成！共 {len(data)} 个表情包 → {OUTPUT_FILE}")