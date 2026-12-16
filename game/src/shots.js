// Deterministic demo frames behind ?shot=...: each stages the real rules at a photogenic moment,
// so the same shot and query always paints the same frame for the screenshot run.
import { PICTURE_SETS } from './scenes.js';
import { beginHunt, spendHint } from './world.js';
import { SCORING } from './layout.js';

/** Put the hunt on picture set `index` with the listed differences already found. */
export function stageSet(world, index, foundIdx, time, hintsLeft, now) {
  world.sceneIndex = index;
  world.found[index] = PICTURE_SETS[index].diffs.map((_, i) => foundIdx.includes(i));
  world.foundAt[index] = PICTURE_SETS[index].diffs.map((_, i) => (foundIdx.includes(i) ? now - 5000 - 250 * foundIdx.indexOf(i) : 0));
  world.foundOrder = foundIdx.slice();
  world.time = time;
  world.hintsLeft = hintsLeft;
  world.score = 900 + foundIdx.length * SCORING.findPoints;
  world.sceneScore = foundIdx.length * SCORING.findPoints;
  world.chain = Math.min(foundIdx.length, 3);
  world.lastFindAt = now - 400;
  world.chainClock = 0.4;
  world.bonus = 0;
  world.hint = null;
  world.misses = [];
  world.reticle = null;
  world.screen = 'play';
}

export function stageShot(name, world, now) {
  if (name === 'title' || name === 'start') {
    world.screen = 'title';
    return;
  }
  beginHunt(world);
  if (name === 'play') {
    stageSet(world, 0, [0, 3, 5], 61.4, 2, now);
  } else if (name === 'play2') {
    stageSet(world, 1, [0, 1, 3, 5, 6], 38.2, 1, now);
  } else if (name === 'hint') {
    stageSet(world, 2, [1, 4], 44.6, 1, now);
    const d = PICTURE_SETS[2].diffs[0];
    world.hint = { cx: d.cx, cy: d.cy, r: d.r, until: now + 600000 };
  } else if (name === 'glasshouse') {
    stageSet(world, 2, [0, 3, 5, 7], 52.3, 2, now);
  } else if (name === 'observatory') {
    stageSet(world, 3, [0, 2, 4, 6], 47.3, 2, now);
  } else if (name === 'tidepool') {
    stageSet(world, 4, [1, 3, 5, 8], 52.8, 2, now);
    const d = PICTURE_SETS[4].diffs[2];
    world.hint = { cx: d.cx, cy: d.cy, r: d.r, until: now + 600000 };
  } else if (name === 'cleared') {
    stageSet(world, 2, [0, 1, 2, 3, 4, 5, 6, 7], 23.7, 3, now);
    world.bonus = Math.floor(23.7) * SCORING.clearBonusPerSecond;
    world.score = 900 + 8 * SCORING.findPoints + world.bonus;
    world.chain = 0;
    world.screen = 'cleared';
  } else if (name === 'end') {
    stageSet(world, 3, [0, 1, 2, 3, 4, 5, 6, 7], 12.5, 0, now);
    world.found[0] = world.found[0].map(() => true);
    world.found[1] = world.found[1].map(() => true);
    world.found[2] = world.found[2].map(() => true);
    world.score = 5840;
    world.best = 5840;
    world.screen = 'end';
  }
  void spendHint;
}
