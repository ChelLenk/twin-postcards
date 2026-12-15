// scenes.js — the six postcard paintings. Each painter draws one panel;
// `twin` flips exactly the differences listed for that scene in config.js,
// and nothing else: shared detail is seeded so both panels match perfectly.

import { rr, circle, ellipse, poly, line, sky, glow, seeded, starfield, sparkle, cloud, bird, pine, lantern, cat, flower, awning, text } from "./paint.js";

function waves(c, seed, y0, y1, colour, n = 46) {
  const rnd = seeded(seed);
  c.strokeStyle = colour; c.lineWidth = 2; c.lineCap = "round";
  for (let i = 0; i < n; i++) {
    const x = 14 + rnd() * 532, y = y0 + rnd() * (y1 - y0), w = 12 + rnd() * 26;
    c.save(); c.globalAlpha = 0.25 + rnd() * 0.5;
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w / 2, y - 4, x + w, y); c.stroke(); c.restore();
  }
}

function boat(c, x, y, s, sail, hull = "#7a4632") {
  line(c, x, y - 74 * s, x, y + 6 * s, "#4a2f22", 4 * s);
  poly(c, [[x + 4 * s, y - 72 * s], [x + 4 * s, y - 8 * s], [x + 46 * s, y - 8 * s]], sail);
  poly(c, [[x - 4 * s, y - 60 * s], [x - 4 * s, y - 8 * s], [x - 34 * s, y - 8 * s]], "#fff3dd");
  poly(c, [[x - 48 * s, y], [x + 52 * s, y], [x + 38 * s, y + 20 * s], [x - 34 * s, y + 20 * s]], hull);
  c.fillStyle = "#ffd166"; c.fillRect(x - 48 * s, y - 3 * s, 100 * s, 5 * s);
}

function drawHarbor(c, twin) {
  sky(c, 560, 420, [[0, "#33477e"], [0.45, "#c96f7b"], [0.72, "#ffab73"], [1, "#ffd9a0"]]);
  glow(c, 452, 74, 110, "#ffdf9e", 0.75); circle(c, 452, 74, 30, "#ffe9b0");
  cloud(c, 150, 58, 0.9, "#ffd9c4", 0.75); cloud(c, 356, 112, 0.7, "#ffc4b2", 0.65); cloud(c, 512, 140, 0.6, "#ffd9c4", 0.6);
  bird(c, 180, 52, 1, "#2e3350"); if (!twin) bird(c, 238, 66, 1.1, "#2e3350");
  bird(c, 292, 44, 0.9, "#2e3350"); bird(c, 348, 86, 0.8, "#2e3350"); bird(c, 420, 128, 0.75, "#2e3350");
  // Far headland + cottage hill (right)
  poly(c, [[356, 300], [560, 252], [560, 420], [356, 420]], "#4c4a6e");
  poly(c, [[356, 300], [560, 252], [560, 286], [400, 322]], "#5d5a80");
  // Cottage
  c.fillStyle = "#f2e3c8"; c.fillRect(462, 178, 62, 44);
  poly(c, [[456, 180], [530, 180], [493, 152]], "#8a4438");
  c.fillStyle = twin ? "#3d4468" : "#ffd166"; c.fillRect(482, 186, 20, 20);
  c.strokeStyle = "#6b4a2f"; c.lineWidth = 2.4; c.strokeRect(482, 186, 20, 20);
  line(c, 492, 186, 492, 206, "#6b4a2f", 2); line(c, 482, 196, 502, 196, "#6b4a2f", 2);
  c.fillStyle = "#6b4a2f"; c.fillRect(466, 192, 12, 30);
  pine(c, 442, 252, 0.85, "#2c4a52"); pine(c, 540, 240, 0.7, "#2c4a52");
  // Sea
  const sea = c.createLinearGradient(0, 296, 0, 420);
  sea.addColorStop(0, "#e8876b"); sea.addColorStop(0.25, "#7d6a9e"); sea.addColorStop(1, "#2e3a6e");
  c.fillStyle = sea; c.fillRect(0, 296, 560, 124);
  ellipse(c, 452, 330, 42, 7, "rgba(255,220,150,0.55)"); ellipse(c, 452, 356, 58, 7, "rgba(255,220,150,0.35)");
  ellipse(c, 452, 384, 74, 7, "rgba(255,220,150,0.22)");
  waves(c, 41, 308, 408, "#ffd9c4");
  // Lighthouse rock + tower (left)
  poly(c, [[30, 420], [52, 306], [150, 306], [176, 420]], "#3c3a5c");
  poly(c, [[52, 306], [150, 306], [164, 348], [42, 348]], "#4c4a72");
  const bands = ["#f4ead8", twin ? "#1f8a8c" : "#d94f4f", "#f4ead8", "#d94f4f"];
  for (let i = 0; i < 4; i++) {
    const yTop = 104 + i * 50, wTop = 30 - i * 1.5, wBot = 30 - (i + 1) * 1.5;
    // widen downward: draw trapezoid per band
    poly(c, [[100 - (24 + i * 3), yTop], [100 + (24 + i * 3), yTop],
             [100 + (27 + i * 3), yTop + 50], [100 - (27 + i * 3), yTop + 50]], bands[i]);
    void wTop; void wBot;
  }
  c.fillStyle = "#2e3350"; c.fillRect(72, 96, 56, 10);
  glow(c, 100, 84, 52, "#ffe9a0", 0.8);
  c.fillStyle = "#ffe9a0"; c.fillRect(86, 70, 28, 26);
  c.strokeStyle = "#2e3350"; c.lineWidth = 3; c.strokeRect(86, 70, 28, 26);
  poly(c, [[80, 70], [120, 70], [100, 48]], "#2e3350");
  line(c, 100, 48, 100, 30, "#2e3350", 3);
  if (!twin) poly(c, [[100, 30], [126, 38], [100, 47]], "#d94f4f");
  else poly(c, [[100, 30], [128, 36], [114, 40], [128, 46], [100, 48]], "#1f8a8c");
  c.fillStyle = "#2e3350"; rr(c, 90, 262, 20, 34, 8); c.fill();
  circle(c, 100, 214, 7, "#ffe9a0"); c.strokeStyle = "#2e3350"; c.lineWidth = 2.4;
  c.beginPath(); c.arc(100, 214, 7, 0, Math.PI * 2); c.stroke();
  // Boats
  boat(c, 300, 292, 1.05, twin ? "#1f8a8c" : "#fff3dd");
  boat(c, 196, 330, 0.62, "#ffd9c4", "#5d4a72");
  boat(c, 402, 344, 0.55, "#f2b8c6", "#4a5a7a");
  // Buoy
  ellipse(c, 470, 352, 26, 7, "rgba(255,255,255,0.35)");
  poly(c, [[452, 338], [488, 338], [480, 318], [460, 318]], twin ? "#2e6fd9" : "#d94f4f");
  c.fillStyle = "#ffffff"; c.fillRect(456, 326, 28, 7);
  line(c, 470, 318, 470, 306, "#2e3350", 3); circle(c, 470, 303, 5, "#ffd166");
  // Jumping fish (twin only) + splash rings in both
  ellipse(c, 180, 366, 30, 6, "rgba(255,255,255,0.4)"); ellipse(c, 180, 366, 16, 4, "rgba(255,255,255,0.5)");
  if (twin) {
    c.save(); c.translate(180, 348); c.rotate(-0.5);
    ellipse(c, 0, 0, 24, 10, "#7fd4e8");
    poly(c, [[-20, 0], [-36, -12], [-36, 12]], "#4aa8c8");
    circle(c, 13, -3, 3, "#17304a"); ellipse(c, 2, 2, 9, 4, "#bfeef8");
    c.restore();
  }
  // Pier crates + gull post (foreground)
  c.fillStyle = "#5b3a24"; c.fillRect(18, 382, 54, 34); c.fillStyle = "#7a4f2e"; c.fillRect(26, 356, 42, 28);
  c.strokeStyle = "rgba(0,0,0,0.3)"; c.lineWidth = 2; c.strokeRect(18, 382, 54, 34); c.strokeRect(26, 356, 42, 28);
  line(c, 528, 420, 528, 368, "#4a2f22", 7);
  ellipse(c, 528, 360, 13, 9, "#ffffff"); circle(c, 539, 352, 7, "#ffffff");
  poly(c, [[545, 352], [556, 355], [545, 358]], "#ff9e4c"); circle(c, 540, 351, 1.8, "#222");
}

