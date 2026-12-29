/**
 * PrologueScene.js
 * JRPG Intro at the Academy Gate:
 * 1) Headmaster Eldrin delivers 3 concise typewriter story lines about Sương Mù Lãng Quên
 * 2) Character Setup modal (Name, Learning Goal TOEIC/IELTS/Tổng hợp, 3 Houses)
 * 3) 3-question Prologue Battle against Quái Sương Mù with Break gauge, screen shake,
 *    floating damage numbers, House passives (Crit / Ward / Insight), and Word Pet Egg reward.
 */

import { gameState, HOUSES } from "../state.js";
import { audio } from "../audio.js";
import { pickVocabSet } from "../data/vocab.js";
import { dialogueBox } from "../ui/DialogueBox.js";
import { hudManager } from "../ui/HUDManager.js";

export class PrologueScene extends Phaser.Scene {
  constructor() {
    super("PrologueScene");
  }

  create() {
    hudManager.hideHUD();
    this.cameras.main.setBackgroundColor("#151126");
    this.cameras.main.fadeIn(400, 10, 8, 18);

    const w = this.scale.width;
    const h = this.scale.height;

    this.buildGateBackdrop(w, h);
    this.bindSetupModal();

    // Start 3-line JRPG intro dialogue
    this.time.delayedCall(350, () => {
      dialogueBox.show(
        [
          {
            speaker: "Hiệu Trưởng Eldrin",
            role: "Hiệu trưởng Học Viện Ma Pháp Lexis",
            portrait: "headmaster",
            text: "Chào mừng tân sinh! Thế giới tri thức Lexis đang bị Sương Mù Lãng Quên bao phủ, phong ấn các tòa tháp cổ ngữ."
          },
          {
            speaker: "Hiệu Trưởng Eldrin",
            role: "Hiệu trưởng Học Viện Ma Pháp Lexis",
            portrait: "headmaster",
            text: "Chỉ sức mạnh của ngôn từ mới có thể phá vỡ lớp sương mù ấy. Hãy ghi danh mục tiêu học tập và chọn một Phân viện phù hợp với bạn."
          },
          {
            speaker: "Hiệu Trưởng Eldrin",
            role: "Hiệu trưởng Học Viện Ma Pháp Lexis",
            portrait: "headmaster",
            text: "Cẩn thận — một con Quái Sương Mù đang chặn ngay cổng Học Viện! Ghi danh xong, hãy cùng ta xua tan nó nhé."
          }
        ],
        () => {
          this.openSetupModal();
        }
      );
    });
  }

  buildGateBackdrop(w, h) {
    const cx = w / 2;
    const cy = h * 0.44;

    // Starlit night sky gradient feel with subtle tiles
    const sky = this.add.graphics();
    sky.fillGradientStyle(0x140f26, 0x140f26, 0x2a1d42, 0x2a1d42, 1);
    sky.fillRect(0, 0, w, h);

    // Twinkling stars
    for (let i = 0; i < 42; i++) {
      const sx = Phaser.Math.Between(20, Math.max(200, w - 20));
      const sy = Phaser.Math.Between(20, Math.max(120, Math.floor(h * 0.42)));
      const star = this.add.circle(sx, sy, Phaser.Math.Between(1, 2), 0xfff3c4, 0.75);
      this.tweens.add({
        targets: star,
        alpha: 0.2,
        duration: Phaser.Math.Between(900, 2200),
        yoyo: true,
        repeat: -1
      });
    }

    // Cobblestone courtyard stage
    const ground = this.add.graphics();
    ground.fillStyle(0x28362a, 1);
    ground.fillRect(0, cy + 28, w, h - cy);
    ground.fillStyle(0x52493e, 1);
    ground.fillRoundedRect(cx - 240, cy + 24, 480, 120, 18);
    ground.lineStyle(2, 0xd4af37, 0.6);
    ground.strokeRoundedRect(cx - 240, cy + 24, 480, 120, 18);

    // Academy Library silhouette behind gate
    this.add.image(cx, cy - 36, "building_library_base").setScale(1.35).setAlpha(0.92);
    this.add.image(cx, cy - 92, "building_library_roof").setScale(1.35).setAlpha(0.95);

    // Warm lanterns flanking gate
    for (const lx of [cx - 175, cx + 175]) {
      this.add.image(lx, cy + 36, "lantern_post").setScale(1.4);
      this.add.image(lx, cy + 16, "glow_warm").setBlendMode(Phaser.BlendModes.ADD).setAlpha(0.65).setScale(1.1);
    }

    // Swirling Fog of Oblivion clouds
    this.fogClouds = [];
    for (const fx of [cx - 110, cx, cx + 115]) {
      const cloud = this.add.image(fx, cy + 40, "fog_cloud").setScale(1.5).setAlpha(0.6);
      this.tweens.add({
        targets: cloud,
        x: fx + Phaser.Math.Between(-22, 22),
        y: cy + 34 + Phaser.Math.Between(-8, 8),
        duration: Phaser.Math.Between(2400, 3400),
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut"
      });
      this.fogClouds.push(cloud);
    }

    // Player & Headmaster sprites
    this.playerSprite = this.add.image(cx - 105, cy + 72, "player_right_0").setScale(2.1);
    this.headmasterSprite = this.add.image(cx - 165, cy + 68, "npc_headmaster").setScale(2.0);
    this.tweens.add({
      targets: [this.playerSprite, this.headmasterSprite],
      y: "-=4",
      duration: 1200,
      yoyo: true,
      repeat: -1,
      ease: "Sine.easeInOut"
    });

    // Fog Monster (appears when battle starts)
    this.monsterSprite = this.add.image(cx + 110, cy + 56, "fog_monster").setScale(1.45).setAlpha(0);
    this.tweens.add({
      targets: this.monsterSprite,
      y: cy + 44,
      duration: 1300,
      yoyo: true,
      repeat: -1,
      ease: "Sine.easeInOut"
    });

    // Egg reward sprite (hidden until victory)
    this.eggSprite = this.add.image(cx + 110, cy + 64, "pet_egg").setScale(2.2).setAlpha(0);
  }

