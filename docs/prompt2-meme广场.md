---
name: frontend-design
description: Create distinctive, production-grade frontend interfaces with high design quality. Use this skill when the user asks to build web components, pages, or applications. Generates creative, polished code that avoids generic AI aesthetics.
license: Complete terms in LICENSE.txt
---

This skill guides creation of distinctive, production-grade frontend interfaces that avoid generic "AI slop" aesthetics. Implement real working code with exceptional attention to aesthetic details and creative choices.

The user provides frontend requirements: a component, page, application, or interface to build. They may include context about the purpose, audience, or technical constraints.

## Design Thinking

Before coding, understand the context and commit to a BOLD aesthetic direction:
- **Purpose**: What problem does this interface solve? Who uses it?
- **Tone**: Pick an extreme: brutally minimal, maximalist chaos, retro-futuristic, organic/natural, luxury/refined, playful/toy-like, editorial/magazine, brutalist/raw, art deco/geometric, soft/pastel, industrial/utilitarian, etc. There are so many flavors to choose from. Use these for inspiration but design one that is true to the aesthetic direction.
- **Constraints**: Technical requirements (framework, performance, accessibility).
- **Differentiation**: What makes this UNFORGETTABLE? What's the one thing someone will remember?

**CRITICAL**: Choose a clear conceptual direction and execute it with precision. Bold maximalism and refined minimalism both work - the key is intentionality, not intensity.

Then implement working code (HTML/CSS/JS, React, Vue, etc.) that is:
- Production-grade and functional
- Visually striking and memorable
- Cohesive with a clear aesthetic point-of-view
- Meticulously refined in every detail

## Frontend Aesthetics Guidelines

Focus on:
- **Typography**: Choose fonts that are beautiful, unique, and interesting. Avoid generic fonts like Arial and Inter; opt instead for distinctive choices that elevate the frontend's aesthetics; unexpected, characterful font choices. Pair a distinctive display font with a refined body font.
- **Color & Theme**: Commit to a cohesive aesthetic. Use CSS variables for consistency. Dominant colors with sharp accents outperform timid, evenly-distributed palettes.
- **Motion**: Use animations for effects and micro-interactions. Prioritize CSS-only solutions for HTML. Use Motion library for React when available. Focus on high-impact moments: one well-orchestrated page load with staggered reveals (animation-delay) creates more delight than scattered micro-interactions. Use scroll-triggering and hover states that surprise.
- **Spatial Composition**: Unexpected layouts. Asymmetry. Overlap. Diagonal flow. Grid-breaking elements. Generous negative space OR controlled density.
- **Backgrounds & Visual Details**: Create atmosphere and depth rather than defaulting to solid colors. Add contextual effects and textures that match the overall aesthetic. Apply creative forms like gradient meshes, noise textures, geometric patterns, layered transparencies, dramatic shadows, decorative borders, custom cursors, and grain overlays.

NEVER use generic AI-generated aesthetics like overused font families (Inter, Roboto, Arial, system fonts), cliched color schemes (particularly purple gradients on white backgrounds), predictable layouts and component patterns, and cookie-cutter design that lacks context-specific character.

Interpret creatively and make unexpected choices that feel genuinely designed for the context. No design should be the same. Vary between light and dark themes, different fonts, different aesthetics. NEVER converge on common choices (Space Grotesk, for example) across generations.

**IMPORTANT**: Match implementation complexity to the aesthetic vision. Maximalist designs need elaborate code with extensive animations and effects. Minimalist or refined designs need restraint, precision, and careful attention to spacing, typography, and subtle details. Elegance comes from executing the vision well.

Remember: Claude is capable of extraordinary creative work. Don't hold back, show what can truly be created when thinking outside the box and committing fully to a distinctive vision.


