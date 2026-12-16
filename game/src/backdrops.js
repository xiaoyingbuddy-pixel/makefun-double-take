// The four painted backdrops, one per picture set. Each fills the 600 x 600 panel behind the props.
import { disc, oval, rounded, polygon, stroke, halo, fade, wave } from './paintkit.js';

export function paintBackdrop(ctx, key) {
  if (key === 'study') paintStudy(ctx);
  else if (key === 'bazaar') paintBazaar(ctx);
  else if (key === 'glasshouse') paintGlasshouse(ctx);
  else if (key === 'observatory') paintObservatory(ctx);
  else if (key === 'tidepool') paintTidepool(ctx);
}

// ---------------------------------------------------------------- the study desk

function paintStudy(ctx) {
  const wood = ctx.createLinearGradient(0, 0, 0, 600);
  wood.addColorStop(0, '#c9965f');
  wood.addColorStop(1, '#8e5c31');
  ctx.fillStyle = wood;
  ctx.fillRect(0, 0, 600, 600);
  ctx.strokeStyle = 'rgba(70,36,12,0.12)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i += 1) {
    ctx.beginPath();
    ctx.moveTo(0, 60 + i * 92);
    ctx.bezierCurveTo(150, 52 + i * 92, 380, 80 + i * 92, 600, 62 + i * 92);
    ctx.stroke();
  }
  // a sea chart, slightly turned, with a dotted route and a red cross marking the spot
  ctx.save();
  ctx.translate(316, 352);
  ctx.rotate(-0.09);
  rounded(ctx, -162, -128, 324, 256, 6, '#f2e3c4');
  rounded(ctx, -150, -116, 300, 232, 3, null, 'rgba(150,110,60,0.35)', 2);
  ctx.setLineDash([10, 9]);
  ctx.beginPath();
  ctx.moveTo(-110, 70);
  ctx.bezierCurveTo(-40, -10, 30, 90, 96, -40);
  ctx.strokeStyle = 'rgba(120,70,30,0.55)';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.setLineDash([]);
  stroke(ctx, 86, -60, 106, -40, '#c8473a', 5);
  stroke(ctx, 106, -60, 86, -40, '#c8473a', 5);
  ctx.beginPath();
  ctx.moveTo(-120, -70);
  ctx.quadraticCurveTo(-60, -100, -30, -60);
  ctx.quadraticCurveTo(0, -20, -70, 10);
  ctx.strokeStyle = 'rgba(120,70,30,0.3)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
  const vignette = ctx.createRadialGradient(300, 300, 220, 300, 300, 520);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(40,18,4,0.35)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 600, 600);
}

// ---------------------------------------------------------------- the night bazaar

function paintBazaar(ctx) {
  const sky = ctx.createLinearGradient(0, 0, 0, 600);
  sky.addColorStop(0, '#0c1430');
  sky.addColorStop(0.6, '#252e63');
  sky.addColorStop(1, '#3a3266');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 600, 600);
  for (let i = 0; i < 46; i += 1) {
    const x = ((i * 131 + 17) % 590) + 5;
    const y = ((i * 71 + 11) % 205) + 6;
    disc(ctx, x, y, 1 + (i % 3) * 0.6, `rgba(255,244,214,${0.3 + (i % 4) * 0.15})`);
  }
  // roofline silhouette
  polygon(ctx, [[0, 380], [0, 330], [60, 330], [60, 300], [120, 300], [120, 345], [180, 345], [180, 315], [250, 315], [250, 350], [330, 350], [330, 310], [400, 310], [400, 340], [470, 340], [470, 300], [540, 300], [540, 335], [600, 335], [600, 380]], '#0b1027');
  for (let i = 0; i < 9; i += 1) {
    rounded(ctx, 28 + i * 64, 322 + (i % 3) * 12, 8, 10, 1, 'rgba(255,214,120,0.55)');
  }
  awning(ctx, 20, 205, 270, 92, '#d4453f', '#f3e2c2', 8);
  awning(ctx, 312, 190, 272, 92, '#2e8c8f', '#f3e2c2', 8);
  rounded(ctx, 24, 296, 12, 150, 4, '#3c2a20');
  rounded(ctx, 276, 296, 12, 150, 4, '#3c2a20');
  rounded(ctx, 316, 282, 12, 160, 4, '#3c2a20');
  rounded(ctx, 568, 282, 12, 160, 4, '#3c2a20');
  rounded(ctx, 26, 436, 262, 128, 8, '#5a3a28');
  rounded(ctx, 26, 436, 262, 16, 6, '#7a5136');
  rounded(ctx, 314, 440, 268, 124, 8, '#4a3244');
  rounded(ctx, 314, 440, 268, 16, 6, '#6a4a5e');
  rounded(ctx, 0, 556, 600, 44, 0, '#171426');
}

