// BỔ SUNG CHO BÀI GIAI ĐOẠN 2 (nghiệp vụ HR). Cấu trúc: xem bo-sung-giai-doan-1.js.
window.BO_SUNG = window.BO_SUNG || {};
Object.assign(BO_SUNG, {
b07: {
  tu: [
    ["job title", "chức danh", "What is the job title for this role?"],
    ["reporting line", "tuyến báo cáo", "The reporting line is to the Warehouse Manager."],
    ["work location", "nơi làm việc", "The work location is Que Vo Industrial Park."],
    ["working hours", "giờ làm việc", "Working hours are 8 a.m. to 5 p.m."],
    ["preferred", "ưu tiên (không bắt buộc)", "Korean language is preferred."],
    ["related field", "ngành liên quan", "Degree in HR or a related field."],
    ["entry-level", "mới vào nghề", "This is an entry-level position."],
    ["experienced", "có kinh nghiệm", "We need an experienced accountant."],
    ["salary range", "khoảng lương", "The salary range is 10 to 12 million."],
    ["negotiable", "thương lượng", "Salary is negotiable."],
    ["urgent hiring", "tuyển gấp", "This is an urgent hire for the new line."],
    ["job posting", "tin tuyển dụng", "I'll publish the job posting today."],
    ["sign off on", "ký duyệt", "The GD must sign off on new positions."]
  ],
  cau: [
    ["What [skills] are must-have, and what are nice-to-have?", "Kỹ năng nào bắt buộc, kỹ năng nào là điểm cộng?"],
    ["Korean language is [preferred] but not required.", "Ưu tiên biết tiếng Hàn nhưng không bắt buộc."],
    ["Do you need an [experienced] person or an entry-level one?", "Anh cần người có kinh nghiệm hay người mới?"],
    ["The [budget] for this position is 10 to 12 million gross.", "Ngân sách cho vị trí này là 10–12 triệu gross."],
    ["This position is not in the approved [headcount] plan.", "Vị trí này không có trong kế hoạch định biên đã duyệt."],
    ["Could you [review] the JD and let me know if anything is missing?", "Anh xem lại JD và cho tôi biết còn thiếu gì không?"],
    ["Once it's approved, I'll [post] the job on three channels.", "Khi được duyệt, tôi sẽ đăng tin trên 3 kênh."]
  ],
  hoiThoai: [
    { boiCanh: "Quản lý muốn tuyển người ngoài kế hoạch định biên.", loi: [
      ["Mr. Lee", "Linh, I want to hire one more QC inspector immediately.", "Linh, tôi muốn tuyển thêm một QC ngay."],
      ["Linh", "I understand. However, this position isn't in the approved headcount plan for this year.", "Tôi hiểu. Tuy nhiên vị trí này không có trong kế hoạch định biên năm nay."],
      ["Mr. Lee", "So what do I need to do?", "Vậy tôi cần làm gì?"],
      ["Linh", "Please fill in the manpower request and explain why the position is needed. Then the GD needs to sign off on it.", "Anh điền phiếu đề nghị tuyển dụng, giải thích lý do cần. Sau đó Tổng giám đốc ký duyệt."],
      ["Mr. Lee", "How long will it take?", "Mất bao lâu?"],
      ["Linh", "Usually two or three days. I'll prepare the JD at the same time, so we can post the job right after approval.", "Thường 2–3 ngày. Tôi soạn JD song song để đăng tin ngay khi được duyệt."]
    ] },
    { boiCanh: "Bạn xác nhận yêu cầu tuyển dụng với quản lý bằng email.", loi: [
      ["Subject", "Confirmation: Hiring request – 3 Warehouse Staff", "Tiêu đề: Xác nhận yêu cầu tuyển 3 nhân viên kho"],
      ["Greeting", "Dear Mr. Lee,", "Kính gửi anh Lee,"],
      ["Purpose", "As discussed this morning, I'd like to confirm the details of your hiring request.", "Như đã trao đổi sáng nay, tôi xin xác nhận chi tiết yêu cầu tuyển dụng của anh."],
      ["Details", "Position: Warehouse Staff. Number: 3. Start date: before June 15. Salary: 7 to 8 million gross plus OT.", "Vị trí: nhân viên kho. Số lượng: 3. Bắt đầu: trước 15/6. Lương: 7–8 triệu gross cộng tăng ca."],
      ["Action", "Please check the attached JD and reply if any changes are needed.", "Anh xem JD đính kèm và trả lời nếu cần sửa."],
      ["Sign-off", "Best regards, Linh", "Trân trọng, Linh"]
    ] }
  ]
},
b08: {
  tu: [
    ["job board", "trang tuyển dụng", "We post jobs on three job boards."],
    ["database", "cơ sở dữ liệu", "I searched our candidate database."],
    ["walk-in candidate", "ứng viên đến trực tiếp", "We get many walk-in candidates at the gate."],
    ["mobile recruitment", "tuyển dụng lưu động", "Mobile recruitment works well in rural areas."],
    ["recruitment agency", "công ty cung ứng nhân lực", "We use an agency for senior positions."],
    ["referral bonus", "thưởng giới thiệu", "The referral bonus is 500,000 dong."],
    ["application", "hồ sơ ứng tuyển", "We received 150 applications."],
    ["qualified", "đủ điều kiện", "Only 20 candidates are qualified."],
    ["unqualified", "không đủ điều kiện", "Unqualified CVs are rejected."],
    ["pipeline", "nguồn ứng viên đang theo dõi", "We have 30 candidates in the pipeline."],
    ["response rate", "tỷ lệ phản hồi", "The response rate on Facebook is high."],
    ["show-up rate", "tỷ lệ đến phỏng vấn", "Our show-up rate is about 60 percent."],
    ["background check", "kiểm tra lý lịch", "We do a background check before the offer."]
  ],
  cau: [
    ["We [received] 150 applications in one week.", "Chúng tôi nhận 150 hồ sơ trong một tuần."],
    ["Only 20 candidates [meet] the requirements.", "Chỉ 20 ứng viên đáp ứng yêu cầu."],
    ["Our show-up [rate] is about 60 percent.", "Tỷ lệ ứng viên đến phỏng vấn khoảng 60%."],
    ["The referral [bonus] is paid after the new worker passes probation.", "Thưởng giới thiệu trả sau khi người mới qua thử việc."],
    ["For senior positions, we work with a recruitment [agency].", "Vị trí cấp cao thì chúng tôi làm với công ty cung ứng."],
    ["Could you send me your [updated] CV?", "Bạn gửi tôi CV mới nhất được không?"],
    ["I'll send you a [reminder] the day before the interview.", "Tôi sẽ nhắc bạn một ngày trước buổi phỏng vấn."]
  ],
  hoiThoai: [
    { boiCanh: "Sếp hỏi vì sao ứng viên không đến phỏng vấn nhiều.", loi: [
      ["Manager", "Why do so many candidates not show up for interviews?", "Sao nhiều ứng viên không đến phỏng vấn vậy?"],
      ["Linh", "Many workers apply to several companies at the same time. If another company calls first, they go there.", "Nhiều công nhân nộp nhiều công ty cùng lúc. Công ty nào gọi trước thì họ đi."],
      ["Manager", "What can we do?", "Mình làm gì được?"],
      ["Linh", "First, I call candidates within 24 hours. Second, I send a reminder the day before. Third, we can interview on the same day they apply.", "Một, gọi ứng viên trong 24 giờ. Hai, nhắc trước một ngày. Ba, phỏng vấn ngay trong ngày họ nộp."],
      ["Manager", "Good. What's our show-up rate now?", "Tốt. Tỷ lệ đến hiện nay bao nhiêu?"],
      ["Linh", "About 60 percent. My target is 75 percent next month.", "Khoảng 60%. Mục tiêu tháng sau của tôi là 75%."]
    ] },
    { boiCanh: "Bạn gọi cho trường nghề để hợp tác tuyển dụng.", loi: [
      ["Linh", "Hello, this is Linh from ABC Vietnam. I'd like to speak to the person in charge of student job placements.", "Xin chào, tôi là Linh ở ABC Việt Nam. Cho tôi gặp người phụ trách việc làm cho học sinh."],
      ["School", "Speaking. How can I help you?", "Tôi đây. Tôi giúp gì được?"],
      ["Linh", "We are looking for 20 maintenance technicians. Will you have any graduates this summer?", "Chúng tôi cần 20 kỹ thuật viên bảo trì. Hè này trường có học sinh tốt nghiệp không?"],
      ["School", "Yes, about 60 students in electrical maintenance.", "Có, khoảng 60 em ngành bảo trì điện."],
      ["Linh", "Great. Could we hold a recruitment talk at your school next week?", "Tuyệt. Tuần sau chúng tôi tổ chức buổi giới thiệu tuyển dụng tại trường được không?"],
      ["School", "Sure. How about Wednesday morning?", "Được. Sáng thứ Tư nhé?"],
      ["Linh", "Wednesday works. I'll send you the company profile and job details by email.", "Thứ Tư được ạ. Tôi sẽ gửi giới thiệu công ty và chi tiết công việc qua email."]
    ] }
  ]
},
b09: {
  tu: [
    ["icebreaker", "câu mở đầu cho thoải mái", "Start with a simple icebreaker."],
    ["follow-up question", "câu hỏi khai thác thêm", "Ask follow-up questions to get details."],
    ["open question", "câu hỏi mở", "Use open questions, not yes/no questions."],
    ["red flag", "dấu hiệu đáng lo", "Changing jobs every 3 months is a red flag."],
    ["panel interview", "phỏng vấn hội đồng", "The second round is a panel interview."],
    ["group interview", "phỏng vấn nhóm", "We use group interviews for workers."],
    ["skills test", "bài kiểm tra kỹ năng", "Candidates take a skills test first."],
    ["evaluation form", "phiếu đánh giá", "Please fill in the evaluation form after the interview."],
    ["score", "chấm điểm", "Score each candidate from 1 to 5."],
    ["shortlisted", "lọt vào danh sách", "Three candidates are shortlisted."],
    ["hiring manager", "quản lý tuyển dụng (người cần người)", "The hiring manager makes the final decision."],
    ["final round", "vòng cuối", "The final round is with the GD."],
    ["feedback", "phản hồi, nhận xét", "Please send me your feedback by tomorrow."]
  ],
  cau: [
    ["Could you give me an [example] of that?", "Bạn cho tôi một ví dụ được không?"],
    ["What [exactly] did you do in that situation?", "Cụ thể bạn đã làm gì trong tình huống đó?"],
    ["How did you [handle] it?", "Bạn đã xử lý thế nào?"],
    ["Please fill in the evaluation [form] after the interview.", "Vui lòng điền phiếu đánh giá sau phỏng vấn."],
    ["The hiring manager will make the final [decision].", "Quản lý tuyển dụng sẽ quyết định cuối cùng."],
    ["Do you have any [concerns] about the shift work?", "Bạn có băn khoăn gì về làm ca không?"],
    ["We'll [contact] you after we finish all interviews.", "Chúng tôi sẽ liên hệ sau khi phỏng vấn xong tất cả."]
  ],
  hoiThoai: [
    { boiCanh: "Phỏng vấn nhóm 5 công nhân, bạn mở đầu.", loi: [
      ["Linh", "Good morning, everyone. Thank you for coming. Today's interview takes about 30 minutes.", "Chào cả nhóm. Cảm ơn các bạn đã đến. Buổi phỏng vấn hôm nay khoảng 30 phút."],
      ["Linh", "First, I'll introduce the company and the job. Then each of you will introduce yourself. Finally, you'll take a short skills test.", "Đầu tiên tôi giới thiệu công ty và công việc. Sau đó từng bạn tự giới thiệu. Cuối cùng làm bài kiểm tra kỹ năng ngắn."],
      ["Candidate", "Is the job day shift or night shift?", "Công việc ca ngày hay ca đêm ạ?"],
      ["Linh", "Both. You rotate every week. Night shift gets an extra 30 percent.", "Cả hai. Đổi ca hằng tuần. Ca đêm được thêm 30%."],
      ["Candidate", "When will we know the result?", "Khi nào biết kết quả ạ?"],
      ["Linh", "Today. If you pass, you can do the health check tomorrow and start on Monday.", "Ngay hôm nay. Nếu đạt, mai khám sức khỏe và thứ Hai đi làm."]
    ] },
    { boiCanh: "Trao đổi với quản lý người Nhật sau buổi phỏng vấn.", loi: [
      ["Mr. Sato", "What do you think about the second candidate?", "Bạn nghĩ sao về ứng viên thứ hai?"],
      ["Linh", "She has good experience and her Japanese is fluent. But she changed jobs three times in two years.", "Cô ấy có kinh nghiệm tốt, tiếng Nhật lưu loát. Nhưng hai năm đổi việc ba lần."],
      ["Mr. Sato", "That's a red flag. Did you ask why?", "Đó là dấu hiệu đáng lo. Bạn có hỏi lý do không?"],
      ["Linh", "Yes. Two companies closed their projects in Vietnam. I think the reason is acceptable.", "Có. Hai công ty đóng dự án ở Việt Nam. Tôi nghĩ lý do chấp nhận được."],
      ["Mr. Sato", "OK. Let's invite her to the final round.", "Được. Mời cô ấy vào vòng cuối."],
      ["Linh", "Sure. I'll schedule it with the GD and send you the evaluation form.", "Vâng. Tôi sẽ xếp lịch với Tổng giám đốc và gửi anh phiếu đánh giá."]
    ] }
  ]
},
b10: {
  tu: [
    ["verbal offer", "mời nhận việc qua lời nói", "I made a verbal offer by phone."],
    ["written offer", "thư mời bằng văn bản", "The written offer follows by email."],
    ["start date", "ngày bắt đầu", "Can we move the start date to June 3?"],
    ["housing allowance", "phụ cấp nhà ở", "There is a housing allowance for workers from far away."],
    ["transportation allowance", "phụ cấp đi lại", "The transportation allowance is 300,000 dong."],
    ["attendance bonus", "thưởng chuyên cần", "Full attendance gets a 500,000 dong bonus."],
    ["review after probation", "xem xét sau thử việc", "Salary will be reviewed after probation."],
    ["withdraw", "rút lại", "The candidate withdrew from the process."],
    ["deadline to accept", "hạn trả lời", "The deadline to accept the offer is Friday."],
    ["on hold", "tạm dừng", "This position is on hold."],
    ["talent pool", "nguồn ứng viên dự trữ", "We'll add you to our talent pool."],
    ["regret", "tiếc (trang trọng)", "We regret to inform you that..."],
    ["candidate experience", "trải nghiệm của ứng viên", "Fast feedback improves candidate experience."]
  ],
  cau: [
    ["Please [reply] by Friday to confirm your acceptance.", "Vui lòng trả lời trước thứ Sáu để xác nhận đồng ý."],
    ["We [regret] to inform you that the position has been filled.", "Rất tiếc báo bạn rằng vị trí đã tuyển đủ."],
    ["Could we move the start [date] to Monday, June 3?", "Mình dời ngày bắt đầu sang thứ Hai 3/6 được không?"],
    ["Full attendance gets an attendance [bonus] of 500,000 dong.", "Đi làm đủ công được thưởng chuyên cần 500.000 đồng."],
    ["Unfortunately, this position is on [hold] for now.", "Rất tiếc, vị trí này tạm dừng tuyển."],
    ["We'd like to keep you in our talent [pool].", "Chúng tôi muốn giữ bạn trong nguồn ứng viên dự trữ."],
    ["Thank you for your [time] and interest in our company.", "Cảm ơn bạn đã dành thời gian và quan tâm đến công ty."]
  ],
  hoiThoai: [
    { boiCanh: "Ứng viên đã nhận lời rồi báo có công ty khác trả cao hơn.", loi: [
      ["Candidate", "Linh, I'm sorry, but another company offered me 2 million more.", "Chị Linh, xin lỗi, công ty khác trả em cao hơn 2 triệu."],
      ["Linh", "Thank you for telling me honestly. Is salary the only reason?", "Cảm ơn em đã nói thật. Lương có phải lý do duy nhất không?"],
      ["Candidate", "Mostly, yes. But I like your company's training program.", "Chủ yếu là vậy. Nhưng em thích chương trình đào tạo của công ty chị."],
      ["Linh", "Let me talk to the manager. I can't promise, but I'll try. Can you wait until tomorrow?", "Để chị nói với quản lý. Chị không hứa được nhưng sẽ cố. Em đợi đến mai được không?"],
      ["Candidate", "Yes, I can wait until tomorrow noon.", "Vâng, em đợi đến trưa mai."],
      ["Linh", "Thank you. I'll call you before 12.", "Cảm ơn em. Chị sẽ gọi trước 12 giờ."]
    ] },
    { boiCanh: "Báo kết quả không đạt qua điện thoại cho ứng viên vòng cuối.", loi: [
      ["Linh", "Hi Tuan, this is Linh from ABC. Thank you for attending the final interview.", "Chào Tuấn, Linh bên ABC đây. Cảm ơn bạn đã tham gia vòng cuối."],
      ["Tuan", "Thank you. Do you have the result?", "Cảm ơn chị. Có kết quả chưa ạ?"],
      ["Linh", "Yes. Unfortunately, we've decided to go with another candidate who has more SAP experience.", "Có rồi. Rất tiếc, công ty chọn ứng viên khác có nhiều kinh nghiệm SAP hơn."],
      ["Tuan", "Oh, I see. That's a pity.", "Ồ, em hiểu. Tiếc quá."],
      ["Linh", "The manager liked your attitude very much. With your permission, we'll keep your CV for future openings.", "Quản lý rất thích thái độ của bạn. Nếu bạn đồng ý, công ty giữ CV cho các vị trí sau."],
      ["Tuan", "Yes, please. Thank you for letting me know.", "Vâng ạ. Cảm ơn chị đã báo."]
    ] }
  ]
},
b11: {
  tu: [
    ["onboarding checklist", "danh sách việc tiếp nhận", "Please follow the onboarding checklist."],
    ["first-day schedule", "lịch ngày đầu", "Here is your first-day schedule."],
    ["company tour", "tham quan công ty", "We'll start with a company tour."],
    ["safety training", "đào tạo an toàn", "Safety training is required for everyone."],
    ["locker", "tủ đồ cá nhân", "You'll get a locker key today."],
    ["canteen", "nhà ăn", "Lunch is served in the canteen at 11:30."],
    ["bank account", "tài khoản ngân hàng", "Please open a bank account for your salary payments."],
    ["photo", "ảnh (thẻ)", "Bring two 3x4 photos."],
    ["copy / certified copy", "bản sao / bản sao công chứng", "Submit a certified copy of your degree."],
    ["probation review", "đánh giá cuối thử việc", "We'll do a probation review after 60 days."],
    ["check-in meeting", "buổi gặp hỏi thăm", "HR has a check-in meeting after the first week."],
    ["settle in", "làm quen, ổn định", "How are you settling in?"],
    ["introduce to", "giới thiệu với", "I'll introduce you to the team."]
  ],
  cau: [
    ["Here is your first-day [schedule].", "Đây là lịch ngày đầu của bạn."],
    ["Safety [training] is required before you enter the factory.", "Phải học an toàn trước khi vào xưởng."],
    ["Lunch is [served] in the canteen from 11:30.", "Bữa trưa phục vụ ở nhà ăn từ 11:30."],
    ["How are you [settling] in so far?", "Đến giờ bạn làm quen thế nào rồi?"],
    ["Please submit a certified [copy] of your degree.", "Vui lòng nộp bản sao công chứng bằng cấp."],
    ["We'll do your probation [review] at the end of next month.", "Cuối tháng sau sẽ đánh giá thử việc của bạn."],
    ["If you have any problems, my [door] is always open.", "Có vấn đề gì cứ đến gặp tôi."]
  ],
  hoiThoai: [
    { boiCanh: "Gặp hỏi thăm nhân viên mới sau tuần đầu.", loi: [
      ["Linh", "Hi Lan, you've been here one week. How are you settling in?", "Chào Lan, em vào được một tuần rồi. Em làm quen thế nào?"],
      ["Lan", "Quite well, thank you. Everyone is friendly.", "Khá tốt ạ. Mọi người đều thân thiện."],
      ["Linh", "Is there anything difficult so far?", "Có gì khó khăn không?"],
      ["Lan", "The ERP system is a bit confusing.", "Hệ thống ERP hơi rối ạ."],
      ["Linh", "I understand. I'll ask your buddy to give you a short training this week.", "Chị hiểu. Chị sẽ nhờ người kèm em hướng dẫn thêm trong tuần."],
      ["Lan", "That would be great.", "Vậy thì tốt quá ạ."],
      ["Linh", "Also, please submit your health certificate by Friday. We need it for your social insurance registration.", "Nhớ nộp giấy khám sức khỏe trước thứ Sáu nhé. Làm BHXH cần giấy đó."]
    ] },
    { boiCanh: "Đón chuyên gia người Hàn mới sang làm việc.", loi: [
      ["Linh", "Welcome to Vietnam, Mr. Park. I'm Linh from HR. How was your flight?", "Chào mừng anh Park đến Việt Nam. Tôi là Linh, phòng nhân sự. Chuyến bay thế nào ạ?"],
      ["Mr. Park", "It was fine, thank you.", "Ổn, cảm ơn bạn."],
      ["Linh", "Today, I'll show you your office and introduce you to the team. Your apartment is ready near the factory.", "Hôm nay tôi đưa anh xem văn phòng và giới thiệu với nhóm. Căn hộ của anh gần nhà máy đã sẵn sàng."],
      ["Mr. Park", "Thank you. What about my work permit?", "Cảm ơn. Còn giấy phép lao động của tôi?"],
      ["Linh", "We submitted the application last week. It usually takes about 10 working days. I'll need your passport for a few hours tomorrow.", "Tuần trước đã nộp hồ sơ. Thường mất khoảng 10 ngày làm việc. Mai tôi cần mượn hộ chiếu của anh vài tiếng."],
      ["Mr. Park", "No problem.", "Không vấn đề."]
    ] }
  ]
},
b12: {
  tu: [
    ["late arrival", "đi muộn", "Three late arrivals lead to a reminder."],
    ["early leave", "về sớm", "Early leave needs approval."],
    ["absent / absence", "vắng mặt", "He was absent without notice."],
    ["without notice", "không báo trước", "Absence without notice is a violation."],
    ["shift schedule", "lịch ca", "The shift schedule is posted every Friday."],
    ["rotating shifts", "ca xoay vòng", "Workers work rotating shifts."],
    ["compensatory leave", "nghỉ bù", "You can take compensatory leave next week."],
    ["paid leave", "nghỉ có lương", "Wedding leave is paid leave."],
    ["wedding leave", "nghỉ cưới", "Employees get three days of wedding leave."],
    ["bereavement leave", "nghỉ tang", "Bereavement leave is three days for parents."],
    ["carry over", "chuyển sang (năm sau)", "Unused leave cannot be carried over."],
    ["correction form", "phiếu điều chỉnh công", "Fill in the correction form if you forget to clock in."],
    ["fingerprint scanner", "máy chấm vân tay", "The fingerprint scanner is at the gate."]
  ],
  cau: [
    ["You have three days of wedding [leave] with full pay.", "Bạn được nghỉ cưới 3 ngày hưởng nguyên lương."],
    ["Absence without [notice] is a violation of company rules.", "Vắng mặt không báo là vi phạm nội quy."],
    ["Unused annual leave can be carried [over] to March.", "Phép năm chưa dùng được chuyển sang đến tháng 3."],
    ["The shift [schedule] is posted every Friday.", "Lịch ca được dán mỗi thứ Sáu."],
    ["You can take compensatory [leave] for the Sunday you worked.", "Bạn được nghỉ bù cho ngày Chủ nhật đã làm."],
    ["Please call your team leader before 7 a.m. if you are [sick].", "Nếu ốm, gọi trưởng nhóm trước 7 giờ sáng."],
    ["The fingerprint scanner didn't [record] your clock-in.", "Máy vân tay không ghi nhận giờ vào của bạn."]
  ],
  hoiThoai: [
    { boiCanh: "Công nhân hỏi các loại nghỉ có lương.", loi: [
      ["Worker", "Chi Linh, I'm getting married next month. How many days can I take off?", "Chị Linh, tháng sau em cưới. Em được nghỉ mấy ngày ạ?"],
      ["Linh", "Congratulations! You get three days of wedding leave with full pay.", "Chúc mừng em! Em được nghỉ cưới 3 ngày hưởng nguyên lương."],
      ["Worker", "Can I add annual leave too?", "Em ghép thêm phép năm được không?"],
      ["Linh", "Yes. You have six days left. Just ask your team leader to approve it in the system.", "Được. Em còn 6 ngày. Chỉ cần trưởng nhóm duyệt trên hệ thống."],
      ["Worker", "Do I need any documents?", "Em có cần giấy tờ gì không?"],
      ["Linh", "Please send me a copy of your marriage certificate after the wedding.", "Sau đám cưới gửi chị bản sao giấy đăng ký kết hôn."]
    ] },
    { boiCanh: "Giám đốc người Mỹ hỏi về chính sách phép năm.", loi: [
      ["Mr. Smith", "How many days of annual leave do employees get here?", "Nhân viên ở đây được bao nhiêu ngày phép năm?"],
      ["Linh", "By law, 12 days a year for normal work, plus one extra day for every five years of service.", "Theo luật, 12 ngày/năm với công việc bình thường, cứ 5 năm thâm niên thêm 1 ngày."],
      ["Mr. Smith", "Can they carry unused leave over to next year?", "Phép chưa dùng có chuyển sang năm sau được không?"],
      ["Linh", "Our policy allows carrying it over until the end of March. After that, it expires.", "Chính sách công ty cho chuyển đến hết tháng 3. Sau đó hết hạn."],
      ["Mr. Smith", "And if someone resigns with leave remaining?", "Nếu ai nghỉ việc còn phép thì sao?"],
      ["Linh", "The company must pay for the unused days in the final settlement.", "Công ty phải trả tiền những ngày chưa nghỉ khi thanh toán chế độ."]
    ] }
  ]
},
b13: {
  tu: [
    ["payroll run", "kỳ chạy lương", "The payroll run is on the 28th."],
    ["payroll register", "bảng tổng hợp lương", "Please approve the payroll register."],
    ["salary advance", "tạm ứng lương", "Workers can request a salary advance on the 20th."],
    ["back pay", "truy lĩnh, trả bù", "He will receive back pay for March."],
    ["overpayment", "trả thừa", "We'll deduct the overpayment next month."],
    ["underpayment", "trả thiếu", "Sorry, there was an underpayment."],
    ["pro-rated", "tính theo tỷ lệ ngày làm", "Her salary is pro-rated because she joined mid-month."],
    ["payroll software", "phần mềm tính lương", "We use payroll software, not Excel."],
    ["salary scale", "thang lương", "The salary scale has five levels."],
    ["salary increment", "bậc tăng lương", "The annual increment is 5 percent."],
    ["sign the payroll", "ký bảng lương", "The GD signs the payroll on the 5th."],
    ["confidential", "bảo mật", "Payslips are confidential."],
    ["gross up", "quy đổi net sang gross", "We gross up net salaries for expats."]
  ],
  cau: [
    ["Her salary is [pro-rated] because she joined on the 15th.", "Lương cô ấy tính theo ngày vì vào làm ngày 15."],
    ["You can request a salary [advance] on the 20th.", "Bạn có thể xin tạm ứng lương vào ngày 20."],
    ["We'll pay the [back] pay in the next payroll.", "Khoản truy lĩnh sẽ trả trong kỳ lương sau."],
    ["The payroll [register] is ready for your approval.", "Bảng tổng hợp lương đã sẵn sàng để anh duyệt."],
    ["Payslips are [confidential]. Please don't share them.", "Phiếu lương là bảo mật. Vui lòng không chia sẻ."],
    ["Total payroll [increased] by 4 percent because of overtime.", "Tổng lương tăng 4% do tăng ca."],
    ["I [double-checked] every formula before sending the payroll.", "Tôi kiểm tra lại mọi công thức trước khi gửi bảng lương."]
  ],
  hoiThoai: [
    { boiCanh: "Trình bảng lương cho Giám đốc tài chính người Hàn duyệt.", loi: [
      ["Linh", "Mr. Choi, the May payroll register is ready for your approval.", "Anh Choi, bảng lương tháng 5 đã sẵn sàng để anh duyệt."],
      ["Mr. Choi", "Total payroll is higher than in April. Why?", "Tổng lương cao hơn tháng 4. Sao vậy?"],
      ["Linh", "It increased by 4 percent, mainly because of overtime for the urgent order. Also, we had 12 new hires.", "Tăng 4%, chủ yếu do tăng ca cho đơn hàng gấp. Ngoài ra có 12 người mới."],
      ["Mr. Choi", "Did you check it with Accounting?", "Bạn đã đối chiếu với Kế toán chưa?"],
      ["Linh", "Yes. Accounting reconciled the numbers yesterday. There are no differences.", "Rồi ạ. Hôm qua Kế toán đã đối chiếu. Không có chênh lệch."],
      ["Mr. Choi", "OK. I'll sign it today.", "Được. Hôm nay tôi ký."]
    ] },
    { boiCanh: "Phát hiện trả thừa lương cho một công nhân.", loi: [
      ["Linh", "Hi Hung, I need to tell you something about your April salary.", "Chào Hùng, chị cần nói với em về lương tháng 4."],
      ["Hung", "Is there a problem?", "Có vấn đề gì ạ?"],
      ["Linh", "We paid you 600,000 dong too much by mistake. Your two days of unpaid leave were not deducted.", "Công ty trả thừa em 600.000 đồng do nhầm. Hai ngày nghỉ không lương chưa bị trừ."],
      ["Hung", "Oh. Do I need to pay it back now?", "Ồ. Em phải trả lại ngay ạ?"],
      ["Linh", "No. With your agreement, we'll deduct it from your May salary. I'm sorry for the mistake.", "Không. Nếu em đồng ý, công ty trừ vào lương tháng 5. Xin lỗi em vì nhầm lẫn."],
      ["Hung", "OK, that's fine.", "Vâng, được ạ."]
    ] }
  ]
},
b14: {
  tu: [
    ["increase / decrease report", "báo tăng / giảm lao động", "I submit the increase and decrease report every month."],
    ["health insurance card", "thẻ BHYT", "Your health insurance card will arrive next month."],
    ["registered hospital", "nơi đăng ký khám chữa bệnh ban đầu", "You can change your registered hospital in January."],
    ["occupational accident", "tai nạn lao động", "Report any occupational accident immediately."],
    ["occupational disease", "bệnh nghề nghiệp", "Workers get checked for occupational diseases."],
    ["unemployment benefit", "trợ cấp thất nghiệp", "You can apply for unemployment benefit within 3 months."],
    ["pension", "lương hưu", "You need 15 years of contributions for a pension."],
    ["retirement age", "tuổi nghỉ hưu", "The retirement age is increasing gradually."],
    ["contribution period", "thời gian đóng", "Your contribution period is 6 years."],
    ["close the SI book", "chốt sổ BHXH", "We close your SI book after you resign."],
    ["VssID app", "ứng dụng VssID", "You can check your SI history on the VssID app."],
    ["social insurance number", "mã số BHXH", "Please give me your social insurance number."],
    ["hospital discharge paper", "giấy ra viện", "Bring the hospital discharge paper to claim benefits."]
  ],
  cau: [
    ["You can check your contribution history on the [VssID] app.", "Bạn kiểm tra quá trình đóng trên ứng dụng VssID."],
    ["We will [close] your SI book within 14 working days after you leave.", "Công ty chốt sổ BHXH trong 14 ngày sau khi bạn nghỉ."],
    ["Please report any occupational [accident] to HR immediately.", "Báo ngay tai nạn lao động cho nhân sự."],
    ["You can apply for unemployment [benefit] within three months.", "Bạn có thể nộp hồ sơ trợ cấp thất nghiệp trong 3 tháng."],
    ["Please give me your social insurance [number].", "Cho tôi mã số BHXH của bạn."],
    ["Your health insurance card is [valid] for one year.", "Thẻ BHYT có giá trị một năm."],
    ["Sickness [benefit] is paid by the Social Insurance Agency.", "Tiền ốm đau do cơ quan BHXH chi trả."]
  ],
  hoiThoai: [
    { boiCanh: "Nhân viên nghỉ việc hỏi về sổ BHXH và trợ cấp thất nghiệp.", loi: [
      ["Employee", "After I leave, what happens to my social insurance?", "Sau khi em nghỉ, BHXH của em thế nào ạ?"],
      ["Linh", "We'll close your SI book and return it to you within 14 working days.", "Công ty chốt sổ và trả em trong 14 ngày làm việc."],
      ["Employee", "Can I get unemployment benefit?", "Em có được trợ cấp thất nghiệp không?"],
      ["Linh", "Yes, if you contributed for at least 12 months. You must apply at the Employment Service Center within three months.", "Có, nếu em đã đóng ít nhất 12 tháng. Em phải nộp ở Trung tâm Dịch vụ việc làm trong vòng 3 tháng."],
      ["Employee", "What documents do I need?", "Em cần giấy tờ gì?"],
      ["Linh", "Your SI book, your termination decision and your citizen ID. I'll give you the decision on your last day.", "Sổ BHXH, quyết định nghỉ việc và CCCD. Chị đưa em quyết định vào ngày cuối."]
    ] },
    { boiCanh: "Báo cáo tai nạn lao động cho Giám đốc nhà máy người Nhật.", loi: [
      ["Linh", "Mr. Ito, I need to report an occupational accident on Line 2 this morning.", "Anh Ito, tôi cần báo cáo một tai nạn lao động ở Line 2 sáng nay."],
      ["Mr. Ito", "Is the worker OK?", "Công nhân có sao không?"],
      ["Linh", "He cut his hand on a machine. He's at the hospital now, and it's not serious.", "Anh ấy bị cắt tay vào máy. Đang ở bệnh viện, không nghiêm trọng."],
      ["Mr. Ito", "What do we need to do?", "Mình cần làm gì?"],
      ["Linh", "We must investigate, make an accident report, and pay his medical costs and salary while he's off. I'll also inform the Social Insurance Agency.", "Phải điều tra, lập biên bản tai nạn, trả chi phí y tế và lương trong thời gian nghỉ. Tôi cũng sẽ báo cơ quan BHXH."],
      ["Mr. Ito", "Thank you. Please send me the report today.", "Cảm ơn. Gửi tôi biên bản trong hôm nay nhé."]
    ] }
  ]
},
b15: {
  tu: [
    ["tax return", "tờ khai thuế", "We submit the tax return every quarter."],
    ["tax period", "kỳ tính thuế", "The tax period is one year."],
    ["tax-exempt", "miễn thuế", "Lunch allowance up to a limit is tax-exempt."],
    ["tax bracket", "bậc thuế", "His income is in a higher tax bracket."],
    ["10 percent withholding", "khấu trừ 10%", "Short-term contracts have 10 percent withholding."],
    ["commitment form", "bản cam kết (mẫu 08)", "Students can sign a commitment form to avoid withholding."],
    ["tax residence", "cư trú thuế", "Expats staying over 183 days are tax residents."],
    ["expat", "người nước ngoài làm việc", "Expats also pay PIT in Vietnam."],
    ["eTax", "thuế điện tử", "I file the declaration on eTax."],
    ["proof of dependents", "giấy tờ chứng minh người phụ thuộc", "Submit proof of dependents within the year."],
    ["income certificate", "chứng từ khấu trừ thuế", "We issue income certificates in January."],
    ["overpaid tax", "thuế nộp thừa", "Overpaid tax can be refunded."],
    ["tax code verification", "xác thực mã số thuế", "Your tax code is verified on the system."]
  ],
  cau: [
    ["Expats staying more than 183 days are tax [residents].", "Người nước ngoài ở trên 183 ngày là đối tượng cư trú thuế."],
    ["We [issue] income certificates in January.", "Tháng 1 công ty cấp chứng từ khấu trừ thuế."],
    ["Short-term contracts have 10 percent [withholding].", "Hợp đồng ngắn hạn bị khấu trừ 10%."],
    ["Part of the lunch allowance is tax-[exempt].", "Một phần phụ cấp ăn trưa được miễn thuế."],
    ["Please submit proof of [dependents] before the end of the year.", "Vui lòng nộp giấy tờ chứng minh người phụ thuộc trước cuối năm."],
    ["I [file] the quarterly declaration on eTax.", "Tôi nộp tờ khai quý trên thuế điện tử."],
    ["Overpaid tax will be [refunded] after finalization.", "Thuế nộp thừa sẽ được hoàn sau quyết toán."]
  ],
  hoiThoai: [
    { boiCanh: "Chuyên gia người Hàn hỏi về thuế thu nhập ở Việt Nam.", loi: [
      ["Mr. Kang", "Do I have to pay income tax in Vietnam?", "Tôi có phải nộp thuế thu nhập ở Việt Nam không?"],
      ["Linh", "Yes. If you stay in Vietnam more than 183 days a year, you are a tax resident.", "Có. Nếu anh ở Việt Nam trên 183 ngày/năm, anh là đối tượng cư trú thuế."],
      ["Mr. Kang", "What does that mean?", "Nghĩa là sao?"],
      ["Linh", "You pay tax on your total income at progressive rates, like Vietnamese employees. The company withholds it every month.", "Anh nộp thuế trên tổng thu nhập theo biểu lũy tiến như nhân viên Việt Nam. Công ty khấu trừ hằng tháng."],
      ["Mr. Kang", "Does the company pay it for me?", "Công ty có nộp thay tôi không?"],
      ["Linh", "Your contract says your salary is net, so yes, the company pays the tax. We gross up your salary for the declaration.", "Hợp đồng ghi lương net, nên công ty nộp thuế. Chúng tôi quy đổi lương sang gross để khai."]
    ] },
    { boiCanh: "Nhắc nhân viên ủy quyền quyết toán thuế.", loi: [
      ["Linh", "Hi everyone, it's time for PIT finalization for last year.", "Chào mọi người, đến kỳ quyết toán thuế TNCN năm ngoái."],
      ["Employee", "What do I need to do?", "Em cần làm gì ạ?"],
      ["Linh", "If you only had income from our company, you can authorize us to do it. Please sign the authorization form by March 10.", "Nếu chỉ có thu nhập từ công ty, em ủy quyền cho công ty làm. Ký giấy ủy quyền trước 10/3."],
      ["Employee", "I also worked part-time for another company.", "Em có làm thêm cho công ty khác."],
      ["Linh", "Then you need to do the finalization yourself. I'll give you your income certificate, and I can show you how to do it on eTax.", "Vậy em phải tự quyết toán. Chị đưa em chứng từ khấu trừ thuế và hướng dẫn em làm trên thuế điện tử."]
    ] }
  ]
},
b16: {
  tu: [
    ["clause", "điều khoản", "Please read clause 5 about working hours."],
    ["article", "điều (luật)", "Article 35 covers resignation."],
    ["party", "bên (trong hợp đồng)", "Both parties sign the contract."],
    ["employer / employee", "người sử dụng lao động / người lao động", "The employer must pay insurance."],
    ["effective date", "ngày hiệu lực", "The effective date is June 1."],
    ["amend / amendment", "sửa đổi", "We amended the contract with an annex."],
    ["internal labor regulations", "nội quy lao động", "The internal labor regulations are registered with DOLISA."],
    ["collective labor agreement", "thỏa ước lao động tập thể", "The collective labor agreement gives extra benefits."],
    ["non-compete", "không cạnh tranh", "Non-compete clauses are hard to enforce in Vietnam."],
    ["confidentiality agreement", "thỏa thuận bảo mật", "Engineers sign a confidentiality agreement."],
    ["work permit", "giấy phép lao động", "Expats need a work permit."],
    ["DOLISA", "Sở Lao động – TB&XH (nay Sở Nội vụ)", "We submit reports to the local labor department."],
    ["in writing", "bằng văn bản", "All changes must be in writing."]
  ],
  cau: [
    ["Both [parties] must sign the contract annex.", "Cả hai bên phải ký phụ lục hợp đồng."],
    ["All changes must be made in [writing].", "Mọi thay đổi phải bằng văn bản."],
    ["The salary increase takes [effect] from July 1.", "Tăng lương có hiệu lực từ 1/7."],
    ["Expats need a work [permit] before they start working.", "Người nước ngoài cần giấy phép lao động trước khi làm việc."],
    ["Please read [clause] 7 about overtime.", "Vui lòng đọc điều khoản 7 về tăng ca."],
    ["Our internal labor [regulations] are registered with the labor authority.", "Nội quy lao động của công ty đã đăng ký với cơ quan lao động."],
    ["The contract will [expire] next month. Do you want to renew it?", "Hợp đồng hết hạn tháng sau. Anh có muốn ký tiếp không?"]
  ],
  hoiThoai: [
    { boiCanh: "Nhân viên hỏi về phụ lục tăng lương.", loi: [
      ["Employee", "I got a salary increase. Do I need a new contract?", "Em được tăng lương. Em có cần ký hợp đồng mới không ạ?"],
      ["Linh", "No, we'll sign a contract annex. It changes only the salary clause.", "Không, mình ký phụ lục hợp đồng. Phụ lục chỉ sửa điều khoản lương."],
      ["Employee", "When does it take effect?", "Khi nào có hiệu lực ạ?"],
      ["Linh", "From July 1. Your insurance contribution salary will also be updated from that month.", "Từ 1/7. Lương đóng bảo hiểm cũng được cập nhật từ tháng đó."],
      ["Employee", "Where do I sign?", "Em ký ở đâu ạ?"],
      ["Linh", "Here and here. Both parties keep one original copy.", "Ở đây và đây. Mỗi bên giữ một bản gốc."]
    ] },
    { boiCanh: "Sếp người Mỹ muốn thêm điều khoản không cạnh tranh.", loi: [
      ["Mr. Brown", "I want all engineers to sign a non-compete clause for two years.", "Tôi muốn mọi kỹ sư ký điều khoản không cạnh tranh 2 năm."],
      ["Linh", "I understand the concern. But in Vietnam, non-compete clauses are very hard to enforce.", "Tôi hiểu lo ngại. Nhưng ở Việt Nam, điều khoản không cạnh tranh rất khó thực thi."],
      ["Mr. Brown", "So what can we do to protect our technology?", "Vậy làm gì để bảo vệ công nghệ của mình?"],
      ["Linh", "I suggest a confidentiality agreement. If an employee leaks business secrets, the company can ask for compensation.", "Tôi đề xuất thỏa thuận bảo mật. Nếu nhân viên làm lộ bí mật kinh doanh, công ty có thể yêu cầu bồi thường."],
      ["Mr. Brown", "Good. Can you draft it?", "Tốt. Bạn soạn được không?"],
      ["Linh", "Yes. I'll draft it and ask our lawyer to review it before we use it.", "Được ạ. Tôi sẽ soạn và nhờ luật sư xem lại trước khi dùng."]
    ] }
  ]
},
b17: {
  tu: [
    ["resignation letter", "đơn xin nghỉ việc", "Please submit a resignation letter."],
    ["termination decision", "quyết định thôi việc", "You'll receive the termination decision on your last day."],
    ["leaver", "người nghỉ việc", "We had 12 leavers this month."],
    ["voluntary / involuntary", "tự nguyện / không tự nguyện", "Most turnover is voluntary."],
    ["reprimand", "khiển trách", "The first level of discipline is a reprimand."],
    ["extend the pay raise period", "kéo dài thời hạn nâng lương", "Another form of discipline is extending the pay raise period."],
    ["demotion", "cách chức", "Demotion applies only to managers."],
    ["dismissal", "sa thải", "Dismissal is the most serious form of discipline."],
    ["evidence", "bằng chứng", "We need evidence before any discipline."],
    ["statute of limitations", "thời hiệu xử lý", "The time limit for discipline is usually 6 months."],
    ["clearance form", "phiếu bàn giao, thanh lý", "Please get all signatures on the clearance form."],
    ["return company property", "trả tài sản công ty", "Please return company property before you leave."],
    ["reference letter", "thư giới thiệu", "Can you write me a reference letter?"]
  ],
  cau: [
    ["Please get all signatures on the clearance [form].", "Vui lòng lấy đủ chữ ký trên phiếu bàn giao."],
    ["Please return all company [property] before your last day.", "Vui lòng trả toàn bộ tài sản công ty trước ngày cuối."],
    ["We need clear [evidence] before any disciplinary action.", "Cần bằng chứng rõ ràng trước khi kỷ luật."],
    ["Dismissal is the most serious form of [discipline].", "Sa thải là hình thức kỷ luật nặng nhất."],
    ["The trade union [representative] must attend the meeting.", "Đại diện công đoàn phải dự cuộc họp."],
    ["Most of our turnover is [voluntary].", "Phần lớn nghỉ việc là tự nguyện."],
    ["I'm happy to write you a reference [letter].", "Tôi sẵn lòng viết thư giới thiệu cho bạn."]
  ],
  hoiThoai: [
    { boiCanh: "Giải thích các hình thức kỷ luật cho quản lý người Hàn.", loi: [
      ["Mr. Han", "A worker stole materials. Can we fire him today?", "Một công nhân trộm vật tư. Hôm nay đuổi việc được không?"],
      ["Linh", "Theft can lead to dismissal, but we must follow the legal process first.", "Trộm cắp có thể bị sa thải, nhưng phải làm đúng quy trình luật trước."],
      ["Mr. Han", "What is the process?", "Quy trình thế nào?"],
      ["Linh", "We collect evidence, like the camera video. Then we hold a disciplinary meeting with the worker and the trade union, and take minutes.", "Thu thập bằng chứng như video camera. Sau đó họp xử lý kỷ luật có người lao động và công đoàn, lập biên bản."],
      ["Mr. Han", "How long does it take?", "Mất bao lâu?"],
      ["Linh", "About one or two weeks. If we skip steps, the worker can sue us and win.", "Khoảng 1–2 tuần. Nếu bỏ bước, người lao động có thể kiện và thắng."]
    ] },
    { boiCanh: "Ngày làm việc cuối của một nhân viên.", loi: [
      ["Linh", "Hi Nga, today is your last day. Have you finished the clearance form?", "Chào Nga, hôm nay là ngày cuối. Em làm xong phiếu bàn giao chưa?"],
      ["Nga", "Almost. I still need the IT signature.", "Gần xong ạ. Em còn thiếu chữ ký IT."],
      ["Linh", "OK. Please return your laptop and badge to IT, then they'll sign.", "Được. Em trả laptop và thẻ cho IT rồi họ ký."],
      ["Nga", "When will I get my final salary?", "Khi nào em nhận lương cuối ạ?"],
      ["Linh", "Within 14 working days, by bank transfer. It includes your unused leave.", "Trong 14 ngày làm việc, chuyển khoản. Có cả tiền phép chưa nghỉ."],
      ["Nga", "Thank you for everything, Chi Linh.", "Em cảm ơn chị Linh về mọi thứ."],
      ["Linh", "Thank you for your hard work. Good luck in your new job!", "Cảm ơn em đã làm việc chăm chỉ. Chúc em may mắn ở công việc mới!"]
    ] }
  ]
},
b18: {
  tu: [
    ["training provider", "đơn vị đào tạo", "We compare three training providers."],
    ["course outline", "đề cương khóa học", "Please send me the course outline."],
    ["on-the-job training (OJT)", "đào tạo tại chỗ", "New workers have two weeks of OJT."],
    ["skill matrix", "ma trận kỹ năng", "The skill matrix shows who can run each machine."],
    ["certificate", "chứng chỉ", "Trainees receive a certificate."],
    ["training cost", "chi phí đào tạo", "The training cost is 15 million."],
    ["training commitment", "cam kết đào tạo", "Expensive courses require a training commitment."],
    ["goal setting", "đặt mục tiêu", "Goal setting is done in January."],
    ["meets expectations", "đạt yêu cầu", "Most employees meet expectations."],
    ["exceeds expectations", "vượt yêu cầu", "She exceeds expectations."],
    ["needs improvement", "cần cải thiện", "His rating is 'needs improvement'."],
    ["performance improvement plan (PIP)", "kế hoạch cải thiện hiệu suất", "He is on a 2-month PIP."],
    ["one-on-one", "gặp riêng 1–1", "Managers have monthly one-on-ones."]
  ],
  cau: [
    ["New workers have two weeks of on-the-job [training].", "Công nhân mới có 2 tuần đào tạo tại chỗ."],
    ["Could you send me the course [outline] and the price?", "Gửi tôi đề cương khóa học và giá được không?"],
    ["Courses over 10 million require a training [commitment].", "Khóa trên 10 triệu cần ký cam kết đào tạo."],
    ["The skill [matrix] shows who can operate each machine.", "Ma trận kỹ năng cho thấy ai vận hành được máy nào."],
    ["Her rating this year is 'exceeds [expectations]'.", "Năm nay cô ấy xếp loại vượt yêu cầu."],
    ["He is on a two-month performance improvement [plan].", "Anh ấy đang trong kế hoạch cải thiện 2 tháng."],
    ["Please complete your [self-assessment] by December 10.", "Vui lòng hoàn thành tự đánh giá trước 10/12."]
  ],
  hoiThoai: [
    { boiCanh: "Hướng dẫn quản lý quy trình đánh giá cuối năm.", loi: [
      ["Manager", "Linh, how does the year-end review work?", "Linh, đánh giá cuối năm làm thế nào?"],
      ["Linh", "First, employees complete a self-assessment by December 10.", "Đầu tiên, nhân viên tự đánh giá trước 10/12."],
      ["Linh", "Then you have a one-on-one with each person and give a rating: exceeds, meets, or needs improvement.", "Sau đó anh gặp riêng từng người và xếp loại: vượt, đạt, hoặc cần cải thiện."],
      ["Manager", "Is there a limit on 'exceeds'?", "Có giới hạn số người xếp loại vượt không?"],
      ["Linh", "Yes, no more than 20 percent of your team. HR will calibrate the results across departments.", "Có, không quá 20% nhóm. Nhân sự sẽ cân chỉnh kết quả giữa các phòng."],
      ["Manager", "And salary increases?", "Còn tăng lương?"],
      ["Linh", "They're based on the rating. The budget is 6 percent on average.", "Dựa trên xếp loại. Ngân sách trung bình 6%."]
    ] },
    { boiCanh: "Gọi điện hỏi đơn vị đào tạo về khóa kỹ năng.", loi: [
      ["Linh", "Hello, I'm Linh from ABC Vietnam. We're interested in your supervisor skills course.", "Xin chào, tôi là Linh ở ABC Việt Nam. Chúng tôi quan tâm khóa kỹ năng giám sát của bên anh."],
      ["Provider", "Great. How many trainees?", "Tốt quá. Bao nhiêu học viên ạ?"],
      ["Linh", "About 25 supervisors. Can you run it in-house at our factory?", "Khoảng 25 giám sát. Bên anh dạy tại nhà máy được không?"],
      ["Provider", "Yes. It's two days, with role-plays and a final test.", "Được. Hai ngày, có đóng vai và bài kiểm tra cuối."],
      ["Linh", "Could you send me the course outline and a quotation by Friday?", "Anh gửi đề cương và báo giá trước thứ Sáu được không?"],
      ["Provider", "Sure. Do you need it in English or Vietnamese?", "Được. Chị cần tiếng Anh hay tiếng Việt?"],
      ["Linh", "Both, please. Our GD will review the English version.", "Cả hai ạ. Tổng giám đốc sẽ xem bản tiếng Anh."]
    ] }
  ]
},
b19: {
  tu: [
    ["concern", "băn khoăn, mối lo", "Thank you for sharing your concern."],
    ["anonymous", "ẩn danh", "You can send an anonymous complaint."],
    ["suggestion box", "hộp thư góp ý", "We open the suggestion box every week."],
    ["harassment", "quấy rối", "Harassment is not tolerated."],
    ["discrimination", "phân biệt đối xử", "We do not tolerate discrimination of any kind."],
    ["fair / unfair", "công bằng / không công bằng", "Workers feel the bonus is unfair."],
    ["strike", "đình công", "A strike can stop production."],
    ["collective dialogue", "đối thoại tập thể", "We hold collective dialogue every quarter."],
    ["year-end party", "tiệc tất niên", "The year-end party is on January 20."],
    ["Tet gift", "quà Tết", "Every employee gets a Tet gift."],
    ["company trip", "du lịch công ty", "The company trip is in June."],
    ["recognition", "ghi nhận, khen thưởng", "Recognition improves engagement."],
    ["employee of the month", "nhân viên xuất sắc tháng", "Hoa is our employee of the month."]
  ],
  cau: [
    ["Thank you for sharing your [concern] with me.", "Cảm ơn bạn đã chia sẻ băn khoăn với tôi."],
    ["You can send an [anonymous] complaint through the hotline.", "Bạn có thể gửi khiếu nại ẩn danh qua đường dây nóng."],
    ["The company does not [tolerate] harassment of any kind.", "Công ty không chấp nhận bất kỳ hình thức quấy rối nào."],
    ["Workers feel the new bonus policy is [unfair].", "Công nhân thấy chính sách thưởng mới không công bằng."],
    ["We hold a dialogue with the trade [union] every quarter.", "Mỗi quý chúng tôi đối thoại với công đoàn."],
    ["Every employee will receive a Tet [gift] on January 25.", "Mọi nhân viên nhận quà Tết ngày 25/1."],
    ["I'll [investigate] and give you an answer by Friday.", "Tôi sẽ xác minh và trả lời bạn trước thứ Sáu."]
  ],
  hoiThoai: [
    { boiCanh: "Có tin đồn công nhân sắp ngừng việc vì thưởng Tết. Báo cáo sếp.", loi: [
      ["Linh", "Mr. Kim, I need to inform you about a risk. Some workers are unhappy about the Tet bonus.", "Anh Kim, tôi cần báo một rủi ro. Một số công nhân không hài lòng về thưởng Tết."],
      ["Mr. Kim", "What's the problem?", "Vấn đề là gì?"],
      ["Linh", "This year the bonus is lower than last year, and nobody explained why. Some workers are talking about a work stoppage.", "Năm nay thưởng thấp hơn năm ngoái mà không ai giải thích. Vài người bàn chuyện ngừng việc."],
      ["Mr. Kim", "That's serious. What do you suggest?", "Nghiêm trọng đấy. Bạn đề xuất gì?"],
      ["Linh", "I suggest a meeting with the trade union this week. We can explain the business results honestly and listen to their ideas.", "Tôi đề xuất họp với công đoàn trong tuần này. Giải thích thật kết quả kinh doanh và lắng nghe ý kiến."],
      ["Mr. Kim", "OK. Please arrange it for Thursday.", "Được. Sắp xếp vào thứ Năm."]
    ] },
    { boiCanh: "Lên kế hoạch tiệc tất niên với quản lý người Nhật.", loi: [
      ["Ms. Kato", "Linh, what's the plan for the year-end party?", "Linh, kế hoạch tiệc tất niên thế nào?"],
      ["Linh", "It's on January 20 at the Bac Ninh convention center, for about 400 people.", "Ngày 20/1 ở trung tâm hội nghị Bắc Ninh, khoảng 400 người."],
      ["Ms. Kato", "What's the budget?", "Ngân sách bao nhiêu?"],
      ["Linh", "About 300,000 dong per person, including food, music and lucky draw prizes.", "Khoảng 300.000 đồng/người, gồm đồ ăn, âm nhạc và quà bốc thăm."],
      ["Ms. Kato", "Can we also give awards to the best workers?", "Có thể trao giải cho công nhân xuất sắc không?"],
      ["Linh", "Good idea. I'll ask each department to nominate one person by January 5.", "Ý hay. Tôi sẽ nhờ mỗi phòng đề cử một người trước 5/1."]
    ] }
  ]
},
b20: {
  tu: [
    ["maintenance request", "yêu cầu sửa chữa", "Please submit a maintenance request for the air conditioner."],
    ["contract with a vendor", "hợp đồng với nhà cung cấp", "The canteen contract ends in June."],
    ["compare quotations", "so sánh báo giá", "I compared three quotations."],
    ["delivery", "giao hàng", "Delivery takes three days."],
    ["inventory", "tồn kho, kiểm kê", "We check the stationery inventory every month."],
    ["asset tag", "tem tài sản", "Every laptop has an asset tag."],
    ["fire drill", "diễn tập phòng cháy", "We have a fire drill twice a year."],
    ["security guard", "bảo vệ", "The security guard checks visitors."],
    ["visitor badge", "thẻ khách", "Please give the visitor a badge."],
    ["business trip", "công tác", "He is on a business trip to Korea."],
    ["visa", "thị thực", "I'll apply for his visa."],
    ["company car", "xe công ty", "The company car is booked for Tuesday."],
    ["seal / company stamp", "con dấu công ty", "The document needs the company stamp."]
  ],
  cau: [
    ["I [compared] three quotations, and Supplier B is the cheapest.", "Tôi so sánh 3 báo giá, nhà cung cấp B rẻ nhất."],
    ["Please submit a maintenance [request] for the broken air conditioner.", "Vui lòng gửi yêu cầu sửa điều hòa hỏng."],
    ["We have a fire [drill] next Wednesday at 3 p.m.", "Thứ Tư tới diễn tập phòng cháy lúc 3 giờ chiều."],
    ["Every laptop must have an asset [tag].", "Mọi laptop phải có tem tài sản."],
    ["The contract needs the GD's signature and the company [stamp].", "Hợp đồng cần chữ ký Tổng giám đốc và con dấu công ty."],
    ["I've booked the company [car] for your trip to Hai Phong.", "Tôi đã đặt xe công ty cho chuyến đi Hải Phòng của anh."],
    ["I'll [apply] for your business visa this week.", "Tuần này tôi làm visa công tác cho anh."]
  ],
  hoiThoai: [
    { boiCanh: "Đề xuất đổi nhà cung cấp suất ăn công nghiệp.", loi: [
      ["Linh", "Mr. Lee, many workers complain about the canteen food. The contract ends in June.", "Anh Lee, nhiều công nhân phàn nàn về đồ ăn. Hợp đồng nhà ăn hết hạn tháng 6."],
      ["Mr. Lee", "Should we change the supplier?", "Mình có nên đổi nhà cung cấp không?"],
      ["Linh", "I think so. I've compared three suppliers. Supplier B costs 2,000 dong more per meal, but the quality is much better.", "Tôi nghĩ nên. Tôi đã so 3 nhà cung cấp. B đắt hơn 2.000 đồng/suất nhưng chất lượng tốt hơn nhiều."],
      ["Mr. Lee", "How much more per month?", "Mỗi tháng thêm bao nhiêu?"],
      ["Linh", "About 20 million dong for 400 workers. I think it's worth it because food affects morale and turnover.", "Khoảng 20 triệu cho 400 công nhân. Tôi nghĩ đáng vì bữa ăn ảnh hưởng tinh thần và tỷ lệ nghỉ việc."],
      ["Mr. Lee", "OK. Arrange a tasting with Supplier B next week.", "Được. Tuần sau sắp xếp ăn thử với nhà cung cấp B."]
    ] },
    { boiCanh: "Đặt lịch công tác Hàn Quốc cho trưởng phòng.", loi: [
      ["Manager", "Linh, I need to go to Seoul for a meeting from July 8 to 12.", "Linh, tôi cần đi Seoul họp từ 8 đến 12/7."],
      ["Linh", "Sure. Do you have a valid passport and visa?", "Vâng. Anh có hộ chiếu và visa còn hạn không?"],
      ["Manager", "My passport is fine, but I need a visa.", "Hộ chiếu ổn, nhưng tôi cần visa."],
      ["Linh", "I'll prepare the invitation letter from HQ and apply this week. It takes about 10 working days.", "Tôi sẽ chuẩn bị thư mời của trụ sở chính và nộp trong tuần. Mất khoảng 10 ngày làm việc."],
      ["Manager", "And the flight and hotel?", "Còn vé máy bay và khách sạn?"],
      ["Linh", "I'll book them after the visa is approved and send you the full itinerary.", "Có visa tôi đặt ngay và gửi anh lịch trình đầy đủ."]
    ] }
  ]
},
b21: {
  tu: [
    ["absenteeism rate", "tỷ lệ vắng mặt", "The absenteeism rate is 2.5 percent."],
    ["retention rate", "tỷ lệ giữ chân", "Our retention rate after probation is 85 percent."],
    ["labor cost", "chi phí nhân công", "Labor cost is 18 percent of revenue."],
    ["overtime ratio", "tỷ lệ tăng ca", "The overtime ratio is too high on Line 3."],
    ["year-to-date (YTD)", "lũy kế từ đầu năm", "YTD turnover is 22 percent."],
    ["month-on-month", "so với tháng trước", "Headcount grew 3 percent month-on-month."],
    ["target", "chỉ tiêu", "We reached 95 percent of the hiring target."],
    ["actual", "thực tế", "Actual headcount is 352 versus a plan of 360."],
    ["gap", "khoảng chênh lệch", "The gap is 8 people."],
    ["root cause", "nguyên nhân gốc", "We need to find the root cause of turnover."],
    ["action plan", "kế hoạch hành động", "Here is the action plan for next month."],
    ["chart / graph", "biểu đồ", "This chart shows monthly turnover."],
    ["SUMIFS / COUNTIFS", "hàm tổng / đếm có điều kiện", "I use COUNTIFS to count leavers by department."]
  ],
  cau: [
    ["Actual headcount is 352 versus a [plan] of 360.", "Thực tế 352 người so với kế hoạch 360."],
    ["We reached 95 percent of the hiring [target].", "Chúng tôi đạt 95% chỉ tiêu tuyển dụng."],
    ["Year-to-date [turnover] is 22 percent.", "Tỷ lệ nghỉ việc lũy kế từ đầu năm là 22%."],
    ["The main root [cause] is long overtime hours.", "Nguyên nhân gốc chính là tăng ca dài."],
    ["Here is our action [plan] for next month.", "Đây là kế hoạch hành động tháng tới."],
    ["Headcount grew three percent [month-on-month].", "Số nhân sự tăng 3% so với tháng trước."],
    ["I use [COUNTIFS] to count leavers by department.", "Tôi dùng COUNTIFS để đếm người nghỉ theo phòng ban."]
  ],
  hoiThoai: [
    { boiCanh: "Giám đốc hỏi vì sao Line 3 nghỉ việc nhiều.", loi: [
      ["GD", "Why is turnover on Line 3 so high?", "Sao tỷ lệ nghỉ việc ở Line 3 cao vậy?"],
      ["Linh", "Line 3 has 9 percent turnover, compared with 3 percent for the factory average.", "Line 3 nghỉ 9%, so với trung bình nhà máy 3%."],
      ["Linh", "According to exit interviews, the root cause is too much overtime. Line 3 averaged 55 hours of OT last month.", "Theo phỏng vấn nghỉ việc, nguyên nhân gốc là tăng ca quá nhiều. Tháng trước Line 3 trung bình 55 giờ."],
      ["GD", "That's over the legal limit!", "Vượt giới hạn luật rồi!"],
      ["Linh", "Yes. My action plan is to hire 10 more workers and reduce OT to under 40 hours by next month.", "Vâng. Kế hoạch của tôi là tuyển thêm 10 người và giảm tăng ca xuống dưới 40 giờ trong tháng tới."],
      ["GD", "Good. Report the progress every week.", "Tốt. Báo cáo tiến độ hằng tuần."]
    ] },
    { boiCanh: "Trưởng phòng hỏi cách bạn làm báo cáo trên Excel.", loi: [
      ["Manager", "How do you make the monthly HR report so quickly?", "Sao bạn làm báo cáo nhân sự tháng nhanh vậy?"],
      ["Linh", "I built an Excel template. I export data from the HR system and paste it into one sheet.", "Tôi làm sẵn mẫu Excel. Xuất dữ liệu từ hệ thống nhân sự rồi dán vào một sheet."],
      ["Linh", "Then COUNTIFS and SUMIFS calculate headcount, new hires and leavers by department automatically.", "Sau đó COUNTIFS, SUMIFS tự tính số người, người mới, người nghỉ theo phòng ban."],
      ["Manager", "And the charts?", "Còn biểu đồ?"],
      ["Linh", "A pivot table feeds the charts, so they update when I refresh the data.", "Pivot table cấp dữ liệu cho biểu đồ, nên bấm làm mới là biểu đồ tự cập nhật."],
      ["Manager", "Great. Can you teach the other HR staff?", "Hay quá. Bạn dạy các bạn nhân sự khác được không?"],
      ["Linh", "Of course. I can do a one-hour session next week.", "Được ạ. Tuần sau tôi làm một buổi 1 tiếng."]
    ] }
  ]
}
});
