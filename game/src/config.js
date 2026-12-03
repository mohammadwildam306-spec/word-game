// LETTERFALL — every tuning number, colour and letter value in one place.
// The playfield is a fixed 1280x720 logical area; the renderer scales it to
// the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

/** The letter well: 7 columns, 10 rows. Tiles are 56 px with a 4 px gap. */
export const WELL = {
  cols: 7,
  rows: 10,
  tile: 56,
  gap: 4,
  x: 60,
  y: 60,
};

/** HUD column on the right of the well. */
export const HUD = { x: 540, width: 680 };

/** How fast new letters rain in: starts slow, shortens every ramp step. */
export const FALL = {
  startInterval: 1.5,
  minInterval: 0.9,
  rampSeconds: 20,
  rampStep: 0.12,
  speed: 700,
  speedPerRamp: 60,
};

/** A word only counts when the next one lands inside this many seconds. */
export const COMBO_WINDOW = 5;

/** Storms: one every STORM_EVERY seconds, lasting STORM_DURATION seconds. */
export const STORM_EVERY = 45;
export const STORM_DURATION = 10;

/** Words shorter than this are not words; longer than this cannot be selected. */
export const MIN_WORD = 3;
export const MAX_WORD = 8;

/** One golden tile in this many drops, on average. */
export const GOLDEN_EVERY = 25;

/** Scrabble-like letter values: common letters cheap, rare letters rich. */
export const LETTER_VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1,
  M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8,
  Y: 4, Z: 10,
};

/** Length multiplier on a word's letter sum. */
export function lengthMultiplier(length) {
  if (length <= 3) return 1;
  if (length === 4) return 1.5;
  if (length === 5) return 2;
  return 3;
}

/** Combo multiplier: the 1st word in a chain pays x1, then x1.5, x2, x3. */
export function comboMultiplier(combo) {
  if (combo <= 1) return 1;
  if (combo === 2) return 1.5;
  if (combo === 3) return 2;
  return 3;
}

/** The three storms, in the order the HUD previews them. */
export const STORMS = [
  { kind: 'wild', name: 'WILD RAIN', blurb: 'Every tile is a wild ★ for 10s!' },
  { kind: 'double', name: 'DOUBLE POINTS', blurb: 'All word points x2 for 10s!' },
  { kind: 'drought', name: 'VOWEL DROUGHT', blurb: 'No vowels fall for 10s — use the ones you have!' },
];

export const PALETTE = {
  backdrop: '#11141b',
  panel: '#1d2330',
  panelEdge: '#2e3748',
  well: '#171c26',
  wellEdge: '#2a3242',
  tile: '#f2c94c',
  tileEdge: '#b98a1d',
  tileText: '#1a1405',
  tileValue: '#6b4e00',
  golden: '#ffd94d',
  goldenEdge: '#ff9d00',
  wild: '#c084fc',
  wildEdge: '#7c3aed',
  path: '#2dd4bf',
  pathFill: 'rgba(45, 212, 191, 0.35)',
  valid: '#4ade80',
  soon: '#fbbf24',
  invalid: '#f87171',
  danger: '#ef4444',
  text: '#eef1f5',
  muted: '#8b93a3',
  storm: '#f59e0b',
  combo: '#fb7185',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'letterfall.best';
