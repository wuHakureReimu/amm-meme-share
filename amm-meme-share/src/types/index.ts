export interface Meme {
  path: string;               // 资源路径，如 /memes/amiaomiao/xxx.gif
  character: string;          // 人物标签：amiaomiao, feibi 等
  format: 'gif' | 'jpg' | 'png';
  tags?: string[];            // 其他分类标签
  width?: number;             // 原始宽度（用于瀑布流占位比）
  height?: number;            // 原始高度
}

export interface MemeManifest extends Array<Meme> {}