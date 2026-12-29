/**
 * BootScene.js
 * Generates all procedural 32x32 pixel-art textures, creates animations,
 * and routes to PrologueScene (first play) or WorldScene (returning player).
 */

import { generateAllTextures } from "../utils/ProceduralTileset.js";
import { gameState } from "../state.js";

export class BootScene extends Phaser.Scene {
  constructor() {
    super("BootScene");
  }

  create() {
    const { width, height } = this.scale;
    this.cameras.main.setBackgroundColor("#120e18");

    const loadingText = this.add
      .text(width / 2, height / 2, "✦ Đang triệu hồi Học Viện Ma Pháp Lexis... ✦", {
        fontFamily: "'Cinzel', 'Be Vietnam Pro', sans-serif",
        fontSize: "20px",
        color: "#f5d76e"
      })
      .setOrigin(0.5);

    // Generate all procedural pixel-art tiles, sprites, buildings, and lighting halos
    generateAllTextures(this);

    // Register shared Phaser animations
    for (const dir of ["down", "up", "left", "right"]) {
      if (!this.anims.exists(`walk_${dir}`)) {
        this.anims.create({
          key: `walk_${dir}`,
          frames: [{ key: `player_${dir}_0` }, { key: `player_${dir}_1` }],
          frameRate: 6,
          repeat: -1
        });
      }
    }

    if (!this.anims.exists("fountain_anim")) {
      this.anims.create({
        key: "fountain_anim",
        frames: [{ key: "fountain_0" }, { key: "fountain_1" }],
        frameRate: 3,
        repeat: -1
      });
    }

    this.time.delayedCall(220, () => {
      loadingText.destroy();
      if (gameState.data.prologueCompleted) {
        this.scene.start("WorldScene");
      } else {
        this.scene.start("PrologueScene");
      }
    });
  }
}
