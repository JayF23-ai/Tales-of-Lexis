/**
 * Firebase configuration & SDK initialization via CDN ES Modules (v10.12.2).
 * Compatible with static hosting (GitHub Pages) without any bundler.
 */

import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

export const firebaseConfig = {
  apiKey: "AIzaSyBxUJbEkYszrF1kczvl2p8UwJoWZYC97Co",
  authDomain: "tales-of-lexis.firebaseapp.com",
  projectId: "tales-of-lexis",
  storageBucket: "tales-of-lexis.firebasestorage.app",
  messagingSenderId: "530622299984",
  appId: "1:530622299984:web:cef1afe25284b5c2a3b655"
};

export const FIREBASE_CONFIG = firebaseConfig;

export const IS_CLOUD_ENABLED = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId
);

let app = null;
let auth = null;
let db = null;

if (IS_CLOUD_ENABLED) {
  try {
    app = getApps().length ? getApp() : initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
  } catch (err) {
    console.warn("Firebase initialization fallback to localStorage:", err);
  }
}

export { app, auth, db };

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