function stringLights(c, x0, y0, x1, y1, sag, bulbs, darkAt = -1, seed = 7) {
  const rnd = seeded(seed); const cols = ["#ffd166", "#ff8fa3", "#8affc1", "#9be7ff", "#ffb36b"];
  c.beginPath(); c.moveTo(x0, y0);
  c.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1);
  c.strokeStyle = "rgba(20,16,40,0.85)"; c.lineWidth = 2.2; c.stroke();
  for (let i = 0; i < bulbs; i++) {
    const t = (i + 0.5) / bulbs;
    const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * ((x0 + x1) / 2) + t * t * x1;
    const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (Math.max(y0, y1) + sag) + t * t * y1;
    const col = cols[Math.floor(rnd() * cols.length)];
    if (i === darkAt) { circle(c, x, y + 7, 5.5, "#4a4364"); }
    else { glow(c, x, y + 7, 17, col, 0.55); circle(c, x, y + 7, 5.5, col); }
    line(c, x, y, x, y + 3, "#141028", 2);
  }
}

function stall(c, x, y, w, body, counter = "#6b4a2f") {
  c.fillStyle = body; c.fillRect(x, y, w, 118);
  c.fillStyle = "rgba(255,214,150,0.16)"; c.fillRect(x + 8, y + 10, w - 16, 62);
  c.fillStyle = counter; c.fillRect(x - 6, y + 78, w + 12, 12);
  c.fillStyle = "rgba(0,0,0,0.25)"; c.fillRect(x - 6, y + 90, w + 12, 28);
}

function jar(c, x, y, col) {
  rr(c, x - 11, y - 24, 22, 26, 6); c.fillStyle = col; c.fill();
  c.fillStyle = "#8a5a2e"; c.fillRect(x - 8, y - 30, 16, 7);
  ellipse(c, x - 4, y - 14, 3.4, 8, "rgba(255,255,255,0.5)");
}

function drawMarket(c, twin) {
  sky(c, 560, 420, [[0, "#171233"], [0.55, "#33205c"], [1, "#5c2a52"]]);
  starfield(c, 99, 90, 560, 200);
  glow(c, 516, 48, 54, "#ffeec2", 0.6); circle(c, 516, 48, 19, "#fff3cf");
  circle(c, 507, 42, 16, "#241847");
  // Rooftops
  poly(c, [[0, 150], [70, 104], [150, 150], [150, 420], [0, 420]], "#241a44");
  poly(c, [[390, 150], [472, 100], [560, 150], [560, 420], [390, 420]], "#20173e");
  for (const [x, y] of [[36, 180], [96, 166], [430, 172], [506, 184], [60, 226], [500, 232]]) {
    c.fillStyle = "#ffd98a"; c.fillRect(x, y, 15, 19);
    c.strokeStyle = "#171233"; c.lineWidth = 2; c.strokeRect(x, y, 15, 19);
  }
  // Ground
  c.fillStyle = "#2c1e4a"; c.fillRect(0, 352, 560, 68);
  ellipse(c, 280, 392, 250, 24, "#38265e");
  const rnd = seeded(31);
  for (let i = 0; i < 40; i++) ellipse(c, rnd() * 560, 360 + rnd() * 54, 9 + rnd() * 12, 3.4, "rgba(255,214,150,0.10)");
  // String lights; the twin has one dark bulb near (300,58)
  stringLights(c, 8, 34, 552, 26, 52, 15, -1, 7);
  // Redraw the marked bulb position dark/lit exactly at the diff point
  if (twin) { circle(c, 300, 58, 8, "#332a52"); c.strokeStyle = "#171233"; c.lineWidth = 2; c.beginPath(); c.arc(300, 58, 8, 0, Math.PI * 2); c.stroke(); }
  else { glow(c, 300, 58, 24, "#ffd166", 0.8); circle(c, 300, 58, 7.5, "#ffe29a"); }
  stringLights(c, 30, 118, 530, 108, 40, 13, -1, 21);
  // Hanging lanterns
  line(c, 120, 30, 120, 62, "#141028", 2.4);
  lantern(c, 120, 92, 27, twin ? "#2ec4b6" : "#e84a5f");
  line(c, 212, 40, 212, 64, "#141028", 2); lantern(c, 212, 88, 19, "#ffb36b");
  line(c, 388, 36, 388, 60, "#141028", 2); lantern(c, 388, 84, 20, "#ff8fa3");
  // Shop sign (moon vs star)
  line(c, 472, 84, 472, 104, "#141028", 3);
  rr(c, 442, 104, 60, 48, 8); c.fillStyle = "#3d2a63"; c.fill();
  c.strokeStyle = "#ffd166"; c.lineWidth = 3; rr(c, 442, 104, 60, 48, 8); c.stroke();
  if (!twin) { circle(c, 472, 128, 14, "#ffe9a0"); circle(c, 479, 122, 12, "#3d2a63"); }
  else sparkle(c, 472, 128, 17, "#ffe9a0");
  // Left stall with jars
  stall(c, 34, 196, 150, "#4a2a52");
  awning(c, 26, 176, 166, 26, "#e84a5f", "#fff1d6", 8);
  jar(c, 66, 276, "#e8876b"); jar(c, 92, 276, "#8affc1");
  if (twin) jar(c, 118, 276, "#ffd166"); else jar(c, 118, 276, "#5a4a72");
  jar(c, 144, 276, "#9be7ff");
  for (let i = 0; i < 5; i++) { circle(c, 58 + i * 24, 238, 10, ["#ff8fa3", "#ffd166", "#ff9e6b", "#c3a6ff", "#8affc1"][i]); }
  text(c, "SPICES", 109, 322, 15, "#ffd98a");
  // Noodle cart centre-left, steam curls
  c.fillStyle = "#5c3a2e"; c.fillRect(164, 306, 72, 48);
  circle(c, 180, 362, 11, "#2c1e3a"); circle(c, 222, 362, 11, "#2c1e3a");
  ellipse(c, 200, 304, 34, 10, "#8a8fa8"); ellipse(c, 200, 300, 30, 8, "#d9dce8");
  ellipse(c, 200, 299, 24, 6, "#ffb36b");
  c.strokeStyle = "rgba(255,255,255,0.85)"; c.lineWidth = 3.4; c.lineCap = "round";
  for (const dx of [-14, 10]) {
    c.beginPath(); c.moveTo(200 + dx, 292);
    c.bezierCurveTo(192 + dx, 278, 210 + dx, 272, 200 + dx, 256); c.stroke();
  }
  if (twin) {
    // A heart-shaped third curl of steam
    c.fillStyle = "rgba(255,179,199,0.95)";
    c.beginPath();
    c.moveTo(196, 282); c.bezierCurveTo(182, 266, 196, 252, 196, 264);
    c.bezierCurveTo(196, 252, 212, 266, 196, 282); c.fill();
  }
  lantern(c, 168, 262, 12, "#ffd166");
  // Centre stall, awning stripes differ
  stall(c, 248, 212, 150, "#2e3a63");
  awning(c, 240, 192, 166, 26, twin ? "#7b5cd6" : "#e84a5f", "#fff1d6", 8);
  // Fruit pyramids
  for (const [fx, col] of [[282, "#ff9e4c"], [322, "#e84a5f"], [362, "#ffd166"]]) {
    for (let row = 0; row < 3; row++) for (let i = 0; i <= row; i++)
      circle(c, fx + (i - row / 2) * 17, 276 - (2 - row) * 14, 8.4, col);
  }
  text(c, "FRUIT", 323, 322, 15, "#ffd98a");
  // Right stall + parasol
  stall(c, 424, 232, 118, "#3a2a52");
  line(c, 478, 252, 478, 196, "#4a2f22", 4);
  for (let i = 0; i < 6; i++) {
    const a0 = Math.PI + (i / 6) * Math.PI, a1 = Math.PI + ((i + 1) / 6) * Math.PI;
    poly(c, [[478, 216], [478 + Math.cos(a0) * 62, 216 + Math.sin(a0) * 34],
             [478 + Math.cos(a1) * 62, 216 + Math.sin(a1) * 34]],
         i % 2 ? "#fff1d6" : (twin ? "#2ec4b6" : "#e84a9e"));
  }
  for (let i = 0; i < 4; i++) jar(c, 448 + i * 26, 312, ["#ffb36b", "#ff8fa3", "#9be7ff", "#8affc1"][i]);
  // Cat on a crate, hat in the twin
  c.fillStyle = "#6b4a2f"; c.fillRect(420, 336, 66, 40);
  c.strokeStyle = "rgba(0,0,0,0.35)"; c.lineWidth = 2; c.strokeRect(420, 336, 66, 40);
  line(c, 420, 356, 486, 356, "rgba(0,0,0,0.35)", 2);
  cat(c, 448, 330, 0.92, "#5a4e7d", twin ? { hat: "#e84a5f" } : {});
  // Shoppers (simple silhouettes with lantern glow)
  for (const [x, col, hgt] of [[226, "#ff8fa3", 52], [404, "#9be7ff", 58], [44, "#ffd166", 48]]) {
    circle(c, x, 352 - hgt, 10, "#f2c9a4");
    rr(c, x - 13, 352 - hgt + 10, 26, hgt - 6, 10); c.fillStyle = col; c.fill();
  }
  lantern(c, 250, 330, 11, "#ff8fa3"); lantern(c, 52, 348, 12, "#ffd166");
}

