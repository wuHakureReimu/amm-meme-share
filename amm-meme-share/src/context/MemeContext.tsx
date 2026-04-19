import React, { createContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';        // 仅类型导入
import type { Meme } from '../types';           // 仅类型导入

interface MemeContextValue {
  memes: Meme[];
  characters: string[];
  tags: string[];
  loading: boolean;
}

export const MemeContext = createContext<MemeContextValue>({
  memes: [],
  characters: [],
  tags: [],
  loading: true,
});

export const MemeProvider = ({ children }: { children: ReactNode }) => {
  const [memes, setMemes] = useState<Meme[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 加载表情包清单
    fetch('/meme-manifest.json')
      .then(res => res.json())
      .then((data: Meme[]) => {
        // 补充缺省宽高，方便瀑布流展示随机比例
        const enriched = data.map(m => ({
          ...m,
          width: m.width || 300,
          height: m.height || 200 + Math.floor(Math.random() * 150),
        }));
        setMemes(enriched);
      })
      .catch(err => {
        console.warn('清单加载失败', err);
      })
      .finally(() => setLoading(false));
  }, []);

  // 提取所有人物标签
  const characters = React.useMemo(() => {
    const set = new Set<string>();
    memes.forEach(m => set.add(m.character));
    return Array.from(set);
  }, [memes]);

  // 提取所有其他标签（扁平）
  const tags = React.useMemo(() => {
    const set = new Set<string>();
    memes.forEach(m => m.tags?.forEach(t => set.add(t)));
    return Array.from(set);
  }, [memes]);

  return (
    <MemeContext.Provider value={{ memes, characters, tags, loading }}>
      {children}
    </MemeContext.Provider>
  );
};