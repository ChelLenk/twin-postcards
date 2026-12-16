// main.js — Twin Postcards game flow: scene state, timer, scoring, combo,
// hints, mouse + mirrored keyboard cursor, and the six-postcard album.

import { SCENES, SCORE, PANEL_W, PANEL_H } from "./config.js";
import { draw, buttonsFor, PANEL_L, PANEL_R, VIEW_W, VIEW_H } from "./render.js";
import { sfx, setMuted, isMuted } from "./audio.js";
import { applyShot } from "./shots.js";

const canvas = document.getElementById("game");
const statusEl = document.getElementById("status");
const ctx = canvas.getContext("2d");

function loadBest() {
  try { return Number(localStorage.getItem("twin-postcards-best") || 0) || 0; } catch { return 0; }
}
function saveBest(v) {
  try { localStorage.setItem("twin-postcards-best", String(v)); } catch { /* hosted copy may block storage */ }
}

const state = {
  mode: "title",
  sceneIndex: 0,
  scene: SCENES[0],
  found: [],
  foundAt: [],
  foundCount: 0,
  timeLeft: SCENES[0].time,
  score: 0,
  scoreAtSceneStart: 0,
  combo: 0,
  lastFindAt: -99,
  hintsLeft: 3,
  hintsUsed: 0,
  mistakes: 0,
  message: "",
  messageAt: 0,
  hintDiff: -1,
  hintUntil: 0,
  lastMistake: null,
  lastTimeBonus: 0,
  cursor: { x: PANEL_W / 2, y: PANEL_H / 2, visible: false },
  unlocked: 0,
  sceneScores: SCENES.map(() => null),
  sceneStars: SCENES.map(() => 0),
  hover: null,
  lensOn: true,
  maxCombo: 0,
  best: loadBest(),
  muted: false,
  help: false,
  now: 0,
  shotMode: false,
};

function say(msg) {
  state.message = msg;
  state.messageAt = state.now;
  if (statusEl) statusEl.textContent = msg;
}

function startScene(index, opts = {}) {
  state.sceneIndex = index;
  state.scene = SCENES[index];
  state.mode = "play";
  state.found = state.scene.diffs.map(() => false);
  state.foundAt = state.scene.diffs.map(() => 0);
  state.foundCount = 0;
  state.timeLeft = state.scene.time;
  state.combo = 0;
  state.hintsLeft = state.scene.hints;
  state.hintsUsed = 0;
  state.mistakes = 0;
  state.hintDiff = -1;
  state.lastMistake = null;
  state.help = false;
  if (!opts.keepScore) state.scoreAtSceneStart = state.score;
  say(`${state.scene.name}: ${state.scene.blurb}`);
}

export function starsFor(state) {
  // 3 stars: clean and quick. Mistakes, hints and a drained clock each
  // cost ground, so a replay always has something to win back.
  let points = 3;
  if (state.mistakes > 0) points -= state.mistakes <= 3 ? 0.5 : 1;
  if (state.hintsUsed > 0) points -= state.hintsUsed === 1 ? 0.5 : 1;
  if (state.timeLeft / state.scene.time < 0.18) points -= 0.5;
  return Math.max(1, Math.min(3, Math.round(points)));
}

function completeScene() {
  state.lastTimeBonus = Math.round(state.timeLeft) * SCORE.timeBonusPerSecond;
  state.lastStars = starsFor(state);
  state.sceneStars[state.sceneIndex] = Math.max(state.sceneStars[state.sceneIndex], state.lastStars);
  state.score += state.lastTimeBonus;
  state.mode = "complete";
  state.sceneScores[state.sceneIndex] = state.score - state.scoreAtSceneStart;
  state.unlocked = Math.max(state.unlocked, Math.min(SCENES.length - 1, state.sceneIndex + 1));
  if (state.score > state.best) { state.best = state.score; saveBest(state.best); }
  sfx.complete();
  say(`Postcard solved! Time bonus +${state.lastTimeBonus}.`);
}