  bindSetupModal() {
    this.setupOverlay = document.getElementById("prologue-setup-overlay");
    this.selectedGoal = "ALL";
    this.selectedHouse = "striker";

    const goalBtns = this.setupOverlay.querySelectorAll("#setup-goals .pill-btn");
    goalBtns.forEach((btn) => {
      btn.onclick = () => {
        audio.click();
        goalBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        this.selectedGoal = btn.dataset.goal;
      };
    });

    const houseCards = this.setupOverlay.querySelectorAll("#setup-houses .house-card");
    houseCards.forEach((card) => {
      card.onclick = () => {
        audio.click();
        houseCards.forEach((c) => c.classList.remove("active"));
        card.classList.add("active");
        this.selectedHouse = card.dataset.house;
      };
    });

    const confirmBtn = document.getElementById("btn-confirm-setup");
    confirmBtn.onclick = () => {
      audio.click();
      const nameInput = document.getElementById("setup-name").value.trim();
      gameState.data.player.name = nameInput || "Aria";
      gameState.data.player.goal = this.selectedGoal;
      gameState.setHouse(this.selectedHouse);
      gameState.healFull();
      gameState.save();

      this.setupOverlay.classList.add("hidden");
      this.startPrologueBattle();
    };
  }

  openSetupModal() {
    document.getElementById("setup-name").value = gameState.data.player.name || "Aria";
    this.setupOverlay.classList.remove("hidden");
  }

  /* ================== PROLOGUE 3-QUESTION BATTLE ================== */
  startPrologueBattle() {
    this.battleOverlay = document.getElementById("battle-overlay");
    this.battleOverlay.classList.remove("hidden");

    // Reveal Fog Monster with dramatic scale-in
    this.monsterSprite.setAlpha(1).setScale(0.3);
    this.tweens.add({
      targets: this.monsterSprite,
      scale: 1.5,
      duration: 420,
      ease: "Back.easeOut"
    });
    this.cameras.main.shake(220, 0.008);

    const house = gameState.getHouseConfig();
    this.battle = {
      questions: pickVocabSet(gameState.data.player.goal, 3),
      qIndex: 0,
      enemyHp: 120,
      enemyMaxHp: 120,
      breakPct: 0,
      wardCharges: house.wardCharges,
      insightCharges: house.insightCharges,
      locked: false
    };

    document.getElementById("battle-player-name").textContent = gameState.data.player.name;
    document.getElementById("battle-house-tag").textContent = house.name;

    const wardBadge = document.getElementById("battle-ward-badge");
    wardBadge.classList.toggle("hidden", house.wardCharges <= 0);
    wardBadge.textContent = `🛡 Ward: ${this.battle.wardCharges}`;

    const insightBtn = document.getElementById("btn-battle-insight");
    insightBtn.classList.toggle("hidden", house.insightCharges <= 0);
    document.getElementById("insight-charges").textContent = this.battle.insightCharges;

    insightBtn.onclick = () => this.useInsight();
    document.getElementById("btn-battle-speak").onclick = () => {
      audio.click();
      const q = this.battle.questions[this.battle.qIndex];
      if (q) audio.speakEnglish(q.word);
    };

    this.updateBattleBars();
    this.renderBattleQuestion();
  }

