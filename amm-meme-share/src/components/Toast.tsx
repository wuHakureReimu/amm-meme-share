import { useEffect, useState, useRef } from 'react';
import { createPortal } from 'react-dom';

interface ToastProps {
  message: string;
  duration?: number;
  onClose?: () => void;
}

const Toast = ({ message, duration = 500, onClose }: ToastProps) => {
  const [visible, setVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // 每次 message 变化时重置状态
  useEffect(() => {
    setVisible(true);
    setIsExiting(false);
    
    // 清除之前的定时器
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    
    // 设置新的定时器触发退出动画
    timerRef.current = setTimeout(() => {
      setIsExiting(true);
    }, duration);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [message, duration]);

  const handleAnimationEnd = (e: React.AnimationEvent<HTMLDivElement>) => {
    if (isExiting && e.animationName === 'toastFadeOut') {
      setVisible(false);
      onClose?.();
    }
  };

  if (!visible) return null;

  return createPortal(
    <div
      className={`toast ${isExiting ? 'toast-exit' : ''}`}
      onAnimationEnd={handleAnimationEnd}
    >
      {message}
    </div>,
    document.body
  );
};

export default Toast;