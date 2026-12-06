// config.js — the fixed numbers of Mara and the Last Letter: canvas size,
// palette, walk band and every hotspot's place in the painted scene.
export const VIEW_W = 1280;
export const VIEW_H = 720;

export const FLOOR_Y = 560; // where Mara's feet walk
export const WALK_MIN_X = 90;
export const WALK_MAX_X = 1190;
export const WALK_SPEED = 250; // pixels per second

export const PALETTE = {
  skyTop: '#1b1440',
  skyMid: '#3d2b63',
  skyLow: '#7a4a6e',
  seaDeep: '#16283f',
  seaGlint: '#e8c97a',
  moon: '#f6e7b8',
  moonGlow: 'rgba(246,231,184,0.28)',
  cliff: '#2c2138',
  cliffTop: '#4a3550',
  hutWood: '#6b4630',
  hutDark: '#4a2f21',
  hutRoof: '#33202f',
  sand: '#8a6f52',
  dialogueBg: 'rgba(16,12,28,0.92)',
  dialogueBorder: '#c9a86a',
  inventoryBg: 'rgba(16,12,28,0.88)',
  text: '#f3ead2',
  textDim: '#bfae8e',
  accent: '#e8c97a',
  danger: '#e06c5a',
};

export const HOTSPOTS = {
  captain: { x: 1010, y: 330, w: 120, h: 230, label: 'Captain Brine', verb: 'Talk to' },
  tidepool: { x: 430, y: 585, w: 190, h: 95, label: 'the tide pool', verb: 'Look at' },
  chest: { x: 250, y: 480, w: 130, h: 90, label: 'the sea-chest', verb: 'Open' },
  biscuitTin: { x: 120, y: 430, w: 90, h: 70, label: 'the biscuit tin', verb: 'Take from' },
  letterbox: { x: 790, y: 470, w: 90, h: 110, label: 'the letter box', verb: 'Post the letter' },
  moon: { x: 1060, y: 40, w: 150, h: 150, label: 'the Moon', verb: 'Look at' },
  gull: { x: 330, y: 250, w: 90, h: 60, label: 'the gull', verb: 'Look at' },
  poster: { x: 185, y: 330, w: 70, h: 90, label: 'the old poster', verb: 'Read' },
};

export const INVENTORY_SLOT = { x0: 470, y: 648, w: 76, h: 56, gap: 14 };
export const DIALOGUE_BOX = { x: 60, y: 52, w: 700, h: 110 };
