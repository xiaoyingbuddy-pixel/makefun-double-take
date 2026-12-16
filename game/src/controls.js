// Mouse and keyboard wiring: clicks on the pictures become find attempts, the keys drive hints,
// pause, restart and the on-screen reticle, and each successful action fires its sound.
import { STAGE, BOARD, SCORING } from './layout.js';
import {
  beginHunt,
  continueHunt,
  spendHint,
  clickPicture,
  retrySet,
  togglePause,
  currentSet,
  foundCount,
} from './world.js';
import { playFind, playMiss, playHint, playClear, playTimeout, toggleMute, wakeAudio } from './sound.js';

export function canvasPoint(canvas, ev) {
  const box = canvas.getBoundingClientRect();
  return { x: ((ev.clientX - box.left) * STAGE.w) / box.width, y: ((ev.clientY - box.top) * STAGE.h) / box.height };
}

/** Which picture a frame point falls in, as panel coordinates (0..600), or null outside both. */
export function pictureAt(x, y) {
  if (y < BOARD.topY || y > BOARD.topY + BOARD.side) return null;
  if (x >= BOARD.leftX && x <= BOARD.leftX + BOARD.side) return { x: x - BOARD.leftX, y: y - BOARD.topY };
  if (x >= BOARD.rightX && x <= BOARD.rightX + BOARD.side) return { x: x - BOARD.rightX, y: y - BOARD.topY };
  return null;
}

/** Clicks on the overlay cards advance the flow; clicks on a picture are find attempts. */
export function pressAt(world, x, y, now) {
  wakeAudio();
  if (world.screen === 'title' || world.screen === 'end') {
    beginHunt(world);
    return;
  }
  if (world.screen === 'paused') {
    togglePause(world);
    return;
  }
  if (world.screen === 'cleared' || world.screen === 'timedout') {
    continueHunt(world);
    if (world.screen === 'end') playTimeout();
    return;
  }
  const p = pictureAt(x, y);
  if (!p) return;
  const before = foundCount(world);
  const wasChain = world.chain;
  const wasWrong = world.wrong;
  clickPicture(world, p.x, p.y, now);
  if (foundCount(world) > before) {
    if (world.screen === 'cleared') playClear();
    else playFind(wasChain);
  } else if (world.wrong > wasWrong) {
    playMiss();
  }
}

/** Keyboard: arrows or WASD move a reticle over both pictures, Space or Enter clicks where it sits. */
export function pressKey(world, key, now) {
  wakeAudio();
  const k = key.length === 1 ? key.toLowerCase() : key;
  if (k === 'Enter' || k === ' ') {
    if (world.reticle) pressAt(world, world.reticle.x, world.reticle.y, now);
    else pressAt(world, -1, -1, now);
  } else if (k === 'ArrowLeft' || k === 'ArrowRight' || k === 'ArrowUp' || k === 'ArrowDown' || k === 'a' || k === 'd' || k === 'w' || k === 's') {
    nudgeReticle(world, k);
  } else if (k === 'h') {
    if (world.screen === 'play' && world.hintsLeft > 0) {
      spendHint(world, now);
      playHint();
    }
  } else if (k === 'p' || k === 'Escape') {
    togglePause(world);
  } else if (k === 'r') {
    retrySet(world);
  } else if (k === 'm') {
    toggleMute();
  } else if (k === 'Tab') {
    jumpReticlePanel(world);
  }
}

export function nudgeReticle(world, key) {
  const step = 14;
  const r = world.reticle ?? { x: BOARD.leftX + BOARD.side / 2, y: BOARD.topY + BOARD.side / 2 };
  let { x, y } = r;
  const k = key.toLowerCase();
  if (k === 'arrowleft' || k === 'a') x -= step;
  if (k === 'arrowright' || k === 'd') x += step;
  if (k === 'arrowup' || k === 'w') y -= step;
  if (k === 'arrowdown' || k === 's') y += step;
  x = Math.max(BOARD.leftX, Math.min(BOARD.rightX + BOARD.side, x));
  y = Math.max(BOARD.topY, Math.min(BOARD.topY + BOARD.side, y));
  world.reticle = { x, y };
}

/** Tab hops the reticle between the two pictures at the same spot, so a find can be tried on either. */
export function jumpReticlePanel(world) {
  if (!world.reticle) return;
  const { x, y } = world.reticle;
  const onLeft = x < BOARD.leftX + BOARD.side + (BOARD.rightX - (BOARD.leftX + BOARD.side)) / 2;
  world.reticle = { x: onLeft ? x + (BOARD.rightX - BOARD.leftX) : x - (BOARD.rightX - BOARD.leftX), y };
}

export function attachControls(canvas, world, clock) {
  canvas.addEventListener('pointerdown', (ev) => {
    const p = canvasPoint(canvas, ev);
    pressAt(world, p.x, p.y, clock());
  });
  canvas.addEventListener('pointermove', (ev) => {
    if (world.screen !== 'play') return;
    const p = canvasPoint(canvas, ev);
    world.reticle = { x: p.x, y: p.y, pointer: true };
  });
  window.addEventListener('keydown', (ev) => {
    if (ev.key === ' ' || ev.key === 'Enter' || ev.key === 'Tab' || ev.key.startsWith('Arrow')) ev.preventDefault();
    pressKey(world, ev.key, clock());
  });
}

export { SCORING, currentSet };
