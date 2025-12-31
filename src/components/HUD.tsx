import React, { useState, useEffect } from 'react';
import './HUD.css';

export const HUD: React.FC = () => {
  const [showControls, setShowControls] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowControls(false);
    }, 8000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="hud">
      {/* Title */}
      <div className="hud-title">
        <h1>BILLY GOLD</h1>
        <p>PORTFOLIO QUEST</p>
      </div>
      
      {/* Controls help */}
      <div className={`hud-controls ${showControls ? 'visible' : ''}`}>
        <div className="control-group">
          <div className="control-keys">
            <span className="key">←</span>
            <span className="key">→</span>
          </div>
          <span className="control-label">MOVE</span>
        </div>
        <div className="control-group">
          <div className="control-keys">
            <span className="key">SPACE</span>
          </div>
          <span className="control-label">JUMP</span>
        </div>
        <div className="control-group">
          <div className="control-keys">
            <span className="key">E</span>
          </div>
          <span className="control-label">ENTER DOOR</span>
        </div>
      </div>
      
      {/* Toggle controls button */}
      <button 
        className="controls-toggle"
        onClick={() => setShowControls(!showControls)}
      >
        {showControls ? '?' : '?'}
      </button>
      
      {/* Social links */}
      <div className="hud-links">
        <a 
          href="mailto:BillyGold1703@gmail.com" 
          className="hud-link"
          title="Email"
        >
          ✉️
        </a>
        <a 
          href="https://linkedin.com/in/Billy-Goldd/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hud-link"
          title="LinkedIn"
        >
          💼
        </a>
      </div>
    </div>
  );
};

