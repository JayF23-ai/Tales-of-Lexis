# TALES OF LEXIS (Học Viện Ma Pháp Lexis) — Game Design Document (GDD)

## 1. Tổng Quan Trò Chơi
- **Tên game:** Tales of Lexis — Học Viện Ma Pháp Lexis
- **Thể loại:** 2D Open-World Cozy Fantasy RPG kết hợp Học Tiếng Anh (TOEIC / IELTS / Idioms)
- **Nền tảng:** Web Browser (PC & Mobile Responsive)
- **Công nghệ cốt lõi:**
  - **Game Engine:** Phaser 3 (CDN v3.80.1, WebGL 60 FPS)
  - **Giao diện RPG Overlay:** HTML5 / CSS3 (Cozy Fantasy RPG — gỗ tối, đá cổ, viền vàng đồng `#d4af37`)
  - **Logic & Lưu trữ:** Vanilla JavaScript (ES6 Modules), `localStorage` mặc định + hỗ trợ cấu hình Firebase (`js/firebase-config.js`)
  - **Âm thanh & Phát âm:** Web Audio API (tổng hợp SFX) + Web Speech API (phát âm tiếng Anh chuẩn)

---

## 2. Cốt Truyện & Thế Giới
Thế giới tri thức Lexis từng là trung tâm ngôn ngữ huy hoàng nhất lục địa, cho đến khi **Sương Mù Lãng Quên (Fog of Oblivion)** tràn xuống, phong ấn các tòa tháp cổ ngữ và biến những khái niệm bị lãng quên thành **Quái Sương Mù**.

Người chơi vào vai một tân sinh mới nhập học tại **Học Viện Ma Pháp Lexis**, được Hiệu trưởng **Eldrin** giao sứ mệnh khôi phục các cổ ngữ, đồng hành cùng **Word Pet** và lựa chọn một trong ba Phân viện huyền thoại để xua tan Sương Mù.

### Ba Phân Viện (Houses)
| Phân viện | Phong cách | HP Gốc | Kỹ năng / Nội tại |
| :--- | :--- | :---: | :--- |
| **Striker** (Hỏa Kiếm) | High Risk – High Reward | 80 | Đánh đúng gây **Crit cực lớn (+60% sát thương)**, nạp thanh Break nhanh; trả lời sai chịu sát thương nặng hơn (+50%). |
| **Guardian** (Thánh Thuẫn) | Bền bỉ & An toàn | 130 | Sở hữu **Khiên Ward** (2 tầng mỗi trận) tự động chặn hoàn toàn sát thương khi trả lời sai. |
| **Scholar** (Tinh Tú) | Trí tuệ & Học thuật | 100 | Kỹ năng **Insight** (2 lần/trận) loại bỏ 2 đáp án sai ngay lập tức + nhận thêm **+35% EXP & Điểm Học Vị**. |

---

## 3. Cơ Chế Cốt Lõi
1. **Hệ thống Chiến Đấu Cổ Ngữ (Break Combat):**
   - Trả lời đúng câu hỏi từ vựng để nạp thanh **Break** của Quái Sương Mù và tung đòn phép thuật.
   - Khi thanh Break đầy (100%), kích hoạt **BREAK SHATTER** (rung màn hình, nổ hiệu ứng, sát thương chí mạng).
2. **Thế Giới Mở Tilemap 2D Nhiều Lớp + Y-Sorting:**
   - Bản đồ được dựng hoàn toàn bằng **Tilemap 2D 6 lớp**: `Ground → Decoration/Paths → Collision → Y-Sorted Objects → Roof/Canopy → Lighting/Fog`.
   - Mọi thực thể (Nhân vật, Word Pet, NPC, thân cây, cột đèn, mặt tiền công trình, rương) tự động cập nhật `depth = y` theo từng khung hình để tạo chiều sâu tự nhiên khi đi ra sau tán cây và mái nhà.
   - Hệ thống **ProceduralTileset (`js/utils/ProceduralTileset.js`)** tự sinh toàn bộ texture pixel-art 32×32 vào bộ nhớ Phaser lúc khởi động, đảm bảo 0 lỗi texture và đồng bộ thẩm mỹ.
3. **Word Pet Đồng Hành:**
   - Nhận **Trứng Word Pet** sau trận Prologue Battle; bay lơ lửng mượt mà (Lerp) đi theo nhân vật cả ngoài Khuôn Viên Chính lẫn trong Nội thất.
4. **Chu Kỳ Ngày/Đêm & Môi Trường Sống Động:**
   - Chuyển đổi ánh sáng Ngày/Đêm mượt mà; ban đêm tự động bật vầng sáng ấm quanh đèn lồng và đài phun nước.
   - Bụi cỏ rung nhẹ khi bước qua, Rương Ẩn chứa Vàng + Từ vựng bí mật, NPC có hoạt ảnh nhún thở và hội thoại JRPG.

---

## 4. Lộ Trình Phát Triển (Roadmap 4 Phases)
- **Phase 1 (Vertical Slice — Hiện tại):**
  - Kiến trúc dự án, `ProceduralTileset.js`, 90 từ vựng chuẩn (`TOEIC`, `IELTS`, `Idioms`).
  - Phân cảnh mở đầu JRPG (`PrologueScene`) + chọn Tên/Mục tiêu/Phân viện + Trận Prologue Battle 3 câu.
  - Khuôn Viên Chính Học Viện (`WorldScene`, 60×45 ô): Quảng Trường Cổ Ngữ, Đại Thư Viện, Quán Trọ, Lò Rèn, 3 Rương Ẩn, 4 NPC, Chu kỳ Ngày/Đêm, Word Pet, Sương Mù Lãng Quên chặn biên giới Phase 2–4.
  - 2 không gian Nội thất (`InteriorScene`): **Đại Thư Viện** (Thủ Thư Lyra) & **Quán Trọ** (Chủ Quán Trọ Barnaby) với chuyển cảnh fade 0.25s và tọa độ quay về chính xác.
  - Giao diện Cozy Fantasy RPG (`HUDManager`, `DialogueBox`, Túi đồ, Thư viện phát âm, Nhiệm vụ ngày, Bảng Vàng Demo Bots, bảng Admin có `Unlock All`).
- **Phase 2 (Khu Rừng Ngữ Pháp & Chiến Đấu Tự Do):**
  - Mở khóa Khu Rừng Ngữ Pháp, quái tuần tra ngoài bản đồ, hệ thống Spaced Repetition (SRS), tiến hóa Word Pet.
- **Phase 3 (Tháp Cổ Ngữ & Gacha/Lò Rèn):**
  - Leo tháp vô tận, rèn trang bị tăng chỉ số học thuật, Gacha trang phục & ngoại hình Pet tại Quán Trọ.
- **Phase 4 (Đấu Trường Học Thuật & Cloud Sync):**
  - Đấu trường PvP/Co-op Boss, đồng bộ Firebase Firestore & Bảng Xếp Hạng thời gian thực.

---

## 5. Kiến Trúc Thư Mục
```text
Tales-of-Lexis/
├── GDD.md
├── index.html
├── css/
│   └── rpg-ui.css
└── js/
    ├── main.js
    ├── firebase-config.js
    ├── state.js
    ├── audio.js
    ├── data/
    │   └── vocab.js
    ├── utils/
    │   └── ProceduralTileset.js
    ├── ui/
    │   ├── DialogueBox.js
    │   └── HUDManager.js
    └── scenes/
        ├── BootScene.js
        ├── PrologueScene.js
        ├── WorldScene.js
        └── InteriorScene.js
```
