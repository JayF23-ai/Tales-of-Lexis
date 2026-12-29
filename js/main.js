/**
 * main.js — Phaser 3 WebGL 60 FPS Entry Point for TALES OF LEXIS
 */

import { BootScene } from "./scenes/BootScene.js";
import { PrologueScene } from "./scenes/PrologueScene.js";
import { WorldScene } from "./scenes/WorldScene.js";
import { InteriorScene } from "./scenes/InteriorScene.js";

const config = {
  type: Phaser.AUTO,
  parent: "phaser-container",
  width: window.innerWidth,
  height: window.innerHeight,
  backgroundColor: "#120e18",
  pixelArt: true,
  roundPixels: true,
  fps: {
    target: 60,
    forceSetTimeOut: false
  },
  physics: {
    default: "arcade",
    arcade: {
      gravity: { y: 0 },
      debug: false
    }
  },
  scale: {
    mode: Phaser.Scale.RESIZE,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  scene: [BootScene, PrologueScene, WorldScene, InteriorScene]
};

window.lexisGame = new Phaser.Game(config);
