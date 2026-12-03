// Pure word rules: adjacency, dictionary checks (wild tiles match any
// letter), scoring, and a path finder the autopilot uses. No DOM, no drawing,
// no randomness here — every function is unit-testable on its own.
import { LETTER_VALUES, MAX_WORD, MIN_WORD, comboMultiplier, lengthMultiplier } from './config.js';
import { WORD_SET, wordsOfLength } from './dictionary.js';

export const WILD = '★';

/** Every proper prefix of every dictionary word, built once for pruning. */
const PREFIXES = new Set();
for (const word of WORD_SET) {
  for (let i = 1; i < word.length; i += 1) PREFIXES.add(word.slice(0, i));
}

/** Two grid cells are neighbours when they touch, even diagonally. */
export function isAdjacent(a, b) {
  const dc = Math.abs(a.col - b.col);
  const dr = Math.abs(a.row - b.row);
  return dc <= 1 && dr <= 1 && (dc !== 0 || dr !== 0);
}

/** A pattern may hold wild tiles (★); it matches when some dictionary word
 *  of the same length fits every fixed letter. */
export function matchesDictionary(pattern) {
  const letters = pattern.toLowerCase();
  if (letters.length < MIN_WORD || letters.length > MAX_WORD) return false;
  if (!letters.includes('★')) return WORD_SET.has(letters);
  for (const word of wordsOfLength(letters.length)) {
    let fits = true;
    for (let i = 0; i < letters.length; i += 1) {
      if (letters[i] !== '★' && letters[i] !== word[i]) {
        fits = false;
        break;
      }
    }
    if (fits) return true;
  }
  return false;
}

/** Is this string a word? Wild tiles are written as ★ in the pattern. */
export function isWord(letters) {
  return matchesDictionary(letters);
}

/**
 * Score one word. `tiles` are the selected tiles ({letter, golden, wild}).
 * Golden tiles pay 5x their letter value; wild tiles pay 1; a double storm
 * doubles the whole word; the combo multiplier grows with the chain.
 */
export function scoreWord(tiles, combo, doublePoints) {
  let base = 0;
  for (const tile of tiles) {
    if (tile.wild) {
      base += 1;
    } else {
      const value = LETTER_VALUES[tile.letter] ?? 1;
      base += tile.golden ? value * 5 : value;
    }
  }
  const points = Math.round(base * lengthMultiplier(tiles.length) * comboMultiplier(combo) * (doublePoints ? 2 : 1));
  return points;
}

/**
 * Find one playable word among settled tiles. `tiles` is a flat list of
 * {col, row, letter, wild}. Depth-first search with prefix pruning: a
 * partial path is only extended while some dictionary word starts with it
 * (wild tiles branch over every letter, so they are only tried as the last
 * tile of a short word). Returns the tile path, longest first, or null.
 */
export function findWordPath(tiles, random) {
  const byCell = new Map();
  for (const tile of tiles) byCell.set(tile.col + ',' + tile.row, tile);
  const order = [...tiles];
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  let best = null;
  const used = new Set();
  const path = [];

  function dfs(pattern) {
    if (pattern.length >= MIN_WORD && matchesDictionary(pattern)) {
      if (best === null || path.length > best.length) best = [...path];
      if (best !== null && best.length >= 6) return true;
    }
    if (pattern.length >= MAX_WORD) return false;
    const last = path[path.length - 1];
    for (let dc = -1; dc <= 1; dc += 1) {
      for (let dr = -1; dr <= 1; dr += 1) {
        if (dc === 0 && dr === 0) continue;
        const next = byCell.get(last.col + dc + ',' + (last.row + dr));
        if (!next || used.has(next)) continue;
        const letter = next.wild ? '★' : next.letter;
        const nextPattern = pattern + letter;
        if (letter !== '★' && !PREFIXES.has(nextPattern.toLowerCase()) && !matchesDictionary(nextPattern)) continue;
        used.add(next);
        path.push(next);
        if (dfs(nextPattern)) return true;
        path.pop();
        used.delete(next);
      }
    }
    return false;
  }

  for (const start of order) {
    if (start.wild) continue;
    used.add(start);
    path.push(start);
    if (dfs(start.letter)) break;
    path.pop();
    used.delete(start);
    if (best !== null && best.length >= 5) break;
  }
  return best;
}
