// src/components/MemeGrid.tsx
import { useState } from 'react';
import { copyImageToClipboard } from '../utils/clipboard';
import Toast from './Toast';

const MemeGrid = ({ memes }: { memes: any[] }) => {
  const [toast, setToast] = useState<{ message: string; key: number } | null>(null);

  const handleCopy = async (meme: any) => {
    const success = await copyImageToClipboard(meme.path);
    const message = success ? '✅ 已复制到剪贴板' : '❌ 复制失败';
    // 每次复制都生成新的 key，强制重新挂载 Toast 组件
    setToast({ message, key: Date.now() });
  };

  return (
    <>
      <div className="meme-grid">
        {memes.map((meme, idx) => (
          <div
            key={meme.path + idx}
            className="meme-card"
            onClick={() => handleCopy(meme)}
            style={{ '--ratio': meme.width / meme.height || 1 } as React.CSSProperties}
          >
            <img src={meme.path} alt="" loading="lazy" />
            <div className="meme-overlay">
              <span className="format-badge">{meme.format.toUpperCase()}</span>
            </div>
          </div>
        ))}
      </div>
      {toast && (
        <Toast
          key={toast.key}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}
    </>
  );
};

export default MemeGrid;