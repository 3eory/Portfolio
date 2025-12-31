import React from 'react';
import './Player.css';

interface PlayerProps {
  x: number;
  y: number;
  facingRight: boolean;
  isWalking: boolean;
  isJumping: boolean;
}

export const Player: React.FC<PlayerProps> = ({ x, y, facingRight, isWalking, isJumping }) => {
  return (
    <div
      className={`player ${isWalking ? 'walking' : ''} ${isJumping ? 'jumping' : ''}`}
      style={{
        left: x,
        top: y,
        transform: `scaleX(${facingRight ? 1 : -1})`,
      }}
    >
      {/* Pixel art character */}
      <div className="player-sprite">
        {/* Head */}
        <div className="player-head">
          <div className="player-hair"></div>
          <div className="player-face">
            <div className="player-eyes">
              <div className="player-eye left"></div>
              <div className="player-eye right"></div>
            </div>
            <div className="player-mouth"></div>
          </div>
        </div>
        {/* Body */}
        <div className="player-body">
          <div className="player-shirt"></div>
        </div>
        {/* Arms */}
        <div className="player-arm left"></div>
        <div className="player-arm right"></div>
        {/* Legs */}
        <div className="player-legs">
          <div className="player-leg left"></div>
          <div className="player-leg right"></div>
        </div>
      </div>
    </div>
  );
};