function awning(ctx, x, y, w, h, a, b, n) {
  const sw = w / n;
  for (let i = 0; i < n; i += 1) {
    const col = i % 2 ? b : a;
    rounded(ctx, x + i * sw, y, sw + 0.6, h, 0, col);
    disc(ctx, x + i * sw + sw / 2, y + h, sw / 2, col);
  }
  rounded(ctx, x - 4, y - 10, w + 8, 16, 7, b);
  const shade = ctx.createLinearGradient(0, y + h, 0, y + h + 60);
  shade.addColorStop(0, 'rgba(0,0,0,0.25)');
  shade.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = shade;
  ctx.fillRect(x, y + h + 10, w, 60);
}

// ---------------------------------------------------------------- the glasshouse at dawn

function paintGlasshouse(ctx) {
  const dawn = ctx.createLinearGradient(0, 0, 0, 600);
  dawn.addColorStop(0, '#ffe3bd');
  dawn.addColorStop(0.55, '#f6d9c0');
  dawn.addColorStop(1, '#bfdccb');
  ctx.fillStyle = dawn;
  ctx.fillRect(0, 0, 600, 600);
  halo(ctx, 108, 108, 230, 'rgba(255,206,120,0.55)', 'rgba(255,206,120,0)');
  disc(ctx, 108, 108, 44, '#ffd27a');
  stroke(ctx, 0, 74, 600, 74, '#39624c', 9);
  for (const x of [96, 250, 404, 550]) stroke(ctx, x, 74, x, 600, '#39624c', 6);
  for (const x of [30, 180, 330, 480]) stroke(ctx, x, 86, x + 42, 152, 'rgba(255,255,255,0.38)', 3);
  rounded(ctx, 0, 506, 600, 22, 0, '#8a5f37');
  rounded(ctx, 0, 506, 600, 8, 0, '#a67a4a');
  rounded(ctx, 0, 528, 600, 72, 0, '#6f4a2a');
}

// ---------------------------------------------------------------- the observatory at midnight

function paintObservatory(ctx) {
  // stone wall
  const wall = ctx.createLinearGradient(0, 0, 0, 600);
  wall.addColorStop(0, '#1b2340');
  wall.addColorStop(1, '#2c2f4a');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 600, 600);
  ctx.strokeStyle = 'rgba(10,14,30,0.35)';
  ctx.lineWidth = 2;
  for (let r = 0; r < 9; r += 1) {
    const y = 30 + r * 62;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(600, y);
    ctx.stroke();
    for (let c = 0; c < 8; c += 1) {
      const x = (c * 84 + (r % 2 ? 42 : 0)) % 600;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + 62);
      ctx.stroke();
    }
  }
  // the great arched dome window: night sky, stars and a far ringed planet
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(150, 380);
  ctx.lineTo(150, 200);
  ctx.arc(300, 200, 150, Math.PI, 0);
  ctx.lineTo(450, 380);
  ctx.closePath();
  ctx.clip();
  const sky = ctx.createLinearGradient(0, 50, 0, 380);
  sky.addColorStop(0, '#070c24');
  sky.addColorStop(0.7, '#1a2a5e');
  sky.addColorStop(1, '#33447f');
  ctx.fillStyle = sky;
  ctx.fillRect(140, 40, 320, 350);
  for (let i = 0; i < 40; i += 1) {
    const sx = 160 + ((i * 97 + 13) % 280);
    const sy = 70 + ((i * 53 + 29) % 290);
    disc(ctx, sx, sy, 0.9 + (i % 3) * 0.6, `rgba(232,240,255,${0.35 + (i % 4) * 0.15})`);
  }
  // distant hills below the window
  polygon(ctx, [[140, 380], [140, 340], [200, 322], [250, 350], [310, 318], [370, 344], [420, 326], [460, 346], [460, 380]], '#0e1636');
  ctx.restore();
  // window mullions and stone arch rim
  ctx.beginPath();
  ctx.moveTo(150, 380);
  ctx.lineTo(150, 200);
  ctx.arc(300, 200, 150, Math.PI, 0);
  ctx.lineTo(450, 380);
  ctx.strokeStyle = '#6b5a3c';
  ctx.lineWidth = 12;
  ctx.stroke();
  stroke(ctx, 300, 50, 300, 380, '#6b5a3c', 6);
  stroke(ctx, 150, 250, 450, 250, '#6b5a3c', 6);
  // sill
  rounded(ctx, 126, 380, 348, 20, 6, '#8a7450');
  // floorboards and a round woven rug
  const floor = ctx.createLinearGradient(0, 420, 0, 600);
  floor.addColorStop(0, '#3a2c2a');
  floor.addColorStop(1, '#241a1c');
  ctx.fillStyle = floor;
  ctx.fillRect(0, 470, 600, 130);
  for (let i = 0; i < 6; i += 1) stroke(ctx, 0, 486 + i * 20, 600, 486 + i * 20, 'rgba(0,0,0,0.28)', 2, 'butt');
  oval(ctx, 300, 536, 190, 44, '#5b3a4a');
  oval(ctx, 300, 536, 168, 34, '#7a4a5a');
  oval(ctx, 300, 536, 110, 20, '#5b3a4a');
}

