/**
 * WorldScene.js — Khuôn Viên Chính Học Viện Ma Pháp Lexis (60x45 Tilemap, 32px tiles)
 * 6-Layer Architecture:
 *  1) Ground (Tilemap Layer)
 *  2) Decoration/Paths (Tilemap Layer)
 *  3) Collision (Tilemap collision + Static Physics colliders with smooth sliding)
 *  4) Y-Sorted Objects (Player, Word Pet, 4 NPCs, Tree Trunks, Building Facades, Chests, Lanterns, Grass Tufts)
 *  5) Roof/Canopy (Tree Canopies & Building Roofs for natural walk-behind occlusion)
 *  6) Lighting/Fog (Day/Night ambient overlay + Warm Lantern/Fountain ADD glows + Fog of Oblivion gates)
 */

import { TILE_SIZE, TILES } from "../utils/ProceduralTileset.js";
import { gameState } from "../state.js";
import { audio } from "../audio.js";
import { SECRET_CHEST_WORDS, getVocabById } from "../data/vocab.js";
import { hudManager } from "../ui/HUDManager.js";
import { dialogueBox } from "../ui/DialogueBox.js";

const MAP_W = 60;
const MAP_H = 45;

export class WorldScene extends Phaser.Scene {
  constructor() {
    super("WorldScene");
  }

  init(data) {
    this.spawnOverride = data && typeof data.spawnX === "number" ? { x: data.spawnX, y: data.spawnY } : null;
  }

  create() {
    hudManager.showHUD();
    hudManager.setLocation("Quảng Trường Cổ Ngữ · Học Viện Lexis");
    this.cameras.main.fadeIn(260, 10, 8, 18);

    this.isTransitioning = false;
    this.clickTarget = null;
    this.ySortables = [];
    this.interactables = [];
    this.grassTufts = [];
    this.nightLights = [];
    this.fogElements = [];
    this.fogColliders = [];
    this.waterTiles = [];
    this.waterFrame = 0;

    // 1 & 2. Build 60x45 Multi-layer Tilemap (Ground + Decor/Paths)
    this.buildTilemap();

    // 3. Static Physics Collision Group
    this.colliders = this.physics.add.staticGroup();

    // 4 & 5. Build Landmarks, Buildings (Base + Roof), Trees (Trunk + Canopy), Lanterns, Chests, Grass, NPCs
    this.buildBuildingsAndLandmarks();
    this.buildTreesAndNature();
    this.buildLanterns();
    this.buildHiddenChests();
    this.buildNPCs();
    this.buildFogGates();

    // Player & Word Pet
    this.createPlayerAndPet();

    // 6. Lighting / Day-Night Layer
    this.buildLightingLayer();

    // Camera setup
    const worldW = MAP_W * TILE_SIZE;
    const worldH = MAP_H * TILE_SIZE;
    this.physics.world.setBounds(TILE_SIZE, TILE_SIZE, worldW - TILE_SIZE * 2, worldH - TILE_SIZE * 2);
    this.cameras.main.setBounds(0, 0, worldW, worldH);
    this.cameras.main.startFollow(this.player, true, 0.12, 0.12);
    this.cameras.main.setZoom(window.innerWidth < 720 ? 1.15 : 1.35);

    // Collisions
    this.physics.add.collider(this.player, this.groundLayer);
    this.physics.add.collider(this.player, this.colliders);

    // Inputs (Keyboard + Click-to-Move + Mobile)
    this.setupInputs();

    // Connect HUD callbacks
    hudManager.onMobileInteract = () => this.tryInteract();
    hudManager.onWorldSettingChange = (kind) => {
      if (kind === "unlockAll") this.syncFogGates();
      if (kind === "daynight") this.updateDayNightVisuals(true);
    };

    // Subtle animated water shimmer timer
    this.time.addEvent({
      delay: 700,
      loop: true,
      callback: () => {
        this.waterFrame = 1 - this.waterFrame;
        const tileIdx = this.waterFrame === 0 ? TILES.WATER_1 : TILES.WATER_2;
        for (const t of this.waterTiles) {
          t.index = tileIdx;
        }
      }
    });

    // Gentle Day/Night clock progression (1 in-game minute every 1.2s when auto)
    this.time.addEvent({
      delay: 1200,
      loop: true,
      callback: () => {
        if (gameState.data.world.isNightOverride === null) {
          gameState.data.world.timeMinutes = (gameState.data.world.timeMinutes + 1) % 1440;
          hudManager.refresh();
        }
      }
    });

    // Click ripple indicator
    this.clickMarker = this.add.circle(0, 0, 8, 0xf5d76e, 0).setDepth(5);
  }

