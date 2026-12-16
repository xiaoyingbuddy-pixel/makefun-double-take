// Rules and state for Double Take: which picture set is open, which differences are found, the
// chain streak, hints, the draining clock and the score. No drawing happens here.
import { SCORING, STORE_KEY } from './layout.js';
import { PICTURE_SETS } from './scenes.js';

function loadBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(STORE_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function storeBest(value) {
  try {
    window.localStorage.setItem(STORE_KEY, String(value));
  } catch {
    // private windows keep the best score for this visit only
  }
}

export function createWorld() {
  return {
    screen: 'title',
    sceneIndex: 0,
    found: PICTURE_SETS.map((s) => s.diffs.map(() => false)),
    foundAt: PICTURE_SETS.map((s) => s.diffs.map(() => 0)),
    foundOrder: [],
    hintsLeft: SCORING.hintsPerScene,
    time: PICTURE_SETS[0].seconds,
    score: 0,
    wrong: 0,
    misses: [],
    hint: null,
    chain: 0,
    lastFindAt: 0,
    chainClock: 0,
    bonus: 0,
    sceneScore: 0,
    best: loadBest(),
    reticle: null,
  };
}

export function currentSet(world) {
  return PICTURE_SETS[world.sceneIndex];
}

export function foundCount(world, index = world.sceneIndex) {
  return world.found[index].filter(Boolean).length;
}

function openSet(world, index) {
  world.sceneIndex = index;
  world.time = PICTURE_SETS[index].seconds;
  world.hintsLeft = SCORING.hintsPerScene;
  world.hint = null;
  world.misses = [];
  world.chain = 0;
  world.lastFindAt = 0;
  world.sceneScore = 0;
  world.foundOrder = [];
  world.chainClock = 0;
  world.screen = 'play';
}

export function beginHunt(world) {
  world.found = PICTURE_SETS.map((s) => s.diffs.map(() => false));
  world.foundAt = PICTURE_SETS.map((s) => s.diffs.map(() => 0));
  world.score = 0;
  world.wrong = 0;
  openSet(world, 0);
}

/** A click at panel coordinates (px, py): a find on an unfound difference, otherwise a miss. */
export function clickPicture(world, px, py, now) {
  if (world.screen !== 'play') return;
  const set = currentSet(world);
  const found = world.found[world.sceneIndex];
  let hit = -1;
  for (let i = 0; i < set.diffs.length; i += 1) {
    if (found[i]) continue;
    const d = set.diffs[i];
    if ((px - d.cx) ** 2 + (py - d.cy) ** 2 <= (d.r + 10) ** 2) {
      hit = i;
      break;
    }
  }
  if (hit < 0) {
    world.wrong += 1;
    world.chain = 0;
    world.score = Math.max(0, world.score - SCORING.wrongScoreCost);
    world.time = Math.max(0, world.time - SCORING.wrongTimeCost);
    world.misses.push({ x: px, y: py, at: now });
    world.chainClock = 0;
    return;
  }
  found[hit] = true;
  world.foundAt[world.sceneIndex][hit] = now;
  world.foundOrder.push(hit);
  // quick finds in a row build a chain bonus: 50, 100, 150, up to 200 for the fourth and later
  if (world.lastFindAt > 0 && now - world.lastFindAt <= SCORING.chainWindowSeconds * 1000) world.chain += 1;
  else world.chain = 0;
  world.lastFindAt = now;
  world.chainClock = 0;
  const chainBonus = Math.min(world.chain, SCORING.chainMax - 1) * SCORING.chainBonusStep;
  world.score += SCORING.findPoints + chainBonus;
  world.sceneScore += SCORING.findPoints + chainBonus;
  if (found.every(Boolean)) {
    world.bonus = Math.floor(world.time) * SCORING.clearBonusPerSecond;
    world.score += world.bonus;
    world.sceneScore += world.bonus;
    world.hint = null;
    world.screen = 'cleared';
  }
}

/** Spend one hint: ring the next unfound difference for a moment and take a few seconds off the clock. */
export function spendHint(world, now) {
  if (world.screen !== 'play' || world.hintsLeft <= 0) return;
  const set = currentSet(world);
  const found = world.found[world.sceneIndex];
  const index = found.findIndex((f) => !f);
  if (index < 0) return;
  const d = set.diffs[index];
  world.hintsLeft -= 1;
  world.time = Math.max(0, world.time - SCORING.hintTimeCost);
  world.hint = { cx: d.cx, cy: d.cy, r: d.r, until: now + SCORING.hintSeconds * 1000 };
}

export function stepClock(world, dt) {
  if (world.screen !== 'play') return;
  world.time -= dt;
  if (world.chain > 0) {
    world.chainClock += dt;
    if (world.chainClock > SCORING.chainWindowSeconds) world.chain = 0;
  }
  if (world.time <= 0) {
    world.time = 0;
    world.screen = 'timedout';
  }
}

/** Move on from a cleared or timed-out picture set; after the last one the hunt is over. */
export function continueHunt(world) {
  if (world.screen !== 'cleared' && world.screen !== 'timedout') return;
  const last = world.sceneIndex + 1 >= PICTURE_SETS.length;
  if (last) {
    world.screen = 'end';
    if (world.score > world.best) {
      world.best = world.score;
      storeBest(world.best);
    }
    return;
  }
  openSet(world, world.sceneIndex + 1);
}

export function retrySet(world) {
  if (world.screen === 'end' || world.screen === 'title') return;
  const i = world.sceneIndex;
  world.found[i] = PICTURE_SETS[i].diffs.map(() => false);
  world.foundAt[i] = PICTURE_SETS[i].diffs.map(() => 0);
  world.score = Math.max(0, world.score - world.sceneScore);
  openSet(world, i);
}

export function togglePause(world) {
  if (world.screen === 'play') world.screen = 'paused';
  else if (world.screen === 'paused') world.screen = 'play';
}
