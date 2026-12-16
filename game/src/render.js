// render.js — draws the whole frame: header with the remaining counter and
// timer, the two postcard panels with found markers, the found-list chips,
// buttons, title screen with all six postcards, and end-of-scene overlays.

import { SCENES, PANEL_W, PANEL_H } from "./config.js";
import { PAINTERS } from "./scenes.js";
import { rr, circle, ellipse, poly, line, glow, sparkle, text } from "./paint.js";

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const PANEL_L = { x: 24, y: 106, w: PANEL_W, h: PANEL_H };
export const PANEL_R = { x: 696, y: 106, w: PANEL_W, h: PANEL_H };

const INK = "#f7ead2";
const DIM = "#c9b8d9";
const GOLD = "#ffd166";

export function buttonsFor(state) {
  const y = 648, h = 48;
  if (state.mode === "title") {
    return [{ id: "start", label: "▶  Start hunting", x: 490, y: 612, w: 300, h: 56, primary: true }];
  }
  if (state.mode === "complete") {
    const last = state.sceneIndex >= SCENES.length - 1;
    return [
      { id: last ? "again" : "next", label: last ? "↻  Play the album again" : "Next postcard  →", x: 440, y: 470, w: 400, h: 56, primary: true },
      { id: "replay", label: "Replay this scene", x: 440, y: 538, w: 192, h: 48 },
      { id: "scenes", label: "All postcards", x: 648, y: 538, w: 192, h: 48 },
    ];
  }
  if (state.mode === "failed") {
    return [
      { id: "replay", label: "↻  Try this postcard again", x: 440, y: 470, w: 400, h: 56, primary: true },
      { id: "scenes", label: "All postcards", x: 540, y: 538, w: 200, h: 48 },
    ];
  }
  return [
    { id: "hint", label: `💡 Hint (${state.hintsLeft})`, x: 24, y, w: 176, h, enabled: state.hintsLeft > 0 },
    { id: "restart", label: "↻ Restart scene", x: 216, y, w: 216, h },
    { id: "scenes", label: "▦ All postcards", x: 448, y, w: 216, h },
    { id: "help", label: "? How to play", x: 680, y, w: 196, h },
    { id: "lens", label: state.lensOn ? "🔍 Lens on (Z)" : "🔍 Lens off (Z)", x: 892, y, w: 196, h },
    { id: "sound", label: state.muted ? "🔇 Off (M)" : "🔊 On (M)", x: 1104, y, w: 72, h },
  ];
}

function panel(c, rect, scene, twin, label) {
  c.save();
  rr(c, rect.x - 6, rect.y - 6, rect.w + 12, rect.h + 12, 18);
  c.fillStyle = "#fff6e3"; c.fill();
  c.shadowColor = "rgba(0,0,0,0.45)"; c.shadowBlur = 24; c.shadowOffsetY = 8;
  rr(c, rect.x, rect.y, rect.w, rect.h, 12); c.fillStyle = "#222"; c.fill();
  c.shadowColor = "transparent";
  rr(c, rect.x, rect.y, rect.w, rect.h, 12); c.clip();
  c.translate(rect.x, rect.y);
  PAINTERS[scene.id](c, twin);
  c.restore();
  // Postcard caption tab
  rr(c, rect.x + 14, rect.y + rect.h - 34, twin ? 118 : 132, 24, 12);
  c.fillStyle = "rgba(23,16,40,0.82)"; c.fill();
  text(c, label, rect.x + 14 + (twin ? 59 : 66), rect.y + rect.h - 21, 14, INK, "center", 700, "system-ui, sans-serif");
}