  /* ========================================================================
     1 & 2. TILEMAP CONSTRUCTION (60x45)
     ======================================================================== */
  buildTilemap() {
    const groundData = Array.from({ length: MAP_H }, (_, y) =>
      Array.from({ length: MAP_W }, (_, x) => {
        // Outer stone boundary wall
        if (x === 0 || y === 0 || x === MAP_W - 1 || y === MAP_H - 1) return TILES.STONE_WALL;
        if (x === 1 || y === 1 || x === MAP_W - 2 || y === MAP_H - 2) return TILES.HEDGE;
        // Scenic academy canal across the south (y 36..37)
        if (y === 36 || y === 37) {
          return x >= 28 && x <= 32 ? TILES.BRIDGE : TILES.WATER_1;
        }
        // Deterministic grass variations
        const h = (x * 73 + y * 37) % 17;
        if (h === 0) return TILES.GRASS_FLOWER;
        if (h % 3 === 0) return TILES.GRASS_2;
        return TILES.GRASS_1;
      })
    );

    // Open border gate passages in the outer hedge
    for (let x = 28; x <= 32; x++) {
      groundData[1][x] = TILES.STONE_PATH;
      groundData[MAP_H - 2][x] = TILES.STONE_PATH;
    }
    for (let y = 21; y <= 25; y++) {
      groundData[y][1] = TILES.STONE_PATH;
      groundData[y][MAP_W - 2] = TILES.STONE_PATH;
    }

    const decorData = Array.from({ length: MAP_H }, () => Array(MAP_W).fill(-1));

    const fillRect = (arr, x1, y1, x2, y2, tile) => {
      for (let y = y1; y <= y2; y++) {
        for (let x = x1; x <= x2; x++) {
          if (y > 0 && y < MAP_H - 1 && x > 0 && x < MAP_W - 1) arr[y][x] = tile;
        }
      }
    };

    // Quảng Trường Cổ Ngữ (Central Plaza: 24..36, 18..28)
    fillRect(decorData, 24, 18, 36, 28, TILES.PLAZA);
    // Decorative Rune Ring around Fountain
    for (const [rx, ry] of [
      [28, 20], [32, 20], [28, 24], [32, 24],
      [30, 19], [30, 25], [27, 22], [33, 22]
    ]) {
      decorData[ry][rx] = TILES.PLAZA_RUNE;
    }

    // Main Cardinal Cobblestone Roads
    fillRect(decorData, 29, 2, 31, 17, TILES.STONE_PATH);   // North road to Tháp Cổ Ngữ
    fillRect(decorData, 29, 29, 31, 35, TILES.STONE_PATH);  // South road to bridge
    fillRect(decorData, 29, 38, 31, 42, TILES.STONE_PATH);  // Beyond bridge
    fillRect(decorData, 2, 22, 23, 24, TILES.STONE_PATH);   // West road to Arena
    fillRect(decorData, 37, 22, 57, 24, TILES.STONE_PATH);  // East road to Grammar Forest

    // Promenade to Đại Thư Viện (north-west)
    fillRect(decorData, 17, 15, 19, 22, TILES.STONE_PATH);
    fillRect(decorData, 15, 15, 23, 17, TILES.PLAZA);

    // Promenade to Quán Trọ & Gacha (east)
    fillRect(decorData, 43, 18, 45, 22, TILES.STONE_PATH);
    fillRect(decorData, 41, 18, 47, 19, TILES.STONE_PATH);

    // Slate Forge Courtyard (west/south-west)
    fillRect(decorData, 10, 27, 19, 33, TILES.FORGE_FLOOR);
    fillRect(decorData, 14, 24, 16, 27, TILES.STONE_PATH);

    // Cozy Flower Beds framing the Plaza
    fillRect(decorData, 23, 18, 23, 20, TILES.FLOWER_BED);
    fillRect(decorData, 37, 18, 37, 20, TILES.FLOWER_BED);
    fillRect(decorData, 23, 26, 23, 28, TILES.FLOWER_BED);
    fillRect(decorData, 37, 26, 37, 28, TILES.FLOWER_BED);

    // Create Ground Tilemap
    this.map = this.make.tilemap({ data: groundData, tileWidth: TILE_SIZE, tileHeight: TILE_SIZE });
    const tileset = this.map.addTilesetImage("lexis_tiles", "lexis_tiles", TILE_SIZE, TILE_SIZE, 0, 0);
    this.groundLayer = this.map.createLayer(0, tileset, 0, 0);
    this.groundLayer.setDepth(0);
    this.groundLayer.setCollision([TILES.WATER_1, TILES.WATER_2, TILES.HEDGE, TILES.STONE_WALL]);

    // Collect water tiles for shimmer animation
    this.groundLayer.forEachTile((tile) => {
      if (tile.index === TILES.WATER_1) this.waterTiles.push(tile);
    });

    // Create Decoration/Paths Tilemap
    this.decorMap = this.make.tilemap({ data: decorData, tileWidth: TILE_SIZE, tileHeight: TILE_SIZE });
    const decorTileset = this.decorMap.addTilesetImage("lexis_tiles", "lexis_tiles", TILE_SIZE, TILE_SIZE, 0, 0);
    this.decorLayer = this.decorMap.createLayer(0, decorTileset, 0, 0);
    this.decorLayer.setDepth(1);
  }

