// Frame painter: the HUD (title, found counter, remaining, hints, clock, chain meter, timer bar),
// both pictures with their find markers, hint ring, miss crosses and keyboard reticle, and the
// overlay cards (title, paused, cleared, timed out, hunt complete).
import { STAGE, BOARD, TIMER_BAR, TYPE, PALETTE, SCORING } from './layout.js';
import { paintBackdrop } from './backdrops.js';
import { paintProp } from './props.js';
import { PICTURE_SETS, alteredProps } from './scenes.js';
import { currentSet, foundCount } from './world.js';
import { disc, outline, rounded, stroke, fade } from './paintkit.js';

const typeface = (px, weight = 800) => `${weight} ${px}px ${TYPE}`;

function clockText(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function paintFrame(ctx, world, now) {
  ctx.fillStyle = PALETTE.night;
  ctx.fillRect(0, 0, STAGE.w, STAGE.h);
  if (world.screen === 'title') {
    paintTitle(ctx, world, now);
    return;
  }
  paintHud(ctx, world, now);
  paintPictures(ctx, world, now);
  paintFooter(ctx, world);
  if (world.screen === 'paused') {
    paintCard(ctx, 'Paused', ['Take a breath. The clock is stopped.'], 'Press P to keep hunting', PALETTE.jade);
  } else if (world.screen === 'cleared') {
    paintCleared(ctx, world);
  } else if (world.screen === 'timedout') {
    const last = world.sceneIndex + 1 >= PICTURE_SETS.length;
    paintCard(ctx, "Time's up!", ['The last differences stayed hidden.', `Score so far: ${world.score}`], last ? 'Press Enter for your results' : 'Press Enter for the next picture set', PALETTE.ember);
  } else if (world.screen === 'end') {
    paintEnd(ctx, world);
  }
}

// ---------------------------------------------------------------- HUD

function paintHud(ctx, world, now) {
  const set = currentSet(world);
  const found = foundCount(world);
  const total = set.diffs.length;
  const left = total - found;

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = PALETTE.gold;
  ctx.font = typeface(15, 800);
  ctx.fillText('D O U B L E   T A K E', 24, 30);
  ctx.fillStyle = PALETTE.text;
  ctx.font = typeface(29, 800);
  ctx.fillText(`${set.title}`, 24, 62);

  ctx.textAlign = 'right';
  ctx.fillStyle = PALETTE.gold;
  ctx.font = typeface(28, 800);
  ctx.fillText(`${found} of ${total} found`, 1256, 38);
  ctx.fillStyle = left > 0 ? PALETTE.muted : PALETTE.jade;
  ctx.font = typeface(18, 700);
  const hintWord = world.hintsLeft === 1 ? 'hint' : 'hints';
  ctx.fillText(`${left} left  ·  ${world.hintsLeft} ${hintWord}  ·  ${clockText(world.time)}`, 1256, 62);
  ctx.textAlign = 'left';

  // the draining timer bar under the header, mint to amber to rose as the clock runs down
  const frac = Math.max(0, Math.min(1, world.time / set.seconds));
  rounded(ctx, TIMER_BAR.x, TIMER_BAR.y, TIMER_BAR.w, TIMER_BAR.h, 3, '#232c3d');
  const barColor = frac > 0.5 ? PALETTE.jade : frac > 0.25 ? PALETTE.ember : PALETTE.rose;
  if (frac > 0) rounded(ctx, TIMER_BAR.x, TIMER_BAR.y, Math.max(8, TIMER_BAR.w * frac), TIMER_BAR.h, 3, barColor);

  // chain meter: a row of chevrons that lights up as quick finds stack, sitting between the titles
  const chainFresh = world.chain > 0 && now - world.lastFindAt <= SCORING.chainWindowSeconds * 1000;
  const chainLit = chainFresh ? Math.min(world.chain, SCORING.chainMax) : 0;
  ctx.textAlign = 'center';
  for (let i = 0; i < SCORING.chainMax; i += 1) {
    const cx = STAGE.w / 2 - 54 + i * 36;
    ctx.fillStyle = i < chainLit ? PALETTE.ember : '#2b3446';
    ctx.font = typeface(22, 800);
    ctx.fillText('»', cx, 58);
  }
  ctx.fillStyle = chainLit > 0 ? PALETTE.ember : PALETTE.muted;
  ctx.font = typeface(14, 700);
  ctx.fillText(chainLit > 0 ? `CHAIN ×${chainLit}` : 'CHAIN', STAGE.w / 2, 30);
  ctx.textAlign = 'left';
}

function paintFooter(ctx, world) {
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.muted;
  ctx.font = typeface(16, 600);
  const keys = 'Click a difference in either picture  ·  Arrows/WASD move reticle  ·  Space finds  ·  H hint  ·  P pause  ·  R restart  ·  M sound';
  ctx.fillText(keys, STAGE.w / 2, 714);
  ctx.textAlign = 'left';
}

// ---------------------------------------------------------------- pictures

function paintPictures(ctx, world, now) {
  const set = currentSet(world);
  paintPicture(ctx, BOARD.leftX, set.props, set, world, now);
  paintPicture(ctx, BOARD.rightX, alteredProps(set), set, world, now);
  paintReticle(ctx, world, now);
}

function paintPicture(ctx, x, props, set, world, now) {
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, BOARD.topY, BOARD.side, BOARD.side, 16);
  ctx.clip();
  ctx.translate(x, BOARD.topY);
  paintBackdrop(ctx, set.backdrop);
  for (const p of props) paintProp(ctx, p);
  paintFoundMarkers(ctx, world, now);
  paintHintRing(ctx, world, now);
  paintMisses(ctx, world, now);
  ctx.restore();
  ctx.beginPath();
  ctx.roundRect(x, BOARD.topY, BOARD.side, BOARD.side, 16);
  ctx.strokeStyle = PALETTE.edge;
  ctx.lineWidth = 4;
  ctx.stroke();
}

