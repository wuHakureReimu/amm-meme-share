// src/components/MemeSquare.tsx
import { useState, useEffect, useMemo } from 'react';
import FilterBar from './FilterBar';
import MemeGrid from './MemeGrid';
import { useMemes } from '../hooks/useMemes';
import { filterMemes } from '../utils/memeHelpers';

interface MemeSquareProps {
  initialCharacter?: string | null;
  onInitialCharacterUsed?: () => void;
}

const MemeSquare = ({ initialCharacter, onInitialCharacterUsed }: MemeSquareProps) => {
  const { memes, characters, tags } = useMemes();
  const [selectedCharacter, setSelectedCharacter] = useState('all');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [randomMode, setRandomMode] = useState(false);
  const [pageSize, setPageSize] = useState(20);

  // 随机刷新触发器（仅用于 randomMode 下重新生成）
  const [randomRefresh, setRandomRefresh] = useState(0);

  // 处理从 Dashboard 导航过来的初始角色
  useEffect(() => {
    if (initialCharacter && characters.includes(initialCharacter)) {
      setSelectedCharacter(initialCharacter);
      onInitialCharacterUsed?.();
    }
  }, [initialCharacter, characters, onInitialCharacterUsed]);

  const filtered = useMemo(
    () => filterMemes(memes, selectedCharacter, selectedTags),
    [memes, selectedCharacter, selectedTags]
  );

  // 生成显示的 meme 列表
  const displayedMemes = useMemo(() => {
    if (randomMode) {
      // 每次 randomRefresh 变化时重新排序
      return [...filtered]
        .sort(() => Math.random() - 0.5)
        .slice(0, pageSize);
    }
    return filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  }, [filtered, randomMode, currentPage, pageSize, randomRefresh]);

  const totalPages = Math.ceil(filtered.length / pageSize);

  // 切换筛选条件时重置状态
  useEffect(() => {
    setCurrentPage(1);
    setRandomMode(false);
  }, [selectedCharacter, selectedTags]);

  // 切换每页数量时重置页码
  useEffect(() => {
    setCurrentPage(1);
  }, [pageSize]);

  // 随机模式下的“刷新随机”按钮逻辑
  const handleRandomTrigger = () => {
    setRandomRefresh((prev) => prev + 1);
  };

  // 切换随机模式时，如果开启则刷新一次随机种子
  const handleRandomToggle = () => {
    setRandomMode(!randomMode);
    if (!randomMode) {
      setRandomRefresh((prev) => prev + 1);
    }
  };

  return (
    <div className="meme-square">
      <FilterBar
        characters={characters}
        allTags={tags}
        selectedCharacter={selectedCharacter}
        onCharacterChange={setSelectedCharacter}
        selectedTags={selectedTags}
        onTagsChange={setSelectedTags}
        randomMode={randomMode}
        onRandomToggle={handleRandomToggle}
        currentPageMemes={displayedMemes}
        pageSize={pageSize}
        onPageSizeChange={setPageSize}
        // 分页相关
        currentPage={currentPage}
        totalPages={totalPages}
        onPrevPage={() => setCurrentPage((p) => Math.max(1, p - 1))}
        onNextPage={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
        onRandomTrigger={handleRandomTrigger}
      />

      <MemeGrid memes={displayedMemes} />

      {!randomMode && totalPages > 1 && (
        <div className="pagination-enhanced">
          <button
            className="page-arrow"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
            aria-label="上一页"
          >
            ←
          </button>
          <div className="page-indicator">
            <span className="current-page">{currentPage}</span>
            <span className="divider">/</span>
            <span className="total-pages">{totalPages}</span>
          </div>
          <button
            className="page-arrow"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
            aria-label="下一页"
          >
            →
          </button>
        </div>
      )}
    </div>
  );
};

export default MemeSquare;