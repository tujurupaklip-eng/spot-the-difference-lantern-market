// Draws one panel: the scene painter first, then the game's own marks on top —
// a settling gold ring on every difference already found, a breathing pulse on
// the hinted spot, and a red cross where the last click missed.

import { SCENE_PAINTERS, PANEL_W, PANEL_H } from "./scenes.js";

function drawFoundMarker(ctx, diff, ageMs) {
  const x = diff.x * PANEL_W;
  const y = diff.y * PANEL_H;
  const r = Math.max(16, diff.r * PANEL_W);
  const settle = Math.min(1, ageMs / 320);
  const ringR = r * (0.55 + 0.45 * easeOut(settle));
  ctx.save();
  ctx.lineWidth = 5;
  ctx.strokeStyle = "rgba(255,255,255,0.92)";
  ctx.beginPath(); ctx.arc(x, y, ringR, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#ffb340";
  ctx.beginPath(); ctx.arc(x, y, ringR - 4, 0, Math.PI * 2); ctx.stroke();
  // Four ticks like a camera focus mark, so a found spot reads at a glance.
  ctx.strokeStyle = "#ff5d73";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  const o = ringR + 3;
  const len = 9;
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
    ctx.beginPath();
    ctx.moveTo(x + dx * o, y + dy * o);
    ctx.lineTo(x + dx * (o + len), y + dy * (o + len));
    ctx.stroke();
  }
  if (ageMs < 700) {
    // Sparkle burst that fades just after a find.
    const t = ageMs / 700;
    ctx.globalAlpha = 1 - t;
    ctx.strokeStyle = "#fff3c4";
    ctx.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + t * 0.8;
      const r0 = r * (0.7 + t * 0.7);
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0);
      ctx.lineTo(x + Math.cos(a) * (r0 + 10), y + Math.sin(a) * (r0 + 10));
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

function easeOut(t) {
  return 1 - Math.pow(1 - t, 3);
}

function drawHintPulse(ctx, diff, nowMs) {
  const x = diff.x * PANEL_W;
  const y = diff.y * PANEL_H;
  const r = Math.max(18, diff.r * PANEL_W);
  const phase = (nowMs % 900) / 900;
  ctx.save();
  ctx.strokeStyle = `rgba(255, 214, 10, ${0.95 - phase * 0.55})`;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x, y, r * (0.7 + phase * 0.65), 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.85)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, r * 0.72, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawMissCross(ctx, miss) {
  const x = miss.x * PANEL_W;
  const y = miss.y * PANEL_H;
  ctx.save();
  ctx.strokeStyle = "#ff3b30";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 11, y - 11); ctx.lineTo(x + 11, y + 11);
  ctx.moveTo(x + 11, y - 11); ctx.lineTo(x - 11, y + 11);
  ctx.stroke();
  ctx.restore();
}

export function drawPanel(ctx, level, side, view, nowMs) {
  SCENE_PAINTERS[level.id](ctx, side);
  for (const diff of level.differences) {
    const foundAt = view.foundAt.get(diff.id);
    if (foundAt !== undefined) drawFoundMarker(ctx, diff, Math.max(0, nowMs - foundAt));
  }
  if (view.hintId && nowMs < view.hintUntil) {
    const diff = level.differences.find((d) => d.id === view.hintId);
    if (diff) drawHintPulse(ctx, diff, nowMs);
  }
  if (view.miss && nowMs < view.miss.until && view.miss.side === side) {
    drawMissCross(ctx, view.miss);
  }
}
