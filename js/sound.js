// =========================================================
// Web Audio API Sound Effects (Offline, lightweight, kid-friendly)
// =========================================================

window.SoundFX = (function () {
  let ctx = null;
  let enabled = true;

  function getCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, type = 'sine', volume = 0.14, delay = 0) {
    if (!enabled) return;
    const c = getCtx();
    if (!c) return;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, c.currentTime + delay);
    gain.gain.setValueAtTime(volume, c.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + delay + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(c.currentTime + delay);
    osc.stop(c.currentTime + delay + duration);
  }

  return {
    isEnabled: () => enabled,
    toggle: () => {
      enabled = !enabled;
      if (enabled) playTone(520, 0.1, 'sine', 0.12);
      return enabled;
    },
    click: () => playTone(620, 0.06, 'triangle', 0.09),
    correct: () => {
      playTone(523.25, 0.12, 'sine', 0.15, 0);
      playTone(659.25, 0.12, 'sine', 0.15, 0.09);
      playTone(783.99, 0.2, 'sine', 0.16, 0.18);
    },
    wrong: () => {
      playTone(240, 0.14, 'sawtooth', 0.1, 0);
      playTone(185, 0.22, 'sawtooth', 0.1, 0.12);
    },
    win: () => {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => playTone(n, 0.22, 'triangle', 0.16, i * 0.1));
    },
    pop: () => playTone(820, 0.07, 'sine', 0.12)
  };
})();
