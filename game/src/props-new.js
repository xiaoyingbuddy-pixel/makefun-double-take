// Painters for the props of the last two picture sets: the midnight observatory and the coral
// tidepool. Same contract as props.js: draw at panel coordinates, honour the variant fields.
import { disc, outline, oval, rounded, polygon, stroke, halo, tint, fade } from './paintkit.js';

function starShape(ctx, x, y, outer, inner, fill, points = 5, rot = -Math.PI / 2) {
  const pts = [];
  for (let i = 0; i < points * 2; i += 1) {
    const r = i % 2 === 0 ? outer : inner;
    const a = rot + (i * Math.PI) / points;
    pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]);
  }
  polygon(ctx, pts, fill);
}

export const EXTRA_PAINTERS = {
  // ---- the midnight observatory
  ringedPlanet: (ctx, o) => {
    const { x, y, r } = o;
    halo(ctx, x, y, r * 2.6, 'rgba(255,196,120,0.28)', 'rgba(255,196,120,0)');
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.42 * o.flip);
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 1.75, r * 0.5, 0, 0, Math.PI * 2);
    ctx.strokeStyle = o.ring;
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.restore();
    disc(ctx, x, y, r, '#e8a25a');
    oval(ctx, x - 4, y - 10, r * 0.82, r * 0.24, 'rgba(255,236,200,0.4)');
    oval(ctx, x + 2, y + 6, r * 0.9, r * 0.2, 'rgba(160,84,40,0.32)');
    oval(ctx, x - 2, y + 18, r * 0.7, r * 0.16, 'rgba(160,84,40,0.28)');
  },
  starMobile: (ctx, o) => {
    const { x, y } = o;
    stroke(ctx, x, 0, x, y, '#c9b98a', 3);
    stroke(ctx, x - 46, y, x + 46, y, '#c9b98a', 3);
    const drops = [[-46, 0], [0, 0], [46, 0], [-24, 34], [24, 34]];
    drops.forEach(([dx, dy], i) => {
      if (dy > 0) stroke(ctx, x + dx, y, x + dx, y + dy - 9, '#c9b98a', 2);
      else stroke(ctx, x + dx, y, x + dx, y + 8, '#c9b98a', 2);
      starShape(ctx, x + dx, y + dy + 10, 11, 4.6, o.colors[i], 4, 0);
    });
  },
  comet: (ctx, o) => {
    const { x, y, dir } = o;
    halo(ctx, x, y, 26, 'rgba(220,240,255,0.5)', 'rgba(220,240,255,0)');
    stroke(ctx, x, y, x + 46 * dir, y - 12, 'rgba(214,236,255,0.55)', 6);
    stroke(ctx, x, y, x + 34 * dir, y + 8, 'rgba(214,236,255,0.4)', 4);
    stroke(ctx, x, y, x + 30 * dir, y - 22, 'rgba(214,236,255,0.35)', 3);
    disc(ctx, x, y, 6.5, '#f2f9ff');
  },
  owl: (ctx, o) => {
    const { x, y } = o;
    oval(ctx, x, y + 8, 27, 31, o.color);
    disc(ctx, x, y - 24, 22, o.color);
    polygon(ctx, [[x - 21, y - 36], [x - 24, y - 56], [x - 6, y - 42]], o.color);
    polygon(ctx, [[x + 21, y - 36], [x + 24, y - 56], [x + 6, y - 42]], o.color);
    disc(ctx, x - 9, y - 26, 10, '#f7efd9');
    disc(ctx, x + 9, y - 26, 10, '#f7efd9');
    disc(ctx, x - 9, y - 26, 5.4, o.eyes);
    disc(ctx, x + 9, y - 26, 5.4, o.eyes);
    polygon(ctx, [[x - 4, y - 18], [x + 4, y - 18], [x, y - 10]], '#f2a53a');
    for (const [dx, dy] of [[-8, 8], [0, 12], [8, 8], [-4, 20], [4, 20]]) oval(ctx, x + dx, y + dy, 4, 3, tint(o.color, -0.25));
    stroke(ctx, x - 10, y + 38, x - 10, y + 46, '#f2a53a', 4);
    stroke(ctx, x + 10, y + 38, x + 10, y + 46, '#f2a53a', 4);
  },
  telescope: (ctx, o) => {
    const { x, y } = o;
    const apexY = y + 104;
    stroke(ctx, x, apexY, x - 46, y + 228, '#6b4a2c', 7);
    stroke(ctx, x, apexY, x + 4, y + 234, '#6b4a2c', 7);
    stroke(ctx, x, apexY, x + 48, y + 224, '#6b4a2c', 7);
    stroke(ctx, x - 30, apexY + 60, x + 30, apexY + 60, '#8a6a3a', 4);
    disc(ctx, x, apexY, 10, '#3a2f22');
    ctx.save();
    ctx.translate(x, apexY);
    ctx.rotate(-2.35);
    rounded(ctx, -52, -17, 28, 34, 6, tint(o.tube, -0.22));
    rounded(ctx, -34, -13, 140, 26, 9, o.tube);
    rounded(ctx, 96, -8, 26, 16, 4, '#3a2f22');
    oval(ctx, -47, 0, 5, 13, o.lens);
    rounded(ctx, 10, -13, 8, 26, 3, 'rgba(0,0,0,0.2)');
    ctx.restore();
  },
  globe: (ctx, o) => {
    const { x, y } = o;
    oval(ctx, x, y + 88, 34, 9, '#6b4a2c');
    stroke(ctx, x, y + 42, x, y + 86, '#8a6a3a', 7);
    outline(ctx, x, y, 52, '#c9924c', 5);
    disc(ctx, x, y, 44, o.sea);
    const s = o.tilt;
    oval(ctx, x - 16 * s, y - 16, 16, 11, o.land, -0.4 * s);
    oval(ctx, x + 12 * s, y + 4, 12, 17, o.land, 0.3 * s);
    oval(ctx, x - 18 * s, y + 20, 10, 7, o.land, 0.2);
    oval(ctx, x - 12 * s, y - 22, 12, 6, 'rgba(255,255,255,0.22)', -0.4 * s);
  },
  starJar: (ctx, o) => {
    const { x, y } = o;
    halo(ctx, x, y - 6, 66, fade(o.glow, 0.38), fade(o.glow, 0));
    // a glass bell jar on a wooden base, with fireflies drifting inside it
    rounded(ctx, x - 30, y - 26, 60, 62, 13, 'rgba(206,232,255,0.18)');
    ctx.beginPath();
    ctx.arc(x, y - 26, 30, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = 'rgba(206,232,255,0.18)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(226,240,255,0.75)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y - 26, 30, Math.PI, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 30, y - 26);
    ctx.lineTo(x - 30, y + 36);
    ctx.moveTo(x + 30, y - 26);
    ctx.lineTo(x + 30, y + 36);
    ctx.stroke();
    stroke(ctx, x - 16, y - 12, x - 16, y + 22, 'rgba(255,255,255,0.35)', 3);
    rounded(ctx, x - 34, y + 32, 68, 10, 4, o.lid);
    disc(ctx, x, y - 40, 6, o.lid);
    for (const [dx, dy, s] of [[-13, -10, 3.4], [11, -16, 2.8], [3, 6, 3.2], [-7, 20, 2.6], [15, 16, 3]]) {
      disc(ctx, x + dx, y + dy, s, o.glow);
      halo(ctx, x + dx, y + dy, s * 4.5, fade(o.glow, 0.6), fade(o.glow, 0));
    }
  },
  hourglass: (ctx, o) => {
    const { x, y } = o;
    rounded(ctx, x - 26, y - 48, 52, 10, 4, '#8a6a3a');
    rounded(ctx, x - 26, y + 38, 52, 10, 4, '#8a6a3a');
    stroke(ctx, x - 22, y - 42, x - 22, y + 42, '#a5824c', 5);
    stroke(ctx, x + 22, y - 42, x + 22, y + 42, '#a5824c', 5);
    polygon(ctx, [[x - 17, y - 36], [x + 17, y - 36], [x + 2, y], [x + 17, y + 36], [x - 17, y + 36], [x - 2, y]], 'rgba(220,235,255,0.34)');
    polygon(ctx, [[x - 12, y - 30], [x + 12, y - 30], [x, y - 12]], o.sand);
    polygon(ctx, [[x - 14, y + 34], [x + 14, y + 34], [x, y + 18]], o.sand);
    stroke(ctx, x, y - 12, x, y + 18, o.sand, 2);
  },
  slippers: (ctx, o) => {
    const { x, y } = o;
    oval(ctx, x - 15, y, 17, 10, o.color, -0.12);
    oval(ctx, x + 16, y + 5, 17, 10, o.color, 0.1);
    ctx.strokeStyle = tint(o.color, 0.3);
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x - 17, y - 4, 10, Math.PI * 1.05, Math.PI * 1.85);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x + 14, y + 1, 10, Math.PI * 1.05, Math.PI * 1.85);
    ctx.stroke();
  },

  // ---- the coral tidepool
  seagull: (ctx, o) => {
    const { x, y } = o;
    const s = o.dir;
    polygon(ctx, [[x - 18 * s, y + 2], [x - 40 * s, y - 6], [x - 36 * s, y + 8]], '#d9d2c0');
    oval(ctx, x, y, 21, 10, '#f7f2e6');
    oval(ctx, x - 4 * s, y - 4, 22, 8, '#d9d2c0', -0.35 * s);
    disc(ctx, x + 15 * s, y - 8, 7.5, '#f7f2e6');
    polygon(ctx, [[x + 20 * s, y - 10], [x + 34 * s, y - 6], [x + 20 * s, y - 4]], '#f2a53a');
    disc(ctx, x + 17 * s, y - 10, 1.8, '#10141d');
  },
  sailboat: (ctx, o) => {
    const { x, y } = o;
    stroke(ctx, x, y + 8, x, y - 46, '#5a4632', 4);
    polygon(ctx, [[x + 4, y - 44], [x + 4, y + 2], [x + 34, y + 2]], o.sail);
    polygon(ctx, [[x - 4, y - 34], [x - 4, y + 2], [x - 26, y + 2]], tint(o.sail, 0.3));
    polygon(ctx, [[x - 36, y + 6], [x + 36, y + 6], [x + 24, y + 24], [x - 24, y + 24]], '#8a4a3a');
    rounded(ctx, x - 28, y + 24, 56, 4, 2, 'rgba(255,255,255,0.25)');
  },
  lighthouse: (ctx, o) => {
    const { x, y } = o;
    if (o.lit) halo(ctx, x, y - 38, 46, 'rgba(255,226,122,0.55)', 'rgba(255,226,122,0)');
    oval(ctx, x, y + 50, 28, 8, '#4a3b52');
    polygon(ctx, [[x - 16, y + 48], [x + 16, y + 48], [x + 10, y - 30], [x - 10, y - 30]], '#f2e6d0');
    rounded(ctx, x - 14, y - 10, 28, 12, 0, '#d1483f');
    rounded(ctx, x - 15, y + 18, 30, 12, 0, '#d1483f');
    rounded(ctx, x - 12, y - 46, 24, 18, 4, '#3a3f55');
    disc(ctx, x, y - 37, 6, o.lit ? '#ffe27a' : '#59607a');
    polygon(ctx, [[x - 16, y - 46], [x + 16, y - 46], [x, y - 62]], '#b0503a');
  },
  poolFish: (ctx, o) => {
    const { x, y, dir } = o;
    polygon(ctx, [[x - 14 * dir, y], [x - 30 * dir, y - 10], [x - 30 * dir, y + 10]], tint(o.color, -0.15));
    oval(ctx, x, y, 19, 11, o.color);
    oval(ctx, x - 2 * dir, y + 3, 11, 5, tint(o.color, 0.25), 0.2 * dir);
    disc(ctx, x + 8 * dir, y - 2, 2.6, '#10141d');
    outline(ctx, x - 2 * dir, y, 8, fade('#ffffff', 0.35), 2);
  },
  crab: (ctx, o) => {
    const { x, y } = o;
    for (const s of [-1, 1]) {
      for (let i = 0; i < 3; i += 1) {
        stroke(ctx, x + s * 20, y + 4 + i * 5, x + s * 38, y + 12 + i * 9, tint(o.color, -0.2), 4);
      }
      disc(ctx, x + s * 36, y - 12, 10, o.color);
      polygon(ctx, [[x + s * 42, y - 22], [x + s * 50, y - 10], [x + s * 40, y - 6]], tint(o.color, -0.18));
      stroke(ctx, x + s * 10, y - 14, x + s * 12, y - 26, tint(o.color, -0.1), 3);
      disc(ctx, x + s * 12, y - 28, 4.5, '#10141d');
    }
    oval(ctx, x, y, 28, 19, o.color);
    oval(ctx, x - 6, y - 6, 12, 5, 'rgba(255,255,255,0.22)');
  },
  starfish: (ctx, o) => {
    const { x, y } = o;
    starShape(ctx, x, y, 30, 13, o.color);
    for (let i = 0; i < 5; i += 1) {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
      disc(ctx, x + Math.cos(a) * 15, y + Math.sin(a) * 15, 2.2, tint(o.color, 0.4));
    }
    disc(ctx, x, y, 3.4, tint(o.color, 0.4));
  },
  seashell: (ctx, o) => {
    const { x, y } = o;
    ctx.beginPath();
    ctx.moveTo(x, y + 14);
    ctx.arc(x, y + 14, 30, Math.PI * 1.12, Math.PI * 1.88);
    ctx.closePath();
    ctx.fillStyle = o.color;
    ctx.fill();
    for (const a of [1.3, 1.45, 1.57, 1.69, 1.84]) {
      stroke(ctx, x, y + 14, x + Math.cos(Math.PI * a) * 27, y + 14 + Math.sin(Math.PI * a) * 27, tint(o.color, -0.22), 2);
    }
    oval(ctx, x, y + 14, 8, 5, tint(o.color, -0.15));
  },
  driftBottle: (ctx, o) => {
    const { x, y } = o;
    rounded(ctx, x - 24, y - 10, 44, 20, 9, o.color);
    rounded(ctx, x + 18, y - 6, 14, 12, 3, o.color);
    rounded(ctx, x + 30, y - 5, 8, 10, 2, '#c9924c');
    rounded(ctx, x - 13, y - 4, 28, 9, 2, '#f7efd9');
    stroke(ctx, x - 16, y - 5, x + 6, y - 5, 'rgba(255,255,255,0.5)', 2);
  },
  beachBucket: (ctx, o) => {
    const { x, y } = o;
    stroke(ctx, x + 30, y + 6, x + 46, y - 38, '#c9924c', 4);
    rounded(ctx, x + 40, y - 46, 16, 12, 3, '#e8c15a');
    ctx.beginPath();
    ctx.arc(x, y - 34, 24, Math.PI, 0);
    ctx.strokeStyle = '#d9d2c0';
    ctx.lineWidth = 4;
    ctx.stroke();
    polygon(ctx, [[x - 24, y - 30], [x + 24, y - 30], [x + 18, y + 10], [x - 18, y + 10]], o.color);
    rounded(ctx, x - 28, y - 36, 56, 10, 4, tint(o.color, 0.22));
    rounded(ctx, x - 16, y - 18, 32, 5, 2, 'rgba(255,255,255,0.25)');
  },
};
