/**
 * Tales of Lexis — Vocabulary & Idioms Bank (90 curated items: 30 TOEIC, 30 IELTS, 30 Idioms)
 * Schema: { id, word, meaning, example, category, difficulty (1-3), distractors: [3 wrong answers] }
 */

export const VOCAB_BANK = [
  // ================= TOEIC (30) =================
  {
    id: "toeic_01",
    word: "Negotiate",
    meaning: "Đàm phán, thương lượng",
    example: "We need to negotiate a better contract with the supplier.",
    category: "TOEIC",
    difficulty: 1,
    distractors: ["Từ chối thanh toán", "Hủy bỏ lịch hẹn", "Sao chép tài liệu"]
  },
  {
    id: "toeic_02",
    word: "Deadline",
    meaning: "Hạn chót hoàn thành",
    example: "The team worked overtime to meet the project deadline.",
    category: "TOEIC",
    difficulty: 1,
    distractors: ["Bảng lương tháng", "Lịch nghỉ phép", "Chi phí vận chuyển"]
  },
  {
    id: "toeic_03",
    word: "Reimburse",
    meaning: "Hoàn trả chi phí",
    example: "The company will reimburse all approved travel expenses.",
    category: "TOEIC",
    difficulty: 2,
    distractors: ["Gia hạn hợp đồng", "Tạm ngưng sản xuất", "Phân công nhân sự"]
  },
  {
    id: "toeic_04",
    word: "Itinerary",
    meaning: "Lịch trình chuyến đi",
    example: "Please review the attached itinerary before your flight.",
    category: "TOEIC",
    difficulty: 2,
    distractors: ["Hóa đơn thuế", "Báo cáo tồn kho", "Phiếu bảo hành"]
  },
  {
    id: "toeic_05",
    word: "Inventory",
    meaning: "Hàng tồn kho, bảng kiểm kê",
    example: "Staff conduct a full inventory check at the end of each quarter.",
    category: "TOEIC",
    difficulty: 1,
    distractors: ["Quỹ đầu tư", "Phòng hội nghị", "Quy định an toàn"]
  },
  {
    id: "toeic_06",
    word: "Complimentary",
    meaning: "Miễn phí, tặng kèm",
    example: "Guests receive complimentary breakfast during their stay.",
    category: "TOEIC",
    difficulty: 2,
    distractors: ["Bắt buộc đóng phí", "Hết hạn sử dụng", "Cần đặt cọc trước"]
  },
  {
    id: "toeic_07",
    word: "Invoice",
    meaning: "Hóa đơn thanh toán",
    example: "Kindly settle the invoice within thirty days of receipt.",
    category: "TOEIC",
    difficulty: 1,
    distractors: ["Đơn xin việc", "Giấy phép xây dựng", "Thư cảm ơn"]
  },
  {
    id: "toeic_08",
    word: "Mandatory",
    meaning: "Bắt buộc phải thực hiện",
    example: "Attendance at the safety briefing is mandatory for all staff.",
    category: "TOEIC",
    difficulty: 2,
    distractors: ["Tùy chọn linh hoạt", "Tạm thời hoãn lại", "Không liên quan"]
  },
  {
    id: "toeic_09",
    word: "Collaborate",
    meaning: "Hợp tác, cộng tác",
    example: "Two departments will collaborate on the upcoming product launch.",
    category: "TOEIC",
    difficulty: 1,
    distractors: ["Cạnh tranh gay gắt", "Kiểm toán độc lập", "Chấm dứt hợp tác"]
  },
  {
    id: "toeic_10",
    word: "Postpone",
    meaning: "Trì hoãn, dời lịch",
    example: "Due to the storm, we had to postpone the outdoor seminar.",
    category: "TOEIC",
    difficulty: 1,
    distractors: ["Đẩy sớm lịch trình", "Hoàn thành vượt mức", "Xác nhận tham dự"]
  },
  {
    id: "toeic_11",
    word: "Merchandise",
    meaning: "Hàng hóa thương mại",
    example: "Damaged merchandise may be exchanged within fourteen days.",
    category: "TOEIC",
    difficulty: 2,
    distractors: ["Nhân viên bán hàng", "Quảng cáo truyền hình", "Hợp đồng lao động"]
  },
  {
    id: "toeic_12",
    word: "Supervise",
    meaning: "Giám sát, quản lý",
    example: "Ms. Chen will supervise the new interns throughout the summer.",
    category: "TOEIC",
    difficulty: 1,
    distractors: ["Tuyển dụng từ xa", "Thuyết trình dự án", "Lưu trữ hồ sơ"]
  },
  {
    id: "toeic_13",
    word: "Warranty",
    meaning: "Giấy bảo hành",
    example: "This laptop comes with a two-year international warranty.",
    category: "TOEIC",
    difficulty: 2,
    distractors: ["Giảm giá cuối năm", "Biên lai giao hàng", "Tài liệu hướng dẫn"]
  },
  {
    id: "toeic_14",
    word: "Eligible",
    meaning: "Đủ điều kiện, thích hợp",
    example: "Full-time employees are eligible for annual performance bonuses.",
    category: "TOEIC",
    difficulty: 2,
    distractors: ["Bị loại khỏi danh sách", "Thiếu kinh nghiệm", "Đang chờ phê duyệt"]
  },
  {
    id: "toeic_15",
    word: "Allocate",
    meaning: "Phân bổ (ngân sách/nguồn lực)",
    example: "Management decided to allocate more funds to research.",
    category: "TOEIC",
    difficulty: 2,
    distractors: ["Cắt giảm toàn bộ", "Vay vốn ngân hàng", "Báo cáo thua lỗ"]
  },
  {
    id: "toeic_16",
    word: "Revenue",
    meaning: "Doanh thu",
    example: "Online sales boosted quarterly revenue by twenty percent.",
    category: "TOEIC",
    difficulty: 1,
    distractors: ["Nợ phải trả", "Chi phí cố định", "Lãi suất vay"]
  },
  {
    id: "toeic_17",
    word: "Procurement",
    meaning: "Thu mua, mua sắm vật tư",
    example: "The procurement team evaluates bids from overseas vendors.",
    category: "TOEIC",
    difficulty: 3,
    distractors: ["Chăm sóc khách hàng", "Tuyển dụng nội bộ", "Bảo trì phần mềm"]
  },
  {
    id: "toeic_18",
    word: "Comply",
    meaning: "Tuân thủ (quy định)",
    example: "All factories must comply with local environmental standards.",
    category: "TOEIC",
    difficulty: 2,
    distractors: ["Khiếu nại quy định", "Thay đổi luật lệ", "Phớt lờ cảnh báo"]
  },
  {
    id: "toeic_19",
    word: "Appraisal",
    meaning: "Sự đánh giá, thẩm định",
    example: "Annual performance appraisals take place every December.",
    category: "TOEIC",
    difficulty: 3,
    distractors: ["Lễ khai trương", "Đơn từ chức", "Bản vẽ kỹ thuật"]
  },
  {
    id: "toeic_20",
    word: "Streamline",
    meaning: "Tinh gọn, tối ưu quy trình",
    example: "The new software helps streamline our order processing.",
    category: "TOEIC",
    difficulty: 3,
    distractors: ["Làm phức tạp thêm", "Ngừng cung cấp", "Mở rộng chi nhánh"]
  },
  {
    id: "toeic_21",
    word: "Subordinate",
    meaning: "Cấp dưới, nhân viên dưới quyền",
    example: "A good leader listens carefully to every subordinate.",
    category: "TOEIC",
    difficulty: 3,
    distractors: ["Đối tác chiến lược", "Khách hàng thân thiết", "Chủ tịch hội đồng"]
  },
  {
    id: "toeic_22",
    word: "Renovate",
    meaning: "Cải tạo, tân trang",
    example: "The hotel plans to renovate its lobby next spring.",
    category: "TOEIC",
    difficulty: 2,
    distractors: ["Đóng cửa vĩnh viễn", "Chuyển trụ sở", "Cho thuê mặt bằng"]
  },
  {
    id: "toeic_23",
    word: "Discrepancy",
    meaning: "Sự chênh lệch, sai khác",
    example: "Auditors noticed a discrepancy between the two ledgers.",
    category: "TOEIC",
    difficulty: 3,
    distractors: ["Sự đồng thuận cao", "Bản sao công chứng", "Lợi nhuận ròng"]
  },
  {
    id: "toeic_24",
    word: "Promptly",
    meaning: "Nhanh chóng, đúng giờ",
    example: "The keynote speech will begin promptly at 9:00 AM.",
    category: "TOEIC",
    difficulty: 1,
    distractors: ["Chậm trễ nhiều giờ", "Ngẫu nhiên không báo", "Hiếm khi xảy ra"]
  },
  {
    id: "toeic_25",
    word: "Subsidiary",
    meaning: "Công ty con",
    example: "Our European subsidiary opened a new office in Berlin.",
    category: "TOEIC",
    difficulty: 3,
    distractors: ["Đối thủ cạnh tranh", "Cơ quan thuế vụ", "Nhà cung cấp nhỏ"]
  },
  {
    id: "toeic_26",
    word: "Consensus",
    meaning: "Sự đồng thuận, nhất trí",
    example: "After hours of debate, the board reached a consensus.",
    category: "TOEIC",
    difficulty: 2,
    distractors: ["Mâu thuẫn nội bộ", "Bỏ phiếu trắng", "Tạm hoãn cuộc họp"]
  },
  {
    id: "toeic_27",
    word: "Recruit",
    meaning: "Tuyển dụng nhân sự",
    example: "We aim to recruit ten software engineers this quarter.",
    category: "TOEIC",
    difficulty: 1,
    distractors: ["Sa thải nhân viên", "Đào tạo lại nghề", "Điều chuyển công tác"]
  },
  {
    id: "toeic_28",
    word: "Feasible",
    meaning: "Khả thi, có thể thực hiện",
    example: "The engineers confirmed that the proposed design is feasible.",
    category: "TOEIC",
    difficulty: 2,
    distractors: ["Bất khả thi", "Quá tốn kém", "Chưa được kiểm chứng"]
  },
  {
    id: "toeic_29",
    word: "Consolidate",
    meaning: "Hợp nhất, củng cố",
    example: "The firm will consolidate three regional warehouses into one.",
    category: "TOEIC",
    difficulty: 3,
    distractors: ["Tách nhỏ bộ phận", "Thanh lý tài sản", "Giải thể doanh nghiệp"]
  },
  {
    id: "toeic_30",
    word: "Lucrative",
    meaning: "Sinh lời cao, béo bở",
    example: "Renewable energy has become a highly lucrative market.",
    category: "TOEIC",
    difficulty: 3,
    distractors: ["Thua lỗ kéo dài", "Rủi ro pháp lý", "Ít người quan tâm"]
  },

  // ================= IELTS (30) =================
  {
    id: "ielts_01",
    word: "Mitigate",
    meaning: "Giảm nhẹ, làm dịu bớt",
    example: "Planting urban trees helps mitigate the heat island effect.",
    category: "IELTS",
    difficulty: 2,
    distractors: ["Làm trầm trọng thêm", "Phớt lờ hoàn toàn", "Thống kê dữ liệu"]
  },
  {
    id: "ielts_02",
    word: "Ubiquitous",
    meaning: "Có mặt ở khắp mọi nơi",
    example: "Smartphones have become ubiquitous in modern classrooms.",
    category: "IELTS",
    difficulty: 3,
    distractors: ["Cực kỳ quý hiếm", "Lỗi thời lạc hậu", "Chỉ có ở vùng núi"]
  },
  {
    id: "ielts_03",
    word: "Sustainable",
    meaning: "Bền vững, thân thiện lâu dài",
    example: "Cities must invest in sustainable public transportation.",
    category: "IELTS",
    difficulty: 1,
    distractors: ["Tạm thời ngắn hạn", "Gây ô nhiễm nặng", "Tốn nhiều nhiên liệu"]
  },
  {
    id: "ielts_04",
    word: "Exacerbate",
    meaning: "Làm trầm trọng thêm",
    example: "Traffic congestion can exacerbate air pollution in megacities.",
    category: "IELTS",
    difficulty: 3,
    distractors: ["Giải quyết triệt để", "Giữ nguyên hiện trạng", "Ngăn chặn kịp thời"]
  },
  {
    id: "ielts_05",
    word: "Resilient",
    meaning: "Kiên cường, phục hồi nhanh",
    example: "Coastal ecosystems must be resilient to extreme weather.",
    category: "IELTS",
    difficulty: 2,
    distractors: ["Mong manh dễ vỡ", "Chậm thích nghi", "Phụ thuộc hoàn toàn"]
  },
  {
    id: "ielts_06",
    word: "Phenomenon",
    meaning: "Hiện tượng (tự nhiên/xã hội)",
    example: "Remote work is no longer a temporary phenomenon.",
    category: "IELTS",
    difficulty: 1,
    distractors: ["Giả thuyết sai lầm", "Quy định hành chính", "Kỹ năng cá nhân"]
  },
  {
    id: "ielts_07",
    word: "Unprecedented",
    meaning: "Chưa từng có tiền lệ",
    example: "Artificial intelligence is evolving at an unprecedented pace.",
    category: "IELTS",
    difficulty: 2,
    distractors: ["Xảy ra thường xuyên", "Dễ dàng dự đoán", "Lặp lại theo chu kỳ"]
  },
  {
    id: "ielts_08",
    word: "Deteriorate",
    meaning: "Xuống cấp, trở nên tệ hơn",
    example: "Without maintenance, historic buildings rapidly deteriorate.",
    category: "IELTS",
    difficulty: 2,
    distractors: ["Cải thiện rõ rệt", "Phát triển vượt bậc", "Được bảo tồn tốt"]
  },
  {
    id: "ielts_09",
    word: "Profound",
    meaning: "Sâu sắc, to lớn",
    example: "Early education has a profound impact on cognitive growth.",
    category: "IELTS",
    difficulty: 2,
    distractors: ["Hời hợt nông cạn", "Không đáng kể", "Gây tranh cãi nhẹ"]
  },
  {
    id: "ielts_10",
    word: "Alleviate",
    meaning: "Làm giảm bớt (đau khổ/nghèo đói)",
    example: "Microfinance programs aim to alleviate rural poverty.",
    category: "IELTS",
    difficulty: 2,
    distractors: ["Gia tăng áp lực", "Tạo thêm rào cản", "Phân tích nguyên nhân"]
  },
  {
    id: "ielts_11",
    word: "Coherent",
    meaning: "Mạch lạc, chặt chẽ",
    example: "An academic essay requires a clear and coherent structure.",
    category: "IELTS",
    difficulty: 2,
    distractors: ["Rời rạc khó hiểu", "Dài dòng lan man", "Thiếu dẫn chứng"]
  },
  {
    id: "ielts_12",
    word: "Detrimental",
    meaning: "Có hại, bất lợi",
    example: "Excessive screen time is detrimental to sleep quality.",
    category: "IELTS",
    difficulty: 2,
    distractors: ["Mang lại lợi ích", "Trung lập vô hại", "Cần thiết mỗi ngày"]
  },
  {
    id: "ielts_13",
    word: "Empirical",
    meaning: "Dựa trên thực nghiệm, quan sát",
    example: "Their conclusion is supported by strong empirical evidence.",
    category: "IELTS",
    difficulty: 3,
    distractors: ["Hoàn toàn tưởng tượng", "Dựa trên tin đồn", "Không thể kiểm chứng"]
  },
  {
    id: "ielts_14",
    word: "Fostering",
    meaning: "Nuôi dưỡng, thúc đẩy",
    example: "Universities play a vital role in fostering innovation.",
    category: "IELTS",
    difficulty: 2,
    distractors: ["Kìm hãm phát triển", "Cấm đoán nghiêm ngặt", "Sao chép máy móc"]
  },
  {
    id: "ielts_15",
    word: "Inevitable",
    meaning: "Không thể tránh khỏi, tất yếu",
    example: "Technological disruption seems inevitable in most industries.",
    category: "IELTS",
    difficulty: 1,
    distractors: ["Có thể dễ tránh", "Không bao giờ xảy ra", "Phụ thuộc may rủi"]
  },
  {
    id: "ielts_16",
    word: "Paradigm",
    meaning: "Mô hình chuẩn, hệ tư tưởng",
    example: "Cloud computing created a new paradigm in software design.",
    category: "IELTS",
    difficulty: 3,
    distractors: ["Lỗi kỹ thuật nhỏ", "Biểu đồ thống kê", "Tài liệu tham khảo"]
  },
  {
    id: "ielts_17",
    word: "Scarcity",
    meaning: "Sự khan hiếm, thiếu hụt",
    example: "Water scarcity threatens agriculture in arid regions.",
    category: "IELTS",
    difficulty: 2,
    distractors: ["Sự dư thừa dồi dào", "Chất lượng hoàn hảo", "Phân bố đồng đều"]
  },
  {
    id: "ielts_18",
    word: "Catalyst",
    meaning: "Chất xúc tác, động lực thúc đẩy",
    example: "The scholarship acted as a catalyst for her research career.",
    category: "IELTS",
    difficulty: 3,
    distractors: ["Vật cản lớn nhất", "Kết quả cuối cùng", "Nguyên nhân thất bại"]
  },
  {
    id: "ielts_19",
    word: "Ambiguous",
    meaning: "Mơ hồ, đa nghĩa",
    example: "The survey question was too ambiguous to yield clear data.",
    category: "IELTS",
    difficulty: 2,
    distractors: ["Rõ ràng minh bạch", "Chính xác tuyệt đối", "Ngắn gọn súc tích"]
  },
  {
    id: "ielts_20",
    word: "Fluctuate",
    meaning: "Dao động, lên xuống thất thường",
    example: "Global oil prices tend to fluctuate during geopolitical crises.",
    category: "IELTS",
    difficulty: 2,
    distractors: ["Giữ ổn định mãi", "Tăng đều từng năm", "Ngừng hoạt động"]
  },
  {
    id: "ielts_21",
    word: "Indigenous",
    meaning: "Bản địa, gốc địa phương",
    example: "Preserving indigenous languages protects cultural heritage.",
    category: "IELTS",
    difficulty: 2,
    distractors: ["Nhập khẩu từ xa", "Nhân tạo tổng hợp", "Phổ biến toàn cầu"]
  },
  {
    id: "ielts_22",
    word: "Plausible",
    meaning: "Hợp lý, có vẻ đáng tin",
    example: "She offered a plausible explanation for the sudden decline.",
    category: "IELTS",
    difficulty: 3,
    distractors: ["Vô lý phi thực tế", "Chắc chắn sai lầm", "Khó diễn đạt"]
  },
  {
    id: "ielts_23",
    word: "Pragmatic",
    meaning: "Thực tế, thực dụng",
    example: "Policymakers adopted a pragmatic approach to urban housing.",
    category: "IELTS",
    difficulty: 3,
    distractors: ["Lý thuyết suông", "Cảm tính bốc đồng", "Bảo thủ cố chấp"]
  },
  {
    id: "ielts_24",
    word: "Stagnant",
    meaning: "Trì trệ, không phát triển",
    example: "Wages remained stagnant despite rising living costs.",
    category: "IELTS",
    difficulty: 3,
    distractors: ["Tăng trưởng bùng nổ", "Thay đổi linh hoạt", "Hồi phục mạnh mẽ"]
  },
  {
    id: "ielts_25",
    word: "Vulnerable",
    meaning: "Dễ bị tổn thương",
    example: "Elderly residents are especially vulnerable to heatwaves.",
    category: "IELTS",
    difficulty: 1,
    distractors: ["Miễn nhiễm hoàn toàn", "Mạnh mẽ vượt trội", "An toàn tuyệt đối"]
  },
  {
    id: "ielts_26",
    word: "Advocate",
    meaning: "Ủng hộ, vận động cho",
    example: "Many educators advocate for smaller class sizes.",
    category: "IELTS",
    difficulty: 2,
    distractors: ["Phản đối kịch liệt", "Trì hoãn xem xét", "Đứng ngoài quan sát"]
  },
  {
    id: "ielts_27",
    word: "Correlate",
    meaning: "Có mối tương quan",
    example: "Regular reading strongly correlates with vocabulary growth.",
    category: "IELTS",
    difficulty: 2,
    distractors: ["Trái ngược hoàn toàn", "Không có liên hệ", "Thay thế lẫn nhau"]
  },
  {
    id: "ielts_28",
    word: "Ephemeral",
    meaning: "Phù du, ngắn ngủi",
    example: "Viral social media trends are often ephemeral.",
    category: "IELTS",
    difficulty: 3,
    distractors: ["Trường tồn vĩnh cửu", "Gây ảnh hưởng sâu", "Được lưu truyền lâu"]
  },
  {
    id: "ielts_29",
    word: "Lucid",
    meaning: "Minh bạch, sáng sủa dễ hiểu",
    example: "The professor gave a lucid lecture on quantum mechanics.",
    category: "IELTS",
    difficulty: 3,
    distractors: ["Tối nghĩa khó hiểu", "Buồn ngủ nhàm chán", "Thiếu căn cứ"]
  },
  {
    id: "ielts_30",
    word: "Quintessential",
    meaning: "Điển hình nhất, tinh túy nhất",
    example: "The library is the quintessential symbol of Lexis Academy.",
    category: "IELTS",
    difficulty: 3,
    distractors: ["Khác biệt kỳ lạ", "Không quan trọng", "Mới xuất hiện gần đây"]
  },

  // ================= IDIOMS (30) =================
  {
    id: "idiom_01",
    word: "Break the ice",
    meaning: "Phá vỡ sự ngại ngùng ban đầu",
    example: "A fun quiz helped break the ice among new students.",
    category: "Idioms",
    difficulty: 1,
    distractors: ["Làm hỏng kế hoạch", "Tranh cãi nảy lửa", "Bỏ cuộc giữa chừng"]
  },
  {
    id: "idiom_02",
    word: "Piece of cake",
    meaning: "Dễ như ăn bánh",
    example: "After practicing daily, the listening test was a piece of cake.",
    category: "Idioms",
    difficulty: 1,
    distractors: ["Cực kỳ khó khăn", "Tốn rất nhiều tiền", "Gây mất tập trung"]
  },
  {
    id: "idiom_03",
    word: "Once in a blue moon",
    meaning: "Rất hiếm khi xảy ra",
    example: "We only see snow in this valley once in a blue moon.",
    category: "Idioms",
    difficulty: 1,
    distractors: ["Xảy ra mỗi ngày", "Vào đúng nửa đêm", "Theo đúng kế hoạch"]
  },
  {
    id: "idiom_04",
    word: "Hit the books",
    meaning: "Bắt đầu học tập chăm chỉ",
    example: "Finals start next week, so it is time to hit the books.",
    category: "Idioms",
    difficulty: 1,
    distractors: ["Đóng sách nghỉ ngơi", "Đánh rơi sách vở", "Mua thêm sách mới"]
  },
  {
    id: "idiom_05",
    word: "Under the weather",
    meaning: "Cảm thấy không khỏe, hơi mệt",
    example: "Liam stayed home because he was feeling under the weather.",
    category: "Idioms",
    difficulty: 1,
    distractors: ["Tràn đầy năng lượng", "Đi du lịch xa", "Gặp cơn mưa lớn"]
  },
  {
    id: "idiom_06",
    word: "Bite the bullet",
    meaning: "Cắn răng chịu đựng để làm việc khó",
    example: "I decided to bite the bullet and speak in front of the hall.",
    category: "Idioms",
    difficulty: 2,
    distractors: ["Trốn tránh trách nhiệm", "Nổi giận vô cớ", "Ăn mừng chiến thắng"]
  },
  {
    id: "idiom_07",
    word: "Burn the midnight oil",
    meaning: "Thức khuya học tập hoặc làm việc",
    example: "Scholars often burn the midnight oil before big exams.",
    category: "Idioms",
    difficulty: 2,
    distractors: ["Đi ngủ thật sớm", "Lãng phí tiền bạc", "Tắt đèn tiết kiệm"]
  },
  {
    id: "idiom_08",
    word: "Cost an arm and a leg",
    meaning: "Đắt cắt cổ, cực kỳ tốn kém",
    example: "Rare enchanted manuscripts can cost an arm and a leg.",
    category: "Idioms",
    difficulty: 1,
    distractors: ["Miễn phí hoàn toàn", "Rất rẻ và bền", "Dễ dàng tìm thấy"]
  },
  {
    id: "idiom_09",
    word: "Spill the beans",
    meaning: "Vô tình tiết lộ bí mật",
    example: "Don't spill the beans about the surprise welcome party!",
    category: "Idioms",
    difficulty: 1,
    distractors: ["Giữ kín bí mật", "Làm đổ đồ ăn", "Từ chối trả lời"]
  },
  {
    id: "idiom_10",
    word: "On the same page",
    meaning: "Cùng quan điểm, hiểu thống nhất",
    example: "Let's meet briefly to make sure everyone is on the same page.",
    category: "Idioms",
    difficulty: 1,
    distractors: ["Đọc cùng một cuốn sách", "Bất đồng sâu sắc", "Làm việc riêng lẻ"]
  },
  {
    id: "idiom_11",
    word: "Cut corners",
    meaning: "Làm ẩu, đốt cháy giai đoạn",
    example: "Never cut corners when translating legal documents.",
    category: "Idioms",
    difficulty: 2,
    distractors: ["Làm việc cực kỳ tỉ mỉ", "Đi đường vòng dài hơn", "Tăng gấp đôi ngân sách"]
  },
  {
    id: "idiom_12",
    word: "Back to square one",
    meaning: "Quay lại vạch xuất phát",
    example: "The experiment failed, putting us back to square one.",
    category: "Idioms",
    difficulty: 2,
    distractors: ["Hoàn thành xuất sắc", "Tiến thêm một bước", "Đổi sang dự án khác"]
  },
  {
    id: "idiom_13",
    word: "Blessing in disguise",
    meaning: "Trong cái rủi có cái may",
    example: "Missing that train was a blessing in disguise—I met my mentor.",
    category: "Idioms",
    difficulty: 2,
    distractors: ["Tai họa liên tiếp", "Lời hứa giả dối", "Bí mật bị che giấu"]
  },
  {
    id: "idiom_14",
    word: "Call it a day",
    meaning: "Dừng làm việc hôm nay, nghỉ thôi",
    example: "We've mastered twenty words; let's call it a day.",
    category: "Idioms",
    difficulty: 1,
    distractors: ["Làm xuyên đêm", "Bắt đầu ca mới", "Đặt tên cho ngày lễ"]
  },
  {
    id: "idiom_15",
    word: "Get out of hand",
    meaning: "Vượt ngoài tầm kiểm soát",
    example: "Without rules, the debate quickly got out of hand.",
    category: "Idioms",
    difficulty: 2,
    distractors: ["Diễn ra êm đẹp", "Dễ dàng xử lý", "Kết thúc quá sớm"]
  },
  {
    id: "idiom_16",
    word: "Go the extra mile",
    meaning: "Nỗ lực vượt trên mong đợi",
    example: "She always goes the extra mile to help younger students.",
    category: "Idioms",
    difficulty: 2,
    distractors: ["Chỉ làm cho xong", "Bỏ lỡ cơ hội", "Đi lạc đường xa"]
  },
  {
    id: "idiom_17",
    word: "In hot water",
    meaning: "Gặp rắc rối lớn",
    example: "He got in hot water for losing the ancient rune scroll.",
    category: "Idioms",
    difficulty: 2,
    distractors: ["Đang thư giãn thoải mái", "Nhận được phần thưởng", "Gặp thời tiết nóng"]
  },
  {
    id: "idiom_18",
    word: "Miss the boat",
    meaning: "Bỏ lỡ cơ hội tốt",
    example: "Apply early so you don't miss the boat on the scholarship.",
    category: "Idioms",
    difficulty: 2,
    distractors: ["Đến sớm hơn dự kiến", "Chủ động nắm bắt", "Đi du lịch bằng tàu"]
  },
  {
    id: "idiom_19",
    word: "Pull someone's leg",
    meaning: "Trêu chọc, nói đùa ai đó",
    example: "Relax, I was only pulling your leg about the pop quiz!",
    category: "Idioms",
    difficulty: 2,
    distractors: ["Giúp đỡ tận tình", "Cảnh báo nghiêm túc", "Đổ lỗi cho người khác"]
  },
  {
    id: "idiom_20",
    word: "See eye to eye",
    meaning: "Đồng tình, nhất trí với nhau",
    example: "The two professors finally saw eye to eye on the curriculum.",
    category: "Idioms",
    difficulty: 2,
    distractors: ["Tránh mặt nhau", "Tranh luận gay gắt", "Nhìn chằm chằm"]
  },
  {
    id: "idiom_21",
    word: "The ball is in your court",
    meaning: "Quyền quyết định thuộc về bạn",
    example: "I've sent our offer; now the ball is in your court.",
    category: "Idioms",
    difficulty: 2,
    distractors: ["Bạn đã thua cuộc", "Trò chơi đã kết thúc", "Cần chờ người khác"]
  },
  {
    id: "idiom_22",
    word: "Throw in the towel",
    meaning: "Đầu hàng, bỏ cuộc",
    example: "Even after tough errors, never throw in the towel.",
    category: "Idioms",
    difficulty: 2,
    distractors: ["Bắt đầu lại mạnh mẽ", "Ăn mừng chiến thắng", "Dọn dẹp phòng ốc"]
  },
  {
    id: "idiom_23",
    word: "Up in the air",
    meaning: "Chưa chắc chắn, còn bỏ ngỏ",
    example: "Our field trip date is still up in the air due to rain.",
    category: "Idioms",
    difficulty: 2,
    distractors: ["Đã chốt chắc chắn", "Bị hủy bỏ ngay lập tức", "Đang bay trên trời"]
  },
  {
    id: "idiom_24",
    word: "A dime a dozen",
    meaning: "Rất phổ biến, nhan nhản khắp nơi",
    example: "Basic study tips are a dime a dozen online.",
    category: "Idioms",
    difficulty: 3,
    distractors: ["Vô cùng quý hiếm", "Đắt đỏ khó mua", "Độc nhất vô nhị"]
  },
  {
    id: "idiom_25",
    word: "Barking up the wrong tree",
    meaning: "Tìm sai hướng, hiểu nhầm nguyên nhân",
    example: "If you blame grammar alone, you're barking up the wrong tree.",
    category: "Idioms",
    difficulty: 3,
    distractors: ["Đi đúng hướng nhất", "Khen ngợi đúng người", "Trồng cây trong rừng"]
  },
  {
    id: "idiom_26",
    word: "Beat around the bush",
    meaning: "Nói vòng vo, không đi vào trọng tâm",
    example: "Please don't beat around the bush—tell us the results.",
    category: "Idioms",
    difficulty: 2,
    distractors: ["Nói thẳng vào vấn đề", "Giữ im lặng hoàn toàn", "Thảo luận sôi nổi"]
  },
  {
    id: "idiom_27",
    word: "Read between the lines",
    meaning: "Hiểu ẩn ý đằng sau câu chữ",
    example: "Reading between the lines, she was asking for extra time.",
    category: "Idioms",
    difficulty: 2,
    distractors: ["Đọc lướt thật nhanh", "Ghi chép từng chữ", "Bỏ qua đoạn giữa"]
  },
  {
    id: "idiom_28",
    word: "Silver lining",
    meaning: "Tia hy vọng trong tình huống xấu",
    example: "Every setback in learning carries a silver lining.",
    category: "Idioms",
    difficulty: 2,
    distractors: ["Ánh sáng chói lòa", "Kết thúc bi thảm", "Phần thưởng bằng bạc"]
  },
  {
    id: "idiom_29",
    word: "Take it with a grain of salt",
    meaning: "Nghe nhưng giữ thái độ hoài nghi",
    example: "Take unverified rumors with a grain of salt.",
    category: "Idioms",
    difficulty: 3,
    distractors: ["Tin tưởng tuyệt đối", "Ghi nhớ suốt đời", "Phản bác ngay lập tức"]
  },
  {
    id: "idiom_30",
    word: "Hit the nail on the head",
    meaning: "Nói trúng phóc, chính xác tuyệt đối",
    example: "Your analysis of the idiom hit the nail on the head!",
    category: "Idioms",
    difficulty: 2,
    distractors: ["Đoán sai hoàn toàn", "Gây thương tích nhẹ", "Bỏ sót chi tiết chính"]
  }
];

/**
 * Secret vocabulary words unlocked specifically by opening the 3 Hidden Chests.
 */
export const SECRET_CHEST_WORDS = {
  chest_north_grove: "ielts_30", // Quintessential
  chest_east_lantern: "idiom_28", // Silver lining
  chest_south_forge: "toeic_30"   // Lucrative
};

export function getVocabById(id) {
  return VOCAB_BANK.find((v) => v.id === id) || null;
}

export function pickVocabSet(goal = "ALL", count = 3) {
  const pool = goal === "ALL"
    ? [...VOCAB_BANK]
    : VOCAB_BANK.filter((v) => v.category === goal || v.category === "Idioms");
  const easyFirst = pool.filter((v) => v.difficulty <= 2);
  const src = easyFirst.length >= count ? easyFirst : pool;
  const shuffled = [...src].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}