function markers(c, rect, state) {
  const scene = state.scene;
  scene.diffs.forEach((d, i) => {
    if (!state.found[i]) return;
    const age = state.now - (state.foundAt[i] || 0);
    const pop = age < 0.45 ? 1 + Math.sin((age / 0.45) * Math.PI) * 0.35 : 1;
    const x = rect.x + d.x, y = rect.y + d.y, r = Math.max(24, d.r * 0.95) * pop;
    glow(c, x, y, r * 1.7, GOLD, 0.35);
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
    c.strokeStyle = "rgba(23,16,40,0.85)"; c.lineWidth = 7; c.stroke();
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
    c.strokeStyle = GOLD; c.lineWidth = 4; c.stroke();
    // Check badge
    const bx = x + r * 0.72, by = y - r * 0.72;
    circle(c, bx, by, 13, "#2ec46e");
    c.strokeStyle = "#ffffff"; c.lineWidth = 3.4; c.lineCap = "round";
    c.beginPath(); c.moveTo(bx - 6, by); c.lineTo(bx - 1.5, by + 5); c.lineTo(bx + 7, by - 5.5); c.stroke();
  });
  // Hint pulse on the hinted difference (both panels)
  if (state.hintDiff >= 0 && state.now < state.hintUntil) {
    const d = scene.diffs[state.hintDiff];
    const phase = (state.now * 1.6) % 1;
    const x = rect.x + d.x, y = rect.y + d.y;
    c.beginPath(); c.arc(x, y, 26 + phase * 44, 0, Math.PI * 2);
    c.strokeStyle = `rgba(155,231,255,${0.95 - phase * 0.8})`; c.lineWidth = 5; c.stroke();
    sparkle(c, x, y - 44, 11, "#9be7ff");
  }
  // Mistake flash
  if (state.lastMistake && state.now - state.lastMistake.at < 0.7) {
    const m = state.lastMistake;
    const x = rect.x + m.x, y = rect.y + m.y;
    const a = 1 - (state.now - m.at) / 0.7;
    c.save(); c.globalAlpha = a;
    line(c, x - 15, y - 15, x + 15, y + 15, "#ff5a6e", 6);
    line(c, x + 15, y - 15, x - 15, y + 15, "#ff5a6e", 6);
    c.restore();
  }
  // Keyboard cursor, mirrored on both panels
  if (state.mode === "play" && state.cursor.visible) {
    const x = rect.x + state.cursor.x, y = rect.y + state.cursor.y;
    c.beginPath(); c.arc(x, y, 21, 0, Math.PI * 2);
    c.strokeStyle = "rgba(255,255,255,0.95)"; c.lineWidth = 3; c.stroke();
    c.beginPath(); c.arc(x, y, 21, 0, Math.PI * 2);
    c.setLineDash([6, 7]); c.strokeStyle = "#171028"; c.lineWidth = 1.6; c.stroke(); c.setLineDash([]);
    circle(c, x, y, 3, "#ffffff");
  }
}

function magnifier(c, rect, state, twin) {
  // 2x lens mirrored on BOTH postcards, so the zoomed original and the
  // zoomed twin can be compared pixel for pixel under one hover.
  if (!state.lensOn || !state.hover || state.mode !== "play" || state.help) return;
  const { x: hx, y: hy } = state.hover;
  const cx = rect.x + hx, cy = rect.y + hy, R = 82, Z = 2;
  c.save();
  c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.clip();
  c.fillStyle = "#222"; c.fillRect(cx - R, cy - R, R * 2, R * 2);
  c.translate(cx, cy); c.scale(Z, Z); c.translate(-hx, -hy);
  PAINTERS[state.scene.id](c, twin);
  c.restore();
  c.save();
  c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2);
  c.strokeStyle = "rgba(23,16,40,0.9)"; c.lineWidth = 10; c.stroke();
  c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2);
  c.strokeStyle = GOLD; c.lineWidth = 4; c.stroke();
  // Handle
  const a = Math.PI * 0.25;
  line(c, cx + Math.cos(a) * (R - 2), cy + Math.sin(a) * (R - 2),
       cx + Math.cos(a) * (R + 34), cy + Math.sin(a) * (R + 34), GOLD, 13);
  circle(c, cx, cy, 3.5, "rgba(255,255,255,0.95)");
  c.restore();
}

