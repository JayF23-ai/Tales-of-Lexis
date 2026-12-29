/**
 * JRPG DialogueBox with typewriter animation, subtle typing SFX, portrait rendering,
 * multi-line queuing, and optional interactive choice buttons.
 */

import { audio } from "../audio.js";
import { drawPortrait } from "../utils/ProceduralTileset.js";

class DialogueBoxManager {
  constructor() {
    this.overlay = document.getElementById("dialogue-overlay");
    this.box = this.overlay.querySelector(".dialogue-box");
    this.portraitCanvas = document.getElementById("dialogue-portrait-canvas");
    this.speakerEl = document.getElementById("dialogue-speaker");
    this.titleEl = document.getElementById("dialogue-title");
    this.textEl = document.getElementById("dialogue-text");
    this.choicesEl = document.getElementById("dialogue-choices");
    this.continueEl = document.getElementById("dialogue-continue");

    this.active = false;
    this.queue = [];
    this.currentLine = null;
    this.fullText = "";
    this.charIndex = 0;
    this.typingTimer = null;
    this.onComplete = null;

    this.box.addEventListener("click", (e) => {
      if (e.target.closest(".dialogue-choices")) return;
      this.advance();
    });

    window.addEventListener("keydown", (e) => {
      if (!this.active) return;
      if (e.code === "Space" || e.code === "KeyE" || e.code === "Enter") {
        // Don't hijack if choices are waiting
        if (this.currentLine?.choices && this.charIndex >= this.fullText.length) return;
        e.preventDefault();
        this.advance();
      }
    });
  }

  isOpen() {
    return this.active;
  }

  /**
   * @param {Array<{speaker:string, role?:string, portrait?:string, text:string, choices?:Array<{label:string, onSelect:Function}>}>} lines
   * @param {Function} onComplete
   */
  show(lines, onComplete = null) {
    if (!lines || !lines.length) {
      if (onComplete) onComplete();
      return;
    }
    this.queue = [...lines];
    this.onComplete = onComplete;
    this.active = true;
    this.overlay.classList.remove("hidden");
    this.nextLine();
  }

  nextLine() {
    this.clearTyping();
    this.choicesEl.innerHTML = "";
    this.choicesEl.classList.add("hidden");

    if (!this.queue.length) {
      this.close();
      return;
    }

    this.currentLine = this.queue.shift();
    this.speakerEl.textContent = this.currentLine.speaker || "Học Viện Lexis";
    this.titleEl.textContent = this.currentLine.role || "";
    drawPortrait(this.portraitCanvas, this.currentLine.portrait || "headmaster");

    this.fullText = this.currentLine.text || "";
    this.charIndex = 0;
    this.textEl.textContent = "";
    this.continueEl.classList.add("hidden");

    this.typingTimer = window.setInterval(() => {
      this.charIndex += 1;
      this.textEl.textContent = this.fullText.slice(0, this.charIndex);
      if (this.charIndex % 3 === 0) {
        audio.typeBlip((this.charIndex % 5) * 14);
      }
      if (this.charIndex >= this.fullText.length) {
        this.finishTyping();
      }
    }, 20);
  }

  finishTyping() {
    this.clearTyping();
    this.charIndex = this.fullText.length;
    this.textEl.textContent = this.fullText;

    if (this.currentLine?.choices && this.currentLine.choices.length) {
      this.choicesEl.innerHTML = "";
      this.currentLine.choices.forEach((choice) => {
        const btn = document.createElement("button");
        btn.className = "rpg-btn";
        btn.textContent = choice.label;
        btn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          audio.click();
          if (choice.onSelect) choice.onSelect();
          if (this.queue.length) {
            this.nextLine();
          } else {
            this.close();
          }
        });
        this.choicesEl.appendChild(btn);
      });
      this.choicesEl.classList.remove("hidden");
      this.continueEl.classList.add("hidden");
    } else {
      this.continueEl.classList.remove("hidden");
    }
  }

  advance() {
    if (!this.active) return;
    if (this.charIndex < this.fullText.length) {
      this.finishTyping();
      return;
    }
    if (this.currentLine?.choices && this.currentLine.choices.length) {
      return;
    }
    audio.click();
    this.nextLine();
  }

  clearTyping() {
    if (this.typingTimer) {
      clearInterval(this.typingTimer);
      this.typingTimer = null;
    }
  }

  close() {
    this.clearTyping();
    this.active = false;
    this.currentLine = null;
    this.overlay.classList.add("hidden");
    const cb = this.onComplete;
    this.onComplete = null;
    if (cb) cb();
  }
}

export const dialogueBox = new DialogueBoxManager();