  /* ========================================================================
     3, 4 & 5. BUILDINGS, LANDMARKS, Y-SORTED OBJECTS & CANOPIES
     ======================================================================== */
  addStaticBox(x, y, w, h) {
    const rect = this.add.rectangle(x, y, w, h, 0x000000, 0);
    this.physics.add.existing(rect, true);
    this.colliders.add(rect);
    return rect;
  }

  addSignLabel(x, y, text) {
    this.add
      .text(x, y, text, {
        fontFamily: "'Be Vietnam Pro', sans-serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#f5d76e",
        backgroundColor: "rgba(24, 16, 12, 0.78)",
        padding: { x: 6, y: 2 }
      })
      .setOrigin(0.5)
      .setDepth(y + 40);
  }

  buildBuildingsAndLandmarks() {
    this.doorPortals = [];

    // --- ĐẠI THƯ VIỆN (Grand Library) ---
    const libX = 18 * TILE_SIZE;
    const libBaseY = 14.5 * TILE_SIZE;
    const libBase = this.add.image(libX, libBaseY, "building_library_base").setOrigin(0.5, 1);
    libBase.setDepth(libBaseY);
    const libRoof = this.add.image(libX, libBaseY - 76, "building_library_roof").setOrigin(0.5, 1);
    libRoof.setDepth(libBaseY + 26); // Player walking north of building goes behind roof!
    this.addStaticBox(libX, libBaseY - 26, 174, 48);
    this.addSignLabel(libX, libBaseY - 134, "📖 Đại Thư Viện");

    const libPortal = this.add.image(libX, libBaseY + 10, "door_portal").setDepth(3);
    this.tweens.add({ targets: libPortal, alpha: 0.45, scale: 1.08, duration: 900, yoyo: true, repeat: -1 });
    this.doorPortals.push({
      id: "library",
      label: "Đại Thư Viện",
      x: libX,
      y: libBaseY + 10,
      returnX: libX,
      returnY: libBaseY + 42
    });

    // --- QUÁN TRỌ & GACHA (Cozy Tavern) ---
    const tavX = 44 * TILE_SIZE;
    const tavBaseY = 17.5 * TILE_SIZE;
    const tavBase = this.add.image(tavX, tavBaseY, "building_tavern_base").setOrigin(0.5, 1);
    tavBase.setDepth(tavBaseY);
    const tavRoof = this.add.image(tavX, tavBaseY - 68, "building_tavern_roof").setOrigin(0.5, 1);
    tavRoof.setDepth(tavBaseY + 26);
    this.addStaticBox(tavX, tavBaseY - 24, 144, 44);
    this.addSignLabel(tavX, tavBaseY - 122, "🍺 Quán Trọ & Gacha");

    const tavPortal = this.add.image(tavX, tavBaseY + 10, "door_portal").setDepth(3);
    this.tweens.add({ targets: tavPortal, alpha: 0.45, scale: 1.08, duration: 900, yoyo: true, repeat: -1 });
    this.doorPortals.push({
      id: "tavern",
      label: "Quán Trọ & Gacha",
      x: tavX,
      y: tavBaseY + 10,
      returnX: tavX,
      returnY: tavBaseY + 42
    });

    // --- LÒ RÈN (Blacksmith Forge) ---
    const forgeX = 14 * TILE_SIZE;
    const forgeBaseY = 30 * TILE_SIZE;
    const forgeBase = this.add.image(forgeX, forgeBaseY, "building_forge_base").setOrigin(0.5, 1);
    forgeBase.setDepth(forgeBaseY);
    const forgeRoof = this.add.image(forgeX, forgeBaseY - 60, "building_forge_roof").setOrigin(0.5, 1);
    forgeRoof.setDepth(forgeBaseY + 24);
    this.addStaticBox(forgeX, forgeBaseY - 22, 114, 40);
    this.addSignLabel(forgeX, forgeBaseY - 104, "⚒ Lò Rèn Cổ Ngữ");

    // Forge warm fire glow
    const forgeGlow = this.add
      .image(forgeX - 24, forgeBaseY - 18, "glow_warm")
      .setBlendMode(Phaser.BlendModes.ADD)
      .setDepth(5001)
      .setScale(1.1)
      .setAlpha(0.25);
    this.nightLights.push({ sprite: forgeGlow, baseDay: 0.25, baseNight: 0.95 });

    // --- ĐÀI PHUN NƯỚC CỔ NGỮ (Center Fountain) ---
    const fX = 30.5 * TILE_SIZE;
    const fY = 22.8 * TILE_SIZE;
    const fountain = this.add.sprite(fX, fY, "fountain_0").setOrigin(0.5, 0.85);
    fountain.play("fountain_anim");
    fountain.setDepth(fY);
    this.addStaticBox(fX, fY - 8, 50, 26);

    const fountainGlow = this.add
      .image(fX, fY - 24, "glow_cyan")
      .setBlendMode(Phaser.BlendModes.ADD)
      .setDepth(5001)
      .setScale(1.25)
      .setAlpha(0.2);
    this.nightLights.push({ sprite: fountainGlow, baseDay: 0.2, baseNight: 0.95 });

    // --- BẢNG VÀNG HỌC VỊ (Leaderboard) ---
    const bX = 26 * TILE_SIZE;
    const bY = 20 * TILE_SIZE;
    const board = this.add.image(bX, bY, "board_ranking").setOrigin(0.5, 0.85);
    board.setDepth(bY);
    this.addStaticBox(bX, bY - 6, 36, 16);
    this.addSignLabel(bX, bY - 42, "🏆 Bảng Vàng");
    this.interactables.push({
      x: bX,
      y: bY,
      radius: 56,
      prompt: "Xem Bảng Vàng Học Vị",
      onInteract: () => {
        audio.click();
        hudManager.openLeaderboardModal();
      }
    });

    // --- ĐIỂM ĐỔI PHÂN VIỆN (House Shrine) ---
    const sX = 35 * TILE_SIZE;
    const sY = 20 * TILE_SIZE;
    const shrine = this.add.image(sX, sY, "house_shrine").setOrigin(0.5, 0.85);
    shrine.setDepth(sY);
    this.addStaticBox(sX, sY - 6, 34, 18);
    this.addSignLabel(sX, sY - 46, "✦ Đổi Phân Viện");
    this.interactables.push({
      x: sX,
      y: sY,
      radius: 56,
      prompt: "Đổi Phân Viện (House)",
      onInteract: () => {
        audio.click();
        hudManager.openHouseSwitchModal();
      }
    });
  }

