/**
 * ProceduralTileset.js
 * Generates crisp 32x32 cozy-fantasy pixel-art tileset + Y-sortable sprites,
 * buildings, NPCs, Word Pet, Fog Monster, lighting halos, and UI portraits
 * directly into Phaser's texture cache. Zero external image dependencies.
 */

export const TILE_SIZE = 32;

export const TILES = {
  GRASS_1: 0,
  GRASS_2: 1,
  GRASS_FLOWER: 2,
  STONE_PATH: 3,
  PLAZA: 4,
  PLAZA_RUNE: 5,
  WATER_1: 6,
  WATER_2: 7,
  DIRT: 8,
  FLOWER_BED: 9,
  HEDGE: 10,
  STONE_WALL: 11,
  WOOD_FLOOR: 12,
  CARPET_ROYAL: 13,
  CARPET_TAVERN: 14,
  INT_WALL_TOP: 15,
  INT_WALL_SIDE: 16,
  DOORMAT: 17,
  FORGE_FLOOR: 18,
  BRIDGE: 19
};

function makeCanvasTex(scene, key, width, height, drawFn) {
  if (scene.textures.exists(key)) return;
  const tex = scene.textures.createCanvas(key, width, height);
  const ctx = tex.getContext();
  ctx.imageSmoothingEnabled = false;
  drawFn(ctx, width, height);
  tex.refresh();
}

function px(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
}

function drawTileAt(ctx, index, drawFn) {
  const ox = index * TILE_SIZE;
  ctx.save();
  ctx.translate(ox, 0);
  drawFn(ctx);
  ctx.restore();
}