function guess(px, py) {
  if (state.mode !== "play" || state.help) return;
  const diffs = state.scene.diffs;
  let best = -1, bestDist = Infinity;
  diffs.forEach((d, i) => {
    const dist = Math.hypot(px - d.x, py - d.y);
    if (dist < bestDist) { bestDist = dist; best = i; }
  });
  const d = diffs[best];
  if (bestDist <= Math.max(d.r + 8, 34)) {
    if (state.found[best]) { say(`Already marked: ${d.label}. Keep hunting!`); return; }
    state.found[best] = true;
    state.foundAt[best] = state.now;
    state.foundCount++;
    state.combo = state.now - state.lastFindAt <= 9 ? state.combo + 1 : 1;
    state.maxCombo = Math.max(state.maxCombo, state.combo);
    state.lastFindAt = state.now;
    const gained = SCORE.find + (state.combo - 1) * SCORE.comboStep;
    state.score += gained;
    if (state.hintDiff === best) state.hintDiff = -1;
    sfx.find(state.combo);
    const left = diffs.length - state.foundCount;
    if (left === 0) { completeScene(); return; }
    say(`✓ ${d.label}  +${gained}${state.combo > 1 ? `  (combo ×${state.combo})` : ""} — ${left} to go!`);
  } else {
    state.mistakes++;
    state.combo = 0;
    state.timeLeft = Math.max(0, state.timeLeft - SCORE.mistakeSeconds);
    state.lastMistake = { x: px, y: py, at: state.now };
    sfx.mistake();
    say(`Not there — that pair matches. −${SCORE.mistakeSeconds} seconds.`);
    if (state.timeLeft <= 0) failScene();
  }
}

function failScene() {
  state.mode = "failed";
  state.hintDiff = -1;
  sfx.fail();
  say("Out of time.");
}

function useHint() {
  if (state.mode !== "play" || state.hintsLeft <= 0) return;
  const open = state.scene.diffs.map((d, i) => i).filter((i) => !state.found[i]);
  if (!open.length) return;
  state.hintDiff = open[Math.floor(Math.random() * open.length)];
  state.hintUntil = state.now + 2.6;
  state.hintsLeft--;
  state.hintsUsed++;
  state.score = Math.max(0, state.score - SCORE.hintCost);
  sfx.hint();
  say(`💡 Watch the blue pulse — something there changed. (−${SCORE.hintCost} pts)`);
}

function handleButton(id) {
  sfx.select();
  if (id === "start") { state.score = 0; state.scoreAtSceneStart = 0; startScene(0); }
  else if (id === "next") startScene(Math.min(SCENES.length - 1, state.sceneIndex + 1));
  else if (id === "again") { state.score = 0; state.scoreAtSceneStart = 0; startScene(0); }
  else if (id === "replay" || id === "restart") {
    state.score = state.scoreAtSceneStart;
    startScene(state.sceneIndex, { keepScore: true });
  } else if (id === "scenes") { state.mode = "title"; state.help = false; }
  else if (id === "hint") useHint();
  else if (id === "lens") { state.lensOn = !state.lensOn; say(state.lensOn ? "🔍 Magnifier on — hover either postcard to zoom both twins." : "Magnifier off."); }
  else if (id === "help") state.help = !state.help;
  else if (id === "sound") { state.muted = !state.muted; setMuted(state.muted); }
}

// ---- Input: map screen pixels into the 1280x720 view ----
let viewScale = 1, viewOX = 0, viewOY = 0;
function resize() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  viewScale = Math.min(canvas.width / VIEW_W, canvas.height / VIEW_H);
  viewOX = (canvas.width - VIEW_W * viewScale) / 2;
  viewOY = (canvas.height - VIEW_H * viewScale) / 2;
}
window.addEventListener("resize", resize);
resize();

function toView(ev) {
  const rect = canvas.getBoundingClientRect();
  const px = (ev.clientX - rect.left) * (canvas.width / rect.width);
  const py = (ev.clientY - rect.top) * (canvas.height / rect.height);
  return { x: (px - viewOX) / viewScale, y: (py - viewOY) / viewScale };
}

canvas.addEventListener("pointermove", (ev) => {
  const p = toView(ev);
  state.hover = null;
  if (state.mode !== "play") return;
  for (const rect of [PANEL_L, PANEL_R]) {
    if (p.x >= rect.x && p.x <= rect.x + rect.w && p.y >= rect.y && p.y <= rect.y + rect.h) {
      state.hover = { x: p.x - rect.x, y: p.y - rect.y };
    }
  }
});
canvas.addEventListener("pointerleave", () => { state.hover = null; });

