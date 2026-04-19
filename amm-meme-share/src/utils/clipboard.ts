// src/utils/clipboard.ts

/**
 * 将图片复制到剪贴板（统一转换为 PNG 格式）
 * @param imagePath - 图片的 URL 或路径
 * @returns Promise<boolean> - 复制是否成功
 */
export const copyImageToClipboard = async (imagePath: string): Promise<boolean> => {
  try {
    // 获取图片数据
    const response = await fetch(imagePath);
    if (!response.ok) {
      throw new Error(`图片加载失败: ${response.status}`);
    }
    
    const blob = await response.blob();
    
    // 统一转换为 PNG 格式
    const pngBlob = await convertToPNG(blob);
    
    // 复制到剪贴板
    await navigator.clipboard.write([
      new ClipboardItem({
        'image/png': pngBlob,
      }),
    ]);
    
    return true;
  } catch (err) {
    console.error('复制失败:', err);
    return false;
  }
};

/**
 * 将任意图片 Blob 转换为 PNG 格式
 * @param blob - 原始图片 Blob
 * @returns Promise<Blob> - PNG 格式的 Blob
 */
const convertToPNG = (blob: Blob): Promise<Blob> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    // 设置跨域属性（如果图片来自同源可忽略，但保留更安全）
    img.crossOrigin = 'anonymous';
    
    img.onload = () => {
      // 设置 canvas 尺寸为图片原始尺寸
      canvas.width = img.width;
      canvas.height = img.height;
      
      // 绘制图片
      ctx?.drawImage(img, 0, 0);
      
      // 转换为 PNG Blob
      canvas.toBlob((pngBlob) => {
        if (pngBlob) {
          // 清理临时 URL
          URL.revokeObjectURL(img.src);
          resolve(pngBlob);
        } else {
          reject(new Error('PNG 转换失败'));
        }
      }, 'image/png');
    };
    
    img.onerror = () => {
      // 清理临时 URL
      URL.revokeObjectURL(img.src);
      reject(new Error('图片加载失败，请检查图片格式是否正确'));
    };
    
    // 创建临时 URL 并加载图片
    img.src = URL.createObjectURL(blob);
  });
};


/**
 * 检查剪贴板 API 是否可用
 * @returns boolean
 */
export const isClipboardAPIAvailable = (): boolean => {
  return !!(navigator.clipboard && navigator.clipboard.write);
};
