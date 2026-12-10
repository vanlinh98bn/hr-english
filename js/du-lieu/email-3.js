// EMAIL THEO TÌNH HUỐNG – nhóm 3: Hành chính, nội bộ, quan hệ lao động (e21–e30).
// Cấu trúc: xem email-1.js.
window.EMAIL = window.EMAIL || [];
EMAIL.push(
{
  id: "e21", nhom: "Hành chính và nội bộ", tuan: 4,
  tenVi: "Sếp nhờ đặt khách sạn và xe đón khách",
  den: {
    tu: "Park Ji-hoon (Production Manager)", tieuDe: "Visitors from Korea",
    noiDung: "Hi Linh,\n\nTwo engineers from our head office in Korea will visit the factory from December 21 to 23. They arrive at Noi Bai Airport on December 21 at 6:30 a.m., flight KE453.\n\nPlease book a hotel near the factory and arrange a car to pick them up.\n\nThanks,\nPark",
    dich: "Chào Linh,\n\nHai kỹ sư từ trụ sở chính ở Hàn Quốc sẽ đến nhà máy từ 21 đến 23/12. Họ đến sân bay Nội Bài ngày 21/12 lúc 6:30 sáng, chuyến bay KE453.\n\nEm đặt khách sạn gần nhà máy và bố trí xe đón họ nhé.\n\nCảm ơn,\nPark"
  },
  hoi: [
    { de: "Khách đến sân bay lúc mấy giờ?", pa: ["6:30 sáng ngày 21/12", "6:30 chiều ngày 21/12", "Ngày 23/12"], dung: 0, giai: "\"December 21 at 6:30 a.m.\" – a.m. là buổi sáng." },
    { de: "Anh Park nhờ bạn làm mấy việc?", pa: ["1 việc: đặt khách sạn", "2 việc: đặt khách sạn và bố trí xe đón", "3 việc: khách sạn, xe, phiên dịch"], dung: 1, giai: "\"book a hotel\" và \"arrange a car to pick them up\"." }
  ],
  cum: [
    ["I have booked ... for ...", "Tôi đã đặt ... cho ..."],
    ["check-in / check-out", "nhận phòng / trả phòng"],
    ["The driver will meet them at ... with a name sign.", "Tài xế sẽ đón họ ở ... với biển tên."],
    ["Here are the details:", "Sau đây là thông tin chi tiết:"],
    ["Could you share their full names and phone numbers?", "Anh cho tôi xin họ tên đầy đủ và số điện thoại của họ?"]
  ],
  meo: [
    "Email xác nhận đặt chỗ: trình bày dạng gạch đầu dòng (khách sạn – ngày – xe – tài xế – số điện thoại) để sếp chuyển tiếp cho khách.",
    "Hỏi thêm thông tin còn thiếu ngay trong email này."
  ],
  yeuCau: "Đã đặt 2 phòng khách sạn Mường Thanh Bắc Ninh, nhận phòng 21/12, trả phòng 23/12; tài xế anh Hải (0912 345 678) đón ở cửa ra quốc tế lúc 6:30 với biển tên; xin họ tên đầy đủ, số điện thoại của khách.",
  y: [
    ["Đã đặt khách sạn", "booked|hotel"],
    ["Ngày nhận / trả phòng", "check in|check out|21|23"],
    ["Xe đón và tài xế", "driver|car|pick"],
    ["Biển tên / nơi đón", "sign|exit|arrival"],
    ["Hỏi thêm thông tin khách", "name|phone"]
  ],
  mau: "Hi Mr. Park,\n\nI have arranged everything for the two engineers. Here are the details:\n- Hotel: Muong Thanh Bac Ninh, 2 single rooms\n- Check-in: December 21 / Check-out: December 23\n- Airport pick-up: Mr. Hai (driver, 0912 345 678) will meet them at the international arrivals exit at 6:30 a.m. with a name sign.\n\nCould you share their full names and phone numbers? I need them for the hotel booking.\n\nBest regards,\nLinh"
},
{
  id: "e22", nhom: "Hành chính và nội bộ", tuan: 5,
  tenVi: "Nhà cung cấp suất ăn báo tăng giá",
  den: {
    tu: "Minh Chau Catering", tieuDe: "Price adjustment from January",
    noiDung: "Dear Ms. Linh,\n\nDue to the increase in food prices, we would like to inform you that our meal price will increase from 25,000 VND to 28,000 VND per meal, starting January 1.\n\nWe hope for your understanding and continued cooperation.\n\nBest regards,\nMinh Chau Catering",
    dich: "Chị Linh thân mến,\n\nDo giá thực phẩm tăng, chúng tôi xin thông báo giá suất ăn sẽ tăng từ 25.000 đồng lên 28.000 đồng/suất, bắt đầu từ ngày 1/1.\n\nMong chị thông cảm và tiếp tục hợp tác.\n\nTrân trọng,\nCông ty suất ăn Minh Châu"
  },
  hoi: [
    { de: "Giá mới mỗi suất là bao nhiêu?", pa: ["25.000 đồng", "28.000 đồng", "30.000 đồng"], dung: 1, giai: "\"from 25,000 VND to 28,000 VND per meal\"." },
    { de: "Lý do tăng giá?", pa: ["Giá thực phẩm tăng", "Thêm món mới", "Tăng lương nhân viên"], dung: 0, giai: "\"Due to the increase in food prices\"." }
  ],
  cum: [
    ["We understand that food prices have increased.", "Chúng tôi hiểu giá thực phẩm đã tăng."],
    ["However, a 12% increase is too high for us.", "Tuy nhiên, mức tăng 12% là quá cao với chúng tôi."],
    ["Could you consider ...?", "Bên anh chị có thể cân nhắc ... không?"],
    ["The contract states that ...", "Hợp đồng ghi rằng ..."],
    ["Could we meet to discuss this?", "Chúng ta gặp nhau để trao đổi được không?"]
  ],
  meo: [
    "Thương lượng với nhà cung cấp: ghi nhận lý do → nói rõ khó khăn của mình bằng con số → đề nghị con số khác → hẹn gặp. Giữ giọng hợp tác.",
    "Kiểm tra hợp đồng: thường có điều khoản báo trước khi thay đổi giá (ví dụ 30 ngày)."
  ],
  yeuCau: "Hiểu giá thực phẩm tăng; nhưng tăng 12% là quá cao (800 suất/ngày); hợp đồng yêu cầu báo trước 30 ngày; đề nghị 26.500 đồng từ 1/2; hẹn gặp tuần sau.",
  y: [
    ["Ghi nhận lý do", "understand"],
    ["Mức tăng quá cao", "too high|12"],
    ["Điều khoản hợp đồng (báo trước 30 ngày)", "contract|30 days|notice"],
    ["Đề nghị giá khác", "26,500|26500|consider|propose"],
    ["Hẹn gặp trao đổi", "meet|discuss"]
  ],
  mau: "Dear Minh Chau Catering,\n\nThank you for your notice. We understand that food prices have increased.\n\nHowever, a 12% increase is too high for us, as we serve about 800 meals a day. Also, our contract states that price changes must be notified at least 30 days in advance.\n\nCould you consider a price of 26,500 VND per meal, starting February 1? Could we meet next week to discuss this?\n\nBest regards,\nLinh\nHR & Admin Department"
},
{
  id: "e23", nhom: "Hành chính và nội bộ", tuan: 6,
  tenVi: "Các phòng hỏi lịch nghỉ Tết",
  den: {
    tu: "Sales Team", tieuDe: "Tet holiday schedule?",
    noiDung: "Hi HR,\n\nOur customers are asking about our Tet holiday schedule. When will the office close, and when will we come back to work? Will there be any make-up working days?\n\nThanks,\nSales Team",
    dich: "Chào phòng Nhân sự,\n\nKhách hàng đang hỏi lịch nghỉ Tết của mình. Văn phòng nghỉ từ khi nào, và khi nào đi làm lại? Có ngày làm bù nào không?\n\nCảm ơn,\nPhòng Kinh doanh"
  },
  hoi: [
    { de: "\"make-up working days\" là gì?", pa: ["Ngày làm bù", "Ngày trang điểm", "Ngày tăng ca"], dung: 0, giai: "make-up day = ngày làm bù." },
    { de: "Vì sao phòng Kinh doanh hỏi?", pa: ["Họ muốn đi du lịch", "Khách hàng hỏi lịch nghỉ", "Sếp yêu cầu báo cáo"], dung: 1, giai: "\"Our customers are asking about our Tet holiday schedule.\"" }
  ],
  cum: [
    ["Here is the Tet holiday schedule for 2027:", "Đây là lịch nghỉ Tết 2027:"],
    ["The office will be closed from ... to ...", "Văn phòng nghỉ từ ... đến ..."],
    ["We will be back to work on ...", "Chúng ta đi làm lại vào ..."],
    ["There is one make-up working day on ...", "Có một ngày làm bù vào ..."],
    ["Please inform your customers in advance.", "Vui lòng báo trước cho khách hàng."]
  ],
  meo: [
    "Ngày tháng quan trọng nên viết đủ thứ, ngày, tháng (Thursday, February 4) để không ai nhầm.",
    "Gửi lịch nghỉ cho cả công ty thay vì chỉ trả lời một phòng, nếu nhiều người cùng cần."
  ],
  yeuCau: "Lịch Tết 2027: nghỉ từ thứ Năm 4/2 đến hết thứ Sáu 12/2; đi làm lại thứ Hai 15/2; làm bù thứ Bảy 23/1; nhờ báo khách hàng; thông báo chính thức sẽ gửi toàn công ty tuần sau.",
  y: [
    ["Ngày bắt đầu nghỉ", "february 4|4"],
    ["Ngày kết thúc", "february 12|12"],
    ["Ngày đi làm lại", "february 15|15|back"],
    ["Ngày làm bù", "make up|january 23|saturday"],
    ["Nhờ báo khách hàng", "customer|inform"]
  ],
  mau: "Hi Sales Team,\n\nHere is the Tet holiday schedule for 2027:\n- The office will be closed from Thursday, February 4 to Friday, February 12.\n- We will be back to work on Monday, February 15.\n- There is one make-up working day on Saturday, January 23.\n\nPlease inform your customers in advance. The official announcement will be sent to the whole company next week.\n\nBest regards,\nLinh\nHR Department"
},
{
  id: "e24", nhom: "Hành chính và nội bộ", tuan: 7,
  tenVi: "Được mời họp nhưng bị trùng lịch",
  den: {
    tu: "Sato Kenji (Deputy General Director)", tieuDe: "Meeting invitation: 2027 budget review",
    noiDung: "Dear all,\n\nI would like to invite you to the 2027 budget review meeting on Tuesday, December 15, from 2:00 to 4:00 p.m. in Meeting Room A.\n\nEach department will have 10 minutes to present its budget. Please confirm your attendance.\n\nRegards,\nSato",
    dich: "Kính gửi mọi người,\n\nTôi xin mời mọi người dự cuộc họp rà soát ngân sách 2027 vào thứ Ba 15/12, từ 2 đến 4 giờ chiều tại phòng họp A.\n\nMỗi phòng có 10 phút trình bày ngân sách. Vui lòng xác nhận tham dự.\n\nTrân trọng,\nSato"
  },
  hoi: [
    { de: "Mỗi phòng có bao nhiêu phút trình bày?", pa: ["5 phút", "10 phút", "2 tiếng"], dung: 1, giai: "\"Each department will have 10 minutes\"." },
    { de: "Ông Sato yêu cầu mọi người làm gì?", pa: ["Gửi ngân sách trước", "Xác nhận tham dự", "Đặt phòng họp"], dung: 1, giai: "\"Please confirm your attendance.\"" }
  ],
  cum: [
    ["Thank you for the invitation.", "Cảm ơn anh đã mời."],
    ["Unfortunately, I have ... at that time.", "Thật không may, lúc đó tôi có ..."],
    ["Would it be possible for HR to present ...?", "Phòng Nhân sự có thể trình bày ... được không?"],
    ["Alternatively, ... will attend on my behalf.", "Hoặc ... sẽ dự thay tôi."],
    ["I will send our budget in advance.", "Tôi sẽ gửi ngân sách của phòng trước."]
  ],
  meo: [
    "Không thể dự họp: trả lời sớm, nói lý do ngắn, đưa phương án (trình bày sớm hơn, người dự thay, gửi tài liệu trước).",
    "Với sếp người Nhật, dùng câu lịch sự \"Would it be possible ...?\" thay vì \"Can I ...?\"."
  ],
  yeuCau: "Cảm ơn; lúc 3 giờ có buổi đào tạo an toàn cho 50 công nhân mới đã lên lịch trước; xin trình bày phần Nhân sự đầu tiên (2:00–2:10); hoặc chị Hoa dự thay; sẽ gửi ngân sách trước thứ Hai.",
  y: [
    ["Cảm ơn lời mời", "thank"],
    ["Lý do trùng lịch", "unfortunately|training|at that time"],
    ["Xin trình bày sớm", "first|possible|2:00"],
    ["Người dự thay", "on my behalf|attend|hoa"],
    ["Gửi tài liệu trước", "in advance|send|monday"]
  ],
  mau: "Dear Mr. Sato,\n\nThank you for the invitation.\n\nUnfortunately, at 3:00 p.m. I have a safety training session for 50 new workers, which was scheduled last month. Would it be possible for HR to present first, from 2:00 to 2:10?\n\nAlternatively, Ms. Hoa will attend on my behalf. I will also send our budget to you in advance, by Monday.\n\nBest regards,\nLinh"
},
{
  id: "e25", nhom: "Hành chính và nội bộ", tuan: 8,
  tenVi: "Sếp cần báo cáo gấp nhưng còn thiếu số liệu",
  den: {
    tu: "Emma Wilson (General Director)", tieuDe: "Turnover report – today?",
    noiDung: "Hi Linh,\n\nCan you send me the turnover report for 2026 by 5 p.m. today? I need it for the board meeting tomorrow morning.\n\nThanks,\nEmma",
    dich: "Chào Linh,\n\nEm gửi chị báo cáo tỷ lệ nghỉ việc năm 2026 trước 5 giờ chiều nay được không? Chị cần cho cuộc họp hội đồng quản trị sáng mai.\n\nCảm ơn,\nEmma"
  },
  hoi: [
    { de: "Chị Emma cần báo cáo để làm gì?", pa: ["Cuộc họp hội đồng quản trị sáng mai", "Gửi cho cơ quan thuế", "Tính thưởng"], dung: 0, giai: "\"I need it for the board meeting tomorrow morning.\"" },
    { de: "Nếu chưa đủ số liệu tháng 12, cách trả lời tốt nhất?", pa: ["Im lặng, gửi muộn", "Gửi bản 11 tháng trước 5 giờ, ghi rõ số tháng 12 là ước tính, bổ sung sau", "Từ chối vì không kịp"], dung: 1, giai: "Vẫn đáp ứng đúng hạn với phần có được, nói rõ phần nào là ước tính." }
  ],
  cum: [
    ["Sure, I will send it by ...", "Vâng, em sẽ gửi trước ..."],
    ["However, ... data is not complete yet.", "Tuy nhiên, số liệu ... chưa đầy đủ."],
    ["I will include an estimate for ...", "Em sẽ đưa số ước tính cho ..."],
    ["The final figures will be ready on ...", "Số liệu chính thức sẽ có vào ..."],
    ["Would that be OK for the meeting?", "Như vậy có được cho buổi họp không ạ?"]
  ],
  meo: [
    "Không đủ dữ liệu thì đừng im lặng hay xin dời hạn khi sếp cần gấp. Gửi đúng hạn phần có được và nói rõ giới hạn.",
    "Hỏi lại sếp một câu \"Would that be OK?\" để chắc là cách làm phù hợp."
  ],
  yeuCau: "Đồng ý gửi trước 5 giờ; số liệu tháng 12 chưa đủ (chưa chốt nghỉ việc cuối tháng); sẽ dùng số thật tháng 1–11 và ước tính tháng 12; số chính thức có ngày 5/1; hỏi như vậy có ổn không.",
  y: [
    ["Đồng ý gửi trước 5 giờ", "5 p.m.|5pm|by 5|sure"],
    ["Nói số liệu tháng 12 chưa đủ", "december|not complete|not final"],
    ["Dùng số ước tính", "estimate"],
    ["Ngày có số chính thức", "january 5|final"],
    ["Hỏi lại sếp có ổn không", "ok|okay|fine"]
  ],
  mau: "Hi Emma,\n\nSure, I will send the turnover report by 5 p.m. today.\n\nHowever, the December data is not complete yet, because some resignations at the end of the month are not final. I will use the actual figures for January to November and include an estimate for December.\n\nThe final figures will be ready on January 5. Would that be OK for the meeting?\n\nBest regards,\nLinh"
},
{
  id: "e26", nhom: "Hành chính và nội bộ", tuan: 9,
  tenVi: "Công nhân phàn nàn về xe đưa đón",
  den: {
    tu: "Line 2 Team Leader (on behalf of workers)", tieuDe: "Shuttle bus problem",
    noiDung: "Dear HR,\n\nThe shuttle bus on Route 3 has been late many times this month, sometimes 20 minutes. Workers are worried because they are marked late at the gate. The bus is also very crowded.\n\nPlease help us solve this problem.\n\nThank you,\nVan – Line 2 Team Leader",
    dich: "Kính gửi phòng Nhân sự,\n\nXe đưa đón tuyến 3 tháng này đến muộn nhiều lần, có lúc 20 phút. Công nhân lo lắng vì bị ghi đi muộn ở cổng. Xe cũng rất chật.\n\nNhờ phòng giúp giải quyết.\n\nCảm ơn,\nVân – Tổ trưởng Line 2"
  },
  hoi: [
    { de: "Công nhân gặp mấy vấn đề?", pa: ["1: xe muộn", "2: xe muộn và xe chật", "3: xe muộn, chật, tài xế thô lỗ"], dung: 1, giai: "late (muộn) và very crowded (rất chật)." },
    { de: "Vì sao công nhân lo lắng?", pa: ["Bị ghi đi muộn ở cổng", "Bị trừ lương xe", "Không có chỗ để xe"], dung: 0, giai: "\"they are marked late at the gate\"." }
  ],
  cum: [
    ["Thank you for raising this issue.", "Cảm ơn chị đã nêu vấn đề này."],
    ["We have contacted the bus company.", "Chúng tôi đã liên hệ công ty xe."],
    ["Workers on Route 3 will not be marked late if ...", "Công nhân tuyến 3 sẽ không bị tính muộn nếu ..."],
    ["From next Monday, ...", "Từ thứ Hai tới, ..."],
    ["Please let me know if the problem continues.", "Nếu vẫn còn vấn đề, chị báo tôi nhé."]
  ],
  meo: [
    "Trả lời khiếu nại: cảm ơn đã báo → việc đã làm → giải pháp ngay (tạm thời) → giải pháp lâu dài → mời phản hồi tiếp.",
    "Giải quyết ngay nỗi lo lớn nhất của công nhân (bị tính đi muộn), rồi mới đến chuyện xe."
  ],
  yeuCau: "Cảm ơn; đã làm việc với nhà xe; công nhân tuyến 3 không bị tính muộn khi xe đến muộn (bảo vệ ghi giờ xe đến); từ thứ Hai thêm 1 xe 16 chỗ và xe xuất phát sớm 10 phút; mời báo nếu còn vấn đề.",
  y: [
    ["Cảm ơn đã báo", "thank"],
    ["Đã liên hệ nhà xe", "contacted|bus company"],
    ["Không tính đi muộn", "not be marked late|not late"],
    ["Giải pháp: thêm xe / xuất phát sớm", "extra|another bus|earlier|10 minutes"],
    ["Mời báo nếu còn vấn đề", "let me know|continue"]
  ],
  mau: "Dear Van,\n\nThank you for raising this issue. We have contacted the bus company today.\n\nFirst, workers on Route 3 will not be marked late when the bus is late. The security guard will record the bus arrival time.\n\nFrom next Monday, the bus company will add a 16-seat van to Route 3, and the bus will leave 10 minutes earlier.\n\nPlease let me know if the problem continues.\n\nBest regards,\nLinh\nHR Department"
},
{
  id: "e27", nhom: "Hành chính và nội bộ", tuan: 9,
  tenVi: "Trụ sở hỏi về đào tạo an toàn bắt buộc",
  den: {
    tu: "Grace Tan (Regional HR, Singapore)", tieuDe: "Mandatory safety training",
    noiDung: "Hi Linh,\n\nAll sites must complete the annual occupational safety training by March 31. Could you share your training plan for the Vietnam factory? Please include the number of employees, dates and trainer.\n\nThank you,\nGrace",
    dich: "Chào Linh,\n\nTất cả các nhà máy phải hoàn thành đào tạo an toàn vệ sinh lao động hằng năm trước 31/3. Bạn chia sẻ kế hoạch đào tạo của nhà máy Việt Nam nhé? Gồm số nhân viên, ngày và người đào tạo.\n\nCảm ơn,\nGrace"
  },
  hoi: [
    { de: "Hạn hoàn thành đào tạo là khi nào?", pa: ["31/1", "31/3", "31/12"], dung: 1, giai: "\"by March 31\"." },
    { de: "Kế hoạch cần có những gì?", pa: ["Số nhân viên, ngày, người đào tạo", "Chi phí và địa điểm", "Danh sách tai nạn"], dung: 0, giai: "\"the number of employees, dates and trainer\"." }
  ],
  cum: [
    ["Here is our training plan:", "Đây là kế hoạch đào tạo của chúng tôi:"],
    ["... employees in ... sessions", "... nhân viên trong ... buổi"],
    ["The training will be conducted by ...", "Buổi đào tạo do ... thực hiện."],
    ["a licensed training center", "trung tâm đào tạo được cấp phép"],
    ["We will send you the attendance records after ...", "Chúng tôi sẽ gửi danh sách điểm danh sau ..."]
  ],
  meo: [
    "Trả lời đủ đúng 3 thông tin được hỏi, mỗi thông tin một dòng, để Grace chép thẳng vào báo cáo khu vực.",
    "Ở Việt Nam, đào tạo an toàn vệ sinh lao động thường do tổ chức huấn luyện được cấp phép thực hiện."
  ],
  yeuCau: "812 nhân viên; 8 buổi từ 18/1 đến 29/1 (khoảng 100 người/buổi); đơn vị đào tạo: trung tâm được cấp phép (An Toàn Việt); hoàn thành trước hạn; gửi danh sách điểm danh và chứng nhận trước 15/2.",
  y: [
    ["Số nhân viên", "812|employees"],
    ["Số buổi và ngày", "sessions|january"],
    ["Người / đơn vị đào tạo", "trainer|conducted|center"],
    ["Hoàn thành trước hạn", "before|deadline|march"],
    ["Gửi điểm danh / chứng nhận", "attendance|certificate|records"]
  ],
  mau: "Hi Grace,\n\nHere is our training plan for the Vietnam factory:\n- Employees: 812\n- Dates: 8 sessions from January 18 to January 29 (about 100 people per session)\n- Trainer: An Toan Viet, a licensed training center\n\nWe will finish well before the March 31 deadline. We will send you the attendance records and certificates by February 15.\n\nBest regards,\nLinh"
},
{
  id: "e28", nhom: "Hành chính và nội bộ", tuan: 10,
  tenVi: "Sếp muốn cho làm việc Chủ nhật liên tục",
  den: {
    tu: "Mr. Chen (Factory Director)", tieuDe: "Sunday work in January",
    noiDung: "Linh,\n\nWe have urgent orders. I want all production workers to work every Sunday in January. Please announce it to the workers this week.\n\nChen",
    dich: "Linh,\n\nMình có đơn hàng gấp. Tôi muốn toàn bộ công nhân sản xuất làm việc tất cả các Chủ nhật trong tháng 1. Em thông báo cho công nhân trong tuần này.\n\nChen"
  },
  hoi: [
    { de: "Ông Chen muốn gì?", pa: ["Công nhân làm tất cả Chủ nhật tháng 1", "Tuyển thêm công nhân", "Cho công nhân nghỉ Tết sớm"], dung: 0, giai: "\"work every Sunday in January\"." },
    { de: "Điều gì cần lưu ý khi trả lời?", pa: ["Không cần lưu ý gì, chỉ cần thông báo", "Giới hạn tăng ca theo luật và sự đồng ý của người lao động", "Chỉ cần sếp ký"], dung: 1, giai: "Làm ngày nghỉ hằng tuần tính là làm thêm giờ: cần người lao động đồng ý và không vượt giới hạn giờ làm thêm." }
  ],
  cum: [
    ["I understand the orders are urgent.", "Em hiểu các đơn hàng đang gấp."],
    ["Under the Labor Code, ...", "Theo Bộ luật Lao động, ..."],
    ["Working on Sundays counts as overtime.", "Làm Chủ nhật được tính là làm thêm giờ."],
    ["Employees must agree to work overtime.", "Người lao động phải đồng ý làm thêm giờ."],
    ["Instead, I suggest ...", "Thay vào đó, em đề xuất ..."]
  ],
  meo: [
    "Bộ luật Lao động 2019: làm thêm giờ cần sự đồng ý của người lao động; tối đa 40 giờ/tháng và 200–300 giờ/năm tùy ngành; làm ngày nghỉ hằng tuần trả ít nhất 200%. Kiểm tra quy định mới nhất.",
    "Nói \"không\" với sếp qua email: hiểu mục tiêu của sếp → rủi ro pháp lý → phương án vẫn đạt mục tiêu."
  ],
  yeuCau: "Hiểu đơn hàng gấp; làm Chủ nhật là làm thêm giờ, cần công nhân đồng ý, trả 200%, tối đa 40 giờ/tháng; 5 Chủ nhật x 8 giờ = 40 giờ, cộng tăng ca ngày thường là vượt giới hạn; đề xuất làm 2 Chủ nhật tự nguyện và thuê thêm thời vụ; xin ý kiến.",
  y: [
    ["Ghi nhận đơn hàng gấp", "understand|urgent"],
    ["Làm Chủ nhật = làm thêm giờ, cần đồng ý", "overtime|agree|voluntary"],
    ["Lương 200%", "200"],
    ["Giới hạn 40 giờ/tháng", "40"],
    ["Đề xuất phương án khác", "suggest|instead|seasonal|temporary"]
  ],
  mau: "Dear Mr. Chen,\n\nI understand the orders are urgent.\n\nHowever, under the Labor Code, working on Sundays counts as overtime. Workers must agree, we must pay at least 200%, and overtime cannot exceed 40 hours per month. January has five Sundays (40 hours), so with weekday overtime we would exceed this limit.\n\nInstead, I suggest:\n1. Voluntary work on 2 Sundays (January 10 and 24)\n2. Hiring 40 temporary workers through an agency for January\n\nPlease let me know your decision, and I will prepare the announcement.\n\nBest regards,\nLinh"
},
{
  id: "e29", nhom: "Hành chính và nội bộ", tuan: 10,
  tenVi: "Trưởng bộ phận xin dời hạn nộp đánh giá nhân viên",
  den: {
    tu: "Nguyen Van Son (Warehouse Manager)", tieuDe: "Re: Reminder – performance reviews",
    noiDung: "Hi Linh,\n\nSorry, I haven't finished the performance reviews for my team yet. We are very busy with the year-end inventory check. Can I send them next Friday instead?\n\nSon",
    dich: "Chào Linh,\n\nXin lỗi, anh chưa làm xong đánh giá cho nhóm. Bên anh đang rất bận kiểm kê cuối năm. Anh gửi vào thứ Sáu tuần sau được không?\n\nSơn"
  },
  hoi: [
    { de: "Vì sao anh Sơn chưa nộp?", pa: ["Đang bận kiểm kê cuối năm", "Quên mất", "Không có mẫu đánh giá"], dung: 0, giai: "\"We are very busy with the year-end inventory check.\"" },
    { de: "Anh Sơn xin nộp khi nào?", pa: ["Thứ Hai này", "Thứ Sáu tuần sau", "Sau Tết"], dung: 1, giai: "\"Can I send them next Friday instead?\"" }
  ],
  cum: [
    ["I understand you're busy with ...", "Tôi hiểu anh đang bận ..."],
    ["The reviews are needed for ...", "Bản đánh giá cần cho ..."],
    ["Could you send them by ... at the latest?", "Anh gửi chậm nhất là ... được không?"],
    ["To save time, you could ...", "Để tiết kiệm thời gian, anh có thể ..."],
    ["Thank you for your cooperation.", "Cảm ơn anh đã hợp tác."]
  ],
  meo: [
    "Giải thích vì sao hạn quan trọng (liên quan đến lương, thưởng, gia hạn hợp đồng của chính nhân viên của họ). Như vậy quản lý dễ hợp tác hơn.",
    "Đề nghị một hạn giữa (thỏa hiệp) và cách làm nhanh hơn."
  ],
  yeuCau: "Hiểu đang bận kiểm kê; đánh giá cần để tính thưởng Tết và gia hạn hợp đồng; thứ Sáu tuần sau là quá muộn; đề nghị gửi chậm nhất thứ Tư; gợi ý ưu tiên 6 người sắp hết hạn hợp đồng trước; cảm ơn.",
  y: [
    ["Ghi nhận anh đang bận", "understand|busy"],
    ["Lý do hạn quan trọng (thưởng, hợp đồng)", "bonus|contract"],
    ["Hạn mới: thứ Tư", "wednesday"],
    ["Gợi ý làm nhanh / ưu tiên", "first|priority|save time"],
    ["Cảm ơn", "thank"]
  ],
  mau: "Hi Son,\n\nI understand you're busy with the year-end inventory check.\n\nHowever, the reviews are needed to calculate the Tet bonus and to renew contracts, so next Friday is too late for payroll. Could you send them by Wednesday at the latest?\n\nTo save time, you could do the reviews for the 6 employees whose contracts end in January first, and send the rest on Wednesday.\n\nThank you for your cooperation.\n\nBest regards,\nLinh"
},
{
  id: "e30", nhom: "Hành chính và nội bộ", tuan: 11,
  tenVi: "Chuyên gia nước ngoài mới sang cần hỗ trợ",
  den: {
    tu: "Sarah Miller (new Quality Director)", tieuDe: "Help with settling in",
    noiDung: "Hi Linh,\n\nI will move to Vietnam on January 8. Could you help me with a few things? I need an apartment near the factory, a local SIM card, and a bank account to receive my salary. Also, do I need to register my address with the police?\n\nMany thanks,\nSarah",
    dich: "Chào Linh,\n\nTôi sẽ chuyển sang Việt Nam ngày 8/1. Bạn giúp tôi vài việc được không? Tôi cần một căn hộ gần nhà máy, một sim điện thoại trong nước, và một tài khoản ngân hàng để nhận lương. Ngoài ra, tôi có cần đăng ký địa chỉ với công an không?\n\nCảm ơn nhiều,\nSarah"
  },
  hoi: [
    { de: "Sarah cần hỗ trợ mấy việc (không tính câu hỏi về công an)?", pa: ["2 việc", "3 việc: căn hộ, sim, tài khoản ngân hàng", "4 việc"], dung: 1, giai: "apartment, SIM card, bank account." },
    { de: "\"register my address with the police\" là thủ tục gì?", pa: ["Đăng ký tạm trú", "Xin visa", "Đổi bằng lái xe"], dung: 0, giai: "Người nước ngoài phải khai báo tạm trú; thường khách sạn hoặc chủ nhà khai báo." }
  ],
  cum: [
    ["Welcome to Vietnam!", "Chào mừng chị đến Việt Nam!"],
    ["I have shortlisted ... apartments.", "Tôi đã chọn ra ... căn hộ."],
    ["We can arrange ... on your first day.", "Chúng tôi có thể sắp xếp ... ngay ngày đầu."],
    ["Please bring your passport and work permit.", "Chị vui lòng mang hộ chiếu và giấy phép lao động."],
    ["temporary residence registration", "đăng ký tạm trú"]
  ],
  meo: [
    "Với người nước ngoài mới sang, liệt kê từng việc kèm việc HR sẽ làm và việc họ cần chuẩn bị.",
    "Người nước ngoài phải khai báo tạm trú; thường chủ nhà hoặc khách sạn khai báo, HR nên kiểm tra lại việc này."
  ],
  yeuCau: "Chào mừng; căn hộ: đã chọn 3 căn gần nhà máy, gửi ảnh và giá, xem vào 9/1; sim: mua ở sân bay hoặc HR mua sẵn; ngân hàng: mở tài khoản ở Vietcombank ngày đầu, mang hộ chiếu; tạm trú: có, chủ nhà sẽ khai báo, HR kiểm tra.",
  y: [
    ["Chào mừng", "welcome"],
    ["Căn hộ", "apartment"],
    ["Sim điện thoại", "sim"],
    ["Tài khoản ngân hàng, mang hộ chiếu", "bank|passport"],
    ["Đăng ký tạm trú", "register|registration|residence|police"]
  ],
  mau: "Hi Sarah,\n\nWelcome to Vietnam! Here is how we can help:\n1. Apartment: I have shortlisted 3 apartments within 15 minutes of the factory. I will send you photos and prices this week, and we can visit them on January 9.\n2. SIM card: We will buy one for you before you arrive and give it to you at the airport.\n3. Bank account: We can open an account at Vietcombank on your first day. Please bring your passport.\n4. Address registration: Yes, it is required. Your landlord will register your temporary residence, and HR will check it is done.\n\nPlease let me know if you need anything else.\n\nBest regards,\nLinh"
}
);
