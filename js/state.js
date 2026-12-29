/**
 * Centralized reactive game state with localStorage persistence.
 */

const STORAGE_KEY = "tales_of_lexis_save_v1";

export const HOUSES = {
  striker: {
    id: "striker",
    name: "Striker",
    viName: "Hỏa Kiếm",
    color: "#e05a47",
    maxHp: 80,
    wardCharges: 0,
    insightCharges: 0,
    critMult: 1.6,
    penaltyMult: 1.5,
    expMult: 1.0,
    desc: "High Risk – High Reward: Đánh đúng Crit +60%, trả lời sai chịu phạt nặng hơn."
  },
  guardian: {
    id: "guardian",
    name: "Guardian",
    viName: "Thánh Thuẫn",
    color: "#4da6ff",
    maxHp: 130,
    wardCharges: 2,
    insightCharges: 0,
    critMult: 1.0,
    penaltyMult: 0.8,
    expMult: 1.0,
    desc: "Máu trâu (130 HP), có 2 tầng Khiên Ward tự động đỡ đòn khi trả lời sai."
  },
  scholar: {
    id: "scholar",
    name: "Scholar",
    viName: "Tinh Tú",
    color: "#b87cff",
    maxHp: 100,
    wardCharges: 0,
    insightCharges: 2,
    critMult: 1.15,
    penaltyMult: 1.0,
    expMult: 1.35,
    desc: "Kỹ năng Insight loại 2 đáp án sai + thưởng +35% EXP & điểm Học Vị."
  }
};

export const ACADEMIC_RANKS = [
  { minScore: 0, title: "Tập sự" },
  { minScore: 150, title: "Học Viên Sơ Cấp" },
  { minScore: 400, title: "Học Viên Ưu Tú" },
  { minScore: 800, title: "Hộ Vệ Thư Viện" },
  { minScore: 1200, title: "Kiếm Sĩ Cổ Ngữ" },
  { minScore: 1800, title: "Học Giả Tinh Tú" }
];

function createDefaultState() {
  return {
    prologueCompleted: false,
    player: {
      name: "Aria",
      goal: "ALL", // TOEIC | IELTS | ALL
      house: "striker",
      level: 1,
      hp: 80,
      maxHp: 80,
      exp: 0,
      nextExp: 100,
      gold: 50,
      runes: 3,
      academicScore: 0,
      x: 30 * 32 + 16,
      y: 25 * 32 + 16
    },
    pet: {
      unlocked: false,
      name: "Lumi Egg",
      stage: "egg", // egg | spirit
      affection: 10
    },
    inventory: [
      { id: "academy_badge", name: "Huy Hiệu Tân Sinh", icon: "🏅", qty: 1, desc: "Chứng nhận nhập học tại Học Viện Ma Pháp Lexis." },
      { id: "quill_pen", name: "Bút Lông Cổ Ngữ", icon: "🪶", qty: 1, desc: "Dùng để ghi chép các từ vựng mới khám phá." }
    ],
    unlockedWords: [], // array of vocab ids
    openedChests: [],  // array of chest ids
    talkedNpcs: [],    // array of npc ids
    visitedInteriors: [],
    quests: [
      {
        id: "q_prologue",
        title: "Vượt Qua Cổng Sương Mù",
        desc: "Đánh bại Quái Sương Mù và nhận Trứng Word Pet.",
        target: 1,
        progress: 0,
        rewardGold: 40,
        rewardExp: 45,
        claimed: false
      },
      {
        id: "q_chests",
        title: "Thợ Săn Kho Báu Học Viện",
        desc: "Mở 3 Rương Ẩn giấu quanh Khuôn Viên Chính.",
        target: 3,
        progress: 0,
        rewardGold: 90,
        rewardExp: 60,
        claimed: false
      },
      {
        id: "q_interiors",
        title: "Tham Quan Đại Thư Viện & Quán Trọ",
        desc: "Bước vào cả Đại Thư Viện và Quán Trọ bên trong học viện.",
        target: 2,
        progress: 0,
        rewardGold: 60,
        rewardExp: 50,
        claimed: false
      },
      {
        id: "q_talk",
        title: "Làm Quen Cư Dân Lexis",
        desc: "Trò chuyện với ít nhất 3 nhân vật trong Học Viện.",
        target: 3,
        progress: 0,
        rewardGold: 50,
        rewardExp: 40,
        claimed: false
      }
    ],
    world: {
      timeMinutes: 600, // 10:00 AM (0..1439)
      isNightOverride: null, // null = auto cycle, true/false = manual
      unlockAll: false,
      muted: false
    }
  };
}

