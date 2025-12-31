import React from 'react';
import type { Door as DoorType } from '../types/game';
import './Door.css';

interface DoorProps {
  door: DoorType;
  isNearby: boolean;
  onEnter: () => void;
}

export const Door: React.FC<DoorProps> = ({ door, isNearby, onEnter }) => {
  const { x, y, width, height, label, color } = door;

  return (
    <div
      className={`door ${isNearby ? 'nearby' : ''}`}
      style={{
        left: x,
        top: y,
        width,
        height,
        '--door-color': color,
        '--door-color-dark': `${color}88`,
        '--door-color-glow': `${color}44`,
      } as React.CSSProperties}
      onClick={onEnter}
    >
      {/* Door frame */}
      <div className="door-frame">
        {/* Door arch */}
        <div className="door-arch"></div>
        
        {/* Door surface */}
        <div className="door-surface">
          <div className="door-panel top"></div>
          <div className="door-panel bottom"></div>
          <div className="door-handle"></div>
        </div>
        
        {/* Glowing effect when nearby */}
        <div className="door-glow"></div>
      </div>
      
      {/* Label */}
      <div className="door-label">
        <span>{label}</span>
      </div>
      
      {/* Interaction prompt */}
      {isNearby && (
        <div className="door-prompt">
          <span className="prompt-key">E</span>
          <span className="prompt-text">ENTER</span>
        </div>
      )}
    </div>
  );
};

