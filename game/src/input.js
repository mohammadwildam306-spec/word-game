// Keyboard and pointer input. The mouse drags across adjacent tiles to spell
// a word and releases to submit it; the keyboard moves a cursor and adds
// tiles with Enter/Space. One-shot presses (start, pause, mute, submit) are
// queued as bit flags and taken once by the loop, so a press between two
// frames is never lost and never counted twice.
import { FIELD, WELL } from './config.js';

export const ACTION_CONFIRM = 1;
export const ACTION_PAUSE = 2;
export const ACTION_MUTE = 4;

const CELL = WELL.tile + WELL.gap;
const LEFT = new Set(['ArrowLeft', 'KeyA']);
const RIGHT = new Set(['ArrowRight', 'KeyD']);
const UP = new Set(['ArrowUp', 'KeyW']);
const DOWN = new Set(['ArrowDown', 'KeyS']);
const ADD = new Set(['Space', 'Enter']);
const PAUSE = new Set(['KeyP']);
const MUTE = new Set(['KeyM']);
const CLEAR = new Set(['Escape']);
const REMOVE = new Set(['Backspace']);

export function createInput(canvas, world) {
  let actions = 0;
  let submitEvents = 0;
  let dragging = false;
  const cursor = { col: 3, row: 9, visible: false };

  /** Client pixels to logical playfield pixels (same fit as the renderer). */
  function toLogical(event) {
    const rect = canvas.getBoundingClientRect();
    const scale = Math.min(rect.width / FIELD.width, rect.height / FIELD.height);
    const offsetX = (rect.width - FIELD.width * scale) / 2;
    const offsetY = (rect.height - FIELD.height * scale) / 2;
    return {
      x: (event.clientX - rect.left - offsetX) / scale,
      y: (event.clientY - rect.top - offsetY) / scale,
    };
  }

  function hitTile(event) {
    const point = toLogical(event);
    const col = Math.floor((point.x - WELL.x) / CELL);
    const row = Math.floor((point.y - WELL.y) / CELL);
    if (col < 0 || col >= WELL.cols || row < 0 || row >= WELL.rows) return null;
    return { col, row };
  }

  function submitNow() {
    submitEvents |= world.submitSelection();
  }

  window.addEventListener('keydown', (event) => {
    if (LEFT.has(event.code)) {
      cursor.col = Math.max(0, cursor.col - 1);
      cursor.visible = true;
    } else if (RIGHT.has(event.code)) {
      cursor.col = Math.min(WELL.cols - 1, cursor.col + 1);
      cursor.visible = true;
    } else if (UP.has(event.code)) {
      cursor.row = Math.max(0, cursor.row - 1);
      cursor.visible = true;
    } else if (DOWN.has(event.code)) {
      cursor.row = Math.min(WELL.rows - 1, cursor.row + 1);
      cursor.visible = true;
    } else if (ADD.has(event.code)) {
      if (!event.repeat) {
        cursor.visible = true;
        const selected = world.selectionTiles();
        const last = selected[selected.length - 1];
        if (last && last.col === cursor.col && last.row === cursor.row && world.selectionWord().length >= 3) {
          submitNow();
        } else if (world.select(cursor.col, cursor.row)) {
          // Added to the word; nothing else to do.
        } else if (world.selectionWord().length === 0) {
          actions |= ACTION_CONFIRM;
        }
      }
    } else if (REMOVE.has(event.code)) {
      world.deselectLast();
    } else if (CLEAR.has(event.code)) {
      world.clearSelection();
    } else if (PAUSE.has(event.code)) {
      if (!event.repeat) actions |= ACTION_PAUSE;
    } else if (MUTE.has(event.code)) {
      if (!event.repeat) actions |= ACTION_MUTE;
    } else {
      return;
    }
    event.preventDefault();
  });

  canvas.addEventListener('pointerdown', (event) => {
    actions |= ACTION_CONFIRM;
    const hit = hitTile(event);
    if (hit !== null) {
      dragging = true;
      world.clearSelection();
      world.select(hit.col, hit.row);
      cursor.col = hit.col;
      cursor.row = hit.row;
      cursor.visible = false;
    }
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    const hit = hitTile(event);
    if (hit !== null) world.select(hit.col, hit.row);
  });
  window.addEventListener('pointerup', () => {
    if (!dragging) return;
    dragging = false;
    submitNow();
  });
  canvas.addEventListener('pointercancel', () => {
    dragging = false;
    world.clearSelection();
  });

  return {
    cursor,
    /** The one-shot presses since the last call, as ACTION_* flags. */
    takeActions() {
      const taken = actions;
      actions = 0;
      return taken;
    },
    /** Word-submit events (EVENT_* from world.js) since the last call. */
    takeSubmitEvents() {
      const taken = submitEvents;
      submitEvents = 0;
      return taken;
    },
  };
}
