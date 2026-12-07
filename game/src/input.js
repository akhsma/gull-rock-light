// Mouse, touch and keyboard input, mapped from screen pixels onto the
// 1280x720 logical stage. The canvas is letterboxed, so clicks are scaled
// through the same fit the renderer uses.
import { STAGE_HEIGHT, STAGE_WIDTH } from './config.js';

export const ACTION_CONFIRM = 'confirm';
export const ACTION_CLOSE = 'close';

export function createInput(canvas) {
  const handlers = { click: [], move: [], key: [] };
  const keys = new Set();
  let mouse = { x: STAGE_WIDTH / 2, y: STAGE_HEIGHT / 2, inside: false };

  function toLogical(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const scale = Math.min(rect.width / STAGE_WIDTH, rect.height / STAGE_HEIGHT);
    const ox = rect.left + (rect.width - STAGE_WIDTH * scale) / 2;
    const oy = rect.top + (rect.height - STAGE_HEIGHT * scale) / 2;
    return { x: (clientX - ox) / scale, y: (clientY - oy) / scale };
  }

  canvas.addEventListener('pointermove', (e) => {
    mouse = { ...toLogical(e.clientX, e.clientY), inside: true };
    for (const fn of handlers.move) fn(mouse);
  });
  canvas.addEventListener('pointerdown', (e) => {
    const p = toLogical(e.clientX, e.clientY);
    mouse = { ...p, inside: true };
    for (const fn of handlers.click) fn(p);
  });
  canvas.addEventListener('pointerleave', () => {
    mouse.inside = false;
  });
  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    keys.add(e.code);
    for (const fn of handlers.key) fn(e.code, ACTION_CONFIRM);
    if (e.code === 'Escape') for (const fn of handlers.key) fn(e.code, ACTION_CLOSE);
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));

  return {
    get mouse() {
      return mouse;
    },
    get keys() {
      return keys;
    },
    onClick(fn) {
      handlers.click.push(fn);
    },
    onMove(fn) {
      handlers.move.push(fn);
    },
    onKey(fn) {
      handlers.key.push(fn);
    },
  };
}