function drawCabin(c, twin) {
  sky(c, 560, 420, [[0, "#1d2a52"], [0.55, "#4a5a8e"], [1, "#b8c8e8"]]);
  starfield(c, 55, 70, 560, 170);
  circle(c, 70, 58, 20, "#f4f0dc"); circle(c, 80, 50, 17, "#26335e");
  if (twin) { glow(c, 486, 66, 40, "#ffe9a0", 0.8); sparkle(c, 486, 66, 19, "#ffe9a0"); }
  else sparkle(c, 486, 66, 7, "rgba(255,255,255,0.8)");
  sparkle(c, 380, 48, 8, "rgba(255,255,255,0.85)"); sparkle(c, 210, 36, 6, "rgba(255,255,255,0.7)");
  // Mountains
  poly(c, [[0, 250], [120, 120], [250, 250]], "#5a6aa8");
  poly(c, [[92, 152], [120, 120], [150, 154], [132, 146], [118, 158], [104, 146]], "#eef4ff");
  poly(c, [[300, 252], [440, 108], [560, 252]], "#4c5c96");
  poly(c, [[408, 142], [440, 108], [474, 144], [454, 134], [438, 148], [422, 134]], "#eef4ff");
  poly(c, [[150, 254], [300, 150], [430, 254]], "#6676b4");
  // Snow ground
  c.fillStyle = "#e8eefc"; c.fillRect(0, 300, 560, 120);
  ellipse(c, 120, 330, 180, 34, "#f4f8ff"); ellipse(c, 460, 344, 190, 38, "#f4f8ff");
  ellipse(c, 300, 404, 300, 34, "#dde8fa");
  // Pines behind
  pine(c, 44, 322, 1.25, "#1d4a44", "#dfeafc"); pine(c, 528, 318, 1.1, "#1d4a44", "#dfeafc");
  pine(c, 398, 306, 0.8, "#24544c", "#dfeafc");
  // Decorated pine (left) with baubles; twin adds the star on top
  pine(c, 84, 356, 1.75, "#1d5c46", "#eef4ff");
  const baubles = [[66, 300, "#e84a5f"], [98, 288, "#ffd166"], [78, 262, "#9be7ff"], [102, 326, "#ff8fa3"], [62, 334, "#ffd166"], [90, 238, "#e84a5f"]];
  for (const [x, y, col] of baubles) { glow(c, x, y, 12, col, 0.5); circle(c, x, y, 5.4, col); }
  if (twin) { glow(c, 84, 192, 34, "#ffd166", 0.85); sparkle(c, 84, 192, 17, "#ffd166"); }
  // Cabin body
  c.fillStyle = "#7a4f2e"; c.fillRect(150, 216, 230, 124);
  c.strokeStyle = "rgba(0,0,0,0.28)"; c.lineWidth = 2;
  for (let y = 238; y < 340; y += 22) line(c, 150, y, 380, y, "rgba(0,0,0,0.28)", 2);
  // Roof with snow
  poly(c, [[132, 222], [398, 222], [356, 156], [174, 156]], "#5b3a24");
  poly(c, [[132, 222], [398, 222], [386, 202], [144, 202]], "#f4f8ff");
  poly(c, [[174, 156], [356, 156], [344, 140], [188, 140]], "#f4f8ff");
  // Icicles along the right eave
  const icicles = twin ? [330, 352, 374] : [318, 336, 354, 372, 388];
  for (const x of icicles) poly(c, [[x - 5, 220], [x + 5, 220], [x, 220 + 20 + ((x * 7) % 13)]], "#cfe8ff");
  for (const x of [150, 172, 194]) poly(c, [[x - 5, 220], [x + 5, 220], [x, 238]], "#cfe8ff");
  // Chimney + smoke rings
  c.fillStyle = "#8a5a4a"; c.fillRect(140, 118, 26, 44);
  c.fillStyle = "#f4f8ff"; c.fillRect(136, 112, 34, 10);
  const rings = twin ? [[152, 96, 11]] : [[152, 96, 11], [160, 74, 15], [172, 48, 20]];
  for (const [x, y, r] of rings) {
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
    c.strokeStyle = "rgba(240,246,255,0.9)"; c.lineWidth = 6; c.stroke();
  }
  if (twin) { circle(c, 152, 84, 6, "rgba(240,246,255,0.9)"); }
  // Window with curtains
  glow(c, 206, 238, 46, "#ffd98a", 0.55);
  c.fillStyle = "#ffd98a"; c.fillRect(182, 214, 48, 48);
  const curtain = twin ? "#2ec4b6" : "#e84a5f";
  poly(c, [[182, 214], [200, 214], [192, 262], [182, 262]], curtain);
  poly(c, [[230, 214], [212, 214], [220, 262], [230, 262]], curtain);
  c.strokeStyle = "#4a2f22"; c.lineWidth = 3.4; c.strokeRect(182, 214, 48, 48);
  line(c, 206, 214, 206, 262, "#4a2f22", 2.4);
  // Round attic window
  circle(c, 322, 238, 17, "#ffd98a"); c.strokeStyle = "#4a2f22"; c.lineWidth = 3;
  c.beginPath(); c.arc(322, 238, 17, 0, Math.PI * 2); c.stroke();
  line(c, 322, 221, 322, 255, "#4a2f22", 2); line(c, 305, 238, 339, 238, "#4a2f22", 2);
  // Door + wreath
  c.fillStyle = "#4a6e5c"; rr(c, 260, 256, 46, 84, 18); c.fill();
  c.strokeStyle = "#33503f"; c.lineWidth = 3; rr(c, 260, 256, 46, 84, 18); c.stroke();
  circle(c, 297, 300, 4, "#ffd166");
  if (!twin) {
    c.beginPath(); c.arc(283, 286, 15, 0, Math.PI * 2);
    c.strokeStyle = "#1d7a4c"; c.lineWidth = 9; c.stroke();
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      circle(c, 283 + Math.cos(a) * 15, 286 + Math.sin(a) * 15, 3.4, "#e84a5f");
    }
    poly(c, [[283, 302], [272, 314], [283, 310]], "#ffd166");
    poly(c, [[283, 302], [294, 314], [283, 310]], "#ffd166");
  }
  lantern(c, 248, 272, 11, "#ffb36b");
  // Woodpile
  const logs = twin ? 5 : 8;
  const logPos = [[378, 326], [398, 326], [418, 326], [388, 308], [408, 308], [398, 290], [378, 308], [418, 308]];
  for (let i = 0; i < logs; i++) {
    const [x, y] = logPos[i];
    circle(c, x, y, 11, "#a9744a"); circle(c, x, y, 6.4, "#d9b183"); circle(c, x, y, 2.6, "#a9744a");
  }
  // Snowman with scarf
  ellipse(c, 492, 344, 30, 24, "#ffffff"); circle(c, 492, 302, 21, "#ffffff"); circle(c, 492, 268, 15, "#ffffff");
  circle(c, 487, 264, 2.2, "#222"); circle(c, 497, 264, 2.2, "#222");
  poly(c, [[492, 268], [510, 272], [492, 275]], "#ff9e4c");
  const scarf = twin ? "#2ec4b6" : "#e84a5f";
  rr(c, 476, 278, 32, 11, 5); c.fillStyle = scarf; c.fill();
  rr(c, 498, 286, 11, 30, 4); c.fillStyle = scarf; c.fill();
  line(c, 472, 304, 444, 288, "#5b3a24", 4); line(c, 512, 304, 536, 286, "#5b3a24", 4);
  circle(c, 492, 300, 3, "#2e3350"); circle(c, 492, 316, 3, "#2e3350");
  // Sled
  const sled = twin ? "#2e6fd9" : "#d94f4f";
  c.strokeStyle = sled; c.lineWidth = 6; c.lineCap = "round";
  c.beginPath(); c.moveTo(414, 352); c.lineTo(486, 352); c.quadraticCurveTo(500, 352, 498, 338); c.stroke();
  line(c, 428, 352, 428, 334, "#8a5a2e", 5); line(c, 470, 352, 470, 334, "#8a5a2e", 5);
  rr(c, 416, 322, 72, 13, 6); c.fillStyle = sled; c.fill();
  c.fillStyle = "rgba(255,255,255,0.85)"; c.fillRect(424, 325, 56, 4);
  // Path + footprints + falling snow
  ellipse(c, 283, 378, 66, 16, "#d3e0f6");
  const rnd = seeded(77);
  c.fillStyle = "rgba(255,255,255,0.9)";
  for (let i = 0; i < 70; i++) circle(c, rnd() * 560, rnd() * 420, 1 + rnd() * 2.2, "rgba(255,255,255,0.85)");
}

