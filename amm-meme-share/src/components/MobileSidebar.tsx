import { X, Home, Grid, Info, Shuffle, Download } from 'react-feather'; // 移除 Filter
import { useMemes } from '../hooks/useMemes';
import { downloadAsZip } from '../utils/download';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: 'dashboard' | 'square') => void;
  currentView: 'dashboard' | 'square';
  onOpenDisclaimer: () => void;
  // 广场相关状态（由父组件传入或通过Context）
  selectedCharacter?: string;
  onCharacterChange?: (char: string) => void;
  selectedTags?: string[];
  onTagsChange?: (tags: string[]) => void;
  randomMode?: boolean;
  onRandomToggle?: () => void;
  currentPageMemes?: any[];
}

const MobileSidebar = ({
  isOpen, onClose, onNavigate, currentView, onOpenDisclaimer,
  selectedCharacter = 'all', onCharacterChange = () => {},
  selectedTags = [], onTagsChange = () => {},
  randomMode = false, onRandomToggle = () => {},
  currentPageMemes = [],
}: Props) => {
  const { characters, tags } = useMemes();

  if (!isOpen) return null;

  return (
    <>
      <div className="sidebar-overlay" onClick={onClose} />
      <aside className="mobile-sidebar">
        <div className="sidebar-header">
          <h3>菜单</h3>
          <button onClick={onClose}><X size={24} /></button>
        </div>

        <div className="sidebar-section">
          <button className={`sidebar-nav ${currentView === 'dashboard' ? 'active' : ''}`} onClick={() => onNavigate('dashboard')}>
            <Home size={18} /> Dashboard
          </button>
          <button className={`sidebar-nav ${currentView === 'square' ? 'active' : ''}`} onClick={() => onNavigate('square')}>
            <Grid size={18} /> Meme广场
          </button>
          <button className="sidebar-nav" onClick={onOpenDisclaimer}>
            <Info size={18} /> 免责声明
          </button>
        </div>

        {currentView === 'square' && (
          <div className="sidebar-section">
            <label>人物分区</label>
            <select value={selectedCharacter} onChange={e => onCharacterChange(e.target.value)}>
              <option value="all">全部</option>
              {characters.map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            <label>标签筛选</label>
            <div className="sidebar-tags">
              {tags.map(tag => (
                <button
                  key={tag}
                  className={`tag-chip ${selectedTags.includes(tag) ? 'active' : ''}`}
                  onClick={() => onTagsChange(selectedTags.includes(tag) ? selectedTags.filter(t => t !== tag) : [...selectedTags, tag])}
                >
                  {tag}
                </button>
              ))}
            </div>

            <div className="action-row">
              <button className={`mode-btn ${randomMode ? 'active' : ''}`} onClick={onRandomToggle}>
                <Shuffle size={16} /> 随机一组
              </button>
              <button className="download-btn" onClick={() => downloadAsZip(currentPageMemes)}>
                <Download size={16} /> 打包本页
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};

export default MobileSidebar;