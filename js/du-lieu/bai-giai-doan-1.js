// GIAI ĐOẠN 1 (tuần 1–3): NỀN TẢNG – nói và viết về chính mình, công việc HR hằng ngày.
// Cấu trúc một bài:
//   tu:   [tiếng Anh, nghĩa tiếng Việt, câu ví dụ]
//   cau:  [câu mẫu, nghĩa]  – từ trong [ngoặc vuông] được dùng làm bài điền từ
//   hoiThoai: { boiCanh, loi: [[người nói, tiếng Anh, tiếng Việt], ...] }
//   ghiChu: mẹo, lưu ý (tiếng Việt)
//   viet: { de, mau } – bài tập viết có bài mẫu
window.BAI = window.BAI || [];
BAI.push(
{
  id: "b01", giaiDoan: 1, tuan: 1,
  ten: "Introducing yourself at work",
  tenVi: "Giới thiệu bản thân và vai trò HR",
  mucTieu: "Tự giới thiệu 30 giây khi gặp đồng nghiệp, sếp hoặc ứng viên.",
  tu: [
    ["HR & Admin Executive", "nhân viên hành chính – nhân sự", "I work as an HR & Admin Executive."],
    ["HR Generalist", "nhân viên nhân sự tổng hợp (làm nhiều mảng)", "As an HR Generalist, I handle many HR tasks."],
    ["be in charge of", "phụ trách", "I am in charge of recruitment and payroll."],
    ["be responsible for", "chịu trách nhiệm về", "I am responsible for employee records."],
    ["handle", "xử lý, đảm nhận", "I handle social insurance procedures."],
    ["department", "phòng, ban", "I work in the HR department."],
    ["report to", "báo cáo cho (cấp trên trực tiếp)", "I report to the HR Manager."],
    ["colleague", "đồng nghiệp", "Nice to meet you. I'm your new colleague."],
    ["background", "nền tảng, kinh nghiệm trước đây", "I have a background in manufacturing HR."],
    ["major in", "học chuyên ngành", "I majored in Human Resource Management."],
    ["experience", "kinh nghiệm", "I have nearly five years of experience in HR."],
    ["point of contact", "đầu mối liên hệ", "I'm your point of contact for HR questions."]
  ],
  cau: [
    ["Hi, I'm Linh. I [work] as an HR & Admin Executive.", "Chào, tôi là Linh. Tôi làm nhân viên hành chính – nhân sự."],
    ["I'm in [charge] of recruitment, payroll and social insurance.", "Tôi phụ trách tuyển dụng, tính lương và bảo hiểm xã hội."],
    ["I [report] to the HR Manager.", "Tôi báo cáo cho Trưởng phòng Nhân sự."],
    ["I have nearly five years of [experience] in HR.", "Tôi có gần 5 năm kinh nghiệm nhân sự."],
    ["If you have any HR questions, feel free to [contact] me.", "Nếu có câu hỏi về nhân sự, cứ liên hệ tôi."],
    ["Nice to [meet] you. Welcome to the team!", "Rất vui được gặp bạn. Chào mừng bạn vào đội!"]
  ],
  hoiThoai: {
    boiCanh: "Ngày đầu đi làm, bạn gặp quản lý sản xuất người Hàn Quốc.",
    loi: [
      ["Mr. Park", "Good morning. Are you new in HR?", "Chào buổi sáng. Bạn là nhân viên nhân sự mới à?"],
      ["Linh", "Yes. Good morning, Mr. Park. I'm Linh, the new HR & Admin Executive.", "Vâng. Chào anh Park. Tôi là Linh, nhân viên HCNS mới."],
      ["Mr. Park", "Nice to meet you. What will you be doing here?", "Rất vui gặp bạn. Bạn sẽ làm gì ở đây?"],
      ["Linh", "I'm in charge of recruitment, timekeeping and payroll. I also handle social insurance.", "Tôi phụ trách tuyển dụng, chấm công và tính lương. Tôi cũng làm bảo hiểm xã hội."],
      ["Mr. Park", "Good. We need ten more workers next month.", "Tốt. Tháng sau chúng tôi cần thêm 10 công nhân."],
      ["Linh", "No problem. Please send me a hiring request, and I will start right away.", "Không vấn đề. Anh gửi tôi phiếu đề nghị tuyển dụng, tôi sẽ bắt đầu ngay."],
      ["Mr. Park", "Great. Thank you, Linh.", "Tuyệt. Cảm ơn Linh."],
      ["Linh", "You're welcome. I'm your point of contact for any HR questions.", "Không có gì. Tôi là đầu mối cho mọi câu hỏi về nhân sự."]
    ]
  },
  ghiChu: [
    "Dùng \"I'm in charge of + danh từ/V-ing\" hoặc \"I'm responsible for + danh từ/V-ing\". Ví dụ: in charge of hiring workers.",
    "Người nước ngoài thường gọi theo họ: Mr. Park, Ms. Tanaka. Người Việt trong công ty nước ngoài thường dùng tên: Linh, Hoa.",
    "Không cần nói dài. Ba câu là đủ: tên + chức danh, việc chính, lời mời liên hệ."
  ],
  viet: {
    de: "Viết đoạn tự giới thiệu 4–5 câu để gửi vào nhóm chat công ty ngày đầu đi làm.",
    mau: "Hello everyone,\nMy name is Linh, and I'm the new HR & Admin Executive. I'm in charge of recruitment, payroll and social insurance. I have nearly five years of experience in HR at manufacturing and retail companies. If you have any questions about HR, feel free to contact me. I look forward to working with you all!"
  }
},
{
  id: "b02", giaiDoan: 1, tuan: 1,
  ten: "Talking about your work experience",
  tenVi: "Kể về kinh nghiệm làm việc (câu chuyện CV)",
  mucTieu: "Kể lại 3 công việc trong CV bằng thì quá khứ, có con số cụ thể.",
  tu: [
    ["recruit", "tuyển dụng", "I recruited workers for two factories."],
    ["hire", "tuyển, thuê (người)", "We hired 200 workers in one day."],
    ["high-volume recruitment", "tuyển dụng số lượng lớn", "I have strong experience in high-volume recruitment."],
    ["manage", "quản lý", "I managed records for 80 employees."],
    ["process", "xử lý (thủ tục, hồ sơ)", "I processed social insurance for new employees."],
    ["prepare", "chuẩn bị, lập", "I prepared monthly payroll for 150 workers."],
    ["coordinate with", "phối hợp với", "I coordinated with Accounting before payroll."],
    ["on time", "đúng hạn", "Salaries were always paid on time."],
    ["accuracy", "độ chính xác", "I double-checked data to improve accuracy."],
    ["achievement", "thành tích", "My biggest achievement was hiring 200 workers a day."],
    ["retail", "bán lẻ", "Seagull is a retail company."],
    ["manufacturing", "sản xuất", "Dreamtech is a manufacturing company with 10,000 employees."]
  ],
  cau: [
    ["I [worked] at Dreamtech Vietnam for one and a half years.", "Tôi làm ở Dreamtech Việt Nam một năm rưỡi."],
    ["I [recruited] an average of 50 workers per day.", "Tôi tuyển trung bình 50 công nhân mỗi ngày."],
    ["At peak season, we hired up to 200 [people] a day.", "Mùa cao điểm, chúng tôi tuyển tới 200 người một ngày."],
    ["I [prepared] monthly payroll for 150 employees.", "Tôi làm lương hằng tháng cho 150 nhân viên."],
    ["I [coordinated] with Accounting to reduce payroll errors.", "Tôi phối hợp với Kế toán để giảm sai sót tiền lương."],
    ["Most recently, I [was] an HR & Admin Executive at Seagull.", "Gần đây nhất, tôi là nhân viên HCNS ở Seagull."]
  ],
  hoiThoai: {
    boiCanh: "Nhà tuyển dụng hỏi về kinh nghiệm của bạn.",
    loi: [
      ["Recruiter", "Can you tell me about your work experience?", "Bạn kể về kinh nghiệm làm việc được không?"],
      ["Linh", "Sure. I started my career at Dreamtech Vietnam, a Korean manufacturing company with 10,000 employees.", "Vâng. Tôi bắt đầu sự nghiệp ở Dreamtech Việt Nam, công ty sản xuất Hàn Quốc 10.000 nhân viên."],
      ["Linh", "I was a Recruitment and Training Executive. I hired 50 workers a day on average, and up to 200 at peak season.", "Tôi là nhân viên Tuyển dụng & Đào tạo. Trung bình tôi tuyển 50 công nhân mỗi ngày, cao điểm tới 200."],
      ["Recruiter", "That's a lot! What did you do after that?", "Nhiều quá! Sau đó bạn làm gì?"],
      ["Linh", "Then I joined Ngan Son as an HR Executive. I did timekeeping, payroll and social insurance for 150 employees.", "Sau đó tôi vào Ngân Sơn làm nhân viên nhân sự. Tôi làm chấm công, lương và BHXH cho 150 người."],
      ["Linh", "Most recently, I worked at Seagull as an HR & Admin Executive. I handled both HR and administration.", "Gần nhất tôi làm ở Seagull, vị trí HCNS. Tôi làm cả nhân sự lẫn hành chính."],
      ["Recruiter", "So you have experience in almost every HR area.", "Vậy là bạn có kinh nghiệm gần như mọi mảng nhân sự."],
      ["Linh", "Yes, that's right. I can work as an HR Generalist.", "Vâng, đúng vậy. Tôi có thể làm nhân sự tổng hợp."]
    ]
  },
  ghiChu: [
    "Kể theo thời gian: started → then → most recently. Đây là cách người phỏng vấn dễ theo dõi nhất.",
    "Việc đã xong dùng quá khứ: worked, hired, prepared, handled. Việc đang làm dùng hiện tại: I work, I handle.",
    "Luôn có con số: 50 người/ngày, 150 nhân viên, 80 hồ sơ. Con số làm câu trả lời đáng tin hơn."
  ],
  viet: {
    de: "Viết 3 câu tiếng Anh tóm tắt công việc ở Ngân Sơn, mỗi câu có một động từ quá khứ.",
    mau: "At Ngan Son, I prepared monthly payroll for 150 employees. I declared social insurance through BKAV IVAN. I also recruited office staff and production workers."
  }
},
{
  id: "b03", giaiDoan: 1, tuan: 2,
  ten: "HR functions and job titles",
  tenVi: "Các mảng nhân sự và chức danh",
  mucTieu: "Gọi đúng tên các mảng HR, chức danh và sơ đồ tổ chức bằng tiếng Anh.",
  tu: [
    ["Talent Acquisition (TA)", "tuyển dụng (cách gọi hiện đại)", "Our TA team hires 30 people a month."],
    ["Compensation & Benefits (C&B)", "lương thưởng & phúc lợi", "She works in C&B and handles payroll."],
    ["Learning & Development (L&D)", "đào tạo & phát triển", "L&D organizes training for new managers."],
    ["Employee Relations (ER)", "quan hệ lao động", "ER deals with complaints and discipline."],
    ["HR Business Partner (HRBP)", "nhân sự đối tác (làm việc với từng khối)", "The HRBP supports the production division."],
    ["General Affairs (GA)", "hành chính tổng hợp (hay dùng ở công ty Hàn, Nhật)", "GA manages the canteen, buses and dormitory."],
    ["line manager", "quản lý trực tiếp", "Please ask your line manager to approve your leave."],
    ["headcount", "số lượng nhân sự (định biên)", "Our headcount is 350 people."],
    ["organization chart (org chart)", "sơ đồ tổ chức", "Please check the org chart to see who reports to whom."],
    ["supervisor", "tổ trưởng, giám sát", "Each line has one supervisor."],
    ["team leader", "trưởng nhóm", "The team leader trains new workers."],
    ["staff / employee / worker", "nhân viên / người lao động / công nhân", "We have 300 workers and 50 office staff."]
  ],
  cau: [
    ["The HR department has three main [functions]: recruitment, C&B and training.", "Phòng nhân sự có 3 mảng chính: tuyển dụng, C&B và đào tạo."],
    ["GA is in charge of the canteen, [dormitory] and shuttle buses.", "Hành chính phụ trách nhà ăn, ký túc xá và xe đưa đón."],
    ["Who is your [line] manager?", "Quản lý trực tiếp của bạn là ai?"],
    ["Our total [headcount] is 350 employees.", "Tổng số nhân sự của chúng tôi là 350 người."],
    ["The HR Manager reports [directly] to the General Director.", "Trưởng phòng nhân sự báo cáo trực tiếp cho Tổng giám đốc."],
    ["I work closely with the production [supervisors].", "Tôi làm việc sát với các tổ trưởng sản xuất."]
  ],
  hoiThoai: {
    boiCanh: "Một quản lý mới người Nhật hỏi bạn về cách tổ chức phòng HR.",
    loi: [
      ["Ms. Sato", "How is the HR department organized here?", "Phòng nhân sự ở đây tổ chức thế nào?"],
      ["Linh", "We have five people. The HR Manager leads the team and reports to the General Director.", "Chúng tôi có 5 người. Trưởng phòng dẫn dắt nhóm và báo cáo cho Tổng giám đốc."],
      ["Linh", "One person handles recruitment, one handles C&B, and two people work in General Affairs.", "Một người làm tuyển dụng, một người làm C&B, hai người làm hành chính."],
      ["Ms. Sato", "And what about you?", "Còn bạn thì sao?"],
      ["Linh", "I'm an HR Generalist, so I support recruitment and payroll, and I handle social insurance.", "Tôi là nhân sự tổng hợp nên hỗ trợ tuyển dụng, lương và làm BHXH."],
      ["Ms. Sato", "Who should I contact about the shuttle bus?", "Tôi nên liên hệ ai về xe đưa đón?"],
      ["Linh", "Please contact the GA team. I'll send you their names and phone numbers.", "Chị liên hệ nhóm hành chính. Tôi sẽ gửi tên và số điện thoại của họ."]
    ]
  },
  ghiChu: [
    "Công ty Hàn, Nhật hay dùng \"GA\" (General Affairs) cho hành chính. Công ty Âu – Mỹ hay dùng \"Admin\" hoặc \"Office Management\".",
    "\"Staff\" là danh từ tập hợp, không thêm s: 50 office staff. Muốn đếm từng người dùng \"employees\" hoặc \"staff members\".",
    "Chức danh tiếng Anh viết hoa: HR Manager, Recruitment Executive, C&B Specialist."
  ]
},
{
  id: "b04", giaiDoan: 1, tuan: 2,
  ten: "Office communication: phone and meetings",
  tenVi: "Giao tiếp văn phòng: điện thoại và họp",
  mucTieu: "Nghe – gọi điện, xin nhắc lại, xác nhận thông tin, phát biểu ngắn trong cuộc họp.",
  tu: [
    ["Could you repeat that?", "Bạn nhắc lại được không?", "Sorry, could you repeat that, please?"],
    ["Could you speak more slowly?", "Bạn nói chậm hơn được không?", "Could you speak more slowly? My English is still improving."],
    ["clarify", "làm rõ", "Can I clarify one point?"],
    ["confirm", "xác nhận", "Let me confirm the date: Monday, May 5th."],
    ["update", "cập nhật (thông tin mới)", "Here is a quick update on recruitment."],
    ["agenda", "chương trình họp", "The first item on the agenda is hiring."],
    ["deadline", "hạn chót", "The deadline for timesheets is the 25th."],
    ["follow up", "theo dõi tiếp, nhắc lại sau", "I'll follow up with the candidate tomorrow."],
    ["get back to you", "trả lời bạn sau", "Let me check and get back to you this afternoon."],
    ["action item", "việc cần làm sau họp", "My action item is to post the job ad."],
    ["minutes (of a meeting)", "biên bản họp", "I'll send the meeting minutes by email."],
    ["extension", "số máy lẻ", "Please call me at extension 105."]
  ],
  cau: [
    ["Sorry, could you [repeat] that, please?", "Xin lỗi, bạn nhắc lại được không?"],
    ["Let me [check] and get back to you.", "Để tôi kiểm tra rồi trả lời bạn."],
    ["Just to [confirm], the interview is at 9 a.m. on Monday.", "Để xác nhận, buổi phỏng vấn lúc 9 giờ sáng thứ Hai."],
    ["Here is a quick [update] on recruitment.", "Đây là cập nhật nhanh về tuyển dụng."],
    ["I'll [send] you the details by email.", "Tôi sẽ gửi bạn chi tiết qua email."],
    ["Do you mean we need ten more [workers]?", "Ý anh là chúng ta cần thêm 10 công nhân?"]
  ],
  hoiThoai: {
    boiCanh: "Cuộc họp giao ban HR hằng tuần, sếp người Mỹ hỏi tình hình tuyển dụng.",
    loi: [
      ["Mr. Brown", "Linh, can you give us an update on recruitment?", "Linh, cập nhật tình hình tuyển dụng được không?"],
      ["Linh", "Sure. This week we hired 25 workers. We still need 15 more for Line 3.", "Vâng. Tuần này chúng ta tuyển được 25 công nhân. Còn cần thêm 15 cho Line 3."],
      ["Mr. Brown", "What's the main problem?", "Vấn đề chính là gì?"],
      ["Linh", "Sorry, could you repeat the question?", "Xin lỗi, anh nhắc lại câu hỏi được không?"],
      ["Mr. Brown", "Why is it hard to find people for Line 3?", "Sao khó tìm người cho Line 3?"],
      ["Linh", "Line 3 works night shifts, so fewer candidates apply. I plan to visit two vocational schools next week.", "Line 3 làm ca đêm nên ít ứng viên nộp. Tôi định đến 2 trường nghề tuần sau."],
      ["Mr. Brown", "Good idea. Please send me the plan.", "Ý hay. Gửi tôi kế hoạch nhé."],
      ["Linh", "Sure. I'll send it by Friday.", "Vâng. Tôi sẽ gửi trước thứ Sáu."]
    ]
  },
  ghiChu: [
    "Không nghe kịp thì cứ hỏi lại, rất bình thường ở công ty nước ngoài. Đừng đoán rồi trả lời sai.",
    "Sau cuộc gọi quan trọng, gửi email tóm tắt: \"As discussed on the phone, ...\". Vừa chắc thông tin vừa có bằng chứng bằng văn bản.",
    "Báo cáo trong họp theo công thức: kết quả → vấn đề → kế hoạch."
  ]
},
{
  id: "b05", giaiDoan: 1, tuan: 3,
  ten: "Writing professional emails",
  tenVi: "Viết email công việc",
  mucTieu: "Viết email ngắn, lịch sự, đúng cấu trúc: chào – mục đích – chi tiết – hành động – kết.",
  tu: [
    ["subject line", "tiêu đề email", "Write a clear subject line, e.g. 'Interview schedule – May 5'."],
    ["Dear ...", "Kính gửi ... (trang trọng)", "Dear Mr. Kim,"],
    ["I'm writing to ...", "Tôi viết email này để ...", "I'm writing to inform you about the new policy."],
    ["Please find attached ...", "Vui lòng xem tệp đính kèm ...", "Please find attached the payroll report."],
    ["attachment", "tệp đính kèm", "The attachment is a PDF file."],
    ["inform", "thông báo", "We would like to inform you that ..."],
    ["kindly", "vui lòng (lịch sự)", "Kindly submit your documents by Friday."],
    ["at your earliest convenience", "sớm nhất khi bạn có thể", "Please reply at your earliest convenience."],
    ["Should you have any questions, ...", "Nếu có câu hỏi gì, ...", "Should you have any questions, please let me know."],
    ["Best regards", "Trân trọng (câu kết)", "Best regards, Linh"],
    ["cc", "gửi đồng thời (người được biết)", "I cc'd the HR Manager on this email."],
    ["reminder", "lời nhắc", "This is a friendly reminder about the training tomorrow."]
  ],
  cau: [
    ["I'm [writing] to confirm your interview schedule.", "Tôi viết email để xác nhận lịch phỏng vấn của bạn."],
    ["Please find [attached] the monthly HR report.", "Vui lòng xem báo cáo nhân sự tháng đính kèm."],
    ["Kindly [submit] your timesheet by the 25th.", "Vui lòng nộp bảng chấm công trước ngày 25."],
    ["This is a friendly [reminder] about tomorrow's training.", "Đây là lời nhắc về buổi đào tạo ngày mai."],
    ["Should you have any [questions], please let me know.", "Nếu có câu hỏi gì, xin cho tôi biết."],
    ["Thank you for your [cooperation].", "Cảm ơn sự hợp tác của bạn."]
  ],
  hoiThoai: {
    boiCanh: "Cấu trúc một email chuẩn (đọc từng dòng).",
    loi: [
      ["Subject", "Reminder: Timesheet submission by May 25", "Tiêu đề: Nhắc nộp bảng chấm công trước 25/5"],
      ["Greeting", "Dear Team Leaders,", "Kính gửi các trưởng nhóm,"],
      ["Purpose", "I'm writing to remind you about the timesheet deadline.", "Tôi viết để nhắc hạn nộp bảng chấm công."],
      ["Details", "Please check your team's overtime and leave, then submit the timesheet by May 25.", "Vui lòng kiểm tra tăng ca, nghỉ phép của nhóm rồi nộp trước 25/5."],
      ["Action", "Late timesheets may delay salary payment.", "Nộp muộn có thể làm chậm trả lương."],
      ["Closing", "Should you have any questions, please let me know. Thank you for your cooperation.", "Nếu có câu hỏi, xin cho tôi biết. Cảm ơn sự hợp tác."],
      ["Sign-off", "Best regards, Linh – HR Department", "Trân trọng, Linh – Phòng Nhân sự"]
    ]
  },
  ghiChu: [
    "Email công việc nên ngắn: 3–6 câu. Mỗi đoạn một ý.",
    "Tiêu đề phải nói rõ việc gì và hạn khi nào. Người nước ngoài đọc tiêu đề trước khi mở email.",
    "Mở trang Mẫu văn bản để có sẵn hơn 10 mẫu email HR, điền thông tin là dùng được."
  ],
  viet: {
    de: "Viết email gửi cả công ty thông báo buổi khám sức khỏe định kỳ vào thứ Bảy 14/6, 7:30 sáng, tại nhà ăn. Nhớ dặn nhịn ăn sáng.",
    mau: "Subject: Annual health check-up – Saturday, June 14\n\nDear all,\n\nI'm writing to inform you about our annual health check-up.\n\nDate: Saturday, June 14\nTime: 7:30 a.m.\nPlace: Canteen\n\nPlease do not eat breakfast before the check-up. Kindly bring your employee ID card.\n\nShould you have any questions, please let me know.\n\nBest regards,\nLinh\nHR Department"
  },
  mau: ["thong-bao-chung"]
},
{
  id: "b06", giaiDoan: 1, tuan: 3,
  ten: "Numbers, dates and money in HR",
  tenVi: "Con số, ngày tháng, tiền lương",
  mucTieu: "Đọc đúng số tiền, phần trăm, ngày tháng – thứ không được nói sai trong HR.",
  tu: [
    ["percent (%)", "phần trăm", "The employee pays 8 percent for social insurance."],
    ["million", "triệu", "Her basic salary is 9 million dong."],
    ["gross salary", "lương gộp (trước thuế, bảo hiểm)", "Gross salary is 12 million dong a month."],
    ["net salary / take-home pay", "lương thực nhận", "After deductions, her net salary is 10.7 million."],
    ["deduction", "khoản khấu trừ", "Deductions include insurance and income tax."],
    ["increase / decrease", "tăng / giảm", "Headcount increased by 5 percent."],
    ["on average", "trung bình", "On average, we hire 50 workers a day."],
    ["per month / a month", "mỗi tháng", "We pay salaries once a month."],
    ["fiscal year", "năm tài chính", "Our fiscal year starts in April."],
    ["quarter (Q1, Q2...)", "quý", "PIT is reported every quarter."],
    ["in total", "tổng cộng", "In total, 120 people joined in Q1."],
    ["approximately", "khoảng, xấp xỉ", "Approximately 30 percent of workers live in the dormitory."]
  ],
  cau: [
    ["Her gross [salary] is twelve million dong a month.", "Lương gộp của cô ấy là 12 triệu đồng/tháng."],
    ["The employee pays ten point five [percent] for insurance.", "Người lao động đóng 10,5% bảo hiểm."],
    ["Salary is paid on the tenth of every [month].", "Lương trả vào ngày 10 hằng tháng."],
    ["Turnover [decreased] from 8 to 5 percent.", "Tỷ lệ nghỉ việc giảm từ 8% xuống 5%."],
    ["On [average], we hire fifty workers a day.", "Trung bình chúng tôi tuyển 50 công nhân một ngày."],
    ["In [total], 120 people joined in the first quarter.", "Tổng cộng 120 người vào làm trong quý 1."]
  ],
  hoiThoai: {
    boiCanh: "Giám đốc tài chính người Đài Loan hỏi chi phí bảo hiểm của một nhân viên.",
    loi: [
      ["Mr. Chen", "How much does the company pay for insurance for each employee?", "Công ty đóng bảo hiểm bao nhiêu cho mỗi nhân viên?"],
      ["Linh", "The company pays 21.5 percent of the insurance contribution salary.", "Công ty đóng 21,5% lương đóng bảo hiểm."],
      ["Mr. Chen", "And the employee?", "Còn người lao động?"],
      ["Linh", "The employee pays 10.5 percent. That's 8 percent for social insurance, 1.5 for health insurance and 1 for unemployment insurance.", "Người lao động đóng 10,5%: 8% BHXH, 1,5% BHYT, 1% BHTN."],
      ["Mr. Chen", "So for a salary of 10 million, the company pays...?", "Vậy lương 10 triệu thì công ty đóng...?"],
      ["Linh", "Two million one hundred fifty thousand dong a month.", "Hai triệu một trăm năm mươi nghìn đồng mỗi tháng."],
      ["Mr. Chen", "Thank you. Very clear.", "Cảm ơn. Rất rõ ràng."]
    ]
  },
  ghiChu: [
    "Đọc tiền: 12,500,000 = twelve million five hundred thousand. Tiếng Anh dùng dấu phẩy ngăn hàng nghìn, dấu chấm cho thập phân (10.5%). Tiếng Việt ngược lại.",
    "Ngày tháng: kiểu Mỹ viết May 5, 2026; kiểu Anh viết 5 May 2026. Đọc là \"May fifth\". Tránh viết 05/06 vì người Mỹ hiểu là 6 tháng 5.",
    "Tỷ lệ đóng bảo hiểm trong bài là mức chung theo luật hiện hành. Luôn kiểm tra lại quy định mới nhất trước khi trả lời chính thức."
  ]
}
);