function drawObservatory(c, twin) {
  sky(c, 560, 420, [[0, "#120e33"], [0.6, "#2c2158"], [1, "#6e3a5e"]]);
  starfield(c, 123, 150, 560, 300);
  // Moon phase
  glow(c, 96, 72, 58, "#ffeec2", 0.55);
  circle(c, 96, 72, 24, "#fff3cf");
  if (!twin) circle(c, 108, 64, 20, "#1a1442");
  else { circle(c, 88, 66, 4, "#e8d9ae"); circle(c, 102, 80, 5, "#e8d9ae"); circle(c, 94, 84, 3, "#e8d9ae"); }
  // Ringed planet
  glow(c, 452, 84, 62, "#c3a6ff", 0.5);
  circle(c, 452, 84, 24, "#b388e8");
  ellipse(c, 444, 76, 15, 7, "#cdaef2"); ellipse(c, 460, 94, 13, 6, "#9a6fd0");
  if (!twin) {
    c.save(); c.translate(452, 84); c.rotate(-0.32);
    c.beginPath(); c.ellipse(0, 0, 44, 12, 0, 0, Math.PI * 2);
    c.strokeStyle = "#ffd9a0"; c.lineWidth = 6; c.stroke();
    c.beginPath(); c.ellipse(0, 0, 54, 15, 0, 0, Math.PI * 2);
    c.strokeStyle = "rgba(255,217,160,0.5)"; c.lineWidth = 3; c.stroke();
    c.restore();
  }
  // Constellation; twin adds a star
  const cons = [[320, 44], [344, 66], [376, 52], [398, 78]];
  for (let i = 0; i < cons.length - 1; i++) line(c, cons[i][0], cons[i][1], cons[i + 1][0], cons[i + 1][1], "rgba(190,220,255,0.55)", 1.6);
  for (const [x, y] of cons) sparkle(c, x, y, 6.5, "#d8ecff");
  if (twin) { glow(c, 356, 60, 30, "#ffe9a0", 0.8); sparkle(c, 356, 60, 13, "#ffe9a0"); }
  sparkle(c, 180, 96, 8, "rgba(255,255,255,0.9)"); sparkle(c, 512, 168, 7, "rgba(255,255,255,0.8)");
  // Dunes
  poly(c, [[0, 300], [150, 262], [330, 300], [560, 268], [560, 420], [0, 420]], "#8a5638");
  poly(c, [[0, 348], [190, 312], [390, 350], [560, 322], [560, 420], [0, 420]], "#a06a42");
  ellipse(c, 140, 396, 220, 30, "#b57e50"); ellipse(c, 470, 404, 200, 28, "#b57e50");
  const rnd = seeded(9);
  for (let i = 0; i < 34; i++) ellipse(c, rnd() * 560, 330 + rnd() * 82, 8 + rnd() * 14, 2.6, "rgba(70,40,20,0.25)");
  // Observatory building + dome
  c.fillStyle = "#e8e0d0"; c.fillRect(228, 238, 144, 102);
  c.fillStyle = "#d8cbb2"; c.fillRect(228, 238, 144, 14);
  c.beginPath(); c.arc(300, 240, 78, Math.PI, 0); c.closePath();
  c.fillStyle = "#8fa3c8"; c.fill();
  c.beginPath(); c.arc(300, 240, 78, Math.PI, 0);
  c.strokeStyle = "rgba(30,40,80,0.4)"; c.lineWidth = 3; c.stroke();
  for (const a of [0.35, 0.7, 1.05, 1.4, 1.75, 2.1, 2.45, 2.8]) {
    line(c, 300, 240, 300 + Math.cos(Math.PI + a) * 78, 240 + Math.sin(Math.PI + a) * 78, "rgba(30,40,80,0.25)", 2);
  }
  // Dome slit + telescope (tilt differs)
  poly(c, [[292, 240], [322, 240], [316, 164], [298, 164]], "#1c2447");
  c.save(); c.translate(306, 196); c.rotate(twin ? -0.92 : -0.55);
  rr(c, -13, -86, 26, 92, 9); c.fillStyle = "#e8b64c"; c.fill();
  rr(c, -16, -92, 32, 16, 6); c.fillStyle = "#2e3350"; c.fill();
  circle(c, 0, -84, 8, "#9be7ff");
  rr(c, -13, -30, 26, 12, 4); c.fillStyle = "#c98f2e"; c.fill();
  c.restore();
  circle(c, 306, 200, 13, "#2e3350"); circle(c, 306, 200, 6, "#8fa3c8");
  // Dome flag
  line(c, 300, 164, 300, 132, "#2e3350", 3.4);
  poly(c, [[300, 132], [330, 140], [300, 150]], twin ? "#2ec4b6" : "#e84a5f");
  sparkle(c, 315, 141, 5, "#ffffff");
  // Door + windows
  c.fillStyle = "#5c4a72"; rr(c, 284, 288, 34, 52, 14); c.fill();
  circle(c, 310, 316, 3.6, "#ffd166");
  for (const x of [246, 338]) {
    glow(c, x + 10, 282, 30, "#ffd98a", 0.5);
    c.fillStyle = "#ffd98a"; c.fillRect(x, 270, 20, 24);
    c.strokeStyle = "#5c4a72"; c.lineWidth = 2.6; c.strokeRect(x, 270, 20, 24);
  }
  text(c, "DUNE NINE", 300, 262, 13, "#5c4a72");
  // Lantern post (glow colour differs)
  line(c, 214, 340, 214, 262, "#3a2c22", 5);
  lantern(c, 214, 252, 15, twin ? "#9be7ff" : "#ffb36b");
  // Cactus with flower in the twin
  c.fillStyle = "#2e7a5c";
  rr(c, 74, 262, 24, 84, 12); c.fill();
  rr(c, 48, 286, 16, 40, 8); c.fill(); rr(c, 48, 286, 34, 15, 7); c.fill();
  rr(c, 104, 276, 16, 44, 8); c.fill(); rr(c, 88, 306, 32, 15, 7); c.fill();
  c.strokeStyle = "rgba(255,255,255,0.35)"; c.lineWidth = 2;
  line(c, 82, 270, 82, 338, "rgba(255,255,255,0.35)", 2); line(c, 92, 270, 92, 338, "rgba(255,255,255,0.35)", 2);
  if (twin) flower(c, 86, 254, 1.5, "#ff8fa3");
  else { circle(c, 86, 256, 5, "#2e7a5c"); }
  // Crates with a mark
  c.fillStyle = "#8a5f36"; c.fillRect(146, 318, 58, 44);
  c.strokeStyle = "rgba(0,0,0,0.4)"; c.lineWidth = 2.4; c.strokeRect(146, 318, 58, 44);
  line(c, 146, 318, 204, 362, "rgba(0,0,0,0.3)", 2); line(c, 204, 318, 146, 362, "rgba(0,0,0,0.3)", 2);
  if (!twin) { circle(c, 176, 340, 10, "#ffd166"); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; line(c, 176 + Math.cos(a) * 13, 340 + Math.sin(a) * 13, 176 + Math.cos(a) * 18, 340 + Math.sin(a) * 18, "#ffd166", 3); } }
  else { circle(c, 176, 340, 12, "#d8ecff"); circle(c, 183, 335, 10, "#8a5f36"); }
  c.fillStyle = "#75502c"; c.fillRect(156, 288, 44, 32); c.strokeRect(156, 288, 44, 32);
  // Astronomer with scarf
  circle(c, 368, 282, 11, "#f2c9a4");
  poly(c, [[354, 276], [382, 276], [374, 262], [362, 262]], "#3a4a7a");
  rr(c, 354, 294, 28, 42, 10); c.fillStyle = "#4a5a9e"; c.fill();
  const scarf = twin ? "#ffd166" : "#e84a5f";
  rr(c, 356, 292, 25, 10, 5); c.fillStyle = scarf; c.fill();
  rr(c, 374, 300, 10, 26, 4); c.fillStyle = scarf; c.fill();
  line(c, 358, 336, 352, 360, "#2e3350", 7); line(c, 378, 336, 384, 360, "#2e3350", 7);
  lantern(c, 392, 330, 11, "#ffb36b");
  // Tent (flap open vs closed)
  poly(c, [[398, 352], [452, 262], [508, 352]], "#c96f4a");
  poly(c, [[452, 262], [508, 352], [452, 352]], "#b55f3c");
  if (!twin) {
    poly(c, [[452, 292], [428, 352], [476, 352]], "#3a2418");
    glow(c, 452, 330, 34, "#ffb36b", 0.65);
    poly(c, [[452, 292], [476, 352], [492, 352]], "#8a4630");
  } else {
    poly(c, [[452, 292], [428, 352], [476, 352]], "#a85438");
    line(c, 452, 292, 452, 352, "#7a3c26", 3);
  }
  line(c, 452, 262, 452, 244, "#3a2c22", 3);
  poly(c, [[452, 244], [474, 250], [452, 258]], "#ffd166");
  // Rocks, small cacti, footprints
  ellipse(c, 60, 392, 30, 13, "#7a4a30"); ellipse(c, 528, 388, 34, 15, "#7a4a30");
  for (const [x, y, s] of [[516, 330, 0.5], [36, 356, 0.42]]) {
    c.fillStyle = "#2e7a5c"; rr(c, x - 7 * s * 2, y - 44 * s * 2, 14 * s * 2, 46 * s * 2, 8); c.fill();
  }
  for (let i = 0; i < 6; i++) ellipse(c, 330 + i * 22, 382 + (i % 2) * 9, 7, 3.4, "rgba(70,40,20,0.4)", 0.4);
}