function header(c, state) {
  const scene = state.scene;
  text(c, "TWIN POSTCARDS", 24, 34, 30, INK, "left", 800, "Georgia, serif");
  text(c, `${scene.place} — ${scene.name}`, 24, 66, 19, scene.accent, "left", 700, "system-ui, sans-serif");
  // Centre counter: the number the whole game is about
  const left = scene.diffs.length - state.foundCount;
  rr(c, 512, 10, 256, 76, 18); c.fillStyle = "rgba(255,246,227,0.10)"; c.fill();
  c.strokeStyle = "rgba(255,209,102,0.55)"; c.lineWidth = 2; rr(c, 512, 10, 256, 76, 18); c.stroke();
  text(c, String(left), 600, 48, 56, left === 0 ? "#8affc1" : GOLD, "center", 900, "system-ui, sans-serif");
  text(c, left === 1 ? "DIFFERENCE\nLEFT" : "DIFFERENCES\nLEFT", 672, 48, 16, INK, "left", 800, "system-ui, sans-serif");
  // Score / combo / timer (right)
  text(c, `SCORE  ${state.score.toLocaleString("en-US")}`, 1256, 30, 23, INK, "right", 800, "system-ui, sans-serif");
  const comboTxt = state.combo > 1 ? `COMBO ×${state.combo}  🔥` : `Best ${state.best.toLocaleString("en-US")}`;
  text(c, comboTxt, 1256, 60, 17, state.combo > 1 ? "#ffb36b" : DIM, "right", 700, "system-ui, sans-serif");
  // Timer bar
  const frac = Math.max(0, state.timeLeft / scene.time);
  rr(c, 24, 90, 1232, 10, 5); c.fillStyle = "rgba(255,255,255,0.14)"; c.fill();
  const urgent = state.timeLeft <= 30 && state.mode === "play";
  const col = urgent ? (Math.sin(state.now * 8) > 0 ? "#ff5a6e" : "#ff9e6b") : scene.accent;
  if (frac > 0) { rr(c, 24, 90, Math.max(12, 1232 * frac), 10, 5); c.fillStyle = col; c.fill(); }
  const mm = Math.floor(Math.max(0, state.timeLeft) / 60);
  const ss = Math.floor(Math.max(0, state.timeLeft) % 60);
  rr(c, 596, 82, 88, 26, 13); c.fillStyle = "#171028"; c.fill();
  text(c, `⏱ ${mm}:${String(ss).padStart(2, "0")}`, 640, 96, 17, urgent ? "#ff8fa3" : INK, "center", 800, "system-ui, sans-serif");
}

function centreColumn(c, state) {
  const scene = state.scene;
  const cx = 640;
  circle(c, cx, 192, 32, "#fff6e3");
  text(c, "vs", cx, 194, 25, "#5c2a52", "center", 800, "Georgia, serif");
  // Progress pips, one per difference
  const n = scene.diffs.length;
  const y0 = 248;
  for (let i = 0; i < n; i++) {
    const y = y0 + i * Math.min(25, 252 / n);
    if (state.found[i]) {
      circle(c, cx, y, 10, "#2ec46e");
      c.strokeStyle = "#fff"; c.lineWidth = 2.6; c.lineCap = "round";
      c.beginPath(); c.moveTo(cx - 4.5, y); c.lineTo(cx - 1, y + 4); c.lineTo(cx + 5.5, y - 4.5); c.stroke();
    } else {
      c.beginPath(); c.arc(cx, y, 10, 0, Math.PI * 2);
      c.strokeStyle = "rgba(255,246,227,0.5)"; c.lineWidth = 2.4; c.stroke();
      text(c, "?", cx, y + 1, 13, DIM, "center", 800, "system-ui, sans-serif");
    }
  }
  text(c, scene.blurb, cx, 512, 0, INK); // (blurb lives in the message line)
}

function bottom(c, state) {
  const scene = state.scene;
  // Message line
  if (state.message) {
    const fresh = state.now - state.messageAt < 2.6;
    text(c, state.message, 640, 552, 21, fresh ? GOLD : DIM, "center", 700, "system-ui, sans-serif");
  }
  // Found-list chips
  const n = scene.diffs.length;
  const gap = 8;
  const w = Math.min(172, (1232 - gap * (n - 1)) / n);
  const totalW = w * n + gap * (n - 1);
  let x = 640 - totalW / 2;
  scene.diffs.forEach((d, i) => {
    const found = state.found[i];
    rr(c, x, 574, w, 40, 12);
    c.fillStyle = found ? "rgba(46,196,110,0.22)" : "rgba(255,246,227,0.07)"; c.fill();
    c.strokeStyle = found ? "#2ec46e" : "rgba(255,246,227,0.25)"; c.lineWidth = 1.8;
    rr(c, x, 574, w, 40, 12); c.stroke();
    const label = found ? `✓ ${d.label}` : "· · ·";
    text(c, label, x + w / 2, 595, w < 100 ? 11.5 : w < 130 ? 13 : 15.5, found ? "#b8ffd2" : DIM, "center", 700, "system-ui, sans-serif");
    x += w + gap;
  });
  drawButtons(c, state);
  text(c, "Click either postcard · Hover = 2× magnifier (Z) · Arrows + Enter cursor · H hint · R restart · M mute",
       640, 712, 13.5, "rgba(201,184,217,0.75)", "center", 600, "system-ui, sans-serif");
}

