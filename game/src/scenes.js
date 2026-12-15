// Original hand-coded canvas scenes. Each painter draws the same picture twice;
// the `side` argument ("A" or "B") flips only the designed differences at the
// exact spots listed in differences.js. No images, no external assets.

export const PANEL_W = 640;
export const PANEL_H = 480;

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function roundedRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function skyGradient(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, 480);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 640, 480);
}

export function sparkle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.quadraticCurveTo(x, y, x, y + r);
  ctx.quadraticCurveTo(x, y, x - r, y);
  ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fillStyle = fill;
  ctx.fill();
}

function starField(ctx, positions, skipIndexes) {
  positions.forEach(([x, y, r], i) => {
    if (skipIndexes.includes(i)) return;
    sparkle(ctx, x, y, r, "#fff3c4");
  });
}

// ---------------------------------------------------------------- market ---
const MARKET_STARS = [
  [40, 40, 5], [110, 70, 4], [180, 34, 5], [250, 64, 4], [320, 30, 5],
  [395, 58, 4], [455, 36, 5], [500, 88, 4], [70, 110, 4], [215, 96, 4],
  [360, 92, 5], [150, 130, 4], [420, 120, 4], [600, 140, 5],
];

function houseRow(ctx, side) {
  // Left shophouse.
  roundedRect(ctx, 18, 168, 150, 196, 6, "#2f6f6a");
  ctx.beginPath(); ctx.moveTo(8, 172); ctx.lineTo(93, 112); ctx.lineTo(178, 172); ctx.closePath();
  ctx.fillStyle = "#8c3b2e"; ctx.fill();
  roundedRect(ctx, 44, 300, 42, 64, 4, "#4a2c1a");
  for (const [x, y] of [[44, 196], [96, 196], [44, 240], [96, 240]]) {
    roundedRect(ctx, x, y, 30, 36, 4, "#ffd166");
  }
  // Right shophouse.
  roundedRect(ctx, 472, 158, 150, 206, 6, "#37507a");
  ctx.beginPath(); ctx.moveTo(462, 162); ctx.lineTo(547, 100); ctx.lineTo(632, 162); ctx.closePath();
  ctx.fillStyle = "#6d2f4f"; ctx.fill();
  roundedRect(ctx, 530, 302, 44, 62, 4, "#2a1d16");
  for (const [x, y] of [[492, 190], [552, 190], [492, 244], [552, 244]]) {
    // The window at (492,190) is a difference: lit in A, dark in B.
    const isDiffWindow = x === 492 && y === 190;
    const fill = isDiffWindow && side === "B" ? "#1d2733" : "#ffe29a";
    roundedRect(ctx, x, y, 32, 38, 4, fill);
    ctx.strokeStyle = "rgba(20,16,8,.55)"; ctx.lineWidth = 2;
    ctx.strokeRect(x + 15, y, 2, 38);
  }
}

function lanternString(ctx, side) {
  ctx.beginPath();
  ctx.moveTo(24, 118);
  ctx.quadraticCurveTo(320, 168, 616, 108);
  ctx.strokeStyle = "#141824"; ctx.lineWidth = 3; ctx.stroke();
  const colorsA = ["#e63946", "#ffb340", "#e63946", "#ff7b54", "#ffb340", "#e63946"];
  const xs = [84, 176, 268, 360, 452, 544];
  xs.forEach((x, i) => {
    const t = i / (xs.length - 1);
    const y = 118 + Math.sin(t * Math.PI) * 26 + 16 - t * 8;
    ctx.beginPath(); ctx.moveTo(x, y - 18); ctx.lineTo(x, y); ctx.strokeStyle = "#141824"; ctx.lineWidth = 2; ctx.stroke();
    // Lantern 3 changes colour between panels.
    const fill = i === 2 && side === "B" ? "#2a9d8f" : colorsA[i];
    ctx.beginPath(); ctx.ellipse(x, y + 16, 17, 21, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill; ctx.fill();
    ctx.strokeStyle = "rgba(90,10,10,.5)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x - 13, y + 8); ctx.lineTo(x + 13, y + 8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 13, y + 24); ctx.lineTo(x + 13, y + 24); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, y + 37); ctx.lineTo(x, y + 48); ctx.stroke();
  });
}

function marketStall(ctx, side) {
  // Counter and posts.
  roundedRect(ctx, 178, 252, 252, 10, 3, "#5b3a22");
  roundedRect(ctx, 178, 262, 252, 108, 4, "#7a4a28");
  roundedRect(ctx, 186, 262, 14, 108, 3, "#5b3a22");
  roundedRect(ctx, 408, 262, 14, 108, 3, "#5b3a22");
  // Striped awning.
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 === 0 ? "#e63946" : "#fff1d6";
    ctx.fillRect(168 + i * 34, 214, 34, 34);
  }
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    ctx.arc(185 + i * 34, 248, 17, 0, Math.PI, false);
  }
  ctx.fillStyle = "#e63946"; ctx.fill();
  // Hanging sign: TEH in A, KOPI in B.
  roundedRect(ctx, 232, 300, 124, 36, 6, "#2b1c10");
  ctx.fillStyle = "#ffd166";
  ctx.font = "bold 24px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText(side === "B" ? "KOPI" : "TEH", 294, 327);
  // Jars on the counter.
  for (const [x, c] of [[196, "#ffb340"], [218, "#4ade80"], [386, "#ff7b54"], [404, "#7dd3fc"]]) {
    roundedRect(ctx, x, 224, 16, 28, 4, c);
    roundedRect(ctx, x - 2, 218, 20, 8, 3, "#3a2a18");
  }
}

