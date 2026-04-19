// src/components/FilterBar.tsx
import {
  Download,
  Shuffle,
  ChevronLeft,
  ChevronRight,
} from "react-feather";
import { downloadAsZip } from "../utils/download";
import { useMediaQuery } from "../hooks/useMediaQuery";
import type { Meme } from "../types";
import { useState, useRef, useLayoutEffect, useEffect, useCallback } from "react";

// ============================================================
// 页大小选择器组件 - 完全自定义下拉样式 + 交互动画
// ============================================================

interface PageSizeSelectorProps {
  pageSize: number;
  onPageSizeChange: (size: number) => void;
  options?: number[];
  unit?: string;
}

const PageSizeSelector: React.FC<PageSizeSelectorProps> = ({
  pageSize,
  onPageSizeChange,
  options = [15, 30, 45, 60],
  unit = "/ 页",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState<number>(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const currentIndex = options.findIndex((opt) => opt === pageSize);
  const selectedLabel = `${pageSize} ${unit}`;

  const closeDropdown = useCallback(() => {
    setIsOpen(false);
    setHighlightIndex(-1);
  }, []);

  const toggleDropdown = () => {
    if (isOpen) {
      closeDropdown();
    } else {
      setIsOpen(true);
      setHighlightIndex(currentIndex !== -1 ? currentIndex : 0);
    }
  };

  const selectOption = (value: number) => {
    if (value !== pageSize) {
      onPageSizeChange(value);
    }
    closeDropdown();
    buttonRef.current?.focus();
  };

  // 键盘导航
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setHighlightIndex((prev) => (prev + 1) % options.length);
          break;
        case "ArrowUp":
          e.preventDefault();
          setHighlightIndex((prev) => (prev - 1 + options.length) % options.length);
          break;
        case "Enter":
          e.preventDefault();
          if (highlightIndex >= 0 && highlightIndex < options.length) {
            selectOption(options[highlightIndex]);
          }
          break;
        case "Escape":
          e.preventDefault();
          closeDropdown();
          buttonRef.current?.focus();
          break;
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, highlightIndex, options, selectOption, closeDropdown]);

  // 点击外部关闭
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        closeDropdown();
      }
    };

    const timer = setTimeout(() => {
      document.addEventListener("mousedown", handleClickOutside);
    }, 0);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, closeDropdown]);

  // 滚动/窗口变化时关闭
  useEffect(() => {
    if (!isOpen) return;
    const handleCloseOnScroll = () => closeDropdown();
    window.addEventListener("scroll", handleCloseOnScroll, true);
    window.addEventListener("resize", handleCloseOnScroll);
    return () => {
      window.removeEventListener("scroll", handleCloseOnScroll, true);
      window.removeEventListener("resize", handleCloseOnScroll);
    };
  }, [isOpen, closeDropdown]);

  const handleOptionMouseEnter = (idx: number) => {
    if (isOpen) setHighlightIndex(idx);
  };

  return (
    <div className="ps-page-size-selector" ref={containerRef}>
      <button
        ref={buttonRef}
        className={`ps-trigger ${isOpen ? "ps-trigger-open" : ""}`}
        onClick={toggleDropdown}
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label="选择每页显示数量"
      >
        <span className="ps-selected-value">{selectedLabel}</span>
        <span className={`ps-arrow ${isOpen ? "ps-arrow-rotated" : ""}`}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>

      {isOpen && (
        <div className="ps-dropdown" role="listbox" aria-label="每页条数选项">
          <div className="ps-options-container">
            {options.map((option, idx) => {
              const isSelected = option === pageSize;
              const isHighlighted = idx === highlightIndex;
              return (
                <button
                  key={option}
                  className={`ps-option ${isSelected ? "ps-option-selected" : ""} ${
                    isHighlighted ? "ps-option-highlighted" : ""
                  }`}
                  onClick={() => selectOption(option)}
                  onMouseEnter={() => handleOptionMouseEnter(idx)}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                >
                  <span className="ps-option-text">
                    {option} {unit}
                  </span>
                  {isSelected && (
                    <span className="ps-check-icon">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================
// FilterBar 主组件
// ============================================================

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
  currentPage: number;
  totalPages: number;
  onPrevPage: () => void;
  onNextPage: () => void;
  onRandomTrigger: () => void;
}

const FilterBar = ({
  characters,
  // allTags,
  selectedCharacter,
  onCharacterChange,
  // selectedTags,
  // onTagsChange,
  randomMode,
  onRandomToggle,
  currentPageMemes,
  pageSize,
  onPageSizeChange,
  currentPage,
  totalPages,
  onPrevPage,
  onNextPage,
  onRandomTrigger,
}: FilterBarProps) => {
  const isMobile = useMediaQuery("(max-width: 640px)");
  // const [showAllTags, setShowAllTags] = useState(false);

  // 滑动指示器逻辑
  const tabsContainerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  const allTabs = ["all", ...characters];

  const updateIndicator = () => {
    const container = tabsContainerRef.current;
    if (!container) return;
    const activeIndex = allTabs.findIndex((tab) => tab === selectedCharacter);
    const activeButton = tabRefs.current[activeIndex];
    if (!activeButton) return;
    const containerRect = container.getBoundingClientRect();
    const buttonRect = activeButton.getBoundingClientRect();
    const left = buttonRect.left - containerRect.left;
    const width = buttonRect.width;
    setIndicatorStyle({ left, width });
  };

  useLayoutEffect(() => {
    updateIndicator();
  }, [selectedCharacter, characters]);

  useLayoutEffect(() => {
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, []);

  useLayoutEffect(() => {
    updateIndicator();
  }, [characters]);

  if (isMobile) return null;

  return (
    <div className="filter-bar-enhanced">
      {/* 左侧：角色标签 + 滑动指示器 */}
      <div className="character-tabs" ref={tabsContainerRef}>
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
            ref={(el) => {
              tabRefs.current[index] = el;
            }}
            className={`character-tab ${selectedCharacter === tab ? "active" : ""}`}
            onClick={() => onCharacterChange(tab)}
          >
            {tab === "all" ? "全部表情包" : tab}
          </button>
        ))}
      </div>

      {/* 右侧：操作区 */}
      <div className="filter-actions">
        {/* 翻页控件 */}
        <div className="pagination-nav">
          <div className={`pagination-normal ${!randomMode ? "active" : ""}`}>
            <button
              className="page-nav-btn"
              onClick={onPrevPage}
              disabled={currentPage <= 1}
              aria-label="上一页"
            >
              <ChevronLeft size={20} />
            </button>
            <span className="page-indicator">
              {currentPage}/{totalPages}
            </span>
            <button
              className="page-nav-btn"
              onClick={onNextPage}
              disabled={currentPage >= totalPages}
              aria-label="下一页"
            >
              <ChevronRight size={20} />
            </button>
          </div>
          <div className={`pagination-random ${randomMode ? "active" : ""}`}>
            <button className="random-trigger-btn" onClick={onRandomTrigger}>
              <Shuffle size={20} />
              <span>随机</span>
            </button>
          </div>
        </div>

        {/* 页大小选择器 - 自定义实现 */}
        <PageSizeSelector
          pageSize={pageSize}
          onPageSizeChange={onPageSizeChange}
          options={[15, 30, 45, 60]}
          unit="/ 页"
        />

        {/* 原有功能按钮组 */}
        <div className="action-buttons">
          <button
            className={`icon-btn ${randomMode ? "active" : ""}`}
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