export function drawButtons(c, state) {
  for (const b of buttonsFor(state)) {
    const enabled = b.enabled !== false;
    rr(c, b.x, b.y, b.w, b.h, 14);
    c.fillStyle = b.primary ? GOLD : "rgba(255,246,227,0.10)"; c.fill();
    c.strokeStyle = b.primary ? "#fff3cf" : "rgba(255,246,227,0.35)"; c.lineWidth = 2;
    rr(c, b.x, b.y, b.w, b.h, 14); c.stroke();
    text(c, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, b.primary ? 22 : 18,
         b.primary ? "#3a2410" : (enabled ? INK : DIM), "center", 800, "system-ui, sans-serif");
  }
}

function overlayCard(c, state, title, lines, accent) {
  c.fillStyle = "rgba(15,10,32,0.72)"; c.fillRect(0, 0, VIEW_W, VIEW_H);
  rr(c, 360, 150, 560, 452, 26); c.fillStyle = "#fff6e3"; c.fill();
  c.strokeStyle = accent; c.lineWidth = 5; rr(c, 360, 150, 560, 452, 26); c.stroke();
  // Stamp corner, postcard-style
  rr(c, 812, 172, 82, 98, 6); c.fillStyle = accent; c.fill();
  c.strokeStyle = "#fff6e3"; c.lineWidth = 3; c.setLineDash([5, 5]);
  rr(c, 818, 178, 70, 86, 4); c.stroke(); c.setLineDash([]);
  sparkle(c, 853, 212, 17, "#fff6e3");
  text(c, "TWIN\nPOST", 853, 246, 13, "#fff6e3", "center", 800, "system-ui, sans-serif");
  text(c, title, 640, 222, 40, "#33204a", "center", 800, "Georgia, serif");
  let y = 282;
  for (const [str, size, col, weight] of lines) {
    text(c, str, 640, y, size, col, "center", weight || 600, "system-ui, sans-serif");
    y += size + 16;
  }
  drawButtons(c, state);
}

function titleScreen(c, state) {
  text(c, "TWIN POSTCARDS", 640, 74, 64, INK, "center", 800, "Georgia, serif");
  text(c, state.sceneStars && state.sceneStars.some((s) => s > 0) ? `Spot the difference — six postcards, 57 differences · ★ ${state.sceneStars.reduce((a, b) => a + b, 0)}/18 stars collected` : "Spot the difference — six postcards, 57 differences, each twin not quite identical.",
       640, 122, 21, DIM, "center", 600, "system-ui, sans-serif");
  // Six postcard thumbnails (real painted scenes, twin versions)
  SCENES.forEach((scene, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 90 + col * 386, y = 156 + row * 218, w = 352, h = 168;
    const locked = i > state.unlocked;
    c.save();
    rr(c, x - 5, y - 5, w + 10, h + 44, 14); c.fillStyle = "#fff6e3"; c.fill();
    rr(c, x, y, w, h, 9); c.clip();
    c.translate(x, y); c.scale(w / PANEL_W, h / PANEL_H);
    PAINTERS[scene.id](c, i % 2 === 1);
    c.restore();
    if (locked) {
      rr(c, x, y, w, h, 9); c.fillStyle = "rgba(20,14,40,0.55)"; c.fill();
      text(c, "🔒", x + w / 2, y + h / 2, 34, INK);
    }
    const done = state.sceneScores[i] != null;
    const st = state.sceneStars ? state.sceneStars[i] : 0;
    text(c, `${i + 1}. ${scene.name}`, x + 12, y + h + 20, 18, "#33204a", "left", 800, "system-ui, sans-serif");
    text(c, done ? `${"★".repeat(st)}${"☆".repeat(3 - st)}  ✓ ${state.sceneScores[i].toLocaleString("en-US")}` : `${scene.diffs.length} differences`,
         x + w - 12, y + h + 20, 16, done ? "#b97e14" : "#7a6a8e", "right", 700, "system-ui, sans-serif");
  });
  drawButtons(c, state);
  text(c, "Click a postcard to play it · Find every difference before the timer ends · Wrong clicks cost 5 seconds",
       640, 696, 15, DIM, "center", 600, "system-ui, sans-serif");
}

