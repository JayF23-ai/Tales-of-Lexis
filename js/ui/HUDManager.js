/**
 * HUDManager.js
 * Controls the Cozy Fantasy RPG HUD overlay, Toast notifications,
 * Inventory Grid [I], Vocabulary Library [L] with Web Speech API,
 * Daily Quests [Q], Admin Panel (Unlock All / Day-Night), Leaderboard,
 * House Switcher, and Mobile Virtual Joystick + E button.
 */

import { gameState, HOUSES } from "../state.js";
import { audio } from "../audio.js";
import { VOCAB_BANK } from "../data/vocab.js";
import { DEMO_LEADERBOARD_BOTS, IS_CLOUD_ENABLED } from "../firebase-config.js";
import { drawPortrait } from "../utils/ProceduralTileset.js";

class HUDManager {
  constructor() {
    this.hudRoot = document.getElementById("hud-root");
    this.portraitCanvas = document.getElementById("hud-portrait-canvas");
    this.houseGem = document.getElementById("hud-house-gem");
    this.nameEl = document.getElementById("hud-player-name");
    this.rankEl = document.getElementById("hud-rank-badge");
    this.hpFill = document.getElementById("hud-hp-fill");
    this.hpText = document.getElementById("hud-hp-text");
    this.expFill = document.getElementById("hud-exp-fill");
    this.expText = document.getElementById("hud-exp-text");
    this.goldEl = document.getElementById("hud-gold");
    this.runesEl = document.getElementById("hud-runes");
    this.wordsCountEl = document.getElementById("hud-words-count");
    this.locationNameEl = document.getElementById("hud-location-name");

    this.dayNightIcon = document.getElementById("daynight-icon");
    this.dayNightLabel = document.getElementById("daynight-label");
    this.audioIcon = document.getElementById("audio-icon");
    this.questBadge = document.getElementById("quest-badge");

    this.interactPrompt = document.getElementById("interact-prompt");
    this.interactPromptText = document.getElementById("interact-prompt-text");

    this.modalOverlay = document.getElementById("rpg-modal-overlay");
    this.modalTitle = document.getElementById("rpg-modal-title");
    this.modalBody = document.getElementById("rpg-modal-body");
    this.toastContainer = document.getElementById("toast-container");

    // Mobile joystick state read by scenes
    this.joystickVector = { x: 0, y: 0 };
    this.onMobileInteract = null;
    this.onWorldSettingChange = null;
    this.activeModal = null;

    this.bindControls();
    this.setupMobileControls();
    gameState.subscribe(() => this.refresh());
    this.refresh();
  }

  bindControls() {
    document.getElementById("btn-daynight").addEventListener("click", () => {
      audio.click();
      const night = gameState.toggleDayNight();
      this.toast(night ? "🌙 Đã chuyển sang Ban Đêm — Đèn lồng rực sáng!" : "☀ Đã chuyển sang Ban Ngày!");
      if (this.onWorldSettingChange) this.onWorldSettingChange("daynight");
    });

    document.getElementById("btn-audio").addEventListener("click", () => {
      const muted = audio.toggleMute();
      this.toast(muted ? "🔇 Đã tắt âm thanh" : "🔊 Đã bật âm thanh");
      this.refresh();
    });

    document.getElementById("btn-admin").addEventListener("click", () => {
      audio.click();
      this.openAdminModal();
    });

    document.getElementById("btn-inventory").addEventListener("click", () => {
      audio.click();
      this.openInventoryModal();
    });

    document.getElementById("btn-library").addEventListener("click", () => {
      audio.click();
      this.openLibraryModal();
    });

    document.getElementById("btn-quests").addEventListener("click", () => {
      audio.click();
      this.openQuestsModal();
    });

    document.getElementById("rpg-modal-close").addEventListener("click", () => {
      audio.click();
      this.closeModal();
    });

    this.modalOverlay.addEventListener("click", (e) => {
      if (e.target === this.modalOverlay) {
        audio.click();
        this.closeModal();
      }
    });

    // Global Keyboard Shortcuts
    window.addEventListener("keydown", (e) => {
      if (this.hudRoot.classList.contains("hidden")) return;
      if (document.activeElement && document.activeElement.tagName === "INPUT") return;

      if (e.code === "Escape" && this.isModalOpen()) {
        this.closeModal();
        return;
      }
      if (e.code === "KeyI") {
        audio.click();
        this.activeModal === "inventory" ? this.closeModal() : this.openInventoryModal();
      } else if (e.code === "KeyL") {
        audio.click();
        this.activeModal === "library" ? this.closeModal() : this.openLibraryModal();
      } else if (e.code === "KeyQ") {
        audio.click();
        this.activeModal === "quests" ? this.closeModal() : this.openQuestsModal();
      } else if (e.code === "KeyM") {
        const muted = audio.toggleMute();
        this.toast(muted ? "🔇 Đã tắt âm thanh" : "🔊 Đã bật âm thanh");
      }
    });
  }

