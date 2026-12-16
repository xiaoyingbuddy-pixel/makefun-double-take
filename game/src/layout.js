// Geometry, palette and scoring constants shared by the frame painter, the rules and the demo shots.
export const STAGE = { w: 1280, h: 720 };
export const BOARD = { side: 600, leftX: 24, rightX: 656, topY: 92 };
export const TIMER_BAR = { x: 24, y: 84, w: 1232, h: 6 };
export const TYPE = '"Trebuchet MS", "Segoe UI", system-ui, sans-serif';

export const PALETTE = {
  night: '#0f131c',
  panel: '#161c29',
  text: '#eef2f7',
  muted: '#93a0b4',
  gold: '#f5c451',
  jade: '#6fe3b6',
  ember: '#f0a93c',
  rose: '#ff6b5e',
  edge: '#2b3446',
};

// Rules in one place: hints, chain bonuses, penalties and how fast the clock runs out.
export const SCORING = {
  hintsPerScene: 3,
  hintSeconds: 2.6,
  hintTimeCost: 10,
  wrongTimeCost: 4,
  wrongScoreCost: 15,
  findPoints: 100,
  chainWindowSeconds: 6,
  chainMax: 4,
  chainBonusStep: 50,
  clearBonusPerSecond: 3,
};

export const STORE_KEY = 'double-take-best';