```ts
// src/components/FilterBar.tsx
import { Download, Shuffle, ChevronDown } from 'react-feather';
import { downloadAsZip } from '../utils/download';
import { useMediaQuery } from '../hooks/useMediaQuery';
import type { Meme } from '../types';
import { useState, useRef, useLayoutEffect } from 'react';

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
  pageSize: number;
  onPageSizeChange: (size: number) => void;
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
  pageSize,
  onPageSizeChange,
}: FilterBarProps) => {
  const isMobile = useMediaQuery('(max-width: 640px)');
  const [showAllTags, setShowAllTags] = useState(false);
  
  // 滑动指示器相关
  const tabsContainerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });

  // 构建所有标签项：固定“全部” + 动态角色
  const allTabs = ['all', ...characters];

  // 更新指示器位置
  const updateIndicator = () => {
    const container = tabsContainerRef.current;
    if (!container) return;

    const activeIndex = allTabs.findIndex(tab => tab === selectedCharacter);
    const activeButton = tabRefs.current[activeIndex];
    
    if (!activeButton) return;

    const containerRect = container.getBoundingClientRect();
    const buttonRect = activeButton.getBoundingClientRect();

    // 计算相对于容器的 left 和 width（考虑容器自身的 padding/border，使用 rect 差值最准确）
    const left = buttonRect.left - containerRect.left;
    const width = buttonRect.width;

    setIndicatorStyle({ left, width });
  };

  // 在 DOM 更新后立即计算，避免闪烁
  useLayoutEffect(() => {
    updateIndicator();
  }, [selectedCharacter, characters]);

  // 监听窗口大小变化
  useLayoutEffect(() => {
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, []);

  // 当标签数量变化时（例如 characters 数组改变）重新测量
  useLayoutEffect(() => {
    updateIndicator();
  }, [characters]);

  // 移动端隐藏此顶栏（原有逻辑保留）
  if (isMobile) return null;

  const displayedTags = showAllTags ? allTags : allTags.slice(0, 10);

  return (
    <div className="filter-bar-enhanced">
      {/* 左侧：表情包分区导航（带滑动指示器） */}
      <div className="character-tabs" ref={tabsContainerRef}>
        {/* 滑动背景指示器 */}
        <div
          className="tab-indicator"
          style={{
            transform: `translateX(${indicatorStyle.left}px)`,
            width: `${indicatorStyle.width}px`,
          }}
        />
        {allTabs.map((tab, index) => (
          <button
            key={tab}
            ref={el => {tabRefs.current[index] = el}}
            className={`character-tab ${selectedCharacter === tab ? 'active' : ''}`}
            onClick={() => onCharacterChange(tab)}
          >
            {tab === 'all' ? '全部表情包' : tab}
          </button>
        ))}
      </div>

      {/* 右侧：操作区（保持不变） */}
      <div className="filter-actions">
        {/*
        <div className="tags-filter-enhanced">
          <div className="tags-container">
            {displayedTags.map((tag) => (
              <button
                key={tag}
                className={`tag-capsule ${selectedTags.includes(tag) ? 'active' : ''}`}
                onClick={() => onTagsChange(
                  selectedTags.includes(tag)
                    ? selectedTags.filter(t => t !== tag)
                    : [...selectedTags, tag]
                )}
              >
                {tag}
              </button>
            ))}
            {allTags.length > 10 && (
              <button 
                className="tag-capsule more-tag"
                onClick={() => setShowAllTags(!showAllTags)}
              >
                {showAllTags ? '收起' : `+${allTags.length - 10}`}
                <ChevronDown size={14} style={{ transform: showAllTags ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
              </button>
            )}
          </div>
        </div>
        */}
        <div className="page-size-selector">
          <select 
            value={pageSize} 
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="size-select"
          >
            <option value={15}>15 / 页</option>
            <option value={30}>30 / 页</option>
            <option value={45}>45 / 页</option>
            <option value={60}>60 / 页</option>
          </select>
        </div>

        <div className="action-buttons">
          <button 
            className={`icon-btn ${randomMode ? 'active' : ''}`} 
            onClick={onRandomToggle}
            title="随机发现"
          >
            <Shuffle size={20} />
            <span className="btn-text">随机</span>
          </button>
          <button 
            className="icon-btn download" 
            onClick={() => downloadAsZip(currentPageMemes)}
            title="打包下载本页"
          >
            <Download size={20} />
            <span className="btn-text">下载</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
```