  updateBattleBars() {
    const p = gameState.data.player;
    const pPct = Math.max(0, Math.min(100, (p.hp / p.maxHp) * 100));
    document.getElementById("battle-player-hp").style.width = `${pPct}%`;
    document.getElementById("battle-player-hp-text").textContent = `${p.hp} / ${p.maxHp}`;

    const ePct = Math.max(0, Math.min(100, (this.battle.enemyHp / this.battle.enemyMaxHp) * 100));
    document.getElementById("battle-enemy-hp").style.width = `${ePct}%`;
    document.getElementById("battle-enemy-hp-text").textContent = `${this.battle.enemyHp} / ${this.battle.enemyMaxHp}`;

    document.getElementById("battle-break-fill").style.width = `${this.battle.breakPct}%`;
    document.getElementById("battle-break-text").textContent = `BREAK ${this.battle.breakPct}%`;

    const wardBadge = document.getElementById("battle-ward-badge");
    if (!wardBadge.classList.contains("hidden")) {
      wardBadge.textContent = `🛡 Ward: ${this.battle.wardCharges}`;
    }
  }

  renderBattleQuestion() {
    const q = this.battle.questions[this.battle.qIndex];
    this.battle.locked = false;

    document.getElementById("battle-turn-badge").textContent = `Câu ${this.battle.qIndex + 1} / ${this.battle.questions.length}`;
    document.getElementById("battle-q-category").textContent = q.category;
    document.getElementById("battle-word").textContent = q.word;
    document.getElementById("battle-example").textContent = `"${q.example}"`;
    document.getElementById("battle-feedback").textContent = "Chọn nghĩa đúng để nạp thanh BREAK và tấn công Quái Sương Mù!";

    const insightBtn = document.getElementById("btn-battle-insight");
    insightBtn.disabled = this.battle.insightCharges <= 0;

    const options = [
      { text: q.meaning, correct: true },
      ...q.distractors.map((d) => ({ text: d, correct: false }))
    ].sort(() => Math.random() - 0.5);

    const optContainer = document.getElementById("battle-options");
    optContainer.innerHTML = "";
    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.className = "rpg-btn battle-option-btn";
      btn.textContent = opt.text;
      btn.dataset.correct = opt.correct ? "1" : "0";
      btn.onclick = () => this.handleBattleAnswer(btn, opt.correct, q);
      optContainer.appendChild(btn);
    });
  }

  useInsight() {
    if (this.battle.locked || this.battle.insightCharges <= 0) return;
    audio.click();
    this.battle.insightCharges -= 1;
    document.getElementById("insight-charges").textContent = this.battle.insightCharges;
    document.getElementById("btn-battle-insight").disabled = true;

    const wrongBtns = Array.from(document.querySelectorAll(".battle-option-btn"))
      .filter((b) => b.dataset.correct === "0" && !b.classList.contains("eliminated"));
    wrongBtns.slice(0, 2).forEach((b) => b.classList.add("eliminated"));
    document.getElementById("battle-feedback").textContent = "✧ Kỹ năng Insight đã loại bỏ 2 đáp án sai!";
  }

  spawnFloatingNumber(x, y, text, color = "#fde047", scale = 1.0) {
    const label = this.add
      .text(x, y, text, {
        fontFamily: "'Cinzel', 'Be Vietnam Pro', sans-serif",
        fontSize: `${Math.round(24 * scale)}px`,
        fontStyle: "bold",
        color,
        stroke: "#120c1a",
        strokeThickness: 5
      })
      .setOrigin(0.5)
      .setDepth(50);

    this.tweens.add({
      targets: label,
      y: y - 54,
      alpha: 0,
      duration: 950,
      ease: "Cubic.easeOut",
      onComplete: () => label.destroy()
    });
  }

  handleBattleAnswer(btn, isCorrect, q) {
    if (this.battle.locked) return;
    const house = gameState.getHouseConfig();
    const feedback = document.getElementById("battle-feedback");

    if (isCorrect) {
      this.battle.locked = true;
      btn.classList.add("correct");
      gameState.unlockWord(q.id);

      const isFinalQuestion = this.battle.qIndex >= this.battle.questions.length - 1;
      const isCrit = house.id === "striker";
      this.battle.breakPct = isFinalQuestion ? 100 : Math.min(100, this.battle.breakPct + (isCrit ? 40 : 34));
      const isBreakShatter = this.battle.breakPct >= 100;

      const baseDmg = isFinalQuestion ? this.battle.enemyHp : Math.round(38 * house.critMult);
      this.battle.enemyHp = Math.max(0, this.battle.enemyHp - baseDmg);

      // Visual & Audio Juice
      if (isBreakShatter) {
        audio.breakShatter();
        this.cameras.main.shake(320, 0.015);
        this.cameras.main.flash(220, 255, 240, 180);
        this.spawnFloatingNumber(this.monsterSprite.x, this.monsterSprite.y - 36, "✦ BREAK SHATTER! ✦", "#fde047", 1.15);
        this.spawnFloatingNumber(this.monsterSprite.x, this.monsterSprite.y, `-${baseDmg}`, "#ff8a65", 1.3);
        feedback.textContent = `💥 BREAK PHÁ GIÁP! Quái Sương Mù chịu ${baseDmg} sát thương chí mạng!`;
      } else {
        audio.correctHit(isCrit);
        this.cameras.main.shake(170, 0.008);
        this.spawnFloatingNumber(
          this.monsterSprite.x,
          this.monsterSprite.y - 14,
          isCrit ? `-${baseDmg} CRIT!` : `-${baseDmg}`,
          isCrit ? "#ff6b6b" : "#fde047",
          isCrit ? 1.2 : 1.0
        );
        feedback.textContent = isCrit
          ? `⚔ Chính xác! Striker tung đòn CRIT -${baseDmg} sát thương!`
          : `✨ Chính xác! Gây -${baseDmg} sát thương & nạp thanh Break!`;
      }

      // Monster recoil tween
      this.tweens.add({
        targets: this.monsterSprite,
        x: this.monsterSprite.x + 18,
        alpha: 0.45,
        duration: 90,
        yoyo: true,
        repeat: 2
      });

      this.updateBattleBars();

      this.time.delayedCall(950, () => {
        if (this.battle.enemyHp <= 0 || isFinalQuestion) {
          this.finishBattleVictory();
        } else {
          this.battle.qIndex += 1;
          this.renderBattleQuestion();
        }
      });
    } else {
      btn.classList.add("wrong");
      btn.disabled = true;

      if (this.battle.wardCharges > 0) {
        this.battle.wardCharges -= 1;
        audio.wardBlock();
        this.spawnFloatingNumber(this.playerSprite.x, this.playerSprite.y - 24, "🛡 WARD BLOCKED!", "#60c5ff", 0.95);
        feedback.textContent = "🛡 Khiên Ward của Guardian đã đỡ hoàn toàn đòn phản công! Hãy thử lại.";
      } else {
        audio.wrongHit();
        const dmg = Math.round(14 * house.penaltyMult);
        gameState.data.player.hp = Math.max(10, gameState.data.player.hp - dmg);
        this.cameras.main.shake(180, 0.01);
        this.spawnFloatingNumber(this.playerSprite.x, this.playerSprite.y - 24, `-${dmg}`, "#ff6b6b", 1.0);
        feedback.textContent = `❌ Chưa đúng! Bạn mất ${dmg} HP — hãy chọn lại đáp án đúng nhé!`;
      }
      this.updateBattleBars();
    }
  }

  finishBattleVictory() {
    audio.victoryFanfare();
    this.battleOverlay.classList.add("hidden");

    // Dissolve Fog Monster & fog clouds, reveal Word Pet Egg!
    this.tweens.add({
      targets: [this.monsterSprite, ...this.fogClouds],
      alpha: 0,
      scale: 0.2,
      duration: 600,
      ease: "Power2"
    });

    this.eggSprite.setAlpha(1).setScale(0.2);
    this.tweens.add({
      targets: this.eggSprite,
      scale: 2.3,
      y: this.eggSprite.y - 16,
      duration: 650,
      ease: "Back.easeOut"
    });

    // Save rewards & completion to localStorage
    gameState.data.prologueCompleted = true;
    gameState.data.pet.unlocked = true;
    gameState.addGold(35);
    gameState.addExp(40);
    gameState.addItem({
      id: "word_pet_egg",
      name: "Trứng Word Pet (Lumi)",
      icon: "🥚",
      qty: 1,
      desc: "Quả trứng linh thú cổ ngữ luôn bay theo bảo vệ học viên."
    });
    gameState.markQuestProgress("q_prologue", 1, true);
    gameState.healFull();
    gameState.save();

    this.time.delayedCall(650, () => {
      dialogueBox.show(
        [
          {
            speaker: "Hiệu Trưởng Eldrin",
            role: "Hiệu trưởng Học Viện Ma Pháp Lexis",
            portrait: "headmaster",
            text: `Tuyệt vời, ${gameState.data.player.name}! Bạn đã phá tan lớp giáp của Quái Sương Mù và nhận được Trứng Word Pet đồng hành!`
          },
          {
            speaker: "Hiệu Trưởng Eldrin",
            role: "Hiệu trưởng Học Viện Ma Pháp Lexis",
            portrait: "headmaster",
            text: "Cổng Khuôn Viên Chính đã mở rộng. Hãy khám phá Quảng Trường Cổ Ngữ, Đại Thư Viện, Quán Trọ và tìm 3 Rương Ẩn quanh học viện nhé!"
          }
        ],
        () => {
          this.cameras.main.fadeOut(300, 10, 8, 18);
          this.cameras.main.once("camerafadeoutcomplete", () => {
            this.scene.start("WorldScene");
          });
        }
      );
    });
  }
}
