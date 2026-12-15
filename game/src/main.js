// Spot the Difference — Lantern Market.
// Three original hand-drawn scenes; find every difference before time runs
// out. Wrong clicks cost three seconds, hints pulse one spot for a moment,
// and a streak of finds without a miss pays bonus points.

import { LEVELS } from "./differences.js";
import { drawPanel } from "./renderer.js";
import { onPanelClick, onGameKeys } from "./input.js";
import { playFound, playMiss, playHint, playWin, playLose, setMuted, isMuted } from "./audio.js";
import { PANEL_W, PANEL_H } from "./scenes.js";

const canvasA = document.getElementById("panel-a");
const canvasB = document.getElementById("panel-b");
const ctxA = canvasA.getContext("2d");
const ctxB = canvasB.getContext("2d");
const el = {
  levelName: document.getElementById("level-name"),
  counter: document.getElementById("counter"),
  timerBar: document.getElementById("timer-bar"),
  timerText: document.getElementById("timer-text"),
  score: document.getElementById("score"),
  message: document.getElementById("message"),
  tabs: document.getElementById("level-tabs"),
  banner: document.getElementById("banner"),
  bannerTitle: document.getElementById("banner-title"),
  bannerText: document.getElementById("banner-text"),
  nextBtn: document.getElementById("next-btn"),
  hintBtn: document.getElementById("hint-btn"),
  restartBtn: document.getElementById("restart-btn"),
  soundBtn: document.getElementById("sound-btn"),
};

// Screenshot mode (?shot=play&level=2&found=3) freezes the clock and
// pre-marks finds, so a maker can photograph real mid-game states.
const params = new URLSearchParams(location.search);
const shotMode = params.has("shot");

const state = {
  levelIndex: 0,
  foundAt: new Map(),
  score: 0,
  combo: 0,
  bestCombo: 0,
  hintsLeft: 3,
  timeLeft: LEVELS[0].timeSec,
  status: "playing", // playing | won | lost
  miss: null,
  hintId: null,
  hintUntil: 0,
  completed: new Set(),
  lastTick: null,
};

function level() {
  return LEVELS[state.levelIndex];
}

function remaining() {
  return level().differences.length - state.foundAt.size;
}

function setMessage(text) {
  el.message.textContent = text;
}

function buildTabs() {
  el.tabs.innerHTML = "";
  LEVELS.forEach((lvl, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = `${i + 1}. ${lvl.title}`;
    btn.setAttribute("aria-pressed", String(i === state.levelIndex));
    btn.classList.toggle("done", state.completed.has(lvl.id));
    btn.addEventListener("click", () => loadLevel(i));
    el.tabs.appendChild(btn);
  });
}

function loadLevel(index, opts = {}) {
  state.levelIndex = index;
  state.foundAt = new Map();
  state.combo = 0;
  state.hintsLeft = 3;
  state.timeLeft = level().timeSec;
  state.status = "playing";
  state.miss = null;
  state.hintId = null;
  el.banner.hidden = true;
  el.levelName.textContent = level().title;
  if (opts.prefound) {
    const now = performance.now();
    for (const diff of level().differences.slice(0, opts.prefound)) {
      state.foundAt.set(diff.id, now - 900);
      state.score += 115;
    }
    state.combo = opts.prefound;
    state.bestCombo = Math.max(state.bestCombo, opts.prefound);
    if (opts.prefound >= level().differences.length) state.status = "won";
    if (opts.timeLeft !== undefined) state.timeLeft = opts.timeLeft;
  }
  buildTabs();
  updateHud();
  if (state.status === "won") showWinBanner(false);
  else setMessage(`Find ${level().differences.length} differences in ${level().title}. Click either picture.`);
}

function hitTest(point) {
  let best = null;
  let bestDist = Infinity;
  for (const diff of level().differences) {
    if (state.foundAt.has(diff.id)) continue;
    const dx = (point.x - diff.x) * PANEL_W;
    const dy = (point.y - diff.y) * PANEL_H;
    const dist = Math.hypot(dx, dy);
    const limit = diff.r * PANEL_W * 1.45;
    if (dist <= limit && dist < bestDist) {
      best = diff;
      bestDist = dist;
    }
  }
  return best;
}

function handlePick(point) {
  if (state.status !== "playing") return;
  const hit = hitTest(point);
  const now = performance.now();
  if (hit) {
    state.foundAt.set(hit.id, now);
    state.combo += 1;
    state.bestCombo = Math.max(state.bestCombo, state.combo);
    const gained = 100 + Math.min(state.combo - 1, 5) * 15;
    state.score += gained;
    playFound(state.combo);
    setMessage(`Found: ${hit.label} (+${gained})`);
    if (remaining() === 0) winLevel();
  } else {
    state.combo = 0;
    state.timeLeft = Math.max(0, state.timeLeft - 3);
    state.miss = { x: point.x, y: point.y, side: point.side, until: now + 450 };
    playMiss();
    setMessage("Not a difference — minus 3 seconds.");
    if (state.timeLeft <= 0) loseLevel();
  }
  updateHud();
}

