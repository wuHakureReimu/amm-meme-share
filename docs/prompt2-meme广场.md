


这里填---[frontend.skill]

## 需求

```ts
// src/components/MemeSquare.tsx
import { useState, useEffect } from 'react'
import FilterBar from './FilterBar'
import MemeGrid from './MemeGrid'
import { useMemes } from '../hooks/useMemes'
import { filterMemes } from '../utils/memeHelpers'

const MemeSquare = () => {
  const { memes, characters, tags } = useMemes()
  const [selectedCharacter, setSelectedCharacter] = useState('all')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [randomMode, setRandomMode] = useState(false)
  const pageSize = 15

  const filtered = filterMemes(memes, selectedCharacter, selectedTags)
  
  const displayedMemes = randomMode 
    ? [...filtered].sort(() => Math.random() - 0.5).slice(0, pageSize)
    : filtered.slice((currentPage-1)*pageSize, currentPage*pageSize)

  const totalPages = Math.ceil(filtered.length / pageSize)

  useEffect(() => {
    setCurrentPage(1)
    setRandomMode(false)
  }, [selectedCharacter, selectedTags])

  return (
    <div className="meme-square">
      <div className="square-toolbar">
        <FilterBar
          characters={characters}
          allTags={tags}
          selectedCharacter={selectedCharacter}
          onCharacterChange={setSelectedCharacter}
          selectedTags={selectedTags}
          onTagsChange={setSelectedTags}
          randomMode={randomMode}
          onRandomToggle={() => setRandomMode(!randomMode)}
          currentPageMemes={displayedMemes}
        />
      </div>
      
      <MemeGrid memes={displayedMemes} />
      
      {!randomMode && totalPages > 1 && (
        <div className="pagination">
          <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p-1)}>←</button>
          <span>{currentPage} / {totalPages}</span>
          <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p+1)}>→</button>
        </div>
      )}
    </div>
  )
}

export default MemeSquare
```

```ts
// src/components/FilterBar.tsx
import { Download, Shuffle } from 'react-feather';
import { downloadAsZip } from '../utils/download';
import { useMediaQuery } from '../hooks/useMediaQuery';
import type { Meme } from '../types';

interface FilterBarProps {
  characters: string[];
  allTags: string[];
  selectedCharacter: string;
  onCharacterChange: (char: string) => void;
  selectedTags: string[];
  onTagsChange: (tags: string[]) => void;
  randomMode: boolean;
  onRandomToggle: () => void;
  currentPageMemes: Meme[];
}

const FilterBar = ({
  characters,
  allTags,
  selectedCharacter,
  onCharacterChange,
  selectedTags,
  onTagsChange,
  randomMode,
  onRandomToggle,
  currentPageMemes,
}: FilterBarProps) => {
  const isMobile = useMediaQuery('(max-width: 640px)');
  
  if (isMobile) return null;

  return (
    <div className="filter-bar">
      <div className="filter-group">
        <select value={selectedCharacter} onChange={e => onCharacterChange(e.target.value)}>
          <option value="all">全部表情包</option>
          {characters.map((c: string) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        
        <div className="tags-filter">
          {allTags.slice(0,8).map((tag: string) => (
            <button 
              key={tag}
              className={`tag-btn ${selectedTags.includes(tag) ? 'active' : ''}`}
              onClick={() => onTagsChange(
                selectedTags.includes(tag) 
                  ? selectedTags.filter((t: string) => t !== tag) 
                  : [...selectedTags, tag]
              )}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="action-group">
        <button className={`mode-btn ${randomMode ? 'active' : ''}`} onClick={onRandomToggle}>
          <Shuffle size={18} /> 随机
        </button>
        <button className="download-btn" onClick={() => downloadAsZip(currentPageMemes)}>
          <Download size={18} /> 打包本页
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
```

