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