function orangesAndCat(ctx, side) {
  // Crate of oranges, bottom left of the stall. Panel B is one orange short.
  roundedRect(ctx, 168, 396, 96, 52, 5, "#8a5a2b");
  ctx.strokeStyle = "#5f3c18"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(168, 414); ctx.lineTo(264, 414); ctx.stroke();
  const oranges = [[186, 388], [212, 386], [238, 388], [200, 368], [226, 366], [252, 384]];
  const kept = side === "B" ? oranges.filter((_, i) => i !== 4) : oranges;
  for (const [x, y] of kept) {
    circle(ctx, x, y, 13, "#ff8c1a");
    circle(ctx, x - 4, y - 4, 4, "#ffb35c");
    ctx.strokeStyle = "#2f6b2f"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, y - 12); ctx.lineTo(x + 5, y - 17); ctx.stroke();
  }
  // Cat on the right crate: present in A only.
  roundedRect(ctx, 404, 402, 74, 46, 5, "#8a5a2b");
  if (side === "A") {
    ctx.fillStyle = "#23262e";
    ctx.beginPath(); ctx.ellipse(441, 382, 26, 20, 0, 0, Math.PI * 2); ctx.fill();
    circle(ctx, 441, 356, 15, "#23262e");
    ctx.beginPath();
    ctx.moveTo(430, 346); ctx.lineTo(434, 330); ctx.lineTo(443, 343); ctx.closePath();
    ctx.moveTo(452, 343); ctx.lineTo(461, 330); ctx.lineTo(465, 346); ctx.closePath();
    ctx.fillStyle = "#23262e"; ctx.fill();
    ctx.strokeStyle = "#23262e"; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(464, 388); ctx.quadraticCurveTo(486, 376, 482, 356); ctx.stroke();
    circle(ctx, 436, 354, 2, "#ffd166"); circle(ctx, 447, 354, 2, "#ffd166");
  }
}

function umbrellaFigure(ctx, side) {
  // Street figure holding a purple (A) or yellow (B) umbrella.
  roundedRect(ctx, 508, 330, 34, 62, 10, "#1f6f5b");
  circle(ctx, 525, 316, 15, "#f2c49b");
  ctx.beginPath(); ctx.arc(525, 310, 15, Math.PI, 0); ctx.fillStyle = "#3a2a18"; ctx.fill();
  ctx.strokeStyle = "#141824"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(536, 344); ctx.lineTo(548, 316); ctx.stroke();
  // Umbrella canopy centre is the colour difference.
  ctx.beginPath();
  ctx.moveTo(478, 318);
  ctx.quadraticCurveTo(525, 266, 572, 318);
  ctx.quadraticCurveTo(558, 306, 546, 318);
  ctx.quadraticCurveTo(534, 306, 525, 318);
  ctx.quadraticCurveTo(516, 306, 504, 318);
  ctx.quadraticCurveTo(492, 306, 478, 318);
  ctx.closePath();
  ctx.fillStyle = side === "B" ? "#ffd60a" : "#7b2cbf";
  ctx.fill();
  ctx.beginPath(); ctx.moveTo(525, 318); ctx.lineTo(525, 300); ctx.strokeStyle = "#141824"; ctx.lineWidth = 3; ctx.stroke();
}

