import type { Meme } from '../types';   // 仅类型导入

export const filterMemes = (
  memes: Meme[],
  character: string,
  tags: string[]
): Meme[] => {
  return memes.filter(meme => {
    if (character !== 'all' && meme.character !== character) return false;
    if (tags.length > 0 && !tags.every(t => meme.tags?.includes(t))) return false;
    return true;
  });
};