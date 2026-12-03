// The game's rules and state, with no drawing and no browser in it: the
// well of falling letters, the selection, word pops, gravity, combos, storms
// and the lose condition. step() advances one fixed step and returns what
// happened as bit flags, so the caller can react without the world knowing
// about screens or sound. Nothing here allocates after createWorld returns.
import {
  COMBO_WINDOW, FALL, GOLDEN_EVERY, MAX_WORD, MIN_WORD, STEP, STORMS,
  STORM_DURATION, STORM_EVERY, WELL,
} from './config.js';
import { isAdjacent, isWord, scoreWord } from './words.js';

export const EVENT_POP = 1;
export const EVENT_INVALID = 2;
export const EVENT_STORM = 4;
export const EVENT_OVER = 8;
export const EVENT_GOLDEN = 16;
export const EVENT_COMBO = 32;

const VOWELS = 'EEAAIIOOU';
const CONSONANTS = 'NNNNRRRTTTLLLSSSDDDGGGBBCCMMPPFFHHVVWWYYKJXQZ';
const CELL = WELL.tile + WELL.gap;

function rowY(row) {
  return WELL.y + row * CELL;
}

function tileTargetY(col, index) {
  return rowY(WELL.rows - 1 - index);
}

export function createWorld(random) {
  let nextId = 1;
  const columns = [];
  for (let c = 0; c < WELL.cols; c += 1) columns.push([]);
  const popups = [];
  const state = {
    columns,
    falling: [],
    selection: [],
    popups,
    score: 0,
    wordsFound: 0,
    longestWord: '',
    bestCombo: 0,
    combo: 0,
    comboTimer: 0,
    elapsed: 0,
    over: false,
    spawnTimer: 0.8,
    spawnsSinceVowel: 0,
    stormKind: null,
    stormTimer: 0,
    stormNextIn: STORM_EVERY,
    stormNextKind: STORMS[0].kind,
    stormNextName: STORMS[0].name,
  };

  function reset() {
    for (const col of columns) col.length = 0;
    popups.length = 0;
    state.falling = [];
    state.selection = [];
    state.score = 0;
    state.wordsFound = 0;
    state.longestWord = '';
    state.bestCombo = 0;
    state.combo = 0;
    state.comboTimer = 0;
    state.elapsed = 0;
    state.over = false;
    state.spawnTimer = 0.8;
    state.spawnsSinceVowel = 0;
    state.stormKind = null;
    state.stormTimer = 0;
    state.stormNextIn = STORM_EVERY;
    pickNextStorm();
  }

  function pickNextStorm() {
    const pick = STORMS[Math.floor(random() * STORMS.length)];
    state.stormNextKind = pick.kind;
    state.stormNextName = pick.name;
  }

  function pickLetter() {
    if (state.stormKind === 'wild') return { letter: '★', wild: true, golden: false };
    const drought = state.stormKind === 'drought';
    let letter;
    if (drought || random() >= 0.42) {
      letter = CONSONANTS[Math.floor(random() * CONSONANTS.length)];
      state.spawnsSinceVowel += 1;
    } else {
      letter = VOWELS[Math.floor(random() * VOWELS.length)];
      state.spawnsSinceVowel = 0;
    }
    if (!drought && state.spawnsSinceVowel >= 6) {
      letter = VOWELS[Math.floor(random() * VOWELS.length)];
      state.spawnsSinceVowel = 0;
    }
    return { letter, wild: false, golden: random() < 1 / GOLDEN_EVERY };
  }

  function fallInterval() {
    const ramps = Math.floor(state.elapsed / FALL.rampSeconds);
    return Math.max(FALL.minInterval, FALL.startInterval - FALL.rampStep * ramps);
  }

  function fallSpeed() {
    const ramps = Math.floor(state.elapsed / FALL.rampSeconds);
    return FALL.speed + FALL.speedPerRamp * ramps;
  }

  function spawnTile() {
    const order = [0, 1, 2, 3, 4, 5, 6];
    for (let i = order.length - 1; i > 0; i -= 1) {
      const j = Math.floor(random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    for (const col of order) {
      if (columns[col].length < WELL.rows) {
        const picked = pickLetter();
        state.falling.push({
          id: nextId,
          col,
          letter: picked.letter,
          wild: picked.wild,
          golden: picked.golden,
          y: WELL.y - CELL,
        });
        nextId += 1;
        return true;
      }
    }
    return false;
  }

  function settleFalling(tile) {
    const col = columns[tile.col];
    const settled = {
      id: tile.id,
      letter: tile.letter,
      wild: tile.wild,
      golden: tile.golden,
      y: rowY(WELL.rows - 1 - col.length),
      pop: 0,
      shake: 0,
    };
    col.push(settled);
    const at = state.falling.indexOf(tile);
    if (at >= 0) state.falling.splice(at, 1);
    return col.length >= WELL.rows;
  }

  /** All settled tiles as a flat list, for the autopilot and the renderer. */
  function settledTiles() {
    const out = [];
    for (let col = 0; col < WELL.cols; col += 1) {
      for (let index = 0; index < columns[col].length; index += 1) {
        const tile = columns[col][index];
        out.push({ col, row: WELL.rows - 1 - index, letter: tile.letter, wild: tile.wild, golden: tile.golden, tile });
      }
    }
    return out;
  }

  function tileAt(col, row) {
    if (col < 0 || col >= WELL.cols) return null;
    const index = WELL.rows - 1 - row;
    if (index < 0 || index >= columns[col].length) return null;
    return columns[col][index];
  }

  function select(col, row) {
    if (state.over) return false;
    const tile = tileAt(col, row);
    if (tile === null || tile.pop > 0) return false;
    const selection = state.selection;
    if (selection.includes(tile)) return false;
    if (selection.length >= MAX_WORD) return false;
    if (selection.length > 0) {
      const last = selection[selection.length - 1];
      let lastCol = -1;
      let lastRow = -1;
      for (let c = 0; c < WELL.cols; c += 1) {
        const at = columns[c].indexOf(last);
        if (at >= 0) {
          lastCol = c;
          lastRow = WELL.rows - 1 - at;
        }
      }
      if (!isAdjacent({ col: lastCol, row: lastRow }, { col, row })) return false;
    }
    selection.push(tile);
    return true;
  }

  function clearSelection() {
    state.selection = [];
  }

  function deselectLast() {
    state.selection.pop();
  }

  function selectionWord() {
    return state.selection.map((tile) => (tile.wild ? '★' : tile.letter)).join('');
  }

  function selectionTiles() {
    const out = [];
    for (let c = 0; c < WELL.cols; c += 1) {
      for (let index = 0; index < columns[c].length; index += 1) {
        if (state.selection.includes(columns[c][index])) {
          out.push({ col: c, row: WELL.rows - 1 - index, tile: columns[c][index] });
        }
      }
    }
    return out;
  }

  /**
   * Submit the current selection. A valid word pops its tiles, scores and
   * grows the combo; an invalid word shakes the tiles and scores nothing.
   */
  function submitSelection() {
    const selection = state.selection;
    if (selection.length < MIN_WORD) {
      state.selection = [];
      return 0;
    }
    const word = selectionWord();
    if (!isWord(word)) {
      for (const tile of selection) tile.shake = 0.4;
      state.selection = [];
      return EVENT_INVALID;
    }
    const combo = state.comboTimer > 0 ? state.combo + 1 : 1;
    state.combo = combo;
    state.comboTimer = COMBO_WINDOW;
    if (combo > state.bestCombo) state.bestCombo = combo;
    const points = scoreWord(selection, combo, state.stormKind === 'double');
    state.score += points;
    state.wordsFound += 1;
    if (word.length > state.longestWord.length) state.longestWord = word;
    let cx = 0;
    let cy = 0;
    let golden = false;
    const picked = selectionTiles();
    for (const tile of selection) {
      tile.pop = 0.25;
      if (tile.golden) golden = true;
    }
    for (const spot of picked) {
      cx += WELL.x + spot.col * CELL;
      cy += spot.tile.y;
    }
    popups.push({
      x: cx / selection.length + WELL.tile / 2,
      y: cy / selection.length,
      text: '+' + points,
      t: 0.9,
      color: combo >= 2 ? '#fb7185' : '#4ade80',
    });
    state.selection = [];
    let events = EVENT_POP;
    if (golden) events |= EVENT_GOLDEN;
    if (combo >= 2) events |= EVENT_COMBO;
    return events;
  }

  /**
   * One fixed step. With `harmless` set (the title screen's backdrop)
   * letters fall but nothing scores, no storm runs and the well never fills.
   */
  function step(dt, harmless) {
    let events = 0;
    if (state.over) return 0;
    state.elapsed += dt;

    if (state.comboTimer > 0) {
      state.comboTimer -= dt;
      if (state.comboTimer <= 0) state.combo = 0;
    }

    if (!harmless) {
      if (state.stormKind !== null) {
        state.stormTimer -= dt;
        if (state.stormTimer <= 0) {
          state.stormKind = null;
          state.stormNextIn = STORM_EVERY;
          pickNextStorm();
        }
      } else {
        state.stormNextIn -= dt;
        if (state.stormNextIn <= 0) {
          state.stormKind = state.stormNextKind;
          state.stormTimer = STORM_DURATION;
          events |= EVENT_STORM;
          pickNextStorm();
        }
      }
    }

    for (let i = popups.length - 1; i >= 0; i -= 1) {
      popups[i].t -= dt;
      popups[i].y -= 40 * dt;
      if (popups[i].t <= 0) popups.splice(i, 1);
    }

    for (let c = 0; c < WELL.cols; c += 1) {
      const col = columns[c];
      for (let index = col.length - 1; index >= 0; index -= 1) {
        const tile = col[index];
        if (tile.pop > 0) {
          tile.pop -= dt;
          if (tile.pop <= 0) {
            col.splice(index, 1);
          }
        } else if (tile.shake > 0) {
          tile.shake -= dt;
        } else {
          const target = tileTargetY(c, index);
          if (tile.y < target) tile.y = Math.min(target, tile.y + 600 * dt);
          else if (tile.y > target) tile.y = Math.max(target, tile.y - 600 * dt);
        }
      }
    }

    // Up to two letters fall at once, so the rain never stalls behind one
    // slow tile; the spawn clock ticks whether or not a tile is falling.
    for (let i = state.falling.length - 1; i >= 0; i -= 1) {
      const falling = state.falling[i];
      const stack = columns[falling.col].length;
      const landing = rowY(WELL.rows - 1 - stack);
      falling.y += fallSpeed() * dt;
      if (falling.y >= landing) {
        const full = settleFalling(falling);
        if (full && !harmless) {
          state.over = true;
          events |= EVENT_OVER;
        }
      }
    }
    state.spawnTimer -= dt;
    if (state.spawnTimer <= 0 && state.falling.length < 2) {
      const spawned = spawnTile();
      state.spawnTimer += fallInterval();
      if (!spawned) {
        if (harmless) {
          const col = columns[Math.floor(random() * WELL.cols)];
          if (col.length > 0) col.shift();
        } else {
          state.over = true;
          events |= EVENT_OVER;
        }
      }
    }
    return events;
  }

  reset();
  return {
    state, reset, step, select, clearSelection, deselectLast, submitSelection,
    selectionWord, selectionTiles, settledTiles, tileAt,
  };
}

// Re-exported for the step size in tests and shots.
export { STEP };