canvas.addEventListener("pointerdown", (ev) => {
  const p = toView(ev);
  if (state.help) { state.help = false; return; }
  for (const b of buttonsFor(state)) {
    if (b.enabled !== false && p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) {
      handleButton(b.id);
      return;
    }
  }
  if (state.mode === "title") {
    SCENES.forEach((scene, i) => {
      const col = i % 3, row = Math.floor(i / 3);
      const x = 90 + col * 386, y = 156 + row * 218;
      if (p.x >= x && p.x <= x + 352 && p.y >= y && p.y <= y + 212 && i <= state.unlocked) {
        state.score = 0; state.scoreAtSceneStart = 0;
        startScene(i);
      }
    });
    return;
  }
  if (state.mode !== "play") return;
  for (const rect of [PANEL_L, PANEL_R]) {
    if (p.x >= rect.x && p.x <= rect.x + rect.w && p.y >= rect.y && p.y <= rect.y + rect.h) {
      state.cursor = { x: p.x - rect.x, y: p.y - rect.y, visible: state.cursor.visible };
      guess(p.x - rect.x, p.y - rect.y);
      return;
    }
  }
});

window.addEventListener("keydown", (ev) => {
  const key = ev.key.toLowerCase();
  if (key === "escape") {
    if (state.help) state.help = false;
    else if (state.mode === "play") state.mode = "title";
    return;
  }
  if (state.mode === "title") {
    const n = Number(key);
    if (n >= 1 && n <= SCENES.length && n - 1 <= state.unlocked) {
      state.score = 0; state.scoreAtSceneStart = 0; startScene(n - 1);
    } else if (key === "enter" || key === " ") handleButton("start");
    return;
  }
  if (state.mode !== "play") {
    if (key === "enter" || key === " ") {
      const primary = buttonsFor(state).find((b) => b.primary);
      if (primary) handleButton(primary.id);
    }
    return;
  }
  const step = ev.shiftKey ? 4 : 16;
  const cur = state.cursor;
  if (key === "arrowleft" || key === "a") { cur.x = Math.max(0, cur.x - step); cur.visible = true; ev.preventDefault(); }
  else if (key === "arrowright" || key === "d") { cur.x = Math.min(PANEL_W, cur.x + step); cur.visible = true; ev.preventDefault(); }
  else if (key === "arrowup" || key === "w") { cur.y = Math.max(0, cur.y - step); cur.visible = true; ev.preventDefault(); }
  else if (key === "arrowdown" || key === "s") { cur.y = Math.min(PANEL_H, cur.y + step); cur.visible = true; ev.preventDefault(); }
  else if (key === "enter" || key === " ") { cur.visible = true; guess(cur.x, cur.y); ev.preventDefault(); }
  else if (key === "h") useHint();
  else if (key === "z") handleButton("lens");
  else if (key === "r") handleButton("restart");
  else if (key === "m") handleButton("sound");
});

// ---- Screenshot poses + main loop ----
const params = new URLSearchParams(location.search);
const shot = params.get("shot");
if (shot) applyShot(state, shot, startScene);

let lastTs = performance.now();
let lastWholeSecond = Math.ceil(state.timeLeft);
function frame(ts) {
  const dt = Math.min(0.1, (ts - lastTs) / 1000);
  lastTs = ts;
  state.now += dt;
  if (state.mode === "play" && !state.shotMode && !state.help) {
    state.timeLeft -= dt;
    if (state.combo > 0 && state.now - state.lastFindAt > 9) state.combo = 0;
    const whole = Math.ceil(state.timeLeft);
    if (whole !== lastWholeSecond) {
      lastWholeSecond = whole;
      if (whole <= 10 && whole > 0) sfx.tick();
    }
    if (state.timeLeft <= 0) { state.timeLeft = 0; failScene(); }
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = "#120c24";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(viewScale, 0, 0, viewScale, viewOX, viewOY);
  draw(ctx, state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
void isMuted;