  buildTreesAndNature() {
    // Hand-curated scenic tree placements (tile coordinates)
    const treeCoords = [
      // North-west grove (hides Chest 1!)
      [6, 6, false], [9, 6, true], [12, 7, false], [7, 10, false], [11, 11, true],
      // North-east grove (hides Chest 2!)
      [48, 8, true], [52, 8, false], [54, 11, true], [49, 12, false], [38, 8, false], [42, 7, true],
      // Framing Plaza & Roads
      [22, 11, true], [25, 13, false], [35, 13, true], [39, 12, false],
      [21, 27, false], [24, 31, true], [37, 31, false], [41, 28, true], [46, 29, false], [51, 28, true],
      // South-west grove near Forge (hides Chest 3!)
      [6, 31, false], [9, 31, true], [6, 34, true], [11, 34, false],
      // South bank beyond canal
      [18, 40, false], [24, 41, true], [36, 41, false], [43, 40, true]
    ];

    for (const [tx, ty, isGold] of treeCoords) {
      const px = tx * TILE_SIZE + 16;
      const py = ty * TILE_SIZE + 24;
      const trunk = this.add.image(px, py, "tree_trunk").setOrigin(0.5, 0.9);
      trunk.setDepth(py);

      const canopy = this.add.image(px, py - 24, isGold ? "tree_canopy_gold" : "tree_canopy").setOrigin(0.5, 0.72);
      // Canopy sits above the player whenever player walks behind the tree!
      canopy.setDepth(py + 22);

      // Compact trunk foot collider so player can walk cleanly behind the canopy!
      this.addStaticBox(px, py - 4, 16, 10);
    }

    // Interactive Grass Tufts that rustle when stepped on
    const tuftCoords = [
      [22, 20], [21, 21], [38, 20], [39, 21],
      [26, 29], [34, 29], [20, 25], [40, 26],
      [15, 20], [45, 25], [27, 15], [33, 15],
      [12, 14], [48, 16], [23, 33], [36, 34]
    ];

    for (const [gx, gy] of tuftCoords) {
      const x = gx * TILE_SIZE + 16;
      const y = gy * TILE_SIZE + 20;
      const tuft = this.add.image(x, y, "grass_tuft").setOrigin(0.5, 0.85);
      tuft.setDepth(y);
      this.grassTufts.push({ sprite: tuft, x, y, cooldown: 0 });
    }
  }

