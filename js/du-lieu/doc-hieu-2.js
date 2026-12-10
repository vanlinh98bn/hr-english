// ĐỌC VĂN BẢN HR – d07–d12. Cấu trúc: xem doc-hieu-1.js.
window.DOC_HIEU = window.DOC_HIEU || [];
DOC_HIEU.push(
{
  id: "d07", nhom: "Thông báo và báo cáo", tuan: 6,
  tenVi: "Thông báo nội bộ: lịch nghỉ Tết và thưởng Tết",
  loai: "Internal announcement", tieuDe: "ANNOUNCEMENT – Tet Holiday 2027 and Tet Bonus",
  tu: [
    ["announcement", "thông báo"], ["Lunar New Year", "Tết Nguyên đán"], ["make-up day", "ngày làm bù"], ["eligible", "đủ điều kiện"],
    ["pro-rata", "tính theo tỷ lệ"], ["payroll", "kỳ lương, bảng lương"], ["as of", "tính đến (ngày)"],
    ["security", "bảo vệ, an ninh"], ["on duty", "trực"], ["safe journey", "thượng lộ bình an"]
  ],
  doan: [
    ["1. Holiday schedule\nThe company will be closed for the Lunar New Year from Thursday, February 4 to Friday, February 12, 2027. All employees will return to work on Monday, February 15. Saturday, January 23 will be a make-up working day.",
     "1. Lịch nghỉ\nCông ty nghỉ Tết Nguyên đán từ thứ Năm 04/02 đến thứ Sáu 12/02/2027. Toàn thể nhân viên đi làm lại vào thứ Hai 15/02. Thứ Bảy 23/01 là ngày làm bù."],
    ["2. Tet bonus\nAll employees who are working for the company as of January 31, 2027 are eligible for the Tet bonus. Employees with 12 months of service or more will receive one month of basic salary. Employees with less than 12 months of service will receive a pro-rata bonus. The bonus will be paid together with the January payroll on February 2.",
     "2. Thưởng Tết\nTất cả nhân viên đang làm việc tại công ty tính đến 31/01/2027 đủ điều kiện nhận thưởng Tết. Nhân viên làm từ 12 tháng trở lên được một tháng lương cơ bản. Nhân viên làm chưa đủ 12 tháng được thưởng theo tỷ lệ. Thưởng trả cùng kỳ lương tháng 1 vào ngày 02/02."],
    ["3. Return-after-Tet bonus\nEmployees who return to work on February 15 and work fully until February 28 will receive an additional 500,000 VND in the February salary.",
     "3. Thưởng quay lại sau Tết\nNhân viên đi làm lại ngày 15/02 và làm đủ đến 28/02 sẽ được thêm 500.000 đồng trong lương tháng 2."],
    ["4. During the holiday\nSecurity guards and the maintenance team will be on duty according to a separate schedule. In an emergency, please call the HR hotline: 0222 3 888 999.\nWe wish you and your family a happy and healthy New Year and a safe journey home!\nHR Department",
     "4. Trong kỳ nghỉ\nBảo vệ và tổ bảo trì trực theo lịch riêng. Trường hợp khẩn cấp, vui lòng gọi đường dây nóng Nhân sự: 0222 3 888 999.\nChúc anh chị và gia đình năm mới vui vẻ, mạnh khỏe và thượng lộ bình an!\nPhòng Nhân sự"]
  ],
  hoi: [
    { de: "Ngày nào phải đi làm bù?", pa: ["Thứ Bảy 23/1", "Chủ nhật 14/2", "Thứ Bảy 13/2"], dung: 0, giai: "\"Saturday, January 23 will be a make-up working day\"." },
    { de: "Ai đủ điều kiện nhận thưởng Tết?", pa: ["Nhân viên đã làm đủ 12 tháng", "Nhân viên đang làm việc tính đến 31/1/2027", "Chỉ nhân viên chính thức"], dung: 1, giai: "\"working for the company as of January 31, 2027 are eligible\"." },
    { de: "Nhân viên làm 6 tháng được thưởng Tết thế nào?", pa: ["Không được thưởng", "Theo tỷ lệ (khoảng nửa tháng lương)", "Một tháng lương"], dung: 1, giai: "Chưa đủ 12 tháng → \"pro-rata\" = theo tỷ lệ: 6/12 tháng lương." },
    { de: "Thưởng Tết được trả khi nào?", pa: ["02/02 cùng lương tháng 1", "15/02", "Sau Tết"], dung: 0, giai: "\"paid together with the January payroll on February 2\"." },
    { de: "Điều kiện nhận 500.000 đồng là gì?", pa: ["Đi làm lại ngày 15/2 và làm đủ đến 28/2", "Đi làm ngày 23/1", "Trực Tết"], dung: 0, giai: "\"return to work on February 15 and work fully until February 28\"." }
  ],
  meo: [
    "Thông báo thường chia mục đánh số. Đọc lướt tiêu đề mục rồi mới đọc kỹ mục bạn cần.",
    "\"as of + ngày\" = tính đến ngày đó; \"pro-rata\" = chia theo tỷ lệ thời gian. Hai từ này rất hay gặp trong thông báo thưởng."
  ]
},
{
  id: "d08", nhom: "Nội quy và chính sách", tuan: 7,
  tenVi: "Quy trình xử lý kỷ luật",
  loai: "Procedure", tieuDe: "Disciplinary Procedure (HR-PRO-07)",
  tu: [
    ["violation", "vi phạm"], ["disciplinary meeting", "cuộc họp xử lý kỷ luật"], ["trade union", "công đoàn"], ["representative", "người đại diện"],
    ["reprimand", "khiển trách"], ["extension of the salary increase period", "kéo dài thời hạn nâng lương"], ["demotion", "cách chức"],
    ["dismissal", "sa thải"], ["minutes", "biên bản"], ["statute of limitations", "thời hiệu (xử lý)"]
  ],
  doan: [
    ["Step 1 – Report and investigation\nWhen a violation happens, the direct manager must report it to HR in writing within 2 working days. HR will collect evidence, such as camera records and witness statements, and ask the employee to write an explanation.",
     "Bước 1 – Báo cáo và điều tra\nKhi có vi phạm, quản lý trực tiếp phải báo cáo bằng văn bản cho phòng Nhân sự trong 2 ngày làm việc. Phòng Nhân sự thu thập bằng chứng như dữ liệu camera, lời khai nhân chứng, và yêu cầu nhân viên viết bản tường trình."],
    ["Step 2 – Disciplinary meeting\nThe company must prove the employee's fault. The meeting must include the employee and a representative of the trade union. The employee has the right to defend himself or herself, or ask a lawyer or another person to do so. Minutes of the meeting must be signed by all participants.",
     "Bước 2 – Họp xử lý kỷ luật\nCông ty phải chứng minh được lỗi của nhân viên. Cuộc họp phải có mặt nhân viên và đại diện công đoàn. Nhân viên có quyền tự bào chữa hoặc nhờ luật sư, người khác bào chữa. Biên bản cuộc họp phải được tất cả người tham dự ký."],
    ["Step 3 – Decision\nThe forms of discipline are: (1) reprimand, (2) extension of the salary increase period for up to 6 months, (3) demotion, and (4) dismissal. Only one form can be applied for one violation. Fines and salary deductions are not allowed as a form of discipline.",
     "Bước 3 – Quyết định\nCác hình thức kỷ luật gồm: (1) khiển trách, (2) kéo dài thời hạn nâng lương không quá 6 tháng, (3) cách chức, và (4) sa thải. Mỗi vi phạm chỉ áp dụng một hình thức. Không được phạt tiền hay cắt lương thay cho kỷ luật."],
    ["Time limit\nThe statute of limitations is 6 months from the date of the violation, or 12 months for violations related to finance, assets or confidential information. Disciplinary action cannot be taken while the employee is on sick leave, on approved leave, or pregnant.",
     "Thời hiệu\nThời hiệu xử lý kỷ luật là 6 tháng kể từ ngày vi phạm, hoặc 12 tháng với vi phạm liên quan đến tài chính, tài sản, bí mật. Không được xử lý kỷ luật khi nhân viên đang nghỉ ốm, nghỉ có phép, hoặc đang mang thai."]
  ],
  hoi: [
    { de: "Quản lý phải báo cáo vi phạm trong bao lâu?", pa: ["Ngay lập tức bằng miệng", "Trong 2 ngày làm việc, bằng văn bản", "Trong 6 tháng"], dung: 1, giai: "\"report it to HR in writing within 2 working days\"." },
    { de: "Cuộc họp kỷ luật bắt buộc phải có ai?", pa: ["Giám đốc và luật sư", "Nhân viên và đại diện công đoàn", "Chỉ phòng Nhân sự"], dung: 1, giai: "\"must include the employee and a representative of the trade union\"." },
    { de: "Đúng hay sai: Công ty được phạt tiền nhân viên đi muộn như một hình thức kỷ luật.", pa: ["Đúng", "Sai"], dung: 1, giai: "\"Fines and salary deductions are not allowed as a form of discipline.\"" },
    { de: "Vi phạm về tài sản có thời hiệu xử lý bao lâu?", pa: ["6 tháng", "12 tháng", "24 tháng"], dung: 1, giai: "\"12 months for violations related to finance, assets ...\"." },
    { de: "Trường hợp nào KHÔNG được xử lý kỷ luật?", pa: ["Nhân viên đang mang thai", "Nhân viên mới vào làm", "Nhân viên làm ca đêm"], dung: 0, giai: "\"cannot be taken while the employee is on sick leave, on approved leave, or pregnant\"." }
  ],
  meo: [
    "Văn bản quy trình đi theo Step 1, 2, 3. Khi đọc, ghi ra: ai làm, làm gì, trong bao lâu.",
    "Chú ý câu phủ định: \"not allowed\", \"cannot\", \"only one\". Đây là các giới hạn pháp lý quan trọng."
  ]
},
{
  id: "d09", nhom: "Lương và số liệu", tuan: 8,
  tenVi: "Chính sách làm thêm giờ và phụ cấp ca đêm",
  loai: "Policy", tieuDe: "Overtime and Night Shift Policy (HR-POL-09)",
  tu: [
    ["overtime rate", "mức lương làm thêm giờ"], ["normal hourly wage", "tiền lương giờ bình thường"], ["weekly day off", "ngày nghỉ hằng tuần"],
    ["public holiday", "ngày lễ"], ["night work", "làm việc ban đêm"], ["voluntary", "tự nguyện"], ["consent", "sự đồng ý"],
    ["exceed", "vượt quá"], ["compensatory time off", "nghỉ bù"], ["shift allowance", "phụ cấp ca"]
  ],
  doan: [
    ["1. Principles\nOvertime is voluntary. Managers must get the employee's consent before scheduling overtime. Total overtime must not exceed 40 hours per month and 300 hours per year.",
     "1. Nguyên tắc\nLàm thêm giờ là tự nguyện. Quản lý phải có sự đồng ý của nhân viên trước khi xếp lịch làm thêm. Tổng giờ làm thêm không vượt quá 40 giờ/tháng và 300 giờ/năm."],
    ["2. Overtime rates\n- Normal working days: at least 150% of the normal hourly wage\n- Weekly days off (Sunday): at least 200%\n- Public holidays and Tet: at least 300%, not including the holiday pay\nEmployees may choose compensatory time off instead of overtime pay, if their manager agrees.",
     "2. Mức lương làm thêm giờ\n- Ngày thường: ít nhất 150% tiền lương giờ bình thường\n- Ngày nghỉ hằng tuần (Chủ nhật): ít nhất 200%\n- Ngày lễ, Tết: ít nhất 300%, chưa kể tiền lương ngày lễ\nNhân viên có thể chọn nghỉ bù thay vì nhận tiền làm thêm, nếu quản lý đồng ý."],
    ["3. Night work\nNight work is work between 22:00 and 6:00. Employees working at night receive an additional 30% of the normal hourly wage. Employees working overtime at night receive a further 20% of the daytime wage.\nShift 3 workers also receive a night shift allowance of 20,000 VND per shift and a free meal.",
     "3. Làm việc ban đêm\nLàm việc ban đêm là làm từ 22:00 đến 6:00. Người làm ban đêm được trả thêm 30% tiền lương giờ bình thường. Làm thêm giờ vào ban đêm được trả thêm 20% tiền lương làm việc ban ngày.\nCông nhân Ca 3 được thêm phụ cấp ca đêm 20.000 đồng/ca và một suất ăn miễn phí."],
    ["4. Example\nAn employee's normal hourly wage is 40,000 VND. Two hours of overtime on a weekday are paid 40,000 x 150% x 2 = 120,000 VND. Two hours of overtime on a Sunday are paid 40,000 x 200% x 2 = 160,000 VND.",
     "4. Ví dụ\nTiền lương giờ bình thường của một nhân viên là 40.000 đồng. 2 giờ làm thêm ngày thường được trả 40.000 x 150% x 2 = 120.000 đồng. 2 giờ làm thêm Chủ nhật được trả 40.000 x 200% x 2 = 160.000 đồng."]
  ],
  hoi: [
    { de: "Tối đa bao nhiêu giờ làm thêm mỗi tháng?", pa: ["30 giờ", "40 giờ", "300 giờ"], dung: 1, giai: "\"must not exceed 40 hours per month\"." },
    { de: "Làm thêm vào ngày lễ được trả ít nhất bao nhiêu?", pa: ["150%", "200%", "300%"], dung: 2, giai: "\"Public holidays and Tet: at least 300%\"." },
    { de: "Lương giờ 40.000 đồng, làm thêm 3 giờ ngày thường được bao nhiêu?", pa: ["120.000 đồng", "180.000 đồng", "240.000 đồng"], dung: 1, giai: "40.000 x 150% x 3 = 180.000 đồng." },
    { de: "\"Overtime is voluntary\" nghĩa là gì?", pa: ["Làm thêm giờ là bắt buộc", "Làm thêm giờ là tự nguyện", "Làm thêm giờ không được trả lương"], dung: 1, giai: "voluntary = tự nguyện." },
    { de: "Làm việc ban đêm là khoảng thời gian nào?", pa: ["18:00 – 6:00", "22:00 – 6:00", "0:00 – 5:00"], dung: 1, giai: "\"between 22:00 and 6:00\"." }
  ],
  meo: [
    "Văn bản có công thức tính tiền: đọc phần ví dụ (Example) trước để hiểu cách tính, rồi mới đọc các mức.",
    "\"at least\" = ít nhất (mức tối thiểu theo luật); công ty có thể trả cao hơn, không được trả thấp hơn."
  ]
},
{
  id: "d10", nhom: "Nội quy và chính sách", tuan: 9,
  tenVi: "Quy tắc ứng xử: quà tặng và xung đột lợi ích",
  loai: "Code of conduct (extract)", tieuDe: "Code of Conduct – Section 4: Gifts and Conflicts of Interest",
  tu: [
    ["code of conduct", "bộ quy tắc ứng xử"], ["conflict of interest", "xung đột lợi ích"], ["supplier", "nhà cung cấp"], ["gift", "quà tặng"],
    ["value", "giá trị"], ["declare", "khai báo"], ["relative", "người thân"], ["bribery", "hối lộ"],
    ["compliance", "tuân thủ"], ["anonymously", "ẩn danh"]
  ],
  doan: [
    ["4.1 Gifts\nEmployees must not accept gifts, money or entertainment from suppliers, candidates or recruitment agencies that could influence business decisions. Small gifts with a value of less than 500,000 VND, such as Tet cakes or calendars, may be accepted but must be declared to the Compliance team.",
     "4.1 Quà tặng\nNhân viên không được nhận quà, tiền hoặc chiêu đãi từ nhà cung cấp, ứng viên hay công ty tuyển dụng nếu điều đó có thể ảnh hưởng đến quyết định kinh doanh. Quà nhỏ dưới 500.000 đồng, như bánh Tết hay lịch, có thể nhận nhưng phải khai báo với bộ phận Tuân thủ."],
    ["4.2 Conflicts of interest\nA conflict of interest happens when your personal interests could affect your work decisions. For example: hiring a relative, or choosing a supplier owned by a friend. Employees must declare any possible conflict of interest to their manager and must not take part in the decision.",
     "4.2 Xung đột lợi ích\nXung đột lợi ích xảy ra khi lợi ích cá nhân của bạn có thể ảnh hưởng đến quyết định công việc. Ví dụ: tuyển người thân, hoặc chọn nhà cung cấp do bạn bè làm chủ. Nhân viên phải khai báo mọi xung đột lợi ích có thể xảy ra với quản lý và không được tham gia vào quyết định đó."],
    ["4.3 Recruitment\nHR staff must never ask for or accept money from candidates in exchange for a job. This is bribery and will lead to dismissal and may be reported to the police.",
     "4.3 Tuyển dụng\nNhân viên Nhân sự tuyệt đối không được đòi hay nhận tiền của ứng viên để đổi lấy việc làm. Đây là hành vi hối lộ, sẽ bị sa thải và có thể bị báo công an."],
    ["4.4 Reporting\nIf you see a violation of this Code, report it to your manager or to the Compliance hotline. You can report anonymously. The company will protect employees who report in good faith.",
     "4.4 Báo cáo\nNếu thấy vi phạm Bộ quy tắc này, hãy báo cho quản lý hoặc đường dây nóng Tuân thủ. Bạn có thể báo cáo ẩn danh. Công ty sẽ bảo vệ nhân viên báo cáo một cách trung thực."]
  ],
  hoi: [
    { de: "Nhà cung cấp tặng một hộp bánh 300.000 đồng dịp Tết. Bạn phải làm gì?", pa: ["Từ chối ngay", "Có thể nhận nhưng phải khai báo bộ phận Tuân thủ", "Nhận và không cần báo ai"], dung: 1, giai: "Dưới 500.000 đồng có thể nhận \"but must be declared to the Compliance team\"." },
    { de: "Ví dụ nào là xung đột lợi ích?", pa: ["Tuyển em họ của mình vào làm", "Làm thêm giờ cuối tuần", "Đi học tiếng Anh buổi tối"], dung: 0, giai: "\"hiring a relative\" là ví dụ trong mục 4.2." },
    { de: "Khi có xung đột lợi ích, bạn phải làm gì?", pa: ["Tự quyết định nhanh", "Khai báo với quản lý và không tham gia quyết định", "Nghỉ việc"], dung: 1, giai: "\"declare ... to their manager and must not take part in the decision\"." },
    { de: "Nhận tiền của ứng viên để nhận họ vào làm thì bị gì?", pa: ["Nhắc nhở", "Sa thải và có thể bị báo công an", "Trừ lương"], dung: 1, giai: "\"will lead to dismissal and may be reported to the police\"." },
    { de: "\"report anonymously\" nghĩa là gì?", pa: ["Báo cáo bằng văn bản", "Báo cáo không cần nêu tên", "Báo cáo trực tiếp với giám đốc"], dung: 1, giai: "anonymously = ẩn danh, không nêu tên." }
  ],
  meo: [
    "Công ty Âu – Mỹ và Nhật rất coi trọng Code of Conduct. Phỏng vấn HR có thể hỏi bạn xử lý tình huống quà tặng hay tuyển người thân.",
    "Phân biệt: must not (cấm), may (được phép, có điều kiện), must (bắt buộc)."
  ]
},
{
  id: "d11", nhom: "Thông báo và báo cáo", tuan: 10,
  tenVi: "Báo cáo nhân sự hằng tháng",
  loai: "Monthly HR report", tieuDe: "HR Monthly Report – November 2026",
  tu: [
    ["headcount", "tổng số nhân sự"], ["new hires", "người mới vào"], ["leavers", "người nghỉ việc"], ["turnover rate", "tỷ lệ nghỉ việc"],
    ["absenteeism", "tỷ lệ vắng mặt"], ["time-to-fill", "thời gian tuyển xong một vị trí"], ["compared with", "so với"],
    ["mainly due to", "chủ yếu do"], ["exit interview", "phỏng vấn nghỉ việc"], ["action plan", "kế hoạch hành động"]
  ],
  doan: [
    { bang: [
      ["Indicator", "Chỉ số", "Nov / Oct"],
      ["Headcount (end of month)", "Tổng nhân sự (cuối tháng)", "812 / 797"],
      ["New hires", "Người mới vào", "46 / 38"],
      ["Leavers", "Người nghỉ việc", "31 / 42"],
      ["Turnover rate", "Tỷ lệ nghỉ việc", "3.8% / 5.2%"],
      ["Absenteeism", "Tỷ lệ vắng mặt", "2.1% / 2.4%"],
      ["Average time-to-fill (operators)", "Thời gian tuyển TB (công nhân)", "9 days / 14 days"]
    ] },
    ["Highlights\nTurnover decreased from 5.2% to 3.8% compared with October. This is mainly due to the new attendance bonus and better canteen food. Time-to-fill for operators improved from 14 to 9 days after we started the employee referral program.",
     "Điểm nổi bật\nTỷ lệ nghỉ việc giảm từ 5,2% xuống 3,8% so với tháng 10. Chủ yếu nhờ thưởng chuyên cần mới và bữa ăn ca tốt hơn. Thời gian tuyển công nhân rút từ 14 xuống 9 ngày sau khi áp dụng chương trình nhân viên giới thiệu."],
    ["Concerns\nAccording to exit interviews, the top two reasons for leaving were long travel distance (35%) and a higher salary elsewhere (29%). 60% of leavers had worked for less than 3 months, which shows that onboarding still needs improvement.",
     "Vấn đề cần lưu ý\nTheo phỏng vấn nghỉ việc, hai lý do hàng đầu là đường đi xa (35%) và nơi khác trả lương cao hơn (29%). 60% người nghỉ làm chưa đến 3 tháng, cho thấy khâu hội nhập nhân viên mới vẫn cần cải thiện."],
    ["Action plan for December\n1. Add a shuttle bus route to Yen Phong (cost estimate sent to the GD).\n2. Assign a \"buddy\" to every new operator for the first month.\n3. Complete a salary survey of 5 nearby factories by December 20.",
     "Kế hoạch tháng 12\n1. Thêm tuyến xe đưa đón đi Yên Phong (đã gửi dự toán cho Tổng giám đốc).\n2. Phân công một \"người kèm cặp\" cho mỗi công nhân mới trong tháng đầu.\n3. Hoàn thành khảo sát lương 5 nhà máy lân cận trước 20/12."]
  ],
  hoi: [
    { de: "Tổng nhân sự cuối tháng 11 là bao nhiêu?", pa: ["797", "812", "846"], dung: 1, giai: "Headcount Nov / Oct = 812 / 797." },
    { de: "Tỷ lệ nghỉ việc thay đổi thế nào?", pa: ["Tăng từ 3,8% lên 5,2%", "Giảm từ 5,2% xuống 3,8%", "Không đổi"], dung: 1, giai: "\"Turnover decreased from 5.2% to 3.8%\"." },
    { de: "Lý do nghỉ việc số một là gì?", pa: ["Lương thấp hơn nơi khác", "Đường đi xa", "Quản lý khó tính"], dung: 1, giai: "\"long travel distance (35%)\" cao nhất." },
    { de: "Con số 60% cho thấy điều gì?", pa: ["Khâu hội nhập nhân viên mới cần cải thiện", "Lương quá thấp", "Tuyển dụng quá chậm"], dung: 0, giai: "60% người nghỉ làm chưa đến 3 tháng → \"onboarding still needs improvement\"." },
    { de: "Kế hoạch nào nhằm giải quyết lý do \"đường đi xa\"?", pa: ["Thêm tuyến xe đưa đón", "Người kèm cặp", "Khảo sát lương"], dung: 0, giai: "Thêm tuyến xe đi Yên Phong giải quyết vấn đề đi lại." }
  ],
  meo: [
    "Báo cáo nhân sự có khung quen thuộc: số liệu (KPIs) → điểm nổi bật (Highlights) → vấn đề (Concerns) → kế hoạch (Action plan). Bạn có thể dùng đúng khung này khi tự viết báo cáo.",
    "Cách nói xu hướng: increased / decreased from ... to ..., improved, compared with last month."
  ]
},
{
  id: "d12", nhom: "Thông báo và báo cáo", tuan: 11,
  tenVi: "Quy định an toàn và thoát hiểm khi cháy",
  loai: "Safety notice", tieuDe: "Fire Safety and Evacuation Rules",
  tu: [
    ["fire alarm", "chuông báo cháy"], ["evacuate / evacuation", "sơ tán / sự sơ tán"], ["emergency exit", "lối thoát hiểm"], ["assembly point", "điểm tập kết"],
    ["fire extinguisher", "bình chữa cháy"], ["elevator", "thang máy"], ["roll call", "điểm danh"], ["fire drill", "diễn tập PCCC"],
    ["block", "chặn, cản"], ["personal protective equipment (PPE)", "đồ bảo hộ cá nhân"]
  ],
  doan: [
    ["When you hear the fire alarm:\n1. Stop work immediately and turn off your machine if it is safe to do so.\n2. Leave the building by the nearest emergency exit. Do not use the elevator.\n3. Do not go back to collect your personal belongings.\n4. Go to the assembly point in the front yard and stay with your team leader.",
     "Khi nghe chuông báo cháy:\n1. Dừng việc ngay và tắt máy nếu việc đó an toàn.\n2. Rời tòa nhà bằng lối thoát hiểm gần nhất. Không dùng thang máy.\n3. Không quay lại lấy đồ cá nhân.\n4. Đến điểm tập kết ở sân trước và ở cùng tổ trưởng."],
    ["Roll call\nTeam leaders must take a roll call at the assembly point and report the number of missing people to the Emergency Coordinator within 5 minutes. Nobody may return to the building until the Emergency Coordinator says it is safe.",
     "Điểm danh\nTổ trưởng phải điểm danh tại điểm tập kết và báo số người vắng cho Điều phối viên khẩn cấp trong 5 phút. Không ai được quay lại tòa nhà cho đến khi Điều phối viên thông báo an toàn."],
    ["Prevention\n- Never block emergency exits, fire extinguishers or electrical panels.\n- Smoking is only allowed in the smoking area near Gate 2.\n- Wear the required PPE in production areas at all times.",
     "Phòng ngừa\n- Không bao giờ để đồ chắn lối thoát hiểm, bình chữa cháy hoặc tủ điện.\n- Chỉ được hút thuốc ở khu vực hút thuốc gần Cổng 2.\n- Luôn mặc đồ bảo hộ bắt buộc trong khu vực sản xuất."],
    ["Fire drills\nThe company holds a fire drill twice a year. Participation is compulsory for all employees, including office staff. The next fire drill will be held on March 18, 2027 at 9:30 a.m. Emergency number: 114.",
     "Diễn tập PCCC\nCông ty diễn tập PCCC hai lần mỗi năm. Tất cả nhân viên bắt buộc tham gia, kể cả nhân viên văn phòng. Buổi diễn tập tiếp theo vào 9:30 sáng 18/03/2027. Số điện thoại khẩn cấp: 114."]
  ],
  hoi: [
    { de: "Nghe chuông báo cháy, việc đầu tiên là gì?", pa: ["Lấy đồ cá nhân", "Dừng việc và tắt máy nếu an toàn", "Gọi điện cho gia đình"], dung: 1, giai: "\"Stop work immediately and turn off your machine if it is safe to do so.\"" },
    { de: "Đúng hay sai: Có thể dùng thang máy để sơ tán nhanh hơn.", pa: ["Đúng", "Sai"], dung: 1, giai: "\"Do not use the elevator.\"" },
    { de: "Tổ trưởng phải báo số người vắng trong bao lâu?", pa: ["5 phút", "15 phút", "1 giờ"], dung: 0, giai: "\"within 5 minutes\"." },
    { de: "Ai phải tham gia diễn tập PCCC?", pa: ["Chỉ công nhân sản xuất", "Tất cả nhân viên, kể cả văn phòng", "Chỉ đội PCCC"], dung: 1, giai: "\"compulsory for all employees, including office staff\"." },
    { de: "\"assembly point\" là gì?", pa: ["Phòng họp", "Điểm tập kết", "Dây chuyền lắp ráp"], dung: 1, giai: "assembly point = nơi tập trung sau khi sơ tán." }
  ],
  meo: [
    "Văn bản an toàn dùng câu mệnh lệnh ngắn: Stop..., Leave..., Do not... Đây cũng là cách bạn nên viết khi soạn hướng dẫn cho công nhân.",
    "HR thường phụ trách tổ chức diễn tập PCCC và lưu hồ sơ huấn luyện an toàn. Nắm từ vựng này rất có ích khi phỏng vấn ở nhà máy."
  ]
}
);
