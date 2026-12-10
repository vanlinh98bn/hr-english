// NHÁNH GIAO TIẾP HẰNG NGÀY VÀ HỌP HÀNH (bài C1–C5): nói chuyện trong văn phòng.
// Cùng cấu trúc với bài nghiệp vụ (xem bai-giai-doan-1.js), khác ở:
//   nhom: "gt"  – bài thuộc nhánh Giao tiếp (không tính vào 26 bài lộ trình chính)
//   hoiThoai: [ {boiCanh, loi}, ... ] – nhiều đoạn hội thoại
window.BAI = window.BAI || [];
BAI.push(
{
  id: "c01", nhom: "gt", tuan: 2,
  ten: "Small talk at the office",
  tenVi: "Chào hỏi và nói chuyện xã giao",
  mucTieu: "Chào hỏi, hỏi thăm và nói chuyện 1–2 phút với đồng nghiệp, sếp nước ngoài mà không bị im lặng khó xử.",
  tu: [
    ["small talk", "chuyện xã giao, chuyện phiếm", "Small talk helps you build good relationships."],
    ["How's it going?", "Dạo này thế nào?", "Hi Tom, how's it going?"],
    ["Not bad", "Cũng ổn", "Not bad, thanks. And you?"],
    ["pretty busy", "khá bận", "I've been pretty busy with payroll this week."],
    ["weekend", "cuối tuần", "Did you have a nice weekend?"],
    ["day off", "ngày nghỉ", "I'm taking a day off on Friday."],
    ["hometown", "quê nhà", "My hometown is in Bac Ninh."],
    ["traffic", "giao thông, tắc đường", "The traffic was terrible this morning."],
    ["weather", "thời tiết", "The weather is really hot today."],
    ["get used to", "quen với", "Are you getting used to life in Vietnam?"],
    ["recommend", "giới thiệu, gợi ý", "Can you recommend a good restaurant near here?"],
    ["catch up", "nói chuyện cập nhật tình hình", "Let's catch up over lunch."],
    ["grab a coffee", "đi uống cà phê nhanh", "Do you want to grab a coffee?"],
    ["Same here", "Tôi cũng vậy", "I'm tired today. - Same here."],
    ["Have a good one", "Chúc một ngày tốt lành (lời chào khi chia tay)", "See you tomorrow. Have a good one!"],
    ["See you around", "Gặp lại sau nhé", "Nice talking to you. See you around!"],
    ["actually", "thật ra", "Actually, I'm from Hai Duong, not Hanoi."],
    ["by the way", "nhân tiện", "By the way, congratulations on your promotion!"]
  ],
  cau: [
    ["Good morning! How's it [going]?", "Chào buổi sáng! Dạo này thế nào?"],
    ["Not bad, thanks. [How] about you?", "Cũng ổn, cảm ơn. Còn anh thì sao?"],
    ["Did you have a nice [weekend]?", "Cuối tuần của anh vui chứ?"],
    ["I've been pretty [busy] with payroll this week.", "Tuần này tôi khá bận với bảng lương."],
    ["The traffic was [terrible] this morning.", "Sáng nay tắc đường kinh khủng."],
    ["How long have you [been] in Vietnam?", "Anh ở Việt Nam bao lâu rồi?"],
    ["Are you getting [used] to the food here?", "Anh đã quen đồ ăn ở đây chưa?"],
    ["If you like pho, I can [recommend] a good place.", "Nếu anh thích phở, tôi có thể giới thiệu một quán ngon."],
    ["Do you want to [grab] a coffee after the meeting?", "Họp xong anh có muốn đi uống cà phê không?"],
    ["Sorry, I have to [go] now. I have a meeting at ten.", "Xin lỗi, giờ tôi phải đi. 10 giờ tôi có cuộc họp."],
    ["It was nice [talking] to you.", "Nói chuyện với anh vui lắm."],
    ["Have a good [weekend]!", "Chúc cuối tuần vui vẻ!"]
  ],
  hoiThoai: [
    { boiCanh: "Sáng thứ Hai, bạn gặp quản lý người Mỹ trong thang máy.", loi: [
      ["Mr. Brian", "Morning, Linh. How's it going?", "Chào Linh. Dạo này thế nào?"],
      ["Linh", "Good morning, Brian. Not bad, thanks. How about you?", "Chào anh Brian. Cũng ổn ạ. Còn anh?"],
      ["Mr. Brian", "Pretty good. A little tired, actually.", "Khá tốt. Thật ra hơi mệt một chút."],
      ["Linh", "Did you have a nice weekend?", "Cuối tuần của anh vui chứ?"],
      ["Mr. Brian", "Yes, I went to Ha Long Bay with my family. It was beautiful.", "Có, tôi đi Hạ Long với gia đình. Đẹp lắm."],
      ["Linh", "That's great! Did you try the seafood there?", "Tuyệt quá! Anh có ăn hải sản ở đó không?"],
      ["Mr. Brian", "Of course. The squid was amazing. What about you?", "Tất nhiên. Mực ngon tuyệt. Còn bạn?"],
      ["Linh", "I just stayed home and relaxed. I needed a rest after payroll week.", "Tôi chỉ ở nhà nghỉ ngơi. Tôi cần nghỉ sau tuần làm lương."],
      ["Mr. Brian", "I understand. Well, this is my floor. Have a good day!", "Hiểu mà. À, tầng tôi đến rồi. Chúc một ngày tốt lành!"],
      ["Linh", "You too. See you later!", "Anh cũng vậy. Gặp lại sau!"]
    ]},
    { boiCanh: "Giờ ăn trưa ở căng tin, bạn ngồi cạnh kỹ sư người Hàn mới sang.", loi: [
      ["Linh", "Hi, is this seat free?", "Chào anh, chỗ này có ai ngồi chưa?"],
      ["Mr. Kim", "Yes, please sit down.", "Chưa, mời bạn ngồi."],
      ["Linh", "I'm Linh from HR. You're the new engineer, right?", "Tôi là Linh phòng nhân sự. Anh là kỹ sư mới phải không?"],
      ["Mr. Kim", "Yes, I'm Kim. I arrived two weeks ago.", "Đúng, tôi là Kim. Tôi sang được hai tuần."],
      ["Linh", "Are you getting used to life in Vietnam?", "Anh đã quen cuộc sống ở Việt Nam chưa?"],
      ["Mr. Kim", "Slowly. The traffic is a big surprise for me.", "Từ từ. Giao thông làm tôi bất ngờ lắm."],
      ["Linh", "Yes, it's busy. Do you like Vietnamese food?", "Vâng, đông lắm. Anh có thích đồ ăn Việt không?"],
      ["Mr. Kim", "I love bun cha! But I don't know many places yet.", "Tôi rất thích bún chả! Nhưng tôi chưa biết nhiều quán."],
      ["Linh", "I can recommend a good place near the factory. I'll send you the address.", "Tôi có thể giới thiệu một quán ngon gần nhà máy. Tôi sẽ gửi anh địa chỉ."],
      ["Mr. Kim", "Thank you, that's very kind.", "Cảm ơn, bạn tốt quá."]
    ]},
    { boiCanh: "Chiều thứ Sáu, bạn chào đồng nghiệp người Nhật trước khi về.", loi: [
      ["Linh", "Ms. Tanaka, I'm leaving now. Do you need anything from me?", "Chị Tanaka, em về đây. Chị có cần em làm gì không ạ?"],
      ["Ms. Tanaka", "No, thank you. Any plans for the weekend?", "Không, cảm ơn em. Cuối tuần có kế hoạch gì không?"],
      ["Linh", "I'm going back to my hometown to visit my parents.", "Em về quê thăm bố mẹ ạ."],
      ["Ms. Tanaka", "That's nice. Where is your hometown?", "Hay quá. Quê em ở đâu?"],
      ["Linh", "In Bac Giang. It's about one hour from here.", "Ở Bắc Giang ạ. Cách đây khoảng một tiếng."],
      ["Ms. Tanaka", "Is it famous for anything?", "Ở đó có gì nổi tiếng không?"],
      ["Linh", "Yes, lychee! I'll bring you some in June.", "Có ạ, vải thiều! Tháng Sáu em mang cho chị một ít."],
      ["Ms. Tanaka", "I look forward to it. Have a good weekend!", "Chị mong lắm. Cuối tuần vui vẻ nhé!"],
      ["Linh", "You too. See you on Monday!", "Chị cũng vậy. Hẹn gặp chị thứ Hai!"]
    ]}
  ],
  ghiChu: [
    "Trả lời \"How's it going?\" ngắn thôi: \"Good, thanks. And you?\". Người hỏi không chờ bạn kể chi tiết.",
    "Luôn hỏi lại người kia (\"And you?\", \"How about you?\") để cuộc nói chuyện không bị dừng.",
    "Chủ đề an toàn: cuối tuần, thời tiết, đồ ăn, giao thông, quê hương, du lịch. Tránh hỏi lương, tuổi, cân nặng, tôn giáo, chuyện kết hôn với người nước ngoài.",
    "Muốn kết thúc lịch sự: \"Sorry, I have to go now. It was nice talking to you.\""
  ],
  viet: {
    de: "Viết tin nhắn ngắn (3–4 câu) hỏi thăm một đồng nghiệp nước ngoài vừa đi nghỉ phép về.",
    mau: "Hi Brian, welcome back! How was your trip to Da Nang? I hope you had a great time with your family. By the way, the HR team has some coconut candy for you. Come and get it when you're free!"
  }
},
{
  id: "c02", nhom: "gt", tuan: 3,
  ten: "Phone calls at work",
  tenVi: "Nghe và gọi điện thoại công việc",
  mucTieu: "Nghe máy, chuyển máy, nhận lời nhắn và gọi điện cho ứng viên, đối tác bằng câu ngắn, rõ ràng.",
  tu: [
    ["speaking", "tôi đây (khi nghe máy)", "Hello, this is Linh speaking."],
    ["This is ... calling from ...", "Tôi là ... gọi từ ...", "This is Linh calling from ABC Company."],
    ["Hold on, please", "Xin vui lòng giữ máy", "Hold on, please. I'll check."],
    ["put you through", "nối máy cho bạn", "I'll put you through to Mr. Park."],
    ["He's not available", "Anh ấy không nghe máy được", "I'm sorry, he's not available right now."],
    ["take a message", "nhận lời nhắn", "Can I take a message?"],
    ["leave a message", "để lại lời nhắn", "Could I leave a message for Ms. Hoa?"],
    ["call back", "gọi lại", "I'll call you back in ten minutes."],
    ["return a call", "gọi lại (trả lời cuộc gọi nhỡ)", "I'm returning your call from this morning."],
    ["missed call", "cuộc gọi nhỡ", "I saw a missed call from this number."],
    ["bad line", "đường truyền kém", "Sorry, it's a bad line. Can you say that again?"],
    ["speak up", "nói to hơn", "Could you speak up a little, please?"],
    ["spell", "đánh vần", "Could you spell your name, please?"],
    ["repeat", "nhắc lại", "Let me repeat your phone number."],
    ["reach", "liên lạc được với", "What's the best number to reach you?"],
    ["extension", "số máy lẻ", "Please call extension 105."],
    ["regarding", "về việc", "I'm calling regarding your job application."],
    ["convenient", "thuận tiện", "Is now a convenient time to talk?"]
  ],
  cau: [
    ["Good morning, HR department. Linh [speaking].", "Chào buổi sáng, phòng Nhân sự. Linh nghe ạ."],
    ["This is Linh [calling] from Minh Long Company.", "Tôi là Linh gọi từ công ty Minh Long."],
    ["I'm calling [regarding] your application for the accountant position.", "Tôi gọi về hồ sơ ứng tuyển vị trí kế toán của bạn."],
    ["Is now a [good] time to talk?", "Bây giờ bạn nói chuyện được không?"],
    ["Hold [on], please. I'll put you through.", "Vui lòng giữ máy. Tôi nối máy cho anh."],
    ["I'm sorry, Mr. Park is in a [meeting] right now.", "Xin lỗi, anh Park đang họp."],
    ["Can I take a [message]?", "Tôi có thể nhận lời nhắn không ạ?"],
    ["Could you [spell] your name, please?", "Anh đánh vần tên giúp tôi được không?"],
    ["Let me [repeat] that: 0912 345 678.", "Để tôi nhắc lại: 0912 345 678."],
    ["Sorry, it's a bad [line]. Could you say that again?", "Xin lỗi, sóng yếu quá. Anh nói lại được không?"],
    ["I'll ask him to call you [back] this afternoon.", "Tôi sẽ nhắn anh ấy gọi lại cho anh chiều nay."],
    ["Thank you for [calling]. Goodbye.", "Cảm ơn anh đã gọi. Chào anh."]
  ],
  hoiThoai: [
    { boiCanh: "Bạn gọi cho ứng viên để hẹn phỏng vấn.", loi: [
      ["Candidate", "Hello?", "A lô?"],
      ["Linh", "Hello, may I speak to Mr. Tuan, please?", "Xin chào, cho tôi gặp anh Tuấn ạ."],
      ["Candidate", "Yes, speaking.", "Vâng, tôi đây."],
      ["Linh", "This is Linh calling from the HR department of Minh Long Company. I'm calling regarding your application for the warehouse supervisor position.", "Tôi là Linh, phòng Nhân sự công ty Minh Long. Tôi gọi về hồ sơ ứng tuyển vị trí giám sát kho của anh."],
      ["Candidate", "Oh, yes. Thank you for calling.", "À vâng. Cảm ơn chị đã gọi."],
      ["Linh", "Is now a good time to talk?", "Bây giờ anh nói chuyện được không?"],
      ["Candidate", "Yes, of course.", "Vâng, được ạ."],
      ["Linh", "We'd like to invite you to an interview on Thursday at 9 a.m. Are you available?", "Chúng tôi muốn mời anh phỏng vấn thứ Năm lúc 9 giờ sáng. Anh có rảnh không?"],
      ["Candidate", "Yes, Thursday morning is fine.", "Vâng, sáng thứ Năm được ạ."],
      ["Linh", "Great. I'll send you an email with the address and details. Please bring your ID card.", "Tốt quá. Tôi sẽ gửi email địa chỉ và chi tiết. Anh nhớ mang theo căn cước."],
      ["Candidate", "Sure. Thank you very much.", "Vâng. Cảm ơn chị nhiều."],
      ["Linh", "You're welcome. See you on Thursday. Goodbye.", "Không có gì. Hẹn gặp anh thứ Năm. Chào anh."]
    ]},
    { boiCanh: "Đối tác gọi tìm sếp người Hàn, nhưng sếp đang họp. Bạn nhận lời nhắn.", loi: [
      ["Linh", "Good afternoon, HR department. Linh speaking.", "Chào buổi chiều, phòng Nhân sự. Linh nghe ạ."],
      ["Caller", "Hi, this is David from Sun Recruitment. Can I speak to Mr. Park?", "Chào, tôi là David, công ty tuyển dụng Sun. Cho tôi gặp anh Park."],
      ["Linh", "I'm sorry, Mr. Park is in a meeting right now. Can I take a message?", "Xin lỗi, anh Park đang họp. Tôi nhận lời nhắn được không ạ?"],
      ["Caller", "Yes, please. Tell him we have three candidates for the QC Manager position.", "Được. Nhắn anh ấy là chúng tôi có ba ứng viên cho vị trí Trưởng phòng QC."],
      ["Linh", "Three candidates for QC Manager. Could you spell your name, please?", "Ba ứng viên cho Trưởng QC. Anh đánh vần tên giúp tôi."],
      ["Caller", "D-A-V-I-D, David. My number is 0904 112 358.", "D-A-V-I-D, David. Số tôi là 0904 112 358."],
      ["Linh", "Let me repeat that: 0904 112 358.", "Để tôi nhắc lại: 0904 112 358."],
      ["Caller", "That's right.", "Đúng rồi."],
      ["Linh", "Thank you. I'll ask him to call you back this afternoon.", "Cảm ơn anh. Tôi sẽ nhắn anh ấy gọi lại chiều nay."],
      ["Caller", "Great. Thanks for your help.", "Tốt quá. Cảm ơn chị."]
    ]},
    { boiCanh: "Bạn gọi lại cho cuộc gọi nhỡ, nhưng sóng yếu.", loi: [
      ["Linh", "Hello, this is Linh from HR. I'm returning your call from this morning.", "Xin chào, tôi là Linh phòng Nhân sự. Tôi gọi lại cuộc gọi sáng nay của anh."],
      ["Mr. Hung", "Ah, yes. I wanted to ask about my ... insurance ...", "À vâng. Tôi muốn hỏi về ... bảo hiểm ..."],
      ["Linh", "Sorry, it's a bad line. Could you speak up a little?", "Xin lỗi, sóng yếu quá. Anh nói to hơn một chút được không?"],
      ["Mr. Hung", "Is this better? I want to ask about my social insurance book.", "Thế này rõ hơn chưa? Tôi muốn hỏi về sổ BHXH của tôi."],
      ["Linh", "Yes, I can hear you now. What would you like to know?", "Vâng, giờ tôi nghe rõ rồi. Anh muốn hỏi gì ạ?"],
      ["Mr. Hung", "When can I get it back? I left the company last month.", "Khi nào tôi nhận lại được? Tôi nghỉ việc tháng trước rồi."],
      ["Linh", "We are closing your book now. It usually takes about two weeks.", "Chúng tôi đang chốt sổ cho anh. Thường mất khoảng hai tuần."],
      ["Mr. Hung", "OK. Will you call me when it's ready?", "Vâng. Khi xong chị gọi cho tôi nhé?"],
      ["Linh", "Sure. What's the best number to reach you?", "Chắc chắn rồi. Số nào liên lạc với anh tiện nhất?"],
      ["Mr. Hung", "This number is fine. Thank you.", "Số này là được. Cảm ơn chị."]
    ]}
  ],
  ghiChu: [
    "Khi nghe máy ở công ty: chào + tên phòng + tên mình: \"Good morning, HR department. Linh speaking.\"",
    "Khi gọi đi: nói tên + công ty + lý do gọi ngay trong 2 câu đầu, rồi hỏi \"Is now a good time to talk?\".",
    "Số điện thoại: đọc từng số, chia nhóm 4-3-3 (0912 345 678). Số 0 đọc là \"oh\" hoặc \"zero\". Luôn nhắc lại số để kiểm tra.",
    "Không nghe rõ thì đừng đoán: \"Sorry, could you say that again?\" hoặc \"Could you speak more slowly, please?\"."
  ],
  viet: {
    de: "Viết lời nhắn (message) gửi sếp sau khi nhận cuộc gọi: ai gọi, về việc gì, số điện thoại, cần làm gì.",
    mau: "Hi Mr. Park,\nDavid from Sun Recruitment called at 2:30 p.m. He has three candidates for the QC Manager position. Please call him back at 0904 112 358 this afternoon.\nThanks,\nLinh"
  }
},
{
  id: "c03", nhom: "gt", tuan: 4,
  ten: "Polite requests and asking for help",
  tenVi: "Nhờ việc và đề nghị lịch sự",
  mucTieu: "Nhờ đồng nghiệp, cấp dưới và sếp làm việc một cách lịch sự; nhận lời và từ chối khéo.",
  tu: [
    ["Could you ...?", "Bạn có thể ... được không?", "Could you send me the timesheet?"],
    ["Would you mind + V-ing?", "Bạn có phiền ... không?", "Would you mind checking this list?"],
    ["Do you have a minute?", "Bạn có rảnh một phút không?", "Hi Mai, do you have a minute?"],
    ["favor", "việc nhờ, sự giúp đỡ", "Can I ask you a favor?"],
    ["give someone a hand", "giúp ai một tay", "Could you give me a hand with these files?"],
    ["I was wondering if ...", "Tôi đang băn khoăn liệu ... (rất lịch sự)", "I was wondering if you could approve this today."],
    ["by + thời gian", "trước, chậm nhất là", "Please send it by Friday."],
    ["as soon as possible (ASAP)", "càng sớm càng tốt", "Please reply as soon as possible."],
    ["urgent", "gấp", "This request is urgent."],
    ["No problem", "Không vấn đề gì", "No problem. I'll do it now."],
    ["Sure / Of course", "Chắc chắn rồi / Tất nhiên", "Sure, I can help."],
    ["I'm afraid ...", "Tôi e là ... (mở đầu từ chối)", "I'm afraid I can't do it today."],
    ["right now", "ngay lúc này", "I'm busy right now, but I can help later."],
    ["later", "lát nữa, sau", "Can I do it later this afternoon?"],
    ["approve", "phê duyệt", "Could you approve my leave request?"],
    ["remind", "nhắc", "Could you remind me tomorrow morning?"],
    ["appreciate", "cảm kích, trân trọng", "I really appreciate your help."],
    ["owe you one", "nợ bạn một lần (cảm ơn thân mật)", "Thanks a lot. I owe you one!"]
  ],
  cau: [
    ["Do you have a [minute]?", "Anh có rảnh một phút không?"],
    ["Could you [send] me the overtime list by 3 p.m.?", "Anh gửi tôi danh sách tăng ca trước 3 giờ chiều được không?"],
    ["Would you mind [checking] these figures for me?", "Chị có phiền kiểm tra giúp tôi mấy số liệu này không?"],
    ["Can I ask you a [favor]?", "Tôi nhờ anh một việc được không?"],
    ["I was [wondering] if you could approve this request today.", "Không biết anh có thể duyệt đề nghị này hôm nay không ạ."],
    ["Sorry to [bother] you, but it's quite urgent.", "Xin lỗi làm phiền anh, nhưng việc này khá gấp."],
    ["Sure, no [problem]. I'll do it now.", "Được, không vấn đề gì. Tôi làm ngay."],
    ["I'm [afraid] I can't do it right now. I'm in the middle of payroll.", "Tôi e là giờ chưa làm được. Tôi đang làm lương dở."],
    ["Can I do it [later] this afternoon?", "Chiều nay tôi làm được không?"],
    ["Could you [remind] the line leaders to submit their timesheets?", "Anh nhắc các tổ trưởng nộp bảng chấm công giúp tôi nhé?"],
    ["Thank you so much. I really [appreciate] it.", "Cảm ơn anh nhiều. Tôi rất cảm kích."],
    ["Let me [know] if you need anything else.", "Cần gì thêm thì báo tôi nhé."]
  ],
  hoiThoai: [
    { boiCanh: "Bạn nhờ trưởng ca sản xuất gửi danh sách tăng ca để kịp làm lương.", loi: [
      ["Linh", "Hi Mr. Long, do you have a minute?", "Chào anh Long, anh có rảnh một phút không?"],
      ["Mr. Long", "Sure, Linh. What's up?", "Có chứ, Linh. Có chuyện gì thế?"],
      ["Linh", "Could you send me the overtime list for Line 2? I need it for payroll.", "Anh gửi em danh sách tăng ca Line 2 được không? Em cần để làm lương."],
      ["Mr. Long", "Oh, I forgot. When do you need it?", "Ồ, anh quên mất. Em cần khi nào?"],
      ["Linh", "By 3 p.m. today, if possible. Payroll closes tomorrow.", "Trước 3 giờ chiều nay nếu được ạ. Mai là chốt lương rồi."],
      ["Mr. Long", "OK. I'll check it with the line leader and send it by 2.", "Được. Anh kiểm tra với tổ trưởng rồi gửi trước 2 giờ."],
      ["Linh", "Thank you so much. I really appreciate it.", "Cảm ơn anh nhiều. Em rất cảm kích."],
      ["Mr. Long", "No problem.", "Không có gì."]
    ]},
    { boiCanh: "Đồng nghiệp kế toán nhờ bạn việc gấp, nhưng bạn đang bận. Bạn từ chối khéo và hẹn lúc khác.", loi: [
      ["Ms. Mai", "Linh, can I ask you a favor?", "Linh ơi, chị nhờ em một việc được không?"],
      ["Linh", "Of course. What is it?", "Dạ được. Việc gì ạ?"],
      ["Ms. Mai", "Would you mind printing the labor contracts for the new workers? I need them now.", "Em in giúp chị hợp đồng lao động của công nhân mới được không? Chị cần ngay."],
      ["Linh", "I'm afraid I can't do it right now. I'm in the middle of the social insurance report.", "Em e là giờ chưa làm được. Em đang làm dở báo cáo BHXH."],
      ["Ms. Mai", "Oh, I see.", "À, chị hiểu rồi."],
      ["Linh", "Can I do it at 11? It will take me about 20 minutes.", "11 giờ em làm được không chị? Mất khoảng 20 phút."],
      ["Ms. Mai", "11 is fine. Thank you, Linh.", "11 giờ cũng được. Cảm ơn em."],
      ["Linh", "You're welcome. I'll bring them to your desk.", "Không có gì ạ. Em sẽ mang đến bàn chị."]
    ]},
    { boiCanh: "Bạn xin giám đốc người Nhật duyệt gấp đề nghị tuyển dụng.", loi: [
      ["Linh", "Excuse me, Mr. Sato. Sorry to bother you.", "Xin lỗi anh Sato. Xin lỗi đã làm phiền anh."],
      ["Mr. Sato", "That's OK. Come in.", "Không sao. Vào đi."],
      ["Linh", "I was wondering if you could approve this hiring request today.", "Không biết hôm nay anh có thể duyệt đề nghị tuyển dụng này không ạ."],
      ["Mr. Sato", "Why is it urgent?", "Sao lại gấp vậy?"],
      ["Linh", "We need 15 workers for the new order next month. The job fair is this Saturday.", "Chúng ta cần 15 công nhân cho đơn hàng mới tháng sau. Ngày hội việc làm là thứ Bảy này."],
      ["Mr. Sato", "I see. Is the budget included?", "Tôi hiểu rồi. Có kèm ngân sách không?"],
      ["Linh", "Yes, it's on page two. The Production Manager has already signed it.", "Có ạ, ở trang hai. Trưởng phòng Sản xuất đã ký rồi."],
      ["Mr. Sato", "OK. Leave it here. I'll sign it before lunch.", "Được. Để đây. Tôi sẽ ký trước giờ trưa."],
      ["Linh", "Thank you very much, Mr. Sato.", "Cảm ơn anh nhiều ạ."]
    ]}
  ],
  ghiChu: [
    "Mức lịch sự tăng dần: Can you ...? → Could you ...? → Would you mind + V-ing? → I was wondering if you could ... Với sếp và người nước ngoài, dùng từ Could you trở lên.",
    "\"Would you mind ...?\" trả lời đồng ý là \"No, not at all\" (= không phiền), không phải \"Yes\".",
    "Luôn nói rõ hạn: \"by 3 p.m.\", \"by Friday\". \"ASAP\" chỉ dùng khi thật gấp, dùng nhiều sẽ thiếu lịch sự.",
    "Từ chối khéo theo 3 bước: I'm afraid I can't ... + lý do ngắn + đề nghị thời gian khác."
  ],
  viet: {
    de: "Viết tin nhắn Teams nhờ các trưởng bộ phận gửi bảng chấm công tháng này trước thứ Sáu.",
    mau: "Hi all,\nCould you please send me your team's timesheets for November by Friday, 5 p.m.? I need them to prepare the payroll. If you have any questions, let me know.\nThank you for your help!\nLinh"
  }
},
{
  id: "c04", nhom: "gt", tuan: 5,
  ten: "Clarifying and checking understanding",
  tenVi: "Không hiểu thì hỏi lại – kiểm tra đã hiểu đúng",
  mucTieu: "Tự tin hỏi lại khi không nghe kịp, xin nói chậm, và nhắc lại để chắc chắn đã hiểu đúng yêu cầu của sếp.",
  tu: [
    ["Sorry?", "Xin lỗi, anh nói gì ạ?", "Sorry? I didn't catch that."],
    ["catch", "nghe kịp, nghe rõ", "Sorry, I didn't catch your name."],
    ["say that again", "nói lại", "Could you say that again, please?"],
    ["slowly", "chậm", "Could you speak more slowly, please?"],
    ["What do you mean by ...?", "... nghĩa là gì ạ?", "What do you mean by 'headcount'?"],
    ["clarify", "làm rõ", "Could you clarify the deadline?"],
    ["Do you mean ...?", "Ý anh là ... phải không?", "Do you mean this Friday or next Friday?"],
    ["So, you want me to ...", "Vậy là anh muốn tôi ...", "So, you want me to call the candidates today?"],
    ["Let me check I understand.", "Để tôi kiểm tra là tôi hiểu đúng.", "Let me check I understand. You need 10 workers."],
    ["exactly", "chính xác", "Exactly. That's what I mean."],
    ["Not quite.", "Không hẳn.", "Not quite. I need them by Thursday."],
    ["confirm", "xác nhận", "Can I confirm the number of workers?"],
    ["make sure", "đảm bảo, chắc chắn", "I just want to make sure."],
    ["follow", "theo kịp (ý ai)", "Sorry, I don't quite follow."],
    ["write down", "ghi lại", "Could you write it down for me?"],
    ["example", "ví dụ", "Could you give me an example?"],
    ["Got it.", "Hiểu rồi.", "Got it. I'll do it now."],
    ["Makes sense.", "Hợp lý / Hiểu rồi.", "OK, that makes sense."]
  ],
  cau: [
    ["Sorry, I didn't [catch] that.", "Xin lỗi, tôi không nghe kịp."],
    ["Could you speak more [slowly], please?", "Anh nói chậm hơn được không ạ?"],
    ["Could you say that [again], please?", "Anh nói lại được không ạ?"],
    ["What do you [mean] by 'turnover rate'?", "'Turnover rate' nghĩa là gì ạ?"],
    ["Do you mean this Friday or [next] Friday?", "Ý anh là thứ Sáu này hay thứ Sáu tuần sau?"],
    ["Let me check I [understand].", "Để tôi kiểm tra là mình hiểu đúng."],
    ["So, you want me to [send] the offer letter today. Is that right?", "Vậy anh muốn tôi gửi thư mời làm việc hôm nay, đúng không ạ?"],
    ["Sorry, I don't quite [follow]. Could you give me an example?", "Xin lỗi, tôi chưa theo kịp. Anh cho tôi ví dụ được không?"],
    ["Could you [write] it down for me?", "Anh viết ra giúp tôi được không?"],
    ["Just to [confirm], the interview is at 2 p.m., right?", "Xác nhận lại, buổi phỏng vấn lúc 2 giờ chiều, đúng không?"],
    ["Got it. I'll [send] it to you by noon.", "Hiểu rồi. Tôi sẽ gửi anh trước trưa."],
    ["I just want to make [sure] I understand correctly.", "Tôi chỉ muốn chắc là mình hiểu đúng."]
  ],
  hoiThoai: [
    { boiCanh: "Giám đốc người Úc giao việc nói nhanh. Bạn xin nói chậm và nhắc lại.", loi: [
      ["Ms. Emma", "Linh, I need the headcount report by EOD, broken down by department, and include the new hires.", "Linh, tôi cần báo cáo nhân sự trước cuối ngày, chia theo phòng ban, có cả người mới vào."],
      ["Linh", "Sorry, could you speak more slowly, please?", "Xin lỗi, chị nói chậm hơn được không ạ?"],
      ["Ms. Emma", "Of course. I need the headcount report by the end of the day.", "Được chứ. Tôi cần báo cáo số lượng nhân sự trước cuối ngày."],
      ["Linh", "What do you mean by 'EOD'? Is it 5 p.m.?", "'EOD' nghĩa là gì ạ? Là 5 giờ chiều phải không?"],
      ["Ms. Emma", "Yes, end of day. 5 p.m. is fine.", "Đúng, cuối ngày. 5 giờ là được."],
      ["Linh", "Let me check I understand. You need the number of employees in each department, including new hires, by 5 p.m.", "Để em kiểm tra là em hiểu đúng. Chị cần số nhân viên từng phòng, gồm cả người mới, trước 5 giờ."],
      ["Ms. Emma", "Exactly. And please add the resignations this month.", "Chính xác. Và thêm số người nghỉ việc tháng này nữa."],
      ["Linh", "Got it. Headcount, new hires and resignations. I'll send it before 5.", "Em hiểu rồi. Số nhân sự, người mới vào và người nghỉ. Em gửi trước 5 giờ."]
    ]},
    { boiCanh: "Sếp người Hàn dùng một từ bạn không hiểu khi nói về tuyển dụng.", loi: [
      ["Mr. Park", "We need to reduce the time-to-fill for operators.", "Chúng ta cần giảm time-to-fill cho công nhân vận hành."],
      ["Linh", "Sorry, I don't quite follow. What do you mean by 'time-to-fill'?", "Xin lỗi, em chưa theo kịp. 'Time-to-fill' nghĩa là gì ạ?"],
      ["Mr. Park", "It's the number of days from the hiring request to the start date.", "Là số ngày từ lúc có đề nghị tuyển đến ngày người mới đi làm."],
      ["Linh", "Oh, I see. Could you give me an example of our target?", "À, em hiểu rồi. Anh cho em ví dụ về mục tiêu của mình được không?"],
      ["Mr. Park", "Now it takes 14 days. I want 7 days.", "Bây giờ mất 14 ngày. Tôi muốn còn 7 ngày."],
      ["Linh", "So, you want me to find ways to hire operators in one week. Is that right?", "Vậy anh muốn em tìm cách tuyển công nhân vận hành trong một tuần, đúng không ạ?"],
      ["Mr. Park", "Yes. Send me your ideas by Wednesday.", "Đúng. Gửi tôi ý tưởng trước thứ Tư."],
      ["Linh", "Just to confirm, this Wednesday?", "Cho em xác nhận lại, thứ Tư tuần này ạ?"],
      ["Mr. Park", "Yes, this Wednesday.", "Đúng, thứ Tư này."]
    ]},
    { boiCanh: "Bạn nghe điện thoại có tên và địa chỉ khó, cần xác nhận lại.", loi: [
      ["Ms. Rachel", "Hi, I'm Rachel Whitfield from the head office. I'll visit your factory on the twenty-third.", "Chào, tôi là Rachel Whitfield ở trụ sở chính. Tôi sẽ thăm nhà máy ngày 23."],
      ["Linh", "Sorry, I didn't catch your last name. Could you spell it, please?", "Xin lỗi, tôi chưa nghe kịp họ của chị. Chị đánh vần giúp tôi được không?"],
      ["Ms. Rachel", "W-H-I-T-F-I-E-L-D.", "W-H-I-T-F-I-E-L-D."],
      ["Linh", "Thank you. Do you mean the twenty-third of this month?", "Cảm ơn chị. Ý chị là ngày 23 tháng này ạ?"],
      ["Ms. Rachel", "Yes, the twenty-third of December. I need a hotel near the factory.", "Đúng, ngày 23 tháng 12. Tôi cần khách sạn gần nhà máy."],
      ["Linh", "For how many nights?", "Mấy đêm ạ?"],
      ["Ms. Rachel", "Two nights.", "Hai đêm."],
      ["Linh", "Let me confirm: Ms. Rachel Whitfield, arriving on December 23rd, a hotel for two nights near the factory.", "Để tôi xác nhận: chị Rachel Whitfield, đến ngày 23/12, khách sạn hai đêm gần nhà máy."],
      ["Ms. Rachel", "That's right. Thank you.", "Đúng rồi. Cảm ơn bạn."],
      ["Linh", "You're welcome. I'll email you the booking details.", "Không có gì. Tôi sẽ gửi email thông tin đặt phòng."]
    ]}
  ],
  ghiChu: [
    "Hỏi lại không phải là kém. Người nước ngoài đánh giá cao người hỏi lại hơn người gật đầu rồi làm sai.",
    "Công thức an toàn sau mỗi lần nhận việc: \"Let me check I understand. You want me to ... by ... Is that right?\"",
    "Các chữ viết tắt hay gặp: EOD (cuối ngày), ASAP (càng sớm càng tốt), FYI (để bạn biết), TBC (sẽ xác nhận sau), OT (tăng ca), HC (headcount – số nhân sự).",
    "Ngày tháng dễ nhầm: hỏi rõ \"this Friday or next Friday?\". Số dễ nhầm: fifteen (15) / fifty (50) – hỏi lại \"one-five or five-zero?\"."
  ],
  viet: {
    de: "Sau cuộc nói chuyện với sếp, viết email ngắn xác nhận lại việc được giao (việc gì, hạn khi nào).",
    mau: "Hi Emma,\nJust to confirm what we discussed this morning: I will send you the headcount report by department, including new hires and resignations in December, by 5 p.m. today.\nPlease let me know if I missed anything.\nBest regards,\nLinh"
  }
},
{
  id: "c05", nhom: "gt", tuan: 6,
  ten: "Apologizing and giving bad news",
  tenVi: "Xin lỗi, nhận lỗi và báo tin không vui",
  mucTieu: "Xin lỗi chuyên nghiệp khi mắc lỗi, báo tin xấu cho nhân viên và sếp một cách tế nhị, kèm hướng giải quyết.",
  tu: [
    ["apologize", "xin lỗi (trang trọng)", "I apologize for the mistake."],
    ["my fault", "lỗi của tôi", "I'm sorry, it was my fault."],
    ["mistake", "lỗi, sai sót", "There was a mistake in your payslip."],
    ["inconvenience", "sự bất tiện", "Sorry for the inconvenience."],
    ["delay", "sự chậm trễ; làm chậm", "I'm sorry for the delay."],
    ["fix", "sửa", "I'll fix it right away."],
    ["make sure it doesn't happen again", "đảm bảo không lặp lại", "I'll make sure it doesn't happen again."],
    ["unfortunately", "thật không may", "Unfortunately, the training is cancelled."],
    ["I'm afraid that ...", "Tôi e rằng ...", "I'm afraid that your request was not approved."],
    ["I'm sorry to tell you that ...", "Tôi rất tiếc phải báo rằng ...", "I'm sorry to tell you that the bonus is delayed."],
    ["reject", "từ chối", "The candidate rejected our offer."],
    ["postpone", "hoãn", "We have to postpone the meeting."],
    ["cancel", "hủy", "The company trip is cancelled."],
    ["solution", "giải pháp", "Here is my solution."],
    ["instead", "thay vào đó", "Instead, we will pay it next month."],
    ["understand", "hiểu, thông cảm", "I hope you understand."],
    ["disappointed", "thất vọng", "I know you're disappointed."],
    ["Thank you for your patience.", "Cảm ơn bạn đã kiên nhẫn.", "Thank you for your patience."]
  ],
  cau: [
    ["I'm really sorry. It was my [fault].", "Tôi thật sự xin lỗi. Đó là lỗi của tôi."],
    ["I [apologize] for the mistake in your payslip.", "Tôi xin lỗi vì sai sót trong phiếu lương của anh."],
    ["Sorry for the [delay]. Here is the report.", "Xin lỗi vì gửi muộn. Báo cáo đây ạ."],
    ["I'll [fix] it and send you the correct version today.", "Tôi sẽ sửa và gửi bản đúng cho anh hôm nay."],
    ["I'll make sure it doesn't [happen] again.", "Tôi sẽ đảm bảo việc này không lặp lại."],
    ["I'm afraid I have some bad [news].", "Tôi e là có tin không vui."],
    ["[Unfortunately], the candidate rejected our offer.", "Thật không may, ứng viên đã từ chối lời mời làm việc."],
    ["I'm sorry to tell you that your request was not [approved].", "Rất tiếc phải báo là đề nghị của anh chưa được duyệt."],
    ["We have to [postpone] the training until next month.", "Chúng ta phải hoãn buổi đào tạo sang tháng sau."],
    ["[Instead], we can offer you two extra days of leave.", "Thay vào đó, chúng tôi có thể cho anh thêm hai ngày phép."],
    ["I know this is [disappointing], and I'm sorry.", "Tôi biết việc này đáng thất vọng, và tôi xin lỗi."],
    ["Thank you for your [patience].", "Cảm ơn anh đã kiên nhẫn."]
  ],
  hoiThoai: [
    { boiCanh: "Công nhân bị tính thiếu tiền tăng ca. Bạn nhận lỗi và hứa sửa.", loi: [
      ["Mr. Hai", "Excuse me, my overtime pay is wrong. I worked 20 hours, but I was paid for 12.", "Chị ơi, tiền tăng ca của em sai. Em làm 20 tiếng mà chỉ được trả 12."],
      ["Linh", "Let me check. ... You're right. I'm really sorry. It was my mistake.", "Để chị kiểm tra. ... Em nói đúng. Chị thật sự xin lỗi. Đó là lỗi của chị."],
      ["Mr. Hai", "When can I get the rest?", "Khi nào em nhận được phần còn lại?"],
      ["Linh", "I'll fix it today. The missing amount will be transferred to your account on Friday.", "Chị sẽ sửa hôm nay. Số tiền thiếu sẽ chuyển vào tài khoản em thứ Sáu."],
      ["Mr. Hai", "OK. Thank you.", "Vâng. Cảm ơn chị."],
      ["Linh", "Sorry for the inconvenience. I'll double-check the data from now on.", "Xin lỗi vì sự bất tiện. Từ giờ chị sẽ kiểm tra số liệu hai lần."]
    ]},
    { boiCanh: "Bạn báo sếp người Hàn: ứng viên Trưởng phòng QC từ chối lời mời làm việc.", loi: [
      ["Linh", "Mr. Park, I'm afraid I have some bad news.", "Anh Park, em e là có tin không vui."],
      ["Mr. Park", "What happened?", "Có chuyện gì vậy?"],
      ["Linh", "Unfortunately, Mr. Dung rejected our offer for the QC Manager position.", "Thật không may, anh Dũng đã từ chối lời mời vị trí Trưởng phòng QC."],
      ["Mr. Park", "Why? We offered a good salary.", "Tại sao? Mình đưa mức lương tốt mà."],
      ["Linh", "He got a higher offer from another company, and it is closer to his home.", "Anh ấy nhận được lời mời cao hơn ở công ty khác, lại gần nhà hơn."],
      ["Mr. Park", "That's a shame. What should we do now?", "Tiếc thật. Giờ mình làm gì?"],
      ["Linh", "We still have two good candidates from the last round. I can invite them for a second interview this week.", "Mình vẫn còn hai ứng viên tốt từ vòng trước. Em có thể mời họ phỏng vấn vòng hai tuần này."],
      ["Mr. Park", "Good idea. Please arrange it for Thursday.", "Ý hay. Sắp xếp vào thứ Năm nhé."],
      ["Linh", "Sure. I'll send you the schedule this afternoon.", "Vâng. Chiều nay em gửi anh lịch."]
    ]},
    { boiCanh: "Bạn báo cho nhân viên rằng đơn xin nghỉ phép dài ngày chưa được duyệt.", loi: [
      ["Linh", "Hi Thao, do you have a minute? It's about your leave request.", "Chào Thảo, em có rảnh một phút không? Chị nói về đơn xin nghỉ của em."],
      ["Ms. Thao", "Yes. Is it approved?", "Dạ. Đơn được duyệt chưa chị?"],
      ["Linh", "I'm sorry to tell you that it was not approved for next week. We have a big audit on those days.", "Chị rất tiếc phải báo là đơn nghỉ tuần sau chưa được duyệt. Những ngày đó có đợt đánh giá lớn."],
      ["Ms. Thao", "Oh no. I already planned a trip with my family.", "Ôi. Em đã lên kế hoạch đi chơi với gia đình rồi."],
      ["Linh", "I know this is disappointing, and I'm sorry.", "Chị biết là thất vọng, chị xin lỗi."],
      ["Linh", "Instead, your manager can approve the leave for the week after. Would that work for you?", "Thay vào đó, quản lý của em có thể duyệt nghỉ vào tuần sau nữa. Như vậy có được không?"],
      ["Ms. Thao", "Let me ask my family. I'll tell you tomorrow.", "Để em hỏi gia đình. Mai em báo chị."],
      ["Linh", "Of course. Thank you for understanding.", "Được em. Cảm ơn em đã thông cảm."]
    ]}
  ],
  ghiChu: [
    "Xin lỗi chuyên nghiệp gồm 3 phần: nhận lỗi (It was my mistake) → cách sửa và thời gian (I'll fix it by ...) → cam kết (I'll make sure it doesn't happen again). Không đổ lỗi cho người khác.",
    "Báo tin xấu: báo trước bằng một câu đệm (I'm afraid I have some bad news) → nói thẳng tin xấu → lý do ngắn → đưa ra phương án khác.",
    "Với sếp người Hàn/Nhật: báo tin xấu sớm, kèm giải pháp. Giấu tin xấu đến phút cuối bị coi là lỗi nặng hơn chính tin xấu đó.",
    "Đừng nói \"Sorry, sorry\" liên tục. Một lần xin lỗi rõ ràng kèm giải pháp tạo cảm giác chuyên nghiệp hơn."
  ],
  viet: {
    de: "Viết email xin lỗi một nhân viên vì phiếu lương bị sai, nói rõ cách sửa và ngày trả phần còn thiếu.",
    mau: "Dear Hai,\nI'm sorry for the mistake in your November payslip. Your overtime was calculated as 12 hours instead of 20 hours. We have corrected it, and the missing amount of 960,000 VND will be transferred to your account on Friday, December 18.\nI apologize for the inconvenience, and I will make sure this does not happen again.\nBest regards,\nLinh – HR Department"
  }
}
);