function useHint() {
  if (state.status !== "playing" || state.hintsLeft <= 0) {
    if (state.hintsLeft <= 0) setMessage("No hints left in this scene.");
    return;
  }
  const unfound = level().differences.filter((d) => !state.foundAt.has(d.id));
  const pick = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintsLeft -= 1;
  state.hintId = pick.id;
  state.hintUntil = performance.now() + 1800;
  state.score = Math.max(0, state.score - 25);
  playHint();
  setMessage("A hint sparkles in both pictures — quickly now.");
  updateHud();
}

function winLevel() {
  state.status = "won";
  state.completed.add(level().id);
  const bonus = Math.round(state.timeLeft) * 5;
  state.score += bonus;
  playWin();
  showWinBanner(true, bonus);
}

function showWinBanner(withBonus, bonus = 0) {
  const last = state.levelIndex === LEVELS.length - 1;
  el.bannerTitle.textContent = last ? "All scenes complete!" : "Scene complete!";
  el.bannerText.textContent = last
    ? `You found every difference everywhere. Final score ${state.score} · best streak ${state.bestCombo}.`
    : `${bonus > 0 ? `Time bonus +${bonus}. ` : "Every difference found. "}Score ${state.score}. Best streak so far ${state.bestCombo}.`;
  el.nextBtn.textContent = last ? "Play again from scene 1" : "Next scene";
  el.banner.hidden = false;
  buildTabs();
}

function loseLevel() {
  if (state.status !== "playing") return;
  state.status = "lost";
  playLose();
  el.bannerTitle.textContent = "Time's up!";
  el.bannerText.textContent = `${remaining()} difference${remaining() === 1 ? "" : "s"} stayed hidden in ${level().title}. Score ${state.score}.`;
  el.nextBtn.textContent = "Try this scene again";
  el.banner.hidden = false;
}

function nextAction() {
  if (state.status === "lost") {
    loadLevel(state.levelIndex);
  } else if (state.levelIndex < LEVELS.length - 1) {
    loadLevel(state.levelIndex + 1);
  } else {
    state.score = 0;
    state.bestCombo = 0;
    state.completed.clear();
    loadLevel(0);
  }
}

function toggleSound() {
  setMuted(!isMuted());
  el.soundBtn.textContent = isMuted() ? "Sound: off" : "Sound: on";
}

function formatTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function updateHud() {
  const total = level().differences.length;
  const found = state.foundAt.size;
  el.counter.textContent = `${found} of ${total} found · ${remaining()} remain`;
  el.score.textContent = `Score ${state.score}`;
  const frac = Math.max(0, Math.min(1, state.timeLeft / level().timeSec));
  el.timerBar.style.width = `${frac * 100}%`;
  el.timerBar.classList.toggle("low", frac <= 0.25);
  el.timerText.textContent = formatTime(state.timeLeft);
  el.hintBtn.textContent = `Hint (${state.hintsLeft})`;
}

function frame(now) {
  requestAnimationFrame(frame);
  if (state.lastTick !== null && state.status === "playing" && !shotMode) {
    const dt = (now - state.lastTick) / 1000;
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      loseLevel();
    }
    updateHud();
  }
  state.lastTick = now;
  drawPanel(ctxA, level(), "A", state, now);
  drawPanel(ctxB, level(), "B", state, now);
}

// Wire up input.
onPanelClick(canvasA, "A", handlePick);
onPanelClick(canvasB, "B", handlePick);
el.hintBtn.addEventListener("click", useHint);
el.restartBtn.addEventListener("click", () => loadLevel(state.levelIndex));
el.soundBtn.addEventListener("click", toggleSound);
el.nextBtn.addEventListener("click", nextAction);
onGameKeys((action) => {
  if (action === "hint") useHint();
  else if (action === "restart") loadLevel(state.levelIndex);
  else if (action === "mute") toggleSound();
  else if (action === "next") {
    if (!el.banner.hidden) nextAction();
  } else if (action.startsWith("level-")) {
    loadLevel(Number(action.slice(6)) - 1);
  }
});

// Boot (shot mode pre-marks finds so screenshots show found markers plus
// several differences still unfound, with the counter visible).
const startLevel = Math.min(2, Math.max(0, (Number(params.get("level")) || 1) - 1));
const startDifferences = LEVELS[startLevel].differences.length;
const requestedFound = Math.max(0, Number(params.get("found")) || 0);
const pref =
  params.get("shot") === "end"
    ? startDifferences
    : Math.min(startDifferences - 1, requestedFound);
loadLevel(startLevel, {
  prefound: pref,
  timeLeft: params.get("shot") === "end" ? LEVELS[startLevel].timeSec * 0.4 : LEVELS[startLevel].timeSec * 0.62,
});
requestAnimationFrame(frame);