function bookRow(c, x, y, w, seed, highlightAt = -1, highlightCol = "#e84a5f") {
  const rnd = seeded(seed);
  const cols = ["#7b5cd6", "#2e8a8c", "#c96f4a", "#4a6e9e", "#8a9e4a", "#b55f8a", "#d9a441", "#5c7a5c"];
  let bx = x;
  let i = 0;
  while (bx < x + w - 12) {
    const bw = 11 + rnd() * 8, bh = 40 + rnd() * 16;
    c.fillStyle = i === highlightAt ? highlightCol : cols[Math.floor(rnd() * cols.length)];
    c.fillRect(bx, y - bh, bw, bh);
    c.fillStyle = "rgba(255,241,214,0.75)"; c.fillRect(bx + 2, y - bh + 6, bw - 4, 3);
    bx += bw + 2.4; i++;
  }
  c.fillStyle = "#5b3a24"; c.fillRect(x - 6, y, w + 12, 8);
}

function drawBookshop(c, twin) {
  sky(c, 560, 420, [[0, "#2c3a52"], [1, "#3d3358"]]);
  // Wallpaper dots
  const rnd = seeded(64);
  for (let i = 0; i < 90; i++) circle(c, rnd() * 560, rnd() * 330, 2, "rgba(255,214,150,0.12)");
  // Floor + rug
  c.fillStyle = "#5b3a2a"; c.fillRect(0, 344, 560, 76);
  for (let x = 0; x < 560; x += 46) line(c, x, 344, x - 14, 420, "rgba(0,0,0,0.3)", 2.4);
  ellipse(c, 282, 386, 176, 30, "#6e2f4a");
  ellipse(c, 282, 386, 150, 24, "#7d3a56");
  poly(c, [[282, 362], [316, 386], [282, 410], [248, 386]], twin ? "#2ec4b6" : "#ffd166");
  poly(c, [[282, 374], [300, 386], [282, 398], [264, 386]], "#6e2f4a");
  // Left bookshelf; one spine changes colour
  c.fillStyle = "#4a2f22"; c.fillRect(16, 52, 132, 292);
  c.fillStyle = "#38241a"; c.fillRect(24, 60, 116, 276);
  bookRow(c, 30, 138, 104, 11, twin ? -1 : 4, "#e84a5f");
  if (twin) { c.fillStyle = "#2ec4b6"; c.fillRect(84, 88, 15, 50); c.fillStyle = "rgba(255,241,214,0.8)"; c.fillRect(86, 94, 11, 3); }
  bookRow(c, 30, 206, 104, 23);
  bookRow(c, 30, 274, 104, 37);
  bookRow(c, 30, 336, 104, 49);
  // Arched rainy window (centre-left)
  c.beginPath();
  c.moveTo(176, 292); c.lineTo(176, 128); c.arc(246, 128, 70, Math.PI, 0); c.lineTo(316, 292); c.closePath();
  const win = c.createLinearGradient(0, 58, 0, 292);
  win.addColorStop(0, "#5a6e9e"); win.addColorStop(1, "#8fa3c8");
  c.fillStyle = win; c.fill();
  c.save(); c.clip();
  poly(c, [[176, 292], [316, 292], [316, 250], [176, 262]], "#4a5a82");
  ellipse(c, 246, 272, 62, 12, "rgba(200,225,255,0.5)");
  for (const [x, y] of [[202, 150], [282, 138], [246, 196]]) {
    c.fillStyle = "#ffd98a"; c.fillRect(x, y, 18, 24);
    c.strokeStyle = "#33415e"; c.lineWidth = 2; c.strokeRect(x, y, 18, 24);
  }
  poly(c, [[186, 240], [222, 206], [258, 240]], "#33415e");
  const rain = seeded(88);
  c.strokeStyle = "rgba(220,240,255,0.75)"; c.lineWidth = 1.8; c.lineCap = "round";
  for (let i = 0; i < 60; i++) {
    const x = 180 + rain() * 132, y = 66 + rain() * 220;
    line(c, x, y, x - 4, y + 13, "rgba(220,240,255,0.6)", 1.8);
  }
  if (twin) {
    // A duck paddles through the puddle outside
    ellipse(c, 214, 262, 17, 10, "#ffd166");
    circle(c, 228, 252, 8, "#ffd166");
    poly(c, [[235, 252], [246, 255], [235, 258]], "#ff9e4c");
    circle(c, 230, 250, 1.8, "#222");
    ellipse(c, 214, 272, 24, 4.4, "rgba(255,255,255,0.55)");
  }
  c.restore();
  c.beginPath();
  c.moveTo(176, 292); c.lineTo(176, 128); c.arc(246, 128, 70, Math.PI, 0); c.lineTo(316, 292); c.closePath();
  c.strokeStyle = "#4a2f22"; c.lineWidth = 7; c.stroke();
  line(c, 246, 60, 246, 292, "#4a2f22", 5); line(c, 176, 196, 316, 196, "#4a2f22", 5);
  // Hanging sign in the window (book vs moon)
  line(c, 246, 62, 246, 76, "#2c1e14", 2.6);
  circle(c, 246, 96, 21, "#3d2a63");
  c.strokeStyle = "#ffd166"; c.lineWidth = 3; c.beginPath(); c.arc(246, 96, 21, 0, Math.PI * 2); c.stroke();
  if (!twin) {
    c.fillStyle = "#fff1d6";
    poly(c, [[246, 86], [234, 82], [234, 106], [246, 110]], "#fff1d6");
    poly(c, [[246, 86], [258, 82], [258, 106], [246, 110]], "#ffe3b8");
    line(c, 246, 86, 246, 110, "#c9a86a", 2);
  } else {
    circle(c, 246, 96, 11, "#ffe9a0"); circle(c, 252, 91, 9, "#3d2a63");
  }
  // Right bookshelf + ladder
  c.fillStyle = "#4a2f22"; c.fillRect(356, 52, 120, 292);
  c.fillStyle = "#38241a"; c.fillRect(364, 60, 104, 276);
  bookRow(c, 370, 138, 92, 71);
  bookRow(c, 370, 206, 92, 83);
  bookRow(c, 370, 274, 92, 97);
  bookRow(c, 370, 336, 92, 109);
  c.strokeStyle = "#8a5a2e"; c.lineWidth = 6; c.lineCap = "round";
  line(c, 392, 348, 420, 84, "#8a5a2e", 6); line(c, 428, 348, 456, 84, "#8a5a2e", 6);
  for (let i = 0; i < 7; i++) {
    const t = i / 6, y = 330 - t * 228;
    line(c, 394 + t * 26, y, 430 + t * 26, y, "#a9744a", 4.4);
  }
  if (!twin) {
    c.save(); c.translate(412, 220); c.rotate(-0.1);
    c.fillStyle = "#e84a5f"; rr(c, -11, -26, 22, 30, 3); c.fill();
    c.fillStyle = "#fff1d6"; c.fillRect(-7, -20, 14, 4); c.fillRect(-7, -12, 14, 3);
    c.restore();
  }
  // Clock (hands differ)
  glow(c, 516, 92, 44, "#ffd98a", 0.35);
  circle(c, 516, 92, 30, "#fff1d6");
  c.strokeStyle = "#4a2f22"; c.lineWidth = 5; c.beginPath(); c.arc(516, 92, 30, 0, Math.PI * 2); c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    circle(c, 516 + Math.cos(a) * 23, 92 + Math.sin(a) * 23, i % 3 ? 1.8 : 3, "#4a2f22");
  }
  const hourA = twin ? -Math.PI / 2 + 2.6 : -Math.PI / 2 + 0.5;
  const minA = twin ? -Math.PI / 2 - 1.2 : -Math.PI / 2 + 2.2;
  line(c, 516, 92, 516 + Math.cos(hourA) * 15, 92 + Math.sin(hourA) * 15, "#2c1e14", 4.4);
  line(c, 516, 92, 516 + Math.cos(minA) * 21, 92 + Math.sin(minA) * 21, "#2c1e14", 3);
  circle(c, 516, 92, 3.6, "#e84a5f");
  // Floor lamp (shade colour differs)
  line(c, 516, 344, 516, 258, "#2c1e14", 5);
  ellipse(c, 516, 348, 20, 6, "#2c1e14");
  glow(c, 516, 240, 52, "#ffd98a", 0.55);
  poly(c, [[492, 256], [540, 256], [530, 218], [502, 218]], twin ? "#2ec4b6" : "#ffb36b");
  c.fillStyle = "rgba(255,241,214,0.85)"; c.fillRect(492, 252, 48, 5);
  // Plant (extra leaf + flower in the twin)
  poly(c, [[62, 344], [106, 344], [98, 306], [70, 306]], "#b55f3c");
  c.fillStyle = "#8a4630"; c.fillRect(58, 298, 52, 12);
  const leaves = [[84, 268, -0.5], [66, 282, -1.0], [102, 282, 0.4], [84, 288, 0.05]];
  for (const [x, y, rot] of leaves) ellipse(c, x, y, 11, 24, "#2e7a5c", rot);
  if (twin) { ellipse(c, 104, 262, 10, 22, "#37a06e", 0.75); flower(c, 84, 252, 1.15, "#ff8fa3"); }
  // Side table + teacup (colour differs) + book stack
  ellipse(c, 214, 332, 52, 11, "#6b4a2f");
  line(c, 214, 338, 214, 382, "#4a2f22", 7); ellipse(c, 214, 386, 30, 7, "#4a2f22");
  const cup = twin ? "#7b5cd6" : "#e84a5f";
  rr(c, 196, 310, 34, 20, 7); c.fillStyle = cup; c.fill();
  c.beginPath(); c.arc(234, 320, 8, -1.1, 1.1); c.strokeStyle = cup; c.lineWidth = 4.4; c.stroke();
  ellipse(c, 213, 310, 17, 4.6, "#6e4630");
  c.strokeStyle = "rgba(255,255,255,0.8)"; c.lineWidth = 2.6;
  c.beginPath(); c.moveTo(206, 302); c.bezierCurveTo(200, 292, 212, 288, 206, 278); c.stroke();
  c.beginPath(); c.moveTo(220, 302); c.bezierCurveTo(214, 292, 226, 288, 220, 278); c.stroke();
  c.fillStyle = "#2e8a8c"; c.fillRect(240, 320, 38, 9);
  c.fillStyle = "#d9a441"; c.fillRect(244, 311, 32, 9);
  // Armchair + cat with a bow in the twin
  rr(c, 292, 292, 84, 62, 16); c.fillStyle = "#5c3a63"; c.fill();
  rr(c, 282, 316, 26, 44, 12); c.fillStyle = "#6e4678"; c.fill();
  rr(c, 360, 316, 26, 44, 12); c.fillStyle = "#6e4678"; c.fill();
  rr(c, 306, 330, 56, 24, 10); c.fillStyle = "#7d5288"; c.fill();
  cat(c, 326, 338, 0.95, "#2e2a44", twin ? { bow: "#e84a5f" } : {});
  // Umbrella stand (umbrella colour differs)
  poly(c, [[486, 344], [524, 344], [518, 392], [492, 392]], "#33415e");
  const umb = twin ? "#ffd166" : "#e84a5f";
  poly(c, [[505, 272], [488, 344], [522, 344]], umb);
  line(c, 505, 272, 505, 258, "#2c1e14", 3.4);
  poly(c, [[492, 344], [505, 292], [518, 344]], "rgba(255,255,255,0.25)");
  // Globe + string lights
  circle(c, 156, 356, 24, "#7fb8d9");
  ellipse(c, 146, 348, 11, 7, "#8affc1", 0.5); ellipse(c, 166, 364, 9, 6, "#8affc1", -0.4);
  c.beginPath(); c.arc(156, 356, 27, 0.4, 2.4); c.strokeStyle = "#d9a441"; c.lineWidth = 3.4; c.stroke();
  line(c, 156, 382, 156, 396, "#4a2f22", 5); ellipse(c, 156, 398, 20, 5, "#4a2f22");
  stringLights(c, 150, 26, 410, 20, 34, 9, -1, 17);
  text(c, "CHAPTER & VINE", 282, 36, 17, "#ffd98a");
}