  buildLanterns() {
    const lanternCoords = [
      [25, 18], [35, 18], [25, 28], [35, 28],
      [28, 14], [32, 14], [28, 33], [32, 33],
      [15, 16], [21, 16], [41, 19], [47, 19],
      [18, 28], [22, 24], [38, 24]
    ];

    for (const [lx, ly] of lanternCoords) {
      const x = lx * TILE_SIZE + 16;
      const y = ly * TILE_SIZE + 26;
      const post = this.add.image(x, y, "lantern_post").setOrigin(0.5, 0.9);
      post.setDepth(y);
      this.addStaticBox(x, y - 4, 12, 10);

      const glow = this.add
        .image(x, y - 32, "glow_warm")
        .setBlendMode(Phaser.BlendModes.ADD)
        .setDepth(5001)
        .setScale(0.95)
        .setAlpha(0);
      this.nightLights.push({ sprite: glow, baseDay: 0, baseNight: 0.85 });
    }
  }

  buildHiddenChests() {
    const chestDefs = [
      { id: "chest_north_grove", tx: 9, ty: 8, gold: 60 },
      { id: "chest_east_lantern", tx: 51, ty: 10, gold: 60 },
      { id: "chest_south_forge", tx: 8, ty: 33, gold: 60 }
    ];

    for (const c of chestDefs) {
      const x = c.tx * TILE_SIZE + 16;
      const y = c.ty * TILE_SIZE + 20;
      const alreadyOpen = gameState.data.openedChests.includes(c.id);
      const sprite = this.add.image(x, y, alreadyOpen ? "chest_open" : "chest_closed").setOrigin(0.5, 0.85);
      sprite.setDepth(y);
      this.addStaticBox(x, y - 4, 24, 14);

      this.interactables.push({
        x,
        y,
        radius: 48,
        getPrompt: () => (gameState.data.openedChests.includes(c.id) ? null : "Mở Rương Ẩn"),
        onInteract: () => {
          if (gameState.data.openedChests.includes(c.id)) return;
          gameState.data.openedChests.push(c.id);
          sprite.setTexture("chest_open");
          audio.chestOpen();

          const secretWordId = SECRET_CHEST_WORDS[c.id];
          const vocab = getVocabById(secretWordId);
          gameState.addGold(c.gold);
          if (vocab) gameState.unlockWord(vocab.id);
          gameState.markQuestProgress("q_chests", gameState.data.openedChests.length, true);

          hudManager.toast(
            `💎 Rương Ẩn: +${c.gold} Vàng & mở từ bí mật "${vocab ? vocab.word : "Cổ Ngữ"}"!`
          );
          if (vocab) {
            dialogueBox.show([
              {
                speaker: "Kho Báu Cổ Ngữ",
                role: `Rương Ẩn (${gameState.data.openedChests.length}/3)`,
                portrait: "scholar",
                text: `Bạn nhận được ${c.gold} Vàng và giải mã được từ bí mật: "${vocab.word}" (${vocab.meaning})! Từ này đã được lưu vào Thư viện [L].`
              }
            ]);
          }
        }
      });
    }
  }