export function paintLanternMarket(ctx, side) {
  skyGradient(ctx, [[0, "#2c2a55"], [0.45, "#7a3b5e"], [0.72, "#e2703a"], [0.75, "#5b3a28"], [1, "#3d2b1e"]]);
  starField(ctx, MARKET_STARS, side === "B" ? [2, 7, 10] : []);
  // Moon: crescent in A, full in B.
  ctx.beginPath();
  ctx.arc(548, 74, 26, 0, Math.PI * 2);
  if (side === "A") ctx.arc(562, 65, 22, 0, Math.PI * 2);
  ctx.fillStyle = "#f7ead1";
  ctx.fill(side === "A" ? "evenodd" : "nonzero");
  // Ground.
  ctx.fillStyle = "#41301f"; ctx.fillRect(0, 364, 640, 116);
  ctx.fillStyle = "#54402a"; ctx.fillRect(0, 364, 640, 10);
  ctx.strokeStyle = "rgba(0,0,0,.25)"; ctx.lineWidth = 2;
  for (const y of [402, 434]) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(640, y); ctx.stroke();
  }
  houseRow(ctx, side);
  marketStall(ctx, side);
  orangesAndCat(ctx, side);
  umbrellaFigure(ctx, side);
  lanternString(ctx, side);
}

// ----------------------------------------------------------------- garden --
const APPLES = [[96, 150], [140, 118], [180, 150], [168, 196], [104, 204], [150, 176]];

function cloudShape(ctx, x, y, s, fill) {
  circle(ctx, x, y, 20 * s, fill);
  circle(ctx, x + 22 * s, y - 8 * s, 26 * s, fill);
  circle(ctx, x + 48 * s, y, 18 * s, fill);
  roundedRect(ctx, x - 18 * s, y, 84 * s, 18 * s, 9 * s, fill);
}

function gardenTree(ctx, side) {
  ctx.fillStyle = "#6b4226";
  ctx.beginPath();
  ctx.moveTo(108, 380); ctx.lineTo(128, 220); ctx.lineTo(152, 380); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(132, 250); ctx.quadraticCurveTo(190, 210, 232, 206); ctx.lineWidth = 12; ctx.strokeStyle = "#6b4226"; ctx.stroke();
  for (const [x, y, r, c] of [
    [140, 160, 78, "#3e8e4f"], [88, 196, 52, "#4da35c"], [196, 196, 54, "#357a44"], [140, 120, 56, "#55b06a"],
  ]) circle(ctx, x, y, r, c);
  // Apples: panel B is missing the apple at index 3.
  APPLES.forEach(([x, y], i) => {
    if (side === "B" && i === 3) return;
    circle(ctx, x, y, 10, "#d90429");
    circle(ctx, x - 3, y - 3, 3, "#ff8fa3");
    ctx.strokeStyle = "#4a2c14"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, y - 9); ctx.lineTo(x + 4, y - 15); ctx.stroke();
  });
  // Swing hanging from the branch: panel A only.
  if (side === "A") {
    ctx.strokeStyle = "#4a2c14"; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(196, 208); ctx.lineTo(188, 292);
    ctx.moveTo(232, 208); ctx.lineTo(236, 292);
    ctx.stroke();
    roundedRect(ctx, 178, 292, 68, 10, 4, "#8a5a2b");
  }
}

function picnic(ctx, side) {
  // Checkered blanket.
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 6; col++) {
      ctx.fillStyle = (row + col) % 2 === 0 ? "#e63946" : "#fff1d6";
      ctx.fillRect(252 + col * 38, 368 + row * 26, 38, 26);
    }
  }
  // Teapot: teal in A, coral in B.
  ctx.fillStyle = side === "B" ? "#ff7b54" : "#2a9d8f";
  ctx.beginPath(); ctx.ellipse(332, 352, 34, 24, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(304, 338); ctx.quadraticCurveTo(286, 326, 278, 318); ctx.lineTo(292, 344); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = side === "B" ? "#ff7b54" : "#2a9d8f"; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(368, 350, 15, -1.1, 1.1); ctx.stroke();
  circle(ctx, 332, 330, 7, "#14635a");
  // Cake with cherries: three cherries in A, two in B.
  roundedRect(ctx, 392, 356, 62, 30, 5, "#fff1d6");
  roundedRect(ctx, 392, 344, 62, 16, 6, "#ff8fa3");
  const cherries = side === "B" ? [[406, 340], [438, 340]] : [[406, 340], [422, 336], [438, 340]];
  for (const [x, y] of cherries) {
    circle(ctx, x, y, 7, "#c1121f");
    ctx.strokeStyle = "#2f6b2f"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, y - 6); ctx.lineTo(x + 4, y - 12); ctx.stroke();
  }
  // Cups and a book.
  roundedRect(ctx, 296, 372, 20, 14, 3, "#7dd3fc");
  roundedRect(ctx, 456, 374, 20, 14, 3, "#ffd166");
  roundedRect(ctx, 330, 398, 46, 24, 3, "#7b2cbf");
}

