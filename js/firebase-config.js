/**
 * Firebase configuration (optional).
 * Leave keys empty to run seamlessly with localStorage + Demo Bots (Phase 1 default).
 */
export const FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

export const IS_CLOUD_ENABLED = Boolean(
  FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.projectId
);

/**
 * Demo Bots shown on Bảng Vàng Học Vị when running offline / localStorage mode.
 */
export const DEMO_LEADERBOARD_BOTS = [
  { id: "bot-1", name: "Lyra Starwind", house: "scholar", rank: "Học Giả Tinh Tú", score: 1480, words: 72 },
  { id: "bot-2", name: "Kaelen Ember", house: "striker", rank: "Kiếm Sĩ Cổ Ngữ", score: 1210, words: 58 },
  { id: "bot-3", name: "Bram Ironward", house: "guardian", rank: "Hộ Vệ Thư Viện", score: 940, words: 45 },
  { id: "bot-4", name: "Sora Dawn", house: "scholar", rank: "Học Viên Ưu Tú", score: 620, words: 31 },
  { id: "bot-5", name: "Milo Reed", house: "striker", rank: "Tập sự", score: 260, words: 14 }
];