  buildNPCs() {
    const npcDefs = [
      {
        id: "eldrin",
        name: "Hiệu Trưởng Eldrin",
        role: "Hiệu trưởng Học Viện Lexis",
        tex: "npc_headmaster",
        portrait: "headmaster",
        tx: 30,
        ty: 19.2,
        lines: [
          "Chào mừng trở lại Quảng Trường Cổ Ngữ! Hãy thường xuyên mở Thư viện [L] để ôn tập và luyện phát âm nhé.",
          "Ba cánh cổng biên giới đang bị Sương Mù Lãng Quên phong ấn cho tới các giai đoạn tiếp theo — hoặc bạn có thể dùng nút Admin để thử mở khóa sớm."
        ]
      },
      {
        id: "garin",
        name: "Thợ Rèn Garin",
        role: "Bậc Thầy Lò Rèn",
        tex: "npc_blacksmith",
        portrait: "blacksmith",
        tx: 16.5,
        ty: 31.2,
        lines: [
          "Haha! Lò Rèn Cổ Ngữ luôn đỏ lửa! Giai đoạn tới ta sẽ giúp tân sinh rèn vũ khí tăng sát thương Crit và Khiên Ward.",
          "Mách nhỏ: Sau rặng cây phía tây nam lò rèn này hình như có giấu một chiếc Rương Ẩn đấy!"
        ]
      },
      {
        id: "mira",
        name: "Học Giả Mira",
        role: "Nghiên Cứu Sinh IELTS",
        tex: "npc_scholar",
        portrait: "scholar",
        tx: 21.8,
        ty: 16.5,
        lines: [
          "Đại Thư Viện ngay bên cạnh lưu giữ hơn 90 cổ ngữ TOEIC, IELTS và Idioms. Hãy bước qua vòng sáng trước cửa để vào trong gặp Thủ Thư Lyra!",
          "Mỗi khi mở Rương Ẩn, bạn sẽ nhận thêm một từ vựng bí mật cực hiếm."
        ]
      },
      {
        id: "kai",
        name: "Hướng Dẫn Viên Kai",
        role: "Trinh Sát Học Viện",
        tex: "npc_guide",
        portrait: "guide",
        tx: 38.2,
        ty: 24.5,
        lines: [
          "Đường phía đông dẫn tới Quán Trọ & Gacha ấm cúng — nơi bạn có thể nghỉ ngơi hồi đầy HP cùng Chủ Quán Barnaby.",
          "Thử bật chế độ Ban Đêm ở góc trên bên phải xem! Đèn lồng và đài phun nước sẽ phát sáng lung linh lắm đấy!"
        ]
      }
    ];

    for (const n of npcDefs) {
      const x = n.tx * TILE_SIZE + 16;
      const y = n.ty * TILE_SIZE + 20;
      const sprite = this.add.image(x, y, n.tex).setOrigin(0.5, 0.9);
      sprite.setDepth(y);
      this.addStaticBox(x, y - 4, 18, 12);

      // Gentle living breathing idle animation
      this.tweens.add({
        targets: sprite,
        scaleY: 1.04,
        scaleX: 0.97,
        duration: 1100 + Math.random() * 400,
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut"
      });

      this.add
        .text(x, y - 42, n.name, {
          fontFamily: "'Be Vietnam Pro', sans-serif",
          fontSize: "10px",
          fontStyle: "bold",
          color: "#fff4d1",
          backgroundColor: "rgba(24, 16, 12, 0.65)",
          padding: { x: 4, y: 1 }
        })
        .setOrigin(0.5)
        .setDepth(y + 1);

      this.interactables.push({
        x,
        y,
        radius: 56,
        prompt: `Nói chuyện với ${n.name}`,
        onInteract: () => {
          gameState.recordNpcTalk(n.id);
          dialogueBox.show(
            n.lines.map((text) => ({
              speaker: n.name,
              role: n.role,
              portrait: n.portrait,
              text
            }))
          );
        }
      });
    }
  }

  buildFogGates() {
    const gates = [
      { id: "north", x: 30.5 * TILE_SIZE, y: 3.5 * TILE_SIZE, w: 160, h: 64, title: "🌫 Tháp Cổ Ngữ (Phase 3)" },
      { id: "east", x: 56.5 * TILE_SIZE, y: 23.5 * TILE_SIZE, w: 64, h: 160, title: "🌫 Khu Rừng Ngữ Pháp (Phase 2)" },
      { id: "west", x: 3.5 * TILE_SIZE, y: 23.5 * TILE_SIZE, w: 64, h: 160, title: "🌫 Đấu Trường Học Thuật (Phase 4)" }
    ];

    for (const g of gates) {
      const blocker = this.addStaticBox(g.x, g.y, g.w, g.h);
      this.fogColliders.push(blocker);

      // Swirling fog clouds
      for (let i = -1; i <= 1; i++) {
        const cx = g.w > g.h ? g.x + i * 48 : g.x;
        const cy = g.h > g.w ? g.y + i * 48 : g.y;
        const cloud = this.add.image(cx, cy, "fog_cloud").setDepth(4990).setScale(1.35).setAlpha(0.88);
        this.tweens.add({
          targets: cloud,
          x: cx + Phaser.Math.Between(-12, 12),
          y: cy + Phaser.Math.Between(-10, 10),
          duration: Phaser.Math.Between(2200, 3200),
          yoyo: true,
          repeat: -1,
          ease: "Sine.easeInOut"
        });
        this.fogElements.push(cloud);
      }

      const label = this.add
        .text(g.x, g.y - 34, g.title, {
          fontFamily: "'Be Vietnam Pro', sans-serif",
          fontSize: "11px",
          fontStyle: "bold",
          color: "#e9d5ff",
          backgroundColor: "rgba(38, 18, 66, 0.85)",
          padding: { x: 7, y: 3 }
        })
        .setOrigin(0.5)
        .setDepth(4995);
      this.fogElements.push(label);
    }

    this.syncFogGates();
  }

  syncFogGates() {
    const unlocked = gameState.data.world.unlockAll;
    for (const col of this.fogColliders) {
      col.body.enable = !unlocked;
    }
    for (const el of this.fogElements) {
      el.setVisible(!unlocked);
    }
  }

