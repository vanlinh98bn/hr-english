// BỔ SUNG CHO BÀI GIAI ĐOẠN 1: thêm từ, mẫu câu và 2 hội thoại mỗi bài.
// Được gộp vào bài gốc khi mở app (js/app.js): tu, cau nối vào cuối; hoiThoai thêm thành các đoạn 2, 3.
window.BO_SUNG = window.BO_SUNG || {};
Object.assign(BO_SUNG, {
b01: {
  tu: [
    ["join", "gia nhập, vào làm", "I joined the company last Monday."],
    ["new hire", "nhân viên mới", "There are five new hires this week."],
    ["role", "vai trò, vị trí", "My role is to support the HR Manager."],
    ["team", "nhóm, đội", "Our HR team has four people."],
    ["work closely with", "làm việc chặt chẽ với", "I work closely with Accounting."],
    ["support", "hỗ trợ", "I support managers with hiring."],
    ["look forward to", "mong chờ", "I look forward to working with you."],
    ["by the way", "nhân tiện", "By the way, where is the meeting room?"],
    ["extension number", "số máy lẻ", "My extension number is 105."],
    ["office", "văn phòng", "The HR office is on the second floor."],
    ["introduce", "giới thiệu", "Let me introduce myself."],
    ["first day", "ngày đầu tiên", "Today is my first day here."],
    ["feel free to", "cứ tự nhiên, đừng ngại", "Feel free to ask me anything."]
  ],
  cau: [
    ["Let me [introduce] myself. I'm Linh from HR.", "Cho tôi tự giới thiệu. Tôi là Linh, phòng nhân sự."],
    ["I [joined] the company this week.", "Tôi vào công ty tuần này."],
    ["I work [closely] with all department managers.", "Tôi làm việc chặt chẽ với các trưởng bộ phận."],
    ["My office is on the second [floor], next to Accounting.", "Văn phòng tôi ở tầng 2, cạnh phòng Kế toán."],
    ["You can call me at [extension] 105.", "Bạn có thể gọi tôi ở số máy lẻ 105."],
    ["I look [forward] to working with you.", "Tôi mong được làm việc cùng anh chị."],
    ["Sorry, how do you [pronounce] your name?", "Xin lỗi, tên anh đọc thế nào ạ?"]
  ],
  hoiThoai: [
    { boiCanh: "Bạn gặp kế toán trưởng ở máy pha cà phê.", loi: [
      ["Ms. Mai", "Hi, I haven't seen you before. Are you new?", "Chào, chưa gặp bạn bao giờ. Bạn mới vào à?"],
      ["Linh", "Yes, I joined the company this week. I'm Linh from HR.", "Vâng, tuần này em mới vào. Em là Linh, phòng nhân sự."],
      ["Ms. Mai", "Welcome! I'm Mai, the Chief Accountant.", "Chào mừng! Chị là Mai, kế toán trưởng."],
      ["Linh", "Nice to meet you, Ms. Mai. I think we will work together a lot on payroll.", "Rất vui được gặp chị. Chắc mình sẽ làm việc nhiều với nhau về lương."],
      ["Ms. Mai", "Yes, definitely. My office is on the second floor.", "Đúng vậy. Phòng chị ở tầng 2."],
      ["Linh", "Great. By the way, when do you usually close the payroll?", "Tốt quá. Nhân tiện, chị thường chốt lương ngày nào ạ?"],
      ["Ms. Mai", "On the 28th. Please send me the data before that.", "Ngày 28. Gửi chị số liệu trước ngày đó nhé."],
      ["Linh", "Sure. I look forward to working with you.", "Vâng. Em mong được làm việc cùng chị."]
    ] },
    { boiCanh: "Cuộc họp trực tuyến đầu tiên với nhóm HR khu vực (có người Singapore).", loi: [
      ["Ms. Tan", "Let's welcome our new colleague from the Vietnam team. Linh, would you like to introduce yourself?", "Chào đón đồng nghiệp mới từ Việt Nam. Linh, bạn giới thiệu nhé?"],
      ["Linh", "Thank you. Hello everyone, I'm Linh, the HR & Admin Executive at the Bac Ninh factory.", "Cảm ơn chị. Chào mọi người, tôi là Linh, nhân viên HCNS ở nhà máy Bắc Ninh."],
      ["Linh", "I have nearly five years of HR experience. Here, I'm in charge of recruitment, payroll and social insurance.", "Tôi có gần 5 năm kinh nghiệm. Ở đây tôi phụ trách tuyển dụng, lương và BHXH."],
      ["Ms. Tan", "Great. Who do you report to?", "Tốt. Bạn báo cáo cho ai?"],
      ["Linh", "I report to Mr. Kim, the Admin Manager.", "Tôi báo cáo cho anh Kim, trưởng phòng hành chính."],
      ["Ms. Tan", "Welcome to the team, Linh.", "Chào mừng Linh."],
      ["Linh", "Thank you. My English is still improving, so please feel free to tell me if I'm not clear.", "Cảm ơn chị. Tiếng Anh của tôi đang cải thiện, nếu tôi nói chưa rõ mọi người cứ nói nhé."]
    ] }
  ]
},
b02: {
  tu: [
    ["previous", "trước đó", "In my previous job, I handled payroll."],
    ["current", "hiện tại", "My current salary is 13 million."],
    ["company size", "quy mô công ty", "The company had about 350 employees."],
    ["position", "vị trí, chức vụ", "I held the position of HR Executive."],
    ["main duties", "nhiệm vụ chính", "My main duties were payroll and insurance."],
    ["peak season", "mùa cao điểm", "At peak season, we hired 200 people a day."],
    ["factory", "nhà máy", "I recruited workers for two factories."],
    ["store", "cửa hàng", "Seagull has many retail stores."],
    ["warehouse", "kho", "I also hired warehouse staff."],
    ["result", "kết quả", "As a result, we reduced payroll errors."],
    ["reduce", "giảm", "I reduced the time to onboard new workers."],
    ["improve", "cải thiện", "I improved the onboarding process."],
    ["responsible for", "chịu trách nhiệm", "I was responsible for 80 employee files."]
  ],
  cau: [
    ["In my [previous] job, I was responsible for payroll.", "Ở công việc trước, tôi chịu trách nhiệm tính lương."],
    ["My main [duties] were recruitment and onboarding.", "Nhiệm vụ chính của tôi là tuyển dụng và tiếp nhận nhân viên."],
    ["I [handled] both HR and administration.", "Tôi làm cả nhân sự và hành chính."],
    ["I [improved] the onboarding process, so new workers could start the same day.", "Tôi cải tiến quy trình nhận việc để công nhân bắt đầu ngay trong ngày."],
    ["The company had about 10,000 [employees].", "Công ty có khoảng 10.000 nhân viên."],
    ["I [managed] personnel files in Odoo.", "Tôi quản lý hồ sơ nhân sự trên Odoo."],
    ["I [left] because I wanted a bigger challenge.", "Tôi nghỉ vì muốn thử thách lớn hơn."]
  ],
  hoiThoai: [
    { boiCanh: "Nhà tuyển dụng hỏi kỹ về công việc ở Seagull.", loi: [
      ["Recruiter", "What were your main duties at Seagull?", "Nhiệm vụ chính của bạn ở Seagull là gì?"],
      ["Linh", "I handled both HR and administration for 80 employees.", "Tôi làm cả nhân sự và hành chính cho 80 nhân viên."],
      ["Linh", "On the HR side, I managed personnel files in Odoo, did timekeeping and recruited staff for our stores and warehouse.", "Về nhân sự, tôi quản lý hồ sơ trên Odoo, chấm công và tuyển nhân viên cho cửa hàng và kho."],
      ["Recruiter", "And administration?", "Còn hành chính?"],
      ["Linh", "I managed office assets and supplies, handled documents, and worked with the Social Insurance Agency and the Tax Department.", "Tôi quản lý tài sản, văn phòng phẩm, xử lý công văn, và làm việc với cơ quan BHXH, Thuế."],
      ["Recruiter", "What was your biggest achievement there?", "Thành tích lớn nhất ở đó là gì?"],
      ["Linh", "I reconciled timekeeping data with Accounting every month. As a result, we had almost no payroll errors.", "Hằng tháng tôi đối chiếu chấm công với Kế toán. Nhờ vậy gần như không có sai sót lương."]
    ] },
    { boiCanh: "Đồng nghiệp người Hàn hỏi chuyện trong giờ ăn trưa.", loi: [
      ["Mr. Jung", "Where did you work before this, Linh?", "Trước đây Linh làm ở đâu?"],
      ["Linh", "I worked at Dreamtech, a Korean company. It had about 10,000 employees.", "Em làm ở Dreamtech, một công ty Hàn. Có khoảng 10.000 nhân viên."],
      ["Mr. Jung", "Wow, that's big! What did you do there?", "Ồ, lớn quá! Bạn làm gì ở đó?"],
      ["Linh", "I recruited workers for two factories. Sometimes we hired 200 people a day.", "Em tuyển công nhân cho 2 nhà máy. Có lúc tuyển 200 người một ngày."],
      ["Mr. Jung", "200 a day? How did you do that?", "200 người một ngày? Làm sao làm được?"],
      ["Linh", "We had a clear process and a big team. New workers finished all paperwork on the same day.", "Bọn em có quy trình rõ và đội đông. Công nhân mới làm xong giấy tờ ngay trong ngày."],
      ["Mr. Jung", "Impressive. We need people like you here.", "Ấn tượng thật. Ở đây cần người như bạn."]
    ] }
  ]
},
b03: {
  tu: [
    ["General Director (GD)", "Tổng giám đốc", "The GD approves all new positions."],
    ["Deputy Director", "Phó giám đốc", "The Deputy Director is in charge of production."],
    ["Admin Manager", "Trưởng phòng hành chính", "The Admin Manager signs purchase requests."],
    ["Chief Accountant", "Kế toán trưởng", "The Chief Accountant closes the payroll."],
    ["division", "khối", "The production division has 300 workers."],
    ["section", "bộ phận, tổ", "She works in the QC section."],
    ["Quality Control (QC)", "kiểm soát chất lượng", "QC checks every product."],
    ["Purchasing", "mua hàng", "Purchasing buys raw materials."],
    ["Production", "sản xuất", "Production works in three shifts."],
    ["Maintenance", "bảo trì", "Maintenance fixes the machines."],
    ["interpreter", "phiên dịch viên", "The Korean interpreter supports the GD."],
    ["vacancy", "vị trí trống", "There is a vacancy in QC."],
    ["reporting line", "tuyến báo cáo", "Please explain the reporting line for this role."]
  ],
  cau: [
    ["She is the [head] of the Purchasing department.", "Cô ấy là trưởng phòng Mua hàng."],
    ["The production [division] works in three shifts.", "Khối sản xuất làm 3 ca."],
    ["Who does the QC team [report] to?", "Nhóm QC báo cáo cho ai?"],
    ["We have a [vacancy] for a Maintenance Technician.", "Chúng tôi có vị trí trống cho kỹ thuật viên bảo trì."],
    ["The Korean interpreter [supports] the General Director.", "Phiên dịch tiếng Hàn hỗ trợ Tổng giám đốc."],
    ["Our company has about 350 [employees] in five departments.", "Công ty có khoảng 350 nhân viên ở 5 phòng ban."],
    ["Let me [check] the org chart and get back to you.", "Để tôi xem sơ đồ tổ chức rồi trả lời bạn."]
  ],
  hoiThoai: [
    { boiCanh: "Nhân viên mới hỏi nên liên hệ ai.", loi: [
      ["New staff", "Linh, if my computer breaks, who should I contact?", "Chị Linh, nếu máy tính em hỏng thì liên hệ ai ạ?"],
      ["Linh", "Please contact the IT team. Their extension is 120.", "Em liên hệ nhóm IT, số máy lẻ 120."],
      ["New staff", "And for uniforms and the shuttle bus?", "Còn đồng phục và xe đưa đón?"],
      ["Linh", "That's General Affairs, the GA team. They sit next to HR.", "Đó là hành chính tổng hợp, nhóm GA. Họ ngồi cạnh phòng nhân sự."],
      ["New staff", "What about salary questions?", "Còn thắc mắc về lương?"],
      ["Linh", "Ask me first. I handle C&B. If needed, I'll check with Accounting.", "Hỏi chị trước. Chị làm C&B. Nếu cần chị sẽ hỏi Kế toán."]
    ] },
    { boiCanh: "Bạn giải thích sơ đồ tổ chức nhà máy cho kiểm toán viên người Anh.", loi: [
      ["Auditor", "Could you explain the structure of the factory?", "Bạn giải thích cơ cấu nhà máy được không?"],
      ["Linh", "Sure. The General Director is at the top. Under him, there is one Deputy Director for production.", "Vâng. Đứng đầu là Tổng giám đốc. Dưới ông ấy có một Phó giám đốc sản xuất."],
      ["Linh", "There are five departments: Production, QC, Maintenance, Purchasing and Admin-HR.", "Có 5 phòng: Sản xuất, QC, Bảo trì, Mua hàng và Hành chính – Nhân sự."],
      ["Auditor", "How many people are in Production?", "Sản xuất có bao nhiêu người?"],
      ["Linh", "About 280 workers, in three shifts. Each line has a supervisor and two team leaders.", "Khoảng 280 công nhân, 3 ca. Mỗi line có một giám sát và hai trưởng nhóm."],
      ["Auditor", "Thank you. Could you send me the org chart?", "Cảm ơn. Bạn gửi tôi sơ đồ tổ chức được không?"],
      ["Linh", "Of course. I'll email it to you this afternoon.", "Tất nhiên. Chiều nay tôi gửi email."]
    ] }
  ]
},
b04: {
  tu: [
    ["hold on", "giữ máy, chờ chút", "Please hold on a moment."],
    ["put through", "nối máy", "I'll put you through to the HR Manager."],
    ["take a message", "ghi lại lời nhắn", "She's out. Can I take a message?"],
    ["call back", "gọi lại", "I'll call you back in ten minutes."],
    ["available", "rảnh, có mặt", "Are you available at 3 p.m.?"],
    ["bad connection", "đường truyền kém", "Sorry, the connection is bad."],
    ["mute / unmute", "tắt / bật mic", "You're on mute."],
    ["share screen", "chia sẻ màn hình", "Let me share my screen."],
    ["point", "ý, điểm", "I have two points to add."],
    ["agree / disagree", "đồng ý / không đồng ý", "I agree with you."],
    ["suggest", "đề xuất", "I suggest we start earlier."],
    ["wrap up", "kết thúc, tổng kết", "Let's wrap up the meeting."],
    ["reschedule", "đổi lịch", "Can we reschedule the meeting to Friday?"]
  ],
  cau: [
    ["Please [hold] on. I'll check that for you.", "Vui lòng giữ máy, tôi kiểm tra giúp bạn."],
    ["Can I take a [message]?", "Tôi ghi lại lời nhắn được không?"],
    ["Sorry, you're on [mute].", "Xin lỗi, anh đang tắt mic."],
    ["Can everyone see my [screen]?", "Mọi người thấy màn hình của tôi không?"],
    ["I [agree] with Mr. Kim, but I have one concern.", "Tôi đồng ý với anh Kim, nhưng có một băn khoăn."],
    ["Could we [reschedule] the meeting to Thursday?", "Chúng ta đổi lịch họp sang thứ Năm được không?"],
    ["To [summarize], we need 15 workers by next Friday.", "Tóm lại, chúng ta cần 15 công nhân trước thứ Sáu tới."]
  ],
  hoiThoai: [
    { boiCanh: "Có người gọi tìm Trưởng phòng nhân sự, chị ấy đang họp.", loi: [
      ["Caller", "Hello, may I speak to Ms. Ha, the HR Manager?", "Xin chào, cho tôi gặp chị Hà, trưởng phòng nhân sự."],
      ["Linh", "I'm sorry, she's in a meeting right now. Can I take a message?", "Xin lỗi, chị ấy đang họp. Tôi ghi lời nhắn được không?"],
      ["Caller", "Yes. This is David from ABC Training. It's about the leadership course.", "Vâng. Tôi là David bên ABC Training, về khóa đào tạo lãnh đạo."],
      ["Linh", "Could you spell your name, please?", "Anh đánh vần tên được không?"],
      ["Caller", "D-A-V-I-D. My number is 0912 345 678.", "D-A-V-I-D. Số tôi là 0912 345 678."],
      ["Linh", "Let me read it back: David, ABC Training, 0912 345 678, about the leadership course.", "Tôi đọc lại: David, ABC Training, 0912 345 678, về khóa lãnh đạo."],
      ["Caller", "That's right.", "Đúng rồi."],
      ["Linh", "I'll give her the message. She'll call you back this afternoon.", "Tôi sẽ chuyển lời. Chiều nay chị ấy gọi lại anh."]
    ] },
    { boiCanh: "Họp Teams với trụ sở Hàn Quốc, đường truyền chập chờn.", loi: [
      ["Ms. Yoon", "Linh, can you hear me?", "Linh, bạn nghe tôi không?"],
      ["Linh", "Yes, but the connection is a bit poor. Could you speak a little more slowly?", "Có, nhưng đường truyền hơi kém. Chị nói chậm hơn chút được không?"],
      ["Ms. Yoon", "Sure. Please share the recruitment report.", "Được. Bạn chia sẻ báo cáo tuyển dụng đi."],
      ["Linh", "OK, let me share my screen. Can everyone see it?", "Vâng, để tôi chia sẻ màn hình. Mọi người thấy không?"],
      ["Ms. Yoon", "Yes, we can see it.", "Có, thấy rồi."],
      ["Linh", "This month we hired 40 workers. We still have 10 vacancies in QC.", "Tháng này tuyển được 40 công nhân. Còn 10 vị trí trống ở QC."],
      ["Ms. Yoon", "I suggest you work with more vocational schools.", "Tôi đề xuất làm việc với nhiều trường nghề hơn."],
      ["Linh", "I agree. I'll contact two more schools this week and update you on Friday.", "Tôi đồng ý. Tuần này tôi liên hệ thêm 2 trường và cập nhật chị thứ Sáu."]
    ] }
  ]
},
b05: {
  tu: [
    ["regarding", "về việc", "I'm writing regarding your leave request."],
    ["as requested", "theo yêu cầu", "As requested, I've attached the report."],
    ["as discussed", "như đã trao đổi", "As discussed, the interview is on Monday."],
    ["apologize for", "xin lỗi vì", "I apologize for the late reply."],
    ["delay", "sự chậm trễ", "Sorry for the delay."],
    ["confirm receipt", "xác nhận đã nhận", "Please confirm receipt of this email."],
    ["forward", "chuyển tiếp (email)", "I'll forward your email to the manager."],
    ["reply all", "trả lời tất cả", "Please don't reply all."],
    ["urgent", "khẩn", "This is urgent. Please reply today."],
    ["for your reference", "để bạn tham khảo", "I've attached the policy for your reference."],
    ["for your approval", "để anh/chị phê duyệt", "Please see the payroll for your approval."],
    ["look into", "xem xét, tìm hiểu", "I'll look into the problem."],
    ["out of office", "vắng mặt (tự động trả lời)", "I'm out of office until Monday."]
  ],
  cau: [
    ["Thank you for your [email].", "Cảm ơn email của bạn."],
    ["As [discussed], I've attached the interview schedule.", "Như đã trao đổi, tôi gửi kèm lịch phỏng vấn."],
    ["I [apologize] for the late reply.", "Tôi xin lỗi vì trả lời muộn."],
    ["I'll [look] into it and get back to you by tomorrow.", "Tôi sẽ xem xét và phản hồi bạn trước ngày mai."],
    ["Please see the attached payroll for your [approval].", "Xin xem bảng lương đính kèm để anh phê duyệt."],
    ["I'm [forwarding] this email to the Accounting team.", "Tôi chuyển tiếp email này cho nhóm Kế toán."],
    ["Could you please [confirm] receipt of this email?", "Bạn vui lòng xác nhận đã nhận email này?"]
  ],
  hoiThoai: [
    { boiCanh: "Email trả lời quản lý hỏi về số liệu tăng ca (đọc từng dòng).", loi: [
      ["Subject", "Re: Overtime data for May", "Tiêu đề: Trả lời: Số liệu tăng ca tháng 5"],
      ["Greeting", "Dear Mr. Kim,", "Kính gửi anh Kim,"],
      ["Thanks", "Thank you for your email.", "Cảm ơn email của anh."],
      ["Answer", "As requested, please find attached the overtime data for May. Total overtime was 3,200 hours, 8 percent lower than in April.", "Theo yêu cầu, xin gửi kèm số liệu tăng ca tháng 5. Tổng 3.200 giờ, thấp hơn tháng 4 là 8%."],
      ["Note", "Line 3 had the most overtime because of the urgent order.", "Line 3 tăng ca nhiều nhất vì đơn hàng gấp."],
      ["Closing", "Please let me know if you need any further information.", "Nếu cần thêm thông tin, xin anh cho biết."],
      ["Sign-off", "Best regards, Linh", "Trân trọng, Linh"]
    ] },
    { boiCanh: "Email xin lỗi vì gửi nhầm tệp.", loi: [
      ["Subject", "Correction: Training schedule for June", "Tiêu đề: Đính chính: Lịch đào tạo tháng 6"],
      ["Greeting", "Dear all,", "Kính gửi mọi người,"],
      ["Apology", "I apologize for the confusion. The file in my previous email was the old schedule.", "Xin lỗi vì sự nhầm lẫn. Tệp trong email trước là lịch cũ."],
      ["Correction", "Please find attached the correct training schedule for June.", "Xin gửi kèm lịch đào tạo đúng của tháng 6."],
      ["Change", "The main change: the safety training is now on June 12, not June 10.", "Thay đổi chính: đào tạo an toàn giờ là 12/6, không phải 10/6."],
      ["Closing", "Sorry for any inconvenience, and thank you for your understanding.", "Xin lỗi vì bất tiện, cảm ơn mọi người đã thông cảm."],
      ["Sign-off", "Best regards, Linh – HR Department", "Trân trọng, Linh – Phòng Nhân sự"]
    ] }
  ]
},
b06: {
  tu: [
    ["thousand", "nghìn", "The allowance is 500 thousand dong."],
    ["billion", "tỷ", "Total payroll is 3.5 billion dong a month."],
    ["half", "một nửa", "Half of the workers live nearby."],
    ["double", "gấp đôi", "Overtime on Sunday is double pay."],
    ["rate", "tỷ lệ, mức", "The absence rate is 2 percent."],
    ["ratio", "tỷ số", "The male-to-female ratio is 3 to 7."],
    ["figure", "con số", "Let me check the figures again."],
    ["round up / round down", "làm tròn lên / xuống", "We round the amount to the nearest thousand."],
    ["calculate", "tính toán", "How do you calculate the OT rate?"],
    ["hourly wage", "lương theo giờ", "The hourly wage is about 40,000 dong."],
    ["working days", "ngày công", "There are 26 working days this month."],
    ["date of birth", "ngày sinh", "Please check your date of birth on the contract."],
    ["deadline", "hạn chót", "The deadline is the 25th."]
  ],
  cau: [
    ["Total payroll this month is three point five [billion] dong.", "Tổng quỹ lương tháng này là 3,5 tỷ đồng."],
    ["There are 26 working [days] in May.", "Tháng 5 có 26 ngày công."],
    ["The hourly wage is basic salary divided by 208 [hours].", "Lương giờ bằng lương cơ bản chia 208 giờ."],
    ["Let me check the [figures] again before I send them.", "Để tôi kiểm tra lại số liệu trước khi gửi."],
    ["About [half] of our workers are from Bac Giang.", "Khoảng một nửa công nhân đến từ Bắc Giang."],
    ["Female workers make up 70 [percent] of the workforce.", "Lao động nữ chiếm 70% lực lượng lao động."],
    ["Her date of [birth] is May fifth, nineteen ninety-eight.", "Ngày sinh của cô ấy là 5/5/1998."]
  ],
  hoiThoai: [
    { boiCanh: "Công nhân hỏi cách tính tiền tăng ca.", loi: [
      ["Worker", "Chi Linh, how much do I get for one hour of overtime?", "Chị Linh, một giờ tăng ca em được bao nhiêu?"],
      ["Linh", "Your basic salary is 6,240,000 dong. Divide it by 208 hours, and your hourly wage is 30,000 dong.", "Lương cơ bản của em là 6.240.000 đồng. Chia 208 giờ thì lương giờ là 30.000 đồng."],
      ["Worker", "And on weekdays?", "Còn ngày thường?"],
      ["Linh", "On weekdays it's 150 percent, so 45,000 dong per hour.", "Ngày thường là 150%, tức 45.000 đồng một giờ."],
      ["Worker", "What about Sunday?", "Còn Chủ nhật?"],
      ["Linh", "Sunday is 200 percent, so 60,000 dong per hour.", "Chủ nhật 200%, tức 60.000 đồng một giờ."],
      ["Worker", "Thank you! That's clear.", "Em cảm ơn! Rõ rồi ạ."]
    ] },
    { boiCanh: "Đọc số liệu nhân sự qua điện thoại cho trụ sở chính.", loi: [
      ["HQ", "Can you give me the headcount numbers for the end of June?", "Bạn cho tôi số nhân sự cuối tháng 6 được không?"],
      ["Linh", "Sure. Total headcount is three hundred and fifty-two.", "Vâng. Tổng là 352 người."],
      ["HQ", "Sorry, three hundred and fifty-two or sixty-two?", "Xin lỗi, 352 hay 362?"],
      ["Linh", "Fifty-two. Five, two.", "52. Năm, hai."],
      ["HQ", "Got it. And the percentage of female employees?", "Rõ. Còn tỷ lệ lao động nữ?"],
      ["Linh", "About 68 percent. I'll email you the exact figures today.", "Khoảng 68%. Hôm nay tôi gửi email số liệu chính xác."]
    ] }
  ]
}
});