```css
:root {
  --primary: #6880bf;
  --accent: #f2df79;
  --soft: #bac9dd;
  --bg: #f9fafc;
  --surface: #ffffff;
  --text: #1e1e2a;
  --text-light: #5a5a6e;
  --shadow-sm: 0 4px 12px rgba(0, 0, 0, 0.04);
  --shadow-md: 0 8px 24px rgba(0, 0, 0, 0.06);
  --radius-card: 20px;
  --radius-element: 14px;
  --transition: all 0.25s cubic-bezier(0.2, 0.9, 0.4, 1);
  --header-height: 64px;
}

@media (max-width: 640px) {
  :root {
    --header-height: 56px;
  }
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-padding-top: var(--header-height);
  scroll-behavior: smooth;
}

body {
  font-family: 'Quicksand', sans-serif;
  background-color: var(--bg);
  color: var(--text);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

#root {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

button {
  font-family: inherit;
  cursor: pointer;
  border: none;
  background: none;
  transition: var(--transition);
}

a {
  text-decoration: none;
  color: inherit;
}

/* 自定义滚动条 */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: var(--soft);
  border-radius: 10px;
}

/* 主页面容器 */
.view-container {
  flex: 1;
  margin-top: calc(var(--header-height) + 16px);
  padding: 0 24px 40px;  /* 左右下内边距保留 */
  max-width: 1440px;
  width: 100%;
  margin-left: auto;
  margin-right: auto;
}

@media (max-width: 640px) {
  .view-container {
    padding: 0 16px 40px;
  }
}

.view-transition {
  opacity: 0;
  transform: translateY(8px);
  animation: viewFadeIn 0.25s cubic-bezier(0.2, 0.9, 0.4, 1) forwards;
}

@keyframes viewFadeIn {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}


.loading-skeleton {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
  font-size: 1.5rem;
  color: var(--primary);
  font-weight: 500;
}

/* Header 样式 */
.fixed-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: var(--header-height);
  display: flex;
  align-items: center;           /* 垂直居中 */
  overflow: hidden;              /* 防止内容撑开高度 */
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(104, 128, 191, 0.15);
  padding: 0 24px;
}

@media (max-width: 640px) {
  .fixed-header {
    padding: 0 16px;
  }
}

.header-content {
  max-width: 1440px;
  width: 100%;                  /* 确保占满 */
  height: 100%;                 /* 继承 header 高度 */
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.site-title {
  font-size: 1.5rem;
  font-weight: 600;
  font-family: 'Fredoka', sans-serif;
  color: var(--text);
  letter-spacing: -0.01em;
}

.site-title .highlight {
  color: var(--primary);
  background: linear-gradient(145deg, var(--primary), #7f9ad4);
  -webkit-background-clip: text;
  background-clip: text;
  font-weight: 700;
  font-size: 1.8rem;
  margin: 0 2px;
}

.header-nav {
  display: flex;
  gap: 8px;
  background: var(--surface);
  padding: 6px;
  border-radius: 40px;
  box-shadow: var(--shadow-sm);
}

.nav-link {
  padding: 8px 20px;
  border-radius: 32px;
  font-weight: 600;
  color: var(--text-light);
  background: transparent;
}

.nav-link.active {
  background: var(--primary);
  color: white;
  box-shadow: 0 6px 12px rgba(104, 128, 191, 0.25);
}

.nav-link:hover:not(.active) {
  background: var(--soft);
  color: var(--text);
}

.mobile-menu-btn {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--surface);
  border-radius: 30px;
  box-shadow: var(--shadow-sm);
  color: var(--primary);
}

.site-footer {
  padding: 24px;
  border-top: 1px solid var(--soft);
  margin-top: auto;
  background: var(--surface);
}

.footer-content {
  max-width: 1440px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  color: var(--text-light);
}

.contributor-link {
  font-weight: 600;
  color: var(--primary);
  margin: 0 4px;
}

.disclaimer-btn {
  background: var(--soft);
  padding: 8px 18px;
  border-radius: 30px;
  font-weight: 600;
  color: var(--text);
}

.dashboard {
  padding: 8px 0;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
}

.card {
  background: var(--surface);
  border-radius: var(--radius-card);
  padding: 24px;
  box-shadow: var(--shadow-md);
  border: 1px solid rgba(186, 201, 221, 0.3);
}

.random-meme-display img {
  width: 100%;
  border-radius: 16px;
  margin: 16px 0;
  box-shadow: var(--shadow-sm);
}

.zone-links {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 20px;
}

.zone-link {
  background: var(--bg);
  padding: 10px 20px;
  border-radius: 40px;
  font-weight: 600;
  color: var(--primary);
  border: 1px solid var(--soft);
}

.visit-chart {
  display: flex;
  align-items: flex-end;
  gap: 12px;
  height: 160px;
  margin: 20px 0 8px;
}

.chart-bar {
  flex: 1;
  background: linear-gradient(to top, var(--primary), var(--soft));
  border-radius: 12px 12px 8px 8px;
  min-height: 4px;
  position: relative;
}

.bar-value {
  position: absolute;
  top: -24px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.8rem;
  font-weight: 600;
}

/* MemeGrid 瀑布流 */
.meme-grid {
  column-count: 4;
  column-gap: 16px;
  margin-top: 20px;
}

@media (max-width: 1024px) { .meme-grid { column-count: 3; } }
@media (max-width: 640px) { .meme-grid { column-count: 2; column-gap: 10px; } }

.meme-card {
  break-inside: avoid;
  margin-bottom: 16px;
  border-radius: var(--radius-element);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: transform 0.2s, box-shadow 0.2s;
  cursor: pointer;
  background: var(--surface);
  position: relative;
}

.meme-card:hover {
  transform: scale(1.02);
  box-shadow: 0 20px 30px -8px rgba(104, 128, 191, 0.2);
}

.meme-card img {
  width: 100%;
  height: auto;
  display: block;
  transition: filter 0.2s;
}

.meme-overlay {
  position: absolute;
  bottom: 8px;
  right: 8px;
  background: rgba(0,0,0,0.5);
  backdrop-filter: blur(4px);
  padding: 4px 10px;
  border-radius: 30px;
  color: white;
  font-size: 0.7rem;
  font-weight: 600;
  opacity: 0;
  transition: opacity 0.2s;
}

.meme-card:hover .meme-overlay {
  opacity: 1;
}

.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.3);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
  padding: 20px;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.modal-overlay.modal-enter {
  opacity: 1;
}

.modal-overlay.modal-exit {
  opacity: 0;
}

.modal-content {
  background: var(--surface);
  max-width: 460px;
  width: 100%;
  border-radius: 32px;
  padding: 28px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.2);
  transform: scale(0.95);
  opacity: 0;
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.modal-content.modal-enter {
  opacity: 1;
  transform: scale(1);
}

.modal-content.modal-exit {
  opacity: 0;
  transform: scale(0.95);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.modal-body p {
  margin-bottom: 16px;
  color: var(--text-light);
}
.modal-body a {
  color: var(--primary);
  font-weight: 600;
}

.sidebar-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.2);
  backdrop-filter: blur(4px);
  z-index: 150;
}

.mobile-sidebar {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: 280px;
  background: var(--surface);
  box-shadow: -8px 0 30px rgba(0,0,0,0.1);
  z-index: 151;
  padding: 24px 18px;
  overflow-y: auto;
  animation: slideIn 0.25s ease;
}

@keyframes slideIn {
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
}

.sidebar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 28px;
}

.sidebar-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 28px;
}

.sidebar-nav {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 16px;
  font-weight: 600;
  color: var(--text);
}
.sidebar-nav.active {
  background: var(--primary);
  color: white;
}
.sidebar-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.tag-chip {
  background: var(--bg);
  padding: 6px 14px;
  border-radius: 30px;
  font-size: 0.9rem;
}
.tag-chip.active {
  background: var(--primary);
  color: white;
}
.action-row {
  display: flex;
  gap: 10px;
  margin-top: 8px;
}

.toast {
  position: fixed;
  bottom: 30px;
  left: 50%;
  background: var(--text);
  color: white;
  padding: 12px 24px;
  border-radius: 60px;
  font-weight: 500;
  box-shadow: 0 10px 20px rgba(0,0,0,0.2);
  z-index: 1000;
  animation: toastFadeIn 0.2s forwards;
  transform: translateX(-50%);
}

.toast-exit {
  animation: toastFadeOut 0.2s forwards !important;
}

@keyframes toastFadeIn {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
}

@keyframes toastFadeOut {
  from {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
  to {
    opacity: 0;
    transform: translateX(-50%) translateY(10px);
  }
}
```

需要对该页的交互进行美化：

filterbar的形式需要修改为一个占满宽度的顶栏，该顶栏含有“全部表情包”以及其它表情包分区名（characters），点击对应分区可以实现不同表情包分区之间的跳转。

标签筛选器也需要更美观

需要添加每页显示meme数量的控制

翻页太小了