  /* ========================================================================
     PLAYER & WORD PET
     ======================================================================== */
  createPlayerAndPet() {
    const startX = this.spawnOverride ? this.spawnOverride.x : gameState.data.player.x;
    const startY = this.spawnOverride ? this.spawnOverride.y : gameState.data.player.y;

    this.player = this.physics.add.sprite(startX, startY, "player_down_0").setOrigin(0.5, 0.9);
    // Compact foot hitbox for buttery smooth wall-sliding and walk-behind-trees feel
    this.player.body.setSize(16, 12);
    this.player.body.setOffset(8, 26);
    this.player.setCollideWorldBounds(true);
    this.playerFacing = "down";
    this.ySortables.push(this.player);

    // Word Pet (floats smoothly behind player via Lerp)
    this.pet = this.add.image(startX - 24, startY - 12, "pet_egg").setOrigin(0.5, 0.85);
    this.pet.setVisible(gameState.data.pet.unlocked);
    this.petBasePos = { x: startX - 24, y: startY - 12 };
    this.ySortables.push(this.pet);
  }

  /* ========================================================================
     6. DAY / NIGHT LIGHTING LAYER
     ======================================================================== */
  buildLightingLayer() {
    this.nightOverlay = this.add
      .rectangle(0, 0, this.scale.width * 2, this.scale.height * 2, 0x0b102b, 0)
      .setScrollFactor(0)
      .setOrigin(0, 0)
      .setDepth(5000);
    this.currentNightAlpha = gameState.isNightTime() ? 0.46 : 0;
    this.updateDayNightVisuals(true);
  }

  updateDayNightVisuals(instant = false) {
    const isNight = gameState.isNightTime();
    const targetAlpha = isNight ? 0.46 : 0;
    this.currentNightAlpha = instant
      ? targetAlpha
      : Phaser.Math.Linear(this.currentNightAlpha, targetAlpha, 0.04);
    this.nightOverlay.setAlpha(this.currentNightAlpha);

    const nightFactor = this.currentNightAlpha / 0.46;
    for (const light of this.nightLights) {
      const a = Phaser.Math.Linear(light.baseDay, light.baseNight, nightFactor);
      light.sprite.setAlpha(a);
    }
  }

  /* ========================================================================
     INPUTS (WASD, Arrows, Click-to-Move, E Interact)
     ======================================================================== */
  setupInputs() {
    this.cursors = this.input.keyboard.createCursorKeys();
    this.keys = this.input.keyboard.addKeys({
      W: Phaser.Input.Keyboard.KeyCodes.W,
      A: Phaser.Input.Keyboard.KeyCodes.A,
      S: Phaser.Input.Keyboard.KeyCodes.S,
      D: Phaser.Input.Keyboard.KeyCodes.D,
      E: Phaser.Input.Keyboard.KeyCodes.E
    });

    this.keys.E.on("down", () => {
      if (this.canControl()) this.tryInteract();
    });

    this.input.on("pointerdown", (pointer) => {
      if (!this.canControl()) return;
      // Ignore clicks on DOM overlays
      if (pointer.event && pointer.event.target && pointer.event.target.tagName !== "CANVAS") return;
      this.clickTarget = { x: pointer.worldX, y: pointer.worldY };
      this.clickMarker.setPosition(pointer.worldX, pointer.worldY).setAlpha(0.75).setScale(0.5);
      this.tweens.add({
        targets: this.clickMarker,
        scale: 1.6,
        alpha: 0,
        duration: 380,
        ease: "Cubic.easeOut"
      });
    });
  }

  canControl() {
    return !this.isTransitioning && !dialogueBox.isOpen() && !hudManager.isModalOpen();
  }

  findNearestInteractable() {
    let best = null;
    let bestDist = Infinity;
    for (const it of this.interactables) {
      const prompt = it.getPrompt ? it.getPrompt() : it.prompt;
      if (!prompt) continue;
      const d = Phaser.Math.Distance.Between(this.player.x, this.player.y, it.x, it.y);
      if (d <= it.radius && d < bestDist) {
        best = { ...it, prompt };
        bestDist = d;
      }
    }
    return best;
  }

  tryInteract() {
    const target = this.findNearestInteractable();
    if (target && target.onInteract) {
      this.clickTarget = null;
      this.player.setVelocity(0, 0);
      target.onInteract();
    }
  }

