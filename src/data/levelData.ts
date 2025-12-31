import type { Platform, Door } from '../types/game';

// Game world dimensions - fits in viewport
export const WORLD_WIDTH = 1400;
export const WORLD_HEIGHT = 850;
export const GROUND_HEIGHT = 80;

// Player constants
export const PLAYER_WIDTH = 48;
export const PLAYER_HEIGHT = 64;
export const PLAYER_START_X = 660;
export const PLAYER_START_Y = 700 - PLAYER_HEIGHT; // Start on center platform

// Physics constants
export const GRAVITY = 0.6;
export const JUMP_FORCE = -15;
export const MOVE_SPEED = 5;
export const MAX_FALL_SPEED = 15;

// Platforms layout - 2-3-2 distribution
export const platforms: Platform[] = [
  // === BOTTOM ROW (y: 700) - 2 doors ===
  // Left - About Me
  {
    id: 'plat-about',
    x: 200,
    y: 700,
    width: 200,
    height: 24,
    type: 'floating'
  },
  // Right - Contact
  {
    id: 'plat-contact',
    x: 1000,
    y: 700,
    width: 200,
    height: 24,
    type: 'floating'
  },

  // === MIDDLE ROW (y: 460) - 3 doors ===
  // Left - Skills
  {
    id: 'plat-skills',
    x: 80,
    y: 460,
    width: 200,
    height: 24,
    type: 'floating'
  },
  // Center - Education
  {
    id: 'plat-education',
    x: 600,
    y: 460,
    width: 200,
    height: 24,
    type: 'floating'
  },
  // Right - Experience
  {
    id: 'plat-experience',
    x: 1120,
    y: 460,
    width: 200,
    height: 24,
    type: 'floating'
  },

  // === TOP ROW (y: 220) - 2 doors ===
  // Left - Projects
  {
    id: 'plat-projects',
    x: 200,
    y: 220,
    width: 200,
    height: 24,
    type: 'floating'
  },
  // Right - Activities
  {
    id: 'plat-activities',
    x: 1120,
    y: 220,
    width: 200,
    height: 24,
    type: 'floating'
  },

  // === CONNECTORS ===
  // About Me to Education
  {
    id: 'plat-connect-2',
    x: 380,
    y: 560,
    width: 180,
    height: 24,
    type: 'floating'
  },
  // Education to Contact
  {
    id: 'plat-connect-3',
    x: 820,
    y: 560,
    width: 180,
    height: 24,
    type: 'floating'
  },
  // Skills to Projects
  {
    id: 'plat-connect-5',
    x: 380,
    y: 340,
    width: 180,
    height: 24,
    type: 'floating'
  },
  // Experience to Activities
  {
    id: 'plat-connect-7',
    x: 820,
    y: 340,
    width: 180,
    height: 24,
    type: 'floating'
  },
  // Center starting area
  {
    id: 'plat-start',
    x: 600,
    y: 700,
    width: 200,
    height: 24,
    type: 'floating'
  },
  // Top Center
  { 
    id: 'plat-top-center',
    x: 600,
    y: 220,
    width: 200,
    height: 24,
    type: 'floating'
  },
];

// Doors positioned on platforms - 2-3-2 pattern
export const doors: Door[] = [
  // === BOTTOM ROW (2 doors) ===
  // Left - About Me
  {
    id: 'door-personal',
    x: 268,
    y: 700 - 96,
    width: 64,
    height: 96,
    label: 'ABOUT ME',
    color: '#ff6b35',
    section: 'personal'
  },
  // Right - Contact
  {
    id: 'door-contact',
    x: 1068,
    y: 700 - 96,
    width: 64,
    height: 96,
    label: 'CONTACT',
    color: '#ff69b4',
    section: 'contact'
  },

  // === MIDDLE ROW (3 doors) ===
  // Left - Skills
  {
    id: 'door-skills',
    x: 148,
    y: 460 - 96,
    width: 64,
    height: 96,
    label: 'SKILLS',
    color: '#00d4ff',
    section: 'skills'
  },
  // Center - Education
  {
    id: 'door-education',
    x: 668,
    y: 460 - 96,
    width: 64,
    height: 96,
    label: 'EDUCATION',
    color: '#b24aff',
    section: 'education'
  },
  // Right - Experience
  {
    id: 'door-experience',
    x: 1188,
    y: 460 - 96,
    width: 64,
    height: 96,
    label: 'EXPERIENCE',
    color: '#ffd700',
    section: 'experience'
  },

  // === TOP ROW (2 doors) ===
  // Left - Projects
  {
    id: 'door-projects',
    x: 268,
    y: 220 - 96,
    width: 64,
    height: 96,
    label: 'PROJECTS',
    color: '#ff4757',
    section: 'projects'
  },
  // Right - Activities
  {
    id: 'door-activities',
    x: 1188,
    y: 220 - 96,
    width: 64,
    height: 96,
    label: 'ACTIVITIES',
    color: '#2ed573',
    section: 'activities'
  },
];
