/**
 * InteriorScene.js
 * Cozy indoor spaces for Đại Thư Viện ('library') and Quán Trọ ('tavern').
 * Features wooden plank floors, carpets, bookshelves / tavern tables & counter,
 * Y-sorted props, living interior NPCs (Thủ Thư Lyra / Chủ Quán Trọ Barnaby),
 * Word Pet smooth following, and exit doormat returning to exact exterior door coordinates.
 */

import { TILE_SIZE, TILES } from "../utils/ProceduralTileset.js";
import { gameState } from "../state.js";
import { audio } from "../audio.js";
import { hudManager } from "../ui/HUDManager.js";
import { dialogueBox } from "../ui/DialogueBox.js";

const ROOM_W = 20;
const ROOM_H = 14;

export class InteriorScene extends Phaser.Scene {
  constructor() {
    super("InteriorScene");
  }

  init(data) {
    this.interiorId = data?.interiorId || "library";
    this.returnX = data?.returnX ?? 30 * TILE_SIZE;
    this.returnY = data?.returnY ?? 25 * TILE_SIZE;
  }

  create() {
    this.isTransitioning = false;
    this.clickTarget = null;
    this.ySortables = [];
    this.interactables = [];

    this.cameras.main.setBackgroundColor("#140d0a");
    this.cameras.main.fadeIn(250, 10, 8, 18);

    const isLibrary = this.interiorId === "library";
    hudManager.showHUD();
    hudManager.setLocation(isLibrary ? "📖 Đại Thư Viện Học Viện Lexis" : "🍺 Quán Trọ & Gacha Ánh Đèn");

    // 1. Build Interior Tilemap
    this.buildRoomTilemap(isLibrary);

    // 2. Colliders & Furniture Props
    this.colliders = this.physics.add.staticGroup();
    if (isLibrary) {
      this.buildLibraryFurnitureAndNPC();
    } else {
      this.buildTavernFurnitureAndNPC();
    }

    // 3. Player & Word Pet (spawn just above doormat so we don't immediately re-trigger exit)
    const startX = 10 * TILE_SIZE;
    const startY = 11.2 * TILE_SIZE;
    this.player = this.physics.add.sprite(startX, startY, "player_up_0").setOrigin(0.5, 0.9);
    this.player.body.setSize(16, 12);
    this.player.body.setOffset(8, 26);
    this.playerFacing = "up";
    this.ySortables.push(this.player);

    this.pet = this.add.image(startX - 24, startY + 8, "pet_egg").setOrigin(0.5, 0.85);
    this.pet.setVisible(gameState.data.pet.unlocked);
    this.petBasePos = { x: startX - 24, y: startY + 8 };
    this.ySortables.push(this.pet);

    // Warm indoor ambient lantern glow
    this.add
      .image(10 * TILE_SIZE, 5 * TILE_SIZE, "glow_warm")
      .setBlendMode(Phaser.BlendModes.ADD)
      .setScale(2.4)
      .setAlpha(0.28)
      .setDepth(4500);

    // Collisions
    this.physics.add.collider(this.player, this.roomLayer);
    this.physics.add.collider(this.player, this.colliders);

    // Camera nicely zoomed & centered
    this.cameras.main.startFollow(this.player, true, 0.14, 0.14);
    this.cameras.main.setZoom(window.innerWidth < 720 ? 1.25 : 1.55);

    // Exit doormat position
    this.exitPos = { x: 10 * TILE_SIZE, y: 12.6 * TILE_SIZE };
    this.add
      .text(this.exitPos.x, this.exitPos.y + 12, "▼ Ra Ngoài", {
        fontFamily: "'Be Vietnam Pro', sans-serif",
        fontSize: "10px",
        fontStyle: "bold",
        color: "#f5d76e",
        backgroundColor: "rgba(24, 16, 12, 0.78)",
        padding: { x: 5, y: 2 }
      })
      .setOrigin(0.5)
      .setDepth(20);

    // Inputs
    this.setupInputs();
    hudManager.onMobileInteract = () => this.tryInteract();

    // Small grace period so player can walk in cleanly before exit doormat activates
    this.exitArmed = false;
    this.time.delayedCall(450, () => {
      this.exitArmed = true;
    });

    this.clickMarker = this.add.circle(0, 0, 7, 0xf5d76e, 0).setDepth(5);
  }

