// GIAI ĐOẠN 2 (tuần 4–8): TIẾNG ANH THEO TỪNG MẢNG NGHIỆP VỤ HR. Cấu trúc bài: xem bai-giai-doan-1.js.
window.BAI = window.BAI || [];
BAI.push(
{
  id: "b07", giaiDoan: 2, tuan: 4,
  ten: "Recruitment 1: hiring requests and job descriptions",
  tenVi: "Tuyển dụng 1: nhu cầu tuyển và bản mô tả công việc (JD)",
  mucTieu: "Trao đổi nhu cầu tuyển với trưởng bộ phận và viết JD đơn giản.",
  tu: [
    ["hiring request / manpower request", "phiếu đề nghị tuyển dụng", "Please fill in the manpower request form."],
    ["vacancy / opening", "vị trí đang tuyển", "We have three vacancies in the warehouse."],
    ["job description (JD)", "bản mô tả công việc", "Could you check the JD before I post it?"],
    ["requirements", "yêu cầu", "Requirements: high school diploma, able to work shifts."],
    ["responsibilities", "trách nhiệm, nhiệm vụ", "The main responsibilities are packing and checking goods."],
    ["qualifications", "trình độ, bằng cấp", "Qualifications: Bachelor's degree in HR or a related field."],
    ["full-time / part-time", "toàn thời gian / bán thời gian", "This is a full-time position."],
    ["shift work", "làm theo ca", "The job requires shift work, including nights."],
    ["start date", "ngày bắt đầu làm", "What is the expected start date?"],
    ["budget", "ngân sách", "What is the salary budget for this position?"],
    ["replacement", "tuyển thay thế", "Is this a new position or a replacement?"],
    ["approve / approval", "phê duyệt", "The request needs the General Director's approval."]
  ],
  cau: [
    ["Is this a new position or a [replacement]?", "Đây là vị trí mới hay tuyển thay thế?"],
    ["How many people do you [need], and when?", "Anh cần bao nhiêu người và khi nào?"],
    ["What is the salary [range] for this position?", "Khoảng lương cho vị trí này là bao nhiêu?"],
    ["Please [fill] in the manpower request form and get approval.", "Vui lòng điền phiếu đề nghị tuyển dụng và xin phê duyệt."],
    ["I'll draft the JD and send it to you for [review].", "Tôi sẽ soạn JD và gửi anh xem lại."],
    ["The [deadline] to fill this position is June 30.", "Hạn tuyển đủ vị trí này là 30/6."]
  ],
  hoiThoai: {
    boiCanh: "Quản lý kho người Hàn cần tuyển thêm người.",
    loi: [
      ["Mr. Lee", "Linh, I need more people in the warehouse.", "Linh, tôi cần thêm người ở kho."],
      ["Linh", "Sure. How many people do you need, and for which positions?", "Vâng. Anh cần mấy người, vị trí nào?"],
      ["Mr. Lee", "Three warehouse staff and one forklift driver.", "Ba nhân viên kho và một lái xe nâng."],
      ["Linh", "Is this a new position or a replacement?", "Đây là vị trí mới hay thay người nghỉ?"],
      ["Mr. Lee", "Two are replacements. The others are new because orders are increasing.", "Hai người thay thế. Còn lại là mới vì đơn hàng đang tăng."],
      ["Linh", "I see. When do you need them to start?", "Tôi hiểu. Anh cần họ bắt đầu khi nào?"],
      ["Mr. Lee", "As soon as possible. Before June 15 if you can.", "Càng sớm càng tốt. Trước 15/6 nếu được."],
      ["Linh", "OK. Please fill in the manpower request form. After approval, I'll post the job ads the same day.", "Vâng. Anh điền phiếu đề nghị tuyển dụng. Được duyệt là tôi đăng tin ngay trong ngày."]
    ]
  },
  ghiChu: [
    "Hỏi đủ 5 câu khi nhận nhu cầu tuyển: bao nhiêu người, vị trí gì, mới hay thay thế, khi nào cần, lương bao nhiêu.",
    "JD tiếng Anh thường có 4 phần: Job Title – Responsibilities – Requirements – Benefits."
  ],
  viet: {
    de: "Viết phần Responsibilities (4 gạch đầu dòng) cho vị trí Warehouse Staff.",
    mau: "Responsibilities:\n- Receive, check and store goods.\n- Pick and pack orders accurately.\n- Keep the warehouse clean and safe.\n- Report damaged or missing goods to the supervisor."
  },
  mau: ["jd"]
},
{
  id: "b08", giaiDoan: 2, tuan: 4,
  ten: "Recruitment 2: sourcing and screening",
  tenVi: "Tuyển dụng 2: tìm nguồn và lọc hồ sơ",
  mucTieu: "Nói về kênh tuyển dụng, lọc CV, gọi điện hẹn phỏng vấn ứng viên.",
  tu: [
    ["source / sourcing", "tìm nguồn ứng viên", "We source workers from vocational schools."],
    ["channel", "kênh", "Facebook is our most effective recruitment channel."],
    ["job posting / job ad", "tin tuyển dụng", "I posted the job ad on TopCV and Facebook."],
    ["job fair", "ngày hội việc làm", "We joined a job fair in Bac Giang."],
    ["referral", "giới thiệu (nhân viên giới thiệu người quen)", "Employee referral gives us good candidates."],
    ["candidate / applicant", "ứng viên", "We received 120 applications this week."],
    ["shortlist", "danh sách rút gọn (ứng viên đạt vòng hồ sơ)", "I shortlisted 10 candidates for interviews."],
    ["screen / screening", "sàng lọc", "I screen CVs every morning."],
    ["phone screening", "phỏng vấn sơ bộ qua điện thoại", "The phone screening takes about 10 minutes."],
    ["meet the requirements", "đáp ứng yêu cầu", "Only 15 candidates meet the requirements."],
    ["schedule an interview", "sắp xếp lịch phỏng vấn", "Let's schedule an interview for Tuesday."],
    ["no-show", "(ứng viên) không đến", "Three candidates were no-shows yesterday."]
  ],
  cau: [
    ["Our most effective [channel] is Facebook groups.", "Kênh hiệu quả nhất của chúng tôi là các nhóm Facebook."],
    ["I [shortlisted] 10 candidates out of 80 CVs.", "Tôi chọn được 10 ứng viên từ 80 CV."],
    ["Are you still [interested] in this position?", "Bạn còn quan tâm đến vị trí này không?"],
    ["Are you [available] for an interview on Tuesday at 2 p.m.?", "Bạn có thể phỏng vấn lúc 2 giờ chiều thứ Ba không?"],
    ["To reduce [no-shows], I call candidates the day before.", "Để giảm ứng viên vắng mặt, tôi gọi nhắc trước một ngày."],
    ["Employee [referral] programs bring us loyal workers.", "Chương trình nhân viên giới thiệu mang lại công nhân gắn bó."]
  ],
  hoiThoai: {
    boiCanh: "Bạn gọi điện cho ứng viên để hẹn phỏng vấn (vị trí văn phòng, ứng viên nói tiếng Anh).",
    loi: [
      ["Linh", "Hello, this is Linh from the HR Department of ABC Company. Am I speaking with Ms. Hoa?", "Xin chào, tôi là Linh, phòng nhân sự công ty ABC. Có phải chị Hoa không ạ?"],
      ["Hoa", "Yes, speaking.", "Vâng, tôi đây."],
      ["Linh", "We received your application for the Purchasing Executive position. Do you have a few minutes to talk?", "Chúng tôi đã nhận hồ sơ vị trí nhân viên mua hàng của chị. Chị có vài phút không?"],
      ["Hoa", "Sure.", "Có ạ."],
      ["Linh", "Are you still interested in the position? And when could you start if you're selected?", "Chị còn quan tâm vị trí này không? Nếu đỗ thì khi nào chị bắt đầu được?"],
      ["Hoa", "Yes, I am. I can start in two weeks.", "Có. Tôi bắt đầu được sau hai tuần."],
      ["Linh", "Great. Are you available for an interview on Thursday at 9 a.m.?", "Tốt quá. Chị phỏng vấn lúc 9 giờ sáng thứ Năm được không?"],
      ["Hoa", "Yes, that works for me.", "Được ạ."],
      ["Linh", "Perfect. I'll send you an email with the address and details. See you on Thursday.", "Tốt. Tôi sẽ gửi email địa chỉ và chi tiết. Hẹn gặp chị thứ Năm."]
    ]
  },
  ghiChu: [
    "Kinh nghiệm tuyển lưu động, trường nghề, các tỉnh của bạn rất đáng kể. Tiếng Anh gọi là: mobile recruitment, vocational schools, provincial sourcing.",
    "Mọi lịch hẹn qua điện thoại nên gửi lại email xác nhận. Xem mẫu \"Mời phỏng vấn\" ở trang Mẫu văn bản."
  ],
  mau: ["moi-phong-van"]
},
{
  id: "b09", giaiDoan: 2, tuan: 5,
  ten: "Recruitment 3: interviewing candidates",
  tenVi: "Tuyển dụng 3: bạn là người phỏng vấn",
  mucTieu: "Mở đầu, đặt câu hỏi, kết thúc buổi phỏng vấn ứng viên bằng tiếng Anh.",
  tu: [
    ["interviewer / interviewee", "người phỏng vấn / người được phỏng vấn", "The interviewer asked about her experience."],
    ["walk me through", "kể lần lượt cho tôi nghe", "Can you walk me through your CV?"],
    ["strength / weakness", "điểm mạnh / điểm yếu", "What are your strengths?"],
    ["reason for leaving", "lý do nghỉ việc", "What was your reason for leaving your last job?"],
    ["expected salary", "mức lương mong muốn", "What is your expected salary?"],
    ["notice period", "thời gian báo trước khi nghỉ", "How long is your notice period?"],
    ["probation (period)", "thời gian thử việc", "The probation period is two months."],
    ["assess / assessment", "đánh giá", "We assess candidates on skills and attitude."],
    ["attitude", "thái độ", "Attitude is as important as skills."],
    ["fit", "phù hợp (với văn hóa, nhóm)", "She is a good fit for our team."],
    ["next round", "vòng tiếp theo", "You will move to the next round with the manager."],
    ["result", "kết quả", "We will inform you of the result within five days."]
  ],
  cau: [
    ["Thank you for [coming] today. Please have a seat.", "Cảm ơn bạn đã đến. Mời bạn ngồi."],
    ["Can you walk me [through] your CV?", "Bạn kể lần lượt về CV của mình nhé?"],
    ["Why are you [interested] in this job?", "Vì sao bạn quan tâm công việc này?"],
    ["How long is your notice [period]?", "Bạn cần báo trước công ty cũ bao lâu?"],
    ["Do you have any [questions] for us?", "Bạn có câu hỏi gì cho chúng tôi không?"],
    ["We will [inform] you of the result within five working days.", "Chúng tôi sẽ báo kết quả trong 5 ngày làm việc."]
  ],
  hoiThoai: {
    boiCanh: "Bạn phỏng vấn sơ bộ ứng viên Phiên dịch tiếng Hàn trước khi gửi lên quản lý.",
    loi: [
      ["Linh", "Good morning, and thank you for coming. Please have a seat.", "Chào buổi sáng, cảm ơn bạn đã đến. Mời ngồi."],
      ["Minh", "Thank you.", "Cảm ơn chị."],
      ["Linh", "This interview will take about 20 minutes. First, can you briefly introduce yourself?", "Buổi phỏng vấn khoảng 20 phút. Trước tiên, bạn giới thiệu ngắn về mình nhé?"],
      ["Minh", "My name is Minh. I have two years of experience as a Korean interpreter in an electronics factory.", "Tôi tên Minh, có 2 năm làm phiên dịch tiếng Hàn ở nhà máy điện tử."],
      ["Linh", "Why did you leave your last job?", "Vì sao bạn nghỉ công việc trước?"],
      ["Minh", "The project ended, and I want a long-term position.", "Dự án kết thúc và tôi muốn một vị trí lâu dài."],
      ["Linh", "I see. What is your expected salary, and when can you start?", "Tôi hiểu. Lương mong muốn và khi nào bạn bắt đầu được?"],
      ["Minh", "Around 15 million gross. I can start immediately.", "Khoảng 15 triệu gross. Tôi bắt đầu ngay được."],
      ["Linh", "Thank you. If you pass, you'll have a second interview with the Production Manager. We'll inform you within three working days.", "Cảm ơn bạn. Nếu đạt, bạn sẽ phỏng vấn vòng 2 với Trưởng phòng sản xuất. Chúng tôi báo trong 3 ngày làm việc."]
    ]
  },
  ghiChu: [
    "Cấu trúc buổi phỏng vấn: chào và giới thiệu thời lượng → ứng viên giới thiệu → câu hỏi kinh nghiệm → lương, ngày bắt đầu → ứng viên hỏi lại → nói bước tiếp theo.",
    "Học bài này cũng giúp bạn khi chính bạn đi phỏng vấn: bạn biết trước người ta sẽ hỏi gì."
  ]
},
{
  id: "b10", giaiDoan: 2, tuan: 5,
  ten: "Recruitment 4: job offers and rejections",
  tenVi: "Tuyển dụng 4: mời nhận việc và từ chối ứng viên",
  mucTieu: "Gọi điện và viết email mời nhận việc, thương lượng lương cơ bản, từ chối lịch sự.",
  tu: [
    ["job offer / offer letter", "lời mời / thư mời nhận việc", "We will send you the offer letter today."],
    ["accept / decline", "chấp nhận / từ chối", "She accepted the offer yesterday."],
    ["negotiate", "thương lượng", "He wants to negotiate the salary."],
    ["package", "gói đãi ngộ (lương + phúc lợi)", "The total package includes salary, bonus and insurance."],
    ["allowance", "phụ cấp", "There is a lunch allowance of 30,000 dong a day."],
    ["13th-month salary", "lương tháng 13", "All employees receive a 13th-month salary."],
    ["benefits", "phúc lợi", "Benefits include health check-ups and team building."],
    ["unfortunately", "rất tiếc", "Unfortunately, we have decided not to proceed with your application."],
    ["proceed with", "tiếp tục với", "We have decided to proceed with other candidates."],
    ["keep on file", "lưu hồ sơ", "We will keep your CV on file for future openings."],
    ["counteroffer", "đề nghị ngược lại (giữ chân / mặc cả)", "His current company made a counteroffer."],
    ["sign / signature", "ký / chữ ký", "Please sign and return the offer letter by Friday."]
  ],
  cau: [
    ["I'm happy to [offer] you the position of Sales Executive.", "Tôi vui mừng mời bạn nhận vị trí nhân viên kinh doanh."],
    ["The total [package] includes salary, allowances and a 13th-month salary.", "Gói đãi ngộ gồm lương, phụ cấp và lương tháng 13."],
    ["Please [confirm] your acceptance by Friday.", "Vui lòng xác nhận đồng ý trước thứ Sáu."],
    ["[Unfortunately], we have decided to proceed with other candidates.", "Rất tiếc, chúng tôi đã quyết định chọn ứng viên khác."],
    ["We will keep your CV on [file] for future openings.", "Chúng tôi sẽ lưu CV của bạn cho các vị trí sau."],
    ["The salary is [fixed] for this level, but we can review it after probation.", "Lương cố định cho cấp này nhưng có thể xem lại sau thử việc."]
  ],
  hoiThoai: {
    boiCanh: "Bạn gọi báo tin trúng tuyển, ứng viên muốn thương lượng lương.",
    loi: [
      ["Linh", "Hi Hoa, this is Linh from ABC. I have good news. We'd like to offer you the Purchasing Executive position.", "Chào Hoa, Linh bên ABC đây. Tin vui: chúng tôi mời chị nhận vị trí nhân viên mua hàng."],
      ["Hoa", "Oh, thank you! What's the salary?", "Ồ, cảm ơn! Lương thế nào ạ?"],
      ["Linh", "The gross salary is 13 million a month, plus a lunch allowance and a 13th-month salary.", "Lương gộp 13 triệu/tháng, cộng phụ cấp ăn trưa và lương tháng 13."],
      ["Hoa", "I was hoping for 14 million. Is that possible?", "Tôi mong 14 triệu. Có được không ạ?"],
      ["Linh", "I understand. The budget for this level is fixed, but we can review your salary after probation based on your performance.", "Tôi hiểu. Ngân sách cấp này cố định, nhưng sẽ xem lại lương sau thử việc theo hiệu quả."],
      ["Hoa", "OK, that sounds fair. I accept.", "Vâng, vậy hợp lý. Tôi đồng ý."],
      ["Linh", "Great! I'll email you the offer letter today. Please sign and send it back by Friday.", "Tuyệt! Hôm nay tôi gửi thư mời qua email. Chị ký và gửi lại trước thứ Sáu nhé."]
    ]
  },
  ghiChu: [
    "Từ chối ứng viên luôn bắt đầu bằng lời cảm ơn, rồi \"Unfortunately...\", và kết bằng lời chúc. Không cần giải thích chi tiết lý do.",
    "Gross là trước thuế và bảo hiểm, net là thực nhận. Luôn nói rõ gross hay net khi báo lương."
  ],
  mau: ["offer-letter", "tu-choi"]
},
{
  id: "b11", giaiDoan: 2, tuan: 5,
  ten: "Onboarding and orientation",
  tenVi: "Tiếp nhận và đào tạo hội nhập nhân viên mới",
  mucTieu: "Hướng dẫn nhân viên mới ngày đầu, giải thích nội quy và giấy tờ cần nộp.",
  tu: [
    ["onboarding", "quy trình tiếp nhận nhân viên mới", "Our onboarding process takes one week."],
    ["orientation / induction", "buổi hội nhập", "The orientation starts at 8 a.m. on Monday."],
    ["company rules / code of conduct", "nội quy / bộ quy tắc ứng xử", "Please read the company rules carefully."],
    ["employee handbook", "sổ tay nhân viên", "You can find the leave policy in the employee handbook."],
    ["required documents", "giấy tờ cần nộp", "Please submit your required documents in the first week."],
    ["ID card / citizen ID", "căn cước công dân", "Bring a copy of your citizen ID."],
    ["health certificate", "giấy khám sức khỏe", "A health certificate is required for all new hires."],
    ["employee ID badge", "thẻ nhân viên", "Wear your employee ID badge at all times."],
    ["fingerprint registration", "đăng ký vân tay", "Fingerprint registration is at the security gate."],
    ["uniform", "đồng phục", "You will receive two uniforms."],
    ["buddy / mentor", "người kèm cặp", "Your buddy will help you in the first month."],
    ["hand over", "bàn giao", "After orientation, I'll hand you over to your department."]
  ],
  cau: [
    ["Welcome to the company! Today is your [orientation] day.", "Chào mừng đến công ty! Hôm nay là ngày hội nhập."],
    ["Please [submit] your documents within the first week.", "Vui lòng nộp giấy tờ trong tuần đầu."],
    ["You must wear your ID [badge] at all times.", "Bạn phải đeo thẻ nhân viên mọi lúc."],
    ["Working hours are from 8 a.m. to 5 p.m., with a one-hour lunch [break].", "Giờ làm 8h–17h, nghỉ trưa 1 tiếng."],
    ["Your [buddy] will help you in your first month.", "Người kèm cặp sẽ giúp bạn tháng đầu."],
    ["After this session, I'll hand you [over] to your manager.", "Sau buổi này tôi sẽ bàn giao bạn cho quản lý."]
  ],
  hoiThoai: {
    boiCanh: "Buổi hội nhập cho một kỹ sư mới (có quản lý người Nhật ngồi cùng).",
    loi: [
      ["Linh", "Good morning, everyone. Welcome to ABC Vietnam. I'm Linh from HR.", "Chào mọi người. Chào mừng đến ABC Việt Nam. Tôi là Linh, phòng nhân sự."],
      ["Linh", "This morning, I'll explain the company rules, working hours and benefits. Then you'll get your badge and uniform.", "Sáng nay tôi giải thích nội quy, giờ làm, phúc lợi. Sau đó các bạn nhận thẻ và đồng phục."],
      ["Tuan", "What documents do I need to submit?", "Em cần nộp giấy tờ gì ạ?"],
      ["Linh", "Your citizen ID, degree certificates, health certificate and your bank account number.", "CCCD, bằng cấp, giấy khám sức khỏe và số tài khoản ngân hàng."],
      ["Tuan", "When is payday?", "Ngày nào trả lương ạ?"],
      ["Linh", "Salary is paid on the 10th of every month by bank transfer.", "Lương trả ngày 10 hằng tháng qua chuyển khoản."],
      ["Ms. Tanaka", "Linh, please remind them about safety shoes in the factory.", "Linh, nhắc họ về giày bảo hộ trong xưởng nhé."],
      ["Linh", "Of course. Safety shoes are required in all production areas. You'll receive them today.", "Vâng. Bắt buộc mang giày bảo hộ ở mọi khu sản xuất. Hôm nay các bạn sẽ nhận."]
    ]
  },
  ghiChu: [
    "Bạn từng làm thủ tục nhận việc \"ngay trong ngày\" cho hàng trăm người ở Dreamtech. Đây là thành tích tốt để kể khi phỏng vấn: same-day onboarding.",
    "Checklist onboarding nên viết song ngữ ở công ty FDI để quản lý nước ngoài cũng kiểm tra được."
  ],
  mau: ["chao-mung"]
},
{
  id: "b12", giaiDoan: 2, tuan: 6,
  ten: "Timekeeping, leave and overtime",
  tenVi: "Chấm công, nghỉ phép và tăng ca",
  mucTieu: "Giải thích quy định chấm công, các loại nghỉ và cách tính tăng ca theo luật Việt Nam.",
  tu: [
    ["timekeeping / attendance", "chấm công", "Timekeeping data is exported from the fingerprint machine."],
    ["timesheet", "bảng chấm công", "Please check your timesheet before the 25th."],
    ["clock in / clock out", "chấm vào / chấm ra", "You forgot to clock out yesterday."],
    ["overtime (OT)", "tăng ca, làm thêm giờ", "OT on Sunday is paid at 200 percent."],
    ["annual leave", "nghỉ phép năm", "Employees have 12 days of annual leave a year."],
    ["sick leave", "nghỉ ốm", "Sick leave is paid by social insurance."],
    ["unpaid leave", "nghỉ không lương", "He took three days of unpaid leave."],
    ["public holiday", "ngày lễ", "Tet is the longest public holiday."],
    ["maternity leave", "nghỉ thai sản", "Maternity leave in Vietnam is six months."],
    ["night shift", "ca đêm", "Night shift workers get an extra 30 percent."],
    ["leave balance", "số ngày phép còn lại", "Your leave balance is 5 days."],
    ["leave application / leave request", "đơn xin nghỉ", "Please submit a leave request in the system."]
  ],
  cau: [
    ["Please [check] your timesheet before the 25th.", "Vui lòng kiểm tra bảng chấm công trước ngày 25."],
    ["Overtime on weekdays is paid at 150 [percent].", "Tăng ca ngày thường trả 150%."],
    ["OT on weekly days off is paid at 200 percent, and on public [holidays] at 300 percent.", "Tăng ca ngày nghỉ hằng tuần 200%, ngày lễ 300%."],
    ["Your annual leave [balance] is five days.", "Bạn còn 5 ngày phép năm."],
    ["Your leave request needs your line manager's [approval].", "Đơn nghỉ cần quản lý trực tiếp duyệt."],
    ["You forgot to clock [out] on Monday. Please fill in the correction form.", "Bạn quên chấm ra hôm thứ Hai. Vui lòng điền phiếu điều chỉnh."]
  ],
  hoiThoai: {
    boiCanh: "Quản lý người Trung Quốc hỏi về quy định tăng ca.",
    loi: [
      ["Mr. Wang", "We have a big order. Can workers do overtime every Sunday this month?", "Có đơn hàng lớn. Công nhân tăng ca mọi Chủ nhật tháng này được không?"],
      ["Linh", "Yes, but there are legal limits. Overtime cannot be more than 40 hours a month.", "Được, nhưng có giới hạn luật. Tăng ca không quá 40 giờ một tháng."],
      ["Mr. Wang", "And per year?", "Còn mỗi năm?"],
      ["Linh", "Normally 200 hours a year. Some industries, like electronics and garments, can go up to 300 hours.", "Thông thường 200 giờ/năm. Một số ngành như điện tử, may mặc được tới 300 giờ."],
      ["Mr. Wang", "How much do we pay for Sunday overtime?", "Tăng ca Chủ nhật trả bao nhiêu?"],
      ["Linh", "If Sunday is the weekly day off, it's 200 percent of the hourly wage. We also need the workers' agreement.", "Nếu Chủ nhật là ngày nghỉ hằng tuần thì trả 200% lương giờ. Cũng cần công nhân đồng ý."],
      ["Mr. Wang", "OK. Please prepare an OT plan for me.", "Được. Chuẩn bị kế hoạch tăng ca cho tôi."],
      ["Linh", "Sure. I'll send it to you tomorrow with the cost estimate.", "Vâng. Mai tôi gửi kèm dự toán chi phí."]
    ]
  },
  ghiChu: [
    "Theo Bộ luật Lao động 2019: tăng ca ngày thường ít nhất 150%, ngày nghỉ hằng tuần 200%, ngày lễ/Tết 300%. Làm đêm cộng thêm ít nhất 30%.",
    "Giới hạn tăng ca 40 giờ/tháng; 200 giờ/năm, một số ngành được 300 giờ/năm (Nghị định 145/2020). Luôn kiểm tra văn bản mới nhất trước khi tư vấn chính thức.",
    "Phép năm cơ bản 12 ngày, cứ đủ 5 năm làm việc được cộng thêm 1 ngày."
  ]
},
{
  id: "b13", giaiDoan: 2, tuan: 6,
  ten: "Payroll and payslips",
  tenVi: "Tính lương và giải thích phiếu lương",
  mucTieu: "Giải thích các dòng trên phiếu lương, xử lý thắc mắc và sai sót tiền lương.",
  tu: [
    ["payroll", "bảng lương, việc tính lương", "Payroll is closed on the 28th."],
    ["payslip", "phiếu lương", "Payslips are sent by email on payday."],
    ["basic salary", "lương cơ bản", "Basic salary is stated in the labor contract."],
    ["insurance contribution salary", "lương đóng bảo hiểm", "Her insurance contribution salary is 7 million dong."],
    ["bonus", "thưởng", "The performance bonus is paid quarterly."],
    ["incentive", "tiền thưởng khuyến khích (theo doanh số, năng suất)", "Sales staff receive monthly incentives."],
    ["payday", "ngày trả lương", "Payday is the 10th of every month."],
    ["bank transfer", "chuyển khoản", "Salary is paid by bank transfer."],
    ["cut-off date", "ngày chốt", "The cut-off date for timekeeping is the 25th."],
    ["discrepancy", "sự chênh lệch, sai lệch", "I found a discrepancy in the OT hours."],
    ["adjustment", "khoản điều chỉnh", "We will make an adjustment in next month's payroll."],
    ["reconcile", "đối chiếu", "I reconcile timekeeping data with Accounting before payroll."]
  ],
  cau: [
    ["Your payslip shows your gross salary, [deductions] and net pay.", "Phiếu lương thể hiện lương gộp, các khoản trừ và thực nhận."],
    ["The cut-off date for timekeeping is the [25th].", "Ngày chốt chấm công là ngày 25."],
    ["I'm sorry for the [mistake]. Let me check your OT hours.", "Xin lỗi vì sai sót. Để tôi kiểm tra giờ tăng ca của bạn."],
    ["The missing amount will be [added] to next month's salary.", "Số tiền thiếu sẽ được cộng vào lương tháng sau."],
    ["I [reconcile] the data with Accounting before payroll.", "Tôi đối chiếu số liệu với Kế toán trước khi chạy lương."],
    ["Salary is paid by bank [transfer] on the 10th.", "Lương trả bằng chuyển khoản vào ngày 10."]
  ],
  hoiThoai: {
    boiCanh: "Một nhân viên thắc mắc vì lương tháng này thấp hơn.",
    loi: [
      ["Employee", "Hi Linh, my salary this month is lower than usual. Can you check it?", "Chị Linh ơi, lương tháng này của em thấp hơn mọi khi. Chị kiểm tra giúp em?"],
      ["Linh", "Of course. Let me look at your payslip. You had two days of unpaid leave this month.", "Được. Để chị xem phiếu lương. Tháng này em nghỉ không lương 2 ngày."],
      ["Employee", "Yes, but I also worked 10 hours of overtime. I don't see it.", "Vâng, nhưng em còn tăng ca 10 tiếng. Em không thấy."],
      ["Linh", "You're right. The OT was approved after the cut-off date, so it's not in this month's payroll.", "Em nói đúng. Tăng ca được duyệt sau ngày chốt nên chưa vào lương tháng này."],
      ["Employee", "So will I lose that money?", "Vậy em mất khoản đó à?"],
      ["Linh", "No, don't worry. It will be added to next month's salary as an adjustment. I'm sorry for the inconvenience.", "Không đâu. Khoản đó sẽ được cộng vào lương tháng sau. Xin lỗi em vì sự bất tiện."]
    ]
  },
  ghiChu: [
    "Khi nhân viên thắc mắc lương: cảm ơn → kiểm tra → giải thích → nói rõ khi nào được xử lý. Xin lỗi nếu lỗi do HR.",
    "Bạn từng đối chiếu chấm công với Kế toán để hạn chế sai sót. Khi phỏng vấn, nói: \"I reconciled timekeeping data with Accounting before every payroll run.\""
  ],
  mau: ["thong-bao-luong"]
},
{
  id: "b14", giaiDoan: 2, tuan: 7,
  ten: "Social insurance, health and unemployment insurance",
  tenVi: "Bảo hiểm xã hội, y tế, thất nghiệp",
  mucTieu: "Giải thích chế độ bảo hiểm và thủ tục cho nhân viên và quản lý nước ngoài.",
  tu: [
    ["social insurance (SI)", "bảo hiểm xã hội", "Social insurance is compulsory for employees with contracts of one month or more."],
    ["health insurance (HI)", "bảo hiểm y tế", "Your health insurance card is valid at the district hospital."],
    ["unemployment insurance (UI)", "bảo hiểm thất nghiệp", "UI helps people who lose their jobs."],
    ["compulsory / mandatory", "bắt buộc", "SI is compulsory under Vietnamese law."],
    ["contribution", "khoản đóng", "The employer's contribution is 21.5 percent."],
    ["Social Insurance Agency", "cơ quan BHXH", "I submit the documents to the Social Insurance Agency."],
    ["social insurance book", "sổ BHXH", "We return the SI book when you resign."],
    ["register / registration", "đăng ký (tăng lao động)", "New employees are registered for SI in their first month."],
    ["benefit claim", "hồ sơ hưởng chế độ", "I prepared the maternity benefit claim for her."],
    ["sickness benefit", "chế độ ốm đau", "You can claim sickness benefit with a hospital certificate."],
    ["maternity benefit", "chế độ thai sản", "Maternity benefit is paid by the Social Insurance Agency."],
    ["one-time withdrawal", "rút BHXH một lần", "One-time SI withdrawal has strict conditions now."]
  ],
  cau: [
    ["Social insurance is [compulsory] for all employees with labor contracts.", "BHXH bắt buộc với mọi người lao động có hợp đồng."],
    ["The employer pays 21.5 percent and the employee pays 10.5 [percent].", "Công ty đóng 21,5%, người lao động đóng 10,5%."],
    ["I [declare] SI increases and decreases every month.", "Hằng tháng tôi khai báo tăng, giảm BHXH."],
    ["Please give me your hospital [certificate] to claim sickness benefit.", "Vui lòng nộp giấy ra viện/chứng nhận để làm chế độ ốm đau."],
    ["Maternity benefit is paid by the Social Insurance [Agency], not the company.", "Tiền thai sản do cơ quan BHXH chi trả, không phải công ty."],
    ["Your health insurance card is [valid] from the first day of next month.", "Thẻ BHYT có hiệu lực từ ngày 1 tháng sau."]
  ],
  hoiThoai: {
    boiCanh: "Một nhân viên nữ hỏi về chế độ thai sản.",
    loi: [
      ["Employee", "Linh, I'm pregnant. What benefits can I get?", "Chị Linh, em có bầu. Em được hưởng chế độ gì ạ?"],
      ["Linh", "Congratulations! You can take six months of maternity leave.", "Chúc mừng em! Em được nghỉ thai sản 6 tháng."],
      ["Employee", "Will I get paid during that time?", "Thời gian đó em có được trả tiền không?"],
      ["Linh", "Yes. The Social Insurance Agency pays you 100 percent of your average insurance contribution salary, plus a one-time childbirth allowance.", "Có. BHXH trả 100% mức bình quân lương đóng bảo hiểm, cộng trợ cấp một lần khi sinh."],
      ["Employee", "What do I need to do?", "Em cần làm gì ạ?"],
      ["Linh", "After the baby is born, send me a copy of the birth certificate. I'll prepare the claim on iBHXH.", "Sau khi sinh, gửi chị bản sao giấy khai sinh. Chị sẽ làm hồ sơ trên iBHXH."],
      ["Employee", "Thank you so much!", "Em cảm ơn chị nhiều!"]
    ]
  },
  ghiChu: [
    "Mức đóng chung: công ty 21,5% (BHXH 17,5% + BHYT 3% + BHTN 1%); người lao động 10,5% (8% + 1,5% + 1%). Luật BHXH 2024 có hiệu lực từ 1/7/2025, nên kiểm tra văn bản mới khi tư vấn.",
    "Kinh nghiệm iBHXH, TS24, BKAV IVAN của bạn rất có giá trị. Công ty nước ngoài cần người hiểu thủ tục Việt Nam và giải thích được bằng tiếng Anh."
  ]
},
{
  id: "b15", giaiDoan: 2, tuan: 7,
  ten: "Personal income tax and dependents",
  tenVi: "Thuế thu nhập cá nhân và người phụ thuộc",
  mucTieu: "Giải thích giảm trừ gia cảnh, người phụ thuộc, quyết toán thuế bằng tiếng Anh đơn giản.",
  tu: [
    ["personal income tax (PIT)", "thuế thu nhập cá nhân", "PIT is deducted from your salary every month."],
    ["taxable income", "thu nhập chịu thuế", "Lunch allowances are partly non-taxable."],
    ["personal deduction", "giảm trừ bản thân", "Every taxpayer has a personal deduction."],
    ["dependent", "người phụ thuộc", "You can register your child as a dependent."],
    ["dependent deduction", "giảm trừ người phụ thuộc", "Each dependent reduces your taxable income."],
    ["tax code", "mã số thuế", "Please give me your personal tax code."],
    ["withhold", "khấu trừ tại nguồn", "The company withholds PIT before paying salary."],
    ["tax finalization", "quyết toán thuế", "We do PIT finalization for employees every year."],
    ["authorize", "ủy quyền", "You can authorize the company to do your tax finalization."],
    ["tax refund", "hoàn thuế", "If you paid too much, you can get a tax refund."],
    ["progressive tax rate", "thuế suất lũy tiến", "Vietnam uses progressive tax rates for salaries."],
    ["Tax Department", "cơ quan thuế", "We submit the quarterly report to the Tax Department."]
  ],
  cau: [
    ["The company [withholds] PIT from your salary every month.", "Công ty khấu trừ thuế TNCN từ lương mỗi tháng."],
    ["You can register your parents or children as [dependents].", "Bạn có thể đăng ký bố mẹ hoặc con là người phụ thuộc."],
    ["Each dependent [reduces] your taxable income.", "Mỗi người phụ thuộc giúp giảm thu nhập chịu thuế."],
    ["Please [submit] the dependent registration form and the child's birth certificate.", "Vui lòng nộp tờ khai đăng ký người phụ thuộc và giấy khai sinh của con."],
    ["Do you want to [authorize] the company to do your tax finalization?", "Bạn có muốn ủy quyền công ty quyết toán thuế không?"],
    ["I prepare the PIT report every [quarter].", "Tôi lập báo cáo thuế TNCN mỗi quý."]
  ],
  hoiThoai: {
    boiCanh: "Nhân viên mới hỏi vì sao bị trừ thuế.",
    loi: [
      ["Employee", "Why is there a tax deduction on my payslip?", "Sao phiếu lương em bị trừ thuế ạ?"],
      ["Linh", "That's personal income tax. The company withholds it every month and pays it to the Tax Department.", "Đó là thuế TNCN. Công ty khấu trừ hằng tháng và nộp cho cơ quan thuế."],
      ["Employee", "Can I pay less tax?", "Em có thể đóng ít thuế hơn không?"],
      ["Linh", "If you support your children or parents, you can register them as dependents. That reduces your taxable income.", "Nếu em nuôi con hoặc bố mẹ, em đăng ký họ là người phụ thuộc. Như vậy thu nhập chịu thuế giảm."],
      ["Employee", "I have one son. What do I need?", "Em có một con trai. Em cần gì ạ?"],
      ["Linh", "Fill in the dependent registration form and give me a copy of his birth certificate. I'll register him this month.", "Điền tờ khai người phụ thuộc và nộp bản sao giấy khai sinh của cháu. Chị đăng ký trong tháng này."]
    ]
  },
  ghiChu: [
    "Từ kỳ tính thuế năm 2026, mức giảm trừ là 15,5 triệu/tháng cho bản thân và 6,2 triệu/tháng cho mỗi người phụ thuộc (Nghị quyết 110/2025/UBTVQH15). Quy định thuế thay đổi khá nhanh, kiểm tra văn bản mới trước khi tư vấn chính thức.",
    "Nói về thuế bằng tiếng Anh nên dùng câu đơn giản. Người nước ngoài thường chỉ cần hiểu: ai đóng, đóng bao nhiêu, khi nào."
  ]
},
{
  id: "b16", giaiDoan: 2, tuan: 7,
  ten: "Labor contracts and the Labor Code",
  tenVi: "Hợp đồng lao động và Bộ luật Lao động",
  mucTieu: "Giải thích loại hợp đồng, thử việc, phụ lục hợp đồng cho quản lý nước ngoài.",
  tu: [
    ["labor contract / employment contract", "hợp đồng lao động", "Every employee must sign a labor contract."],
    ["definite-term contract", "hợp đồng xác định thời hạn", "A definite-term contract is up to 36 months."],
    ["indefinite-term contract", "hợp đồng không xác định thời hạn", "After two definite-term contracts, we must sign an indefinite-term one."],
    ["probation contract", "hợp đồng thử việc", "The probation contract is for 60 days."],
    ["contract annex / appendix", "phụ lục hợp đồng", "We use a contract annex to change the salary."],
    ["renew / renewal", "gia hạn, ký tiếp", "Her contract will be renewed next month."],
    ["expire / expiry date", "hết hạn / ngày hết hạn", "His contract expires on June 30."],
    ["terms and conditions", "điều khoản", "Please read the terms and conditions carefully."],
    ["Labor Code", "Bộ luật Lao động", "The Labor Code 2019 took effect in 2021."],
    ["comply with / compliance", "tuân thủ", "Our contracts comply with the Labor Code."],
    ["decision", "quyết định (văn bản)", "I drafted the promotion decision."],
    ["regulation", "quy định", "This is a government regulation, not a company policy."]
  ],
  cau: [
    ["A definite-term contract can be up to [36] months.", "Hợp đồng xác định thời hạn tối đa 36 tháng."],
    ["After two definite-term contracts, the next one must be [indefinite]-term.", "Sau 2 hợp đồng xác định thời hạn, hợp đồng tiếp theo phải là không thời hạn."],
    ["We use a contract [annex] to change the salary or position.", "Chúng tôi dùng phụ lục để thay đổi lương hoặc chức danh."],
    ["Her contract [expires] at the end of this month.", "Hợp đồng của cô ấy hết hạn cuối tháng này."],
    ["The probation period for engineers is up to 60 [days].", "Thử việc cho kỹ sư tối đa 60 ngày."],
    ["This is required by the Labor Code, so we must [comply].", "Đây là yêu cầu của Bộ luật Lao động nên chúng ta phải tuân thủ."]
  ],
  hoiThoai: {
    boiCanh: "Giám đốc người Hàn muốn ký tiếp hợp đồng 1 năm lần thứ 3 cho một nhân viên.",
    loi: [
      ["Mr. Choi", "Linh, please renew Ms. Lan's contract for one more year.", "Linh, ký tiếp hợp đồng 1 năm nữa cho chị Lan nhé."],
      ["Linh", "Mr. Choi, Ms. Lan has already signed two definite-term contracts with us.", "Anh Choi, chị Lan đã ký 2 hợp đồng xác định thời hạn rồi."],
      ["Mr. Choi", "So what's the problem?", "Vậy thì sao?"],
      ["Linh", "Under the Labor Code, if we continue to employ her, the next contract must be an indefinite-term contract.", "Theo Bộ luật Lao động, nếu tiếp tục làm, hợp đồng tiếp theo phải là không xác định thời hạn."],
      ["Mr. Choi", "I see. Is there any risk for the company?", "Tôi hiểu. Có rủi ro gì cho công ty không?"],
      ["Linh", "Not really. She can still be dismissed on legal grounds. And it shows we comply with the law.", "Không đáng kể. Vẫn có thể chấm dứt theo căn cứ luật định. Và thể hiện công ty tuân thủ luật."],
      ["Mr. Choi", "OK. Please prepare it.", "Được. Chuẩn bị đi."]
    ]
  },
  ghiChu: [
    "Thời gian thử việc tối đa: 180 ngày cho quản lý doanh nghiệp; 60 ngày cho trình độ cao đẳng trở lên; 30 ngày cho trung cấp, công nhân kỹ thuật; 6 ngày làm việc cho công việc khác.",
    "Phân biệt: regulation (luật, quy định nhà nước) và policy (chính sách công ty). Quản lý nước ngoài cần biết cái nào bắt buộc.",
    "Khi phải nói \"không\" với sếp vì luật, đưa ra luật + giải pháp: \"Under the Labor Code... so I suggest...\"."
  ]
},
{
  id: "b17", giaiDoan: 2, tuan: 8,
  ten: "Discipline, resignation and termination",
  tenVi: "Kỷ luật, nghỉ việc và chấm dứt hợp đồng",
  mucTieu: "Xử lý đơn nghỉ việc, thời gian báo trước, kỷ luật, phỏng vấn nghỉ việc.",
  tu: [
    ["resign / resignation", "xin nghỉ việc / việc nghỉ việc", "She submitted her resignation letter today."],
    ["notice period", "thời gian báo trước", "The notice period for indefinite-term contracts is 45 days."],
    ["last working day", "ngày làm việc cuối cùng", "Your last working day is June 30."],
    ["handover", "bàn giao công việc", "Please complete the handover before you leave."],
    ["exit interview", "phỏng vấn nghỉ việc", "We do an exit interview with every leaver."],
    ["final settlement", "thanh toán chế độ khi nghỉ", "Final settlement is paid within 14 working days."],
    ["terminate / termination", "chấm dứt (hợp đồng)", "The company can terminate a contract only on legal grounds."],
    ["misconduct", "vi phạm kỷ luật", "Stealing is serious misconduct."],
    ["disciplinary meeting", "cuộc họp xử lý kỷ luật", "The union must attend the disciplinary meeting."],
    ["warning", "khiển trách, cảnh cáo", "This is his first written warning."],
    ["turnover rate", "tỷ lệ nghỉ việc", "Our turnover rate is 4 percent a month."],
    ["severance allowance", "trợ cấp thôi việc", "Severance allowance is half a month's salary for each year worked."]
  ],
  cau: [
    ["I'm sorry to hear you're [leaving]. Can I ask why?", "Rất tiếc bạn nghỉ. Tôi hỏi lý do được không?"],
    ["Your notice [period] is 30 days, so your last day is June 30.", "Thời gian báo trước của bạn là 30 ngày nên ngày cuối là 30/6."],
    ["Please complete your [handover] before your last day.", "Vui lòng bàn giao xong trước ngày cuối."],
    ["Final [settlement] will be paid within 14 working days.", "Thanh toán chế độ sẽ được trả trong 14 ngày làm việc."],
    ["Before any disciplinary action, we must hold a disciplinary [meeting].", "Trước khi kỷ luật phải tổ chức họp xử lý kỷ luật."],
    ["We do exit [interviews] to understand why people leave.", "Chúng tôi phỏng vấn nghỉ việc để hiểu lý do mọi người rời đi."]
  ],
  hoiThoai: {
    boiCanh: "Phỏng vấn nghỉ việc với một nhân viên kinh doanh.",
    loi: [
      ["Linh", "Thanks for meeting me, Nam. This exit interview helps us improve. Your answers are confidential.", "Cảm ơn Nam đã gặp chị. Buổi này giúp công ty cải thiện. Câu trả lời được bảo mật."],
      ["Nam", "OK, no problem.", "Vâng, không sao ạ."],
      ["Linh", "What is the main reason you're leaving?", "Lý do chính em nghỉ là gì?"],
      ["Nam", "I got an offer with a higher salary. Also, I want to learn more skills.", "Em có lời mời lương cao hơn. Em cũng muốn học thêm kỹ năng."],
      ["Linh", "I understand. What did you like most about working here?", "Chị hiểu. Em thích điều gì nhất khi làm ở đây?"],
      ["Nam", "My team. Everyone was very supportive.", "Đội của em. Mọi người rất hỗ trợ."],
      ["Linh", "That's good to hear. Please hand over your customer list to your manager before June 30. We'll pay your final settlement within 14 working days.", "Nghe vậy chị vui. Em bàn giao danh sách khách hàng cho quản lý trước 30/6. Công ty thanh toán chế độ trong 14 ngày làm việc."]
    ]
  },
  ghiChu: [
    "Thời gian báo trước khi người lao động nghỉ: 45 ngày (HĐ không thời hạn), 30 ngày (HĐ 12–36 tháng), 3 ngày làm việc (HĐ dưới 12 tháng).",
    "Kỷ luật là chủ đề nhạy cảm. Dùng giọng trung lập: \"The investigation shows...\", tránh lời phán xét cá nhân."
  ],
  mau: ["chap-nhan-nghi-viec", "canh-cao"]
},
{
  id: "b18", giaiDoan: 2, tuan: 8,
  ten: "Training and performance appraisal",
  tenVi: "Đào tạo và đánh giá hiệu quả công việc",
  mucTieu: "Tổ chức khóa đào tạo, nói về KPI, quy trình đánh giá cuối năm.",
  tu: [
    ["training needs", "nhu cầu đào tạo", "We collect training needs from each department in January."],
    ["training plan", "kế hoạch đào tạo", "The annual training plan has 12 courses."],
    ["trainer / trainee", "giảng viên / học viên", "The trainer is from an external provider."],
    ["in-house training", "đào tạo nội bộ", "Most of our courses are in-house training."],
    ["attendance rate", "tỷ lệ tham dự", "The attendance rate was 95 percent."],
    ["feedback form", "phiếu lấy ý kiến", "Please fill in the feedback form after the course."],
    ["performance appraisal / review", "đánh giá hiệu quả", "Performance reviews are done twice a year."],
    ["KPI (key performance indicator)", "chỉ số đánh giá hiệu quả", "My KPI is time-to-hire and the number of hires."],
    ["rating", "xếp loại, điểm", "Her rating this year is 'Exceeds expectations'."],
    ["self-assessment", "tự đánh giá", "First, employees complete a self-assessment."],
    ["promotion", "thăng chức", "He got a promotion to Team Leader."],
    ["salary increase / raise", "tăng lương", "The average salary increase is 6 percent."]
  ],
  cau: [
    ["We collect training [needs] from each department at the start of the year.", "Đầu năm chúng tôi thu thập nhu cầu đào tạo từ các phòng ban."],
    ["The course had a 95 percent attendance [rate].", "Khóa học có tỷ lệ tham dự 95%."],
    ["Please fill in the feedback [form] after the course.", "Vui lòng điền phiếu ý kiến sau khóa học."],
    ["Performance reviews are [done] twice a year.", "Đánh giá hiệu quả làm hai lần một năm."],
    ["My main KPIs were the number of hires and [time]-to-hire.", "KPI chính của tôi là số người tuyển được và thời gian tuyển."],
    ["Salary increases are based on your performance [rating].", "Tăng lương dựa trên xếp loại hiệu quả của bạn."]
  ],
  hoiThoai: {
    boiCanh: "Bạn báo cáo kết quả khóa đào tạo kỹ năng cho sếp.",
    loi: [
      ["Manager", "How was the communication skills course last week?", "Khóa kỹ năng giao tiếp tuần trước thế nào?"],
      ["Linh", "It went well. 38 out of 40 supervisors attended, so the attendance rate was 95 percent.", "Tốt ạ. 38/40 tổ trưởng tham dự, tỷ lệ 95%."],
      ["Manager", "What was the feedback?", "Phản hồi thế nào?"],
      ["Linh", "The average score was 4.5 out of 5. They liked the role-plays, but some said the course was too short.", "Điểm trung bình 4,5/5. Họ thích phần đóng vai, nhưng vài người nói khóa hơi ngắn."],
      ["Manager", "Good. What's next?", "Tốt. Tiếp theo là gì?"],
      ["Linh", "I suggest a follow-up session in three months. I'll send you the full report and the cost today.", "Tôi đề xuất buổi tiếp theo sau 3 tháng. Hôm nay tôi gửi báo cáo đầy đủ và chi phí."]
    ]
  },
  ghiChu: [
    "Báo cáo đào tạo bằng con số: số người tham dự, tỷ lệ, điểm phản hồi, chi phí. Sếp nước ngoài thích số liệu.",
    "Ở Ngân Sơn bạn từng phối hợp đơn vị đào tạo và báo cáo kết quả sau mỗi khóa. Câu tiếng Anh: \"I coordinated with training providers and reported results after each course.\""
  ]
},
{
  id: "b19", giaiDoan: 2, tuan: 8,
  ten: "Employee relations and engagement",
  tenVi: "Quan hệ lao động, gắn kết nhân viên, xử lý khiếu nại",
  mucTieu: "Lắng nghe và trả lời khiếu nại, tổ chức sự kiện, làm việc với công đoàn.",
  tu: [
    ["complaint / grievance", "khiếu nại", "We received a complaint about the canteen food."],
    ["trade union", "công đoàn", "The trade union organizes the Tet gifts."],
    ["employee engagement", "sự gắn kết của nhân viên", "Team building improves employee engagement."],
    ["team building", "hoạt động gắn kết tập thể", "Our team building trip is in Sam Son."],
    ["company event", "sự kiện công ty", "The year-end party is our biggest company event."],
    ["survey", "khảo sát", "We run an employee satisfaction survey every year."],
    ["confidential", "bảo mật", "All complaints are kept confidential."],
    ["investigate", "điều tra, xác minh", "HR will investigate the problem."],
    ["resolve", "giải quyết", "We resolved the issue within two days."],
    ["dialogue at the workplace", "đối thoại tại nơi làm việc", "The company holds a workplace dialogue every year."],
    ["morale", "tinh thần làm việc", "Morale is low because of too much overtime."],
    ["hotline", "đường dây nóng", "Workers can call the HR hotline 24/7."]
  ],
  cau: [
    ["Thank you for telling me. I [understand] your concern.", "Cảm ơn bạn đã nói. Tôi hiểu băn khoăn của bạn."],
    ["Your complaint will be kept [confidential].", "Khiếu nại của bạn sẽ được bảo mật."],
    ["HR will [investigate] and get back to you within three days.", "Nhân sự sẽ xác minh và trả lời bạn trong 3 ngày."],
    ["We run an employee satisfaction [survey] every year.", "Hằng năm chúng tôi khảo sát mức độ hài lòng."],
    ["The year-end party is our biggest company [event].", "Tiệc cuối năm là sự kiện lớn nhất của công ty."],
    ["Too much overtime is affecting [morale].", "Tăng ca quá nhiều đang ảnh hưởng tinh thần."]
  ],
  hoiThoai: {
    boiCanh: "Một công nhân phàn nàn về tổ trưởng.",
    loi: [
      ["Worker", "Can I talk to you? My supervisor always shouts at me.", "Em nói chuyện với chị được không? Tổ trưởng hay quát em."],
      ["Linh", "Of course. Thank you for telling me. Everything you say is confidential.", "Được em. Cảm ơn em đã nói. Mọi điều em nói đều được bảo mật."],
      ["Worker", "It happens almost every day, in front of other workers.", "Gần như ngày nào cũng vậy, trước mặt người khác."],
      ["Linh", "I'm sorry to hear that. Can you tell me when it happened last and who saw it?", "Chị rất tiếc. Em kể lần gần nhất là khi nào và ai chứng kiến?"],
      ["Worker", "Yesterday afternoon. Hoa and Mai were there.", "Chiều hôm qua. Có Hoa và Mai."],
      ["Linh", "Thank you. I'll talk to them and to your supervisor. I'll get back to you within three days.", "Cảm ơn em. Chị sẽ nói chuyện với họ và tổ trưởng. Chị trả lời em trong 3 ngày."]
    ]
  },
  ghiChu: [
    "Quy trình nhận khiếu nại: lắng nghe → cảm ơn → hỏi sự việc (khi nào, ở đâu, ai) → hứa thời hạn → giữ lời.",
    "Công ty FDI Hàn, Nhật rất coi trọng hòa khí. Kinh nghiệm tổ chức sự kiện, mini game, quà Tết của bạn nên kể như \"employee engagement activities\"."
  ]
},
{
  id: "b20", giaiDoan: 2, tuan: 8,
  ten: "Office administration and General Affairs",
  tenVi: "Hành chính văn phòng (GA)",
  mucTieu: "Quản lý tài sản, nhà cung cấp, đón khách, đặt phòng – các việc GA hằng ngày.",
  tu: [
    ["office supplies / stationery", "văn phòng phẩm", "Please order office supplies before the 5th."],
    ["asset", "tài sản", "Every laptop is recorded in the asset list."],
    ["supplier / vendor", "nhà cung cấp", "We have a new canteen supplier."],
    ["quotation", "báo giá", "Please get three quotations before buying."],
    ["purchase request", "đề nghị mua hàng", "Submit a purchase request for the new printer."],
    ["invoice", "hóa đơn", "Send the invoice to Accounting."],
    ["utilities", "điện, nước (chi phí tiện ích)", "Utility costs increased in summer."],
    ["dormitory", "ký túc xá", "200 workers live in the dormitory."],
    ["shuttle bus", "xe đưa đón", "The shuttle bus leaves at 5:15 p.m."],
    ["visitor", "khách đến công ty", "Visitors must register at the security gate."],
    ["book (a room / a hotel)", "đặt (phòng)", "I booked the meeting room for 2 p.m."],
    ["incoming / outgoing documents", "công văn đến / đi", "I log all incoming documents in the system."]
  ],
  cau: [
    ["Please get three [quotations] before we choose a supplier.", "Vui lòng lấy 3 báo giá trước khi chọn nhà cung cấp."],
    ["I've [booked] the meeting room for 2 p.m. tomorrow.", "Tôi đã đặt phòng họp 2 giờ chiều mai."],
    ["Visitors must [register] at the security gate.", "Khách phải đăng ký ở cổng bảo vệ."],
    ["Utility costs [increased] by 10 percent in summer.", "Chi phí điện nước tăng 10% vào mùa hè."],
    ["I [track] all company assets in an Excel list.", "Tôi theo dõi toàn bộ tài sản công ty bằng danh sách Excel."],
    ["I'll pick you up at the [airport] at 10 a.m.", "Tôi sẽ đón anh ở sân bay lúc 10 giờ sáng."]
  ],
  hoiThoai: {
    boiCanh: "Chuẩn bị đón đoàn khách từ công ty mẹ ở Hàn Quốc.",
    loi: [
      ["Manager", "Three visitors from headquarters are coming next Tuesday. Can you arrange everything?", "Thứ Ba tới có 3 khách từ trụ sở chính sang. Em sắp xếp mọi thứ được không?"],
      ["Linh", "Sure. What time does their flight arrive?", "Vâng. Chuyến bay của họ đến lúc mấy giờ ạ?"],
      ["Manager", "At 9:30 a.m. at Noi Bai.", "9:30 sáng ở Nội Bài."],
      ["Linh", "I'll book a car to pick them up and three rooms at the hotel near the factory.", "Em đặt xe đón và 3 phòng ở khách sạn gần nhà máy."],
      ["Manager", "Good. They'll have a meeting with the board at 2 p.m.", "Tốt. 2 giờ chiều họ họp với ban giám đốc."],
      ["Linh", "I'll book the main meeting room and prepare water, fruit and name plates. I'll send you the schedule today.", "Em đặt phòng họp lớn, chuẩn bị nước, hoa quả và bảng tên. Hôm nay em gửi anh lịch trình."]
    ]
  },
  ghiChu: [
    "Công ty FDI thường gọi trụ sở chính là \"HQ\" (headquarters) hoặc \"parent company\".",
    "Mua sắm thường cần 3 báo giá (three quotations). Câu này rất hay gặp trong GA."
  ]
},
{
  id: "b21", giaiDoan: 2, tuan: 8,
  ten: "HR reports and Excel",
  tenVi: "Báo cáo nhân sự và Excel",
  mucTieu: "Trình bày báo cáo headcount, turnover, tuyển dụng bằng tiếng Anh, mô tả biểu đồ.",
  tu: [
    ["HR report", "báo cáo nhân sự", "I send the monthly HR report on the 5th."],
    ["headcount report", "báo cáo số lượng nhân sự", "The headcount report shows 350 employees."],
    ["new hires / leavers", "người mới vào / người nghỉ", "We had 20 new hires and 12 leavers."],
    ["turnover rate", "tỷ lệ nghỉ việc", "Turnover rate = leavers / average headcount."],
    ["time-to-hire", "thời gian tuyển (từ khi đăng tin đến khi nhận việc)", "Average time-to-hire is 12 days."],
    ["cost per hire", "chi phí trên mỗi người tuyển", "Cost per hire dropped to 500,000 dong."],
    ["trend", "xu hướng", "There is an upward trend in turnover."],
    ["compared to / compared with", "so với", "Compared to last month, turnover fell by one percentage point."],
    ["peak", "đỉnh", "Turnover peaked after Tet."],
    ["pivot table", "bảng tổng hợp (pivot) trong Excel", "I use pivot tables to summarize leave data."],
    ["VLOOKUP / XLOOKUP", "hàm tra cứu Excel", "I use VLOOKUP to match employee IDs."],
    ["dashboard", "bảng điều khiển, bảng tổng quan", "The HR dashboard updates every week."]
  ],
  cau: [
    ["This month we had 20 new [hires] and 12 leavers.", "Tháng này có 20 người mới và 12 người nghỉ."],
    ["Compared to last month, turnover [fell] from 5 to 4 percent.", "So với tháng trước, tỷ lệ nghỉ việc giảm từ 5% xuống 4%."],
    ["Turnover usually [peaks] right after Tet.", "Tỷ lệ nghỉ việc thường cao nhất ngay sau Tết."],
    ["Our average time-to-[hire] is 12 days.", "Thời gian tuyển trung bình của chúng tôi là 12 ngày."],
    ["I use pivot [tables] to summarize timekeeping data.", "Tôi dùng pivot table để tổng hợp dữ liệu chấm công."],
    ["As you can see in the [chart], headcount is increasing.", "Như anh thấy trên biểu đồ, số nhân sự đang tăng."]
  ],
  hoiThoai: {
    boiCanh: "Trình bày báo cáo nhân sự tháng trong cuộc họp ban giám đốc.",
    loi: [
      ["Linh", "Here is the HR report for May. Total headcount is 352, up 8 from April.", "Đây là báo cáo nhân sự tháng 5. Tổng 352 người, tăng 8 so với tháng 4."],
      ["Linh", "We had 20 new hires and 12 leavers, so the turnover rate was 3.4 percent.", "Có 20 người mới, 12 người nghỉ, tỷ lệ nghỉ việc 3,4%."],
      ["Director", "Is that high?", "Vậy có cao không?"],
      ["Linh", "No, it's lower than in March and April. Turnover usually peaks right after Tet.", "Không ạ, thấp hơn tháng 3 và 4. Tỷ lệ nghỉ thường cao nhất ngay sau Tết."],
      ["Director", "Why do most people leave?", "Phần lớn nghỉ vì sao?"],
      ["Linh", "According to exit interviews, the main reasons are salary and too much overtime.", "Theo phỏng vấn nghỉ việc, lý do chính là lương và tăng ca quá nhiều."]
    ]
  },
  ghiChu: [
    "Mô tả số liệu: increase/rise/go up – decrease/fall/drop – stay the same – peak. Thêm \"by\" cho mức thay đổi, \"from... to...\" cho hai mốc.",
    "Kỹ năng Excel trong CV nên nói bằng tên hàm cụ thể: VLOOKUP, SUMIFS, pivot tables. Nghe chuyên nghiệp hơn \"good at Excel\"."
  ]
}
);
