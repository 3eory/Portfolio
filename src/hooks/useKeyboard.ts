import { useEffect, useState, useCallback } from 'react';

interface KeyState {
  left: boolean;
  right: boolean;
  jump: boolean;
  interact: boolean;
}

interface UseKeyboardReturn extends KeyState {
  setLeft: (value: boolean) => void;
  setRight: (value: boolean) => void;
  setJump: (value: boolean) => void;
}

export function useKeyboard(): UseKeyboardReturn {
  const [keys, setKeys] = useState<KeyState>({
    left: false,
    right: false,
    jump: false,
    interact: false,
  });

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    // Prevent default for game keys
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'Space', 'KeyA', 'KeyD', 'KeyW', 'KeyE', 'Enter'].includes(e.code)) {
      e.preventDefault();
    }

    setKeys(prev => {
      switch (e.code) {
        case 'ArrowLeft':
        case 'KeyA':
          return { ...prev, left: true };
        case 'ArrowRight':
        case 'KeyD':
          return { ...prev, right: true };
        case 'ArrowUp':
        case 'KeyW':
        case 'Space':
          return { ...prev, jump: true };
        case 'KeyE':
        case 'Enter':
          return { ...prev, interact: true };
        default:
          return prev;
      }
    });
  }, []);

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    setKeys(prev => {
      switch (e.code) {
        case 'ArrowLeft':
        case 'KeyA':
          return { ...prev, left: false };
        case 'ArrowRight':
        case 'KeyD':
          return { ...prev, right: false };
        case 'ArrowUp':
        case 'KeyW':
        case 'Space':
          return { ...prev, jump: false };
        case 'KeyE':
        case 'Enter':
          return { ...prev, interact: false };
        default:
          return prev;
      }
    });
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [handleKeyDown, handleKeyUp]);

  // Mobile control setters
  const setLeft = useCallback((value: boolean) => {
    setKeys(prev => ({ ...prev, left: value }));
  }, []);

  const setRight = useCallback((value: boolean) => {
    setKeys(prev => ({ ...prev, right: value }));
  }, []);

  const setJump = useCallback((value: boolean) => {
    setKeys(prev => ({ ...prev, jump: value }));
  }, []);

  return { ...keys, setLeft, setRight, setJump };
}
