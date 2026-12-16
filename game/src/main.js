// Boot and the one loop: fit the canvas to the window, wire controls, advance the clock and paint
// each frame. ?shot=title|play|play2|hint|observatory|tidepool|cleared|end stages a screenshot frame.
import { STAGE } from './layout.js';
import { PICTURE_SETS } from './scenes.js';
import { createWorld, stepClock } from './world.js';
import { paintFrame } from './painter.js';
import { attachControls } from './controls.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
canvas.width = STAGE.w;
canvas.height = STAGE.h;
const ctx = canvas.getContext('2d');
const world = createWorld();

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

function fit() {
  const s = Math.min(window.innerWidth / STAGE.w, window.innerHeight / STAGE.h);
  canvas.style.width = `${Math.floor(STAGE.w * s)}px`;
  canvas.style.height = `${Math.floor(STAGE.h * s)}px`;
}
window.addEventListener('resize', fit);
fit();

if (shot) {
  stageShot(shot, world, performance.now());
  let painted = 0;
  const paintShot = () => {
    paintFrame(ctx, world, performance.now());
    painted += 1;
    if (painted < 3) requestAnimationFrame(paintShot);
    else window.__shotReady = true;
  };
  requestAnimationFrame(paintShot);
} else {
  attachControls(canvas, world, () => performance.now());
  let last = performance.now();
  let announced = '';
  const loop = (now) => {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    stepClock(world, dt);
    paintFrame(ctx, world, now);
    const line = `${world.screen} ${world.sceneIndex}`;
    if (line !== announced) {
      announced = line;
      status.textContent = world.screen === 'play' ? `Picture set ${world.sceneIndex + 1} of ${PICTURE_SETS.length}: spot the differences.` : `${world.screen}`;
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
