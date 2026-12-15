// The designed differences for each scene, in panel-relative coordinates
// (0..1 across the 640x480 panel). x/y is the centre to click, r its radius.
// Labels are friendly names shown when a difference is found.

export const LEVELS = [
  {
    id: "market",
    title: "Lantern Market at Dusk",
    timeSec: 90,
    differences: [
      { id: "stars", label: "A missing star", x: 180 / 640, y: 34 / 480, r: 20 / 640 },
      { id: "moon", label: "Crescent moon — full moon", x: 548 / 640, y: 74 / 480, r: 32 / 640 },
      { id: "lantern", label: "The teal lantern", x: 268 / 640, y: 168 / 480, r: 26 / 640 },
      { id: "window", label: "The dark window", x: 508 / 640, y: 209 / 480, r: 24 / 640 },
      { id: "sign", label: "Tea becomes coffee", x: 294 / 640, y: 317 / 480, r: 30 / 640 },
      { id: "orange", label: "One orange short", x: 226 / 640, y: 366 / 480, r: 22 / 640 },
      { id: "cat", label: "The cat vanished", x: 441 / 640, y: 368 / 480, r: 32 / 640 },
      { id: "umbrella", label: "The yellow umbrella", x: 525 / 640, y: 300 / 480, r: 32 / 640 },
    ],
  },
  {
    id: "garden",
    title: "Garden Tea Party",
    timeSec: 80,
    differences: [
      { id: "sun", label: "Two sun rays gone", x: 562 / 640, y: 62 / 480, r: 36 / 640 },
      { id: "cloud", label: "The missing cloud", x: 450 / 640, y: 84 / 480, r: 30 / 640 },
      { id: "apple", label: "A fallen apple missing", x: 168 / 640, y: 196 / 480, r: 20 / 640 },
      { id: "swing", label: "The swing is gone", x: 212 / 640, y: 296 / 480, r: 32 / 640 },
      { id: "butterfly", label: "The butterfly changed", x: 265 / 640, y: 258 / 480, r: 28 / 640 },
      { id: "teapot", label: "The coral teapot", x: 332 / 640, y: 350 / 480, r: 32 / 640 },
      { id: "cherries", label: "One cherry fewer", x: 422 / 640, y: 342 / 480, r: 22 / 640 },
      { id: "can", label: "The blue watering can", x: 526 / 640, y: 410 / 480, r: 28 / 640 },
      { id: "tulip", label: "The white tulip", x: 300 / 640, y: 438 / 480, r: 20 / 640 },
    ],
  },
  {
    id: "harbor",
    title: "Harbor at Night",
    timeSec: 70,
    differences: [
      { id: "stars", label: "A missing star", x: 150 / 640, y: 70 / 480, r: 20 / 640 },
      { id: "palm", label: "The palm tree vanished", x: 84 / 640, y: 255 / 480, r: 32 / 640 },
      { id: "beam", label: "The lighthouse beam", x: 300 / 640, y: 185 / 480, r: 48 / 640 },
      { id: "sail", label: "The blue sail", x: 205 / 640, y: 285 / 480, r: 36 / 640 },
      { id: "stripe", label: "The orange stripe", x: 522 / 640, y: 267 / 480, r: 26 / 640 },
      { id: "flag", label: "The missing boat flag", x: 359 / 640, y: 306 / 480, r: 24 / 640 },
      { id: "gull", label: "One gull flew off", x: 150 / 640, y: 386 / 480, r: 26 / 640 },
      { id: "barrel", label: "The barrel lost its band", x: 216 / 640, y: 408 / 480, r: 24 / 640 },
      { id: "buoy", label: "The green buoy", x: 438 / 640, y: 420 / 480, r: 22 / 640 },
    ],
  },
];
