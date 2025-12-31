import React from 'react';
import './Background.css';

interface BackgroundProps {
  cameraX: number;
  worldWidth: number;
}

export const Background: React.FC<BackgroundProps> = ({ cameraX, worldWidth }) => {
  // Parallax layers move at different speeds
  const layer1Offset = cameraX * 0.1;
  const layer2Offset = cameraX * 0.3;
  const layer3Offset = cameraX * 0.5;

  return (
    <div className="background">
      {/* Far mountains - slowest parallax */}
      <div 
        className="bg-layer layer-1"
        style={{ transform: `translateX(${-layer1Offset}px)` }}
      >
        {Array.from({ length: Math.ceil(worldWidth / 400) + 1 }).map((_, i) => (
          <div key={i} className="mountain-far" style={{ left: i * 400 }} />
        ))}
      </div>
      
      {/* Mid mountains */}
      <div 
        className="bg-layer layer-2"
        style={{ transform: `translateX(${-layer2Offset}px)` }}
      >
        {Array.from({ length: Math.ceil(worldWidth / 300) + 1 }).map((_, i) => (
          <div key={i} className="mountain-mid" style={{ left: i * 300 }} />
        ))}
      </div>
      
      {/* Near hills */}
      <div 
        className="bg-layer layer-3"
        style={{ transform: `translateX(${-layer3Offset}px)` }}
      >
        {Array.from({ length: Math.ceil(worldWidth / 200) + 1 }).map((_, i) => (
          <div key={i} className="hill" style={{ left: i * 200 }} />
        ))}
      </div>
      
      {/* Moon/planet */}
      <div className="celestial-body">
        <div className="moon"></div>
        <div className="moon-glow"></div>
      </div>
    </div>
  );
};

