// Pointer and keyboard input. A click is converted from screen pixels to the
// panel's own 0..1 coordinates so hit-testing works at any window size.

export function panelPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) / rect.width,
    y: (event.clientY - rect.top) / rect.height,
  };
}

export function onPanelClick(canvas, side, handler) {
  canvas.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    const point = panelPoint(canvas, event);
    handler({ ...point, side });
  });
}

export function onGameKeys(handler) {
  window.addEventListener("keydown", (event) => {
    if (event.repeat) return;
    const key = event.key.toLowerCase();
    if (key === "h") handler("hint");
    else if (key === "r") handler("restart");
    else if (key === "m") handler("mute");
    else if (key === "1" || key === "2" || key === "3") handler(`level-${key}`);
    else if (key === "n") handler("next");
    else if (key === "enter" || key === " ") handler("next");
  });
}
