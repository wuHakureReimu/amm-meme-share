import { Menu } from 'react-feather';  // 移除 X
import { useState } from 'react';
import MobileSidebar from './MobileSidebar'; // 确保实际文件名为 MobileSidebar.tsx
import { useMediaQuery } from '../hooks/useMediaQuery';

interface HeaderProps {
  onNavigate: (view: 'dashboard' | 'square') => void;
  currentView: 'dashboard' | 'square';
  onOpenDisclaimer: () => void;
}

const Header = ({ onNavigate, currentView, onOpenDisclaimer }: HeaderProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const isMobile = useMediaQuery('(max-width: 640px)')

  return (
    <header className="fixed-header">
      <div className="header-content">
        <div className="header-left">
          <a 
            href="https://www.youtube.com/channel/UCkIimWZ9gBJRamKF0rmPU8w?sub_confirmation=1" 
            target="_blank" 
            rel="noopener noreferrer"
            className="site-title"
          >
            关注<span className="highlight">阿喵喵</span>谢谢喵(
          </a>
        </div>

        {!isMobile ? (
          <nav className="header-nav">
            <button 
              className={`nav-link ${currentView === 'dashboard' ? 'active' : ''}`}
              onClick={() => onNavigate('dashboard')}
            >
              Dashboard
            </button>
            <button 
              className={`nav-link ${currentView === 'square' ? 'active' : ''}`}
              onClick={() => onNavigate('square')}
            >
              Meme广场
            </button>
            <button className="nav-link" onClick={onOpenDisclaimer}>
              免责声明
            </button>
          </nav>
        ) : (
          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(true)}>
            <Menu size={24} />
          </button>
        )}
      </div>

      {isMobile && (
        <MobileSidebar 
          isOpen={mobileMenuOpen} 
          onClose={() => setMobileMenuOpen(false)}
          onNavigate={(view) => {
            onNavigate(view)
            setMobileMenuOpen(false)
          }}
          currentView={currentView}
          onOpenDisclaimer={() => {
            onOpenDisclaimer()
            setMobileMenuOpen(false)
          }}
        />
      )}
    </header>
  )
}

export default Header