// ---------------------------------------------------------------- the coral tidepool at dusk

function paintTidepool(ctx) {
  const dusk = ctx.createLinearGradient(0, 0, 0, 330);
  dusk.addColorStop(0, '#4a3f7a');
  dusk.addColorStop(0.45, '#c86a8a');
  dusk.addColorStop(0.8, '#ffb27a');
  dusk.addColorStop(1, '#ffd9a0');
  ctx.fillStyle = dusk;
  ctx.fillRect(0, 0, 600, 330);
  halo(ctx, 420, 300, 240, 'rgba(255,214,140,0.55)', 'rgba(255,214,140,0)');
  disc(ctx, 420, 300, 62, '#ffe2a0');
  // sea
  const sea = ctx.createLinearGradient(0, 318, 0, 600);
  sea.addColorStop(0, '#2a6f8f');
  sea.addColorStop(1, '#123a55');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 318, 600, 282);
  // sun glitter on the water
  for (let i = 0; i < 9; i += 1) {
    const w = 120 - i * 9;
    rounded(ctx, 420 - w / 2 + (i % 2 ? 8 : -6), 330 + i * 16, w, 5, 2.5, 'rgba(255,226,160,0.5)');
  }
  // gentle swell lines
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i += 1) {
    ctx.beginPath();
    for (let x = 0; x <= 600; x += 20) {
      const y = 356 + i * 30 + Math.sin((x + i * 70) / 46) * 3;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // foreground rock shelf: the pool sits in it
  ctx.beginPath();
  ctx.moveTo(0, 470);
  ctx.bezierCurveTo(90, 430, 170, 452, 230, 436);
  ctx.bezierCurveTo(330, 410, 430, 440, 520, 428);
  ctx.bezierCurveTo(560, 424, 590, 436, 600, 442);
  ctx.lineTo(600, 600);
  ctx.lineTo(0, 600);
  ctx.closePath();
  ctx.fillStyle = '#4a3b52';
  ctx.fill();
  // wet pool of water in the rock
  oval(ctx, 300, 520, 230, 52, '#1f5a78');
  oval(ctx, 300, 516, 214, 44, '#2b7a9c');
  oval(ctx, 300, 512, 180, 32, '#3a93b5');
  oval(ctx, 270, 506, 110, 14, 'rgba(255,255,255,0.14)');
  // sand fringe along the bottom
  ctx.beginPath();
  ctx.moveTo(0, 574);
  ctx.bezierCurveTo(140, 560, 260, 582, 400, 568);
  ctx.bezierCurveTo(480, 560, 550, 572, 600, 566);
  ctx.lineTo(600, 600);
  ctx.lineTo(0, 600);
  ctx.closePath();
  ctx.fillStyle = '#d9b98a';
  ctx.fill();
  for (let i = 0; i < 22; i += 1) {
    disc(ctx, 14 + ((i * 67 + 23) % 572), 580 + ((i * 29) % 16), 1.6, 'rgba(120,86,50,0.35)');
  }
  // a tuft of sea grass at the left edge
  wave(ctx, 26, 560, 470, 10, '#3f8f6b', 5, 0.4);
  wave(ctx, 42, 560, 490, 9, '#4fa37a', 5, 1.8);
  wave(ctx, 58, 560, 500, 8, '#3f8f6b', 4, 3.0);
  void fade;
}