export function generateAllTextures(scene) {
  // 1. MASTER TILESET (20 tiles x 32px = 640x32)
  makeCanvasTex(scene, "lexis_tiles", 20 * TILE_SIZE, TILE_SIZE, (ctx) => {
    // 0: GRASS_1
    drawTileAt(ctx, TILES.GRASS_1, (c) => {
      px(c, 0, 0, 32, 32, "#4f8f4d");
      px(c, 3, 5, 2, 4, "#5ea358");
      px(c, 14, 12, 2, 5, "#427b41");
      px(c, 24, 22, 2, 4, "#5ea358");
      px(c, 9, 25, 2, 3, "#427b41");
      px(c, 22, 6, 2, 3, "#64ad5d");
    });

    // 1: GRASS_2
    drawTileAt(ctx, TILES.GRASS_2, (c) => {
      px(c, 0, 0, 32, 32, "#559852");
      px(c, 5, 16, 2, 4, "#478545");
      px(c, 19, 8, 2, 4, "#67b060");
      px(c, 26, 20, 2, 4, "#478545");
      px(c, 12, 26, 3, 2, "#67b060");
    });

    // 2: GRASS_FLOWER
    drawTileAt(ctx, TILES.GRASS_FLOWER, (c) => {
      px(c, 0, 0, 32, 32, "#4f8f4d");
      px(c, 6, 8, 2, 2, "#ffe57f");
      px(c, 5, 9, 4, 2, "#fff8d6");
      px(c, 20, 20, 2, 2, "#ff9bb3");
      px(c, 19, 21, 4, 2, "#ffd1dc");
      px(c, 14, 15, 2, 2, "#9be7ff");
    });

    // 3: STONE_PATH
    drawTileAt(ctx, TILES.STONE_PATH, (c) => {
      px(c, 0, 0, 32, 32, "#9e8f77");
      const stones = [
        [2, 2, 12, 10, "#bfb096"],
        [16, 2, 14, 12, "#b5a68c"],
        [2, 14, 16, 10, "#b8a98f"],
        [20, 16, 10, 14, "#c4b59b"],
        [2, 26, 15, 5, "#b0a188"]
      ];
      for (const [x, y, w, h, col] of stones) {
        px(c, x, y, w, h, col);
        px(c, x, y, w, 2, "#d4c7af");
        px(c, x, y + h - 1, w, 1, "#857761");
      }
    });

    // 4: PLAZA
    drawTileAt(ctx, TILES.PLAZA, (c) => {
      px(c, 0, 0, 32, 32, "#c9bfa8");
      px(c, 1, 1, 30, 30, "#dcd3be");
      px(c, 2, 2, 28, 2, "#eae3d2");
      px(c, 0, 15, 32, 2, "#b5aa93");
      px(c, 15, 0, 2, 32, "#b5aa93");
    });

    // 5: PLAZA_RUNE
    drawTileAt(ctx, TILES.PLAZA_RUNE, (c) => {
      px(c, 0, 0, 32, 32, "#c9bfa8");
      px(c, 1, 1, 30, 30, "#d8cfba");
      px(c, 4, 4, 24, 24, "#cfc4ab");
      px(c, 6, 6, 20, 2, "#d4af37");
      px(c, 6, 24, 20, 2, "#d4af37");
      px(c, 6, 6, 2, 20, "#d4af37");
      px(c, 24, 6, 2, 20, "#d4af37");
      px(c, 14, 10, 4, 12, "#5eead4");
      px(c, 10, 14, 12, 4, "#5eead4");
    });

    // 6: WATER_1
    drawTileAt(ctx, TILES.WATER_1, (c) => {
      px(c, 0, 0, 32, 32, "#2f7fa3");
      px(c, 4, 7, 10, 2, "#5bc0de");
      px(c, 18, 19, 10, 2, "#5bc0de");
      px(c, 6, 25, 8, 2, "#3c97bd");
    });

    // 7: WATER_2
    drawTileAt(ctx, TILES.WATER_2, (c) => {
      px(c, 0, 0, 32, 32, "#2c799c");
      px(c, 10, 10, 11, 2, "#76d4f0");
      px(c, 3, 22, 9, 2, "#5bc0de");
      px(c, 20, 6, 7, 2, "#46a3c9");
    });

    // 8: DIRT
    drawTileAt(ctx, TILES.DIRT, (c) => {
      px(c, 0, 0, 32, 32, "#8c6b4a");
      px(c, 4, 6, 4, 3, "#7a5c3d");
      px(c, 18, 14, 5, 3, "#9c7956");
      px(c, 10, 24, 4, 3, "#7a5c3d");
    });

    // 9: FLOWER_BED
    drawTileAt(ctx, TILES.FLOWER_BED, (c) => {
      px(c, 0, 0, 32, 32, "#3d743c");
      px(c, 2, 2, 28, 28, "#4b8c47");
      const pts = [
        [6, 6, "#ff6b81"], [16, 8, "#ffd93d"], [24, 6, "#c084fc"],
        [8, 18, "#60a5fa"], [18, 20, "#ff6b81"], [25, 22, "#ffd93d"]
      ];
      for (const [x, y, col] of pts) {
        px(c, x, y, 4, 4, col);
        px(c, x + 1, y + 1, 2, 2, "#fff7d6");
      }
    });

    // 10: HEDGE
    drawTileAt(ctx, TILES.HEDGE, (c) => {
      px(c, 0, 0, 32, 32, "#244d2a");
      px(c, 2, 2, 28, 24, "#2f6635");
      px(c, 4, 4, 10, 8, "#3e8045");
      px(c, 16, 6, 11, 9, "#3e8045");
      px(c, 7, 14, 14, 8, "#37753e");
      px(c, 0, 26, 32, 6, "#1b3a1f");
    });

    // 11: STONE_WALL
    drawTileAt(ctx, TILES.STONE_WALL, (c) => {
      px(c, 0, 0, 32, 32, "#5b5d69");
      px(c, 0, 0, 32, 6, "#888b99");
      px(c, 2, 8, 13, 9, "#707382");
      px(c, 17, 8, 13, 9, "#686b7a");
      px(c, 2, 19, 10, 10, "#686b7a");
      px(c, 14, 19, 16, 10, "#707382");
      px(c, 0, 29, 32, 3, "#3d3f4a");
    });

    // 12: WOOD_FLOOR
    drawTileAt(ctx, TILES.WOOD_FLOOR, (c) => {
      px(c, 0, 0, 32, 32, "#8b5a34");
      for (let y = 0; y < 32; y += 8) {
        px(c, 0, y, 32, 7, y % 16 === 0 ? "#9c673d" : "#8f5d36");
        px(c, 0, y + 7, 32, 1, "#633d20");
      }
      px(c, 12, 0, 1, 8, "#633d20");
      px(c, 24, 8, 1, 8, "#633d20");
      px(c, 8, 16, 1, 8, "#633d20");
      px(c, 20, 24, 1, 8, "#633d20");
    });

    // 13: CARPET_ROYAL (Library)
    drawTileAt(ctx, TILES.CARPET_ROYAL, (c) => {
      px(c, 0, 0, 32, 32, "#6b1d2f");
      px(c, 2, 2, 28, 28, "#88243b");
      px(c, 4, 4, 24, 2, "#d4af37");
      px(c, 4, 26, 24, 2, "#d4af37");
      px(c, 13, 13, 6, 6, "#d4af37");
      px(c, 14, 14, 4, 4, "#88243b");
    });

    // 14: CARPET_TAVERN
    drawTileAt(ctx, TILES.CARPET_TAVERN, (c) => {
      px(c, 0, 0, 32, 32, "#7c4724");
      px(c, 2, 2, 28, 28, "#9e5c2c");
      px(c, 5, 5, 22, 22, "#b57238");
      px(c, 8, 8, 16, 16, "#8c4d23");
    });

    // 15: INT_WALL_TOP
    drawTileAt(ctx, TILES.INT_WALL_TOP, (c) => {
      px(c, 0, 0, 32, 32, "#2f241d");
      px(c, 0, 24, 32, 8, "#47362b");
      px(c, 0, 29, 32, 3, "#d4af37");
    });

    // 16: INT_WALL_SIDE
    drawTileAt(ctx, TILES.INT_WALL_SIDE, (c) => {
      px(c, 0, 0, 32, 18, "#d9ccb4");
      px(c, 0, 18, 32, 14, "#634129");
      px(c, 0, 17, 32, 2, "#452b19");
      px(c, 4, 20, 10, 10, "#754d31");
      px(c, 18, 20, 10, 10, "#754d31");
    });

    // 17: DOORMAT
    drawTileAt(ctx, TILES.DOORMAT, (c) => {
      px(c, 0, 0, 32, 32, "#8b5a34");
      px(c, 3, 5, 26, 22, "#c28f46");
      px(c, 5, 7, 22, 18, "#d9a959");
      px(c, 9, 13, 14, 6, "#8f5d24");
    });

    // 18: FORGE_FLOOR
    drawTileAt(ctx, TILES.FORGE_FLOOR, (c) => {
      px(c, 0, 0, 32, 32, "#484952");
      px(c, 2, 2, 13, 12, "#595b66");
      px(c, 17, 4, 13, 11, "#52545e");
      px(c, 3, 17, 14, 12, "#52545e");
      px(c, 19, 18, 11, 11, "#5d5f6b");
    });

    // 19: BRIDGE
    drawTileAt(ctx, TILES.BRIDGE, (c) => {
      px(c, 0, 0, 32, 32, "#2f7fa3");
      px(c, 0, 2, 32, 28, "#7d4f2a");
      for (let x = 0; x < 32; x += 6) {
        px(c, x, 3, 5, 26, "#9c6538");
      }
      px(c, 0, 2, 32, 3, "#593519");
      px(c, 0, 27, 32, 3, "#593519");
    });
  });

  // 2. TREES (Split Trunk + Canopy for natural Y-Sorting!)
  makeCanvasTex(scene, "tree_trunk", 32, 40, (c) => {
    px(c, 8, 30, 16, 8, "rgba(0,0,0,0.28)");
    px(c, 11, 8, 10, 26, "#694227");
    px(c, 13, 10, 4, 22, "#805232");
    px(c, 9, 28, 4, 6, "#57351e");
    px(c, 19, 28, 4, 6, "#57351e");
  });

  makeCanvasTex(scene, "tree_canopy", 68, 56, (c) => {
    c.fillStyle = "#22542b";
    c.beginPath(); c.arc(34, 30, 26, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#2f7038";
    c.beginPath(); c.arc(24, 24, 18, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(44, 25, 17, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#419149";
    c.beginPath(); c.arc(34, 18, 17, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#5cb35e";
    c.beginPath(); c.arc(28, 14, 9, 0, Math.PI * 2); c.fill();
    px(c, 22, 18, 3, 3, "#8ce07e");
    px(c, 42, 20, 3, 3, "#8ce07e");
  });

  makeCanvasTex(scene, "tree_canopy_gold", 68, 56, (c) => {
    c.fillStyle = "#8a4b1e";
    c.beginPath(); c.arc(34, 30, 26, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#ba6c28";
    c.beginPath(); c.arc(24, 24, 18, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(44, 25, 17, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#e09a38";
    c.beginPath(); c.arc(34, 18, 17, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#f7ca59";
    c.beginPath(); c.arc(29, 14, 9, 0, Math.PI * 2); c.fill();
  });

  // 3. BUILDINGS (Split Base + Roof so player walks naturally behind roofs!)
  // Grand Library (Đại Thư Viện)
  makeCanvasTex(scene, "building_library_base", 192, 96, (c) => {
    px(c, 4, 86, 184, 10, "rgba(0,0,0,0.28)");
    px(c, 8, 8, 176, 82, "#d8cfb8");
    px(c, 8, 72, 176, 18, "#8e887a");
    // Pillars
    for (const x of [14, 52, 130, 168]) {
      px(c, x, 10, 10, 78, "#efe9d8");
      px(c, x + 8, 10, 2, 78, "#b5ac97");
    }
    // Stained glass windows
    for (const x of [28, 144]) {
      px(c, x, 24, 20, 32, "#243b6b");
      px(c, x + 2, 26, 16, 28, "#4ba3e3");
      px(c, x + 9, 26, 2, 28, "#d4af37");
      px(c, x + 2, 39, 16, 2, "#d4af37");
    }
    // Grand Arch Door
    px(c, 74, 34, 44, 56, "#4d2f1a");
    px(c, 78, 38, 36, 52, "#6e4223");
    px(c, 95, 38, 2, 52, "#3b2211");
    px(c, 90, 62, 3, 4, "#d4af37");
    px(c, 99, 62, 3, 4, "#d4af37");
    // Gold emblem above door
    px(c, 86, 16, 20, 12, "#29467a");
    px(c, 94, 18, 4, 8, "#f5d36c");
    px(c, 90, 20, 12, 4, "#f5d36c");
  });

  makeCanvasTex(scene, "building_library_roof", 208, 76, (c) => {
    // Deep sapphire tiled roof with golden trim
    px(c, 8, 28, 192, 44, "#1e3a6e");
    px(c, 20, 14, 168, 20, "#274b8c");
    px(c, 42, 4, 124, 14, "#315ca8");
    for (let y = 32; y < 68; y += 10) {
      px(c, 10, y, 188, 2, "#162c54");
    }
    px(c, 6, 68, 196, 6, "#d4af37");
    // Golden spire
    px(c, 100, 0, 8, 16, "#f5d36c");
  });

  // Cozy Tavern (Quán Trọ & Gacha)
  makeCanvasTex(scene, "building_tavern_base", 160, 88, (c) => {
    px(c, 4, 78, 152, 10, "rgba(0,0,0,0.28)");
    px(c, 8, 8, 144, 74, "#e6d5b8");
    // Timber beams
    px(c, 8, 8, 8, 74, "#6b4226");
    px(c, 144, 8, 8, 74, "#6b4226");
    px(c, 8, 66, 144, 16, "#7a6d5c");
    px(c, 8, 36, 144, 5, "#6b4226");
    // Warm glowing windows
    for (const x of [24, 110]) {
      px(c, x, 18, 26, 20, "#59351c");
      px(c, x + 3, 21, 20, 14, "#ffcf66");
      px(c, x + 12, 21, 2, 14, "#59351c");
    }
    // Tavern Door
    px(c, 62, 34, 36, 48, "#523018");
    px(c, 66, 38, 28, 44, "#7a4925");
    px(c, 86, 58, 4, 4, "#f5d36c");
    // Hanging mug sign
    px(c, 102, 46, 14, 14, "#3b2314");
    px(c, 105, 49, 8, 8, "#f5c542");
  });

  makeCanvasTex(scene, "building_tavern_roof", 176, 68, (c) => {
    px(c, 6, 24, 164, 40, "#8f3224");
    px(c, 18, 10, 140, 18, "#a83e2d");
    px(c, 34, 2, 108, 12, "#bf4b37");
    for (let y = 28; y < 60; y += 9) {
      px(c, 8, y, 160, 2, "#6e2318");
    }
    px(c, 4, 60, 168, 6, "#5c3419");
    // Chimney
    px(c, 132, 0, 16, 22, "#6e6862");
    px(c, 130, 0, 20, 5, "#8c857d");
  });

  // Blacksmith Forge (Lò Rèn)
  makeCanvasTex(scene, "building_forge_base", 128, 78, (c) => {
    px(c, 4, 68, 120, 10, "rgba(0,0,0,0.28)");
    px(c, 8, 8, 112, 64, "#5c5d66");
    px(c, 12, 12, 104, 56, "#6e707a");
    // Glowing furnace arch
    px(c, 22, 30, 34, 42, "#29272b");
    px(c, 26, 36, 26, 32, "#e85d1a");
    px(c, 30, 44, 18, 22, "#ffbe3b");
    // Tool rack
    px(c, 74, 24, 34, 36, "#45464f");
    px(c, 80, 30, 6, 24, "#b8c0cc");
    px(c, 94, 34, 8, 20, "#d4af37");
  });

  makeCanvasTex(scene, "building_forge_roof", 144, 56, (c) => {
    px(c, 6, 18, 132, 34, "#3b3d47");
    px(c, 16, 6, 112, 16, "#4d505c");
    px(c, 4, 48, 136, 6, "#282a33");
    px(c, 22, 0, 18, 20, "#4a4b52");
  });

  // 4. LANDMARK PROPS
  // Fountain (2 animation frames)
  for (let f = 0; f < 2; f++) {
    makeCanvasTex(scene, `fountain_${f}`, 64, 64, (c) => {
      c.fillStyle = "rgba(0,0,0,0.25)";
      c.beginPath(); c.ellipse(32, 54, 28, 10, 0, 0, Math.PI * 2); c.fill();
      // Basin
      c.fillStyle = "#b5aea0";
      c.beginPath(); c.ellipse(32, 42, 26, 14, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = "#3bb4d6";
      c.beginPath(); c.ellipse(32, 40, 21, 10, 0, 0, Math.PI * 2); c.fill();
      // Pillar & glowing rune crystal
      px(c, 26, 18, 12, 22, "#d8d1c1");
      px(c, 22, 24, 20, 4, "#e8e2d3");
      px(c, 28, 6 + f * 2, 8, 10, "#67f5e2");
      px(c, 30, 8 + f * 2, 4, 6, "#d9fff9");
      // Water jets
      px(c, 18, 30 + f * 3, 4, 8, "#8be9fd");
      px(c, 42, 32 - f * 2, 4, 8, "#8be9fd");
    });
  }

  // Ranking Board (Bảng Vàng Học Vị)
  makeCanvasTex(scene, "board_ranking", 48, 48, (c) => {
    px(c, 6, 40, 36, 6, "rgba(0,0,0,0.25)");
    px(c, 10, 24, 5, 20, "#5c3920");
    px(c, 33, 24, 5, 20, "#5c3920");
    px(c, 4, 6, 40, 26, "#4d2d18");
    px(c, 7, 9, 34, 20, "#8c5b32");
    px(c, 4, 4, 40, 4, "#d4af37");
    // Gold parchment notices
    px(c, 10, 12, 10, 12, "#f7e8c1");
    px(c, 24, 11, 13, 14, "#fff2cc");
    px(c, 26, 14, 9, 2, "#b58624");
    px(c, 26, 18, 7, 2, "#755221");
  });

  // House Shrine (Điểm Đổi Phân Viện)
  makeCanvasTex(scene, "house_shrine", 48, 56, (c) => {
    px(c, 8, 48, 32, 6, "rgba(0,0,0,0.25)");
    px(c, 10, 38, 28, 12, "#9c9689");
    px(c, 14, 16, 20, 24, "#cfc8b8");
    px(c, 18, 6, 12, 12, "#e8e2d3");
    // 3 House Gems
    px(c, 16, 22, 4, 6, "#e05a47");
    px(c, 22, 20, 4, 8, "#4da6ff");
    px(c, 28, 22, 4, 6, "#b87cff");
  });

  // Lantern Post
  makeCanvasTex(scene, "lantern_post", 24, 48, (c) => {
    px(c, 6, 42, 12, 5, "rgba(0,0,0,0.28)");
    px(c, 10, 14, 4, 30, "#2f333d");
    px(c, 8, 40, 8, 4, "#444a57");
    px(c, 6, 4, 12, 12, "#2a2d36");
    px(c, 8, 6, 8, 8, "#ffd66b");
    px(c, 10, 8, 4, 4, "#fff7d6");
    px(c, 5, 2, 14, 3, "#d4af37");
  });

  // Hidden Chests
  makeCanvasTex(scene, "chest_closed", 32, 32, (c) => {
    px(c, 4, 25, 24, 5, "rgba(0,0,0,0.28)");
    px(c, 4, 10, 24, 17, "#6e3f1d");
    px(c, 6, 12, 20, 13, "#965828");
    px(c, 4, 16, 24, 3, "#d4af37");
    px(c, 13, 14, 6, 7, "#f5d36c");
    px(c, 15, 16, 2, 3, "#3b2314");
  });

  makeCanvasTex(scene, "chest_open", 32, 32, (c) => {
    px(c, 4, 25, 24, 5, "rgba(0,0,0,0.28)");
    px(c, 4, 5, 24, 9, "#5c3316");
    px(c, 4, 14, 24, 13, "#874e23");
    px(c, 6, 13, 20, 5, "#ffe066");
    px(c, 4, 18, 24, 2, "#d4af37");
  });

  // Interactive Grass Tuft
  makeCanvasTex(scene, "grass_tuft", 28, 22, (c) => {
    px(c, 4, 12, 4, 8, "#2e6b34");
    px(c, 9, 6, 4, 14, "#3f8c46");
    px(c, 14, 9, 4, 11, "#2e6b34");
    px(c, 19, 11, 4, 9, "#4da653");
    px(c, 11, 4, 2, 4, "#6cc76e");
  });

  // Glowing Door Portal Ring
  makeCanvasTex(scene, "door_portal", 38, 20, (c) => {
    c.strokeStyle = "#f5d36c";
    c.lineWidth = 3;
    c.beginPath(); c.ellipse(19, 10, 15, 7, 0, 0, Math.PI * 2); c.stroke();
    c.fillStyle = "rgba(245, 211, 108, 0.28)";
    c.beginPath(); c.ellipse(19, 10, 13, 5, 0, 0, Math.PI * 2); c.fill();
  });

  // Fog of Oblivion Cloud
  makeCanvasTex(scene, "fog_cloud", 96, 96, (c) => {
    const grad = c.createRadialGradient(48, 48, 8, 48, 48, 46);
    grad.addColorStop(0, "rgba(74, 42, 110, 0.88)");
    grad.addColorStop(0.55, "rgba(44, 24, 74, 0.72)");
    grad.addColorStop(1, "rgba(26, 14, 48, 0)");
    c.fillStyle = grad;
    c.fillRect(0, 0, 96, 96);
  });

  // Night Light Halos (ADD blend mode)
  makeCanvasTex(scene, "glow_warm", 160, 160, (c) => {
    const g = c.createRadialGradient(80, 80, 6, 80, 80, 78);
    g.addColorStop(0, "rgba(255, 224, 130, 0.85)");
    g.addColorStop(0.45, "rgba(255, 175, 75, 0.35)");
    g.addColorStop(1, "rgba(255, 140, 40, 0)");
    c.fillStyle = g;
    c.fillRect(0, 0, 160, 160);
  });

  makeCanvasTex(scene, "glow_cyan", 160, 160, (c) => {
    const g = c.createRadialGradient(80, 80, 6, 80, 80, 78);
    g.addColorStop(0, "rgba(110, 245, 230, 0.8)");
    g.addColorStop(0.45, "rgba(65, 185, 225, 0.32)");
    g.addColorStop(1, "rgba(40, 120, 200, 0)");
    c.fillStyle = g;
    c.fillRect(0, 0, 160, 160);
  });

  // Interior Props
  makeCanvasTex(scene, "bookshelf", 48, 64, (c) => {
    px(c, 2, 58, 44, 6, "rgba(0,0,0,0.28)");
    px(c, 2, 2, 44, 58, "#52321b");
    px(c, 5, 5, 38, 50, "#3b2312");
    const bookColors = ["#c44536", "#2a6f97", "#d4af37", "#4f772d", "#8338ec", "#e07a5f"];
    for (let row = 0; row < 4; row++) {
      const y = 8 + row * 12;
      px(c, 5, y + 9, 38, 3, "#6e4223");
      for (let x = 7; x < 40; x += 5) {
        const col = bookColors[(x + row * 3) % bookColors.length];
        px(c, x, y, 4, 9, col);
      }
    }
  });

  makeCanvasTex(scene, "library_table", 64, 40, (c) => {
    px(c, 4, 34, 56, 6, "rgba(0,0,0,0.25)");
    px(c, 4, 6, 56, 20, "#8f5b32");
    px(c, 6, 8, 52, 16, "#a86e3e");
    px(c, 8, 26, 6, 10, "#5e3a1e");
    px(c, 50, 26, 6, 10, "#5e3a1e");
    // Open book on table
    px(c, 24, 11, 16, 10, "#fff5db");
    px(c, 31, 11, 2, 10, "#bfa880");
  });

  makeCanvasTex(scene, "tavern_table", 48, 40, (c) => {
    px(c, 4, 34, 40, 6, "rgba(0,0,0,0.25)");
    c.fillStyle = "#8a5328";
    c.beginPath(); c.ellipse(24, 16, 20, 11, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#a66735";
    c.beginPath(); c.ellipse(24, 14, 18, 9, 0, 0, Math.PI * 2); c.fill();
    px(c, 20, 25, 8, 12, "#5c3619");
    // Mug on table
    px(c, 18, 10, 5, 6, "#f5c542");
    px(c, 18, 9, 5, 2, "#fff8e7");
  });

  makeCanvasTex(scene, "tavern_counter", 128, 44, (c) => {
    px(c, 2, 38, 124, 6, "rgba(0,0,0,0.28)");
    px(c, 4, 6, 120, 34, "#59351b");
    px(c, 2, 4, 124, 12, "#9e6334");
    px(c, 4, 6, 120, 6, "#b5743f");
    px(c, 20, 18, 28, 16, "#704322");
    px(c, 80, 18, 28, 16, "#704322");
    // Bottles / mugs
    px(c, 30, 2, 5, 6, "#58b368");
    px(c, 40, 2, 5, 6, "#d97742");
    px(c, 92, 3, 6, 5, "#f5c542");
  });

  // 5. CHARACTER SPRITES (Player 4-dir + 2 walk frames, 6 NPCs, Word Pet, Fog Monster)
  const drawHumanoid = (c, opts, dir = "down", step = 0) => {
    const { cloak, hair, skin = "#f6cfa6", trim = "#d4af37", hat = null, beard = false } = opts;
    // Shadow
    c.fillStyle = "rgba(0,0,0,0.3)";
    c.beginPath(); c.ellipse(16, 36, 9, 4, 0, 0, Math.PI * 2); c.fill();
    // Legs (animated step)
    const leftY = step === 1 ? 30 : 31;
    const rightY = step === 1 ? 31 : 30;
    px(c, 11, leftY, 4, 6, "#2c2a35");
    px(c, 17, rightY, 4, 6, "#2c2a35");
    // Body / Cloak
    px(c, 9, 18, 14, 14, cloak);
    px(c, 10, 19, 12, 2, trim);
    px(c, 14, 21, 4, 10, trim);
    // Arms
    px(c, 6, 20 + (step ? 1 : 0), 3, 9, cloak);
    px(c, 23, 20 + (step ? 0 : 1), 3, 9, cloak);
    // Head
    px(c, 10, 6, 12, 12, skin);
    // Hair
    px(c, 9, 4, 14, 5, hair);
    if (dir === "up") {
      px(c, 9, 6, 14, 11, hair);
    } else if (dir === "left") {
      px(c, 15, 6, 8, 11, hair);
      px(c, 11, 11, 2, 2, "#1c1926");
    } else if (dir === "right") {
      px(c, 9, 6, 8, 11, hair);
      px(c, 19, 11, 2, 2, "#1c1926");
    } else {
      px(c, 9, 6, 2, 7, hair);
      px(c, 21, 6, 2, 7, hair);
      px(c, 12, 11, 2, 2, "#1c1926");
      px(c, 18, 11, 2, 2, "#1c1926");
      if (beard) {
        px(c, 11, 15, 10, 5, "#eef2f7");
      }
    }
    if (hat) {
      px(c, 6, 4, 20, 3, hat);
      px(c, 10, 0, 12, 5, hat);
    }
  };

  // Player 4 directions x 2 frames
  const playerStyle = { cloak: "#2c5ea8", hair: "#4a2c2a", trim: "#f5d36c" };
  for (const dir of ["down", "up", "left", "right"]) {
    for (let step = 0; step < 2; step++) {
      makeCanvasTex(scene, `player_${dir}_${step}`, 32, 40, (c) => {
        drawHumanoid(c, playerStyle, dir, step);
      });
    }
  }

  // NPCs
  const npcDefs = {
    npc_headmaster: { cloak: "#3b2c78", hair: "#e8edf5", trim: "#f5d36c", hat: "#2b1f5e", beard: true },
    npc_blacksmith: { cloak: "#7a3424", hair: "#c45123", trim: "#a8aeb8", beard: true },
    npc_scholar: { cloak: "#1d6b75", hair: "#3d2b56", trim: "#7ce8ff" },
    npc_guide: { cloak: "#2f7846", hair: "#b87a3d", trim: "#f5d36c", hat: "#245c36" },
    npc_librarian: { cloak: "#69418a", hair: "#e8b86d", trim: "#f5d36c" },
    npc_innkeeper: { cloak: "#9c4b2c", hair: "#5c3b28", trim: "#fff0d1" }
  };
  for (const [key, style] of Object.entries(npcDefs)) {
    makeCanvasTex(scene, key, 32, 40, (c) => drawHumanoid(c, style, "down", 0));
  }

  // Word Pet (Lumi Egg)
  makeCanvasTex(scene, "pet_egg", 24, 28, (c) => {
    c.fillStyle = "rgba(100, 235, 255, 0.25)";
    c.beginPath(); c.ellipse(12, 15, 11, 12, 0, 0, Math.PI * 2); c.fill();
    // Tiny wings
    px(c, 1, 11, 4, 6, "#fff8e7");
    px(c, 19, 11, 4, 6, "#fff8e7");
    // Egg shell
    c.fillStyle = "#fff5e1";
    c.beginPath(); c.ellipse(12, 15, 7, 9, 0, 0, Math.PI * 2); c.fill();
    // Glowing rune markings
    px(c, 10, 12, 4, 2, "#4fd1c5");
    px(c, 11, 10, 2, 6, "#4fd1c5");
    px(c, 9, 18, 6, 2, "#d4af37");
  });

  // Fog Monster (Prologue Battle Boss)
  makeCanvasTex(scene, "fog_monster", 96, 96, (c) => {
    // Swirling outer mist
    const g = c.createRadialGradient(48, 50, 10, 48, 50, 44);
    g.addColorStop(0, "rgba(116, 62, 179, 0.95)");
    g.addColorStop(0.65, "rgba(49, 25, 84, 0.9)");
    g.addColorStop(1, "rgba(20, 10, 38, 0)");
    c.fillStyle = g;
    c.fillRect(0, 0, 96, 96);
    // Core silhouette
    c.fillStyle = "#22123b";
    c.beginPath(); c.arc(48, 48, 26, 0, Math.PI * 2); c.fill();
    // Horns / wisps
    px(c, 26, 16, 8, 16, "#3b1f66");
    px(c, 62, 16, 8, 16, "#3b1f66");
    // Glowing amber eyes
    px(c, 34, 42, 9, 6, "#ffbe3b");
    px(c, 53, 42, 9, 6, "#ffbe3b");
    px(c, 37, 44, 3, 3, "#fff6d6");
    px(c, 56, 44, 3, 3, "#fff6d6");
    // Jagged rune mouth
    px(c, 38, 56, 20, 4, "#b87cff");
    px(c, 42, 60, 4, 4, "#b87cff");
    px(c, 50, 60, 4, 4, "#b87cff");
  });
}

/**
 * Draws crisp pixel-art character portraits directly onto HUD / DialogueBox canvases.
 */
export function drawPortrait(canvas, id = "player", houseColor = "#2c5ea8") {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, w, h);

  // Cozy background radial
  const bg = ctx.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w * 0.7);
  bg.addColorStop(0, "#3a2d4c");
  bg.addColorStop(1, "#1a1426");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const styles = {
    player: { cloak: houseColor, hair: "#4a2c2a", skin: "#f6cfa6", trim: "#f5d36c" },
    headmaster: { cloak: "#3b2c78", hair: "#eef2f7", skin: "#f2c69c", trim: "#f5d36c", hat: "#2b1f5e", beard: true },
    blacksmith: { cloak: "#7a3424", hair: "#c45123", skin: "#e6b48a", trim: "#a8aeb8", beard: true },
    scholar: { cloak: "#1d6b75", hair: "#3d2b56", skin: "#f6cfa6", trim: "#7ce8ff" },
    guide: { cloak: "#2f7846", hair: "#b87a3d", skin: "#f2c69c", trim: "#f5d36c", hat: "#245c36" },
    librarian: { cloak: "#69418a", hair: "#e8b86d", skin: "#f8d8b8", trim: "#f5d36c" },
    innkeeper: { cloak: "#9c4b2c", hair: "#5c3b28", skin: "#f2c69c", trim: "#fff0d1" }
  };

  const s = styles[id] || styles.player;
  const u = w / 24;

  // Shoulders / Cloak
  px(ctx, 4 * u, 16 * u, 16 * u, 8 * u, s.cloak);
  px(ctx, 9 * u, 16 * u, 6 * u, 8 * u, s.trim);
  // Head
  px(ctx, 7 * u, 6 * u, 10 * u, 10 * u, s.skin);
  // Hair
  px(ctx, 6 * u, 4 * u, 12 * u, 4 * u, s.hair);
  px(ctx, 6 * u, 6 * u, 2 * u, 6 * u, s.hair);
  px(ctx, 16 * u, 6 * u, 2 * u, 6 * u, s.hair);
  // Eyes
  px(ctx, 9 * u, 10 * u, 2 * u, 2 * u, "#1b1724");
  px(ctx, 13 * u, 10 * u, 2 * u, 2 * u, "#1b1724");
  // Beard
  if (s.beard) {
    px(ctx, 7 * u, 13 * u, 10 * u, 4 * u, "#eef2f7");
  }
  // Hat
  if (s.hat) {
    px(ctx, 4 * u, 4 * u, 16 * u, 2 * u, s.hat);
    px(ctx, 7 * u, 1 * u, 10 * u, 3 * u, s.hat);
  }
}