function helpOverlay(c) {
  c.fillStyle = "rgba(15,10,32,0.78)"; c.fillRect(0, 0, VIEW_W, VIEW_H);
  rr(c, 340, 130, 600, 460, 26); c.fillStyle = "#fff6e3"; c.fill();
  text(c, "How to play", 640, 182, 38, "#33204a", "center", 800, "Georgia, serif");
  const lines = [
    "Each postcard has a twin. Somewhere between the",
    "ORIGINAL and the TWIN, a handful of things changed:",
    "a colour swapped, an object missing, a sign rewritten.",
    "",
    "🖱  Click a difference on either postcard to mark it.",
    "⌨  Or steer the mirrored cursor with the arrow keys",
    "      and press Enter — it shows on both panels at once.",
    "💡  Hints pulse around one unfound difference (−40 pts).",
    "⏱  A wrong click costs 5 seconds and breaks your combo.",
    "🔥  Quick finds in a row build a combo worth extra points.",
    "🔍  Hover for a 2× magnifier mirrored on both twins (Z toggles).",
    "★  Stars rate mistakes, hints and time left — replay to earn 3.",
    "",
    "Clear all six postcards to complete the album.",
  ];
  let y = 236;
  for (const s of lines) { text(c, s, 400, y, 19, "#4a3862", "left", 600, "system-ui, sans-serif"); y += 29; }
  text(c, "Click anywhere or press Esc to close", 640, 556, 16, "#7a6a8e", "center", 700, "system-ui, sans-serif");
}

export function draw(c, state) {
  // Backdrop: deep plum with a soft vignette and drifting sparkles
  const g = c.createRadialGradient(640, 330, 220, 640, 360, 920);
  g.addColorStop(0, "#2e2150"); g.addColorStop(1, "#17102c");
  c.fillStyle = g; c.fillRect(0, 0, VIEW_W, VIEW_H);
  for (let i = 0; i < 26; i++) {
    const x = (i * 173) % VIEW_W, y = (i * 97) % VIEW_H;
    const tw = 0.25 + 0.55 * Math.abs(Math.sin(state.now * 0.9 + i * 1.7));
    c.save(); c.globalAlpha = tw * 0.5;
    sparkle(c, x, y, 5, "#ffe9a0"); c.restore();
  }

  if (state.mode === "title") { titleScreen(c, state); return; }

  header(c, state);
  panel(c, PANEL_L, state.scene, false, "✉ ORIGINAL");
  panel(c, PANEL_R, state.scene, true, "✉ TWIN");
  markers(c, PANEL_L, state);
  markers(c, PANEL_R, state);
  magnifier(c, PANEL_L, state, false);
  magnifier(c, PANEL_R, state, true);
  centreColumn(c, state);
  bottom(c, state);

  if (state.mode === "complete") {
    const last = state.sceneIndex >= SCENES.length - 1;
    const earned = state.lastStars || 1;
    const stars = "★".repeat(earned) + "☆".repeat(3 - earned);
    const totalStars = state.sceneStars.reduce((a, b) => a + b, 0);
    const grade = totalStars >= 17 ? "S" : totalStars >= 14 ? "A" : totalStars >= 11 ? "B" : totalStars >= 8 ? "C" : "D";
    const badges = [state.maxCombo >= 3 ? "🔥 Combo ×3" : null, state.mistakes === 0 ? "🎯 Flawless" : null, totalStars >= 12 ? "⭐ Star collector" : null, last ? "🏆 Album complete" : null].filter(Boolean).join("   ");
    overlayCard(c, state, last ? "Album complete! 🎉" : "Postcard solved! ✉", [
      [stars, 40, "#e8a93c", 800],
      [`${state.scene.name} — all ${state.scene.diffs.length} differences found`, 21, "#4a3862", 700],
      [`Time bonus +${state.lastTimeBonus} · Mistakes ${state.mistakes} · Hints used ${state.hintsUsed}`, 18, "#7a6a8e"],
      [`Score  ${state.score.toLocaleString("en-US")}`, 30, "#33204a", 900],
      [last ? `Album grade ${grade} · ★ ${totalStars}/18 — every twin caught. Beautiful eyes.` : `★ ${totalStars}/18 so far — the next postcard is already in the mail…`, 17, "#7a6a8e"],
      ...(badges ? [[badges, 16, "#b97e14", 800]] : []),
    ], state.scene.accent);
  } else if (state.mode === "failed") {
    const left = state.scene.diffs.length - state.foundCount;
    overlayCard(c, state, "Out of time ⏱", [
      [`${left} difference${left === 1 ? "" : "s"} still hiding in ${state.scene.name}.`, 21, "#4a3862", 700],
      ["The twin keeps its secrets… this time.", 18, "#7a6a8e"],
      [`Found ${state.foundCount}/${state.scene.diffs.length} · Score ${state.score.toLocaleString("en-US")}`, 24, "#33204a", 800],
      ["Tip: scan in a grid — sky, middle, foreground —", 17, "#7a6a8e"],
      ["and compare the same corner on both postcards.", 17, "#7a6a8e"],
    ], "#ff8fa3");
  }
  if (state.help) helpOverlay(c);
  void ellipse; void poly;
}
