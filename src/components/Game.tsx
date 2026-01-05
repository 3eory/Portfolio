import React, { useState, useCallback, useRef, useMemo } from 'react';
import { Player } from './Player';
import { Platform } from './Platform';
import { Door } from './Door';
import { Modal } from './Modal';
import { HUD } from './HUD';
import { Background } from './Background';
import { MobileControls } from './MobileControls';
import { useGameLoop } from '../hooks/useGameLoop';
import { useKeyboard } from '../hooks/useKeyboard';
import { 
  platforms, 
  doors, 
  WORLD_WIDTH, 
  WORLD_HEIGHT,
  PLAYER_WIDTH,
  PLAYER_HEIGHT,
  PLAYER_START_X,
  PLAYER_START_Y,
  GRAVITY,
  JUMP_FORCE,
  MOVE_SPEED,
  MAX_FALL_SPEED
} from '../data/levelData';
import type { PlayerState, Door as DoorType, ResumeSection } from '../types/game';
import './Game.css';

export const Game: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [player, setPlayer] = useState<PlayerState>({
    position: { x: PLAYER_START_X, y: PLAYER_START_Y },
    velocity: { vx: 0, vy: 0 },
    isGrounded: false,
    facingRight: true,
    isJumping: false,
    isWalking: false,
  });
  
  const [showModal, setShowModal] = useState(false);
  const [currentSection, setCurrentSection] = useState<ResumeSection | null>(null);
  
  const keys = useKeyboard();
  const { setLeft, setRight, setJump } = keys;
  const prevInteractRef = useRef(false);
  
  // Check collision with platforms
  const checkPlatformCollision = useCallback((
    x: number, 
    y: number, 
    vy: number
  ): { collided: boolean; newY: number } => {
    const playerBottom = y + PLAYER_HEIGHT;
    const playerLeft = x;
    const playerRight = x + PLAYER_WIDTH;
    
    for (const platform of platforms) {
      const platTop = platform.y;
      const platLeft = platform.x;
      const platRight = platform.x + platform.width;
      
      // Check horizontal overlap
      if (playerRight > platLeft && playerLeft < platRight) {
        // Check if landing on top of platform (falling down)
        if (vy >= 0 && playerBottom >= platTop && playerBottom <= platTop + 20) {
          return { collided: true, newY: platTop - PLAYER_HEIGHT };
        }
      }
    }
    
    return { collided: false, newY: y };
  }, []);
  
  // Check if near a door
  const checkDoorProximity = useCallback((x: number, y: number): DoorType | null => {
    const playerCenterX = x + PLAYER_WIDTH / 2;
    const playerBottom = y + PLAYER_HEIGHT;
    
    for (const door of doors) {
      const doorCenterX = door.x + door.width / 2;
      const doorBottom = door.y + door.height;
      
      const distanceX = Math.abs(playerCenterX - doorCenterX);
      const distanceY = Math.abs(playerBottom - doorBottom);
      
      if (distanceX < 50 && distanceY < 20) {
        return door;
      }
    }
    
    return null;
  }, []);
  
  // Game loop update
  const gameUpdate = useCallback((deltaTime: number) => {
    if (showModal) return;
    
    setPlayer(prev => {
      let { x, y } = prev.position;
      let { vx, vy } = prev.velocity;
      let isGrounded = prev.isGrounded;
      let facingRight = prev.facingRight;
      let isJumping = prev.isJumping;
      let isWalking = false;
      
      // Horizontal movement
      if (keys.left) {
        vx = -MOVE_SPEED;
        facingRight = false;
        isWalking = true;
      } else if (keys.right) {
        vx = MOVE_SPEED;
        facingRight = true;
        isWalking = true;
      } else {
        vx = 0;
      }
      
      // Jumping
      if (keys.jump && isGrounded) {
        vy = JUMP_FORCE;
        isGrounded = false;
        isJumping = true;
      }
      
      // Apply gravity
      vy += GRAVITY * deltaTime;
      if (vy > MAX_FALL_SPEED) vy = MAX_FALL_SPEED;
      
      // Update position
      x += vx * deltaTime;
      y += vy * deltaTime;
      
      // Wrap around horizontally
      if (x < -PLAYER_WIDTH) {
        x = WORLD_WIDTH;
      } else if (x > WORLD_WIDTH) {
        x = -PLAYER_WIDTH;
      }
      
      // Wrap around vertically (fall through bottom, appear at top)
      if (y > WORLD_HEIGHT) {
        y = -PLAYER_HEIGHT;
        isGrounded = false;
      } else if (y < -PLAYER_HEIGHT) {
        y = WORLD_HEIGHT;
      }
      
      // Platform collision
      const collision = checkPlatformCollision(x, y, vy);
      if (collision.collided) {
        y = collision.newY;
        vy = 0;
        isGrounded = true;
        isJumping = false;
      } else if (vy > 0) {
        isGrounded = false;
      }
      
      return {
        position: { x, y },
        velocity: { vx, vy },
        isGrounded,
        facingRight,
        isJumping,
        isWalking: isWalking && isGrounded,
      };
    });
    
  }, [keys, showModal, checkPlatformCollision]);
  
  // Derive nearbyDoor from player position (no state needed)
  const nearbyDoor = useMemo(() => {
    return checkDoorProximity(player.position.x, player.position.y);
  }, [player.position.x, player.position.y, checkDoorProximity]);
  
  // Handle door interaction via callback
  const handleInteraction = useCallback(() => {
    if (keys.interact && !prevInteractRef.current && nearbyDoor && !showModal) {
      setCurrentSection(nearbyDoor.section);
      setShowModal(true);
    }
    prevInteractRef.current = keys.interact;
  }, [keys.interact, nearbyDoor, showModal]);
  
  // Run game loops
  useGameLoop(gameUpdate);
  useGameLoop(handleInteraction);
  
  const handleDoorEnter = (door: DoorType) => {
    setCurrentSection(door.section);
    setShowModal(true);
  };
  
  const handleCloseModal = () => {
    setShowModal(false);
    setCurrentSection(null);
  };
  
  return (
    <div className="game-container" ref={containerRef}>
      <Background cameraX={0} worldWidth={WORLD_WIDTH} />
      
      <div 
        className="game-world"
        style={{
          width: WORLD_WIDTH,
          height: WORLD_HEIGHT,
        }}
      >
        {/* Platforms */}
        {platforms.map(platform => (
          <Platform key={platform.id} platform={platform} />
        ))}
        
        {/* Doors */}
        {doors.map(door => (
          <Door
            key={door.id}
            door={door}
            isNearby={nearbyDoor?.id === door.id}
            onEnter={() => handleDoorEnter(door)}
          />
        ))}
        
        {/* Player */}
        <Player
          x={player.position.x}
          y={player.position.y}
          facingRight={player.facingRight}
          isWalking={player.isWalking}
          isJumping={player.isJumping}
        />
      </div>
      
      {/* HUD */}
      <HUD />
      
      {/* Mobile Controls */}
      <MobileControls
        onLeftStart={() => setLeft(true)}
        onLeftEnd={() => setLeft(false)}
        onRightStart={() => setRight(true)}
        onRightEnd={() => setRight(false)}
        onJumpStart={() => setJump(true)}
        onJumpEnd={() => setJump(false)}
      />
      
      {/* Modal */}
      {showModal && currentSection && (
        <Modal section={currentSection} onClose={handleCloseModal} />
      )}
    </div>
  );
};

