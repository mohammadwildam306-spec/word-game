// The screenshot scenes behind ?shot=start|play|end. Each one plays the real
// rules forward from a fresh world for a fixed number of steps, steered by a
// simple autopilot (look for a real word among the settled tiles every few
// seconds and submit it), so the frame is what a short game really looks
// like and the same seed always gives the same frame.
import { STEP } from './config.js';
import { createRandom } from './random.js';
import { EVENT_OVER } from './world.js';
import { findWordPath } from './words.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

const START_SECONDS = 8;
const PLAY_SECONDS = 44;
const END_LIMIT_SECONDS = 600;
const TRY_EVERY_STEPS = 480;

/** Find a word path with no wild tiles if one is on the board. */
function findCleanPath(world, random) {
  let mixed = null;
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const candidate = findWordPath(world.settledTiles(), random);
    if (candidate !== null && !candidate.some((spot) => spot.wild)) return candidate;
    if (candidate !== null && mixed === null) mixed = candidate;
  }
  return mixed;
}

/** Try to spell a word right now: find a path, select it, submit it. */
function tryWord(world, random) {
  const path = findWordPath(world.settledTiles(), random);
  if (path === null) return false;
  for (const spot of path) world.select(spot.col, spot.row);
  world.submitSelection();
  return true;
}

/**
 * Set `world` to the named scene (start, play or end; any other name is
 * start) and return the screen to draw over it and the best score to show.
 */
export function stageShot(name, world) {
  const random = createRandom(20261203);
  world.reset();
  if (name !== 'play' && name !== 'end') {
    for (let index = 0; index < START_SECONDS / STEP; index += 1) world.step(STEP, true);
    return { screen: SCREEN_TITLE, best: 0 };
  }
  if (name === 'end') {
    // A real player first: spell words for 44 seconds, then go idle — the
    // well fills and the game ends with a real score, words and best combo
    // on the game-over screen instead of a 0-point frame.
    let stepCount = 0;
    for (let index = 0; index < PLAY_SECONDS / STEP; index += 1) {
      world.step(STEP, false);
      stepCount += 1;
      if (stepCount % TRY_EVERY_STEPS === 0) tryWord(world, random);
      if (world.state.over) break;
    }
    for (let index = 0; index < END_LIMIT_SECONDS / STEP; index += 1) {
      if (world.step(STEP, false) & EVENT_OVER) break;
    }
    return { screen: SCREEN_OVER, best: world.state.score };
  }
  // Play: the autopilot spells real words for 44 seconds, then the scene
  // waits for the storm to arrive (45 s) and leaves one word mid-selection,
  // so the frame shows the path, the combo and the storm banner. The
  // selection is picked the moment the storm lands, while the board still
  // holds its pre-storm letters: a row of wild ★ reads as noise, so a word
  // with no wild tiles is preferred.
  let stepCount = 0;
  for (let index = 0; index < PLAY_SECONDS / STEP; index += 1) {
    world.step(STEP, false);
    stepCount += 1;
    if (stepCount % TRY_EVERY_STEPS === 0) tryWord(world, random);
    // Two words half a second apart just before the storm, so the frame
    // catches a live combo (x2+) when the storm banner appears.
    if (stepCount === 2520 || stepCount === 2550) tryWord(world, random);
    if (world.state.over) break;
  }
  // Storm phase: wait for the storm, then churn the board — spell words as
  // they appear, each inside the 5 s combo window so the combo stays live —
  // until a clean word is on the board, and leave that word mid-selection.
  // Bounded by steps (9 s, inside the 10 s storm), not iterations, so the
  // frame still shows the storm banner when the scene ends.
  let path = null;
  let stormSteps = 0;
  for (; stormSteps < 540 && path === null; stormSteps += 1) {
    world.step(STEP, false);
    if (world.state.over) break;
    if (world.state.stormKind === null) continue;
    const candidate = findCleanPath(world, random);
    if (world.state.combo >= 2) {
      // Combo is live: take the best word on the board as the
      // mid-selection — a clean word if one is there, else the word with
      // the fewest wild tiles (a wild storm leaves few clean words).
      let best = null;
      let bestWild = 99;
      for (let attempt = 0; attempt < 24; attempt += 1) {
        const sample = findWordPath(world.settledTiles(), random);
        if (sample === null) continue;
        const wilds = sample.filter((spot) => spot.wild).length;
        if (wilds < bestWild) {
          best = sample;
          bestWild = wilds;
          if (wilds === 0) break;
        }
      }
      if (best !== null && bestWild <= 1) {
        path = best;
        break;
      }
    }
    if (candidate !== null) {
      for (const spot of candidate) world.select(spot.col, spot.row);
      world.submitSelection();
      // Half a second lets the 0.25 s pop animation clear before the
      // next word, while staying well inside the combo window.
      for (let s = 0; s < 30; s += 1) {
        world.step(STEP, false);
        stormSteps += 1;
      }
    }
    // No word on the board yet: the single step above lets tiles settle.
  }
  if (path === null) {
    // Last resort: sample several words and keep the one with the fewest
    // wild tiles, so the mid-selection path reads as a real word.
    let best = null;
    let bestWild = 99;
    for (let attempt = 0; attempt < 8; attempt += 1) {
      const candidate = findWordPath(world.settledTiles(), random);
      if (candidate === null) continue;
      const wilds = candidate.filter((spot) => spot.wild).length;
      if (wilds < bestWild) {
        best = candidate;
        bestWild = wilds;
        if (wilds === 0) break;
      }
    }
    path = best;
  }
  if (path !== null) {
    for (const spot of path) world.select(spot.col, spot.row);
  }
  const over = world.state.over;
  return { screen: over ? SCREEN_OVER : SCREEN_PLAY, best: world.state.score };
}
