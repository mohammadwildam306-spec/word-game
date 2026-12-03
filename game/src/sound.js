// Sound, synthesised with WebAudio only: no audio files, no network. A lazy
// AudioContext starts on the first player input; every sound is a short
// oscillator envelope, and M mutes everything.
export function createSound() {
  let context = null;
  let muted = false;

  function ensure() {
    if (context === null) {
      try {
        const AudioContext = window.AudioContext ?? window.webkitAudioContext;
        context = new AudioContext();
      } catch {
        context = null;
      }
    }
    if (context !== null && context.state === 'suspended') void context.resume();
    return context;
  }

  function tone(freq, at, dur, type, gain) {
    const ctx = ensure();
    if (ctx === null || muted) return;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    amp.gain.setValueAtTime(0, ctx.currentTime + at);
    amp.gain.linearRampToValueAtTime(gain, ctx.currentTime + at + 0.01);
    amp.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + at + dur);
    osc.connect(amp).connect(ctx.destination);
    osc.start(ctx.currentTime + at);
    osc.stop(ctx.currentTime + at + dur + 0.05);
  }

  return {
    unlock() {
      ensure();
    },
    toggleMute() {
      muted = !muted;
      return muted;
    },
    isMuted() {
      return muted;
    },
    /** A rising arpeggio; higher combos climb higher. */
    pop(combo) {
      const base = 440 + Math.min(combo, 5) * 40;
      tone(base, 0, 0.12, 'sine', 0.18);
      tone(base * 1.25, 0.07, 0.12, 'sine', 0.18);
      tone(base * 1.5, 0.14, 0.18, 'sine', 0.18);
    },
    golden() {
      tone(880, 0, 0.15, 'triangle', 0.15);
      tone(1320, 0.08, 0.2, 'triangle', 0.15);
    },
    invalid() {
      tone(110, 0, 0.22, 'sawtooth', 0.12);
      tone(98, 0.05, 0.22, 'sawtooth', 0.1);
    },
    storm() {
      tone(220, 0, 0.4, 'sine', 0.15);
      tone(440, 0.12, 0.4, 'sine', 0.15);
      tone(660, 0.24, 0.4, 'sine', 0.15);
    },
    over() {
      tone(392, 0, 0.25, 'triangle', 0.16);
      tone(311, 0.2, 0.25, 'triangle', 0.16);
      tone(233, 0.4, 0.45, 'triangle', 0.16);
    },
  };
}
