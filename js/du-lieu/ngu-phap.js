// NHÁNH NGỮ PHÁP CÔNG SỞ – 12 bài, mỗi bài gắn với một việc HR cụ thể.
//   dungKhi: khi nào dùng (tiếng Việt) · congThuc: công thức
//   viDu: [tiếng Anh, tiếng Việt]
//   loiSai: [câu sai, câu đúng, giải thích]
//   baiTap: { loai: "chon", de: "câu có ___", pa: [...], dung: số thứ tự, giai: "giải thích" }
//           { loai: "sap", cau: "câu đúng", vi: "nghĩa" }            – sắp xếp các từ thành câu
//           { loai: "dung", pa: [3 câu], dung: số thứ tự, giai }     – chọn câu đúng
//   noi: [đề luyện nói (tiếng Việt), câu trả lời mẫu]
//   tuan: nên học cùng tuần nào của lộ trình
window.NGU_PHAP = [
{
  id: "ng01", tuan: 1,
  ten: "Present simple", tenVi: "Hiện tại đơn – nói về công việc hằng ngày",
  dungKhi: "Dùng cho việc lặp lại, thói quen, quy định cố định: việc bạn làm mỗi ngày, mỗi tháng; lịch trả lương; giờ làm việc.",
  congThuc: ["I / You / We / They + động từ nguyên mẫu: I handle payroll.", "He / She / It + động từ thêm -s/-es: She handles payroll.", "Phủ định: don't / doesn't + nguyên mẫu: He doesn't work on Sundays.", "Câu hỏi: Do / Does + chủ ngữ + nguyên mẫu?: Does she work on Saturdays?"],
  viDu: [
    ["I prepare the payroll every month.", "Tôi làm bảng lương hằng tháng."],
    ["The company pays salaries on the 10th.", "Công ty trả lương vào ngày 10."],
    ["Our office opens at 8 a.m.", "Văn phòng mở cửa lúc 8 giờ sáng."],
    ["She handles social insurance for 300 employees.", "Cô ấy làm BHXH cho 300 nhân viên."],
    ["Workers don't work on Sundays.", "Công nhân không làm Chủ nhật."],
    ["Does the shuttle bus stop at Que Vo?", "Xe đưa đón có dừng ở Quế Võ không?"],
    ["How often do you update employee records?", "Bạn cập nhật hồ sơ nhân viên bao lâu một lần?"]
  ],
  loiSai: [
    ["She prepare the payroll.", "She prepares the payroll.", "Chủ ngữ He/She/It hoặc một người/một vật: động từ phải thêm -s."],
    ["He don't work on Saturday.", "He doesn't work on Saturday.", "He/She/It dùng doesn't, không dùng don't."],
    ["Does she works here?", "Does she work here?", "Đã có does thì động từ trở về nguyên mẫu, không thêm -s."]
  ],
  baiTap: [
    { loai: "chon", de: "She ___ the timesheets every Friday.", pa: ["check", "checks", "checking"], dung: 1, giai: "She → động từ thêm -s: checks." },
    { loai: "chon", de: "We ___ salaries by bank transfer.", pa: ["pay", "pays", "paid"], dung: 0, giai: "We → nguyên mẫu: pay. Đây là quy định cố định nên dùng hiện tại đơn." },
    { loai: "chon", de: "The HR Manager ___ approve leave requests. Line managers do.", pa: ["don't", "doesn't", "isn't"], dung: 1, giai: "The HR Manager = he/she → doesn't + nguyên mẫu." },
    { loai: "chon", de: "___ the company provide lunch?", pa: ["Do", "Does", "Is"], dung: 1, giai: "The company = it → Does." },
    { loai: "chon", de: "How many employees ___ in the warehouse?", pa: ["work", "works", "working"], dung: 0, giai: "Chủ ngữ là \"employees\" (số nhiều) → work." },
    { loai: "sap", cau: "I handle recruitment and payroll", vi: "Tôi phụ trách tuyển dụng và tính lương" },
    { loai: "sap", cau: "Salary is paid on the 10th of every month", vi: "Lương được trả vào ngày 10 hằng tháng" },
    { loai: "dung", pa: ["My manager speak Korean.", "My manager speaks Korean.", "My manager speaking Korean."], dung: 1, giai: "My manager = he/she → speaks." },
    { loai: "dung", pa: ["Do you work on Saturdays?", "Are you work on Saturdays?", "Does you work on Saturdays?"], dung: 0, giai: "Câu hỏi với động từ thường: Do + you + nguyên mẫu." },
    { loai: "dung", pa: ["She doesn't works here.", "She don't work here.", "She doesn't work here."], dung: 2, giai: "doesn't + nguyên mẫu (work)." }
  ],
  noi: [
    ["Kể 3 việc bạn làm hằng tháng ở vị trí HR.", "Every month, I collect timesheets from all departments. I calculate overtime and prepare the payroll. I also declare social insurance increases and decreases."],
    ["Giới thiệu giờ làm việc và lịch trả lương của công ty cho nhân viên mới.", "We work from 8 a.m. to 5 p.m., Monday to Friday. Lunch break is from 12 to 1. The company pays salaries on the 10th of every month by bank transfer."]
  ]
},
{
  id: "ng02", tuan: 2,
  ten: "Present continuous", tenVi: "Hiện tại tiếp diễn – báo cáo việc đang làm",
  dungKhi: "Dùng cho việc đang diễn ra lúc nói hoặc trong giai đoạn này (tuần này, tháng này): báo cáo tiến độ tuyển dụng, việc đang xử lý.",
  congThuc: ["am / is / are + V-ing: We are hiring 20 workers this week.", "Phủ định: am / is / are + not + V-ing: She isn't working today.", "Câu hỏi: Am / Is / Are + chủ ngữ + V-ing?: Are you preparing the report?"],
  viDu: [
    ["We are hiring 20 workers for Line 3 this week.", "Tuần này chúng tôi đang tuyển 20 công nhân cho Line 3."],
    ["I'm preparing the payroll right now.", "Tôi đang làm bảng lương ngay lúc này."],
    ["Ms. Hoa is on maternity leave, so she isn't working this month.", "Chị Hoa đang nghỉ thai sản nên tháng này không đi làm."],
    ["Are you still looking for a forklift driver?", "Bạn còn đang tìm lái xe nâng không?"],
    ["Turnover is increasing after Tet.", "Tỷ lệ nghỉ việc đang tăng sau Tết."],
    ["I'm checking the candidate's documents. I'll call you back in ten minutes.", "Tôi đang kiểm tra hồ sơ ứng viên. 10 phút nữa tôi gọi lại."]
  ],
  loiSai: [
    ["We hiring 20 workers.", "We are hiring 20 workers.", "Thiếu am/is/are trước V-ing."],
    ["I am prepare the report.", "I am preparing the report.", "Sau am/is/are phải là V-ing."],
    ["I am knowing the answer.", "I know the answer.", "Know, like, want, need, understand thường không dùng tiếp diễn."]
  ],
  baiTap: [
    { loai: "chon", de: "Please wait. I ___ the contract now.", pa: ["print", "am printing", "printed"], dung: 1, giai: "\"now\" → việc đang diễn ra: am printing." },
    { loai: "chon", de: "We ___ more workers because orders are increasing.", pa: ["are needing", "need", "needs"], dung: 1, giai: "need là động từ chỉ trạng thái, không dùng tiếp diễn." },
    { loai: "chon", de: "The recruitment team ___ at a job fair today.", pa: ["is working", "are work", "work"], dung: 0, giai: "\"today\" + đang diễn ra: is working." },
    { loai: "chon", de: "___ you still waiting for the SI book?", pa: ["Do", "Are", "Is"], dung: 1, giai: "you + V-ing → Are you ...ing?" },
    { loai: "sap", cau: "We are hiring ten workers this week", vi: "Tuần này chúng tôi đang tuyển 10 công nhân" },
    { loai: "sap", cau: "I am checking the timesheets now", vi: "Tôi đang kiểm tra bảng chấm công" },
    { loai: "dung", pa: ["She is work in the warehouse this month.", "She is working in the warehouse this month.", "She working in the warehouse this month."], dung: 1, giai: "is + V-ing." },
    { loai: "dung", pa: ["I am understanding the policy.", "I understanding the policy.", "I understand the policy."], dung: 2, giai: "understand không dùng tiếp diễn." },
    { loai: "dung", pa: ["Turnover is decreasing this quarter.", "Turnover decreasing this quarter.", "Turnover are decreasing this quarter."], dung: 0, giai: "Turnover = it → is decreasing." }
  ],
  noi: [
    ["Báo cáo cho sếp: tuần này bạn đang làm những việc gì?", "This week, I'm hiring 15 workers for the warehouse. I'm also preparing the payroll for May, and I'm checking the social insurance records of new employees."],
    ["Một đồng nghiệp gọi điện, bạn đang bận. Trả lời ngắn.", "Sorry, I'm in a meeting right now. Can I call you back in 30 minutes?"]
  ]
},
{
  id: "ng03", tuan: 1,
  ten: "Past simple", tenVi: "Quá khứ đơn – kể kinh nghiệm và việc đã xảy ra",
  dungKhi: "Dùng cho việc đã xong trong quá khứ, có thời điểm rõ (yesterday, last month, in 2022, at Dreamtech). Rất quan trọng khi phỏng vấn: kể kinh nghiệm.",
  congThuc: ["Động từ có quy tắc: thêm -ed: hire → hired, prepare → prepared.", "Bất quy tắc (hay gặp trong HR): send → sent, pay → paid, make → made, write → wrote, take → took, give → gave, meet → met, leave → left, begin → began, find → found, do → did.", "Phủ định: didn't + nguyên mẫu: I didn't receive the email.", "Câu hỏi: Did + chủ ngữ + nguyên mẫu?: Did you send the offer letter?"],
  viDu: [
    ["I worked at Dreamtech Vietnam from 2021 to 2023.", "Tôi làm ở Dreamtech Việt Nam từ 2021 đến 2023."],
    ["We hired 200 workers in one day.", "Chúng tôi tuyển 200 công nhân trong một ngày."],
    ["I sent the offer letter yesterday.", "Hôm qua tôi đã gửi thư mời nhận việc."],
    ["The company paid the Tet bonus last week.", "Tuần trước công ty đã trả thưởng Tết."],
    ["She left the company in March.", "Cô ấy nghỉ việc hồi tháng 3."],
    ["I didn't receive your timesheet.", "Tôi chưa nhận được bảng chấm công của bạn."],
    ["Did the candidate accept the offer?", "Ứng viên có nhận lời mời không?"]
  ],
  loiSai: [
    ["Last year I recruit 500 workers.", "Last year I recruited 500 workers.", "Có \"last year\" → quá khứ: recruited."],
    ["I didn't sent the email.", "I didn't send the email.", "didn't + nguyên mẫu."],
    ["Yesterday the candidate leaved early.", "Yesterday the candidate left early.", "leave là động từ bất quy tắc: left."]
  ],
  baiTap: [
    { loai: "chon", de: "Last month, we ___ 35 new employees.", pa: ["hire", "hired", "hiring"], dung: 1, giai: "last month → quá khứ: hired." },
    { loai: "chon", de: "I ___ the contract to her yesterday.", pa: ["send", "sended", "sent"], dung: 2, giai: "send → sent (bất quy tắc)." },
    { loai: "chon", de: "The company ___ the 13th-month salary in January.", pa: ["paid", "payed", "pay"], dung: 0, giai: "pay → paid." },
    { loai: "chon", de: "___ you meet the new Production Manager?", pa: ["Do", "Did", "Was"], dung: 1, giai: "Hỏi về việc đã xảy ra: Did + nguyên mẫu." },
    { loai: "chon", de: "He didn't ___ to the interview.", pa: ["came", "come", "comes"], dung: 1, giai: "didn't + nguyên mẫu: come." },
    { loai: "chon", de: "At Ngan Son, I ___ payroll for 150 employees.", pa: ["do", "did", "done"], dung: 1, giai: "Kể kinh nghiệm cũ → did." },
    { loai: "sap", cau: "I worked as an HR Executive at Ngan Son", vi: "Tôi làm nhân viên nhân sự ở Ngân Sơn" },
    { loai: "sap", cau: "We hired 200 workers in one day", vi: "Chúng tôi tuyển 200 công nhân trong một ngày" },
    { loai: "dung", pa: ["She leaved the company last month.", "She left the company last month.", "She leaves the company last month."], dung: 1, giai: "leave → left." },
    { loai: "dung", pa: ["Did you received my email?", "Did you receive my email?", "Do you received my email?"], dung: 1, giai: "Did + nguyên mẫu." }
  ],
  noi: [
    ["Kể ngắn về công việc ở Dreamtech (3–4 câu, quá khứ đơn).", "At Dreamtech, I was a Recruitment and Training Executive. I recruited about 50 workers a day. At peak season, we hired up to 200 people a day. I also gave orientation to new workers."],
    ["Kể một việc bạn đã làm tuần trước.", "Last week, I interviewed ten candidates and sent three offer letters. I also submitted the social insurance declaration on time."]
  ]
},
{
  id: "ng04", tuan: 4,
  ten: "Present perfect", tenVi: "Hiện tại hoàn thành – cập nhật tiến độ, kết quả",
  dungKhi: "Dùng khi báo kết quả liên quan đến bây giờ, không nói thời điểm cụ thể: đã làm xong chưa, đã gửi chưa, đã bao lâu. Hay đi với already, yet, just, since, for.",
  congThuc: ["have / has + V3 (quá khứ phân từ): I have sent the email.", "just = vừa mới · already = đã rồi (câu khẳng định) · yet = chưa (câu phủ định, câu hỏi).", "for + khoảng thời gian (for 5 years) · since + mốc thời gian (since 2021).", "Có thời điểm cụ thể (yesterday, last week) → dùng quá khứ đơn, không dùng present perfect."],
  viDu: [
    ["I have already sent the offer letter.", "Tôi đã gửi thư mời nhận việc rồi."],
    ["Have you received the timesheets yet?", "Bạn đã nhận được bảng chấm công chưa?"],
    ["We haven't found a suitable candidate yet.", "Chúng tôi vẫn chưa tìm được ứng viên phù hợp."],
    ["She has just submitted her resignation letter.", "Cô ấy vừa nộp đơn nghỉ việc."],
    ["I have worked in HR for nearly five years.", "Tôi đã làm nhân sự gần 5 năm."],
    ["He has been with the company since 2019.", "Anh ấy làm ở công ty từ năm 2019."],
    ["Headcount has increased by 20 people.", "Số nhân sự đã tăng thêm 20 người."]
  ],
  loiSai: [
    ["I have sent the email yesterday.", "I sent the email yesterday.", "Có \"yesterday\" → quá khứ đơn."],
    ["I work in HR since 2021.", "I have worked in HR since 2021.", "Việc bắt đầu trong quá khứ, còn tiếp tục đến nay → present perfect."],
    ["She has finish the report.", "She has finished the report.", "has + V3: finished."]
  ],
  baiTap: [
    { loai: "chon", de: "I ___ already signed the contract.", pa: ["has", "have", "am"], dung: 1, giai: "I → have + V3." },
    { loai: "chon", de: "Has the candidate replied ___?", pa: ["already", "yet", "just"], dung: 1, giai: "Câu hỏi → yet." },
    { loai: "chon", de: "I have worked here ___ three years.", pa: ["since", "for", "in"], dung: 1, giai: "Khoảng thời gian → for." },
    { loai: "chon", de: "She has been our accountant ___ 2020.", pa: ["for", "since", "from"], dung: 1, giai: "Mốc thời gian → since." },
    { loai: "chon", de: "We ___ the payroll last Friday.", pa: ["have closed", "closed", "close"], dung: 1, giai: "last Friday là thời điểm cụ thể → quá khứ đơn." },
    { loai: "chon", de: "The manager has ___ approved your leave.", pa: ["just", "yet", "since"], dung: 0, giai: "just = vừa mới, đứng giữa has và V3." },
    { loai: "sap", cau: "I have already sent the offer letter", vi: "Tôi đã gửi thư mời nhận việc rồi" },
    { loai: "sap", cau: "Have you received the timesheets yet", vi: "Bạn đã nhận được bảng chấm công chưa" },
    { loai: "dung", pa: ["I have met him last week.", "I met him last week.", "I have meet him last week."], dung: 1, giai: "last week → quá khứ đơn." },
    { loai: "dung", pa: ["We haven't received his documents yet.", "We didn't received his documents yet.", "We haven't receive his documents yet."], dung: 0, giai: "haven't + V3 (received) + yet." }
  ],
  noi: [
    ["Sếp hỏi tiến độ tuyển dụng. Báo cáo bằng present perfect.", "So far, we have received 80 applications. I have interviewed 20 candidates, and we have hired 12 workers. We haven't found a forklift driver yet."],
    ["Trả lời: How long have you worked in HR?", "I have worked in HR for nearly five years, since 2021."]
  ]
},
{
  id: "ng05", tuan: 2,
  ten: "Future: will and be going to", tenVi: "Tương lai – hứa hẹn và kế hoạch",
  dungKhi: "will: quyết định ngay lúc nói, lời hứa, đề nghị giúp (I'll send it today). be going to: kế hoạch đã định trước (We're going to open a new factory). Hiện tại tiếp diễn cũng dùng cho lịch hẹn đã chốt.",
  congThuc: ["will + nguyên mẫu: I'll call the candidate.", "won't = will not: It won't take long.", "am / is / are going to + nguyên mẫu: We are going to hire 50 workers next month.", "Lịch đã chốt: I'm meeting the candidate at 9 tomorrow."],
  viDu: [
    ["I'll send you the report by Friday.", "Tôi sẽ gửi anh báo cáo trước thứ Sáu."],
    ["Don't worry. I'll check your payslip right away.", "Đừng lo. Tôi kiểm tra phiếu lương cho bạn ngay."],
    ["We're going to hire 50 workers for the new line next month.", "Tháng sau chúng tôi sẽ tuyển 50 công nhân cho line mới."],
    ["The new policy will take effect on July 1.", "Chính sách mới có hiệu lực từ 1/7."],
    ["I'm meeting the Production Manager at 2 p.m.", "2 giờ chiều tôi gặp Trưởng phòng sản xuất."],
    ["It won't happen again.", "Việc này sẽ không lặp lại."]
  ],
  loiSai: [
    ["I will to send the email.", "I will send the email.", "will + nguyên mẫu, không có to."],
    ["We going to hire more staff.", "We are going to hire more staff.", "Thiếu are."],
    ["I send it tomorrow.", "I'll send it tomorrow.", "Lời hứa về tương lai → will."]
  ],
  baiTap: [
    { loai: "chon", de: "The phone is ringing. I ___ answer it.", pa: ["will", "am going", "going to"], dung: 0, giai: "Quyết định ngay lúc nói → will." },
    { loai: "chon", de: "We ___ to open a second factory next year. It's in the plan.", pa: ["will", "are going", "go"], dung: 1, giai: "Kế hoạch đã định → are going to." },
    { loai: "chon", de: "I will ___ the contract to you this afternoon.", pa: ["send", "to send", "sending"], dung: 0, giai: "will + nguyên mẫu." },
    { loai: "chon", de: "Sorry for the mistake. It ___ happen again.", pa: ["doesn't", "won't", "isn't"], dung: 1, giai: "Lời hứa → won't." },
    { loai: "sap", cau: "I will send you the report by Friday", vi: "Tôi sẽ gửi báo cáo trước thứ Sáu" },
    { loai: "sap", cau: "We are going to hire more workers next month", vi: "Tháng sau chúng tôi sẽ tuyển thêm công nhân" },
    { loai: "dung", pa: ["I will to call him later.", "I will call him later.", "I will calling him later."], dung: 1, giai: "will + nguyên mẫu." },
    { loai: "dung", pa: ["The training is going start at 9.", "The training going to start at 9.", "The training is going to start at 9."], dung: 2, giai: "is going to + nguyên mẫu." }
  ],
  noi: [
    ["Nhân viên báo lương bị thiếu. Hứa sẽ xử lý.", "I'm sorry about that. I'll check your timesheet today, and I'll let you know by tomorrow morning. If it's our mistake, we'll pay the missing amount in the next payroll."],
    ["Nói kế hoạch tuyển dụng tháng sau.", "Next month, we're going to hire 30 workers for the new line. I'm going to visit two vocational schools and post ads in Facebook groups."]
  ]
},
{
  id: "ng06", tuan: 3,
  ten: "Asking questions", tenVi: "Đặt câu hỏi – hỏi thông tin rõ ràng, lịch sự",
  dungKhi: "HR hỏi rất nhiều: hỏi ứng viên, hỏi quản lý về nhu cầu tuyển, hỏi nhân viên về sự việc. Cần hỏi đúng ngữ pháp và lịch sự với cấp trên, người nước ngoài.",
  congThuc: ["Từ để hỏi + trợ động từ + chủ ngữ + động từ: When did you start? / How many people do you need?", "What / When / Where / Who / Why / How / How many / How much / How long / Which.", "Hỏi lịch sự (câu gián tiếp): Could you tell me + từ để hỏi + chủ ngữ + động từ? → Could you tell me when you can start? (không đảo ngữ).", "Câu hỏi đuôi xác nhận: The interview is at 9, isn't it?"],
  viDu: [
    ["How many workers do you need, and when?", "Anh cần bao nhiêu công nhân, và khi nào?"],
    ["Why did you leave your last job?", "Vì sao bạn nghỉ công việc trước?"],
    ["How long is your notice period?", "Thời gian báo trước của bạn bao lâu?"],
    ["Who approved this overtime?", "Ai đã duyệt giờ tăng ca này?"],
    ["Could you tell me when you can start?", "Bạn cho tôi biết khi nào bạn có thể bắt đầu?"],
    ["Do you know where the training room is?", "Bạn có biết phòng đào tạo ở đâu không?"],
    ["The meeting is at 2 p.m., isn't it?", "Cuộc họp lúc 2 giờ chiều, phải không?"]
  ],
  loiSai: [
    ["How many workers you need?", "How many workers do you need?", "Thiếu trợ động từ do."],
    ["Could you tell me when can you start?", "Could you tell me when you can start?", "Câu hỏi gián tiếp không đảo: you can."],
    ["Why you left your job?", "Why did you leave your job?", "Quá khứ: Why did + chủ ngữ + nguyên mẫu."]
  ],
  baiTap: [
    { loai: "chon", de: "How long ___ you worked here?", pa: ["do", "have", "are"], dung: 1, giai: "How long have you worked...? (present perfect)" },
    { loai: "chon", de: "___ is your expected salary?", pa: ["How", "What", "Which"], dung: 1, giai: "What is your expected salary?" },
    { loai: "chon", de: "Could you tell me where ___?", pa: ["is the HR office", "the HR office is", "does the HR office"], dung: 1, giai: "Câu hỏi gián tiếp: chủ ngữ + động từ (the HR office is)." },
    { loai: "chon", de: "When ___ she join the company?", pa: ["did", "was", "has"], dung: 0, giai: "Quá khứ: When did she join...?" },
    { loai: "chon", de: "___ much is the lunch allowance?", pa: ["What", "How", "Which"], dung: 1, giai: "How much (tiền)." },
    { loai: "sap", cau: "How many people do you need", vi: "Anh cần bao nhiêu người" },
    { loai: "sap", cau: "Could you tell me when you can start", vi: "Bạn cho tôi biết khi nào bạn bắt đầu được" },
    { loai: "dung", pa: ["Where you worked before?", "Where did you work before?", "Where did you worked before?"], dung: 1, giai: "Where did + chủ ngữ + nguyên mẫu." },
    { loai: "dung", pa: ["Do you know what time does the bus leave?", "Do you know what time the bus leaves?", "Do you know what time leaves the bus?"], dung: 1, giai: "Câu hỏi gián tiếp không đảo ngữ." }
  ],
  noi: [
    ["Quản lý xin thêm người. Hỏi 4 câu để nắm nhu cầu tuyển.", "How many people do you need? Which positions are they for? Is this a new position or a replacement? When do you need them to start?"],
    ["Hỏi ứng viên một cách lịch sự về lương mong muốn và ngày bắt đầu.", "Could you tell me your expected salary? And when would you be available to start?"]
  ]
},
{
  id: "ng07", tuan: 3,
  ten: "Modal verbs and polite requests", tenVi: "Động từ khuyết thiếu – nhờ việc lịch sự, nói quy định",
  dungKhi: "Nhờ người khác, xin phép, khuyên, và nói quy định bắt buộc. Người nước ngoài rất để ý mức độ lịch sự: \"Send me the file\" nghe như ra lệnh, nên nói \"Could you send me the file?\".",
  congThuc: ["Nhờ lịch sự: Could you / Would you + nguyên mẫu? · Would you mind + V-ing?", "Xin phép: May I / Could I + nguyên mẫu?", "Khuyên: should / shouldn't.", "Bắt buộc: must (quy định, luật) · have to (cần phải) · don't have to (không bắt buộc) · mustn't (cấm).", "Khả năng: can / can't · could (quá khứ hoặc lịch sự)."],
  viDu: [
    ["Could you send me your timesheet by Friday?", "Bạn gửi tôi bảng chấm công trước thứ Sáu được không?"],
    ["Would you mind signing this form?", "Phiền bạn ký vào mẫu này được không?"],
    ["May I ask why you want to leave?", "Tôi có thể hỏi vì sao bạn muốn nghỉ không?"],
    ["All employees must wear safety shoes in the factory.", "Mọi nhân viên phải mang giày bảo hộ trong xưởng."],
    ["You don't have to bring your degree on the first day.", "Bạn không bắt buộc mang bằng cấp vào ngày đầu."],
    ["You mustn't smoke in the production area.", "Cấm hút thuốc trong khu sản xuất."],
    ["You should register your child as a dependent.", "Bạn nên đăng ký con là người phụ thuộc."]
  ],
  loiSai: [
    ["You must to wear your badge.", "You must wear your badge.", "must + nguyên mẫu, không có to."],
    ["Would you mind to sign here?", "Would you mind signing here?", "Would you mind + V-ing."],
    ["You mustn't bring your degree (ý: không bắt buộc).", "You don't have to bring your degree.", "mustn't = cấm. Không bắt buộc → don't have to."]
  ],
  baiTap: [
    { loai: "chon", de: "___ you send me the candidate's CV, please?", pa: ["Could", "Must", "Should"], dung: 0, giai: "Nhờ lịch sự → Could you...?" },
    { loai: "chon", de: "Employees ___ wear their ID badges at all times. It's a company rule.", pa: ["should", "must", "could"], dung: 1, giai: "Quy định bắt buộc → must." },
    { loai: "chon", de: "You ___ come to the office on Saturday. It's optional.", pa: ["mustn't", "don't have to", "can't"], dung: 1, giai: "Không bắt buộc → don't have to." },
    { loai: "chon", de: "Would you mind ___ the door?", pa: ["close", "to close", "closing"], dung: 2, giai: "Would you mind + V-ing." },
    { loai: "chon", de: "You look tired. You ___ take a day off.", pa: ["should", "must", "have"], dung: 0, giai: "Lời khuyên → should." },
    { loai: "chon", de: "Workers ___ use their phones on the production line. It's dangerous.", pa: ["don't have to", "mustn't", "shouldn't to"], dung: 1, giai: "Cấm → mustn't." },
    { loai: "sap", cau: "Could you sign this form please", vi: "Bạn ký vào mẫu này được không" },
    { loai: "sap", cau: "All employees must wear safety shoes", vi: "Mọi nhân viên phải mang giày bảo hộ" },
    { loai: "dung", pa: ["You must to submit the form.", "You must submit the form.", "You must submitting the form."], dung: 1, giai: "must + nguyên mẫu." },
    { loai: "dung", pa: ["Send me the report now.", "Could you send me the report today?", "You send me the report."], dung: 1, giai: "Cách nhờ lịch sự nhất là Could you...?" }
  ],
  noi: [
    ["Nhờ trưởng nhóm gửi bảng chấm công trước ngày 25 (lịch sự).", "Hi Minh, could you send me your team's timesheet by the 25th? Please make sure all overtime is approved. Thank you!"],
    ["Giải thích 3 quy định an toàn cho công nhân mới (must, mustn't, don't have to).", "You must wear safety shoes and your ID badge in the factory. You mustn't use your phone on the production line. You don't have to bring your own uniform. We will give you two."]
  ]
},
{
  id: "ng08", tuan: 7,
  ten: "Passive voice", tenVi: "Câu bị động – văn bản, quy trình, thông báo",
  dungKhi: "Văn bản HR, chính sách, quy trình dùng bị động rất nhiều vì quan trọng là việc gì được làm, không phải ai làm: Salary is paid..., The contract was signed..., Employees are required to...",
  congThuc: ["Hiện tại: am / is / are + V3: Salary is paid on the 10th.", "Quá khứ: was / were + V3: The contract was signed in May.", "Tương lai: will be + V3: You will be informed by email.", "Present perfect: has / have been + V3: Your leave has been approved.", "Khuôn mẫu chính sách: Employees are required to... / ... is not allowed."],
  viDu: [
    ["Salary is paid on the 10th of every month.", "Lương được trả vào ngày 10 hằng tháng."],
    ["Your leave request has been approved.", "Đơn nghỉ phép của bạn đã được duyệt."],
    ["The labor contract was signed on June 1.", "Hợp đồng lao động được ký ngày 1/6."],
    ["Successful candidates will be contacted within five days.", "Ứng viên đạt sẽ được liên hệ trong 5 ngày."],
    ["Employees are required to wear ID badges.", "Nhân viên được yêu cầu đeo thẻ."],
    ["Smoking is not allowed in the factory.", "Không được phép hút thuốc trong nhà máy."],
    ["Overtime must be approved by the line manager.", "Tăng ca phải được quản lý trực tiếp duyệt."]
  ],
  loiSai: [
    ["Salary is pay on the 10th.", "Salary is paid on the 10th.", "Bị động dùng V3: paid."],
    ["Your leave has approved.", "Your leave has been approved.", "Thiếu been."],
    ["The candidates will contacted.", "The candidates will be contacted.", "Tương lai bị động: will be + V3."]
  ],
  baiTap: [
    { loai: "chon", de: "Payslips ___ by email on payday.", pa: ["send", "are sent", "are send"], dung: 1, giai: "are + V3 (sent)." },
    { loai: "chon", de: "The new employee handbook ___ last month.", pa: ["was updated", "is updated", "updated"], dung: 0, giai: "last month → was + V3." },
    { loai: "chon", de: "You will ___ informed of the result by email.", pa: ["are", "be", "been"], dung: 1, giai: "will be + V3." },
    { loai: "chon", de: "Your overtime has ___ approved.", pa: ["be", "being", "been"], dung: 2, giai: "has been + V3." },
    { loai: "chon", de: "Employees ___ required to clock in and out every day.", pa: ["is", "are", "be"], dung: 1, giai: "Employees (số nhiều) → are required." },
    { loai: "sap", cau: "Salary is paid on the tenth of every month", vi: "Lương được trả vào ngày 10 hằng tháng" },
    { loai: "sap", cau: "Your leave request has been approved", vi: "Đơn nghỉ phép của bạn đã được duyệt" },
    { loai: "dung", pa: ["Smoking is not allow in the office.", "Smoking is not allowed in the office.", "Smoking not allowed is in the office."], dung: 1, giai: "is not allowed." },
    { loai: "dung", pa: ["The contract was sign yesterday.", "The contract signed yesterday.", "The contract was signed yesterday."], dung: 2, giai: "was + V3." }
  ],
  noi: [
    ["Giải thích quy trình duyệt tăng ca bằng câu bị động.", "Overtime is requested by the team leader. Then it is approved by the line manager. After that, the hours are checked by HR and included in the payroll."],
    ["Viết/nói 3 câu thông báo kết quả đơn nghỉ phép.", "Your leave request has been approved. Your remaining leave balance will be updated in the system. Please make sure your work is handed over before you leave."]
  ]
},
{
  id: "ng09", tuan: 2,
  ten: "Prepositions of time and deadlines", tenVi: "Giới từ thời gian – ngày, giờ, hạn chót",
  dungKhi: "HR nói về ngày, giờ, hạn chót liên tục. Sai giới từ dễ gây hiểu nhầm hạn nộp: by (trước/không muộn hơn) khác until (kéo dài tới).",
  congThuc: ["at + giờ: at 8 a.m., at noon · on + ngày, thứ: on Monday, on May 5 · in + tháng, năm, buổi: in May, in 2026, in the morning.", "by + mốc = không muộn hơn (hạn chót): Submit it by Friday.", "until + mốc = kéo dài liên tục tới: The office is closed until Monday.", "within + khoảng = trong vòng: within 14 days · from ... to ...: from 8 to 5.", "for + khoảng thời gian · during + sự kiện: during probation."],
  viDu: [
    ["Please submit your timesheet by the 25th.", "Vui lòng nộp bảng chấm công trước ngày 25."],
    ["The orientation starts at 8 a.m. on Monday.", "Buổi hội nhập bắt đầu lúc 8 giờ sáng thứ Hai."],
    ["Annual reviews are done in December.", "Đánh giá năm làm vào tháng 12."],
    ["The office will be closed until January 3.", "Văn phòng đóng cửa đến 3/1."],
    ["Final settlement is paid within 14 working days.", "Thanh toán chế độ trong vòng 14 ngày làm việc."],
    ["Working hours are from 8 a.m. to 5 p.m.", "Giờ làm từ 8 giờ sáng đến 5 giờ chiều."],
    ["You get 100 percent of your salary during probation.", "Bạn nhận 100% lương trong thời gian thử việc."]
  ],
  loiSai: [
    ["The meeting is in Monday.", "The meeting is on Monday.", "Thứ, ngày → on."],
    ["Please send it until Friday (ý: hạn chót).", "Please send it by Friday.", "Hạn chót → by."],
    ["I was born on 1998.", "I was born in 1998.", "Năm → in."]
  ],
  baiTap: [
    { loai: "chon", de: "The interview is ___ 9 a.m.", pa: ["in", "on", "at"], dung: 2, giai: "Giờ → at." },
    { loai: "chon", de: "Salary is paid ___ the 10th of every month.", pa: ["on", "in", "at"], dung: 0, giai: "Ngày → on." },
    { loai: "chon", de: "Please reply ___ Wednesday at the latest.", pa: ["until", "by", "in"], dung: 1, giai: "Hạn chót → by." },
    { loai: "chon", de: "She is on maternity leave ___ October.", pa: ["by", "until", "at"], dung: 1, giai: "Kéo dài tới → until." },
    { loai: "chon", de: "We will inform you ___ five working days.", pa: ["within", "during", "since"], dung: 0, giai: "Trong vòng → within." },
    { loai: "chon", de: "The new law takes effect ___ July 2025.", pa: ["on", "in", "at"], dung: 1, giai: "Tháng (không có ngày) → in." },
    { loai: "sap", cau: "Please submit the form by Friday", vi: "Vui lòng nộp mẫu trước thứ Sáu" },
    { loai: "sap", cau: "The training starts at nine on Monday", vi: "Khóa đào tạo bắt đầu lúc 9 giờ thứ Hai" },
    { loai: "dung", pa: ["Working hours are from 8 until 5.", "Working hours are from 8 to 5.", "Both are correct."], dung: 2, giai: "from...to và from...until đều đúng." }
  ],
  noi: [
    ["Thông báo lịch: hạn nộp chấm công, ngày trả lương, nghỉ lễ.", "Please submit your timesheets by May 25. Salaries will be paid on June 10. The office will be closed from April 30 to May 1, and we will be back on May 2."],
    ["Nói với nhân viên nghỉ việc về thời hạn bàn giao và thanh toán.", "Your last working day is June 30. Please finish your handover by June 28. Your final settlement will be paid within 14 working days."]
  ]
},
{
  id: "ng10", tuan: 8,
  ten: "Comparisons and describing numbers", tenVi: "So sánh và mô tả số liệu – báo cáo HR",
  dungKhi: "Báo cáo nhân sự cần so sánh: tháng này so với tháng trước, line này so với line kia, mức tăng giảm bao nhiêu.",
  congThuc: ["Từ ngắn: -er than / the -est: higher than, the highest.", "Từ dài: more / most: more expensive, the most effective.", "Bất quy tắc: good → better → the best · bad → worse → the worst.", "Tăng giảm: increase / rise / go up · decrease / fall / drop + by (mức đổi) · from X to Y.", "Ước lượng: about, around, approximately, nearly, over, less than."],
  viDu: [
    ["Turnover this month is lower than last month.", "Tỷ lệ nghỉ việc tháng này thấp hơn tháng trước."],
    ["Facebook is our most effective recruitment channel.", "Facebook là kênh tuyển dụng hiệu quả nhất."],
    ["Headcount increased by 8 people.", "Số nhân sự tăng 8 người."],
    ["Turnover fell from 5 percent to 3.4 percent.", "Tỷ lệ nghỉ việc giảm từ 5% xuống 3,4%."],
    ["Line 3 has the highest absence rate.", "Line 3 có tỷ lệ vắng mặt cao nhất."],
    ["Overtime costs are about 10 percent higher than in Q1.", "Chi phí tăng ca cao hơn quý 1 khoảng 10%."],
    ["Nearly 30 percent of workers live in the dormitory.", "Gần 30% công nhân ở ký túc xá."]
  ],
  loiSai: [
    ["Turnover is more high than last month.", "Turnover is higher than last month.", "Tính từ ngắn → -er, không dùng more."],
    ["This channel is the most cheap.", "This channel is the cheapest.", "Từ ngắn → the -est."],
    ["Headcount increased 8 people.", "Headcount increased by 8 people.", "Mức thay đổi → by."]
  ],
  baiTap: [
    { loai: "chon", de: "Our time-to-hire is ___ than last year.", pa: ["shorter", "more short", "shortest"], dung: 0, giai: "short → shorter than." },
    { loai: "chon", de: "Referral is the ___ effective channel.", pa: ["more", "most", "much"], dung: 1, giai: "effective (dài) → the most effective." },
    { loai: "chon", de: "Headcount decreased ___ 12 people.", pa: ["of", "by", "with"], dung: 1, giai: "Mức thay đổi → by." },
    { loai: "chon", de: "This month's results are ___ than last month's.", pa: ["gooder", "better", "best"], dung: 1, giai: "good → better." },
    { loai: "chon", de: "Headcount rose ___ 340 to 352.", pa: ["from", "by", "at"], dung: 0, giai: "from X to Y." },
    { loai: "sap", cau: "Turnover is lower than last month", vi: "Tỷ lệ nghỉ việc thấp hơn tháng trước" },
    { loai: "sap", cau: "Headcount increased by eight people", vi: "Số nhân sự tăng 8 người" },
    { loai: "dung", pa: ["Line 2 has the worst attendance.", "Line 2 has the baddest attendance.", "Line 2 has the most bad attendance."], dung: 0, giai: "bad → worse → the worst." }
  ],
  noi: [
    ["Mô tả số liệu: tháng 5 có 352 người (tháng 4: 344), nghỉ việc 3,4% (tháng 4: 5%).", "In May, total headcount was 352, up by 8 compared with April. Turnover fell from 5 percent to 3.4 percent. This is the lowest rate this year."],
    ["So sánh hai kênh tuyển dụng.", "Facebook brings more candidates than job fairs, but referral candidates stay longer. Referral is our most effective channel for long-term workers."]
  ]
},
{
  id: "ng11", tuan: 8,
  ten: "Conditionals", tenVi: "Câu điều kiện – giải thích chính sách, xử lý tình huống",
  dungKhi: "Chính sách và quy định thường có dạng \"nếu... thì...\". Khi phỏng vấn tình huống, bạn cũng trả lời \"If..., I will...\".",
  congThuc: ["Loại 0 (quy định, sự thật): If + hiện tại, hiện tại: If you work on a holiday, you get 300 percent.", "Loại 1 (có thể xảy ra): If + hiện tại, will + nguyên mẫu: If you send it today, I'll process it tomorrow.", "Loại 2 (giả định, khuyên): If + quá khứ, would + nguyên mẫu: If I were you, I would talk to your manager.", "unless = if ... not: Unless it's urgent, please email me.", "In case of + danh từ: In case of an accident, call the hotline."],
  viDu: [
    ["If you work on a public holiday, you get 300 percent of your salary.", "Nếu làm ngày lễ, bạn nhận 300% lương."],
    ["If you are late three times, you will receive a written reminder.", "Nếu đi muộn 3 lần, bạn sẽ nhận nhắc nhở bằng văn bản."],
    ["If the candidate accepts, he will start on Monday.", "Nếu ứng viên đồng ý, anh ấy bắt đầu thứ Hai."],
    ["If I were you, I would register your parents as dependents.", "Nếu là bạn, tôi sẽ đăng ký bố mẹ là người phụ thuộc."],
    ["Unless you submit the form by the 25th, the OT will be paid next month.", "Nếu không nộp trước ngày 25, tăng ca sẽ trả vào tháng sau."],
    ["In case of sickness, please inform your manager before 8 a.m.", "Trường hợp ốm, vui lòng báo quản lý trước 8 giờ sáng."]
  ],
  loiSai: [
    ["If you will send it today, I will process it.", "If you send it today, I will process it.", "Mệnh đề If không dùng will."],
    ["If I am you, I would talk to him.", "If I were you, I would talk to him.", "Lời khuyên giả định: If I were you."],
    ["Unless you don't submit, ...", "Unless you submit, ...", "unless đã mang nghĩa phủ định."]
  ],
  baiTap: [
    { loai: "chon", de: "If you ___ overtime on Sunday, you get 200 percent.", pa: ["work", "will work", "worked"], dung: 0, giai: "Quy định → If + hiện tại." },
    { loai: "chon", de: "If the documents are complete, I ___ register your insurance this week.", pa: ["would", "will", "am"], dung: 1, giai: "Loại 1 → will." },
    { loai: "chon", de: "If I ___ you, I would accept the offer.", pa: ["am", "was", "were"], dung: 2, giai: "If I were you." },
    { loai: "chon", de: "___ it's urgent, please don't call after 9 p.m.", pa: ["If", "Unless", "In case"], dung: 1, giai: "Unless = trừ khi." },
    { loai: "chon", de: "___ of fire, use the nearest exit.", pa: ["If", "Unless", "In case"], dung: 2, giai: "In case of + danh từ." },
    { loai: "sap", cau: "If you are late you must inform your manager", vi: "Nếu đến muộn bạn phải báo quản lý" },
    { loai: "sap", cau: "If I were you I would talk to your manager", vi: "Nếu là bạn tôi sẽ nói chuyện với quản lý" },
    { loai: "dung", pa: ["If he will resign, we will need a replacement.", "If he resigns, we will need a replacement.", "If he resign, we need will a replacement."], dung: 1, giai: "If + hiện tại, will + nguyên mẫu." }
  ],
  noi: [
    ["Giải thích quy định đi muộn bằng câu điều kiện.", "If you are late, you must clock in and inform your team leader. If you are late three times in a month, you will receive a written reminder."],
    ["Phỏng vấn tình huống: \"What would you do if a manager asked you to break the law?\"", "If a manager asked me to do something against the Labor Code, I would explain the law politely and suggest a legal solution. If he still insisted, I would report it to the HR Manager."]
  ]
},
{
  id: "ng12", tuan: 5,
  ten: "Linking words", tenVi: "Từ nối – viết email và báo cáo mạch lạc",
  dungKhi: "Từ nối giúp câu ngắn của bạn thành đoạn văn chuyên nghiệp: nêu lý do, kết quả, đối lập, bổ sung, thứ tự.",
  congThuc: ["Lý do: because + mệnh đề · because of / due to + danh từ.", "Kết quả: so · therefore · as a result.", "Đối lập: but · however (đầu câu, có dấu phẩy) · although + mệnh đề.", "Bổ sung: and · also · in addition · moreover.", "Thứ tự: first · then · after that · finally.", "Ví dụ: for example · such as."],
  viDu: [
    ["Turnover increased because many workers didn't return after Tet.", "Tỷ lệ nghỉ việc tăng vì nhiều công nhân không quay lại sau Tết."],
    ["The training was delayed due to a system error.", "Khóa đào tạo bị hoãn do lỗi hệ thống."],
    ["Orders are increasing. Therefore, we need 30 more workers.", "Đơn hàng đang tăng. Vì vậy chúng tôi cần thêm 30 công nhân."],
    ["The salary is lower than expected. However, the benefits are very good.", "Lương thấp hơn mong đợi. Tuy nhiên phúc lợi rất tốt."],
    ["Although she has little experience, she learns very fast.", "Dù ít kinh nghiệm, cô ấy học rất nhanh."],
    ["In addition, all employees receive a 13th-month salary.", "Ngoài ra, mọi nhân viên nhận lương tháng 13."],
    ["We use many channels, such as Facebook, job fairs and referrals.", "Chúng tôi dùng nhiều kênh, như Facebook, ngày hội việc làm và giới thiệu."]
  ],
  loiSai: [
    ["Because of it rained, the event was cancelled.", "Because it rained, the event was cancelled.", "because of + danh từ; because + mệnh đề."],
    ["Although he is late, but he works hard.", "Although he is late, he works hard.", "Although và but không dùng cùng một câu."],
    ["However the cost is high.", "However, the cost is high.", "However đầu câu cần dấu phẩy."]
  ],
  baiTap: [
    { loai: "chon", de: "The event was cancelled ___ the storm.", pa: ["because", "because of", "although"], dung: 1, giai: "Trước danh từ (the storm) → because of." },
    { loai: "chon", de: "Orders increased. ___, we hired 50 more workers.", pa: ["However", "Although", "As a result"], dung: 2, giai: "Kết quả → As a result." },
    { loai: "chon", de: "___ the salary is not high, the job is stable.", pa: ["Although", "Because", "So"], dung: 0, giai: "Đối lập trong một câu → Although." },
    { loai: "chon", de: "The candidate has good skills. ___, his expected salary is too high.", pa: ["Therefore", "However", "In addition"], dung: 1, giai: "Đối lập → However." },
    { loai: "chon", de: "We offer lunch. ___, we provide a free shuttle bus.", pa: ["In addition", "However", "Because"], dung: 0, giai: "Bổ sung → In addition." },
    { loai: "sap", cau: "Turnover increased because of the long overtime hours", vi: "Tỷ lệ nghỉ việc tăng vì giờ tăng ca dài" },
    { loai: "sap", cau: "However the benefits are very good", vi: "Tuy nhiên phúc lợi rất tốt" },
    { loai: "dung", pa: ["Although it was late, but we finished the payroll.", "Although it was late, we finished the payroll.", "Although late it was, we finished the payroll."], dung: 1, giai: "Bỏ but khi đã có although." }
  ],
  noi: [
    ["Giải thích vì sao tỷ lệ nghỉ việc tăng và đề xuất giải pháp (dùng 3 từ nối).", "Turnover increased in March because many workers didn't return after Tet. In addition, some lines had too much overtime. Therefore, I suggest a return bonus next year and a better OT plan."],
    ["So sánh hai ứng viên bằng however / although.", "Candidate A has more experience. However, her expected salary is higher. Although Candidate B is younger, he learns quickly and can start immediately."]
  ]
}
];