  setupMobileControls() {
    const mobileRoot = document.getElementById("mobile-controls");
    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0 || window.innerWidth <= 820;
    if (isTouch) {
      mobileRoot.classList.remove("hidden");
    }

    const zone = document.getElementById("joystick-zone");
    const knob = document.getElementById("joystick-knob");
    const maxDist = 34;
    let activePointerId = null;

    const updateStick = (clientX, clientY) => {
      const rect = zone.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > maxDist) {
        dx = (dx / dist) * maxDist;
        dy = (dy / dist) * maxDist;
      }
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      this.joystickVector.x = dx / maxDist;
      this.joystickVector.y = dy / maxDist;
    };

    const resetStick = () => {
      activePointerId = null;
      knob.style.transform = "translate(0px, 0px)";
      this.joystickVector.x = 0;
      this.joystickVector.y = 0;
    };

    zone.addEventListener("pointerdown", (e) => {
      activePointerId = e.pointerId;
      zone.setPointerCapture(e.pointerId);
      updateStick(e.clientX, e.clientY);
    });
    zone.addEventListener("pointermove", (e) => {
      if (e.pointerId === activePointerId) updateStick(e.clientX, e.clientY);
    });
    zone.addEventListener("pointerup", (e) => {
      if (e.pointerId === activePointerId) resetStick();
    });
    zone.addEventListener("pointercancel", resetStick);

