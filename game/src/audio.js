// Tiny WebAudio bleeps, generated in code only — no audio files, no network.
// Everything is guarded so a browser without audio (or a headless screenshot
// run) never breaks the game.
export function createAudio() {
  let ctx = null;
  function ensure() {
    if (ctx) return ctx;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    } catch {
      return null;
    }
    return ctx;
  }
  function tone(freq, dur, type, gain, when = 0) {
    const ac = ensure();
    if (!ac) return;
    try {
      if (ac.state === 'suspended') void ac.resume();
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      const t0 = ac.currentTime + when;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g).connect(ac.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.05);
    } catch {
      // Sound is garnish; a failure here must never stop the game.
    }
  }
  return {
    unlock() {
      ensure();
    },
    click() {
      tone(660, 0.07, 'triangle', 0.08);
    },
    pickup() {
      tone(523, 0.09, 'sine', 0.1);
      tone(784, 0.12, 'sine', 0.1, 0.07);
    },
    talk() {
      tone(392, 0.06, 'sine', 0.05);
      tone(330, 0.08, 'sine', 0.05, 0.06);
    },
    denied() {
      tone(196, 0.14, 'square', 0.05);
    },
    unlockDoor() {
      tone(294, 0.1, 'triangle', 0.09);
      tone(440, 0.16, 'triangle', 0.09, 0.09);
    },
    lit() {
      tone(523, 0.12, 'sine', 0.1);
      tone(659, 0.12, 'sine', 0.1, 0.1);
      tone(784, 0.3, 'sine', 0.12, 0.2);
    },
  };
}