function drawFestival(c, twin) {
  sky(c, 560, 420, [[0, "#2a1a52"], [0.55, "#6e2a63"], [1, "#e8876b"]]);
  starfield(c, 201, 70, 560, 190);
  // Crescent vs full moon
  glow(c, 516, 60, 52, "#ffeec2", 0.55);
  circle(c, 516, 60, 21, "#fff3cf");
  if (!twin) circle(c, 527, 52, 18, "#3a2060");
  else { circle(c, 508, 54, 4, "#e8d9ae"); circle(c, 522, 68, 5, "#e8d9ae"); }
  // Firework: starburst vs heart
  const fx = 196, fy = 76;
  if (!twin) {
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2;
      line(c, fx + Math.cos(a) * 10, fy + Math.sin(a) * 10, fx + Math.cos(a) * 34, fy + Math.sin(a) * 34, i % 2 ? "#ffd166" : "#ff8fa3", 3.4);
      circle(c, fx + Math.cos(a) * 38, fy + Math.sin(a) * 38, 3.4, "#ffe9a0");
    }
    circle(c, fx, fy, 6, "#ffffff");
  } else {
    c.fillStyle = "#ff8fa3";
    c.beginPath();
    c.moveTo(fx, fy + 30);
    c.bezierCurveTo(fx - 44, fy - 2, fx - 22, fy - 36, fx, fy - 14);
    c.bezierCurveTo(fx + 22, fy - 36, fx + 44, fy - 2, fx, fy + 30);
    c.fill();
    sparkle(c, fx - 40, fy - 26, 8, "#ffd166"); sparkle(c, fx + 42, fy + 14, 7, "#ffd166");
  }
  // Small fireworks
  for (const [x, y, col] of [[96, 190, "#9be7ff"], [356, 44, "#8affc1"]]) {
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2;
      line(c, x + Math.cos(a) * 6, y + Math.sin(a) * 6, x + Math.cos(a) * 20, y + Math.sin(a) * 20, col, 2.6);
    }
  }
  // Ferris wheel (right)
  const wx = 430, wy = 196, wr = 104;
  line(c, wx, wy, wx - 58, 356, "#2c1e44", 8); line(c, wx, wy, wx + 58, 356, "#2c1e44", 8);
  c.beginPath(); c.arc(wx, wy, wr, 0, Math.PI * 2);
  c.strokeStyle = "#ffd9a0"; c.lineWidth = 5; c.stroke();
  c.beginPath(); c.arc(wx, wy, wr - 26, 0, Math.PI * 2);
  c.strokeStyle = "rgba(255,217,160,0.55)"; c.lineWidth = 3; c.stroke();
  const cabinCols = ["#e84a5f", "#ffd166", "#2ec4b6", "#7b5cd6", "#ff8fa3", "#4aa8e8", "#ff9e4c", "#8affc1"];
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2 + 0.39;
    const x = wx + Math.cos(a) * wr, y = wy + Math.sin(a) * wr;
    line(c, wx, wy, x, y, "rgba(255,217,160,0.7)", 2.6);
    const isDiff = i === 6; // top-right cabin near (470,100)
    const col = isDiff && twin ? "#2e6fd9" : cabinCols[i];
    rr(c, x - 17, y - 4, 34, 28, 8); c.fillStyle = col; c.fill();
    c.fillStyle = "#fff3cf"; c.fillRect(x - 11, y + 2, 22, 12);
    poly(c, [[x - 19, y - 4], [x + 19, y - 4], [x, y - 18]], "#2c1e44");
  }
  circle(c, wx, wy, 15, "#ffd166"); sparkle(c, wx, wy, 10, "#fff3cf");
  // Bunting across the top; one flag missing in the twin
  c.beginPath(); c.moveTo(0, 30); c.quadraticCurveTo(280, 96, 560, 22);
  c.strokeStyle = "rgba(20,12,40,0.9)"; c.lineWidth = 2.4; c.stroke();
  const flagCols = ["#e84a5f", "#ffd166", "#2ec4b6", "#ff8fa3", "#7b5cd6", "#8affc1"];
  for (let i = 0; i < 14; i++) {
    const t = (i + 0.5) / 14;
    const x = (1 - t) * (1 - t) * 0 + 2 * (1 - t) * t * 280 + t * t * 560;
    const y = (1 - t) * (1 - t) * 30 + 2 * (1 - t) * t * 96 + t * t * 22;
    if (twin && i === 7) continue; // the missing flag, near (280,64)
    poly(c, [[x - 13, y], [x + 13, y], [x, y + 26]], flagCols[i % flagCols.length]);
  }
  // Balloon cluster (left); one balloon changes colour
  const balloons = [[72, 92, "#e84a5f"], [104, 78, twin ? "#2ec4b6" : "#ffd166"], [122, 112, "#7b5cd6"], [84, 128, "#ff8fa3"], [112, 140, "#4aa8e8"]];
  for (const [x, y, col] of balloons) {
    line(c, x, y + 24, 98, 196, "rgba(20,12,40,0.7)", 1.6);
    ellipse(c, x, y, 19, 24, col);
    ellipse(c, x - 6, y - 8, 6, 10, "rgba(255,255,255,0.45)");
    poly(c, [[x - 4, y + 23], [x + 4, y + 23], [x, y + 30]], col);
  }
  circle(c, 98, 200, 9, "#f2c9a4");
  rr(c, 86, 208, 24, 40, 10); c.fillStyle = "#2ec4b6"; c.fill();
  // Kite with tail bows (count differs)
  poly(c, [[330, 96], [362, 132], [330, 172], [298, 132]], "#ffd166");
  poly(c, [[330, 96], [362, 132], [330, 132]], "#e84a5f");
  poly(c, [[330, 132], [298, 132], [330, 172]], "#2ec4b6");
  line(c, 330, 172, 352, 226, "rgba(20,12,40,0.8)", 2);
  const bows = twin ? 2 : 4;
  for (let i = 0; i < bows; i++) {
    const t = (i + 1) / 5, x = 330 + t * 22, y = 172 + t * 54;
    poly(c, [[x, y], [x - 11, y - 6], [x - 10, y + 7]], "#ff8fa3");
    poly(c, [[x, y], [x + 11, y - 6], [x + 10, y + 7]], "#ff8fa3");
  }
  // Ground
  c.fillStyle = "#3a2450"; c.fillRect(0, 348, 560, 72);
  ellipse(c, 280, 392, 300, 30, "#472c60");
  // Carousel (left); horse colour differs
  poly(c, [[52, 238], [228, 238], [140, 182]], "#7b2a52");
  poly(c, [[52, 238], [140, 182], [140, 238]], "#8e3462");
  for (let i = 0; i < 7; i++) circle(c, 64 + i * 26, 244, 6, i % 2 ? "#ffd166" : "#ff8fa3");
  line(c, 140, 238, 140, 348, "#d9a441", 8);
  ellipse(c, 140, 352, 96, 14, "#5c2a4a");
  const horse = (x, y, col, flip) => {
    c.save(); c.translate(x, y); c.scale(flip, 1);
    ellipse(c, 0, 0, 27, 14, col);
    poly(c, [[18, -6], [34, -24], [42, -18], [28, 2]], col);
    circle(c, 40, -20, 8.4, col);
    poly(c, [[34, -26], [30, -36], [40, -28]], col);
    line(c, -14, 10, -20, 30, col, 6); line(c, 14, 10, 20, 30, col, 6);
    line(c, -24, -4, -38, 12, "#2c1e44", 6);
    rr(c, -12, -16, 24, 14, 5); c.fillStyle = "#e84a5f"; c.fill();
    circle(c, 42, -21, 1.9, "#222");
    c.restore();
  };
  line(c, 92, 250, 92, 340, "#d9a441", 4); horse(92, 306, "#f2e3c8", 1);
  line(c, 188, 250, 188, 340, "#d9a441", 4); horse(188, 300, twin ? "#7b5cd6" : "#ffb36b", -1);
  // Centre stall; awning stripes differ
  stall(c, 262, 300, 132, "#3a2a52");
  awning(c, 254, 280, 148, 24, twin ? "#2ec4b6" : "#e84a5f", "#fff1d6", 8);
  for (let i = 0; i < 5; i++) { circle(c, 286 + i * 24, 356, 11, ["#ff8fa3", "#ffd166", "#8affc1", "#9be7ff", "#ffb36b"][i]); }
  text(c, "PRIZES", 328, 330, 15, "#ffd98a");
  // String lights to the ticket booth; one bulb colour differs
  stringLights(c, 398, 262, 548, 252, 30, 7, -1, 33);
  glow(c, 470, 282, 24, twin ? "#2ec4b6" : "#e84a5f", 0.8);
  circle(c, 470, 282, 8, twin ? "#2ec4b6" : "#ff8fa3");
  // Ticket booth; price differs
  c.fillStyle = "#4a2f63"; c.fillRect(398, 306, 66, 74);
  poly(c, [[392, 308], [470, 308], [431, 278]], "#7b2a52");
  c.fillStyle = "#fff1d6"; rr(c, 406, 316, 50, 34, 6); c.fill();
  text(c, "TICKETS", 431, 326, 11, "#5c2a4a");
  text(c, twin ? "9" : "5", 431, 342, 19, "#e84a5f");
  // Flower cart (right); flower colours differ
  c.fillStyle = "#6b4a2f"; c.fillRect(484, 360, 64, 26);
  circle(c, 498, 394, 10, "#2c1e44"); circle(c, 534, 394, 10, "#2c1e44");
  const cartCols = twin ? ["#9be7ff", "#7b5cd6", "#9be7ff", "#c3a6ff"] : ["#ff8fa3", "#e84a5f", "#ffd166", "#ff8fa3"];
  for (let i = 0; i < 4; i++) flower(c, 496 + i * 15, 348, 1.05, cartCols[i]);
  for (let i = 0; i < 3; i++) flower(c, 504 + i * 15, 334, 0.9, cartCols[(i + 1) % 4]);
  // Dog with a scarf (colour differs)
  ellipse(c, 250, 368, 24, 14, "#c98f5c");
  circle(c, 272, 356, 12, "#c98f5c");
  ellipse(c, 266, 346, 6, 11, "#8a5f36", 0.4);
  circle(c, 276, 354, 2, "#222"); circle(c, 283, 360, 3.4, "#2c1e14");
  line(c, 228, 362, 212, 348, "#c98f5c", 6);
  line(c, 236, 380, 236, 396, "#a9744a", 6); line(c, 262, 380, 262, 396, "#a9744a", 6);
  const scarf = twin ? "#2ec4b6" : "#e84a5f";
  rr(c, 258, 362, 20, 9, 4); c.fillStyle = scarf; c.fill();
  rr(c, 270, 368, 9, 18, 4); c.fillStyle = scarf; c.fill();
  // Crowd silhouettes
  for (const [x, col] of [[36, "#ffd166"], [238, "#9be7ff"], [382, "#ff8fa3"]]) {
    circle(c, x, 382, 9, "#f2c9a4");
    rr(c, x - 12, 390, 24, 30, 9); c.fillStyle = col; c.fill();
  }
}

export const PAINTERS = {
  harbor: drawHarbor,
  market: drawMarket,
  cabin: drawCabin,
  observatory: drawObservatory,
  bookshop: drawBookshop,
  festival: drawFestival,
};