    document.getElementById("mobile-btn-e").addEventListener("click", () => {
      audio.click();
      if (this.onMobileInteract) this.onMobileInteract();
    });
  }

  showHUD() {
    this.hudRoot.classList.remove("hidden");
    this.refresh();
  }

  hideHUD() {
    this.hudRoot.classList.add("hidden");
    this.setInteractPrompt(null);
  }

  setLocation(name) {
    this.locationNameEl.textContent = name;
  }

  setInteractPrompt(text) {
    if (!text) {
      this.interactPrompt.classList.add("hidden");
    } else {
      this.interactPromptText.textContent = text;
      this.interactPrompt.classList.remove("hidden");
    }
  }

  isModalOpen() {
    return !this.modalOverlay.classList.contains("hidden");
  }

  closeModal() {
    this.modalOverlay.classList.add("hidden");
    this.activeModal = null;
  }

  refresh() {
    const { player, world, unlockedWords } = gameState.data;
    const house = gameState.getHouseConfig();

    this.nameEl.textContent = player.name;
    this.rankEl.textContent = `${gameState.getAcademicRank()} · ${house.name}`;
    this.houseGem.style.background = house.color;
    drawPortrait(this.portraitCanvas, "player", house.color);

    const hpPct = Math.max(0, Math.min(100, (player.hp / player.maxHp) * 100));
    this.hpFill.style.width = `${hpPct}%`;
    this.hpText.textContent = `${player.hp} / ${player.maxHp}`;

    const expPct = Math.max(0, Math.min(100, (player.exp / player.nextExp) * 100));
    this.expFill.style.width = `${expPct}%`;
    this.expText.textContent = `Lv.${player.level} · ${player.exp}/${player.nextExp}`;

    this.goldEl.textContent = player.gold;
    this.runesEl.textContent = player.runes;
    this.wordsCountEl.textContent = unlockedWords.length;

    const night = gameState.isNightTime();
    this.dayNightIcon.textContent = night ? "🌙" : "☀";
    this.dayNightLabel.textContent = gameState.getFormattedClock();
    this.audioIcon.textContent = world.muted ? "🔇" : "🔊";

    this.questBadge.classList.toggle("hidden", !gameState.hasClaimableQuest());
  }

  toast(message) {
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    this.toastContainer.appendChild(el);
    window.setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s ease";
      window.setTimeout(() => el.remove(), 260);
    }, 2600);
  }

  openModal(key, title, htmlContent) {
    this.activeModal = key;
    this.modalTitle.textContent = title;
    this.modalBody.innerHTML = htmlContent;
    this.modalOverlay.classList.remove("hidden");
  }

  /* ================== INVENTORY MODAL [I] ================== */
  openInventoryModal() {
    const items = gameState.data.inventory;
    const pet = gameState.data.pet;
    const html = `
      <div style="margin-bottom:12px; font-size:0.84rem; color:var(--text-muted);">
        Đồng hành hiện tại: <strong style="color:var(--gold-bright);">${pet.unlocked ? `🥚 ${pet.name} (Đang bay theo bạn)` : "Chưa nhận"}</strong>
      </div>
      <div class="inv-grid">
        ${items
          .map(
            (item) => `
          <div class="inv-card">
            <div class="inv-card-top">
              <span class="inv-icon">${item.icon || "✦"}</span>
              <span class="inv-qty">x${item.qty}</span>
            </div>
            <div class="inv-name">${item.name}</div>
            <div class="inv-desc">${item.desc}</div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
    this.openModal("inventory", "🎒 Túi Đồ Học Viên", html);
  }

  /* ================== VOCAB LIBRARY MODAL [L] ================== */
  openLibraryModal(initialFilter = "ALL") {
    let currentTab = initialFilter;
    let searchTerm = "";

    const render = () => {
      const unlockedSet = new Set(gameState.data.unlockedWords);
      const filtered = VOCAB_BANK.filter((v) => {
        if (currentTab === "UNLOCKED" && !unlockedSet.has(v.id)) return false;
        if (["TOEIC", "IELTS", "Idioms"].includes(currentTab) && v.category !== currentTab) return false;
        if (searchTerm) {
          const q = searchTerm.toLowerCase();
          return v.word.toLowerCase().includes(q) || v.meaning.toLowerCase().includes(q);
        }
        return true;
      });

      const listEl = this.modalBody.querySelector("#lib-vocab-list");
      if (!listEl) return;
      if (!filtered.length) {
        listEl.innerHTML = `<div style="text-align:center; padding:24px; color:var(--text-muted);">Không tìm thấy từ vựng phù hợp.</div>`;
        return;
      }

      listEl.innerHTML = filtered
        .map((v) => {
          const isUnlocked = unlockedSet.has(v.id);
          return `
            <div class="vocab-card ${isUnlocked ? "unlocked" : ""}">
              <div>
                <div class="vocab-word-row">
                  <span class="vocab-word">${v.word}</span>
                  <span class="category-chip">${v.category}</span>
                  ${isUnlocked ? '<span class="rank-badge">★ Đã sưu tầm</span>' : ""}
                </div>
                <div class="vocab-meaning">${v.meaning}</div>
                <div class="vocab-example">"${v.example}"</div>
              </div>
              <button class="rpg-btn small-btn speak-vocab-btn" data-word="${v.word.replace(/"/g, "&quot;")}" title="Phát âm tiếng Anh">🔊</button>
            </div>
          `;
        })
        .join("");

      listEl.querySelectorAll(".speak-vocab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          audio.click();
          audio.speakEnglish(btn.dataset.word);
        });
      });
    };

    const tabs = [
      { id: "ALL", label: `Tất cả (${VOCAB_BANK.length})` },
      { id: "UNLOCKED", label: `Đã mở (${gameState.data.unlockedWords.length})` },
      { id: "TOEIC", label: "TOEIC" },
      { id: "IELTS", label: "IELTS" },
      { id: "Idioms", label: "Idioms" }
    ];

    const html = `
      <div class="lib-controls">
        <div class="lib-tabs">
          ${tabs
            .map(
              (t) => `<button class="rpg-btn small-btn lib-tab-btn ${t.id === currentTab ? "primary-btn" : ""}" data-tab="${t.id}">${t.label}</button>`
            )
            .join("")}
        </div>
        <input id="lib-search-input" class="search-input" type="text" placeholder="Tìm từ tiếng Anh hoặc nghĩa tiếng Việt..." />
      </div>
      <div id="lib-vocab-list" class="lib-list"></div>
    `;

    this.openModal("library", "📖 Thư Viện Cổ Ngữ Lexis", html);
    render();

    this.modalBody.querySelectorAll(".lib-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        audio.click();
        currentTab = btn.dataset.tab;
        this.modalBody.querySelectorAll(".lib-tab-btn").forEach((b) => b.classList.remove("primary-btn"));
        btn.classList.add("primary-btn");
        render();
      });
    });

    this.modalBody.querySelector("#lib-search-input").addEventListener("input", (e) => {
      searchTerm = e.target.value.trim();
      render();
    });
  }

  /* ================== QUESTS MODAL [Q] ================== */
  openQuestsModal() {
    const quests = gameState.data.quests;
    const html = `
      <div class="quest-list">
        ${quests
          .map((q) => {
            const done = q.progress >= q.target;
            let btnHtml = `<span class="rank-badge">${q.progress}/${q.target}</span>`;
            if (q.claimed) {
              btnHtml = `<span class="rank-badge" style="border-color:#6ee7b7; color:#6ee7b7;">✔ Đã nhận</span>`;
            } else if (done) {
              btnHtml = `<button class="rpg-btn small-btn primary-btn claim-quest-btn" data-id="${q.id}">Nhận thưởng</button>`;
            }
            return `
              <div class="quest-card">
                <div>
                  <div class="quest-title">${q.title}</div>
                  <div class="quest-desc">${q.desc}</div>
                  <div class="quest-meta">Thưởng: <strong style="color:#f5c542;">+${q.rewardGold} Vàng</strong> · <strong style="color:#60c5ff;">+${q.rewardExp} EXP</strong></div>
                </div>
                <div>${btnHtml}</div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
    this.openModal("quests", "📜 Nhiệm Vụ Học Viện", html);

    this.modalBody.querySelectorAll(".claim-quest-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const res = gameState.claimQuest(btn.dataset.id);
        if (res) {
          audio.chestOpen();
          this.toast(`🎁 Nhận +${res.gold} Vàng & +${res.exp} EXP${res.leveledUp ? " (LÊN CẤP!)" : ""}`);
          this.openQuestsModal();
        }
      });
    });
  }

  /* ================== ADMIN / TEST MODAL ================== */
  openAdminModal() {
    const unlocked = gameState.data.world.unlockAll;
    const night = gameState.isNightTime();
    const html = `
      <p style="margin-top:0; font-size:0.84rem; color:var(--text-muted);">
        Bảng công cụ kiểm thử Phase 1 (${IS_CLOUD_ENABLED ? "Firebase Cloud" : "Chế độ LocalStorage + Demo Bots"}).
      </p>
      <div class="admin-grid">
        <button id="admin-unlock-all" class="rpg-btn admin-action-btn ${unlocked ? "primary-btn" : ""}">
          ${unlocked ? "🔓 Sương Mù: ĐÃ MỞ KHÓA" : "🌫 Unlock All (Xua Tan Sương Mù)"}
        </button>
        <button id="admin-daynight" class="rpg-btn admin-action-btn">
          ${night ? "☀ Chuyển sang Ban Ngày" : "🌙 Chuyển sang Ban Đêm"}
        </button>
        <button id="admin-add-gold" class="rpg-btn admin-action-btn">💰 +100 Vàng & +50 EXP</button>
        <button id="admin-heal" class="rpg-btn admin-action-btn">❤ Hồi Đầy Máu (HP)</button>
        <button id="admin-replay-prologue" class="rpg-btn admin-action-btn">🎬 Chơi lại Prologue</button>
        <button id="admin-reset" class="rpg-btn admin-action-btn" style="border-color:#e05a47;">🗑 Xóa Save & Khởi Động Lại</button>
      </div>
    `;
    this.openModal("admin", "⚙ Bảng Quản Trị (Admin / Test)", html);

    this.modalBody.querySelector("#admin-unlock-all").addEventListener("click", () => {
      audio.click();
      gameState.data.world.unlockAll = !gameState.data.world.unlockAll;
      gameState.save();
      this.toast(
        gameState.data.world.unlockAll
          ? "🔓 Đã xua tan Sương Mù Lãng Quên biên giới!"
          : "🌫 Đã bật lại Sương Mù Lãng Quên biên giới!"
      );
      if (this.onWorldSettingChange) this.onWorldSettingChange("unlockAll");
      this.openAdminModal();
    });

    this.modalBody.querySelector("#admin-daynight").addEventListener("click", () => {
      audio.click();
      const isN = gameState.toggleDayNight();
      this.toast(isN ? "🌙 Ban Đêm đã buông xuống" : "☀ Ánh nắng Ban Ngày trở lại");
      if (this.onWorldSettingChange) this.onWorldSettingChange("daynight");
      this.openAdminModal();
    });

    this.modalBody.querySelector("#admin-add-gold").addEventListener("click", () => {
      audio.chestOpen();
      gameState.addGold(100);
      gameState.addExp(50);
      this.toast("✨ Đã thêm +100 Vàng và +50 EXP!");
    });

    this.modalBody.querySelector("#admin-heal").addEventListener("click", () => {
      audio.heal();
      gameState.healFull();
      this.toast("❤ Đã hồi đầy HP!");
    });

    this.modalBody.querySelector("#admin-replay-prologue").addEventListener("click", () => {
      audio.click();
      gameState.data.prologueCompleted = false;
      gameState.save();
      window.location.reload();
    });

    this.modalBody.querySelector("#admin-reset").addEventListener("click", () => {
      audio.click();
      gameState.reset();
      window.location.reload();
    });
  }

  /* ================== LEADERBOARD MODAL (BẢNG VÀNG HỌC VỊ) ================== */
  openLeaderboardModal() {
    const p = gameState.data.player;
    const rows = [
      ...DEMO_LEADERBOARD_BOTS,
      {
        id: "player",
        name: `${p.name} (Bạn)`,
        house: p.house,
        rank: gameState.getAcademicRank(),
        score: p.academicScore,
        words: gameState.data.unlockedWords.length
      }
    ].sort((a, b) => b.score - a.score);

    const html = `
      <p style="margin-top:0; font-size:0.82rem; color:var(--text-muted);">
        Bảng Vàng vinh danh các học viên xuất sắc nhất Học Viện Lexis (Demo Bots cục bộ).
      </p>
      <table class="lb-table">
        <thead>
          <tr><th>#</th><th>Học Viên</th><th>Phân Viện</th><th>Học Vị</th><th>Điểm</th><th>Từ vựng</th></tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (r, idx) => `
            <tr class="${r.id === "player" ? "lb-row-player" : ""}">
              <td>${idx + 1}</td>
              <td>${r.name}</td>
              <td>${HOUSES[r.house]?.name || r.house}</td>
              <td>${r.rank}</td>
              <td style="color:var(--gold-bright);">${r.score}</td>
              <td>${r.words}</td>
            </tr>
          `
            )
            .join("")}
        </tbody>
      </table>
    `;
    this.openModal("leaderboard", "🏆 Bảng Vàng Học Vị", html);
  }

  /* ================== HOUSE SWITCHER MODAL ================== */
  openHouseSwitchModal() {
    const current = gameState.data.player.house;
    const html = `
      <p style="margin-top:0; font-size:0.84rem; color:var(--text-muted);">
        Đài Cổ Ngữ cho phép bạn thay đổi Phân viện bất cứ lúc nào để thử nghiệm phong cách chiến đấu mới.
      </p>
      <div class="house-cards">
        ${Object.values(HOUSES)
          .map(
            (h) => `
          <button type="button" class="house-card switch-house-btn ${h.id === current ? "active" : ""}" data-house="${h.id}">
            <div class="house-card-badge ${h.id}-bg">${h.id === "striker" ? "⚔" : h.id === "guardian" ? "🛡" : "✧"}</div>
            <h3>${h.name}</h3>
            <p class="house-sub">${h.viName} · HP ${h.maxHp}</p>
            <p class="house-desc">${h.desc}</p>
          </button>
        `
          )
          .join("")}
      </div>
    `;
    this.openModal("houses", "✦ Đổi Phân Viện Học Viện", html);

    this.modalBody.querySelectorAll(".switch-house-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.dataset.house;
        gameState.setHouse(chosen);
        audio.heal();
        this.toast(`✦ Bạn đã gia nhập Phân viện ${HOUSES[chosen].name}!`);
        this.closeModal();
      });
    });
  }
}

export const hudManager = new HUDManager();