  /* ========================================================================
     MAIN UPDATE LOOP (60 FPS)
     ======================================================================== */
  update(time) {
    this.updateDayNightVisuals(false);

    if (!this.canControl()) {
      this.player.setVelocity(0, 0);
      this.player.anims.stop();
      hudManager.setInteractPrompt(null);
      return;
    }

    const speed = 175;
    let vx = 0;
    let vy = 0;

    if (this.cursors.left.isDown || this.keys.A.isDown) vx -= 1;
    if (this.cursors.right.isDown || this.keys.D.isDown) vx += 1;
    if (this.cursors.up.isDown || this.keys.W.isDown) vy -= 1;
    if (this.cursors.down.isDown || this.keys.S.isDown) vy += 1;

    // Mobile virtual joystick
    if (Math.abs(hudManager.joystickVector.x) > 0.1 || Math.abs(hudManager.joystickVector.y) > 0.1) {
      vx = hudManager.joystickVector.x;
      vy = hudManager.joystickVector.y;
    }

    if (vx !== 0 || vy !== 0) {
      this.clickTarget = null;
      const len = Math.hypot(vx, vy);
      if (len > 1) {
        vx /= len;
        vy /= len;
      }
    } else if (this.clickTarget) {
      const dx = this.clickTarget.x - this.player.x;
      const dy = this.clickTarget.y - this.player.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 10) {
        this.clickTarget = null;
      } else {
        vx = dx / dist;
        vy = dy / dist;
      }
    }

    this.player.setVelocity(vx * speed, vy * speed);

    // Walk animation
    if (Math.hypot(vx, vy) > 0.08) {
      if (Math.abs(vx) > Math.abs(vy)) {
        this.playerFacing = vx < 0 ? "left" : "right";
      } else {
        this.playerFacing = vy < 0 ? "up" : "down";
      }
      this.player.anims.play(`walk_${this.playerFacing}`, true);
    } else {
      this.player.anims.stop();
      this.player.setTexture(`player_${this.playerFacing}_0`);
    }

    // Save player coordinates periodically in memory
    gameState.data.player.x = Math.round(this.player.x);
    gameState.data.player.y = Math.round(this.player.y);

    // Word Pet Smooth Lerp Follow + Hover Bobbing
    if (this.pet.visible) {
      const offsetX = this.playerFacing === "left" ? 26 : this.playerFacing === "right" ? -26 : -22;
      const offsetY = this.playerFacing === "up" ? 18 : -10;
      this.petBasePos.x = Phaser.Math.Linear(this.petBasePos.x, this.player.x + offsetX, 0.07);
      this.petBasePos.y = Phaser.Math.Linear(this.petBasePos.y, this.player.y + offsetY, 0.07);
      const bob = Math.sin(time * 0.005) * 4;
      this.pet.setPosition(this.petBasePos.x, this.petBasePos.y + bob);
    }

    // Dynamic Y-Sorting every frame
    for (const obj of this.ySortables) {
      obj.setDepth(obj.y);
    }

    // Interactive Grass Tuft Rustling
    for (const tuft of this.grassTufts) {
      if (tuft.cooldown > 0) tuft.cooldown -= 16;
      const d = Phaser.Math.Distance.Between(this.player.x, this.player.y, tuft.x, tuft.y);
      if (d < 22 && tuft.cooldown <= 0 && Math.hypot(vx, vy) > 0.1) {
        tuft.cooldown = 450;
        audio.footstepGrass();
        this.tweens.add({
          targets: tuft.sprite,
          angle: { from: -12, to: 12 },
          duration: 110,
          yoyo: true,
          repeat: 1,
          onComplete: () => tuft.sprite.setAngle(0)
        });
      }
    }

    // Check Enterable Door Portals (Đại Thư Viện & Quán Trọ)
    for (const portal of this.doorPortals) {
      const d = Phaser.Math.Distance.Between(this.player.x, this.player.y, portal.x, portal.y);
      if (d < 26) {
        this.enterInterior(portal);
        return;
      }
    }

    // Update Interact Prompt
    const nearest = this.findNearestInteractable();
    hudManager.setInteractPrompt(nearest ? nearest.prompt : null);

    // Dynamic Location Banner
    if (this.player.x < 21 * TILE_SIZE && this.player.y < 19 * TILE_SIZE) {
      hudManager.setLocation("Sân Trước Đại Thư Viện");
    } else if (this.player.x > 39 * TILE_SIZE && this.player.y < 22 * TILE_SIZE) {
      hudManager.setLocation("Phố Quán Trọ & Gacha");
    } else if (this.player.x < 21 * TILE_SIZE && this.player.y > 26 * TILE_SIZE) {
      hudManager.setLocation("Lò Rèn Cổ Ngữ");
    } else {
      hudManager.setLocation("Quảng Trường Cổ Ngữ · Học Viện Lexis");
    }
  }

  enterInterior(portal) {
    this.isTransitioning = true;
    this.clickTarget = null;
    this.player.setVelocity(0, 0);
    hudManager.setInteractPrompt(null);
    audio.doorTransition();
    gameState.recordInteriorVisit(portal.id);

    this.cameras.main.fadeOut(250, 10, 8, 18);
    this.cameras.main.once("camerafadeoutcomplete", () => {
      this.scene.start("InteriorScene", {
        interiorId: portal.id,
        returnX: portal.returnX,
        returnY: portal.returnY
      });
    });
  }
}
