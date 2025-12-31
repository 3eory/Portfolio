import React from 'react';
import './MobileControls.css';

interface MobileControlsProps {
  onLeftStart: () => void;
  onLeftEnd: () => void;
  onRightStart: () => void;
  onRightEnd: () => void;
  onJumpStart: () => void;
  onJumpEnd: () => void;
}

export const MobileControls: React.FC<MobileControlsProps> = ({
  onLeftStart,
  onLeftEnd,
  onRightStart,
  onRightEnd,
  onJumpStart,
  onJumpEnd,
}) => {
  // Only show on touch devices
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  
  if (!isTouchDevice) return null;

  return (
    <div className="mobile-controls">
      <div className="mobile-dpad">
        <button
          className="mobile-btn left"
          onTouchStart={(e) => { e.preventDefault(); onLeftStart(); }}
          onTouchEnd={(e) => { e.preventDefault(); onLeftEnd(); }}
          onMouseDown={onLeftStart}
          onMouseUp={onLeftEnd}
          onMouseLeave={onLeftEnd}
        >
          ◀
        </button>
        <button
          className="mobile-btn right"
          onTouchStart={(e) => { e.preventDefault(); onRightStart(); }}
          onTouchEnd={(e) => { e.preventDefault(); onRightEnd(); }}
          onMouseDown={onRightStart}
          onMouseUp={onRightEnd}
          onMouseLeave={onRightEnd}
        >
          ▶
        </button>
      </div>
      <button
        className="mobile-btn jump"
        onTouchStart={(e) => { e.preventDefault(); onJumpStart(); }}
        onTouchEnd={(e) => { e.preventDefault(); onJumpEnd(); }}
        onMouseDown={onJumpStart}
        onMouseUp={onJumpEnd}
        onMouseLeave={onJumpEnd}
      >
        JUMP
      </button>
    </div>
  );
};