function paintFoundMarkers(ctx, world, now) {
  const set = currentSet(world);
  const found = world.found[world.sceneIndex];
  for (let i = 0; i < set.diffs.length; i += 1) {
    if (!found[i]) continue;
    const d = set.diffs[i];
    const age = now - world.foundAt[world.sceneIndex][i];
    const k = Math.min(1, Math.max(0, age / 320));
    const grow = 1.4 - 0.4 * k;
    const r = (d.r + 8) * grow;
    ctx.beginPath();
    ctx.arc(d.cx, d.cy, r, 0, Math.PI * 2);
    ctx.fillStyle = fade('#f5c451', 0.16);
    ctx.fill();
    outline(ctx, d.cx, d.cy, r, 'rgba(15,19,28,0.6)', 11);
    outline(ctx, d.cx, d.cy, r, PALETTE.gold, 6);
    // a small check badge riding the ring
    const bx = d.cx + r * 0.78;
    const by = d.cy - r * 0.78;
    disc(ctx, bx, by, 13, PALETTE.gold);
    ctx.beginPath();
    ctx.moveTo(bx - 6, by);
    ctx.lineTo(bx - 1.5, by + 5);
    ctx.lineTo(bx + 7, by - 5);
    ctx.strokeStyle = '#1a2030';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
}

function paintHintRing(ctx, world, now) {
  const h = world.hint;
  if (!h) return;
  if (now > h.until) {
    world.hint = null;
    return;
  }
  const pulse = 0.5 + 0.5 * Math.sin(now / 130);
  ctx.save();
  ctx.setLineDash([16, 10]);
  outline(ctx, h.cx, h.cy, h.r + 24 + pulse * 8, PALETTE.jade, 6);
  ctx.setLineDash([]);
  outline(ctx, h.cx, h.cy, h.r + 38 + pulse * 8, fade('#6fe3b6', 0.35), 3);
  ctx.restore();
}

function paintMisses(ctx, world, now) {
  world.misses = world.misses.filter((m) => now - m.at < 700);
  for (const m of world.misses) {
    const a = 1 - (now - m.at) / 700;
    if (a <= 0) continue;
    ctx.save();
    ctx.globalAlpha = a;
    stroke(ctx, m.x - 16, m.y - 16, m.x + 16, m.y + 16, PALETTE.rose, 7);
    stroke(ctx, m.x + 16, m.y - 16, m.x - 16, m.y + 16, PALETTE.rose, 7);
    ctx.restore();
  }
}

/** The keyboard reticle: a jade ring and crosshair that sits on the last pointer spot or moves by keys. */
function paintReticle(ctx, world, now) {
  if (world.screen !== 'play' || !world.reticle) return;
  const { x, y } = world.reticle;
  if (y < BOARD.topY || y > BOARD.topY + BOARD.side) return;
  const bob = Math.sin(now / 160) * 1.5;
  ctx.save();
  ctx.globalAlpha = 0.9;
  outline(ctx, x, y, 16 + bob, PALETTE.jade, 2.5);
  stroke(ctx, x - 24, y, x - 10, y, PALETTE.jade, 2.5);
  stroke(ctx, x + 10, y, x + 24, y, PALETTE.jade, 2.5);
  stroke(ctx, x, y - 24, x, y - 10, PALETTE.jade, 2.5);
  stroke(ctx, x, y + 10, x, y + 24, PALETTE.jade, 2.5);
  ctx.restore();
}

// ---------------------------------------------------------------- overlay cards

function paintCard(ctx, title, lines, button, accent) {
  ctx.fillStyle = 'rgba(8,10,16,0.66)';
  ctx.fillRect(0, 0, STAGE.w, STAGE.h);
  const cx = STAGE.w / 2;
  rounded(ctx, cx - 320, 196, 640, 336, 26, '#1b2233', PALETTE.edge, 3);
  ctx.textAlign = 'center';
  ctx.fillStyle = accent;
  ctx.font = typeface(48, 800);
  ctx.fillText(title, cx, 282);
  ctx.fillStyle = PALETTE.text;
  ctx.font = typeface(23, 600);
  lines.forEach((textLine, i) => ctx.fillText(textLine, cx, 336 + i * 34));
  rounded(ctx, cx - 190, 446, 380, 52, 26, accent);
  ctx.fillStyle = '#10141d';
  ctx.font = typeface(21, 800);
  ctx.fillText(button, cx, 479);
  ctx.textAlign = 'left';
}

function paintCleared(ctx, world) {
  const set = currentSet(world);
  const total = set.diffs.length;
  const last = world.sceneIndex + 1 >= PICTURE_SETS.length;
  const bonus = world.bonus;
  paintCard(
    ctx,
    'Picture cleared!',
    [`All ${total} differences found  ·  +${bonus} time bonus`, `Score: ${world.score}`],
    last ? 'Press Enter for your results' : 'Press Enter for the next picture set',
    PALETTE.jade,
  );
}

function paintEnd(ctx, world) {
  let foundAll = 0;
  let totalAll = 0;
  PICTURE_SETS.forEach((s, i) => {
    totalAll += s.diffs.length;
    foundAll += world.found[i].filter(Boolean).length;
  });
  const clearedAll = world.found.every((row) => row.every(Boolean));
  const headline = clearedAll ? 'Hunt complete!' : 'Hunt over';
  const blurb = clearedAll ? 'Every picture set cleared. A very sharp eye.' : 'Some differences got away. One more look?';
  paintCard(
    ctx,
    headline,
    [`Final score: ${world.score}   ·   Best: ${world.best}`, `Differences found: ${foundAll} of ${totalAll}`, blurb],
    'Press Enter to play again',
    PALETTE.gold,
  );
}

// ---------------------------------------------------------------- title screen

function paintTitle(ctx, world, now) {
  const wash = ctx.createLinearGradient(0, 0, 0, STAGE.h);
  wash.addColorStop(0, '#141a2a');
  wash.addColorStop(1, '#0c1018');
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, STAGE.w, STAGE.h);

  // two sample rings as a quiet emblem: one gold, one jade, the pair of pictures
  outline(ctx, STAGE.w / 2 - 36, 92, 26, PALETTE.gold, 5);
  outline(ctx, STAGE.w / 2 - 36, 92, 12, fade('#f5c451', 0.4), 3);
  outline(ctx, STAGE.w / 2 + 36, 92, 26, PALETTE.jade, 5);
  outline(ctx, STAGE.w / 2 + 36, 92, 12, fade('#6fe3b6', 0.4), 3);

  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.gold;
  ctx.font = typeface(96, 900);
  ctx.fillText('DOUBLE TAKE', STAGE.w / 2, 226);
  ctx.fillStyle = PALETTE.text;
  ctx.font = typeface(27, 600);
  ctx.fillText('A spot-the-difference hunt in five picture sets', STAGE.w / 2, 278);

  const dots = [PALETTE.gold, PALETTE.jade, PALETTE.ember, PALETTE.rose, '#9ad7f5'];
  PICTURE_SETS.forEach((set, i) => {
    const y = 338 + i * 40;
    disc(ctx, STAGE.w / 2 - 300, y - 7, 15, dots[i % dots.length]);
    ctx.fillStyle = '#10141d';
    ctx.font = typeface(18, 800);
    ctx.fillText(String(i + 1), STAGE.w / 2 - 300, y - 1);
    ctx.textAlign = 'left';
    ctx.fillStyle = PALETTE.text;
    ctx.font = typeface(21, 800);
    ctx.fillText(set.title, STAGE.w / 2 - 268, y);
    ctx.textAlign = 'right';
    ctx.fillStyle = PALETTE.muted;
    ctx.font = typeface(18, 600);
    ctx.fillText(`${set.diffs.length} differences  ·  ${set.seconds} s`, STAGE.w / 2 + 320, y);
    ctx.textAlign = 'center';
  });

  ctx.fillStyle = PALETTE.muted;
  ctx.font = typeface(20, 600);
  ctx.fillText('Mouse: click a difference in either picture  ·  Keys: arrows/WASD reticle, Space finds, Tab swaps picture', STAGE.w / 2, 556);
  ctx.fillText('H hint (3 per set, costs 10 s)  ·  P pause  ·  R restart set  ·  M sound  ·  wrong click costs 4 s  ·  quick finds chain for bonus', STAGE.w / 2, 586);

  const pulse = 0.55 + 0.45 * Math.sin(now / 320);
  ctx.globalAlpha = pulse;
  ctx.fillStyle = PALETTE.jade;
  ctx.font = typeface(30, 800);
  ctx.fillText('Click anywhere, or press Enter, to begin', STAGE.w / 2, 650);
  ctx.globalAlpha = 1;
  ctx.textAlign = 'left';
}
