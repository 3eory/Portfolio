import React from 'react';
import type { Platform as PlatformType } from '../types/game';
import './Platform.css';

interface PlatformProps {
  platform: PlatformType;
}

export const Platform: React.FC<PlatformProps> = ({ platform }) => {
  const { x, y, width, height, type } = platform;

  return (
    <div
      className={`platform platform-${type || 'normal'}`}
      style={{
        left: x,
        top: y,
        width,
        height,
      }}
    >
      {/* Pixel art platform texture */}
      <div className="platform-surface"></div>
      <div className="platform-edge left"></div>
      <div className="platform-edge right"></div>
      {type !== 'ground' && (
        <>
          <div className="platform-underside"></div>
          <div className="platform-glow"></div>
        </>
      )}
    </div>
  );
};

