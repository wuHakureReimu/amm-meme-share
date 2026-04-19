// src/utils/download.ts
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import type { Meme } from '../types';   // 仅类型导入

export const downloadAsZip = async (memes: Meme[]) => {
  if (!memes.length) return;
  
  const zip = new JSZip();
  const folder = zip.folder('amiaomiao-memes');
  
  const promises = memes.map(async (meme) => {
    const response = await fetch(meme.path);
    const blob = await response.blob();
    const filename = meme.path.split('/').pop() || `meme.${meme.format}`;
    folder?.file(filename, blob);
  });
  
  await Promise.all(promises);
  const content = await zip.generateAsync({ type: 'blob' });
  saveAs(content, `memes-${Date.now()}.zip`);
};