  buildRoomTilemap(isLibrary) {
    const carpetTile = isLibrary ? TILES.CARPET_ROYAL : TILES.CARPET_TAVERN;
    const data = Array.from({ length: ROOM_H }, (_, y) =>
      Array.from({ length: ROOM_W }, (_, x) => {
        if (y === 0 || x === 0 || x === ROOM_W - 1 || y === ROOM_H - 1) return TILES.INT_WALL_TOP;
        if (y === 1) return TILES.INT_WALL_SIDE;
        if (y === ROOM_H - 2 && (x === 9 || x === 10)) return TILES.DOORMAT;
        if (y >= 4 && y <= 10 && x >= 5 && x <= 14) return carpetTile;
        return TILES.WOOD_FLOOR;
      })
    );

    const map = this.make.tilemap({ data, tileWidth: TILE_SIZE, tileHeight: TILE_SIZE });
    const tileset = map.addTilesetImage("lexis_tiles", "lexis_tiles", TILE_SIZE, TILE_SIZE, 0, 0);
    this.roomLayer = map.createLayer(0, tileset, 0, 0);
    this.roomLayer.setDepth(0);
    this.roomLayer.setCollision([TILES.INT_WALL_TOP, TILES.INT_WALL_SIDE]);
  }

  addProp(x, y, tex, colW, colH) {
    const sprite = this.add.image(x, y, tex).setOrigin(0.5, 0.9);
    sprite.setDepth(y);
    const rect = this.add.rectangle(x, y - colH / 2, colW, colH, 0x000000, 0);
    this.physics.add.existing(rect, true);
    this.colliders.add(rect);
    return sprite;
  }

  buildLibraryFurnitureAndNPC() {
    // Grand rows of bookshelves
    for (const bx of [3, 5, 14.5, 16.5]) {
      this.addProp(bx * TILE_SIZE, 3.6 * TILE_SIZE, "bookshelf", 42, 22);
      this.addProp(bx * TILE_SIZE, 7.2 * TILE_SIZE, "bookshelf", 42, 22);
    }
    // Reading tables
    this.addProp(7 * TILE_SIZE, 9.2 * TILE_SIZE, "library_table", 56, 20);
    this.addProp(13 * TILE_SIZE, 9.2 * TILE_SIZE, "library_table", 56, 20);

    // Thủ Thư Lyra
    const nx = 10 * TILE_SIZE;
    const ny = 4.6 * TILE_SIZE;
    const lyra = this.add.image(nx, ny, "npc_librarian").setOrigin(0.5, 0.9);
    lyra.setDepth(ny);
    const col = this.add.rectangle(nx, ny - 6, 20, 14, 0x000000, 0);
    this.physics.add.existing(col, true);
    this.colliders.add(col);

    this.tweens.add({
      targets: lyra,
      scaleY: 1.04,
      duration: 1200,
      yoyo: true,
      repeat: -1,
      ease: "Sine.easeInOut"
    });

    this.add
      .text(nx, ny - 44, "Thủ Thư Lyra", {
        fontFamily: "'Be Vietnam Pro', sans-serif",
        fontSize: "10px",
        fontStyle: "bold",
        color: "#f5d76e",
        backgroundColor: "rgba(24, 16, 12, 0.72)",
        padding: { x: 5, y: 1 }
      })
      .setOrigin(0.5)
      .setDepth(ny + 2);

    this.interactables.push({
      x: nx,
      y: ny,
      radius: 64,
      prompt: "Nói chuyện với Thủ Thư Lyra",
      onInteract: () => {
        gameState.recordNpcTalk("lyra");
        dialogueBox.show([
          {
            speaker: "Thủ Thư Lyra",
            role: "Quản Thủ Đại Thư Viện",
            portrait: "librarian",
            text: `Chào ${gameState.data.player.name}! Đại Thư Viện lưu giữ toàn bộ cổ ngữ TOEIC, IELTS và Idioms mà bạn khám phá được.`,
            choices: [
              {
                label: "📖 Mở Thư Viện Từ Vựng",
                onSelect: () => hudManager.openLibraryModal("ALL")
              },
              {
                label: "✨ Nghe lời khuyên học tập",
                onSelect: () => {
                  hudManager.toast("💡 Mẹo: Bấm nút 🔊 cạnh mỗi từ trong Thư viện để luyện phát âm!");
                }
              }
            ]
          }
        ]);
      }
    });
  }

