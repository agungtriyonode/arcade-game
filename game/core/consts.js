// TASK: shared constants for GLASSJAW (arena, bands, speeds, palette).
// No network, no randomness here: plain numbers every file reads.

const VIEW_W = 960;
const VIEW_H = 540;
const ARENA = { x: 10, y: 74, w: 940, h: 456 };
const FPS = 60;
const STEP = 1 / 60;

// Shatter-distance bands, as squared distances (integer math, no sqrt).
// >=240 px -> x1, 150-239 px -> x2, 90-149 px -> x3, <90 px -> x5.
const BAND_FAR2 = 240 * 240;
const BAND_MID2 = 150 * 150;
const BAND_NEAR2 = 90 * 90;
const SHARD_RANGE = 150;
const SHARD_GLINT_FRAMES = 10;
const SHARD_SPEED = 2.6;

const PLAYER_CFG = { radius: 14, speed: 3.4, fireCooldown: 12, invulnFrames: 90, lives: 3 };
const PULSE_CFG = { speed: 9, radius: 4, lifeFrames: 90 };
const CRYSTAL_BASE_SCORE = 10;

const PALETTE = {
  bg: '#070b16',
  floor: '#0b1226',
  grid: '#16233f',
  frame: '#2a3f66',
  ringFar: '#6ee7ff',
  ringMid: '#ffd166',
  ringNear: '#ff5d7a',
  player: '#eaf6ff',
  playerGlow: '#6ee7ff',
  pulse: '#aef3ff',
  shard: '#ff9f43',
  shardGlint: '#ffe08a',
  popupX1: '#dfe9ff',
  popupX2: '#6ee7ff',
  popupX3: '#ffd166',
  popupX5: '#ff5d7a',
  text: '#e8f1ff',
  dim: '#8fa3c8',
  danger: '#ff5d7a',
};
