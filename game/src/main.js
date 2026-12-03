// ## About this game
//
// LETTERFALL is a word game. Letters rain down a 7-column well, and the player drags across
// touching tiles to spell a word. A valid word pops its tiles, gravity drops fresh letters, and
// longer words score more; spelling another word within 5 seconds builds a combo. Every 45
// seconds a storm changes the rain: Wild Rain turns tiles wild, Double Points doubles scores,
// Vowel Drought starves the well of vowels. A column that reaches the top of the well ends the
// game — there is no other way to lose, and there is no final level to win; the goal is the
// highest score before the well fills. The dictionary holds 2,834 common English words of 3 to
// 8 letters.
//
// Boot and the one loop: input is read every frame, the world advances in
// fixed 1/60 s steps (several in a slow frame, none in a fast one), and the
// renderer paints what is there. The game moves between four screens:
// title, play, paused and game over.
//
// ?seed=N fixes the falling pattern. ?shot=start|play|end (with &seed=N)
// stages that scene instead of running the loop, paints it twice and sets
// window.__shotReady for a screenshot.
import { BEST_KEY, LETTER_VALUES, STEP } from './config.js';
import { createRandom } from './random.js';
import { createWorld, EVENT_COMBO, EVENT_GOLDEN, EVENT_INVALID, EVENT_OVER, EVENT_POP, EVENT_STORM } from './world.js';
import { ACTION_CONFIRM, ACTION_MUTE, ACTION_PAUSE, createInput } from './input.js';
import { createRenderer, SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { createSound } from './sound.js';
import { stageShot } from './shots.js';

/** The longest frame the loop catches up on; a longer stall (a hidden tab) is dropped, not replayed. */
const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Date.now() % 4294967296;

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const world = createWorld(createRandom(seed));
const renderer = createRenderer(canvas);
const sound = createSound();

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function runShot(name) {
  const scene = stageShot(name, world);
  let painted = 0;
  function paint() {
    renderer.draw(world.state, scene.screen, {
      best: scene.best,
      word: world.selectionWord(),
      selectedSet: new Set(world.selectionTiles().map((spot) => spot.tile)),
      path: world.selectionTiles(),
      cursor: { col: 3, row: 9, visible: false },
      values: LETTER_VALUES,
    });
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput(canvas, world);
  let screen = SCREEN_TITLE;
  let best = readBest();
  let accumulator = 0;
  let last = performance.now();

  // Screen readers (and anyone watching the page's text) hear the screen changes and each word.
  function announce(message) {
    status.textContent = message;
  }

  function startGame() {
    world.reset();
    accumulator = 0;
    screen = SCREEN_PLAY;
    sound.unlock();
    announce('Playing. Drag letters to spell words.');
  }

  function endGame() {
    screen = SCREEN_OVER;
    sound.over();
    if (world.state.score > best) {
      best = world.state.score;
      saveBest(best);
    }
    announce(`Game over. Score ${world.state.score}. Best ${best}. ${world.state.wordsFound} words found.`);
  }

  function handleEvents(events) {
    if (events & EVENT_OVER) {
      endGame();
      return;
    }
    if (events & EVENT_POP) {
      sound.pop(world.state.combo);
      if (events & EVENT_GOLDEN) sound.golden();
      announce(`Word! Score ${world.state.score}.`);
    }
    if (events & EVENT_INVALID) {
      sound.invalid();
      announce('Not a word. Try again.');
    }
    if (events & EVENT_STORM) {
      sound.storm();
      announce('Storm!');
    }
    void EVENT_COMBO;
  }

  function handleActions() {
    const actions = input.takeActions();
    if (actions & ACTION_MUTE) {
      const muted = sound.toggleMute();
      announce(muted ? 'Muted.' : 'Sound on.');
    }
    if (actions & ACTION_CONFIRM && (screen === SCREEN_TITLE || screen === SCREEN_OVER)) startGame();
    else if (actions & ACTION_PAUSE && screen === SCREEN_PLAY) {
      screen = SCREEN_PAUSED;
      announce('Paused.');
    } else if (actions & (ACTION_PAUSE | ACTION_CONFIRM) && screen === SCREEN_PAUSED) {
      screen = SCREEN_PLAY;
      announce('Playing.');
    }
  }

  function step() {
    if (screen === SCREEN_TITLE) {
      world.step(STEP, true);
      return;
    }
    const events = world.step(STEP, false);
    handleEvents(events);
  }

  function frame(now) {
    requestAnimationFrame(frame);
    accumulator += Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    handleActions();
    if (screen === SCREEN_TITLE || screen === SCREEN_PLAY) {
      while (accumulator >= STEP && (screen === SCREEN_TITLE || screen === SCREEN_PLAY)) {
        step();
        accumulator -= STEP;
      }
      handleEvents(input.takeSubmitEvents());
      if (world.state.over && screen === SCREEN_PLAY) endGame();
    } else {
      accumulator = 0;
      input.takeSubmitEvents();
    }
    renderer.draw(world.state, screen, {
      best,
      word: world.selectionWord(),
      selectedSet: new Set(world.selectionTiles().map((spot) => spot.tile)),
      path: world.selectionTiles(),
      cursor: input.cursor,
      values: LETTER_VALUES,
    });
  }

  // Leaving the tab pauses a running game rather than letting letters fall unseen.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && screen === SCREEN_PLAY) {
      screen = SCREEN_PAUSED;
      announce('Paused.');
    }
  });

  announce('Letterfall. Press Space or click to start.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
