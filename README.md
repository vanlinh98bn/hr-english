# HR English

Web app tự học tiếng Anh chuyên ngành Hành chính – Nhân sự và luyện phỏng vấn (cho người Việt, trình độ sơ – trung cấp).

- **Lộ trình 12 tuần, 26 bài**: nền tảng → nghiệp vụ HR (tuyển dụng, C&B, BHXH, thuế TNCN, hợp đồng, quan hệ lao động, hành chính, báo cáo) → phỏng vấn.
- Mỗi bài: từ vựng có phát âm, mẫu câu luyện nói (máy nhận giọng và tô màu từ đúng/sai), hội thoại thực tế, lưu ý, bài viết có bài mẫu, bài tập tự sinh.
- **Giao tiếp hằng ngày và họp hành (10 bài C1–C10)**: chào hỏi, điện thoại, nhờ việc, hỏi lại khi không hiểu, xin lỗi và báo tin xấu, báo cáo trong họp, nêu ý kiến, họp online, chủ trì họp và biên bản, làm việc với sếp nước ngoài.
- **Email theo tình huống (30 tình huống E1–E30)**: tuyển dụng, lương – phúc lợi – BHXH – thuế, hành chính – nội bộ. Đọc email đến (nghe được, có bản dịch) → câu hỏi đọc hiểu → cụm từ hay dùng → tự viết trả lời, máy kiểm tra đủ ý chính → so với thư mẫu.
- **Đọc văn bản HR (12 bài D1–D12)**: nội quy, hợp đồng lao động, phiếu lương, chính sách nghỉ phép, thư mời làm việc, mô tả công việc, thông báo Tết, quy trình kỷ luật, chính sách tăng ca, quy tắc ứng xử, báo cáo nhân sự tháng, an toàn PCCC. Từ khóa → đọc (nghe từng đoạn, bấm Dịch) → 5 câu hỏi đọc hiểu.
- **Nghe chép chính tả**: 10 câu mỗi lượt, 3 mức độ dài, lấy từ mẫu câu các bài đã học; so từng từ, lưu câu sai để ôn.
- **Thẻ từ** lặp lại ngắt quãng (1, 3, 7, 14, 30, 60 ngày).
- **Phỏng vấn**: 60 câu hỏi có câu trả lời mẫu, trả lời bằng giọng nói, chấm theo ý chính, ghi âm nghe lại; phỏng vấn thử 9 câu.
- **Mẫu văn bản**: 12 mẫu email/thư HR, điền ô là có bản tiếng Anh hoàn chỉnh.
- Đồng bộ tiến độ giữa máy tính và điện thoại bằng mã đồng bộ (Netlify Functions + Blobs).

Chạy thử trên máy: `npx netlify dev` (có đồng bộ) hoặc mở bằng bất kỳ máy chủ tĩnh nào (`npx serve .`).
Nhận dạng giọng nói chạy trên Chrome/Edge (máy tính, Android) và Safari (iPhone), cần https hoặc localhost.

Nội dung bài: `js/du-lieu/`. Mã: `js/app.js`, đồng bộ: `js/dong-bo.js`, `netlify/functions/dong-bo.mjs`.
