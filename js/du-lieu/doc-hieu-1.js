// NHÁNH ĐỌC VĂN BẢN HR – văn bản tiếng Anh hay gặp ở công ty FDI, kèm câu hỏi đọc hiểu.
// Cấu trúc một bài:
//   loai: loại văn bản (tiếng Anh) · tieuDe: tiêu đề văn bản
//   tu: [tiếng Anh, tiếng Việt] – từ khóa nên biết trước khi đọc
//   doan: các đoạn, mỗi đoạn là [tiếng Anh, tiếng Việt]
//         hoặc { bang: [[mục tiếng Anh, mục tiếng Việt, giá trị], ...] } – dạng bảng (phiếu lương, số liệu)
//   hoi: [{ de, pa, dung: số thứ tự, giai }] – câu hỏi đọc hiểu
//   meo: lưu ý khi đọc loại văn bản này
// Văn bản do app tự soạn để luyện đọc; con số luật lấy theo Bộ luật Lao động 2019, cần kiểm tra lại trước khi dùng thật.
// File này: d01–d06.
window.DOC_HIEU = window.DOC_HIEU || [];
DOC_HIEU.push(
{
  id: "d01", nhom: "Nội quy và chính sách", tuan: 4,
  tenVi: "Nội quy lao động: giờ làm việc và chấm công",
  loai: "Internal labor regulations (extract)", tieuDe: "Chapter II – Working Hours and Attendance",
  tu: [
    ["working hours", "giờ làm việc"], ["shift", "ca làm việc"], ["break", "giờ nghỉ giữa ca"],
    ["clock in / clock out", "chấm công vào / ra"], ["fingerprint scanner", "máy chấm công vân tay"],
    ["be late", "đi muộn"], ["leave early", "về sớm"], ["unauthorized absence", "nghỉ không phép"],
    ["consecutive", "liên tục, liền nhau"], ["disciplinary action", "hình thức kỷ luật"]
  ],
  doan: [
    ["Article 5. Working hours\nOffice staff work from 8:00 to 17:00, Monday to Friday, with a lunch break from 12:00 to 13:00. Production workers work in two shifts: Shift 1 from 6:00 to 14:00 and Shift 2 from 14:00 to 22:00, six days a week. Each shift includes a 30-minute paid meal break.",
     "Điều 5. Giờ làm việc\nNhân viên văn phòng làm từ 8:00 đến 17:00, thứ Hai đến thứ Sáu, nghỉ trưa 12:00–13:00. Công nhân sản xuất làm hai ca: Ca 1 từ 6:00 đến 14:00 và Ca 2 từ 14:00 đến 22:00, sáu ngày một tuần. Mỗi ca có 30 phút nghỉ ăn ca được trả lương."],
    ["Article 6. Attendance\nAll employees must clock in and clock out using the fingerprint scanner at the main gate. Employees who forget to clock in must report to their supervisor on the same day. The supervisor will confirm the working time on the attendance form.",
     "Điều 6. Chấm công\nMọi nhân viên phải chấm công vào và ra bằng máy vân tay ở cổng chính. Ai quên chấm công phải báo giám sát trong ngày. Giám sát sẽ xác nhận giờ làm trên phiếu chấm công."],
    ["Article 7. Lateness and leaving early\nEmployees who are late more than 3 times in a month will receive a verbal warning. Being late or leaving early for more than 30 minutes without a valid reason is counted as a half-day absence.",
     "Điều 7. Đi muộn và về sớm\nNhân viên đi muộn quá 3 lần trong tháng sẽ bị nhắc nhở bằng miệng. Đi muộn hoặc về sớm quá 30 phút không có lý do chính đáng bị tính là nghỉ nửa ngày."],
    ["Article 8. Unauthorized absence\nEmployees who are absent without permission must explain the reason to HR within 2 working days. Unauthorized absence for 5 days in total within 30 days, or 20 days in total within 365 days, may lead to dismissal in accordance with the Labor Code.",
     "Điều 8. Nghỉ không phép\nNhân viên nghỉ không phép phải giải trình lý do với phòng Nhân sự trong 2 ngày làm việc. Tự ý bỏ việc tổng cộng 5 ngày trong 30 ngày, hoặc 20 ngày trong 365 ngày, có thể bị sa thải theo Bộ luật Lao động."]
  ],
  hoi: [
    { de: "Công nhân Ca 2 làm từ mấy giờ đến mấy giờ?", pa: ["6:00 – 14:00", "14:00 – 22:00", "8:00 – 17:00"], dung: 1, giai: "\"Shift 2 from 14:00 to 22:00\"." },
    { de: "Đúng hay sai: Giờ nghỉ ăn ca 30 phút của công nhân không được trả lương.", pa: ["Đúng", "Sai"], dung: 1, giai: "\"a 30-minute paid meal break\" – paid = được trả lương." },
    { de: "Quên chấm công thì phải làm gì?", pa: ["Báo giám sát trong ngày", "Nộp phạt", "Báo phòng Nhân sự trong 2 ngày"], dung: 0, giai: "\"must report to their supervisor on the same day\"." },
    { de: "Đi muộn 40 phút không có lý do sẽ bị tính thế nào?", pa: ["Nhắc nhở bằng miệng", "Nghỉ nửa ngày", "Sa thải"], dung: 1, giai: "Quá 30 phút không lý do chính đáng → \"counted as a half-day absence\"." },
    { de: "\"in total\" trong Điều 8 nghĩa là gì?", pa: ["Liên tục", "Cộng dồn, tổng cộng", "Mỗi tháng"], dung: 1, giai: "in total = tổng cộng (cộng dồn, không cần liền nhau)." }
  ],
  meo: [
    "Văn bản quy định chia theo Article (Điều), Clause (Khoản). Đọc tiêu đề từng điều trước để biết thông tin nằm ở đâu.",
    "Chú ý các từ chỉ mức độ bắt buộc: must (bắt buộc), may (có thể), will (sẽ)."
  ]
},
{
  id: "d02", nhom: "Hợp đồng và thư từ", tuan: 5,
  tenVi: "Hợp đồng lao động (trích)",
  loai: "Labor contract (extract)", tieuDe: "Labor Contract No. 0245/2026/HDLD",
  tu: [
    ["definite-term contract", "hợp đồng xác định thời hạn"], ["probation period", "thời gian thử việc"],
    ["gross salary", "lương gộp (trước khấu trừ)"], ["allowance", "phụ cấp"], ["be entitled to", "được hưởng"],
    ["compulsory insurance", "bảo hiểm bắt buộc"], ["terminate", "chấm dứt"], ["notice", "báo trước"],
    ["unilaterally", "đơn phương"], ["in accordance with", "theo, phù hợp với"]
  ],
  doan: [
    ["Article 1. Term of contract\nType of contract: Definite-term contract of 24 months, from January 4, 2027 to January 3, 2029.\nPosition: HR Executive. Workplace: Que Vo Industrial Park, Bac Ninh.",
     "Điều 1. Thời hạn hợp đồng\nLoại hợp đồng: Hợp đồng xác định thời hạn 24 tháng, từ 04/01/2027 đến 03/01/2029.\nVị trí: Nhân viên Nhân sự. Nơi làm việc: KCN Quế Võ, Bắc Ninh."],
    ["Article 2. Probation\nThe probation period is 60 days. During probation, the employee will receive 100% of the official salary. Either party may end the probation without notice and without compensation.",
     "Điều 2. Thử việc\nThời gian thử việc là 60 ngày. Trong thời gian thử việc, người lao động nhận 100% lương chính thức. Mỗi bên có thể chấm dứt thử việc mà không cần báo trước và không phải bồi thường."],
    ["Article 3. Salary and benefits\nGross salary: 15,000,000 VND per month, including a basic salary of 12,000,000 VND and a responsibility allowance of 3,000,000 VND. Salary is paid by bank transfer on the 10th of the following month. The employee is entitled to compulsory social, health and unemployment insurance, 12 days of annual leave and a 13th-month salary depending on business results.",
     "Điều 3. Lương và phúc lợi\nLương gộp: 15.000.000 đồng/tháng, gồm lương cơ bản 12.000.000 đồng và phụ cấp trách nhiệm 3.000.000 đồng. Lương trả bằng chuyển khoản vào ngày 10 tháng sau. Người lao động được tham gia BHXH, BHYT, BHTN bắt buộc, 12 ngày phép năm và lương tháng 13 tùy kết quả kinh doanh."],
    ["Article 4. Termination\nThe employee may unilaterally terminate this contract by giving at least 30 days' notice. The company may terminate the contract only in the cases stated in the Labor Code. When the contract ends, both parties must settle all payments within 14 working days.",
     "Điều 4. Chấm dứt hợp đồng\nNgười lao động có thể đơn phương chấm dứt hợp đồng nếu báo trước ít nhất 30 ngày. Công ty chỉ được chấm dứt hợp đồng trong các trường hợp Bộ luật Lao động quy định. Khi hợp đồng chấm dứt, hai bên phải thanh toán đầy đủ trong 14 ngày làm việc."]
  ],
  hoi: [
    { de: "Hợp đồng kéo dài bao lâu?", pa: ["12 tháng", "24 tháng", "Không xác định thời hạn"], dung: 1, giai: "\"Definite-term contract of 24 months\"." },
    { de: "Lương thử việc là bao nhiêu?", pa: ["85% lương chính thức", "100% lương chính thức = 15 triệu", "12 triệu"], dung: 1, giai: "\"100% of the official salary\"." },
    { de: "Lương được trả khi nào?", pa: ["Ngày 10 tháng sau", "Cuối tháng", "Ngày 1 hằng tháng"], dung: 0, giai: "\"on the 10th of the following month\"." },
    { de: "Muốn nghỉ việc, người lao động phải báo trước bao lâu?", pa: ["3 ngày", "30 ngày", "45 ngày"], dung: 1, giai: "\"giving at least 30 days' notice\" (hợp đồng 12–36 tháng)." },
    { de: "Đúng hay sai: Lương tháng 13 được đảm bảo chắc chắn.", pa: ["Đúng", "Sai"], dung: 1, giai: "\"depending on business results\" = tùy kết quả kinh doanh, không chắc chắn." }
  ],
  meo: [
    "Trong hợp đồng, đọc kỹ con số và các cụm \"at least\" (ít nhất), \"within\" (trong vòng), \"depending on\" (tùy theo): đây là chỗ hay gây tranh chấp.",
    "Theo Bộ luật Lao động 2019, lương thử việc ít nhất bằng 85% lương chính thức; thử việc tối đa 60 ngày với công việc cần trình độ cao đẳng trở lên."
  ]
},
{
  id: "d03", nhom: "Lương và số liệu", tuan: 5,
  tenVi: "Phiếu lương",
  loai: "Payslip", tieuDe: "November 2026 · Employee: Nguyen Thi Hoa · ID: SP1023 · Department: Production",
  tu: [
    ["earnings", "các khoản thu nhập"], ["deductions", "các khoản khấu trừ"], ["basic salary", "lương cơ bản"],
    ["attendance bonus", "thưởng chuyên cần"], ["overtime (OT)", "tăng ca, làm thêm giờ"], ["gross pay", "tổng thu nhập trước khấu trừ"],
    ["personal income tax (PIT)", "thuế thu nhập cá nhân"], ["net pay", "thực lĩnh"], ["standard working days", "ngày công chuẩn"],
    ["actual working days", "ngày công thực tế"]
  ],
  doan: [
    { bang: [
      ["Standard working days", "Ngày công chuẩn", "26"],
      ["Actual working days", "Ngày công thực tế", "26"],
      ["Overtime hours (weekdays, 150%)", "Giờ tăng ca ngày thường (150%)", "20"]
    ] },
    { bang: [
      ["EARNINGS", "THU NHẬP", ""],
      ["Basic salary", "Lương cơ bản", "9,000,000"],
      ["Attendance bonus", "Thưởng chuyên cần", "500,000"],
      ["Transport allowance", "Phụ cấp đi lại", "300,000"],
      ["Overtime pay", "Tiền tăng ca", "1,298,000"],
      ["Gross pay", "Tổng thu nhập", "11,098,000"]
    ] },
    { bang: [
      ["DEDUCTIONS", "KHẤU TRỪ", ""],
      ["Social insurance (8%)", "BHXH (8%)", "720,000"],
      ["Health insurance (1.5%)", "BHYT (1,5%)", "135,000"],
      ["Unemployment insurance (1%)", "BHTN (1%)", "90,000"],
      ["Personal income tax", "Thuế TNCN", "0"],
      ["Total deductions", "Tổng khấu trừ", "945,000"]
    ] },
    ["NET PAY: 10,153,000 VND\nPaid by bank transfer on December 10, 2026.\nNote: Insurance is calculated on the basic salary. If you have any questions about this payslip, please contact HR within 5 working days.",
     "THỰC LĨNH: 10.153.000 đồng\nTrả bằng chuyển khoản ngày 10/12/2026.\nGhi chú: Bảo hiểm tính trên lương cơ bản. Có thắc mắc về phiếu lương, vui lòng liên hệ phòng Nhân sự trong 5 ngày làm việc."]
  ],
  hoi: [
    { de: "Chị Hoa thực lĩnh bao nhiêu?", pa: ["11.098.000 đồng", "10.153.000 đồng", "9.000.000 đồng"], dung: 1, giai: "Net pay = thực lĩnh = 11.098.000 − 945.000 = 10.153.000." },
    { de: "Tổng tỷ lệ bảo hiểm người lao động đóng là bao nhiêu?", pa: ["8%", "10,5%", "21,5%"], dung: 1, giai: "8% + 1,5% + 1% = 10,5% (tính trên lương cơ bản)." },
    { de: "\"Gross pay\" là gì?", pa: ["Thu nhập trước khi trừ bảo hiểm và thuế", "Tiền thực nhận", "Tiền thưởng"], dung: 0, giai: "gross = trước khấu trừ; net = sau khấu trừ." },
    { de: "Vì sao thuế TNCN bằng 0?", pa: ["Công nhân sản xuất được miễn thuế", "Thu nhập sau khi trừ bảo hiểm và giảm trừ gia cảnh chưa đến mức phải nộp thuế", "Công ty nộp thay"], dung: 1, giai: "Sau khi trừ bảo hiểm và giảm trừ gia cảnh, thu nhập tính thuế bằng 0. Phần tiền tăng ca trả cao hơn giờ thường cũng được miễn thuế." },
    { de: "Có thắc mắc về phiếu lương thì phải làm gì?", pa: ["Liên hệ phòng Nhân sự trong 5 ngày làm việc", "Gửi đơn lên giám đốc", "Đợi tháng sau"], dung: 0, giai: "\"contact HR within 5 working days\"." }
  ],
  meo: [
    "Phiếu lương luôn có 2 phần: Earnings (cộng vào) và Deductions (trừ ra). Net = Gross − Deductions.",
    "Số tiếng Anh dùng dấu phẩy ngăn hàng nghìn (9,000,000) và dấu chấm cho số thập phân (1.5%), ngược với tiếng Việt."
  ]
},
{
  id: "d04", nhom: "Nội quy và chính sách", tuan: 6,
  tenVi: "Chính sách nghỉ phép",
  loai: "Leave policy", tieuDe: "Leave Policy (HR-POL-04, effective from January 1, 2027)",
  tu: [
    ["annual leave", "phép năm"], ["seniority", "thâm niên"], ["paid leave", "nghỉ có lương"], ["unpaid leave", "nghỉ không lương"],
    ["submit", "nộp"], ["in advance", "trước"], ["approve", "phê duyệt"], ["carry over", "chuyển sang (năm sau)"],
    ["expire", "hết hạn"], ["sick leave", "nghỉ ốm"]
  ],
  doan: [
    ["1. Annual leave\nEmployees who have worked for 12 months are entitled to 12 days of paid annual leave per year. One additional day is given for every 5 years of seniority. Employees who have worked less than 12 months receive annual leave in proportion to their months of service.",
     "1. Phép năm\nNhân viên làm đủ 12 tháng được 12 ngày phép năm có lương. Cứ 5 năm thâm niên được thêm 1 ngày. Nhân viên làm chưa đủ 12 tháng được phép năm tương ứng với số tháng làm việc."],
    ["2. How to request leave\nEmployees must submit a leave request on the HR system at least 3 working days in advance. For leave of more than 3 consecutive days, the request must be submitted 2 weeks in advance and approved by the Department Manager.",
     "2. Cách xin nghỉ\nNhân viên phải gửi đơn nghỉ phép trên hệ thống nhân sự trước ít nhất 3 ngày làm việc. Nghỉ quá 3 ngày liên tiếp phải gửi đơn trước 2 tuần và được Trưởng bộ phận phê duyệt."],
    ["3. Unused leave\nUnused annual leave can be carried over to the following year and must be used before March 31. After this date, carried-over leave will expire. Leave that is not used when an employee resigns will be paid in cash.",
     "3. Phép chưa dùng\nPhép năm chưa dùng được chuyển sang năm sau và phải dùng trước 31/3. Sau ngày này, phép chuyển sang sẽ hết hạn. Phép chưa nghỉ khi nhân viên nghỉ việc sẽ được trả bằng tiền."],
    ["4. Personal leave with pay\nEmployees are entitled to paid personal leave in these cases: own marriage (3 days), marriage of a child (1 day), death of a parent, spouse or child (3 days).\n5. Sick leave\nSick leave must be supported by a medical certificate. Sick leave allowance is paid by the Social Insurance Agency, not by the company.",
     "4. Nghỉ việc riêng có lương\nNhân viên được nghỉ việc riêng hưởng lương trong các trường hợp: bản thân kết hôn (3 ngày), con kết hôn (1 ngày), bố mẹ, vợ/chồng hoặc con mất (3 ngày).\n5. Nghỉ ốm\nNghỉ ốm phải có giấy chứng nhận của cơ sở y tế. Trợ cấp ốm đau do cơ quan BHXH chi trả, không phải công ty."]
  ],
  hoi: [
    { de: "Nhân viên có 10 năm thâm niên được bao nhiêu ngày phép năm?", pa: ["12 ngày", "13 ngày", "14 ngày"], dung: 2, giai: "12 + 1 ngày cho mỗi 5 năm: 10 năm → 12 + 2 = 14." },
    { de: "Muốn nghỉ 5 ngày liên tiếp, phải gửi đơn trước bao lâu?", pa: ["3 ngày làm việc", "1 tuần", "2 tuần"], dung: 2, giai: "Quá 3 ngày liên tiếp → \"submitted 2 weeks in advance\"." },
    { de: "Phép chuyển sang năm sau phải dùng trước ngày nào?", pa: ["31/1", "31/3", "31/12"], dung: 1, giai: "\"must be used before March 31\"." },
    { de: "Đúng hay sai: Khi nghỉ việc, phép chưa dùng bị mất.", pa: ["Đúng", "Sai"], dung: 1, giai: "\"will be paid in cash\" = được trả bằng tiền." },
    { de: "Ai trả tiền trợ cấp nghỉ ốm?", pa: ["Công ty", "Cơ quan BHXH", "Công đoàn"], dung: 1, giai: "\"paid by the Social Insurance Agency, not by the company\"." }
  ],
  meo: [
    "Chính sách thường có mã số và ngày hiệu lực (effective from) ở đầu. Khi trả lời nhân viên, dẫn chiếu mã này: \"According to HR-POL-04, ...\".",
    "Tìm nhanh con số: lướt văn bản tìm chữ số và các từ \"days\", \"weeks\", \"before\"."
  ]
},
{
  id: "d05", nhom: "Hợp đồng và thư từ", tuan: 7,
  tenVi: "Thư mời làm việc (offer letter)",
  loai: "Offer letter", tieuDe: "Letter of Offer – HR & Admin Supervisor",
  tu: [
    ["offer", "lời mời làm việc"], ["be pleased to", "vui mừng (trang trọng)"], ["commencement date", "ngày bắt đầu làm việc"],
    ["report to", "báo cáo cho"], ["annual review", "đánh giá hằng năm"], ["performance bonus", "thưởng hiệu quả công việc"],
    ["premium health insurance", "bảo hiểm sức khỏe cao cấp"], ["confidential", "bảo mật"], ["sign and return", "ký và gửi lại"],
    ["lapse", "hết hiệu lực"]
  ],
  doan: [
    ["Dear Mr. Nguyen Van Linh,\nWe are pleased to offer you the position of HR & Admin Supervisor at Hanam Electronics Vietnam Co., Ltd. You will report to the HR Manager. Your commencement date will be February 22, 2027.",
     "Anh Nguyễn Văn Linh thân mến,\nChúng tôi vui mừng mời anh vào vị trí Giám sát Hành chính – Nhân sự tại Công ty TNHH Hanam Electronics Việt Nam. Anh sẽ báo cáo cho Trưởng phòng Nhân sự. Ngày bắt đầu làm việc là 22/02/2027."],
    ["Compensation and benefits:\n- Gross monthly salary: 22,000,000 VND\n- Performance bonus: up to 2 months' salary per year, based on company and individual results\n- Lunch at the company canteen, shuttle bus\n- Premium health insurance for you and one family member\n- Annual salary review in April",
     "Lương và phúc lợi:\n- Lương gộp hằng tháng: 22.000.000 đồng\n- Thưởng hiệu quả: tối đa 2 tháng lương mỗi năm, dựa trên kết quả của công ty và cá nhân\n- Ăn trưa tại căng tin, xe đưa đón\n- Bảo hiểm sức khỏe cao cấp cho anh và một người thân\n- Xét tăng lương hằng năm vào tháng 4"],
    ["The probation period is 2 months at 100% of the salary. This offer is conditional on a satisfactory reference check and health check.\nThe terms of this offer are confidential. Please do not share them with other employees.",
     "Thời gian thử việc là 2 tháng, hưởng 100% lương. Lời mời này có điều kiện: kết quả xác minh tham chiếu và khám sức khỏe đạt yêu cầu.\nCác điều khoản trong thư này là bảo mật. Vui lòng không chia sẻ với nhân viên khác."],
    ["To accept this offer, please sign and return a copy of this letter by February 5, 2027. If we do not receive your reply by this date, this offer will lapse.\nWe look forward to welcoming you to our team.\nSincerely,\nKim Hye-jin, HR Manager",
     "Để nhận lời, vui lòng ký và gửi lại một bản thư này trước 05/02/2027. Nếu chúng tôi không nhận được phản hồi trước ngày này, lời mời sẽ hết hiệu lực.\nChúng tôi mong được chào đón anh.\nTrân trọng,\nKim Hye-jin, Trưởng phòng Nhân sự"]
  ],
  hoi: [
    { de: "Thưởng hiệu quả tối đa là bao nhiêu?", pa: ["1 tháng lương", "2 tháng lương", "22 triệu cố định"], dung: 1, giai: "\"up to 2 months' salary per year\" – up to = tối đa." },
    { de: "Lời mời có điều kiện gì?", pa: ["Xác minh tham chiếu và khám sức khỏe đạt", "Đạt bài kiểm tra tiếng Anh", "Không có điều kiện"], dung: 0, giai: "\"conditional on a satisfactory reference check and health check\"." },
    { de: "Bảo hiểm sức khỏe dành cho ai?", pa: ["Chỉ nhân viên", "Nhân viên và một người thân", "Cả gia đình"], dung: 1, giai: "\"for you and one family member\"." },
    { de: "Nếu không trả lời trước 5/2/2027 thì sao?", pa: ["Lời mời hết hiệu lực", "Tự động được nhận", "Công ty gọi điện nhắc"], dung: 0, giai: "\"this offer will lapse\" = hết hiệu lực." },
    { de: "\"The terms of this offer are confidential\" nghĩa là gì?", pa: ["Điều khoản có thể thương lượng", "Điều khoản cần giữ bí mật", "Điều khoản sẽ thay đổi"], dung: 1, giai: "confidential = bảo mật, không chia sẻ." }
  ],
  meo: [
    "Trước khi ký thư mời, kiểm tra: lương gross hay net, thưởng \"up to\" (tối đa, không chắc chắn), thử việc bao nhiêu %, hạn trả lời.",
    "Câu \"This offer is conditional on ...\" cho biết lời mời chỉ có hiệu lực khi bạn đáp ứng điều kiện."
  ]
},
{
  id: "d06", nhom: "Hợp đồng và thư từ", tuan: 8,
  tenVi: "Mô tả công việc (job description)",
  loai: "Job description", tieuDe: "Job Description – HR Generalist (Manufacturing, 1,200 employees)",
  tu: [
    ["key responsibilities", "nhiệm vụ chính"], ["end-to-end", "trọn vẹn từ đầu đến cuối"], ["onboarding", "tiếp nhận, hội nhập nhân viên mới"],
    ["C&B (compensation and benefits)", "lương thưởng và phúc lợi"], ["labor relations", "quan hệ lao động"], ["requirements", "yêu cầu"],
    ["proficiency", "thành thạo"], ["preferred", "ưu tiên"], ["fluent", "lưu loát"], ["attention to detail", "cẩn thận, tỉ mỉ"]
  ],
  doan: [
    ["Key responsibilities\n- Manage end-to-end recruitment for operators and staff, from job posting to onboarding\n- Prepare monthly payroll for 1,200 employees and handle social insurance, health insurance and PIT procedures\n- Maintain employee records and HR reports (headcount, turnover, overtime)\n- Support labor relations: handle employee complaints and disciplinary procedures in accordance with the law",
     "Nhiệm vụ chính\n- Quản lý tuyển dụng trọn vẹn cho công nhân và nhân viên, từ đăng tin đến tiếp nhận người mới\n- Làm lương hằng tháng cho 1.200 nhân viên, làm thủ tục BHXH, BHYT và thuế TNCN\n- Quản lý hồ sơ nhân viên và báo cáo nhân sự (số lượng, tỷ lệ nghỉ việc, tăng ca)\n- Hỗ trợ quan hệ lao động: xử lý khiếu nại của nhân viên và thủ tục kỷ luật đúng luật"],
    ["Requirements\n- Bachelor's degree in Human Resources, Law, Business or a related field\n- At least 3 years of HR experience, preferably in a manufacturing company\n- Good knowledge of Vietnamese labor law and social insurance regulations\n- Proficiency in Excel (VLOOKUP, pivot tables); experience with HR software is a plus",
     "Yêu cầu\n- Tốt nghiệp đại học ngành Nhân sự, Luật, Kinh doanh hoặc ngành liên quan\n- Ít nhất 3 năm kinh nghiệm nhân sự, ưu tiên ở công ty sản xuất\n- Hiểu rõ luật lao động và quy định BHXH Việt Nam\n- Thành thạo Excel (VLOOKUP, pivot table); có kinh nghiệm dùng phần mềm nhân sự là lợi thế"],
    ["Language and skills\n- English: intermediate level (able to write emails and communicate with foreign managers). Korean is preferred.\n- Strong attention to detail and ability to work under pressure\n- Good communication skills with workers at all levels",
     "Ngôn ngữ và kỹ năng\n- Tiếng Anh: trung cấp (viết được email, giao tiếp với quản lý nước ngoài). Ưu tiên biết tiếng Hàn.\n- Rất cẩn thận và chịu được áp lực\n- Giao tiếp tốt với người lao động ở mọi cấp"],
    ["We offer\n- Competitive salary (negotiable) and 13th-month salary\n- Annual company trip and health check\n- Training and career development opportunities\nHow to apply: Send your CV in English to recruitment@hanam-vn.com with the subject \"HR Generalist – Your Name\" before January 15.",
     "Quyền lợi\n- Lương cạnh tranh (thương lượng) và lương tháng 13\n- Du lịch công ty và khám sức khỏe hằng năm\n- Cơ hội đào tạo và phát triển nghề nghiệp\nCách ứng tuyển: Gửi CV tiếng Anh đến recruitment@hanam-vn.com với tiêu đề \"HR Generalist – Họ tên\" trước 15/1."]
  ],
  hoi: [
    { de: "Vị trí này yêu cầu bao nhiêu năm kinh nghiệm?", pa: ["Ít nhất 1 năm", "Ít nhất 3 năm", "Ít nhất 5 năm"], dung: 1, giai: "\"At least 3 years of HR experience\"." },
    { de: "\"Korean is preferred\" nghĩa là gì?", pa: ["Bắt buộc biết tiếng Hàn", "Biết tiếng Hàn là ưu tiên, không bắt buộc", "Không cần tiếng Anh nếu biết tiếng Hàn"], dung: 1, giai: "preferred = ưu tiên (có thì tốt, không có vẫn được)." },
    { de: "Công việc làm lương cho bao nhiêu người?", pa: ["120", "1.200", "12.000"], dung: 1, giai: "\"monthly payroll for 1,200 employees\"." },
    { de: "Gửi CV thế nào?", pa: ["CV tiếng Việt qua Zalo", "CV tiếng Anh qua email, tiêu đề đúng mẫu, trước 15/1", "Nộp trực tiếp ở cổng"], dung: 1, giai: "\"Send your CV in English ... with the subject ... before January 15\"." },
    { de: "Với kinh nghiệm của bạn (gần 5 năm HR, tuyển số lượng lớn, làm lương, BHXH), bạn đáp ứng phần nào tốt nhất?", pa: ["Nhiệm vụ chính và yêu cầu kinh nghiệm", "Chỉ phần tiếng Hàn", "Không phần nào"], dung: 0, giai: "Kinh nghiệm tuyển dụng, làm lương, BHXH khớp với Key responsibilities và yêu cầu ≥ 3 năm. Phần cần cố gắng là tiếng Anh giao tiếp." }
  ],
  meo: [
    "Đọc JD khi đi tìm việc: tách thành phần bắt buộc (must, at least, required) và phần ưu tiên (preferred, a plus). Thiếu phần ưu tiên vẫn nên nộp.",
    "Dùng lại từ khóa trong JD khi viết CV và trả lời phỏng vấn: end-to-end recruitment, payroll, labor relations."
  ]
}
);
