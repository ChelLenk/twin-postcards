// paint.js — small canvas painters every postcard scene is built from:
// shapes, gradients, stars, birds, cats, lanterns and other reusable motifs.

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

export function circle(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function ellipse(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function poly(c, pts, fill) {
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function line(c, x1, y1, x2, y2, stroke, w = 2) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = "round"; c.stroke();
}

export function sky(c, w, h, stops) {
  const g = c.createLinearGradient(0, 0, 0, h);
  for (const [at, col] of stops) g.addColorStop(at, col);
  c.fillStyle = g; c.fillRect(0, 0, w, h);
}

export function glow(c, x, y, r, colour, alpha = 0.35) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, colour); g.addColorStop(1, "rgba(0,0,0,0)");
  c.save(); c.globalAlpha = alpha; c.fillStyle = g;
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); c.restore();
}

// Deterministic pseudo-random from a seed, so both panels share every star,
// snowflake and raindrop exactly — only the listed differences may differ.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

export function starfield(c, seed, count, w, h, colour = "#ffffff", maxR = 1.8) {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * w, y = rnd() * h, r = 0.6 + rnd() * maxR;
    c.save(); c.globalAlpha = 0.35 + rnd() * 0.65;
    circle(c, x, y, r, colour); c.restore();
  }
}

export function sparkle(c, x, y, r, colour) {
  poly(c, [[x, y - r], [x + r * 0.28, y - r * 0.28], [x + r, y], [x + r * 0.28, y + r * 0.28],
           [x, y + r], [x - r * 0.28, y + r * 0.28], [x - r, y], [x - r * 0.28, y - r * 0.28]], colour);
}

export function cloud(c, x, y, s, colour, alpha = 0.9) {
  c.save(); c.globalAlpha = alpha;
  ellipse(c, x, y, 34 * s, 15 * s, colour);
  ellipse(c, x - 24 * s, y + 5 * s, 24 * s, 12 * s, colour);
  ellipse(c, x + 26 * s, y + 5 * s, 26 * s, 13 * s, colour);
  ellipse(c, x + 2 * s, y - 10 * s, 24 * s, 14 * s, colour);
  c.restore();
}

export function bird(c, x, y, s, colour) {
  c.beginPath();
  c.moveTo(x - 13 * s, y);
  c.quadraticCurveTo(x - 6 * s, y - 8 * s, x, y);
  c.quadraticCurveTo(x + 6 * s, y - 8 * s, x + 13 * s, y);
  c.strokeStyle = colour; c.lineWidth = 2.4 * s; c.lineCap = "round"; c.stroke();
}

export function pine(c, x, y, s, green = "#1d5c46", snow = null) {
  c.fillStyle = "#5b3a24"; c.fillRect(x - 4 * s, y - 16 * s, 8 * s, 18 * s);
  for (let i = 0; i < 3; i++) {
    const wdt = (46 - i * 11) * s, top = y - (96 - i * 26) * s, bot = y - (34 - i * 22) * s;
    poly(c, [[x - wdt / 2, bot], [x + wdt / 2, bot], [x, top]], green);
    if (snow) poly(c, [[x - wdt * 0.3, bot - 14 * s], [x + wdt * 0.3, bot - 14 * s], [x, top + 8 * s]], snow);
  }
}

export function lantern(c, x, y, r, colour, rib = "rgba(0,0,0,0.22)") {
  glow(c, x, y, r * 2.6, colour, 0.4);
  ellipse(c, x, y, r, r * 0.86, colour);
  c.save(); c.strokeStyle = rib; c.lineWidth = 1.4;
  for (const k of [-0.62, -0.3, 0, 0.3, 0.62]) {
    c.beginPath(); c.ellipse(x, y, Math.abs(k) * r + 1, r * 0.86, 0, 0, Math.PI * 2); c.stroke();
  }
  c.restore();
  c.fillStyle = "#7a4a21";
  c.fillRect(x - r * 0.42, y - r * 0.98, r * 0.84, 5);
  c.fillRect(x - r * 0.42, y + r * 0.86, r * 0.84, 5);
  line(c, x, y + r * 0.9, x, y + r * 1.45, "#e8b64c", 2.4);
  circle(c, x, y + r * 1.5, 3.4, "#e8b64c");
}

export function cat(c, x, y, s, fur = "#3a3348", opts = {}) {
  // Sitting cat, side-on: haunch, chest, head, ears, tail curl.
  ellipse(c, x, y, 20 * s, 16 * s, fur);
  ellipse(c, x + 13 * s, y - 14 * s, 13 * s, 15 * s, fur);
  circle(c, x + 17 * s, y - 32 * s, 12 * s, fur);
  poly(c, [[x + 8 * s, y - 40 * s], [x + 11 * s, y - 52 * s], [x + 17 * s, y - 42 * s]], fur);
  poly(c, [[x + 20 * s, y - 42 * s], [x + 27 * s, y - 52 * s], [x + 28 * s, y - 39 * s]], fur);
  c.beginPath();
  c.moveTo(x - 16 * s, y + 8 * s);
  c.quadraticCurveTo(x - 34 * s, y + 4 * s, x - 30 * s, y - 16 * s);
  c.strokeStyle = fur; c.lineWidth = 6 * s; c.lineCap = "round"; c.stroke();
  circle(c, x + 21 * s, y - 33 * s, 1.9 * s, "#ffd166");
  if (opts.hat) {
    ellipse(c, x + 17 * s, y - 43 * s, 15 * s, 4.4 * s, opts.hat);
    rr(c, x + 8 * s, y - 58 * s, 18 * s, 16 * s, 4 * s); c.fillStyle = opts.hat; c.fill();
    c.fillStyle = "#ffd166"; c.fillRect(x + 8 * s, y - 47 * s, 18 * s, 4 * s);
  }
  if (opts.bow) {
    poly(c, [[x + 14 * s, y - 20 * s], [x + 2 * s, y - 27 * s], [x + 3 * s, y - 13 * s]], opts.bow);
    poly(c, [[x + 16 * s, y - 20 * s], [x + 28 * s, y - 27 * s], [x + 27 * s, y - 13 * s]], opts.bow);
    circle(c, x + 15 * s, y - 20 * s, 3.6 * s, opts.bow);
  }
}

export function flower(c, x, y, s, petal, centre = "#ffd166") {
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ellipse(c, x + Math.cos(a) * 6 * s, y + Math.sin(a) * 6 * s, 5.4 * s, 3.6 * s, petal, a);
  }
  circle(c, x, y, 3.6 * s, centre);
}

export function awning(c, x, y, w, h, colA, colB, stripes = 8) {
  for (let i = 0; i < stripes; i++) {
    c.fillStyle = i % 2 ? colA : colB;
    const sx = x + (w / stripes) * i;
    c.beginPath();
    c.moveTo(sx, y); c.lineTo(sx + w / stripes, y);
    c.lineTo(sx + w / stripes + 7, y + h); c.lineTo(sx - 7, y + h);
    c.closePath(); c.fill();
    c.beginPath(); c.arc(sx + w / stripes / 2, y + h, w / stripes / 2, 0, Math.PI); c.fill();
  }
}

export function text(c, str, x, y, size, colour, align = "center", weight = 700, font = "Georgia, serif") {
  c.fillStyle = colour; c.textAlign = align; c.textBaseline = "middle";
  c.font = `${weight} ${size}px ${font}`;
  c.fillText(str, x, y);
}
