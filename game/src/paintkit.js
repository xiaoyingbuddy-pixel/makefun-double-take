// Small canvas drawing helpers: solid shapes, outlines, gradients, colour mixing and wavy strokes.

export function disc(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function outline(ctx, x, y, r, strokeColor, width) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = width;
  ctx.stroke();
}

export function oval(ctx, x, y, rx, ry, fill, turn = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, turn, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function rounded(ctx, x, y, w, h, r, fill, strokeColor = null, width = 0) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (strokeColor) {
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = width;
    ctx.stroke();
  }
}

export function polygon(ctx, points, fill, strokeColor = null, width = 0) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (strokeColor) {
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = width;
    ctx.stroke();
  }
}

export function stroke(ctx, x1, y1, x2, y2, color, width, cap = 'round') {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = cap;
  ctx.stroke();
}

/** A soft radial glow: `inner` at the centre fading to `outer` at radius r. */
export function halo(ctx, x, y, r, inner, outer) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, inner);
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

/** Mix a #rrggbb colour toward white (amount > 0) or black (amount < 0) by |amount| in 0..1. */
export function tint(hex, amount) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const goal = amount > 0 ? 255 : 0;
  const k = Math.abs(amount);
  const blend = (c) => Math.round(c + (goal - c) * k);
  return `rgb(${blend(r)},${blend(g)},${blend(b)})`;
}

/** The same colour as an rgba() string with the given alpha. */
export function fade(hex, alpha) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
}

/** A wavy vertical stroke used for steam, vines, sand streams and pond weed. */
export function wave(ctx, x, yTop, yBottom, sway, color, width, phase = 0) {
  ctx.beginPath();
  const steps = 14;
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const y = yTop + (yBottom - yTop) * t;
    const px = x + Math.sin(t * Math.PI * 3 + phase) * sway * (0.35 + 0.65 * t);
    if (i === 0) ctx.moveTo(px, y);
    else ctx.lineTo(px, y);
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}
