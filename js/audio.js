/**
 * Procedural Web Audio API SFX Engine + Web Speech API Pronunciation Helper.
 * Zero external audio assets needed — crisp cozy-RPG retro soundscape.
 */

import { gameState } from "./state.js";

class AudioManager {
  constructor() {
    this.ctx = null;
  }

  ensureContext() {
    if (gameState.data.world.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone(freq, duration = 0.09, type = "triangle", gainVal = 0.12, slideTo = null, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainVal, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  click() {
    this.playTone(540, 0.055, "triangle", 0.09, 360);
  }

  typeBlip(pitchOffset = 0) {
    this.playTone(430 + pitchOffset, 0.03, "sine", 0.04, 490 + pitchOffset);
  }

  footstepGrass() {
    this.playTone(170 + Math.random() * 40, 0.045, "triangle", 0.035, 110);
  }

  doorTransition() {
    this.playTone(300, 0.14, "sine", 0.1, 460, 0);
    this.playTone(460, 0.18, "triangle", 0.08, 620, 0.08);
  }

  correctHit(isCrit = false) {
    if (isCrit) {
      this.playTone(523.25, 0.1, "sawtooth", 0.11, 783.99, 0);
      this.playTone(783.99, 0.12, "triangle", 0.12, 1046.5, 0.07);
      this.playTone(1046.5, 0.22, "sine", 0.12, 1318.5, 0.14);
    } else {
      this.playTone(440, 0.09, "triangle", 0.1, 660, 0);
      this.playTone(660, 0.15, "sine", 0.1, 880, 0.07);
    }
  }

  breakShatter() {
    this.playTone(220, 0.18, "sawtooth", 0.14, 90, 0);
    this.playTone(587.33, 0.14, "square", 0.08, 880, 0.06);
    this.playTone(880, 0.22, "triangle", 0.12, 1174.66, 0.14);
    this.playTone(1174.66, 0.3, "sine", 0.12, 1567.98, 0.22);
  }

  wrongHit() {
    this.playTone(220, 0.14, "sawtooth", 0.11, 130, 0);
    this.playTone(165, 0.2, "square", 0.08, 95, 0.1);
  }

  wardBlock() {
    this.playTone(392, 0.12, "sine", 0.11, 587.33, 0);
    this.playTone(587.33, 0.18, "triangle", 0.09, 523.25, 0.08);
  }

  chestOpen() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.18, "triangle", 0.11, n * 1.02, idx * 0.08);
    });
  }

  victoryFanfare() {
    const notes = [523.25, 659.25, 783.99, 659.25, 1046.5];
    const durs = [0.12, 0.12, 0.14, 0.12, 0.35];
    let t = 0;
    notes.forEach((n, i) => {
      this.playTone(n, durs[i], "triangle", 0.12, null, t);
      t += durs[i] * 0.85;
    });
  }

  heal() {
    this.playTone(440, 0.14, "sine", 0.09, 554.37, 0);
    this.playTone(554.37, 0.14, "sine", 0.09, 659.25, 0.1);
    this.playTone(659.25, 0.24, "sine", 0.1, 880, 0.2);
  }

  toggleMute() {
    gameState.data.world.muted = !gameState.data.world.muted;
    gameState.save();
    if (!gameState.data.world.muted) {
      this.click();
    }
    return gameState.data.world.muted;
  }

  speakEnglish(text) {
    if (gameState.data.world.muted) return;
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-US";
      utter.rate = 0.92;
      utter.pitch = 1.0;
      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore speech synthesis errors on headless browsers
    }
  }
}

export const audio = new AudioManager();