class GameStateManager {
  constructor() {
    this.listeners = new Set();
    this.data = this.load();
  }

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const def = createDefaultState();
      return {
        ...def,
        ...parsed,
        player: { ...def.player, ...(parsed.player || {}) },
        pet: { ...def.pet, ...(parsed.pet || {}) },
        world: { ...def.world, ...(parsed.world || {}) },
        quests: Array.isArray(parsed.quests) && parsed.quests.length ? parsed.quests : def.quests
      };
    } catch {
      return createDefaultState();
    }
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch (err) {
      console.warn("Could not save to localStorage:", err);
    }
    this.emit();
  }

  reset() {
    localStorage.removeItem(STORAGE_KEY);
    this.data = createDefaultState();
    this.emit();
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  emit() {
    for (const fn of this.listeners) {
      try {
        fn(this.data);
      } catch (e) {
        console.error("State subscriber error:", e);
      }
    }
  }

  getHouseConfig(houseId = this.data.player.house) {
    return HOUSES[houseId] || HOUSES.striker;
  }

  getAcademicRank() {
    const score = this.data.player.academicScore || 0;
    let rank = ACADEMIC_RANKS[0].title;
    for (const r of ACADEMIC_RANKS) {
      if (score >= r.minScore) rank = r.title;
    }
    return rank;
  }

  setHouse(houseId) {
    const cfg = HOUSES[houseId];
    if (!cfg) return;
    const ratio = this.data.player.maxHp > 0 ? this.data.player.hp / this.data.player.maxHp : 1;
    this.data.player.house = cfg.id;
    this.data.player.maxHp = cfg.maxHp + (this.data.player.level - 1) * 10;
    this.data.player.hp = Math.max(1, Math.round(this.data.player.maxHp * ratio));
    this.save();
  }

  addExp(amount) {
    const mult = this.getHouseConfig().expMult;
    const gained = Math.round(amount * mult);
    this.data.player.exp += gained;
    this.data.player.academicScore += gained;
    let leveledUp = false;
    while (this.data.player.exp >= this.data.player.nextExp) {
      this.data.player.exp -= this.data.player.nextExp;
      this.data.player.level += 1;
      this.data.player.nextExp = Math.round(this.data.player.nextExp * 1.35);
      this.data.player.maxHp += 10;
      this.data.player.hp = this.data.player.maxHp;
      leveledUp = true;
    }
    this.save();
    return { gained, leveledUp };
  }

  addGold(amount) {
    this.data.player.gold = Math.max(0, this.data.player.gold + amount);
    this.save();
  }

  addRunes(amount) {
    this.data.player.runes = Math.max(0, this.data.player.runes + amount);
    this.save();
  }

  healFull() {
    this.data.player.hp = this.data.player.maxHp;
    this.save();
  }

  addItem(item) {
    const existing = this.data.inventory.find((i) => i.id === item.id);
    if (existing) {
      existing.qty += item.qty || 1;
    } else {
      this.data.inventory.push({ ...item, qty: item.qty || 1 });
    }
    this.save();
  }

  unlockWord(wordId) {
    if (!this.data.unlockedWords.includes(wordId)) {
      this.data.unlockedWords.push(wordId);
      this.data.player.academicScore += 15;
      this.save();
      return true;
    }
    return false;
  }

  markQuestProgress(questId, value, absolute = true) {
    const q = this.data.quests.find((x) => x.id === questId);
    if (!q) return;
    q.progress = absolute ? Math.min(q.target, Math.max(q.progress, value)) : Math.min(q.target, q.progress + value);
    this.save();
  }

  claimQuest(questId) {
    const q = this.data.quests.find((x) => x.id === questId);
    if (!q || q.claimed || q.progress < q.target) return null;
    q.claimed = true;
    this.data.player.gold += q.rewardGold;
    const expRes = this.addExp(q.rewardExp);
    this.save();
    return { gold: q.rewardGold, exp: expRes.gained, leveledUp: expRes.leveledUp };
  }

  hasClaimableQuest() {
    return this.data.quests.some((q) => !q.claimed && q.progress >= q.target);
  }

  recordNpcTalk(npcId) {
    if (!this.data.talkedNpcs.includes(npcId)) {
      this.data.talkedNpcs.push(npcId);
      this.markQuestProgress("q_talk", this.data.talkedNpcs.length, true);
    }
  }

  recordInteriorVisit(interiorId) {
    if (!this.data.visitedInteriors.includes(interiorId)) {
      this.data.visitedInteriors.push(interiorId);
      this.markQuestProgress("q_interiors", this.data.visitedInteriors.length, true);
    }
  }

  isNightTime() {
    if (this.data.world.isNightOverride !== null) {
      return this.data.world.isNightOverride;
    }
    const mins = this.data.world.timeMinutes % 1440;
    return mins >= 1110 || mins < 360; // 18:30 to 06:00
  }

  getFormattedClock() {
    const mins = Math.floor(this.data.world.timeMinutes) % 1440;
    const h = String(Math.floor(mins / 60)).padStart(2, "0");
    const m = String(mins % 60).padStart(2, "0");
    return `${h}:${m}`;
  }

  toggleDayNight() {
    const currentlyNight = this.isNightTime();
    if (currentlyNight) {
      this.data.world.timeMinutes = 600; // 10:00
      this.data.world.isNightOverride = false;
    } else {
      this.data.world.timeMinutes = 1290; // 21:30
      this.data.world.isNightOverride = true;
    }
    this.save();
    return this.isNightTime();
  }
}

export const gameState = new GameStateManager();
