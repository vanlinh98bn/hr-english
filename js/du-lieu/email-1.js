// NHÁNH EMAIL THEO TÌNH HUỐNG – đọc email đến rồi viết trả lời (30 tình huống, 3 nhóm).
// Cấu trúc một tình huống:
//   den: { tu: người gửi, tieuDe, noiDung (tiếng Anh), dich (tiếng Việt) }
//   hoi: [{ de, pa: [3 phương án], dung: số thứ tự, giai }] – câu hỏi đọc hiểu
//   cum: [tiếng Anh, tiếng Việt] – cụm từ hay dùng khi trả lời
//   meo: mẹo viết (tiếng Việt)
//   yeuCau: bạn cần trả lời gì · y: [ý cần có (tiếng Việt), "từ khóa|từ khóa"] – dùng để tự kiểm tra bài viết
//   mau: thư trả lời mẫu
// File này: nhóm 1 – Tuyển dụng và nhân viên mới (e01–e10).
window.EMAIL = window.EMAIL || [];
EMAIL.push(
{
  id: "e01", nhom: "Tuyển dụng", tuan: 3,
  tenVi: "Ứng viên hỏi kết quả phỏng vấn",
  den: {
    tu: "Tran Minh Duc", tieuDe: "Interview result – Accountant position",
    noiDung: "Dear Ms. Linh,\n\nThank you for the interview last Monday for the Accountant position. I really enjoyed learning about your company.\n\nI would like to ask if there is any update on the result. I have another offer, and I need to give them an answer by this Friday.\n\nI look forward to hearing from you.\n\nBest regards,\nTran Minh Duc",
    dich: "Chị Linh thân mến,\n\nCảm ơn chị về buổi phỏng vấn thứ Hai tuần trước cho vị trí Kế toán. Tôi rất thích tìm hiểu về công ty.\n\nTôi muốn hỏi đã có cập nhật gì về kết quả chưa. Tôi có một lời mời làm việc khác và cần trả lời họ trước thứ Sáu này.\n\nMong nhận được hồi âm của chị.\n\nTrân trọng,\nTrần Minh Đức"
  },
  hoi: [
    { de: "Ứng viên muốn biết điều gì?", pa: ["Lương của vị trí Kế toán", "Kết quả phỏng vấn", "Địa chỉ công ty"], dung: 1, giai: "\"Is there any update on the result\" = đã có kết quả chưa." },
    { de: "Vì sao ứng viên cần câu trả lời sớm?", pa: ["Anh ấy có một lời mời khác, phải trả lời trước thứ Sáu", "Anh ấy sắp đi du lịch", "Anh ấy muốn đổi lịch phỏng vấn"], dung: 0, giai: "\"I have another offer, and I need to give them an answer by this Friday.\"" }
  ],
  cum: [
    ["Thank you for your email.", "Cảm ơn bạn đã gửi email."],
    ["We are still in the final stage of the selection process.", "Chúng tôi vẫn đang ở giai đoạn cuối của quá trình lựa chọn."],
    ["We will inform you of the result by ...", "Chúng tôi sẽ báo kết quả cho bạn trước ..."],
    ["I understand that you have a deadline.", "Tôi hiểu bạn có hạn chót phải trả lời."],
    ["Thank you for your patience.", "Cảm ơn bạn đã kiên nhẫn."]
  ],
  meo: [
    "Chưa có kết quả thì vẫn trả lời trong ngày. Im lặng làm mất ứng viên tốt.",
    "Hứa một ngày cụ thể (by Thursday) thay vì \"soon\". Chỉ hứa ngày bạn chắc chắn làm được."
  ],
  yeuCau: "Trả lời ứng viên: cảm ơn; công ty đang ở vòng cuối; sẽ báo kết quả trước thứ Năm (trước hạn của anh ấy); cảm ơn đã kiên nhẫn.",
  y: [
    ["Cảm ơn email / buổi phỏng vấn", "thank you|thanks"],
    ["Nói đang ở vòng cuối, chưa có kết quả", "final|still|process|stage"],
    ["Hứa báo kết quả trước thứ Năm", "thursday"],
    ["Cảm ơn sự kiên nhẫn", "patience|understanding"]
  ],
  mau: "Dear Duc,\n\nThank you for your email, and thank you again for attending the interview.\n\nWe are still in the final stage of the selection process. I understand that you need to answer the other company by Friday, so we will inform you of the result by Thursday, December 17.\n\nThank you for your patience.\n\nBest regards,\nLinh\nHR Department"
},
{
  id: "e02", nhom: "Tuyển dụng", tuan: 3,
  tenVi: "Ứng viên xin đổi lịch phỏng vấn",
  den: {
    tu: "Le Thu Ha", tieuDe: "Request to reschedule my interview",
    noiDung: "Dear HR team,\n\nThank you for inviting me to an interview for the HR Assistant position on Wednesday, December 16 at 9:00 a.m.\n\nUnfortunately, I have an important exam at my university that morning. Would it be possible to reschedule the interview to another day this week?\n\nI'm sorry for the inconvenience, and thank you for your understanding.\n\nKind regards,\nLe Thu Ha",
    dich: "Kính gửi phòng Nhân sự,\n\nCảm ơn anh chị đã mời tôi phỏng vấn vị trí Trợ lý Nhân sự vào thứ Tư 16/12 lúc 9 giờ sáng.\n\nThật không may, sáng hôm đó tôi có một bài thi quan trọng ở trường. Có thể đổi lịch phỏng vấn sang ngày khác trong tuần này được không ạ?\n\nXin lỗi vì sự bất tiện, và cảm ơn anh chị đã thông cảm.\n\nTrân trọng,\nLê Thu Hà"
  },
  hoi: [
    { de: "Ứng viên muốn làm gì?", pa: ["Hủy phỏng vấn", "Đổi lịch phỏng vấn sang ngày khác trong tuần", "Phỏng vấn online"], dung: 1, giai: "\"reschedule the interview to another day this week\" = đổi lịch sang ngày khác trong tuần." },
    { de: "Lý do là gì?", pa: ["Bị ốm", "Có bài thi ở trường sáng hôm đó", "Đi làm ở công ty khác"], dung: 1, giai: "\"I have an important exam at my university that morning.\"" }
  ],
  cum: [
    ["No problem at all.", "Hoàn toàn không sao."],
    ["We can reschedule your interview to ...", "Chúng tôi có thể dời buổi phỏng vấn của bạn sang ..."],
    ["Please let me know which time works best for you.", "Vui lòng cho tôi biết giờ nào tiện nhất với bạn."],
    ["Option 1: ... / Option 2: ...", "Phương án 1: ... / Phương án 2: ..."],
    ["Good luck with your exam!", "Chúc bạn thi tốt!"]
  ],
  meo: [
    "Đưa sẵn 2 khung giờ để ứng viên chọn, đỡ phải gửi email qua lại nhiều lần.",
    "Viết ngày đầy đủ cả thứ và ngày (Thursday, December 17) để tránh nhầm."
  ],
  yeuCau: "Đồng ý đổi lịch; đưa 2 lựa chọn: thứ Năm 17/12 lúc 2 giờ chiều hoặc thứ Sáu 18/12 lúc 9 giờ sáng; nhờ xác nhận; chúc thi tốt.",
  y: [
    ["Đồng ý đổi lịch", "no problem|reschedule|of course|sure"],
    ["Đưa lựa chọn thứ Năm", "thursday"],
    ["Đưa lựa chọn thứ Sáu", "friday"],
    ["Nhờ ứng viên xác nhận / chọn", "let me know|confirm|choose"],
    ["Chúc thi tốt", "good luck"]
  ],
  mau: "Dear Ha,\n\nThank you for letting us know. No problem at all.\n\nWe can reschedule your interview to one of these times:\n- Option 1: Thursday, December 17 at 2:00 p.m.\n- Option 2: Friday, December 18 at 9:00 a.m.\n\nPlease let me know which time works best for you.\n\nGood luck with your exam!\n\nBest regards,\nLinh\nHR Department"
},
{
  id: "e03", nhom: "Tuyển dụng", tuan: 4,
  tenVi: "Trưởng bộ phận gửi yêu cầu tuyển người",
  den: {
    tu: "Park Ji-hoon (Production Manager)", tieuDe: "Need 2 QC inspectors",
    noiDung: "Hi Linh,\n\nWe need 2 more QC inspectors for the new product line. They should start as soon as possible, ideally before January 4.\n\nPlease start the recruitment. Thanks.\n\nPark",
    dich: "Chào Linh,\n\nChúng tôi cần thêm 2 nhân viên kiểm tra chất lượng (QC) cho dây chuyền sản phẩm mới. Họ nên bắt đầu càng sớm càng tốt, tốt nhất là trước ngày 4/1.\n\nEm bắt đầu tuyển nhé. Cảm ơn.\n\nPark"
  },
  hoi: [
    { de: "Anh Park cần tuyển bao nhiêu người, vị trí gì?", pa: ["2 nhân viên QC", "4 công nhân sản xuất", "2 trưởng ca"], dung: 0, giai: "\"2 more QC inspectors\"." },
    { de: "Thông tin nào email CHƯA có, cần hỏi thêm?", pa: ["Số lượng người cần tuyển", "Ngày muốn người mới bắt đầu", "Yêu cầu ứng viên và mức lương"], dung: 2, giai: "Email có số lượng và ngày bắt đầu, nhưng chưa nói yêu cầu (kinh nghiệm, ca làm) và mức lương." }
  ],
  cum: [
    ["Noted, thank you.", "Đã ghi nhận, cảm ơn anh."],
    ["To start the recruitment, could you please confirm ...?", "Để bắt đầu tuyển, anh vui lòng xác nhận ...?"],
    ["required experience", "kinh nghiệm yêu cầu"],
    ["salary range", "khoảng lương"],
    ["Please fill in the hiring request form (attached).", "Vui lòng điền phiếu đề nghị tuyển dụng (đính kèm)."]
  ],
  meo: [
    "Sếp viết rất ngắn là bình thường. Bạn trả lời cũng ngắn, dùng gạch đầu dòng cho các câu hỏi.",
    "Hỏi đủ một lần: yêu cầu, ca làm, lương. Hỏi rải rác nhiều email làm sếp khó chịu."
  ],
  yeuCau: "Xác nhận đã nhận; hỏi thêm: kinh nghiệm yêu cầu, ca làm việc, khoảng lương; gửi kèm phiếu đề nghị tuyển dụng cần ký; hứa đăng tin ngay khi có thông tin.",
  y: [
    ["Xác nhận đã nhận yêu cầu", "noted|received|thank"],
    ["Hỏi kinh nghiệm yêu cầu", "experience|requirement"],
    ["Hỏi ca làm việc", "shift"],
    ["Hỏi mức lương", "salary"],
    ["Nhắc phiếu đề nghị tuyển dụng", "form|request|attached"]
  ],
  mau: "Hi Mr. Park,\n\nNoted, thank you. To start the recruitment, could you please confirm:\n- Required experience (for example, 1 year in QC)\n- Working shift (day shift or rotating shifts)\n- Salary range\n\nPlease also sign the hiring request form (attached). Once I receive it, I will post the job ad right away.\n\nBest regards,\nLinh"
},
{
  id: "e04", nhom: "Tuyển dụng", tuan: 4,
  tenVi: "Công ty cung ứng gửi CV ứng viên",
  den: {
    tu: "Nguyen Hai Yen (Sun Recruitment)", tieuDe: "3 CVs for Purchasing Executive",
    noiDung: "Dear Linh,\n\nPlease find attached 3 CVs for the Purchasing Executive position:\n1. Vu Thanh Tam – 4 years of experience, good English\n2. Do Mai Anh – 2 years of experience, Korean speaker\n3. Hoang Van Nam – 6 years of experience, expected salary 30 million VND\n\nPlease review them and let me know which candidates you would like to interview.\n\nBest regards,\nYen",
    dich: "Chị Linh thân mến,\n\nĐính kèm 3 CV cho vị trí Nhân viên Mua hàng:\n1. Vũ Thanh Tâm – 4 năm kinh nghiệm, tiếng Anh tốt\n2. Đỗ Mai Anh – 2 năm kinh nghiệm, nói tiếng Hàn\n3. Hoàng Văn Nam – 6 năm kinh nghiệm, lương mong muốn 30 triệu\n\nChị xem và cho em biết chị muốn phỏng vấn ứng viên nào nhé.\n\nTrân trọng,\nYến"
  },
  hoi: [
    { de: "Ứng viên nào nói được tiếng Hàn?", pa: ["Vũ Thanh Tâm", "Đỗ Mai Anh", "Hoàng Văn Nam"], dung: 1, giai: "\"Do Mai Anh – Korean speaker\"." },
    { de: "Chị Yến muốn bạn làm gì?", pa: ["Xem CV và chọn người để phỏng vấn", "Ký hợp đồng với công ty cung ứng", "Gửi thêm thông tin vị trí"], dung: 0, giai: "\"let me know which candidates you would like to interview\"." }
  ],
  cum: [
    ["Thank you for sending the CVs.", "Cảm ơn chị đã gửi CV."],
    ["We would like to interview ...", "Chúng tôi muốn phỏng vấn ..."],
    ["Could you arrange the interviews on ...?", "Chị sắp xếp phỏng vấn vào ... được không?"],
    ["... is over our budget for this position.", "... vượt ngân sách cho vị trí này."],
    ["Please keep sending suitable candidates.", "Chị tiếp tục gửi ứng viên phù hợp nhé."]
  ],
  meo: [
    "Với đối tác, nói rõ lý do không chọn một ứng viên (ngân sách, kinh nghiệm) để lần sau họ gửi CV đúng hơn.",
    "Đề xuất luôn thời gian phỏng vấn để đẩy nhanh tiến độ."
  ],
  yeuCau: "Cảm ơn; muốn phỏng vấn Tâm và Mai Anh vào thứ Năm 17/12 buổi sáng; không chọn anh Nam vì lương vượt ngân sách (tối đa 22 triệu); nhờ tiếp tục gửi ứng viên.",
  y: [
    ["Cảm ơn đã gửi CV", "thank"],
    ["Chọn phỏng vấn Tâm và Mai Anh", "tam|mai anh"],
    ["Hẹn thời gian phỏng vấn", "thursday|december 17|17"],
    ["Không chọn anh Nam vì ngân sách", "budget|salary|nam"],
    ["Nhờ tiếp tục gửi ứng viên", "keep|more|continue"]
  ],
  mau: "Dear Yen,\n\nThank you for sending the CVs.\n\nWe would like to interview Vu Thanh Tam and Do Mai Anh. Could you arrange the interviews on Thursday morning, December 17, at 9:00 and 10:00?\n\nUnfortunately, Hoang Van Nam's expected salary is over our budget for this position (maximum 22 million VND).\n\nPlease keep sending suitable candidates.\n\nBest regards,\nLinh"
},
{
  id: "e05", nhom: "Tuyển dụng", tuan: 5,
  tenVi: "Người mới hỏi cần chuẩn bị gì cho ngày đầu",
  den: {
    tu: "Pham Quoc Bao", tieuDe: "Questions about my first day",
    noiDung: "Dear Ms. Linh,\n\nThank you for the offer. I'm very happy to join the company on January 4.\n\nCould you tell me what documents I need to bring on my first day? Also, what time should I arrive, and is there a dress code?\n\nThank you very much.\n\nBest regards,\nBao",
    dich: "Chị Linh thân mến,\n\nCảm ơn chị về lời mời làm việc. Em rất vui được vào công ty ngày 4/1.\n\nChị cho em biết ngày đầu em cần mang giấy tờ gì? Ngoài ra, em nên đến lúc mấy giờ, và có quy định trang phục không ạ?\n\nCảm ơn chị nhiều.\n\nTrân trọng,\nBảo"
  },
  hoi: [
    { de: "Bảo hỏi mấy điều?", pa: ["1 điều: giấy tờ", "2 điều: giấy tờ và lương", "3 điều: giấy tờ, giờ đến, trang phục"], dung: 2, giai: "documents (giấy tờ), what time (giờ đến), dress code (quy định trang phục)." },
    { de: "\"dress code\" là gì?", pa: ["Mã số nhân viên", "Quy định trang phục", "Mật khẩu vào cổng"], dung: 1, giai: "dress code = quy định về trang phục." }
  ],
  cum: [
    ["We're happy to welcome you to the team.", "Chúng tôi rất vui chào đón bạn vào đội."],
    ["Please bring the following documents:", "Vui lòng mang theo các giấy tờ sau:"],
    ["a copy of your ID card", "bản sao căn cước"],
    ["Please arrive at ... and go to ...", "Vui lòng đến lúc ... và đi tới ..."],
    ["business casual", "trang phục công sở lịch sự, không cần vest"]
  ],
  meo: [
    "Danh sách giấy tờ nên viết thành gạch đầu dòng để người mới dễ đối chiếu.",
    "Ghi rõ gặp ai, ở đâu. Ngày đầu đi làm, người mới thường lo nhất là không biết đi đâu."
  ],
  yeuCau: "Chào mừng; giấy tờ: bản sao căn cước, sổ hộ khẩu/xác nhận cư trú, giấy khám sức khỏe, 2 ảnh 3x4, sổ BHXH (nếu có), số tài khoản ngân hàng; đến lúc 7:45 ở phòng Nhân sự tầng 2; trang phục công sở lịch sự.",
  y: [
    ["Chào mừng người mới", "welcome|happy"],
    ["Danh sách giấy tờ", "id card|health|photo|documents"],
    ["Giờ đến", "7:45|8:00|arrive"],
    ["Nơi đến", "floor|office|reception"],
    ["Trang phục", "dress|wear|casual|shirt"]
  ],
  mau: "Dear Bao,\n\nWe're happy to welcome you to the team!\n\nPlease bring the following documents on January 4:\n- A copy of your ID card\n- Certificate of residence\n- Health certificate (issued within 6 months)\n- 2 photos (3x4)\n- Social insurance book (if you have one)\n- Your bank account number\n\nPlease arrive at 7:45 a.m. and go to the HR office on the 2nd floor. The dress code is business casual: a shirt and trousers are fine.\n\nSee you soon!\n\nBest regards,\nLinh"
},
{
  id: "e06", nhom: "Tuyển dụng", tuan: 6,
  tenVi: "Ứng viên đề nghị mức lương cao hơn",
  den: {
    tu: "Ngo Thi Lan", tieuDe: "Re: Job offer – Sales Admin",
    noiDung: "Dear Ms. Linh,\n\nThank you for the job offer. I'm very interested in the position.\n\nHowever, the offered salary of 12 million VND is lower than I expected. Based on my 3 years of experience, I would like to ask for 14 million VND.\n\nI hope we can discuss this.\n\nBest regards,\nLan",
    dich: "Chị Linh thân mến,\n\nCảm ơn chị về thư mời làm việc. Em rất quan tâm đến vị trí này.\n\nTuy nhiên, mức lương 12 triệu thấp hơn em mong đợi. Với 3 năm kinh nghiệm, em xin đề nghị 14 triệu.\n\nEm mong mình có thể trao đổi thêm.\n\nTrân trọng,\nLan"
  },
  hoi: [
    { de: "Lan đề nghị mức lương bao nhiêu?", pa: ["12 triệu", "13 triệu", "14 triệu"], dung: 2, giai: "\"I would like to ask for 14 million VND\"." },
    { de: "Lan có từ chối công việc không?", pa: ["Có, cô ấy từ chối", "Không, cô ấy vẫn quan tâm và muốn thương lượng", "Cô ấy chưa đọc thư mời"], dung: 1, giai: "\"I'm very interested ... I hope we can discuss this.\"" }
  ],
  cum: [
    ["We appreciate your interest in the position.", "Chúng tôi trân trọng sự quan tâm của bạn."],
    ["After discussing with the manager, ...", "Sau khi trao đổi với quản lý, ..."],
    ["We can increase the offer to ...", "Chúng tôi có thể tăng mức đề nghị lên ..."],
    ["after the probation period", "sau thời gian thử việc"],
    ["subject to your performance", "tùy theo kết quả làm việc"]
  ],
  meo: [
    "Thương lượng lương: ghi nhận mong muốn → đưa ra con số mới hoặc lợi ích khác → nêu điều kiện → hỏi ý kiến.",
    "Tránh hứa chắc chắn tăng lương. Dùng \"subject to your performance\" (tùy theo kết quả làm việc)."
  ],
  yeuCau: "Cảm ơn; sau khi trao đổi với quản lý, tăng lên 13 triệu; sau 2 tháng thử việc xem xét lên 14 triệu tùy kết quả; mong cô xác nhận trước thứ Sáu.",
  y: [
    ["Cảm ơn / ghi nhận sự quan tâm", "thank|appreciate"],
    ["Mức mới 13 triệu", "13"],
    ["Xem xét 14 triệu sau thử việc", "probation|14"],
    ["Tùy kết quả làm việc", "performance"],
    ["Hạn xác nhận", "friday|confirm"]
  ],
  mau: "Dear Lan,\n\nThank you for your reply. We appreciate your interest in the position.\n\nAfter discussing with the Sales Manager, we can increase the offer to 13 million VND. After the 2-month probation period, we will review your salary and can increase it to 14 million VND, subject to your performance.\n\nPlease let me know if you accept this offer by Friday, December 18.\n\nBest regards,\nLinh"
},
{
  id: "e07", nhom: "Tuyển dụng", tuan: 6,
  tenVi: "Ứng viên từ chối lời mời làm việc",
  den: {
    tu: "Bui Duc Anh", tieuDe: "Declining the job offer",
    noiDung: "Dear Ms. Linh,\n\nThank you very much for offering me the position of Maintenance Engineer.\n\nAfter careful consideration, I have decided to accept another offer that is closer to my home. This was a difficult decision.\n\nI really appreciate your time and the opportunity. I hope we can stay in touch.\n\nBest regards,\nDuc Anh",
    dich: "Chị Linh thân mến,\n\nCảm ơn chị rất nhiều vì đã mời tôi vị trí Kỹ sư Bảo trì.\n\nSau khi cân nhắc kỹ, tôi đã quyết định nhận một lời mời khác gần nhà hơn. Đây là một quyết định khó khăn.\n\nTôi rất trân trọng thời gian và cơ hội chị dành cho tôi. Mong chúng ta giữ liên lạc.\n\nTrân trọng,\nĐức Anh"
  },
  hoi: [
    { de: "Vì sao Đức Anh từ chối?", pa: ["Lương thấp", "Nhận việc khác gần nhà hơn", "Không thích công việc"], dung: 1, giai: "\"another offer that is closer to my home\"." },
    { de: "\"After careful consideration\" nghĩa là gì?", pa: ["Sau khi cân nhắc kỹ", "Sau buổi phỏng vấn", "Sau khi đọc hợp đồng"], dung: 0, giai: "careful consideration = cân nhắc kỹ lưỡng." }
  ],
  cum: [
    ["Thank you for letting us know.", "Cảm ơn bạn đã báo cho chúng tôi."],
    ["We respect your decision.", "Chúng tôi tôn trọng quyết định của bạn."],
    ["We wish you all the best in your new job.", "Chúc bạn mọi điều tốt đẹp ở công việc mới."],
    ["We will keep your CV for future opportunities.", "Chúng tôi sẽ giữ CV của bạn cho các cơ hội sau."],
    ["Please feel free to contact us.", "Đừng ngại liên hệ với chúng tôi."]
  ],
  meo: [
    "Trả lời ngắn, lịch sự. Ứng viên tốt hôm nay có thể quay lại sau 1–2 năm.",
    "Không hỏi dồn hay cố thuyết phục qua email. Nếu muốn giữ, hãy gọi điện."
  ],
  yeuCau: "Cảm ơn đã báo; tôn trọng quyết định; chúc thành công; sẽ giữ CV và liên hệ khi có cơ hội phù hợp.",
  y: [
    ["Cảm ơn đã báo", "thank|letting us know"],
    ["Tôn trọng / hiểu quyết định", "respect|understand"],
    ["Chúc thành công", "wish|best|luck"],
    ["Giữ CV / giữ liên lạc", "keep|future|touch"]
  ],
  mau: "Dear Duc Anh,\n\nThank you for letting us know. Although we are sorry to hear this, we respect your decision.\n\nWe will keep your CV and contact you if there is a suitable opportunity in the future. Please feel free to contact us anytime.\n\nWe wish you all the best in your new job.\n\nBest regards,\nLinh"
},
{
  id: "e08", nhom: "Tuyển dụng", tuan: 7,
  tenVi: "Sếp hỏi tình hình tuyển dụng",
  den: {
    tu: "Emma Wilson (General Director)", tieuDe: "Recruitment status?",
    noiDung: "Hi Linh,\n\nCan you give me a quick update on recruitment for the new line? How many people have we hired, and are there any problems?\n\nThanks,\nEmma",
    dich: "Chào Linh,\n\nEm cập nhật nhanh cho chị về tuyển dụng cho dây chuyền mới nhé? Mình đã tuyển được bao nhiêu người, và có vấn đề gì không?\n\nCảm ơn,\nEmma"
  },
  hoi: [
    { de: "Chị Emma hỏi mấy điều?", pa: ["Số người đã tuyển và vấn đề gặp phải", "Chi phí tuyển dụng", "Danh sách ứng viên"], dung: 0, giai: "\"How many people have we hired, and are there any problems?\"" },
    { de: "\"quick update\" gợi ý bạn nên viết thế nào?", pa: ["Rất dài, nhiều chi tiết", "Ngắn gọn, có số liệu chính", "Gửi file Excel, không cần viết"], dung: 1, giai: "quick update = cập nhật nhanh: ngắn, có con số." }
  ],
  cum: [
    ["Here is a quick update on ...", "Sau đây là cập nhật nhanh về ..."],
    ["So far, we have hired ... out of ...", "Đến nay, chúng ta đã tuyển ... trên tổng ..."],
    ["The main problem is ...", "Vấn đề chính là ..."],
    ["To solve this, I suggest ...", "Để giải quyết, em đề xuất ..."],
    ["I will update you again on ...", "Em sẽ cập nhật lại cho chị vào ..."]
  ],
  meo: [
    "Trả lời sếp: kết luận và con số trước, chi tiết sau. Sếp đọc trên điện thoại, 5 dòng là đủ.",
    "Có vấn đề thì kèm luôn đề xuất giải quyết."
  ],
  yeuCau: "Đã tuyển 38/50 công nhân; 12 người sẽ vào làm thứ Hai; vấn đề: thiếu thợ hàn có chứng chỉ; đề xuất thưởng giới thiệu 1 triệu/người; sẽ cập nhật lại thứ Sáu.",
  y: [
    ["Số đã tuyển 38/50", "38"],
    ["Người sắp vào làm", "monday|12"],
    ["Nêu vấn đề", "problem|issue|difficult"],
    ["Đề xuất giải pháp", "suggest|propose|referral|bonus"],
    ["Hẹn cập nhật lần sau", "update|friday"]
  ],
  mau: "Hi Emma,\n\nHere is a quick update on recruitment for Line 4:\n- So far, we have hired 38 out of 50 operators.\n- 12 more people will start on Monday.\n- The main problem is finding certified welders. We need 5, but we have only found 1.\n\nTo solve this, I suggest a referral bonus of 1 million VND for employees who introduce a welder.\n\nI will update you again on Friday.\n\nBest regards,\nLinh"
},
{
  id: "e09", nhom: "Tuyển dụng", tuan: 7,
  tenVi: "Nhân viên mới hỏi về thẻ, đồng phục, bữa trưa",
  den: {
    tu: "Kim Soo-yeon (new QA Engineer)", tieuDe: "Some questions",
    noiDung: "Hello Linh,\n\nI started last week, and I have a few questions:\n1. When will I get my employee ID card? Now I sign in at the gate every day.\n2. Can I get one more uniform?\n3. Is lunch free, or do I need to pay?\n\nThank you for your help!\n\nSoo-yeon",
    dich: "Chào Linh,\n\nTôi mới vào tuần trước và có vài câu hỏi:\n1. Khi nào tôi có thẻ nhân viên? Hiện giờ ngày nào tôi cũng phải ký tên ở cổng.\n2. Tôi có thể lấy thêm một bộ đồng phục không?\n3. Bữa trưa miễn phí hay tôi phải trả tiền?\n\nCảm ơn bạn đã giúp đỡ!\n\nSoo-yeon"
  },
  hoi: [
    { de: "Hiện giờ Soo-yeon vào cổng thế nào?", pa: ["Quẹt thẻ nhân viên", "Ký tên ở cổng mỗi ngày", "Đi cùng quản lý"], dung: 1, giai: "\"Now I sign in at the gate every day.\"" },
    { de: "Câu hỏi thứ 3 là về gì?", pa: ["Bữa trưa có miễn phí không", "Giờ ăn trưa", "Thực đơn"], dung: 0, giai: "\"Is lunch free, or do I need to pay?\"" }
  ],
  cum: [
    ["Here are the answers to your questions:", "Sau đây là câu trả lời cho các câu hỏi của bạn:"],
    ["Your ID card will be ready on ...", "Thẻ nhân viên của bạn sẽ có vào ..."],
    ["You can pick it up at ...", "Bạn có thể nhận ở ..."],
    ["Each employee receives ... uniforms per year.", "Mỗi nhân viên được ... bộ đồng phục mỗi năm."],
    ["Lunch is provided free of charge.", "Bữa trưa được cung cấp miễn phí."]
  ],
  meo: [
    "Người hỏi đánh số câu hỏi thì trả lời cũng đánh số theo đúng thứ tự.",
    "Viết câu đơn giản. Người Hàn, người Nhật cũng dùng tiếng Anh là ngoại ngữ."
  ],
  yeuCau: "Trả lời theo số: (1) thẻ có vào thứ Tư, nhận ở phòng Nhân sự; (2) mỗi người 3 bộ/năm, đã nhận 2, lấy bộ thứ 3 ở kho; (3) bữa trưa miễn phí, căng tin 11:30–13:00.",
  y: [
    ["Ngày có thẻ", "wednesday|ready"],
    ["Nơi nhận thẻ", "hr office|pick"],
    ["Đồng phục", "uniform"],
    ["Bữa trưa miễn phí", "free"],
    ["Giờ căng tin", "11:30|canteen"]
  ],
  mau: "Hello Soo-yeon,\n\nHere are the answers to your questions:\n1. Your ID card will be ready on Wednesday. You can pick it up at the HR office on the 2nd floor.\n2. Each employee receives 3 uniforms per year. You have received 2, so you can get one more from the warehouse. Please show this email to the warehouse staff.\n3. Lunch is provided free of charge. The canteen is open from 11:30 to 13:00.\n\nPlease let me know if you have any other questions.\n\nBest regards,\nLinh"
},
{
  id: "e10", nhom: "Tuyển dụng", tuan: 8,
  tenVi: "Ứng viên không đạt hỏi lý do",
  den: {
    tu: "Dang Van Khoa", tieuDe: "Feedback on my interview",
    noiDung: "Dear HR team,\n\nI received your email that I was not selected for the Team Leader position. I'm disappointed, but I would like to improve.\n\nCould you please give me some feedback on my interview?\n\nThank you,\nKhoa",
    dich: "Kính gửi phòng Nhân sự,\n\nTôi đã nhận được email báo tôi không được chọn cho vị trí Tổ trưởng. Tôi thất vọng, nhưng tôi muốn tiến bộ.\n\nAnh chị có thể cho tôi vài nhận xét về buổi phỏng vấn được không?\n\nCảm ơn,\nKhoa"
  },
  hoi: [
    { de: "Khoa muốn gì?", pa: ["Được phỏng vấn lại", "Nhận xét về buổi phỏng vấn để tiến bộ", "Biết ai được chọn"], dung: 1, giai: "\"give me some feedback on my interview\"." },
    { de: "Thái độ của Khoa thế nào?", pa: ["Tức giận, phàn nàn", "Thất vọng nhưng tích cực, muốn tiến bộ", "Không quan tâm"], dung: 1, giai: "\"I'm disappointed, but I would like to improve.\"" }
  ],
  cum: [
    ["Thank you for your positive attitude.", "Cảm ơn thái độ tích cực của bạn."],
    ["The interview panel was impressed by ...", "Hội đồng phỏng vấn ấn tượng với ..."],
    ["However, we were looking for someone with more experience in ...", "Tuy nhiên, chúng tôi cần người có nhiều kinh nghiệm hơn về ..."],
    ["One area to improve is ...", "Một điểm có thể cải thiện là ..."],
    ["We encourage you to apply again in the future.", "Chúng tôi khuyến khích bạn ứng tuyển lại sau này."]
  ],
  meo: [
    "Góp ý cho ứng viên: một điểm tốt → một điểm chưa đạt (nói về kỹ năng, không chê con người) → khuyến khích.",
    "Không nhắc tên hay thông tin của ứng viên được chọn."
  ],
  yeuCau: "Cảm ơn thái độ tích cực; điểm tốt: kỹ thuật vững; điểm cần cải thiện: kinh nghiệm quản lý nhóm, ví dụ cụ thể; khuyến khích ứng tuyển lại.",
  y: [
    ["Cảm ơn / ghi nhận thái độ", "thank|attitude"],
    ["Nêu điểm tốt", "impressed|strong|good"],
    ["Nêu điểm cần cải thiện", "however|improve|experience"],
    ["Khuyến khích ứng tuyển lại", "apply again|future|encourage"]
  ],
  mau: "Dear Khoa,\n\nThank you for your email and your positive attitude.\n\nThe interview panel was impressed by your technical knowledge of the machines. However, we were looking for someone with more experience in managing a team. One area to improve is giving specific examples, such as how you solved a conflict or trained new workers.\n\nWe encourage you to apply again in the future.\n\nBest regards,\nLinh\nHR Department"
}
);
