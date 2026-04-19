import { X } from 'react-feather';
import { useEffect, useState, useCallback, useRef } from 'react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const DisclaimerModal = ({ isOpen, onClose }: Props) => {
  const [shouldRender, setShouldRender] = useState(false);
  const [animationState, setAnimationState] = useState<'enter' | 'exit' | ''>('');
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      setAnimationState('');
      // 使用 requestAnimationFrame 确保 DOM 渲染后再添加 enter 类
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimationState('enter');
        });
      });
    } else if (shouldRender) {
      setAnimationState('exit');
    }
  }, [isOpen, shouldRender]);

  const handleTransitionEnd = useCallback(() => {
    if (animationState === 'exit') {
      setShouldRender(false);
      setAnimationState('');
    }
  }, [animationState]);

  if (!shouldRender) return null;

  const overlayClass = `modal-overlay${animationState ? ` modal-${animationState}` : ''}`;
  const contentClass = `modal-content${animationState ? ` modal-${animationState}` : ''}`;

  return (
    <div
      ref={overlayRef}
      className={overlayClass}
      onTransitionEnd={handleTransitionEnd}
      onClick={onClose}
    >
      <div
        className={contentClass}
        onClick={e => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2>📜 免责声明</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        <div className="modal-body">
          <p>本站所展示的表情包均来自互联网公开来源，仅供分享与交流使用。网站作者并不对这些表情包主张任何权利或版权。</p>
          <p>若内容涉及侵权，请联系我们：<a href="mailto:yukikaze@disroot.org">yukikaze@disroot.org</a>，以便尽快处理。</p>
          <p className="muted">感谢理解与支持喵~</p>
        </div>
      </div>
    </div>
  );
};

export default DisclaimerModal;