```css

/* ===== 沉浸式顶栏 ===== */
.filter-bar-enhanced {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px 32px;
  padding: 20px 0 16px;
  margin-bottom: 24px;
  border-bottom: 1px solid rgba(104, 128, 191, 0.12);
}

/* 左侧分区导航 */
/* 左侧分区导航 —— 滑动指示器版本 */
.character-tabs {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  position: relative;
  padding: 4px; /* 给指示器留一点呼吸空间，可选 */
}

/* 滑动指示器：绝对定位，作为背景高亮 */
.tab-indicator {
  position: absolute;
  top: 4px;      /* 与容器 padding 配合 */
  bottom: 4px;
  left: 0;
  background: var(--primary);
  border-radius: 40px;
  box-shadow: 0 8px 16px -6px rgba(104, 128, 191, 0.4);
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), width 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
  z-index: 0;
  pointer-events: none;
}

/* 按钮样式：背景透明，文字层级高于指示器 */
.character-tab {
  position: relative;
  z-index: 1;
  padding: 10px 20px;
  border-radius: 40px;
  font-weight: 600;
  font-size: 1rem;
  color: var(--text-light);
  background: transparent;
  transition: color 0.2s ease;
  white-space: nowrap;
  border: none;
  cursor: pointer;
}

/* 激活状态文字变白，背景完全由指示器负责 */
.character-tab.active {
  color: white;
}

/* 悬停效果：轻微提亮，但不要喧宾夺主 */
.character-tab:hover {
  color: var(--text);
  background: rgba(104, 128, 191, 0.08);
}

.character-tab.active:hover {
  color: white;
  background: transparent;
}

/* 右侧操作区 */
.filter-actions {
  display: flex;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}

/* 标签筛选器 - 胶囊美学 */
.tags-filter-enhanced {
  max-width: 360px;
}

.tags-container {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag-capsule {
  padding: 6px 16px;
  border-radius: 30px;
  font-size: 0.9rem;
  font-weight: 500;
  background: var(--surface);
  color: var(--text-light);
  border: 1px solid var(--soft);
  box-shadow: var(--shadow-sm);
  transition: all 0.2s ease;
  white-space: nowrap;
}

.tag-capsule:hover {
  background: var(--soft);
  border-color: var(--primary);
  color: var(--text);
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.04);
}

.tag-capsule.active {
  background: var(--primary);
  color: white;
  border-color: var(--primary);
  box-shadow: 0 6px 12px rgba(104, 128, 191, 0.3);
}

.tag-capsule.more-tag {
  display: flex;
  align-items: center;
  gap: 4px;
  background: var(--bg);
  border-style: dashed;
  font-weight: 600;
  color: var(--primary);
}

/* 每页数量选择器 */
.page-size-selector {
  display: flex;
  align-items: center;
}

.size-select {
  padding: 8px 32px 8px 16px;
  border-radius: 40px;
  border: 1px solid var(--soft);
  background: var(--surface) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236880bf' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E") no-repeat right 12px center;
  background-size: 16px;
  appearance: none;
  font-weight: 500;
  color: var(--text);
  font-size: 0.95rem;
  cursor: pointer;
  box-shadow: var(--shadow-sm);
  transition: var(--transition);
}

.size-select:hover {
  border-color: var(--primary);
  box-shadow: 0 6px 14px rgba(104, 128, 191, 0.12);
}

/* 功能按钮组 */
.action-buttons {
  display: flex;
  gap: 8px;
}

.icon-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 18px;
  border-radius: 40px;
  background: var(--surface);
  border: 1px solid var(--soft);
  color: var(--text-light);
  font-weight: 600;
  box-shadow: var(--shadow-sm);
  transition: var(--transition);
}

.icon-btn .btn-text {
  font-size: 0.95rem;
}

.icon-btn:hover {
  background: var(--soft);
  border-color: var(--primary);
  color: var(--text);
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.06);
}

.icon-btn.active {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--text);
  box-shadow: 0 8px 16px rgba(242, 223, 121, 0.3);
}

.icon-btn.download {
  background: var(--primary);
  border-color: var(--primary);
  color: white;
  box-shadow: 0 8px 16px rgba(104, 128, 191, 0.25);
}

.icon-btn.download:hover {
  background: #7f9ad4;
  border-color: #7f9ad4;
}

/* 修改翻页组件样式 — 替换原定义 */

.pagination-enhanced {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin: 40px 0 20px;
}

.page-arrow {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--surface);
  border-radius: 40px;
  font-size: 18px;
  font-weight: 400;
  color: var(--primary);
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--soft);
  transition: var(--transition);
  cursor: pointer;
}

.page-arrow:hover:not(:disabled) {
  background: var(--primary);
  color: white;
  border-color: var(--primary);
  transform: scale(1.02);
  box-shadow: 0 6px 12px rgba(104, 128, 191, 0.2);
}

.page-arrow:disabled {
  opacity: 0.3;
  cursor: not-allowed;
  box-shadow: none;
}

.page-indicator {
  font-family: 'Fredoka', sans-serif;
  font-size: 1.1rem;
  font-weight: 500;
  display: flex;
  align-items: baseline;
  gap: 4px;
  background: var(--surface);
  padding: 6px 18px;
  border-radius: 40px;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--soft);
}

.current-page {
  color: var(--primary);
  font-size: 1.3rem;
  font-weight: 600;
  line-height: 1;
}

.divider {
  color: var(--soft);
  font-weight: 300;
  font-size: 1rem;
  margin: 0 2px;
}

.total-pages {
  color: var(--text-light);
  font-size: 1.1rem;
}

/* 响应式 */
@media (max-width: 640px) {
  .pagination-enhanced {
    gap: 10px;
  }
  .page-arrow {
    width: 36px;
    height: 36px;
    font-size: 16px;
  }
  .page-indicator {
    font-size: 1rem;
    padding: 5px 14px;
  }
  .current-page {
    font-size: 1.2rem;
  }
  .total-pages {
    font-size: 1rem;
  }
}

/* 响应式微调 */
@media (max-width: 1024px) {
  .filter-bar-enhanced {
    flex-direction: column;
    align-items: stretch;
    gap: 16px;
  }
  
  .filter-actions {
    justify-content: space-between;
  }
}

@media (max-width: 768px) {
  .pagination-enhanced {
    gap: 12px;
  }
  .page-arrow {
    width: 48px;
    height: 48px;
    font-size: 24px;
  }
  .page-indicator {
    font-size: 1.6rem;
    padding: 6px 18px;
  }
  .current-page {
    font-size: 2rem;
  }
  .total-pages {
    font-size: 1.6rem;
  }
}
```

### 需求

修改filterbar以及其对应的css：

1. 页大小选择器需要美化
2. 在页大小选择器左边添加翻页按钮
3. 在随机模式下，翻页按钮转变为一个随机按钮（黄色）
4. 所有变化都要有动画参与的平滑过渡