function flowerBed(ctx, side) {
  ctx.fillStyle = "#4d7c3a"; ctx.fillRect(0, 428, 640, 52);
  ctx.fillStyle = "#3c662c";
  for (let x = 16; x < 640; x += 32) ctx.fillRect(x, 438, 18, 8);
  const tulipPalette = ["#e63946", "#ffb340", "#e63946", "#ff7b54", "#7b2cbf", "#e63946", "#ffb340", "#ff5d8f"];
  // Eight tulips; the third is red in A and white in B.
  const xs = [36, 118, 300, 356, 412, 468, 524, 596];
  xs.forEach((x, i) => {
    const fill = i === 2 && side === "B" ? "#ffffff" : tulipPalette[i];
    ctx.strokeStyle = "#2f6b2f"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, 470); ctx.lineTo(x, 446); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 9, 446); ctx.quadraticCurveTo(x - 9, 428, x, 430);
    ctx.quadraticCurveTo(x + 9, 428, x + 9, 446);
    ctx.quadraticCurveTo(x, 452, x - 9, 446);
    ctx.fillStyle = fill; ctx.fill();
  });
}

function wateringCan(ctx, side) {
  const fill = side === "B" ? "#3a86ff" : "#38b000";
  roundedRect(ctx, 504, 392, 44, 36, 6, fill);
  ctx.beginPath();
  ctx.moveTo(504, 402); ctx.lineTo(482, 392); ctx.lineTo(484, 406); ctx.lineTo(504, 412); ctx.closePath();
  ctx.fillStyle = fill; ctx.fill();
  ctx.strokeStyle = fill; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(552, 408, 14, -1.2, 1.2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(518, 392); ctx.lineTo(518, 380); ctx.lineTo(536, 380); ctx.lineTo(536, 392); ctx.strokeStyle = fill; ctx.lineWidth = 5; ctx.stroke();
}

export function paintGardenTea(ctx, side) {
  skyGradient(ctx, [[0, "#6ec6f2"], [0.6, "#bdeafb"], [1, "#dff6ff"]]);
  // Sun with rays: eight rays in A, six in B (two missing at the top).
  ctx.strokeStyle = "#ffb340"; ctx.lineWidth = 6; ctx.lineCap = "round";
  for (let i = 0; i < 8; i++) {
    if (side === "B" && (i === 6 || i === 7)) continue;
    const a = (i / 8) * Math.PI * 2 + 0.4;
    ctx.beginPath();
    ctx.moveTo(562 + Math.cos(a) * 34, 62 + Math.sin(a) * 34);
    ctx.lineTo(562 + Math.cos(a) * 48, 62 + Math.sin(a) * 48);
    ctx.stroke();
  }
  circle(ctx, 562, 62, 28, "#ffd60a");
  // Clouds; the small cloud at top centre exists in A only.
  cloudShape(ctx, 250, 66, 1, "#ffffff");
  cloudShape(ctx, 330, 150, 0.8, "#f4fbff");
  if (side === "A") cloudShape(ctx, 432, 84, 0.75, "#ffffff");
  // Distant hedge and lawn.
  ctx.fillStyle = "#5da24a"; ctx.fillRect(0, 330, 640, 150);
  ctx.fillStyle = "#4d8f3e";
  for (let x = 0; x < 640; x += 42) { circle(ctx, x + 20, 336, 24, "#4d8f3e"); }
  gardenTree(ctx, side);
  picnic(ctx, side);
  // Butterfly near the tree: orange spotted wings in A, plain purple in B.
  const wing = side === "B" ? "#7b2cbf" : "#ff8c1a";
  ctx.beginPath(); ctx.ellipse(252, 248, 16, 10, -0.6, 0, Math.PI * 2); ctx.fillStyle = wing; ctx.fill();
  ctx.beginPath(); ctx.ellipse(278, 248, 16, 10, 0.6, 0, Math.PI * 2); ctx.fillStyle = wing; ctx.fill();
  ctx.beginPath(); ctx.ellipse(256, 268, 13, 9, 0.6, 0, Math.PI * 2); ctx.fillStyle = wing; ctx.fill();
  ctx.beginPath(); ctx.ellipse(274, 268, 13, 9, -0.6, 0, Math.PI * 2); ctx.fillStyle = wing; ctx.fill();
  if (side === "A") { circle(ctx, 250, 246, 4, "#5b2c0c"); circle(ctx, 280, 246, 4, "#5b2c0c"); }
  ctx.fillStyle = "#33241a";
  ctx.beginPath(); ctx.ellipse(265, 258, 4, 13, 0, 0, Math.PI * 2); ctx.fill();
  wateringCan(ctx, side);
  flowerBed(ctx, side);
}

// ----------------------------------------------------------------- harbor --
const HARBOR_STARS = [
  [60, 44, 4], [150, 70, 5], [230, 36, 4], [310, 62, 5], [388, 40, 4],
  [450, 84, 5], [180, 118, 4], [340, 110, 4], [520, 130, 4], [90, 150, 4],
];

function lighthouse(ctx, side) {
  const beam = side === "A";
  if (beam) {
    ctx.beginPath();
    ctx.moveTo(516, 176);
    ctx.lineTo(190, 132);
    ctx.lineTo(190, 238);
    ctx.closePath();
    ctx.fillStyle = "rgba(255, 230, 140, 0.20)";
    ctx.fill();
  }
  ctx.beginPath();
  ctx.moveTo(490, 330); ctx.lineTo(502, 196); ctx.lineTo(542, 196); ctx.lineTo(554, 330); ctx.closePath();
  ctx.fillStyle = "#f4f1de"; ctx.fill();
  // Three bands; the middle band changes colour in B.
  ctx.fillStyle = "#d90429"; ctx.fillRect(498, 206, 48, 26);
  ctx.fillStyle = side === "B" ? "#fb8500" : "#d90429"; ctx.fillRect(495, 254, 54, 26);
  ctx.fillStyle = "#d90429"; ctx.fillRect(492, 302, 59, 28);
  roundedRect(ctx, 500, 162, 44, 36, 5, "#22304a");
  circle(ctx, 522, 180, 12, "#ffe29a");
  ctx.beginPath(); ctx.moveTo(494, 164); ctx.lineTo(522, 136); ctx.lineTo(550, 164); ctx.closePath();
  ctx.fillStyle = "#8c2b39"; ctx.fill();
}

function sailboat(ctx, side) {
  ctx.beginPath();
  ctx.moveTo(120, 344); ctx.lineTo(232, 344); ctx.lineTo(214, 368); ctx.lineTo(138, 368); ctx.closePath();
  ctx.fillStyle = "#7a4a28"; ctx.fill();
  ctx.strokeStyle = "#3a2a18"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(178, 344); ctx.lineTo(178, 212); ctx.stroke();
  // Sail: striped sunny sail in A, plain blue sail in B.
  ctx.beginPath();
  ctx.moveTo(184, 218); ctx.lineTo(184, 338); ctx.lineTo(244, 338); ctx.closePath();
  ctx.fillStyle = side === "B" ? "#3a86ff" : "#fff3d6"; ctx.fill();
  if (side === "A") {
    ctx.fillStyle = "#ffb340";
    ctx.beginPath(); ctx.moveTo(184, 262); ctx.lineTo(184, 286); ctx.lineTo(212, 286); ctx.lineTo(196, 262); ctx.closePath(); ctx.fill();
  }
  ctx.beginPath();
  ctx.moveTo(172, 224); ctx.lineTo(172, 338); ctx.lineTo(122, 338); ctx.closePath();
  ctx.fillStyle = "#ffd6a5"; ctx.fill();
}

function fishingBoat(ctx, side) {
  ctx.beginPath();
  ctx.moveTo(300, 356); ctx.lineTo(392, 356); ctx.lineTo(376, 378); ctx.lineTo(316, 378); ctx.closePath();
  ctx.fillStyle = "#1f6f5b"; ctx.fill();
  roundedRect(ctx, 328, 332, 36, 24, 4, "#f4f1de");
  ctx.strokeStyle = "#3a2a18"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(346, 356); ctx.lineTo(346, 300); ctx.stroke();
  if (side === "A") {
    ctx.beginPath(); ctx.moveTo(346, 300); ctx.lineTo(372, 306); ctx.lineTo(346, 314); ctx.closePath();
    ctx.fillStyle = "#e63946"; ctx.fill();
  }
}

function dockAndSea(ctx, side) {
  ctx.fillStyle = "#17456e"; ctx.fillRect(0, 296, 640, 184);
  ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 3; ctx.lineCap = "round";
  for (const [x, y, w] of [[70, 330, 60], [300, 396, 80], [460, 440, 70], [180, 430, 54], [520, 340, 46]]) {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.stroke();
  }
  // Dock planks bottom-left.
  ctx.fillStyle = "#6b4226"; ctx.fillRect(0, 420, 300, 16);
  ctx.fillStyle = "#57361c";
  for (let x = 0; x < 300; x += 36) ctx.fillRect(x, 420, 30, 60);
  // Posts with gulls: three gulls in A, two in B.
  for (const x of [70, 150, 250]) {
    roundedRect(ctx, x - 7, 396, 14, 44, 3, "#4a2c14");
  }
  const gullPosts = side === "B" ? [70, 250] : [70, 150, 250];
  for (const x of gullPosts) {
    ctx.fillStyle = "#f4f1de";
    ctx.beginPath(); ctx.ellipse(x, 386, 13, 9, 0, 0, Math.PI * 2); ctx.fill();
    circle(ctx, x + 10, 378, 7, "#f4f1de");
    ctx.beginPath(); ctx.moveTo(x + 16, 378); ctx.lineTo(x + 26, 381); ctx.lineTo(x + 16, 383); ctx.closePath();
    ctx.fillStyle = "#ffb340"; ctx.fill();
  }
  // Barrel on the dock: green band in A, none in B.
  roundedRect(ctx, 196, 392, 40, 30, 6, "#8a5a2b");
  if (side === "A") ctx.fillStyle = "#38b000";
  else ctx.fillStyle = "#8a5a2b";
  ctx.fillRect(196, 404, 40, 8);
  // Buoy: red in A, green in B.
  const buoyFill = side === "B" ? "#38b000" : "#d90429";
  ctx.beginPath(); ctx.ellipse(438, 424, 18, 13, 0, 0, Math.PI * 2); ctx.fillStyle = buoyFill; ctx.fill();
  ctx.fillStyle = "#f4f1de"; ctx.fillRect(428, 416, 20, 6);
  circle(ctx, 438, 408, 5, buoyFill);
}

export function paintHarborNight(ctx, side) {
  skyGradient(ctx, [[0, "#0d1836"], [0.55, "#1d3560"], [0.62, "#2a4a75"], [1, "#17456e"]]);
  starField(ctx, HARBOR_STARS, side === "B" ? [1, 5] : []);
  ctx.beginPath();
  ctx.arc(88, 66, 24, 0, Math.PI * 2);
  ctx.arc(100, 57, 20, 0, Math.PI * 2);
  ctx.fillStyle = "#f7ead1";
  ctx.fill("evenodd");
  // Distant island with a palm in A; bare island in B.
  ctx.beginPath(); ctx.ellipse(64, 304, 58, 20, 0, Math.PI, 0); ctx.fillStyle = "#274b3a"; ctx.fill();
  ctx.fillRect(6, 300, 116, 10);
  if (side === "A") {
    ctx.strokeStyle = "#5b3a22"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(64, 300); ctx.quadraticCurveTo(70, 268, 84, 252); ctx.stroke();
    ctx.strokeStyle = "#2f8f4e"; ctx.lineWidth = 4;
    for (const [dx, dy] of [[-26, -6], [-12, -14], [2, -16], [16, -12], [26, -4]]) {
      ctx.beginPath(); ctx.moveTo(84, 252); ctx.quadraticCurveTo(84 + dx * 0.6, 252 + dy, 84 + dx, 252 + dy + 12); ctx.stroke();
    }
  }
  dockAndSea(ctx, side);
  lighthouse(ctx, side);
  sailboat(ctx, side);
  fishingBoat(ctx, side);
  // Moon glitter path on the water.
  ctx.strokeStyle = "rgba(247,234,209,.5)"; ctx.lineWidth = 3;
  for (const y of [322, 340, 358]) {
    ctx.beginPath(); ctx.moveTo(66, y); ctx.lineTo(112, y); ctx.stroke();
  }
}

export const SCENE_PAINTERS = {
  market: paintLanternMarket,
  garden: paintGardenTea,
  harbor: paintHarborNight,
};
