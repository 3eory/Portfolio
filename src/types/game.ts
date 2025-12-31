export interface Position {
  x: number;
  y: number;
}

export interface Velocity {
  vx: number;
  vy: number;
}

export interface Dimensions {
  width: number;
  height: number;
}

export interface Platform {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  type?: 'normal' | 'floating' | 'ground';
}

export interface Door {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  color: string;
  section: ResumeSection;
}

export type ResumeSection = 
  | 'personal'
  | 'contact'
  | 'skills'
  | 'education'
  | 'experience'
  | 'projects'
  | 'activities';

export interface PlayerState {
  position: Position;
  velocity: Velocity;
  isGrounded: boolean;
  facingRight: boolean;
  isJumping: boolean;
  isWalking: boolean;
}

export interface GameState {
  player: PlayerState;
  activeDoor: Door | null;
  showModal: boolean;
  currentSection: ResumeSection | null;
}

