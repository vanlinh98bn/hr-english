// NHÁNH GIAO TIẾP HẰNG NGÀY VÀ HỌP HÀNH (bài C6–C10): họp hành và làm việc với sếp nước ngoài.
// Cấu trúc giống giao-tiep-1.js.
window.BAI = window.BAI || [];
BAI.push(
{
  id: "c06", nhom: "gt", tuan: 7,
  ten: "Giving updates in meetings",
  tenVi: "Báo cáo tiến độ trong cuộc họp",
  mucTieu: "Báo cáo việc của mình trong họp giao ban 1–2 phút: đã xong gì, đang làm gì, vướng gì, cần hỗ trợ gì.",
  tu: [
    ["update", "cập nhật; thông tin cập nhật", "Here's a quick update on recruitment."],
    ["progress", "tiến độ", "We are making good progress."],
    ["on track", "đúng tiến độ", "The project is on track."],
    ["behind schedule", "chậm tiến độ", "We are two days behind schedule."],
    ["ahead of schedule", "vượt tiến độ", "Training is ahead of schedule."],
    ["so far", "tính đến giờ", "So far, we have hired 12 workers."],
    ["complete", "hoàn thành", "We have completed the safety training."],
    ["in progress", "đang thực hiện", "The contract review is still in progress."],
    ["issue", "vấn đề", "There is one issue with the shuttle bus."],
    ["challenge", "khó khăn, thách thức", "Our main challenge is the high turnover."],
    ["next step", "bước tiếp theo", "The next step is to sign the contracts."],
    ["support", "hỗ trợ", "I need your support with the budget."],
    ["figure", "số liệu", "Let me share some figures."],
    ["compared to", "so với", "Turnover is 4%, compared to 6% last month."],
    ["increase", "tăng; sự tăng", "There was an increase in absenteeism."],
    ["decrease", "giảm; sự giảm", "Overtime hours decreased by 10%."],
    ["deadline", "hạn chót", "The deadline is next Monday."],
    ["That's all from me.", "Phần của tôi chỉ có vậy.", "That's all from me. Any questions?"]
  ],
  cau: [
    ["Here's a quick [update] on recruitment.", "Sau đây là cập nhật nhanh về tuyển dụng."],
    ["So [far], we have hired 35 of the 50 workers.", "Tính đến giờ, chúng ta đã tuyển 35/50 công nhân."],
    ["We are on [track] to finish by the end of the month.", "Chúng ta đang đúng tiến độ để xong trước cuối tháng."],
    ["We have [completed] the fire safety training.", "Chúng ta đã hoàn thành đào tạo an toàn PCCC."],
    ["The contract review is still in [progress].", "Việc rà soát hợp đồng vẫn đang thực hiện."],
    ["We are three days [behind] schedule because of the holiday.", "Chúng ta chậm ba ngày do kỳ nghỉ lễ."],
    ["Turnover was 4% this month, [compared] to 6% last month.", "Tỷ lệ nghỉ việc tháng này 4%, so với 6% tháng trước."],
    ["There is one [issue] I'd like to raise.", "Có một vấn đề tôi muốn nêu ra."],
    ["Our main [challenge] is finding skilled technicians.", "Khó khăn chính là tìm kỹ thuật viên có tay nghề."],
    ["The next [step] is to send the offer letters.", "Bước tiếp theo là gửi thư mời làm việc."],
    ["I need your [support] to approve the extra budget.", "Tôi cần anh chị hỗ trợ duyệt thêm ngân sách."],
    ["That's all from me. Any [questions]?", "Phần của tôi chỉ có vậy. Có câu hỏi nào không ạ?"]
  ],
  hoiThoai: [
    { boiCanh: "Họp giao ban sáng thứ Hai. Bạn báo cáo tuyển dụng cho đơn hàng mới.", loi: [
      ["Mr. Park", "Linh, can you give us an update on recruitment?", "Linh, em cập nhật về tuyển dụng nhé?"],
      ["Linh", "Sure. Here's a quick update. So far, we have hired 35 of the 50 operators.", "Vâng. Em cập nhật nhanh. Đến giờ mình đã tuyển 35/50 công nhân vận hành."],
      ["Linh", "We are on track to finish by December 20.", "Mình đang đúng tiến độ để xong trước ngày 23/12."],
      ["Mr. Park", "Good. Any issues?", "Tốt. Có vấn đề gì không?"],
      ["Linh", "Yes, one issue. Many candidates live far away, and our shuttle bus doesn't go to their area.", "Có một vấn đề ạ. Nhiều ứng viên ở xa, mà xe đưa đón không đi qua khu đó."],
      ["Mr. Park", "What do you suggest?", "Em đề xuất gì?"],
      ["Linh", "We could add one more bus route to Yen Phong. I need your support to approve the cost.", "Mình có thể thêm một tuyến xe đi Yên Phong. Em cần anh hỗ trợ duyệt chi phí."],
      ["Mr. Park", "Send me the cost estimate today.", "Gửi tôi dự toán chi phí hôm nay."],
      ["Linh", "Will do. That's all from me.", "Vâng ạ. Phần của em chỉ có vậy."]
    ]},
    { boiCanh: "Họp tháng với Tổng giám đốc. Bạn báo cáo số liệu nhân sự.", loi: [
      ["Ms. Emma", "Let's move on to HR. Linh?", "Chuyển sang phần nhân sự. Linh?"],
      ["Linh", "Thank you. Let me share some figures for November.", "Cảm ơn chị. Em xin chia sẻ một số số liệu tháng 11."],
      ["Linh", "Total headcount is 812. We hired 46 people and 31 people left.", "Tổng nhân sự là 812. Mình tuyển 46 người và có 31 người nghỉ."],
      ["Linh", "Turnover was 3.8%, compared to 5.2% in October. That's a good improvement.", "Tỷ lệ nghỉ việc là 3,8%, so với 5,2% tháng 10. Cải thiện tốt ạ."],
      ["Ms. Emma", "Great. What made the difference?", "Tuyệt. Nhờ đâu vậy?"],
      ["Linh", "I think the new attendance bonus helped. Also, we improved the canteen food.", "Em nghĩ thưởng chuyên cần mới đã có tác dụng. Ngoài ra mình cải thiện bữa ăn ca."],
      ["Ms. Emma", "And overtime?", "Còn tăng ca thì sao?"],
      ["Linh", "Overtime decreased by 12%. Everyone is under the legal limit of 40 hours a month.", "Tăng ca giảm 12%. Tất cả đều dưới giới hạn luật 40 giờ/tháng."],
      ["Ms. Emma", "Excellent. Thank you, Linh.", "Rất tốt. Cảm ơn Linh."]
    ]},
    { boiCanh: "Bạn phải báo cáo một việc bị chậm tiến độ.", loi: [
      ["Mr. Sato", "How is the labor contract renewal going?", "Việc gia hạn hợp đồng lao động thế nào rồi?"],
      ["Linh", "I'm afraid we are a little behind schedule.", "Em e là mình đang chậm tiến độ một chút."],
      ["Linh", "We have completed 120 of the 180 contracts. The rest are still in progress.", "Mình đã xong 120/180 hợp đồng. Số còn lại đang làm."],
      ["Mr. Sato", "Why the delay?", "Sao lại chậm?"],
      ["Linh", "Some managers haven't sent their performance reviews yet. We need them before renewal.", "Một số quản lý chưa gửi đánh giá năng lực. Mình cần có đánh giá trước khi gia hạn."],
      ["Mr. Sato", "Which departments?", "Những phòng nào?"],
      ["Linh", "Production and Warehouse. Could you remind them in today's meeting?", "Sản xuất và Kho ạ. Anh nhắc họ trong cuộc họp hôm nay được không?"],
      ["Mr. Sato", "OK. I'll tell them to send everything by Wednesday.", "Được. Tôi sẽ bảo họ gửi hết trước thứ Tư."],
      ["Linh", "Thank you. Then we can finish all contracts by Friday.", "Cảm ơn anh. Như vậy mình xong hết hợp đồng trước thứ Sáu."]
    ]}
  ],
  ghiChu: [
    "Khung báo cáo 4 câu: Done (đã xong) → In progress (đang làm) → Issue (vướng mắc) → Need (cần hỗ trợ gì). Tập trước ở nhà, đọc to 2–3 lần trước buổi họp.",
    "Đã xong dùng hiện tại hoàn thành: We have hired / We have completed. Đang làm: We are + V-ing / still in progress.",
    "Luôn có con số: \"35 of the 50\", \"3.8% compared to 5.2%\". Người nước ngoài nhớ số liệu hơn nhớ lời giải thích dài.",
    "Đọc số thập phân: 3.8% = three point eight percent. Số lớn: 812 = eight hundred and twelve."
  ],
  viet: {
    de: "Viết báo cáo tiến độ tuần (4–5 gạch đầu dòng) theo khung: đã xong, đang làm, vướng mắc, cần hỗ trợ.",
    mau: "Weekly HR update (Dec 7–11)\n- Done: Hired 12 operators for Line 3. Completed fire safety training for 150 workers.\n- In progress: Labor contract renewal (120/180 contracts done).\n- Issue: Production and Warehouse haven't sent performance reviews.\n- Support needed: Please remind managers to send reviews by Wednesday.\n- Next week: Year-end party preparation."
  }
},
{
  id: "c07", nhom: "gt", tuan: 8,
  ten: "Giving opinions, agreeing and disagreeing",
  tenVi: "Nêu ý kiến, đồng ý và phản đối lịch sự",
  mucTieu: "Phát biểu ý kiến trong cuộc họp, đồng ý, phản đối nhẹ nhàng và đưa ra đề xuất mà không làm mất lòng ai.",
  tu: [
    ["In my opinion, ...", "Theo ý kiến của tôi, ...", "In my opinion, we should hire more interns."],
    ["I think / I feel ...", "Tôi nghĩ / Tôi cảm thấy ...", "I feel the deadline is too short."],
    ["I agree.", "Tôi đồng ý.", "I agree with you."],
    ["Exactly.", "Chính xác.", "Exactly. That's my point."],
    ["That's a good point.", "Ý đó hay đấy.", "That's a good point, Mai."],
    ["I see your point, but ...", "Tôi hiểu ý anh, nhưng ...", "I see your point, but the budget is limited."],
    ["I'm not sure about that.", "Tôi không chắc lắm về điều đó.", "I'm not sure about that. It may be too expensive."],
    ["I'm afraid I disagree.", "Tôi e là tôi không đồng ý.", "I'm afraid I disagree. The workers prefer cash."],
    ["suggest", "đề xuất, gợi ý", "I suggest we start the training in January."],
    ["How about ...?", "Hay là ...?", "How about a survey first?"],
    ["Why don't we ...?", "Sao chúng ta không ...?", "Why don't we ask the line leaders?"],
    ["option", "phương án", "We have two options."],
    ["pros and cons", "ưu và nhược điểm", "Let's look at the pros and cons."],
    ["advantage", "lợi thế, ưu điểm", "The main advantage is the lower cost."],
    ["disadvantage", "nhược điểm", "The disadvantage is that it takes more time."],
    ["concern", "mối lo ngại", "My only concern is the cost."],
    ["compromise", "thỏa hiệp, phương án dung hòa", "Maybe we can find a compromise."],
    ["Can I add something?", "Tôi bổ sung một ý được không?", "Sorry, can I add something?"]
  ],
  cau: [
    ["In my [opinion], we should increase the attendance bonus.", "Theo tôi, chúng ta nên tăng thưởng chuyên cần."],
    ["I [agree] with Mai. The survey is a good idea.", "Tôi đồng ý với chị Mai. Khảo sát là ý hay."],
    ["That's a good [point].", "Ý đó hay đấy."],
    ["I see your point, [but] the budget is limited.", "Tôi hiểu ý anh, nhưng ngân sách có hạn."],
    ["I'm not [sure] that's the best option.", "Tôi không chắc đó là phương án tốt nhất."],
    ["My only [concern] is the cost.", "Tôi chỉ lo về chi phí."],
    ["I [suggest] we try it in one department first.", "Tôi đề xuất mình thử ở một bộ phận trước."],
    ["[How] about doing a survey before we decide?", "Hay là làm khảo sát trước khi quyết định?"],
    ["Why don't we [ask] the workers what they want?", "Sao mình không hỏi công nhân xem họ muốn gì?"],
    ["The main [advantage] is that workers get the money faster.", "Ưu điểm chính là công nhân nhận tiền nhanh hơn."],
    ["Sorry to [interrupt], but can I add something?", "Xin lỗi cắt ngang, tôi bổ sung một ý được không?"],
    ["Maybe we can find a [compromise].", "Có lẽ chúng ta tìm được phương án dung hòa."]
  ],
  hoiThoai: [
    { boiCanh: "Họp bàn cách giảm tỷ lệ nghỉ việc. Bạn đưa ra ý kiến.", loi: [
      ["Mr. Park", "Turnover is still high after Tet. Any ideas?", "Tỷ lệ nghỉ việc sau Tết vẫn cao. Có ý tưởng gì không?"],
      ["Mr. Long", "I think we should increase the basic salary.", "Tôi nghĩ nên tăng lương cơ bản."],
      ["Linh", "I see your point, but that would cost a lot for 800 workers.", "Em hiểu ý anh, nhưng như vậy tốn rất nhiều cho 800 công nhân."],
      ["Mr. Park", "What do you suggest, Linh?", "Em đề xuất gì, Linh?"],
      ["Linh", "In my opinion, a return-after-Tet bonus is better. For example, 500,000 VND for workers who come back on time.", "Theo em, thưởng quay lại sau Tết tốt hơn. Ví dụ 500.000 đồng cho công nhân quay lại đúng hạn."],
      ["Linh", "The main advantage is that it costs less, and it targets the exact problem.", "Ưu điểm chính là tốn ít hơn, và nhắm đúng vấn đề."],
      ["Mr. Long", "That's a good point. I agree.", "Ý đó hay. Tôi đồng ý."],
      ["Mr. Park", "OK. Linh, please calculate the total cost and send it to me.", "Được. Linh tính tổng chi phí gửi tôi nhé."]
    ]},
    { boiCanh: "Đồng nghiệp đề xuất bỏ xe đưa đón để tiết kiệm. Bạn phản đối lịch sự.", loi: [
      ["Mr. Duc", "We can save a lot of money if we stop the shuttle bus.", "Mình có thể tiết kiệm nhiều tiền nếu bỏ xe đưa đón."],
      ["Linh", "I'm not sure about that. About 300 workers use the bus every day.", "Em không chắc lắm. Khoảng 300 công nhân đi xe mỗi ngày."],
      ["Mr. Duc", "They can use motorbikes.", "Họ có thể đi xe máy."],
      ["Linh", "I'm afraid I disagree. Many of them are young and don't have motorbikes. We may lose them to other factories.", "Em e là em không đồng ý. Nhiều bạn còn trẻ, chưa có xe máy. Mình có thể mất họ vào tay các nhà máy khác."],
      ["Ms. Emma", "Linh has a point. Is there a compromise?", "Linh nói có lý. Có phương án dung hòa không?"],
      ["Linh", "How about reducing the routes? Two routes have very few passengers. We could cancel only those two.", "Hay là giảm số tuyến? Có hai tuyến rất ít người đi. Mình chỉ hủy hai tuyến đó."],
      ["Mr. Duc", "That could work. It still saves about 30%.", "Có thể được. Vẫn tiết kiệm khoảng 30%."],
      ["Ms. Emma", "Good. Let's go with that option.", "Tốt. Chọn phương án đó."]
    ]},
    { boiCanh: "Bạn muốn chen vào để bổ sung ý trong một cuộc họp đông người.", loi: [
      ["Ms. Hoa", "... so the year-end party will be at the factory canteen, like last year.", "... nên tiệc cuối năm sẽ tổ chức ở căng tin nhà máy như năm ngoái."],
      ["Linh", "Sorry to interrupt, but can I add something?", "Xin lỗi cắt ngang, em bổ sung một ý được không?"],
      ["Ms. Hoa", "Sure, go ahead.", "Được, em nói đi."],
      ["Linh", "Last year, many workers said the canteen was too hot and crowded.", "Năm ngoái nhiều công nhân nói căng tin quá nóng và chật."],
      ["Linh", "Why don't we ask the workers first? We can do a quick survey on Zalo.", "Sao mình không hỏi công nhân trước? Mình làm khảo sát nhanh trên Zalo."],
      ["Ms. Hoa", "That's a good idea. But we don't have much time.", "Ý hay đấy. Nhưng mình không còn nhiều thời gian."],
      ["Linh", "The survey only needs two days. I can prepare it today.", "Khảo sát chỉ cần hai ngày. Em có thể chuẩn bị ngay hôm nay."],
      ["Ms. Hoa", "OK, let's do it. Thanks, Linh.", "Được, làm vậy đi. Cảm ơn Linh."]
    ]}
  ],
  ghiChu: [
    "Phản đối lịch sự: luôn ghi nhận ý người kia trước (I see your point / That's a good point) rồi mới nói \"but ...\". Tránh nói thẳng \"You're wrong\" hoặc \"No\".",
    "Mỗi ý kiến nên có: ý kiến + lý do + ví dụ hoặc con số. Ví dụ: In my opinion, ... because ... For example, ...",
    "Văn hóa khác nhau: công ty Âu – Mỹ mong bạn lên tiếng trong họp; công ty Hàn/Nhật thường muốn bạn góp ý riêng với sếp trước, không phản đối sếp trước mặt nhiều người.",
    "Muốn nói chen: \"Sorry to interrupt, but ...\" hoặc giơ tay nhẹ rồi nói \"Can I add something?\"."
  ],
  viet: {
    de: "Viết tin nhắn ngắn gửi sếp nêu ý kiến của bạn về một đề xuất (đồng ý một phần, có lo ngại, đưa phương án).",
    mau: "Hi Mr. Park,\nAbout the idea to stop the shuttle bus: I see the point about saving costs, but I'm concerned that we may lose many young workers. How about cancelling only Route 4 and Route 6? They have fewer than 10 passengers a day. This would still save about 30% of the cost.\nBest regards,\nLinh"
  }
},
{
  id: "c08", nhom: "gt", tuan: 9,
  ten: "Online meetings on Teams and Zoom",
  tenVi: "Họp trực tuyến Teams/Zoom",
  mucTieu: "Tham gia họp online tự tin: vào họp, xử lý sự cố âm thanh, chia sẻ màn hình, xin phát biểu và kết thúc lịch sự.",
  tu: [
    ["join the meeting", "vào cuộc họp", "I'll join the meeting in two minutes."],
    ["mute / unmute", "tắt / bật mic", "Sorry, I was on mute."],
    ["You're on mute.", "Bạn đang tắt mic.", "Linh, I think you're on mute."],
    ["Can you hear me?", "Mọi người nghe tôi rõ không?", "Hello, can you hear me?"],
    ["break up", "(tiếng) bị ngắt quãng, rè", "Sorry, you're breaking up."],
    ["connection", "kết nối mạng", "My connection is unstable today."],
    ["freeze", "bị đơ (hình)", "Your screen froze for a moment."],
    ["turn on the camera", "bật camera", "Could everyone turn on their cameras?"],
    ["share my screen", "chia sẻ màn hình", "Let me share my screen."],
    ["Can you see my screen?", "Mọi người thấy màn hình của tôi không?", "Can you see my screen now?"],
    ["chat box", "khung chat", "I'll put the link in the chat box."],
    ["raise your hand", "giơ tay (xin phát biểu)", "Please raise your hand if you have a question."],
    ["drop off", "rời cuộc họp", "Sorry, I have to drop off at 3."],
    ["record", "ghi hình", "Is it OK if I record this meeting?"],
    ["background noise", "tiếng ồn xung quanh", "Sorry for the background noise."],
    ["echo", "tiếng vọng", "There's an echo. Could you mute when you're not speaking?"],
    ["meeting link", "đường link họp", "I'll send you the meeting link."],
    ["Go ahead.", "Mời anh/chị nói.", "Sorry, you go ahead."]
  ],
  cau: [
    ["Hello everyone. Can you [hear] me?", "Chào mọi người. Mọi người nghe tôi rõ không?"],
    ["Sorry, I was on [mute].", "Xin lỗi, tôi đang tắt mic."],
    ["Sorry, you're breaking [up]. Could you say that again?", "Xin lỗi, tiếng anh bị rè. Anh nói lại được không?"],
    ["My [connection] is unstable. I'll turn off my camera.", "Mạng tôi không ổn định. Tôi sẽ tắt camera."],
    ["Let me [share] my screen.", "Để tôi chia sẻ màn hình."],
    ["Can you [see] my screen now?", "Bây giờ mọi người thấy màn hình của tôi chưa?"],
    ["I'll put the link in the [chat].", "Tôi sẽ để đường link trong khung chat."],
    ["Sorry, you go [ahead].", "Xin lỗi, mời anh nói trước."],
    ["Sorry for the background [noise]. I'm at the factory.", "Xin lỗi vì tiếng ồn. Tôi đang ở xưởng."],
    ["Is it OK if I [record] this meeting for the minutes?", "Tôi ghi hình cuộc họp để làm biên bản được không?"],
    ["I'm sorry, I have to [drop] off at 3 for an interview.", "Xin lỗi, 3 giờ tôi phải rời họp để phỏng vấn."],
    ["Thanks, everyone. Have a good [afternoon].", "Cảm ơn mọi người. Chúc buổi chiều tốt lành."]
  ],
  hoiThoai: [
    { boiCanh: "Đầu cuộc họp Teams với trụ sở ở Singapore, mic của bạn đang tắt.", loi: [
      ["Ms. Grace", "Good afternoon, everyone. Linh, are you there?", "Chào mọi người. Linh, bạn có đó không?"],
      ["Ms. Grace", "Linh, I think you're on mute.", "Linh, hình như bạn đang tắt mic."],
      ["Linh", "Sorry, I was on mute. Can you hear me now?", "Xin lỗi, em đang tắt mic. Giờ chị nghe rõ chưa ạ?"],
      ["Ms. Grace", "Yes, loud and clear. Can you turn on your camera?", "Rõ rồi. Bạn bật camera được không?"],
      ["Linh", "My connection is a bit unstable today. Is it OK if I keep the camera off?", "Hôm nay mạng em hơi chập chờn. Em tắt camera được không ạ?"],
      ["Ms. Grace", "No problem. Let's start.", "Không sao. Bắt đầu thôi."]
    ]},
    { boiCanh: "Bạn trình bày báo cáo nhân sự và chia sẻ màn hình.", loi: [
      ["Ms. Grace", "Linh, please go ahead with the HR report.", "Linh, mời bạn trình bày báo cáo nhân sự."],
      ["Linh", "Thank you. Let me share my screen. ... Can you see my screen?", "Cảm ơn chị. Để em chia sẻ màn hình. ... Mọi người thấy màn hình chưa ạ?"],
      ["Mr. Raj", "I can only see a black screen.", "Tôi chỉ thấy màn hình đen."],
      ["Linh", "Sorry, let me try again. ... How about now?", "Xin lỗi, để em thử lại. ... Bây giờ thì sao ạ?"],
      ["Mr. Raj", "Yes, now we can see the Excel file.", "Rồi, giờ thấy file Excel rồi."],
      ["Linh", "Great. This table shows our headcount by department.", "Tốt quá. Bảng này cho thấy số nhân sự theo phòng ban."],
      ["Mr. Raj", "Sorry, could you zoom in a little? The numbers are too small.", "Xin lỗi, bạn phóng to một chút được không? Số nhỏ quá."],
      ["Linh", "Sure. Is that better?", "Vâng. Như vậy rõ hơn chưa ạ?"],
      ["Mr. Raj", "Perfect, thank you.", "Hoàn hảo, cảm ơn."]
    ]},
    { boiCanh: "Hai người nói cùng lúc, sau đó tiếng bị rè, và bạn phải rời họp sớm.", loi: [
      ["Linh", "I think we should ...", "Em nghĩ mình nên ..."],
      ["Mr. Raj", "Maybe we can ...", "Có lẽ mình có thể ..."],
      ["Linh", "Sorry, you go ahead.", "Xin lỗi, mời anh nói trước."],
      ["Mr. Raj", "Thanks. Maybe we can move the training to ... next ... online ...", "Cảm ơn. Có lẽ mình chuyển buổi đào tạo sang ... tuần ... online ..."],
      ["Linh", "Sorry, Raj, you're breaking up. Could you say that again?", "Xin lỗi anh Raj, tiếng anh bị rè. Anh nói lại được không?"],
      ["Mr. Raj", "Can you hear me now? I said we can move the training online next month.", "Giờ nghe rõ chưa? Tôi nói mình có thể chuyển đào tạo sang online tháng sau."],
      ["Linh", "Yes, I can hear you now. That's a good idea. I'll put the training schedule in the chat.", "Rõ rồi ạ. Ý hay đấy. Em sẽ để lịch đào tạo trong khung chat."],
      ["Linh", "Also, I'm sorry, but I have to drop off at 3 for an interview.", "Ngoài ra, xin lỗi, 3 giờ em phải rời họp để phỏng vấn."],
      ["Ms. Grace", "No problem. We'll send you the minutes.", "Không sao. Chúng tôi sẽ gửi biên bản cho bạn."],
      ["Linh", "Thank you. Have a good afternoon, everyone.", "Cảm ơn chị. Chúc mọi người buổi chiều tốt lành."]
    ]}
  ],
  ghiChu: [
    "Trước giờ họp 5 phút: thử mic, loa, camera; tắt thông báo Zalo; mở sẵn file cần chia sẻ. Vào họp đúng giờ hoặc sớm 1–2 phút.",
    "Không nói thì tắt mic (mute) để tránh tiếng vọng và tiếng ồn xưởng.",
    "Khi hai người nói cùng lúc: \"Sorry, you go ahead.\" Sau đó: \"Can I come back to my point?\" để nói tiếp ý của mình.",
    "Nghe không rõ trong họp online là chuyện rất bình thường. Cứ nói \"Sorry, you're breaking up\" thay vì im lặng gật đầu.",
    "Nếu sợ không theo kịp, có thể bật phụ đề tự động (Live captions) trên Teams/Zoom."
  ],
  viet: {
    de: "Viết tin nhắn mời họp online gửi các trưởng bộ phận: mục đích, thời gian, đường link, việc cần chuẩn bị.",
    mau: "Hi all,\nI'd like to invite you to an online meeting about the 2027 training plan.\nTime: Thursday, Dec 17, 2:00–2:45 p.m.\nLink: (Teams link)\nPlease prepare a list of training needs for your team. If you can't join, please let me know before Wednesday.\nThanks,\nLinh"
  }
},
{
  id: "c09", nhom: "gt", tuan: 10,
  ten: "Running a meeting and taking minutes",
  tenVi: "Chủ trì cuộc họp nhỏ và ghi biên bản",
  mucTieu: "Mở đầu, điều phối, tóm tắt và kết thúc một cuộc họp 30 phút; phân công việc và gửi biên bản sau họp.",
  tu: [
    ["agenda", "chương trình họp", "Let's look at the agenda."],
    ["purpose", "mục đích", "The purpose of this meeting is to plan the year-end party."],
    ["item", "mục (trong chương trình)", "Let's move on to the next item."],
    ["move on", "chuyển sang", "Shall we move on?"],
    ["get back to", "quay lại (chủ đề)", "Let's get back to the main topic."],
    ["run out of time", "hết thời gian", "We're running out of time."],
    ["sum up", "tóm tắt", "Let me sum up what we've decided."],
    ["decide / decision", "quyết định", "We decided to hold the party on January 23."],
    ["action item", "việc cần làm (sau họp)", "Let's go through the action items."],
    ["be in charge of", "phụ trách", "Hoa will be in charge of the venue."],
    ["follow up", "theo dõi, làm tiếp", "I'll follow up with the restaurant."],
    ["minutes", "biên bản cuộc họp", "I'll send the minutes this afternoon."],
    ["attendee", "người tham dự", "There were six attendees."],
    ["absent", "vắng mặt", "Mr. Duc was absent today."],
    ["schedule", "lên lịch; lịch", "Let's schedule the next meeting."],
    ["by + ngày", "trước ngày", "Please send it to me by Friday."],
    ["Does everyone agree?", "Mọi người đồng ý chứ?", "Does everyone agree with this plan?"],
    ["Thank you all for coming.", "Cảm ơn mọi người đã tham dự.", "Thank you all for coming. See you next week."]
  ],
  cau: [
    ["Thank you all for [coming]. Let's get started.", "Cảm ơn mọi người đã đến. Chúng ta bắt đầu nhé."],
    ["The [purpose] of this meeting is to plan the year-end party.", "Mục đích cuộc họp này là lên kế hoạch tiệc cuối năm."],
    ["We have three items on the [agenda].", "Chương trình họp có ba mục."],
    ["Let's [move] on to the next item: the budget.", "Chuyển sang mục tiếp theo: ngân sách."],
    ["Sorry, let's get [back] to the main topic.", "Xin lỗi, mình quay lại chủ đề chính nhé."],
    ["We're running out of [time], so let's decide quickly.", "Sắp hết giờ rồi, mình quyết nhanh nhé."],
    ["Mai, what do you [think]?", "Chị Mai, chị nghĩ sao?"],
    ["Let me [sum] up what we've decided.", "Để tôi tóm tắt những gì đã quyết định."],
    ["Hoa will be in [charge] of booking the restaurant.", "Hoa sẽ phụ trách đặt nhà hàng."],
    ["Does [everyone] agree?", "Mọi người đồng ý chứ?"],
    ["I'll send the [minutes] this afternoon.", "Chiều nay tôi sẽ gửi biên bản."],
    ["Let's [schedule] a follow-up meeting next Tuesday.", "Mình hẹn họp tiếp vào thứ Ba tuần sau."]
  ],
  hoiThoai: [
    { boiCanh: "Bạn chủ trì cuộc họp ban tổ chức tiệc cuối năm: mở đầu và giới thiệu chương trình.", loi: [
      ["Linh", "Good morning, everyone. Thank you all for coming. Let's get started.", "Chào buổi sáng mọi người. Cảm ơn mọi người đã đến. Chúng ta bắt đầu nhé."],
      ["Linh", "The purpose of this meeting is to plan the year-end party. We have 30 minutes.", "Mục đích cuộc họp là lên kế hoạch tiệc cuối năm. Mình có 30 phút."],
      ["Linh", "There are three items on the agenda: the date, the venue and the budget.", "Chương trình có ba mục: ngày tổ chức, địa điểm và ngân sách."],
      ["Linh", "First, the date. Hoa, what do you think?", "Đầu tiên là ngày. Hoa, em nghĩ sao?"],
      ["Ms. Hoa", "I suggest Saturday, January 23. Most workers don't work that day.", "Em đề xuất thứ Bảy 23/1. Hầu hết công nhân không làm hôm đó."],
      ["Linh", "Sounds good. Does everyone agree?", "Nghe hợp lý. Mọi người đồng ý chứ?"],
      ["Mr. Long", "Yes, that works for Production.", "Có, bên Sản xuất được."],
      ["Linh", "Great. So the date is January 23. Let's move on to the next item: the venue.", "Tốt. Vậy chốt ngày 23/1. Chuyển sang mục tiếp: địa điểm."]
    ]},
    { boiCanh: "Cuộc họp bị lạc đề và sắp hết giờ. Bạn kéo mọi người về chủ đề chính.", loi: [
      ["Mr. Long", "... and last year the music was too loud. Also, the lucky draw prizes were too small ...", "... năm ngoái nhạc to quá. Rồi giải bốc thăm thì nhỏ quá ..."],
      ["Ms. Mai", "Yes, and the photographer was late ...", "Đúng, rồi thợ ảnh đến muộn ..."],
      ["Linh", "Those are good points. Let's discuss them in the next meeting.", "Đều là ý hay. Mình bàn mấy việc đó ở buổi họp sau nhé."],
      ["Linh", "Sorry, but let's get back to the budget. We're running out of time.", "Xin lỗi, mình quay lại phần ngân sách. Sắp hết giờ rồi."],
      ["Ms. Mai", "OK. The budget is 300,000 VND per person.", "Được. Ngân sách là 300.000 đồng/người."],
      ["Linh", "For 800 people, that's 240 million VND in total. Mr. Long, is that enough?", "800 người là tổng 240 triệu đồng. Anh Long, như vậy đủ không?"],
      ["Mr. Long", "I think it's enough if we use the factory yard.", "Tôi nghĩ đủ nếu mình làm ở sân nhà máy."],
      ["Linh", "OK. Let's go with 240 million and the factory yard.", "Được. Chốt 240 triệu và tổ chức ở sân nhà máy."]
    ]},
    { boiCanh: "Cuối buổi họp: bạn tóm tắt, phân công và hẹn họp tiếp.", loi: [
      ["Linh", "Let me sum up what we've decided.", "Để em tóm tắt những gì đã quyết định."],
      ["Linh", "The party will be on Saturday, January 23, in the factory yard. The budget is 240 million VND.", "Tiệc tổ chức thứ Bảy 23/1 ở sân nhà máy. Ngân sách 240 triệu đồng."],
      ["Linh", "Now, the action items. Hoa will be in charge of the food and the stage. Can you send me three quotes by Friday?", "Giờ là phân công. Hoa phụ trách đồ ăn và sân khấu. Em gửi chị ba báo giá trước thứ Sáu được không?"],
      ["Ms. Hoa", "Sure, no problem.", "Vâng, không vấn đề gì."],
      ["Linh", "Mr. Long, could you find ten volunteers from Production?", "Anh Long, anh tìm giúp 10 tình nguyện viên từ bộ phận Sản xuất được không?"],
      ["Mr. Long", "OK. I'll send you the list next week.", "Được. Tuần sau tôi gửi danh sách."],
      ["Linh", "And I'll follow up with the budget approval. I'll send the minutes this afternoon.", "Còn em sẽ theo việc duyệt ngân sách. Chiều nay em gửi biên bản."],
      ["Linh", "Let's meet again next Tuesday at 9. Thank you all for coming.", "Mình họp lại thứ Ba tuần sau lúc 9 giờ. Cảm ơn mọi người đã tham dự."]
    ]}
  ],
  ghiChu: [
    "Khung chủ trì 5 bước: cảm ơn + mục đích → chương trình (agenda) → từng mục, hỏi ý kiến từng người → tóm tắt quyết định → phân công (ai – làm gì – trước khi nào) và hẹn họp tiếp.",
    "Gửi agenda trước buổi họp 1 ngày. Người nước ngoài rất coi trọng việc họp có mục đích và đúng giờ.",
    "Kéo cuộc họp về chủ đề một cách lịch sự: ghi nhận ý (Those are good points) → hẹn bàn sau → \"let's get back to ...\".",
    "Biên bản (minutes) chỉ cần: ngày, người dự, quyết định, việc cần làm (Action – Owner – Deadline). Gửi trong ngày."
  ],
  viet: {
    de: "Viết biên bản ngắn (meeting minutes) cho cuộc họp tiệc cuối năm ở trên: người dự, quyết định, bảng việc cần làm.",
    mau: "Meeting minutes – Year-end party planning\nDate: Dec 11, 2026, 9:00–9:30\nAttendees: Linh (HR), Hoa (Admin), Mai (Accounting), Long (Production)\n\nDecisions:\n- Date: Saturday, January 23, 2027\n- Venue: factory yard\n- Budget: 240 million VND (300,000 VND/person)\n\nAction items:\n- Send 3 quotes for food and stage – Hoa – by Dec 18\n- Find 10 volunteers – Long – by Dec 18\n- Get budget approval – Linh – by Dec 18\n\nNext meeting: Tuesday, Dec 22, 9:00"
  }
},
{
  id: "c10", nhom: "gt", tuan: 11,
  ten: "Working with a foreign manager",
  tenVi: "Làm việc với sếp nước ngoài: báo cáo, xin ý kiến, xin dời hạn",
  mucTieu: "Báo cáo ngắn gọn cho sếp, xin ý kiến khi chưa chắc, xin dời hạn và nói \"không\" có lý do mà vẫn giữ được thiện cảm.",
  tu: [
    ["report to", "báo cáo cho", "I report directly to the General Director."],
    ["brief", "ngắn gọn; báo cáo vắn tắt", "Let me give you a brief summary."],
    ["in short", "nói tóm lại", "In short, we need two more weeks."],
    ["get your approval", "xin anh/chị phê duyệt", "I'd like to get your approval for this plan."],
    ["advice", "lời khuyên, ý kiến", "I'd like your advice on this case."],
    ["How would you like me to ...?", "Anh muốn tôi ... thế nào?", "How would you like me to handle this?"],
    ["priority", "việc ưu tiên", "Which task is the priority?"],
    ["prioritize", "ưu tiên", "Could you help me prioritize these tasks?"],
    ["workload", "khối lượng công việc", "My workload is very heavy this week."],
    ["extend the deadline", "gia hạn, dời hạn", "Could we extend the deadline to Monday?"],
    ["realistic", "thực tế, khả thi", "I don't think Friday is realistic."],
    ["at the same time", "cùng lúc", "I can't do both at the same time."],
    ["feedback", "góp ý, nhận xét", "Thank you for your feedback."],
    ["keep you posted", "cập nhật cho anh/chị thường xuyên", "I'll keep you posted."],
    ["escalate", "báo lên cấp cao hơn", "Should I escalate this to the head office?"],
    ["policy", "chính sách, quy định", "According to company policy, ..."],
    ["labor law", "luật lao động", "This is not allowed under Vietnamese labor law."],
    ["noted", "đã ghi nhận", "Noted. I'll fix it today."]
  ],
  cau: [
    ["Do you have five minutes? I'd like to give you a [brief] update.", "Anh có 5 phút không? Em muốn báo cáo nhanh."],
    ["In [short], everything is on track except the bus contract.", "Tóm lại, mọi việc đúng tiến độ trừ hợp đồng xe đưa đón."],
    ["I'd like your [advice] on a difficult case.", "Em muốn xin ý kiến anh về một trường hợp khó."],
    ["How would you like me to [handle] this?", "Anh muốn em xử lý việc này thế nào?"],
    ["I have three urgent tasks. Which one is the [priority]?", "Em có ba việc gấp. Việc nào ưu tiên trước ạ?"],
    ["My [workload] is very heavy this week because of payroll.", "Tuần này khối lượng việc của em rất nhiều vì làm lương."],
    ["Could we [extend] the deadline to Monday?", "Mình dời hạn sang thứ Hai được không ạ?"],
    ["I don't think Friday is [realistic], but I can finish by Monday.", "Em nghĩ thứ Sáu không khả thi, nhưng em có thể xong trước thứ Hai."],
    ["I understand, but this is not allowed under Vietnamese labor [law].", "Em hiểu, nhưng việc này không được phép theo luật lao động Việt Nam."],
    ["Instead, we could [offer] a voluntary overtime plan.", "Thay vào đó, mình có thể đưa ra phương án tăng ca tự nguyện."],
    ["Thank you for your [feedback]. I'll change it today.", "Cảm ơn anh đã góp ý. Hôm nay em sẽ sửa."],
    ["I'll keep you [posted].", "Em sẽ cập nhật cho anh thường xuyên."]
  ],
  hoiThoai: [
    { boiCanh: "Sếp giao thêm việc gấp khi bạn đang làm lương. Bạn xin sắp xếp ưu tiên.", loi: [
      ["Mr. Park", "Linh, I need the training plan for 2027 by Friday.", "Linh, tôi cần kế hoạch đào tạo 2027 trước thứ Sáu."],
      ["Linh", "I understand. But this week I also have payroll and the social insurance report.", "Em hiểu ạ. Nhưng tuần này em còn làm lương và báo cáo BHXH."],
      ["Linh", "I don't think I can do all three well at the same time. Which one is the priority?", "Em nghĩ không thể làm tốt cả ba cùng lúc. Việc nào ưu tiên trước ạ?"],
      ["Mr. Park", "Payroll is the priority. Workers must get paid on time.", "Lương là ưu tiên. Công nhân phải được trả lương đúng hạn."],
      ["Linh", "Then could we extend the deadline for the training plan to next Wednesday?", "Vậy mình dời hạn kế hoạch đào tạo sang thứ Tư tuần sau được không ạ?"],
      ["Mr. Park", "Hmm. Can you send me a draft on Monday?", "Hừm. Thứ Hai em gửi bản nháp được không?"],
      ["Linh", "Yes, I can send a draft on Monday and the final version on Wednesday.", "Được ạ, thứ Hai em gửi bản nháp và thứ Tư gửi bản hoàn chỉnh."],
      ["Mr. Park", "OK. That works.", "Được. Vậy được."],
      ["Linh", "Thank you. I'll keep you posted.", "Cảm ơn anh. Em sẽ cập nhật cho anh."]
    ]},
    { boiCanh: "Sếp muốn công nhân tăng ca nhiều hơn mức luật cho phép. Bạn nói \"không\" có lý do.", loi: [
      ["Mr. Chen", "We have a big order. Workers need to do 60 hours of overtime this month.", "Mình có đơn hàng lớn. Công nhân cần tăng ca 60 giờ tháng này."],
      ["Linh", "I understand the order is important. But I'm afraid that's not allowed under Vietnamese labor law.", "Em hiểu đơn hàng rất quan trọng. Nhưng em e là việc đó không được phép theo luật lao động Việt Nam."],
      ["Mr. Chen", "What is the limit?", "Giới hạn là bao nhiêu?"],
      ["Linh", "The limit is 40 hours a month. If we break the law, the company can be fined.", "Giới hạn là 40 giờ/tháng. Nếu vi phạm, công ty có thể bị phạt."],
      ["Mr. Chen", "Then how can we finish the order?", "Vậy làm sao xong đơn hàng?"],
      ["Linh", "I have two suggestions. First, we can hire 30 seasonal workers through an agency.", "Em có hai đề xuất. Một là thuê 30 công nhân thời vụ qua công ty cung ứng."],
      ["Linh", "Second, we can move some workers from Line 1 to Line 3 for two weeks.", "Hai là điều chuyển một số công nhân từ Line 1 sang Line 3 trong hai tuần."],
      ["Mr. Chen", "OK. Send me the cost for both options today.", "Được. Gửi tôi chi phí của cả hai phương án hôm nay."],
      ["Linh", "Sure. I'll send it before 4 p.m.", "Vâng. Em gửi trước 4 giờ chiều."]
    ]},
    { boiCanh: "Bạn xin ý kiến sếp về một trường hợp kỷ luật khó, và nhận góp ý về báo cáo.", loi: [
      ["Linh", "Ms. Emma, do you have a minute? I'd like your advice on a difficult case.", "Chị Emma, chị có rảnh một phút không? Em muốn xin ý kiến chị về một trường hợp khó."],
      ["Ms. Emma", "Sure. What is it?", "Được. Chuyện gì vậy?"],
      ["Linh", "A team leader was absent for four days without notice. But his father was in hospital.", "Một tổ trưởng nghỉ bốn ngày không báo. Nhưng bố anh ấy nằm viện."],
      ["Linh", "According to our policy, this is a serious violation. How would you like me to handle this?", "Theo quy định, đây là vi phạm nghiêm trọng. Chị muốn em xử lý thế nào ạ?"],
      ["Ms. Emma", "Did he have any proof?", "Anh ấy có giấy tờ chứng minh không?"],
      ["Linh", "Yes, he brought the hospital papers this morning.", "Có ạ, sáng nay anh ấy mang giấy viện đến."],
      ["Ms. Emma", "Then give him a verbal warning, and change the four days to unpaid leave.", "Vậy nhắc nhở bằng miệng, và chuyển bốn ngày đó thành nghỉ không lương."],
      ["Linh", "Noted. Also, did you have any feedback on my headcount report?", "Em ghi nhận. Ngoài ra, chị có góp ý gì về báo cáo nhân sự của em không ạ?"],
      ["Ms. Emma", "It's good, but please add a chart. It's easier to read.", "Tốt, nhưng thêm một biểu đồ nhé. Dễ đọc hơn."],
      ["Linh", "Thank you for your feedback. I'll add it today.", "Cảm ơn chị đã góp ý. Hôm nay em sẽ thêm."]
    ]}
  ],
  ghiChu: [
    "Báo cáo sếp: nói kết luận trước (In short, ...), chi tiết sau. Sếp nước ngoài thường chỉ cần 3 câu: tình hình – vấn đề – em đề xuất gì.",
    "Đừng chỉ mang vấn đề đến; hãy mang cả 1–2 phương án. \"I have two suggestions\" giúp bạn trông chuyên nghiệp hơn rất nhiều.",
    "Nói \"không\" với sếp: thể hiện đã hiểu (I understand ...) → lý do khách quan (luật, quy định, thời gian) → phương án thay thế. Không nói \"I can't\" rồi dừng.",
    "Xin dời hạn sớm, đừng đợi đến hôm cuối. Đưa ra hạn mới cụ thể, hoặc đề nghị gửi bản nháp trước.",
    "\"Noted\" là cách trả lời ngắn, chuyên nghiệp khi nhận chỉ đạo qua chat; thêm hành động: \"Noted. I'll fix it today.\""
  ],
  viet: {
    de: "Viết email cho sếp xin dời hạn nộp một báo cáo: lý do, hạn mới, và đề nghị gửi bản nháp trước.",
    mau: "Hi Mr. Park,\nI'm working on the 2027 training plan, but this week I also need to finish payroll and the social insurance report.\nTo make sure the plan is complete and accurate, could we extend the deadline to next Wednesday, December 16? I can send you a draft on Monday so you can give feedback early.\nPlease let me know if this works for you.\nBest regards,\nLinh"
  }
}
);
