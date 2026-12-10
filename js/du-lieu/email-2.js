// EMAIL THEO TÌNH HUỐNG – nhóm 2: Lương, phúc lợi, BHXH, thuế, nghỉ việc (e11–e20).
// Cấu trúc: xem email-1.js. Con số về luật chỉ để luyện viết; kiểm tra văn bản gốc trước khi dùng thật.
window.EMAIL = window.EMAIL || [];
EMAIL.push(
{
  id: "e11", nhom: "Lương và phúc lợi", tuan: 5,
  tenVi: "Nhân viên phàn nàn lương bị sai",
  den: {
    tu: "Vo Thi Hong (Warehouse)", tieuDe: "My salary is wrong",
    noiDung: "Hi HR,\n\nI checked my payslip for November, and I think my overtime is wrong. I worked 18 hours of overtime, but the payslip shows only 10 hours.\n\nPlease check and fix it. I need this money.\n\nHong",
    dich: "Chào phòng Nhân sự,\n\nTôi kiểm tra phiếu lương tháng 11 và nghĩ tiền tăng ca bị sai. Tôi làm 18 giờ tăng ca, nhưng phiếu lương chỉ ghi 10 giờ.\n\nNhờ anh chị kiểm tra và sửa giúp. Tôi cần số tiền này.\n\nHồng"
  },
  hoi: [
    { de: "Phiếu lương ghi bao nhiêu giờ tăng ca?", pa: ["18 giờ", "10 giờ", "8 giờ"], dung: 1, giai: "\"the payslip shows only 10 hours\"." },
    { de: "Bạn nên trả lời thế nào trước khi kiểm tra xong?", pa: ["Chưa trả lời, đợi kiểm tra xong", "Trả lời ngay: đã nhận, đang kiểm tra, hẹn ngày báo lại", "Nói chắc chắn là phiếu lương đúng"], dung: 1, giai: "Trả lời ngay để nhân viên yên tâm, kèm ngày báo lại cụ thể." }
  ],
  cum: [
    ["Thank you for letting me know.", "Cảm ơn chị đã báo."],
    ["I'm checking your timesheet with your supervisor.", "Tôi đang kiểm tra bảng chấm công với giám sát của chị."],
    ["If there is a mistake, we will pay the difference in ...", "Nếu có sai sót, chúng tôi sẽ trả phần chênh lệch vào ..."],
    ["I will get back to you by ...", "Tôi sẽ phản hồi chị trước ..."],
    ["Sorry for the trouble.", "Xin lỗi vì sự phiền phức."]
  ],
  meo: [
    "Email về tiền lương: trả lời trong ngày, giọng bình tĩnh, cụ thể. Chưa kiểm tra thì đừng nhận lỗi, cũng đừng nói phiếu lương đúng.",
    "Nói rõ cách xử lý nếu sai: trả bù vào kỳ nào, hay chuyển khoản riêng."
  ],
  yeuCau: "Cảm ơn đã báo; đang đối chiếu bảng chấm công với giám sát kho; báo lại trước thứ Tư; nếu sai sẽ chuyển khoản phần thiếu trong tuần này; xin lỗi vì phiền phức.",
  y: [
    ["Cảm ơn đã báo", "thank"],
    ["Đang kiểm tra bảng chấm công", "check|timesheet"],
    ["Hẹn ngày báo lại", "wednesday|get back"],
    ["Cách trả bù nếu sai", "difference|transfer|pay"],
    ["Xin lỗi / thông cảm", "sorry|apolog"]
  ],
  mau: "Hi Hong,\n\nThank you for letting me know. I'm checking your timesheet with the Warehouse Supervisor now.\n\nI will get back to you by Wednesday. If there is a mistake, we will transfer the difference to your bank account this week.\n\nSorry for the trouble.\n\nBest regards,\nLinh\nHR Department"
},
{
  id: "e12", nhom: "Lương và phúc lợi", tuan: 5,
  tenVi: "Nhân viên hỏi số ngày phép còn lại",
  den: {
    tu: "Nguyen Thanh Long (IT)", tieuDe: "Annual leave balance",
    noiDung: "Hi Linh,\n\nHow many days of annual leave do I have left this year? I want to take 3 days off before Tet. Also, can I carry over unused leave to next year?\n\nThanks,\nLong",
    dich: "Chào Linh,\n\nNăm nay anh còn bao nhiêu ngày phép? Anh muốn nghỉ 3 ngày trước Tết. Ngoài ra, phép chưa dùng có được chuyển sang năm sau không?\n\nCảm ơn,\nLong"
  },
  hoi: [
    { de: "\"carry over unused leave\" nghĩa là gì?", pa: ["Chuyển phép chưa dùng sang năm sau", "Đổi phép lấy tiền", "Nghỉ không lương"], dung: 0, giai: "carry over = chuyển sang (kỳ sau); unused leave = phép chưa dùng." },
    { de: "Anh Long muốn nghỉ mấy ngày?", pa: ["2 ngày", "3 ngày", "5 ngày"], dung: 1, giai: "\"I want to take 3 days off before Tet.\"" }
  ],
  cum: [
    ["You have ... days of annual leave left.", "Anh còn ... ngày phép năm."],
    ["Please submit your leave request on the HR system.", "Anh vui lòng gửi đơn nghỉ phép trên hệ thống nhân sự."],
    ["Your manager needs to approve it.", "Quản lý của anh cần duyệt đơn."],
    ["According to company policy, ...", "Theo quy định công ty, ..."],
    ["Unused leave can be carried over until ...", "Phép chưa dùng được chuyển sang đến ..."]
  ],
  meo: [
    "Theo Bộ luật Lao động, nhân viên làm đủ năm có 12 ngày phép, cứ 5 năm thâm niên được thêm 1 ngày. Chuyển phép sang năm sau hay không là do quy định công ty.",
    "Trả lời câu hỏi chính (số ngày) ngay câu đầu tiên."
  ],
  yeuCau: "Anh còn 5 ngày phép; nghỉ 3 ngày được, gửi đơn trên hệ thống, quản lý duyệt; phép chưa dùng được chuyển sang đến hết 31/3 năm sau.",
  y: [
    ["Số ngày phép còn lại (5)", "5|five"],
    ["Cách xin nghỉ: gửi đơn trên hệ thống", "submit|request|system"],
    ["Cần quản lý duyệt", "approve|manager"],
    ["Chuyển phép đến 31/3", "march|carry"]
  ],
  mau: "Hi Long,\n\nYou have 5 days of annual leave left this year, so you can take 3 days off before Tet.\n\nPlease submit your leave request on the HR system. Your manager needs to approve it at least 3 days in advance.\n\nAccording to company policy, unused leave can be carried over until March 31 next year.\n\nBest regards,\nLinh"
},
{
  id: "e13", nhom: "Lương và phúc lợi", tuan: 6,
  tenVi: "Nhân viên hỏi về chế độ thai sản",
  den: {
    tu: "Tran Thu Trang (Accounting)", tieuDe: "Maternity leave",
    noiDung: "Dear Linh,\n\nI'm pregnant, and my due date is April 10. Could you tell me how long my maternity leave is and what I need to prepare to receive the maternity benefit?\n\nThank you so much,\nTrang",
    dich: "Linh thân mến,\n\nChị đang mang thai, dự sinh ngày 10/4. Em cho chị biết chị được nghỉ thai sản bao lâu và cần chuẩn bị gì để nhận tiền thai sản nhé.\n\nCảm ơn em nhiều,\nTrang"
  },
  hoi: [
    { de: "\"due date\" trong email này là gì?", pa: ["Hạn nộp hồ sơ", "Ngày dự sinh", "Ngày bắt đầu nghỉ"], dung: 1, giai: "due date (khi nói về mang thai) = ngày dự sinh." },
    { de: "Chị Trang hỏi mấy điều?", pa: ["Thời gian nghỉ thai sản và giấy tờ cần chuẩn bị", "Lương tháng 4", "Bảo hiểm y tế cho con"], dung: 0, giai: "\"how long my maternity leave is\" và \"what I need to prepare\"." }
  ],
  cum: [
    ["Congratulations!", "Chúc mừng chị!"],
    ["You are entitled to ... months of maternity leave.", "Chị được hưởng ... tháng nghỉ thai sản."],
    ["The benefit is paid by the Social Insurance Agency.", "Tiền trợ cấp do cơ quan BHXH chi trả."],
    ["After the birth, please send us ...", "Sau khi sinh, chị vui lòng gửi chúng em ..."],
    ["a copy of the birth certificate", "bản sao giấy khai sinh"]
  ],
  meo: [
    "Theo luật BHXH, lao động nữ được nghỉ 6 tháng khi sinh con, cần đóng BHXH đủ 6 tháng trong 12 tháng trước khi sinh. Hãy kiểm tra lại quy định mới nhất trước khi gửi.",
    "Chủ đề cá nhân: mở đầu bằng lời chúc mừng, rồi mới vào thông tin."
  ],
  yeuCau: "Chúc mừng; được nghỉ 6 tháng; tiền thai sản do BHXH trả qua công ty; sau khi sinh gửi bản sao giấy khai sinh hoặc giấy chứng sinh; báo ngày nghỉ dự kiến trước 2 tuần.",
  y: [
    ["Chúc mừng", "congratulation"],
    ["Nghỉ 6 tháng", "6|six"],
    ["Tiền do BHXH trả", "social insurance"],
    ["Giấy tờ sau sinh", "birth certificate|certificate"],
    ["Báo ngày nghỉ trước", "advance|before|let me know"]
  ],
  mau: "Dear Trang,\n\nCongratulations!\n\nYou are entitled to 6 months of maternity leave. The maternity benefit is paid by the Social Insurance Agency, and the company will submit the documents for you.\n\nAfter the birth, please send us a copy of the birth certificate or the birth notice from the hospital. Also, please let me know your planned start date of leave at least 2 weeks in advance.\n\nIf you have any questions, feel free to ask me.\n\nBest regards,\nLinh"
},
{
  id: "e14", nhom: "Lương và phúc lợi", tuan: 6,
  tenVi: "Kế toán hỏi số liệu để chốt lương",
  den: {
    tu: "Mai Phuong (Chief Accountant)", tieuDe: "Payroll data for December",
    noiDung: "Hi Linh,\n\nWe need to close the payroll for December. Please send me the final overtime data and the list of new hires and resignations by Monday noon.\n\nAlso, are there any salary changes this month?\n\nThanks,\nPhuong",
    dich: "Chào Linh,\n\nBên chị cần chốt lương tháng 12. Em gửi chị số liệu tăng ca cuối cùng và danh sách người mới vào, người nghỉ việc trước trưa thứ Hai nhé.\n\nNgoài ra, tháng này có ai thay đổi lương không?\n\nCảm ơn,\nPhương"
  },
  hoi: [
    { de: "Hạn gửi số liệu là khi nào?", pa: ["Trưa thứ Hai", "Chiều thứ Sáu", "Cuối tháng"], dung: 0, giai: "\"by Monday noon\"." },
    { de: "Chị Phương cần những gì?", pa: ["Chỉ số liệu tăng ca", "Tăng ca, danh sách người mới/người nghỉ, thay đổi lương", "Bảng chấm công gốc"], dung: 1, giai: "overtime data + new hires and resignations + salary changes." }
  ],
  cum: [
    ["Please find attached ...", "Đính kèm là ..."],
    ["the final overtime data", "số liệu tăng ca cuối cùng"],
    ["There are ... salary changes this month:", "Tháng này có ... thay đổi lương:"],
    ["effective from ...", "có hiệu lực từ ..."],
    ["Please let me know if anything is unclear.", "Chị thấy chỗ nào chưa rõ thì báo em nhé."]
  ],
  meo: [
    "Email gửi số liệu: nói rõ file đính kèm gồm gì, có mấy thay đổi, để kế toán khỏi phải mở từng file để đoán.",
    "Nhớ đính kèm file thật. Câu \"Please find attached\" mà quên file là lỗi rất hay gặp."
  ],
  yeuCau: "Gửi kèm 2 file (tăng ca; người mới vào 15 người, nghỉ việc 9 người); có 2 thay đổi lương: anh Hùng lên tổ trưởng, chị Lan hết thử việc, hiệu lực từ 1/12; báo nếu có gì chưa rõ.",
  y: [
    ["Nói có file đính kèm", "attached|attachment"],
    ["Số người mới / nghỉ việc", "15|9|new hire|resignation"],
    ["Nêu thay đổi lương", "salary change|promot|probation"],
    ["Ngày hiệu lực", "effective|december 1"],
    ["Mời hỏi nếu chưa rõ", "let me know|unclear|question"]
  ],
  mau: "Hi Phuong,\n\nPlease find attached the December payroll data:\n1. Final overtime data for all departments\n2. New hires (15 people) and resignations (9 people)\n\nThere are 2 salary changes this month, both effective from December 1:\n- Nguyen Van Hung: promoted to Team Leader\n- Tran Thi Lan: completed probation\n\nPlease let me know if anything is unclear.\n\nThanks,\nLinh"
},
{
  id: "e15", nhom: "Lương và phúc lợi", tuan: 7,
  tenVi: "Sếp nước ngoài hỏi về thưởng Tết",
  den: {
    tu: "Mr. Chen (Factory Director)", tieuDe: "Question about 13th-month salary",
    noiDung: "Linh,\n\nSome workers asked me about the Tet bonus. Is the 13th-month salary required by Vietnamese law? What do other factories in this area usually pay?\n\nPlease advise.\n\nChen",
    dich: "Linh,\n\nMột số công nhân hỏi tôi về thưởng Tết. Lương tháng 13 có bắt buộc theo luật Việt Nam không? Các nhà máy khác trong khu vực thường trả bao nhiêu?\n\nEm tư vấn giúp.\n\nChen"
  },
  hoi: [
    { de: "\"Please advise\" nghĩa là gì?", pa: ["Vui lòng tư vấn/cho ý kiến", "Vui lòng quảng cáo", "Vui lòng ký"], dung: 0, giai: "Please advise = xin cho ý kiến / tư vấn giúp." },
    { de: "Sếp hỏi mấy điều?", pa: ["Lương tháng 13 có bắt buộc không, và thị trường trả bao nhiêu", "Ngày nghỉ Tết", "Danh sách công nhân"], dung: 0, giai: "\"Is the 13th-month salary required ...? What do other factories ... usually pay?\"" }
  ],
  cum: [
    ["Under the Labor Code, ... is not mandatory.", "Theo Bộ luật Lao động, ... không bắt buộc."],
    ["It depends on the company's business results.", "Tùy thuộc kết quả kinh doanh của công ty."],
    ["However, it is common practice in Vietnam.", "Tuy nhiên, đây là thông lệ phổ biến ở Việt Nam."],
    ["Most factories in this area pay ...", "Phần lớn nhà máy trong khu vực trả ..."],
    ["I recommend that we ...", "Em đề xuất chúng ta ..."]
  ],
  meo: [
    "Theo Bộ luật Lao động 2019, thưởng (kể cả thưởng Tết) do người sử dụng lao động quyết định, không bắt buộc, nếu hợp đồng và quy chế công ty không cam kết.",
    "Sếp hỏi để quyết định: trả lời thẳng câu hỏi luật → thông tin thị trường → đề xuất của bạn."
  ],
  yeuCau: "Lương tháng 13 không bắt buộc theo luật, công ty tự quyết; nhưng là thông lệ, công nhân rất mong đợi; nhà máy trong khu thường trả 1 tháng lương cơ bản; đề xuất trả 1 tháng lương, thông báo trước giữa tháng 1 để giữ người sau Tết.",
  y: [
    ["Không bắt buộc theo luật", "not mandatory|not required|not compulsory"],
    ["Thông lệ / công nhân mong đợi", "common|practice|expect"],
    ["Mức thị trường: 1 tháng lương", "one month|1 month"],
    ["Đề xuất của bạn", "recommend|suggest"],
    ["Lý do: giữ người sau Tết", "turnover|retain|keep|after tet"]
  ],
  mau: "Dear Mr. Chen,\n\nUnder the Labor Code, the 13th-month salary is not mandatory. The company can decide based on business results.\n\nHowever, it is common practice in Vietnam, and workers expect it. Most factories in this industrial park pay one month of basic salary.\n\nI recommend that we pay one month of basic salary and announce it before mid-January. This will help us keep workers after Tet.\n\nBest regards,\nLinh"
},
{
  id: "e16", nhom: "Lương và phúc lợi", tuan: 8,
  tenVi: "Chuyên gia nước ngoài hỏi gia hạn giấy phép lao động",
  den: {
    tu: "Tanaka Hiroshi (Technical Advisor)", tieuDe: "Work permit expiring",
    noiDung: "Hello Linh,\n\nMy work permit will expire on March 15. What should I do to extend it? Which documents do you need from me, and how long does it take?\n\nThank you,\nTanaka",
    dich: "Chào Linh,\n\nGiấy phép lao động của tôi sẽ hết hạn ngày 15/3. Tôi cần làm gì để gia hạn? Bạn cần những giấy tờ gì từ tôi, và mất bao lâu?\n\nCảm ơn,\nTanaka"
  },
  hoi: [
    { de: "Giấy phép lao động của ông Tanaka hết hạn khi nào?", pa: ["15/3", "15/1", "31/3"], dung: 0, giai: "\"My work permit will expire on March 15.\"" },
    { de: "\"extend\" nghĩa là gì?", pa: ["Hủy", "Gia hạn", "Dịch thuật"], dung: 1, giai: "extend = gia hạn, kéo dài." }
  ],
  cum: [
    ["The company will handle the extension for you.", "Công ty sẽ làm thủ tục gia hạn cho ông."],
    ["We need the following documents from you:", "Chúng tôi cần các giấy tờ sau từ ông:"],
    ["a health certificate issued within 12 months", "giấy khám sức khỏe cấp trong vòng 12 tháng"],
    ["The process usually takes about ... working days.", "Thủ tục thường mất khoảng ... ngày làm việc."],
    ["We need to submit the application at least ... days before ...", "Chúng tôi cần nộp hồ sơ ít nhất ... ngày trước ..."]
  ],
  meo: [
    "Thủ tục giấy phép lao động thay đổi theo nghị định mới. Kiểm tra quy định hiện hành và hỏi Sở Lao động trước khi hứa thời gian.",
    "Đặt hạn nộp giấy tờ cho người nước ngoài sớm hơn hạn thật 1–2 tuần để có thời gian sửa nếu thiếu."
  ],
  yeuCau: "Công ty sẽ làm thủ tục; cần: hộ chiếu (bản sao), giấy khám sức khỏe mới, 2 ảnh 4x6; gửi trước 15/1; nộp hồ sơ khoảng 45 ngày trước khi hết hạn; xử lý khoảng 5–10 ngày làm việc.",
  y: [
    ["Công ty làm thủ tục", "handle|company will|we will"],
    ["Hộ chiếu", "passport"],
    ["Giấy khám sức khỏe", "health"],
    ["Ảnh", "photo"],
    ["Hạn gửi giấy tờ / thời gian xử lý", "january|working days|before"]
  ],
  mau: "Hello Mr. Tanaka,\n\nThe company will handle the work permit extension for you.\n\nWe need the following documents from you by January 15:\n- A copy of your passport\n- A new health certificate (issued within 12 months)\n- 2 photos (4x6, white background)\n\nWe will submit the application about 45 days before the expiry date. The process usually takes about 5–10 working days.\n\nPlease let me know if you have any questions.\n\nBest regards,\nLinh"
},
{
  id: "e17", nhom: "Lương và phúc lợi", tuan: 8,
  tenVi: "Người đã nghỉ việc hỏi về sổ BHXH",
  den: {
    tu: "Ly Van Thang", tieuDe: "Social insurance book",
    noiDung: "Dear HR,\n\nMy last working day was November 30. When can I get my social insurance book back? My new company needs it.\n\nAlso, will I receive my final salary on the normal payday?\n\nThank you,\nThang",
    dich: "Kính gửi phòng Nhân sự,\n\nNgày làm việc cuối cùng của tôi là 30/11. Khi nào tôi nhận lại được sổ BHXH? Công ty mới của tôi cần sổ.\n\nNgoài ra, tôi có nhận lương cuối vào ngày trả lương bình thường không?\n\nCảm ơn,\nThắng"
  },
  hoi: [
    { de: "Vì sao anh Thắng cần sổ BHXH?", pa: ["Để rút tiền BHXH một lần", "Công ty mới cần sổ", "Để đi khám bệnh"], dung: 1, giai: "\"My new company needs it.\"" },
    { de: "Câu hỏi thứ hai về gì?", pa: ["Lương cuối cùng", "Thưởng Tết", "Ngày phép"], dung: 0, giai: "\"will I receive my final salary on the normal payday?\"" }
  ],
  cum: [
    ["We are closing your social insurance book.", "Chúng tôi đang chốt sổ BHXH cho anh."],
    ["It will be ready by ...", "Sổ sẽ có trước ..."],
    ["You can collect it at ... or we can send it by post.", "Anh có thể nhận ở ... hoặc chúng tôi gửi bưu điện."],
    ["Your final salary will be paid on ...", "Lương cuối của anh sẽ được trả vào ..."],
    ["including payment for unused annual leave", "bao gồm tiền những ngày phép chưa nghỉ"]
  ],
  meo: [
    "Bộ luật Lao động yêu cầu công ty hoàn tất chốt sổ và trả lại sổ, thanh toán các khoản trong 14 ngày làm việc kể từ khi chấm dứt hợp đồng (một số trường hợp được kéo dài đến 30 ngày).",
    "Đưa sẵn 2 cách nhận sổ (đến lấy hoặc gửi bưu điện) cho người đã nghỉ việc."
  ],
  yeuCau: "Đang chốt sổ, có trước 18/12; nhận ở phòng Nhân sự (mang căn cước) hoặc gửi bưu điện; lương cuối trả ngày 10/12 như thường lệ, gồm tiền 2 ngày phép chưa nghỉ.",
  y: [
    ["Đang chốt sổ", "closing|process"],
    ["Ngày có sổ", "december 18|18"],
    ["Cách nhận sổ", "collect|post|pick"],
    ["Ngày trả lương cuối", "december 10|payday|10"],
    ["Tiền phép chưa nghỉ", "unused|leave"]
  ],
  mau: "Dear Thang,\n\nWe are closing your social insurance book now. It will be ready by December 18. You can collect it at the HR office (please bring your ID card), or we can send it to you by post.\n\nYour final salary will be paid on December 10, as usual. It includes payment for your 2 days of unused annual leave.\n\nBest regards,\nLinh\nHR Department"
},
{
  id: "e18", nhom: "Lương và phúc lợi", tuan: 9,
  tenVi: "Sếp hỏi nên chọn gói bảo hiểm sức khỏe nào",
  den: {
    tu: "Emma Wilson (General Director)", tieuDe: "Health insurance quotes",
    noiDung: "Hi Linh,\n\nYou sent me two health insurance quotes last week. I don't have time to read all the details. Which one do you recommend, and why?\n\nEmma",
    dich: "Chào Linh,\n\nTuần trước em gửi chị hai báo giá bảo hiểm sức khỏe. Chị không có thời gian đọc hết chi tiết. Em đề xuất gói nào, và tại sao?\n\nEmma"
  },
  hoi: [
    { de: "Chị Emma muốn gì?", pa: ["Đọc lại toàn bộ chi tiết", "Lời đề xuất ngắn kèm lý do", "Thêm báo giá thứ ba"], dung: 1, giai: "\"Which one do you recommend, and why?\" và chị không có thời gian đọc chi tiết." },
    { de: "\"quote\" ở đây nghĩa là gì?", pa: ["Câu trích dẫn", "Báo giá", "Hợp đồng"], dung: 1, giai: "quote (trong mua bán) = báo giá." }
  ],
  cum: [
    ["I recommend Option ... from ...", "Em đề xuất phương án ... của ..."],
    ["It costs ... per person per year.", "Giá ... mỗi người mỗi năm."],
    ["It covers ...", "Gói này chi trả cho ..."],
    ["Although it is slightly more expensive, ...", "Dù đắt hơn một chút, ..."],
    ["If you agree, I will ...", "Nếu chị đồng ý, em sẽ ..."]
  ],
  meo: [
    "Sếp bận: đề xuất ngay câu đầu, sau đó 2–3 lý do gạch đầu dòng, cuối cùng là bước tiếp theo.",
    "So sánh bằng con số: giá, mức chi trả, số bệnh viện."
  ],
  yeuCau: "Đề xuất gói của Bảo Việt; 2,8 triệu/người/năm (đắt hơn PVI 300 nghìn); chi trả cả nha khoa và thai sản; có bảo lãnh viện phí ở 3 bệnh viện gần nhà máy; nếu đồng ý sẽ ký trước 20/12.",
  y: [
    ["Nêu gói đề xuất", "recommend|suggest"],
    ["Giá", "2.8|2,8|million|cost"],
    ["Quyền lợi (nha khoa, thai sản)", "dental|maternity|cover"],
    ["Bệnh viện", "hospital"],
    ["Bước tiếp theo", "if you agree|sign|december 20"]
  ],
  mau: "Hi Emma,\n\nI recommend Option A from Bao Viet.\n- It costs 2.8 million VND per person per year, only 300,000 VND more than PVI.\n- It covers dental care and maternity, which PVI does not.\n- It offers direct billing at 3 hospitals near the factory.\n\nAlthough it is slightly more expensive, employees will get much better benefits.\n\nIf you agree, I will sign the contract before December 20.\n\nBest regards,\nLinh"
},
{
  id: "e19", nhom: "Lương và phúc lợi", tuan: 9,
  tenVi: "Nhân viên gửi thư xin nghỉ việc",
  den: {
    tu: "Hoang Minh Tuan (Purchasing)", tieuDe: "Resignation letter",
    noiDung: "Dear Linh,\n\nI would like to inform you that I am resigning from my position as Purchasing Executive. I have an indefinite-term contract. My last working day will be January 29.\n\nThank you for your support during the past three years.\n\nBest regards,\nTuan",
    dich: "Linh thân mến,\n\nAnh xin thông báo anh nghỉ việc ở vị trí Nhân viên Mua hàng. Anh có hợp đồng không xác định thời hạn. Ngày làm việc cuối cùng của anh là 29/1.\n\nCảm ơn em đã hỗ trợ anh trong ba năm qua.\n\nTrân trọng,\nTuấn"
  },
  hoi: [
    { de: "\"indefinite-term contract\" là gì?", pa: ["Hợp đồng thử việc", "Hợp đồng không xác định thời hạn", "Hợp đồng thời vụ"], dung: 1, giai: "indefinite-term = không xác định thời hạn." },
    { de: "Ngày làm việc cuối của anh Tuấn là khi nào?", pa: ["29/1", "31/12", "15/1"], dung: 0, giai: "\"My last working day will be January 29.\"" }
  ],
  cum: [
    ["We have received your resignation letter.", "Chúng tôi đã nhận được thư xin nghỉ việc của anh."],
    ["We confirm that your last working day is ...", "Chúng tôi xác nhận ngày làm việc cuối của anh là ..."],
    ["notice period", "thời gian báo trước"],
    ["Please complete the handover to ...", "Anh vui lòng hoàn tất bàn giao cho ..."],
    ["We would like to have a short exit interview with you.", "Chúng tôi muốn có một buổi trao đổi ngắn trước khi anh nghỉ."]
  ],
  meo: [
    "Hợp đồng không xác định thời hạn: báo trước ít nhất 45 ngày; hợp đồng 12–36 tháng: 30 ngày (Bộ luật Lao động 2019). Hãy kiểm tra ngày báo trước có đủ không.",
    "Phỏng vấn nghỉ việc (exit interview) giúp biết lý do thật vì sao người giỏi rời đi."
  ],
  yeuCau: "Xác nhận đã nhận; xác nhận ngày cuối 29/1 (đủ 45 ngày báo trước); bàn giao cho chị Hạnh trước 27/1, trả laptop và thẻ; hẹn exit interview; cảm ơn đóng góp.",
  y: [
    ["Xác nhận đã nhận thư", "received"],
    ["Xác nhận ngày cuối", "january 29|29|confirm"],
    ["Bàn giao", "handover|hand over"],
    ["Trả tài sản (laptop, thẻ)", "laptop|card|return"],
    ["Hẹn exit interview / cảm ơn", "exit interview|thank"]
  ],
  mau: "Dear Tuan,\n\nWe have received your resignation letter. We confirm that your last working day is January 29, which meets the 45-day notice requirement.\n\nPlease complete the handover to Ms. Hanh by January 27, and return your laptop and employee ID card on your last day. We would also like to have a short exit interview with you next week.\n\nThank you for your contribution over the past three years. We wish you all the best.\n\nBest regards,\nLinh"
},
{
  id: "e20", nhom: "Lương và phúc lợi", tuan: 10,
  tenVi: "Nhân viên hỏi về quyết toán thuế TNCN",
  den: {
    tu: "Do Thi Nga (Sales)", tieuDe: "PIT finalization",
    noiDung: "Hi Linh,\n\nThis year I only worked for our company, from January to December. Can the company do my PIT finalization for me, or do I have to do it myself? What do I need to send you?\n\nThanks a lot,\nNga",
    dich: "Chào Linh,\n\nNăm nay chị chỉ làm cho công ty mình, từ tháng 1 đến tháng 12. Công ty quyết toán thuế TNCN giúp chị được không, hay chị phải tự làm? Chị cần gửi em những gì?\n\nCảm ơn em nhiều,\nNga"
  },
  hoi: [
    { de: "\"PIT finalization\" là gì?", pa: ["Quyết toán thuế thu nhập cá nhân", "Đóng bảo hiểm y tế", "Tính lương tháng 13"], dung: 0, giai: "PIT = Personal Income Tax (thuế TNCN); finalization = quyết toán." },
    { de: "Năm nay chị Nga có thu nhập từ mấy nơi?", pa: ["Chỉ từ công ty mình", "Hai công ty", "Không rõ"], dung: 0, giai: "\"I only worked for our company\"." }
  ],
  cum: [
    ["Yes, you can authorize the company to do it for you.", "Được, chị có thể ủy quyền cho công ty làm."],
    ["Please fill in the authorization form (attached).", "Chị vui lòng điền mẫu ủy quyền (đính kèm)."],
    ["dependent registration", "đăng ký người phụ thuộc"],
    ["Please send it back by ...", "Chị vui lòng gửi lại trước ..."],
    ["If you have income from other sources, ...", "Nếu chị có thu nhập từ nguồn khác, ..."]
  ],
  meo: [
    "Người chỉ có thu nhập từ một nơi và làm cả năm thường được ủy quyền cho công ty quyết toán. Có thu nhập từ nơi khác thì phải tự quyết toán. Kiểm tra quy định thuế mới nhất.",
    "Đặt hạn nộp mẫu ủy quyền sớm (cuối tháng 2) để còn thời gian nộp tờ khai trước hạn của cơ quan thuế."
  ],
  yeuCau: "Được, chị ủy quyền cho công ty; điền mẫu ủy quyền đính kèm, gửi lại trước 28/2; nếu có người phụ thuộc mới thì gửi giấy tờ; nếu có thu nhập nơi khác thì báo em vì phải tự quyết toán.",
  y: [
    ["Được ủy quyền cho công ty", "authorize|authorization"],
    ["Mẫu đính kèm", "form|attached"],
    ["Hạn gửi lại 28/2", "february|28"],
    ["Người phụ thuộc", "dependent"],
    ["Trường hợp có thu nhập khác", "other|income"]
  ],
  mau: "Hi Nga,\n\nYes, since you only had income from our company this year, you can authorize the company to do your PIT finalization.\n\nPlease fill in the authorization form (attached) and send it back to me by February 28. If you want to register a new dependent, please also send the documents, such as your child's birth certificate.\n\nIf you had income from other sources, please let me know, because then you need to do the finalization yourself.\n\nBest regards,\nLinh"
}
);
