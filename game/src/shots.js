// shots.js — posed real game states for screenshots (?shot=cover|harbor|
// bookshop|title): the same state the game itself reaches mid-hunt, with
// markers on found differences, several still unfound, and the counter up.

export function applyShot(state, shot, startScene) {
  state.shotMode = true;
  if (shot === "title") {
    state.mode = "title";
    state.unlocked = 5;
    state.sceneScores = [1240, 1480, 1620, null, null, null];
    state.sceneStars = [3, 2, 3, 0, 0, 0];
    return;
  }
  const poses = {
    // Cover: the Night Market, four found, four to go, hint pulsing on the cat.
    cover: { scene: 1, found: [0, 2, 4, 5], score: 1450, combo: 3, timeLeft: 107, hintsLeft: 2, hintDiff: 3,
             message: "✓ Shop sign — the moon became a star. 4 to go!" },
    harbor: { scene: 0, found: [0, 2, 5], score: 620, combo: 2, timeLeft: 122, hintsLeft: 3, hintDiff: -1,
              message: "✓ Cottage window — someone turned the light out." },
    bookshop: { scene: 4, found: [0, 1, 4, 5, 8], score: 2980, combo: 4, timeLeft: 158, hintsLeft: 2, hintDiff: -1,
                message: "✓ Book on ladder — combo ×4, keep scanning!" },
    festival: { scene: 5, found: [0, 1, 3, 5, 8, 10], score: 4310, combo: 5, timeLeft: 171, hintsLeft: 1, hintDiff: 6,
                message: "✓ Ticket price — 6 differences still hiding." },
  };
  const pose = poses[shot] || poses.cover;
  startScene(pose.scene, { keepScore: true });
  state.score = pose.score;
  state.combo = pose.combo;
  state.timeLeft = pose.timeLeft;
  state.hintsLeft = pose.hintsLeft;
  state.hintsUsed = state.scene.hints - pose.hintsLeft;
  pose.found.forEach((i, k) => {
    state.found[i] = true;
    state.foundAt[i] = state.now - 2 - k; // settled markers, no pop mid-shot
  });
  state.foundCount = pose.found.length;
  state.message = pose.message;
  state.messageAt = state.now;
  state.cursor = { x: 300, y: 210, visible: shot === "harbor" };
  state.hover = { x: 300, y: 210 }; // mirrored 2x magnifier on both twins
  state.maxCombo = pose.combo;
  if (pose.hintDiff >= 0) {
    state.hintDiff = pose.hintDiff;
    state.hintUntil = state.now + 999; // pulse holds for the screenshot
  }
}
