// Painters for the props shared by the first three picture sets: one function per kind.
// Every prop takes panel coordinates (0..600) and its variant fields, so the right-hand picture is
// simply the same painter called with the difference's override applied.
import { disc, outline, oval, rounded, polygon, stroke, halo, tint, fade, wave } from './paintkit.js';
import { EXTRA_PAINTERS } from './props-new.js';

export const PROP_PAINTERS = {
  // ---- the study desk
  lamp: (ctx, o) => {
    const { x, y } = o;
    halo(ctx, x, y + 40, 150, 'rgba(255,214,120,0.45)', 'rgba(255,214,120,0)');
    oval(ctx, x, y + 78, 46, 12, '#3a2a1c');
    rounded(ctx, x - 5, y + 8, 10, 72, 4, '#6b4a2c');
    polygon(ctx, [[x - 48, y + 16], [x - 26, y - 30], [x + 26, y - 30], [x + 48, y + 16]], o.shade);
    rounded(ctx, x - 30, y - 38, 60, 12, 6, o.shade);
    oval(ctx, x, y + 16, 47, 9, '#f7e2a4');
    disc(ctx, x, y + 10, 8, '#fff3c4');
  },
  candle: (ctx, o) => {
    const { x, y } = o;
    if (o.lit) halo(ctx, x, y - 12, 80, 'rgba(255,196,80,0.55)', 'rgba(255,196,80,0)');
    oval(ctx, x, y + 86, 30, 9, '#8a6a3a');
    rounded(ctx, x - 16, y + 54, 32, 32, 6, '#e8d9b8');
    rounded(ctx, x - 10, y + 10, 20, 46, 4, '#f7efd9');
    stroke(ctx, x, y + 10, x, y + 2, '#3b2f22', 2);
    if (o.lit) {
      oval(ctx, x, y - 8, 7, 13, '#ffb43a');
      oval(ctx, x, y - 4, 3.5, 7, '#fff3c4');
    }
  },
  mug: (ctx, o) => {
    const { x, y } = o;
    outline(ctx, x + 34, y + 2, 20, o.color, 11);
    rounded(ctx, x - 34, y - 30, 68, 62, 10, o.color);
    oval(ctx, x, y - 29, 32, 9, '#5a3a22');
    oval(ctx, x, y - 30, 25, 6, '#6f4a2c');
    rounded(ctx, x - 34, y + 12, 68, 8, 3, fade('#000000', 0.08));
  },
  spectacles: (ctx, o) => {
    const { x, y } = o;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(o.tilt || 0);
    outline(ctx, -28, 0, 26, '#3a2c1e', 6);
    outline(ctx, 28, 0, 26, '#3a2c1e', 6);
    stroke(ctx, -10, -10, 10, -10, '#3a2c1e', 5);
    stroke(ctx, -54, -6, -40, -10, '#3a2c1e', 5);
    stroke(ctx, 54, -6, 40, -10, '#3a2c1e', 5);
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-28, 0, 19, -2.4, -1.5);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(28, 0, 19, -2.4, -1.5);
    ctx.stroke();
    ctx.restore();
  },
  succulent: (ctx, o) => {
    const { x, y } = o;
    const blade = (ang, len, col) => {
      ctx.save();
      ctx.translate(x, y - 2);
      ctx.rotate(ang);
      oval(ctx, 0, -len / 2, 11, len / 2, col);
      ctx.restore();
    };
    blade(-1.05, 62, o.leaf);
    blade(-0.5, 78, tint(o.leaf, 0.18));
    blade(0, 88, o.leaf);
    blade(0.5, 78, tint(o.leaf, 0.18));
    blade(1.05, 62, o.leaf);
    polygon(ctx, [[x - 34, y], [x + 34, y], [x + 26, y + 54], [x - 26, y + 54]], o.pot);
    rounded(ctx, x - 38, y - 8, 76, 16, 6, o.pot);
  },
  compass: (ctx, o) => {
    const { x, y } = o;
    disc(ctx, x, y, 46, '#3a2f22');
    disc(ctx, x, y, 41, '#e8c15a');
    disc(ctx, x, y, 34, '#f7ecd0');
    for (let i = 0; i < 4; i += 1) {
      const a = (i * Math.PI) / 2;
      stroke(ctx, x + Math.cos(a) * 30, y + Math.sin(a) * 30, x + Math.cos(a) * 40, y + Math.sin(a) * 40, '#8a6a2c', 3);
    }
    const a = o.dir > 0 ? -Math.PI / 4 : (Math.PI * 3) / 4;
    const nx = Math.cos(a);
    const ny = Math.sin(a);
    polygon(ctx, [[x + nx * 30, y + ny * 30], [x - ny * 7, y + nx * 7], [x + ny * 7, y - nx * 7]], o.needle);
    polygon(ctx, [[x - nx * 30, y - ny * 30], [x - ny * 7, y + nx * 7], [x + ny * 7, y - nx * 7]], '#e9e2d0');
    disc(ctx, x, y, 5, '#8a6a2c');
  },
  books: (ctx, o) => {
    const { x, y } = o;
    const spine = (bx, by, w, col) => {
      rounded(ctx, bx, by, w, 26, 5, col);
      rounded(ctx, bx + 8, by + 4, w - 16, 6, 3, 'rgba(255,255,255,0.14)');
      rounded(ctx, bx + w - 28, by + 9, 18, 8, 3, 'rgba(255,255,255,0.6)');
    };
    spine(x - 86, y + 12, 172, o.bot);
    spine(x - 76, y - 14, 152, o.mid);
    spine(x - 82, y - 40, 164, o.top);
  },
  key: (ctx, o) => {
    const { x, y } = o;
    outline(ctx, x - 34, y, 16, o.color, 7);
    rounded(ctx, x - 18, y - 4, 64, 8, 4, o.color);
    rounded(ctx, x + 26, y + 2, 8, 15, 2, o.color);
    rounded(ctx, x + 40, y + 2, 8, 11, 2, o.color);
    rounded(ctx, x - 14, y - 8, 10, 16, 3, o.color);
  },

  // ---- the night bazaar
  moon: (ctx, o) => {
    const { x, y, r } = o;
    halo(ctx, x, y, r * 3.2, 'rgba(247,229,160,0.22)', 'rgba(247,229,160,0)');
    disc(ctx, x, y, r, '#f7e7a8');
    disc(ctx, x + 15 * o.flip, y - 8, r * 0.86, o.bite);
  },
  fairyLights: (ctx, o) => {
    const n = o.colors.length;
    const bulbs = [];
    for (let i = 0; i < n; i += 1) {
      const t = (i + 0.5) / n;
      bulbs.push([10 + 580 * t, 96 + 58 * Math.sin(Math.PI * t)]);
    }
    ctx.beginPath();
    ctx.moveTo(0, 88);
    for (const [px, py] of bulbs) ctx.lineTo(px, py);
    ctx.lineTo(600, 88);
    ctx.strokeStyle = '#3a3a4a';
    ctx.lineWidth = 3;
    ctx.stroke();
    bulbs.forEach(([px, py], i) => {
      const c = o.colors[i];
      halo(ctx, px, py + 12, 30, fade(c, 0.5), fade(c, 0));
      rounded(ctx, px - 4, py - 2, 8, 6, 2, '#3a3a4a');
      oval(ctx, px, py + 12, 8, 11, c);
    });
  },
  lantern: (ctx, o) => {
    const { x, y } = o;
    stroke(ctx, x, y - 80, x, y - 28, '#2a2f3a', 3);
    halo(ctx, x, y, 64, fade(o.color, 0.4), fade(o.color, 0));
    oval(ctx, x, y, 26, 30, o.color);
    rounded(ctx, x - 14, y - 36, 28, 9, 3, '#2a2f3a');
    rounded(ctx, x - 14, y + 26, 28, 9, 3, '#2a2f3a');
    stroke(ctx, x, y + 35, x, y + 54, '#e8c15a', 3);
    ctx.strokeStyle = 'rgba(0,0,0,0.18)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, y, 10, 30, 0, 0, Math.PI * 2);
    ctx.stroke();
  },
  fruitCrate: (ctx, o) => {
    const { x, y } = o;
    rounded(ctx, x - 54, y - 44, 108, 56, 8, '#8a5a2e');
    rounded(ctx, x - 54, y - 44, 108, 12, 6, '#a5713c');
    o.fruits.forEach((c, i) => {
      disc(ctx, x - 40 + 20 * i, y - 50, 10, c);
      disc(ctx, x - 43 + 20 * i, y - 53, 3, 'rgba(255,255,255,0.35)');
    });
  },
  steamer: (ctx, o) => {
    const { x, y } = o;
    rounded(ctx, x - 46, y - 2, 92, 26, 12, '#c9924c');
    oval(ctx, x, y - 2, 46, 12, '#e0b06a');
    rounded(ctx, x - 46, y - 28, 92, 26, 12, '#c9924c');
    oval(ctx, x, y - 28, 46, 12, '#e8c07a');
    oval(ctx, x, y - 33, 30, 8, '#d9a95e');
    disc(ctx, x, y - 40, 6, '#b9823c');
    if (o.steam) {
      wave(ctx, x - 16, y - 46, y - 100, 8, 'rgba(255,255,255,0.75)', 4, 0.5);
      wave(ctx, x + 4, y - 48, y - 108, 9, 'rgba(255,255,255,0.65)', 4, 2.1);
      wave(ctx, x + 22, y - 46, y - 96, 8, 'rgba(255,255,255,0.55)', 4, 3.6);
    }
  },
  teapot: (ctx, o) => {
    const { x, y } = o;
    outline(ctx, x - 38, y + 6, 16, o.color, 8);
    oval(ctx, x, y + 10, 34, 24, o.color);
    disc(ctx, x, y - 12, 10, tint(o.color, 0.12));
    disc(ctx, x, y - 21, 4.5, '#e8c15a');
    polygon(ctx, [[x + 24, y], [x + 52, y - 18], [x + 57, y - 12], [x + 34, y + 12]], o.color);
    oval(ctx, x - 10, y + 2, 9, 12, 'rgba(255,255,255,0.18)', -0.4);
  },
  alleyCat: (ctx, o) => {
    const { x, y } = o;
    const c = '#14161d';
    ctx.beginPath();
    if (o.tail > 0) {
      ctx.moveTo(x + 24, y + 34);
      ctx.quadraticCurveTo(x + 62, y + 30, x + 54, y - 18);
    } else {
      ctx.moveTo(x + 24, y + 34);
      ctx.quadraticCurveTo(x + 56, y + 44, x + 48, y + 20);
    }
    ctx.strokeStyle = c;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.stroke();
    oval(ctx, x, y + 12, 30, 36, c);
    disc(ctx, x, y - 30, 20, c);
    polygon(ctx, [[x - 20, y - 36], [x - 26, y - 60], [x - 5, y - 45]], c);
    polygon(ctx, [[x + 20, y - 36], [x + 26, y - 60], [x + 5, y - 45]], c);
    oval(ctx, x - 8, y - 32, 3.6, 4.6, '#ffd166');
    oval(ctx, x + 8, y - 32, 3.6, 4.6, '#ffd166');
  },
  menuBoard: (ctx, o) => {
    const { x, y } = o;
    stroke(ctx, x - 24, y - 27, x - 24, y - 54, '#5a4632', 3);
    stroke(ctx, x + 24, y - 27, x + 24, y - 54, '#5a4632', 3);
    rounded(ctx, x - 42, y - 28, 84, 58, 8, '#8a5a2e');
    rounded(ctx, x - 36, y - 22, 72, 46, 5, '#a5713c');
    ctx.beginPath();
    ctx.arc(x, y - 2, 18, 0, Math.PI);
    ctx.closePath();
    ctx.fillStyle = '#f7efd9';
    ctx.fill();
    rounded(ctx, x - 22, y - 5, 44, 5, 2, '#f7efd9');
    wave(ctx, x - 6, y - 24, y - 12, 3, 'rgba(247,239,217,0.85)', 2.5, 1);
    wave(ctx, x + 6, y - 24, y - 12, 3, 'rgba(247,239,217,0.85)', 2.5, 2.5);
  },

  // ---- the glasshouse at dawn
  hangingBasket: (ctx, o) => {
    const { x, y } = o;
    stroke(ctx, x, 74, x, y - 24, '#5a4632', 3);
    disc(ctx, x, y - 26, 5, '#5a4632');
    ctx.beginPath();
    ctx.arc(x, y, 30, 0, Math.PI);
    ctx.closePath();
    ctx.fillStyle = '#b4553a';
    ctx.fill();
    rounded(ctx, x - 34, y - 8, 68, 12, 5, '#c9673f');
    if (o.vines) {
      wave(ctx, x - 16, y + 2, y + 96, 9, '#3f8f5b', 4, 0.3);
      wave(ctx, x, y + 2, y + 118, 10, '#4f9a63', 4, 1.7);
      wave(ctx, x + 16, y + 2, y + 88, 8, '#3f8f5b', 4, 2.9);
      for (const [lx, ly] of [[x - 22, y + 34], [x - 6, y + 62], [x + 12, y + 40], [x + 2, y + 92], [x + 22, y + 62]]) {
        oval(ctx, lx, ly, 7, 4, '#5fb072', 0.6);
      }
    }
  },
  monstera: (ctx, o) => {
    const { x, y } = o;
    polygon(ctx, [[x - 48, y + 22], [x + 48, y + 22], [x + 36, y + 92], [x - 36, y + 92]], '#c9673f');
    rounded(ctx, x - 54, y + 14, 108, 16, 6, '#d97a4a');
    const frond = (dx, dy, rx, ry, rot) => {
      ctx.save();
      ctx.translate(x + dx, y + dy);
      ctx.rotate(rot);
      oval(ctx, 0, 0, rx, ry, o.leaf);
      stroke(ctx, 0, ry * 0.7, 0, -ry * 0.7, tint(o.leaf, -0.25), 3);
      ctx.restore();
    };
    frond(-46, -28, 36, 24, -0.65);
    frond(46, -28, 36, 24, 0.65);
    frond(-24, -62, 32, 22, -0.28);
    frond(24, -62, 32, 22, 0.28);
    frond(0, -86, 28, 36, 0);
  },
  cactus: (ctx, o) => {
    const { x, y } = o;
    polygon(ctx, [[x - 32, y + 36], [x + 32, y + 36], [x + 24, y + 78], [x - 24, y + 78]], '#c9673f');
    rounded(ctx, x - 36, y + 28, 72, 14, 5, '#d97a4a');
    rounded(ctx, x - 40, y - 26, 16, 36, 8, '#4f9a63');
    rounded(ctx, x - 46, y - 40, 14, 24, 7, '#4f9a63');
    rounded(ctx, x - 15, y - 62, 30, 92, 15, '#57a86c');
    rounded(ctx, x + 24, y - 14, 16, 30, 8, '#4f9a63');
    rounded(ctx, x + 32, y - 26, 14, 20, 7, '#4f9a63');
    for (const [sx, sy] of [[-4, -40], [4, -16], [0, 8], [-6, 16]]) disc(ctx, x + sx, y + sy, 1.8, '#d9eccb');
    if (o.flower) {
      disc(ctx, x, y - 68, 8, '#f27ba0');
      disc(ctx, x - 8, y - 66, 6.5, '#f27ba0');
      disc(ctx, x + 8, y - 66, 6.5, '#f27ba0');
      disc(ctx, x, y - 68, 3.2, '#ffe08a');
    }
  },
  wateringCan: (ctx, o) => {
    const { x, y } = o;
    outline(ctx, x + 12, y - 32, 20, o.color, 7);
    polygon(ctx, [[x - 30, y - 24], [x + 34, y - 24], [x + 40, y + 40], [x - 36, y + 40]], o.color);
    oval(ctx, x + 2, y - 24, 32, 9, tint(o.color, 0.22));
    polygon(ctx, [[x - 32, y + 12], [x - 86, y - 20], [x - 80, y - 32], [x - 28, y - 6]], o.color);
    oval(ctx, x - 86, y - 28, 11, 17, tint(o.color, 0.22), -0.45);
    rounded(ctx, x - 36, y + 30, 78, 8, 3, 'rgba(0,0,0,0.12)');
  },
  butterfly: (ctx, o) => {
    const { x, y } = o;
    oval(ctx, x - 13, y - 6, 15, 19, o.color, -0.5);
    oval(ctx, x + 13, y - 6, 15, 19, o.color, 0.5);
    oval(ctx, x - 10, y + 10, 11, 12, tint(o.color, -0.18), 0.4);
    oval(ctx, x + 10, y + 10, 11, 12, tint(o.color, -0.18), -0.4);
    disc(ctx, x - 12, y - 8, 4.5, '#ffe08a');
    disc(ctx, x + 12, y - 8, 4.5, '#ffe08a');
    rounded(ctx, x - 2.5, y - 16, 5, 30, 2, '#3a2c1e');
    stroke(ctx, x, y - 16, x - 7, y - 26, '#3a2c1e', 2);
    stroke(ctx, x, y - 16, x + 7, y - 26, '#3a2c1e', 2);
  },
  wren: (ctx, o) => {
    const { x, y } = o;
    const s = o.flip;
    polygon(ctx, [[x - 14 * s, y], [x - 42 * s, y - 12], [x - 38 * s, y + 4]], '#31507e');
    oval(ctx, x, y, 22, 14, '#4a6fa5');
    oval(ctx, x - 2 * s, y + 2, 14, 7, '#6d8fc0', -0.3 * s);
    disc(ctx, x + 18 * s, y - 8, 10, '#4a6fa5');
    polygon(ctx, [[x + 25 * s, y - 9], [x + 41 * s, y - 4], [x + 25 * s, y - 1]], '#f2a53a');
    disc(ctx, x + 21 * s, y - 10, 2.3, '#10141d');
    stroke(ctx, x - 4, y + 13, x - 4, y + 24, '#e8c15a', 2.5);
    stroke(ctx, x + 6, y + 13, x + 6, y + 24, '#e8c15a', 2.5);
  },
  treeFrog: (ctx, o) => {
    const { x, y } = o;
    const c = o.color;
    oval(ctx, x - 18, y + 10, 11, 7, c, -0.3);
    oval(ctx, x + 18, y + 10, 11, 7, c, 0.3);
    oval(ctx, x, y, 27, 19, c);
    disc(ctx, x - 14, y - 17, 8, c);
    disc(ctx, x + 14, y - 17, 8, c);
    disc(ctx, x - 14, y - 17, 4, '#10141d');
    disc(ctx, x + 14, y - 17, 4, '#10141d');
    stroke(ctx, x - 8, y + 2, x + 8, y + 2, tint(c, -0.35), 3);
    oval(ctx, x - 10, y - 4, 4, 2.4, 'rgba(255,255,255,0.25)');
  },
  tulips: (ctx, o) => {
    const { x, y } = o;
    polygon(ctx, [[x - 26, y + 22], [x + 26, y + 22], [x + 18, y + 60], [x - 18, y + 60]], '#c9673f');
    rounded(ctx, x - 30, y + 14, 60, 14, 6, '#d97a4a');
    for (const [dx, h] of [[-15, 34], [0, 52], [15, 34]]) {
      stroke(ctx, x + dx, y + 16, x + dx, y + 16 - h, '#3f8f5b', 3);
      oval(ctx, x + dx, y + 8 - h, 8, 12, o.color);
    }
    oval(ctx, x - 6, y + 12, 16, 5, '#3f8f5b', -0.5);
    oval(ctx, x + 8, y + 12, 16, 5, '#3f8f5b', 0.5);
  },
  ...EXTRA_PAINTERS,
};

/** Paint one prop, skipping anything a difference has hidden from the right-hand picture. */
export function paintProp(ctx, o) {
  if (o.hidden) return;
  const fn = PROP_PAINTERS[o.kind];
  if (fn) fn(ctx, o);
}