  buildTavernFurnitureAndNPC() {
    // Cozy Tavern Bar Counter
    this.addProp(10 * TILE_SIZE, 4.4 * TILE_SIZE, "tavern_counter", 120, 26);

    // Round wooden tables
    this.addProp(5 * TILE_SIZE, 7.6 * TILE_SIZE, "tavern_table", 40, 22);
    this.addProp(15 * TILE_SIZE, 7.6 * TILE_SIZE, "tavern_table", 40, 22);
    this.addProp(5.5 * TILE_SIZE, 10.6 * TILE_SIZE, "tavern_table", 40, 22);
    this.addProp(14.5 * TILE_SIZE, 10.6 * TILE_SIZE, "tavern_table", 40, 22);

    // Chủ Quán Trọ Barnaby
    const nx = 10 * TILE_SIZE;
    const ny = 3.6 * TILE_SIZE;
    const barnaby = this.add.image(nx, ny, "npc_innkeeper").setOrigin(0.5, 0.9);
    barnaby.setDepth(ny - 2);

    this.tweens.add({
      targets: barnaby,
      scaleY: 1.04,
      duration: 1150,
      yoyo: true,
      repeat: -1,
      ease: "Sine.easeInOut"
    });

    this.add
      .text(nx, ny - 44, "Chủ Quán Barnaby", {
        fontFamily: "'Be Vietnam Pro', sans-serif",
        fontSize: "10px",
        fontStyle: "bold",
        color: "#f5d76e",
        backgroundColor: "rgba(24, 16, 12, 0.72)",
        padding: { x: 5, y: 1 }
      })
      .setOrigin(0.5)
      .setDepth(ny + 10);

    this.interactables.push({
      x: nx,
      y: ny + 36,
      radius: 68,
      prompt: "Nói chuyện với Chủ Quán Barnaby",
      onInteract: () => {
        gameState.recordNpcTalk("barnaby");
        dialogueBox.show([
          {
            speaker: "Chủ Quán Barnaby",
            role: "Chủ Quán Trọ & Gacha Ánh Đèn",
            portrait: "innkeeper",
            text: "Hoan nghênh tới Quán Trọ Ánh Đèn! Một tách trà thảo mộc ấm nóng sẽ giúp học viên hồi đầy thể lực ngay lập tức. Quầy Gacha trang phục sẽ khai trương ở Phase 3 nhé!",
            choices: [
              {
                label: "☕ Nghỉ ngơi & Hồi đầy HP (Miễn phí)",
                onSelect: () => {
                  audio.heal();
                  gameState.healFull();
                  hudManager.toast("❤ Đã nghỉ ngơi và hồi đầy HP!");
                }
              },
              {
                label: "👋 Chào bác, cháu đi tham quan tiếp",
                onSelect: () => {}
              }
            ]
          }
        ]);
      }
    });
  }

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
      if (pointer.event && pointer.event.target && pointer.event.target.tagName !== "CANVAS") return;
      this.clickTarget = { x: pointer.worldX, y: pointer.worldY };
      this.clickMarker.setPosition(pointer.worldX, pointer.worldY).setAlpha(0.75).setScale(0.5);
      this.tweens.add({ targets: this.clickMarker, scale: 1.5, alpha: 0, duration: 350 });
    });
  }

  canControl() {
    return !this.isTransitioning && !dialogueBox.isOpen() && !hudManager.isModalOpen();
  }

  findNearestInteractable() {
    for (const it of this.interactables) {
      const d = Phaser.Math.Distance.Between(this.player.x, this.player.y, it.x, it.y);
      if (d <= it.radius) return it;
    }
    return null;
  }

  tryInteract() {
    const target = this.findNearestInteractable();
    if (target) {
      this.clickTarget = null;
      this.player.setVelocity(0, 0);
      target.onInteract();
    }
  }

  update(time) {
    if (!this.canControl()) {
      this.player.setVelocity(0, 0);
      this.player.anims.stop();
      hudManager.setInteractPrompt(null);
      return;
    }

    const speed = 155;
    let vx = 0;
    let vy = 0;

    if (this.cursors.left.isDown || this.keys.A.isDown) vx -= 1;
    if (this.cursors.right.isDown || this.keys.D.isDown) vx += 1;
    if (this.cursors.up.isDown || this.keys.W.isDown) vy -= 1;
    if (this.cursors.down.isDown || this.keys.S.isDown) vy += 1;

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

    // Word Pet Lerp follow indoors
    if (this.pet.visible) {
      this.petBasePos.x = Phaser.Math.Linear(this.petBasePos.x, this.player.x - 22, 0.08);
      this.petBasePos.y = Phaser.Math.Linear(this.petBasePos.y, this.player.y - 8, 0.08);
      this.pet.setPosition(this.petBasePos.x, this.petBasePos.y + Math.sin(time * 0.005) * 3.5);
    }

    for (const obj of this.ySortables) {
      obj.setDepth(obj.y);
    }

    // Check Exit Doormat
    if (this.exitArmed) {
      const dExit = Phaser.Math.Distance.Between(this.player.x, this.player.y, this.exitPos.x, this.exitPos.y);
      if (dExit < 26) {
        this.exitToWorld();
        return;
      }
    }

    const nearest = this.findNearestInteractable();
    hudManager.setInteractPrompt(nearest ? nearest.prompt : null);
  }

  exitToWorld() {
    this.isTransitioning = true;
    this.player.setVelocity(0, 0);
    hudManager.setInteractPrompt(null);
    audio.doorTransition();

    this.cameras.main.fadeOut(250, 10, 8, 18);
    this.cameras.main.once("camerafadeoutcomplete", () => {
      this.scene.start("WorldScene", {
        spawnX: this.returnX,
        spawnY: this.returnY
      });
    });
  }
}
