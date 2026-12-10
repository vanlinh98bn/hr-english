// NGÂN HÀNG CÂU HỎI PHỎNG VẤN – câu trả lời mẫu viết theo CV của Linh (HR & Admin, gần 5 năm kinh nghiệm).
//   hoi / hoiVi: câu hỏi
//   tra / traVi: câu trả lời mẫu (tiếng Anh đơn giản, dễ thuộc)
//   tuKhoa: các ý chính dùng để chấm điểm khi luyện nói. "a|b" = nói a hoặc b đều tính.
//   meo: mẹo trả lời (tiếng Việt)
//   suaLai: true = câu trả lời có chi tiết bạn nên sửa cho đúng sự thật của mình
window.NHOM_PHONG_VAN = [
  { ma: "chung", ten: "Giới thiệu & động lực" },
  { ma: "kinh-nghiem", ten: "Kinh nghiệm & hành vi (STAR)" },
  { ma: "chuyen-mon", ten: "Chuyên môn HR" },
  { ma: "tinh-huong", ten: "Tình huống" },
  { ma: "ket-thuc", ten: "Lương & kết thúc" },
  { ma: "hoi-lai", ten: "Câu bạn hỏi lại nhà tuyển dụng" }
];

window.PHONG_VAN = [
// ---------- GIỚI THIỆU & ĐỘNG LỰC ----------
{
  id: "q01", nhom: "chung",
  hoi: "Tell me about yourself.",
  hoiVi: "Hãy giới thiệu về bản thân.",
  tra: "I'm an HR professional with nearly five years of experience in manufacturing and retail companies ranging from 80 to 10,000 employees. I have hands-on experience in high-volume recruitment, timekeeping and payroll, social insurance, PIT and labor contracts. At Dreamtech Vietnam, I recruited up to 200 workers a day. Most recently, at Seagull, I handled both HR and administration for 80 employees. Now I'm looking for an opportunity in a multinational company, where I can use my experience and keep improving my English.",
  traVi: "Tôi là người làm nhân sự với gần 5 năm kinh nghiệm ở các công ty sản xuất và bán lẻ, quy mô từ 80 đến 10.000 nhân viên. Tôi có kinh nghiệm thực tế về tuyển dụng số lượng lớn, chấm công tính lương, BHXH, thuế TNCN và hợp đồng lao động. Ở Dreamtech Việt Nam, tôi tuyển tới 200 công nhân/ngày. Gần nhất ở Seagull, tôi làm cả nhân sự và hành chính cho 80 nhân viên. Giờ tôi tìm cơ hội ở công ty đa quốc gia để dùng kinh nghiệm của mình và tiếp tục nâng cao tiếng Anh.",
  tuKhoa: ["five years|5 years", "manufacturing", "recruitment|recruit", "payroll", "social insurance", "200", "multinational", "opportunity"],
  meo: "Công thức Hiện tại – Quá khứ – Tương lai. Dài 60–90 giây. Đừng kể đời tư (quê quán, gia đình) trừ khi được hỏi."
},
{
  id: "q02", nhom: "chung",
  hoi: "Why do you want to work for our company?",
  hoiVi: "Vì sao bạn muốn làm việc cho công ty chúng tôi?",
  tra: "I know your company is growing fast in Vietnam, and you have a large factory here. I have strong experience in HR for manufacturing companies, especially in high-volume recruitment and payroll. I also want to work in an international environment, so I can learn professional HR practices and use English every day. I believe I can contribute to your HR team from day one.",
  traVi: "Tôi biết công ty đang phát triển nhanh ở Việt Nam và có nhà máy lớn ở đây. Tôi có kinh nghiệm mạnh về nhân sự cho công ty sản xuất, nhất là tuyển dụng số lượng lớn và tính lương. Tôi cũng muốn làm trong môi trường quốc tế để học cách làm nhân sự chuyên nghiệp và dùng tiếng Anh hằng ngày. Tôi tin mình đóng góp được ngay từ ngày đầu.",
  tuKhoa: ["growing|grow", "manufacturing|factory", "experience", "international", "learn", "contribute"],
  meo: "Trước khi đi phỏng vấn, đọc website công ty và thay câu đầu bằng một điều cụ thể: sản phẩm, số năm ở Việt Nam, kế hoạch mở rộng."
},
{
  id: "q03", nhom: "chung",
  hoi: "Why did you leave your last job?",
  hoiVi: "Vì sao bạn nghỉ công việc trước?",
  tra: "I learned a lot at Seagull, especially in handling both HR and administration. However, it is a small company with 80 employees, and I want a bigger challenge. I'm looking for a multinational company where I can grow professionally and work in English.",
  traVi: "Tôi học được nhiều ở Seagull, nhất là làm cả nhân sự lẫn hành chính. Tuy nhiên đó là công ty nhỏ 80 người, và tôi muốn thử thách lớn hơn. Tôi tìm công ty đa quốc gia để phát triển chuyên môn và làm việc bằng tiếng Anh.",
  tuKhoa: ["learned|learnt", "small", "challenge", "grow", "multinational|international"],
  meo: "Không bao giờ nói xấu công ty cũ hoặc sếp cũ. Nói điều đã học được, rồi nói điều bạn đang tìm kiếm.",
  suaLai: true
},
{
  id: "q04", nhom: "chung",
  hoi: "What are your strengths?",
  hoiVi: "Điểm mạnh của bạn là gì?",
  tra: "My first strength is accuracy. In payroll and social insurance, small mistakes can affect employees, so I always double-check and reconcile data with Accounting. My second strength is working under pressure. At Dreamtech, I hired up to 200 workers a day and completed onboarding on the same day. I also know Vietnamese labor regulations well.",
  traVi: "Điểm mạnh đầu tiên là sự chính xác. Trong lương và BHXH, sai nhỏ cũng ảnh hưởng người lao động nên tôi luôn kiểm tra lại và đối chiếu với Kế toán. Thứ hai là làm việc dưới áp lực. Ở Dreamtech, tôi tuyển tới 200 người/ngày và làm xong thủ tục nhận việc ngay trong ngày. Tôi cũng nắm chắc quy định lao động Việt Nam.",
  tuKhoa: ["accuracy|accurate", "double-check|check", "pressure", "200", "same day", "regulations|law"],
  meo: "Nói 2 điểm mạnh, mỗi điểm có 1 ví dụ thật. Một điểm mạnh không có ví dụ thì không thuyết phục."
},
{
  id: "q05", nhom: "chung",
  hoi: "What is your weakness?",
  hoiVi: "Điểm yếu của bạn là gì?",
  tra: "My weakness is my English. I can read emails and HR documents, but my speaking is not fluent yet. I'm working on it every day: I study HR English for one hour a day and practice interview and workplace conversations. I believe in a few months I will be much more confident.",
  traVi: "Điểm yếu của tôi là tiếng Anh. Tôi đọc được email và tài liệu nhân sự nhưng nói chưa trôi chảy. Tôi đang cải thiện hằng ngày: học tiếng Anh nhân sự một tiếng mỗi ngày, luyện hội thoại phỏng vấn và công việc. Tôi tin vài tháng nữa sẽ tự tin hơn nhiều.",
  tuKhoa: ["English", "read|reading", "speaking|speak", "every day|daily", "practice|study", "confident"],
  meo: "Chọn điểm yếu thật nhưng không phải điểm chết của vị trí, và luôn kèm việc bạn đang làm để khắc phục. Tiếng Anh là lựa chọn hợp lý, vì người phỏng vấn đằng nào cũng nghe thấy."
},
{
  id: "q06", nhom: "chung",
  hoi: "Where do you see yourself in five years?",
  hoiVi: "Bạn thấy mình ở đâu sau 5 năm nữa?",
  tra: "In five years, I see myself as an HR Supervisor or a senior HR Generalist. I want to become an expert in C&B and labor law, and lead a small HR team. I also hope to use English confidently in all my work. I'd like to grow with one company for the long term.",
  traVi: "Sau 5 năm, tôi thấy mình là giám sát nhân sự hoặc chuyên viên nhân sự tổng hợp cấp cao. Tôi muốn thành chuyên gia về C&B và luật lao động, dẫn dắt một nhóm nhân sự nhỏ. Tôi cũng mong dùng tiếng Anh tự tin trong mọi việc, và gắn bó lâu dài với một công ty.",
  tuKhoa: ["Supervisor|senior", "C&B|compensation", "labor law|labour law", "lead|team", "long term|long-term"],
  meo: "Nhà tuyển dụng muốn nghe: bạn có định hướng, và định hướng đó gắn với công ty họ (long-term)."
},
{
  id: "q07", nhom: "chung",
  hoi: "Your English is not very strong. How will you work in an English-speaking environment?",
  hoiVi: "Tiếng Anh của bạn chưa mạnh. Bạn sẽ làm việc trong môi trường tiếng Anh thế nào?",
  tra: "That's a fair question. I can already read and write emails, reports and HR documents in English. For speaking, I prepare carefully before meetings, and I'm not afraid to ask people to repeat. I'm studying HR English every day, so my English will improve quickly. My HR knowledge and Vietnamese labor law experience are strong, and I can explain them in simple, clear English.",
  traVi: "Câu hỏi rất hợp lý. Tôi đã đọc và viết được email, báo cáo, tài liệu nhân sự bằng tiếng Anh. Về nói, tôi chuẩn bị kỹ trước cuộc họp và không ngại xin người khác nhắc lại. Tôi học tiếng Anh nhân sự mỗi ngày nên sẽ tiến bộ nhanh. Kiến thức nhân sự và luật lao động Việt Nam của tôi vững, và tôi giải thích được bằng tiếng Anh đơn giản, rõ ràng.",
  tuKhoa: ["read|write", "emails", "prepare", "repeat", "every day|daily", "improve", "simple|clear"],
  meo: "Đừng phòng thủ. Thừa nhận, đưa bằng chứng bạn làm được việc, và cho thấy bạn đang tiến bộ."
},
// ---------- KINH NGHIỆM & HÀNH VI ----------
{
  id: "q08", nhom: "kinh-nghiem",
  hoi: "Tell me about your biggest achievement.",
  hoiVi: "Kể về thành tích lớn nhất của bạn.",
  tra: "My biggest achievement was at Dreamtech Vietnam. Before Tet, the factory got a big order but did not have enough workers. My task was to hire up to 200 workers a day. I organized mobile recruitment in nearby provinces, worked with vocational schools, and set up a same-day onboarding process. As a result, we reached the hiring target and the factory delivered the order on time.",
  traVi: "Thành tích lớn nhất là ở Dreamtech Việt Nam. Trước Tết, nhà máy nhận đơn lớn nhưng thiếu công nhân. Nhiệm vụ của tôi là tuyển tới 200 người/ngày. Tôi tổ chức tuyển lưu động ở các tỉnh lân cận, làm việc với trường nghề và lập quy trình nhận việc trong ngày. Kết quả: đạt chỉ tiêu tuyển dụng và nhà máy giao hàng đúng hạn.",
  tuKhoa: ["Dreamtech", "200", "mobile recruitment|provinces", "vocational schools", "same-day|same day", "on time|target"],
  meo: "Trả lời theo STAR. Phần Result nhấn vào ảnh hưởng đến công ty (giao hàng đúng hạn), không chỉ việc bạn làm."
},
{
  id: "q09", nhom: "kinh-nghiem",
  hoi: "Tell me about a time you made a mistake at work.",
  hoiVi: "Kể về một lần bạn mắc lỗi trong công việc.",
  tra: "At Ngan Son, I once missed some overtime hours for a few workers because the OT forms came after the cut-off date. The workers were upset. I apologized, explained the reason, and added the missing amount in the next payroll. After that, I created an OT checklist and reminded team leaders three days before the cut-off date. Since then, we have had no missing OT cases.",
  traVi: "Ở Ngân Sơn, có lần tôi bỏ sót giờ tăng ca của vài công nhân vì phiếu tăng ca nộp sau ngày chốt. Công nhân không vui. Tôi xin lỗi, giải thích lý do và cộng bù vào lương tháng sau. Sau đó tôi lập checklist tăng ca và nhắc các trưởng nhóm 3 ngày trước ngày chốt. Từ đó không còn trường hợp sót tăng ca.",
  tuKhoa: ["overtime|OT", "cut-off", "apologized|apologise|sorry", "next payroll|next month", "checklist", "reminded|remind"],
  meo: "Chọn lỗi nhỏ, đã sửa được, và nhấn vào điều bạn thay đổi sau đó. Nhà tuyển dụng muốn thấy bạn biết rút kinh nghiệm.",
  suaLai: true
},
{
  id: "q10", nhom: "kinh-nghiem",
  hoi: "How do you handle working under pressure or tight deadlines?",
  hoiVi: "Bạn xử lý áp lực, hạn chót gấp thế nào?",
  tra: "I stay calm and plan. First, I list all tasks and prioritize by deadline and impact. For example, at the end of every month I have payroll, SI declarations and recruitment at the same time. I finish payroll first because salary must be paid on time. I also communicate early with my manager if I need support.",
  traVi: "Tôi giữ bình tĩnh và lên kế hoạch. Đầu tiên tôi liệt kê mọi việc và ưu tiên theo hạn chót và mức ảnh hưởng. Ví dụ cuối tháng tôi có lương, khai BHXH và tuyển dụng cùng lúc. Tôi làm lương trước vì lương phải trả đúng hạn. Tôi cũng báo sớm với quản lý nếu cần hỗ trợ.",
  tuKhoa: ["calm", "plan", "prioritize|prioritise", "deadline", "payroll", "communicate|manager"],
  meo: "Cho một ví dụ có thật về nhiều việc dồn cùng lúc. Bạn từng làm cả lương, BHXH, tuyển dụng, nên ví dụ này rất tự nhiên."
},
{
  id: "q11", nhom: "kinh-nghiem",
  hoi: "Tell me about a time you dealt with a difficult employee.",
  hoiVi: "Kể về một lần bạn xử lý một nhân viên khó tính.",
  tra: "At Dreamtech, a worker called the hotline many times and was very angry because his first salary was lower than he expected. I invited him to the HR office and listened to him. Then I showed him his timesheet and explained that the first month only included 18 working days, paid at the probation rate. He understood and calmed down. After that, I added a clear salary explanation to our orientation, and similar complaints decreased.",
  traVi: "Ở Dreamtech, một công nhân gọi hotline nhiều lần, rất bực vì lương tháng đầu thấp hơn mong đợi. Tôi mời anh ấy lên phòng nhân sự và lắng nghe. Sau đó tôi cho xem bảng chấm công, giải thích tháng đầu chỉ có 18 ngày công và lương thử việc. Anh ấy hiểu và bình tĩnh lại. Sau đó tôi thêm phần giải thích lương vào buổi hội nhập, khiếu nại tương tự giảm hẳn.",
  tuKhoa: ["listened|listen", "timesheet", "explained|explain", "probation", "orientation", "decreased|reduced"],
  meo: "Thể hiện 3 kỹ năng: lắng nghe, giải thích bằng dữ liệu, cải tiến quy trình để không lặp lại.",
  suaLai: true
},
{
  id: "q12", nhom: "kinh-nghiem",
  hoi: "How do you work with government agencies like Social Insurance or Tax?",
  hoiVi: "Bạn làm việc với cơ quan nhà nước như BHXH, Thuế thế nào?",
  tra: "I worked directly with the Social Insurance Agency and the Tax Department at Seagull. I submit SI declarations online through iBHXH TS24 and BKAV IVAN, and I prepare quarterly PIT reports. When there is a problem, I call the officer in charge, prepare all documents carefully, and follow up until it is solved. I also keep up to date with new regulations, like the new Social Insurance Law.",
  traVi: "Tôi làm việc trực tiếp với cơ quan BHXH và Thuế ở Seagull. Tôi nộp hồ sơ BHXH trực tuyến qua iBHXH TS24 và BKAV IVAN, lập báo cáo thuế TNCN theo quý. Khi có vướng mắc, tôi gọi cán bộ phụ trách, chuẩn bị hồ sơ cẩn thận và theo dõi đến khi xong. Tôi cũng cập nhật quy định mới, như Luật BHXH mới.",
  tuKhoa: ["Social Insurance", "Tax", "iBHXH|IVAN|online", "quarterly", "follow up|follow-up", "regulations"],
  meo: "Đây là thế mạnh mà ứng viên chỉ giỏi tiếng Anh thường thiếu. Nói tự tin, kể tên phần mềm cụ thể."
},
{
  id: "q13", nhom: "kinh-nghiem",
  hoi: "Have you ever disagreed with your manager? What did you do?",
  hoiVi: "Bạn từng không đồng ý với quản lý chưa? Bạn đã làm gì?",
  tra: "Yes. Once my manager wanted to extend a worker's probation period beyond the legal limit. I respectfully explained the Labor Code rule and showed him the article. I suggested signing a short definite-term contract and reviewing the worker's performance after two months instead. He agreed, and we avoided a legal risk.",
  traVi: "Có. Một lần quản lý muốn kéo dài thử việc của một công nhân quá giới hạn luật. Tôi lịch sự giải thích quy định Bộ luật Lao động và chỉ điều luật. Tôi đề xuất ký hợp đồng xác định thời hạn ngắn và đánh giá lại sau hai tháng. Anh ấy đồng ý và công ty tránh được rủi ro pháp lý.",
  tuKhoa: ["respectfully|politely", "Labor Code|law", "explained|explain", "suggested|suggest", "agreed", "risk"],
  meo: "Công thức: tôn trọng → đưa căn cứ (luật, số liệu) → đề xuất giải pháp. Không kể như mình thắng sếp.",
  suaLai: true
},
// ---------- CHUYÊN MÔN HR ----------
{
  id: "q14", nhom: "chuyen-mon",
  hoi: "Can you explain your payroll process?",
  hoiVi: "Bạn giải thích quy trình tính lương của mình?",
  tra: "First, I collect timekeeping data from the fingerprint system on the cut-off date. Then I check leave, overtime and late arrivals with each department. After that, I calculate salary, allowances, social insurance and PIT in Excel. Before sending it for approval, I reconcile the numbers with Accounting. Finally, after approval, salaries are paid by bank transfer and I send payslips to employees.",
  traVi: "Đầu tiên, tôi lấy dữ liệu chấm công từ máy vân tay vào ngày chốt. Sau đó kiểm tra nghỉ phép, tăng ca, đi muộn với từng bộ phận. Tiếp theo tính lương, phụ cấp, BHXH và thuế TNCN trên Excel. Trước khi trình duyệt, đối chiếu số liệu với Kế toán. Cuối cùng, sau khi duyệt, lương được chuyển khoản và tôi gửi phiếu lương.",
  tuKhoa: ["timekeeping", "overtime|OT", "allowances", "social insurance|insurance", "PIT|tax", "reconcile", "approval|approve", "payslip"],
  meo: "Dùng First – Then – After that – Finally. Nhắc bước đối chiếu với Kế toán, vì đó là điểm cộng về độ chính xác."
},
{
  id: "q15", nhom: "chuyen-mon",
  hoi: "How much do the employer and the employee contribute to social insurance in Vietnam?",
  hoiVi: "Công ty và người lao động đóng bảo hiểm bao nhiêu ở Việt Nam?",
  tra: "In total, the employer pays 21.5 percent of the insurance contribution salary: 17.5 percent for social insurance, 3 percent for health insurance and 1 percent for unemployment insurance. The employee pays 10.5 percent: 8 percent for social insurance, 1.5 percent for health insurance and 1 percent for unemployment insurance. This contribution salary has a legal minimum and maximum.",
  traVi: "Tổng cộng công ty đóng 21,5% lương đóng bảo hiểm: 17,5% BHXH, 3% BHYT, 1% BHTN. Người lao động đóng 10,5%: 8% BHXH, 1,5% BHYT, 1% BHTN. Lương đóng bảo hiểm có mức tối thiểu và tối đa theo luật.",
  tuKhoa: ["21.5", "10.5", "17.5", "8 percent|8%|eight percent", "health insurance", "unemployment"],
  meo: "Câu hỏi kiểm tra kiến thức nhanh. Nói con số rõ ràng, chậm rãi. Kiểm tra lại tỷ lệ mới nhất trước buổi phỏng vấn."
},
{
  id: "q16", nhom: "chuyen-mon",
  hoi: "How do you calculate overtime pay?",
  hoiVi: "Bạn tính tiền tăng ca thế nào?",
  tra: "Overtime pay is based on the hourly wage. On normal working days, it's at least 150 percent. On weekly days off, it's at least 200 percent. On public holidays and Tet, it's at least 300 percent, plus the normal holiday pay. Night work gets at least 30 percent more. I also make sure overtime does not go over the legal limit of 40 hours a month.",
  traVi: "Tiền tăng ca tính theo lương giờ. Ngày thường ít nhất 150%. Ngày nghỉ hằng tuần ít nhất 200%. Ngày lễ, Tết ít nhất 300%, chưa kể tiền lương ngày lễ. Làm đêm thêm ít nhất 30%. Tôi cũng đảm bảo tăng ca không vượt giới hạn luật 40 giờ/tháng.",
  tuKhoa: ["hourly", "150", "200", "300", "night|30 percent", "40 hours"],
  meo: "Nói thêm phần giới hạn 40 giờ/tháng cho thấy bạn quan tâm tuân thủ, không chỉ biết tính tiền."
},
{
  id: "q17", nhom: "chuyen-mon",
  hoi: "How do you manage high-volume recruitment?",
  hoiVi: "Bạn quản lý tuyển dụng số lượng lớn thế nào?",
  tra: "First, I plan with the production team: how many workers, which lines, and by when. Then I use many sourcing channels at the same time: Facebook groups, job fairs, vocational schools, employee referrals and mobile recruitment in other provinces. I use a simple screening process and do group interviews. Finally, I prepare documents in advance so new workers can complete onboarding on the same day. I report results daily, weekly and monthly.",
  traVi: "Đầu tiên tôi lập kế hoạch với sản xuất: bao nhiêu người, line nào, khi nào cần. Sau đó dùng nhiều kênh cùng lúc: nhóm Facebook, ngày hội việc làm, trường nghề, nhân viên giới thiệu, tuyển lưu động ở các tỉnh. Tôi dùng quy trình sàng lọc đơn giản và phỏng vấn nhóm. Cuối cùng chuẩn bị giấy tờ trước để công nhân nhận việc ngay trong ngày. Tôi báo cáo kết quả theo ngày, tuần, tháng.",
  tuKhoa: ["plan", "channels|sources", "job fairs|vocational", "referral", "group interviews|screening", "same day|same-day", "report"],
  meo: "Đây là câu bạn mạnh nhất. Thêm con số: 50 người/ngày trung bình, 200 người/ngày cao điểm."
},
{
  id: "q18", nhom: "chuyen-mon",
  hoi: "What are the types of labor contracts in Vietnam?",
  hoiVi: "Ở Việt Nam có những loại hợp đồng lao động nào?",
  tra: "Under the Labor Code 2019, there are two types: indefinite-term contracts and definite-term contracts of up to 36 months. Before that, there can be a probation period or a probation contract. A company can sign a definite-term contract only twice. After that, if the employee continues working, the next contract must be indefinite-term. Changes like salary or position are made with a contract annex.",
  traVi: "Theo Bộ luật Lao động 2019 có 2 loại: hợp đồng không xác định thời hạn và hợp đồng xác định thời hạn tối đa 36 tháng. Trước đó có thể có thời gian thử việc hoặc hợp đồng thử việc. Chỉ được ký hợp đồng xác định thời hạn 2 lần; nếu tiếp tục làm, hợp đồng sau phải là không xác định thời hạn. Thay đổi lương, chức danh làm bằng phụ lục hợp đồng.",
  tuKhoa: ["Labor Code", "indefinite", "definite", "36 months", "twice|two times", "annex|appendix", "probation"],
  meo: "Trả lời đủ 3 ý: 2 loại hợp đồng, quy tắc ký 2 lần, phụ lục. Thế là đủ chuyên nghiệp."
},
{
  id: "q19", nhom: "chuyen-mon",
  hoi: "Which HR software and Excel functions do you use?",
  hoiVi: "Bạn dùng phần mềm HR và hàm Excel nào?",
  tra: "I used Odoo to manage employee records for 80 people, iBHXH TS24 and BKAV IVAN for social insurance, and Bravo for some accounting data. In Excel, I build timesheets and payroll sheets. I use VLOOKUP and XLOOKUP to match employee data, SUMIFS and COUNTIFS for reports, IF for conditions, and pivot tables to summarize leave and overtime. I also use AI tools to draft documents faster.",
  traVi: "Tôi dùng Odoo quản lý hồ sơ 80 người, iBHXH TS24 và BKAV IVAN cho BHXH, Bravo cho một số dữ liệu kế toán. Trên Excel tôi lập bảng chấm công, bảng lương. Tôi dùng VLOOKUP, XLOOKUP để khớp dữ liệu nhân viên, SUMIFS, COUNTIFS cho báo cáo, IF cho điều kiện, pivot table để tổng hợp phép và tăng ca. Tôi cũng dùng công cụ AI để soạn văn bản nhanh hơn.",
  tuKhoa: ["Odoo", "iBHXH|IVAN", "VLOOKUP|XLOOKUP", "SUMIFS|COUNTIFS", "pivot", "AI"],
  meo: "Kể tên cụ thể. Nhà tuyển dụng có thể hỏi thêm \"Show me how\", nên chỉ nói những hàm bạn thực sự dùng."
},
{
  id: "q20", nhom: "chuyen-mon",
  hoi: "How do you keep employee information confidential?",
  hoiVi: "Bạn bảo mật thông tin nhân viên thế nào?",
  tra: "I treat salary and personal data as strictly confidential. I protect payroll files with passwords, send payslips individually by email, and only share data with people who need it, like Accounting and the HR Manager. I never discuss salaries with other employees. I also lock physical files in cabinets and follow the company's data policy.",
  traVi: "Tôi coi dữ liệu lương và thông tin cá nhân là tuyệt mật. Tôi đặt mật khẩu cho file lương, gửi phiếu lương riêng từng người qua email, chỉ chia sẻ dữ liệu với người cần như Kế toán, Trưởng phòng nhân sự. Tôi không bao giờ bàn về lương với nhân viên khác. Tôi cũng khóa hồ sơ giấy trong tủ và tuân thủ chính sách dữ liệu của công ty.",
  tuKhoa: ["confidential", "password", "individually|separately", "only|need", "never", "lock|cabinet"],
  meo: "Công ty nước ngoài rất coi trọng bảo mật dữ liệu. Liệt kê 3–4 hành động cụ thể."
},
// ---------- TÌNH HUỐNG ----------
{
  id: "q21", nhom: "tinh-huong",
  hoi: "A manager asks you to hire 50 workers in one week. What will you do?",
  hoiVi: "Quản lý yêu cầu tuyển 50 công nhân trong một tuần. Bạn sẽ làm gì?",
  tra: "First, I will confirm the details with the manager: positions, shifts, requirements and start date. Then I will post job ads in Facebook groups and on job sites the same day, contact vocational schools and ask current workers for referrals, maybe with a referral bonus. I will hold group interviews every day and prepare onboarding documents in advance. I will report progress to the manager every day.",
  traVi: "Đầu tiên tôi xác nhận chi tiết với quản lý: vị trí, ca, yêu cầu, ngày bắt đầu. Sau đó đăng tin trên nhóm Facebook và trang tuyển dụng ngay trong ngày, liên hệ trường nghề, nhờ công nhân hiện tại giới thiệu, có thể kèm thưởng giới thiệu. Tôi phỏng vấn nhóm mỗi ngày và chuẩn bị sẵn giấy tờ nhận việc. Tôi báo cáo tiến độ cho quản lý mỗi ngày.",
  tuKhoa: ["confirm", "post|job ads", "vocational|schools", "referral", "group interviews|interview", "report|every day"],
  meo: "Câu tình huống: nói theo thứ tự hành động, dùng \"I will\"."
},
{
  id: "q22", nhom: "tinh-huong",
  hoi: "An employee says their salary is wrong on payday. How do you handle it?",
  hoiVi: "Ngày trả lương, một nhân viên nói lương bị sai. Bạn xử lý thế nào?",
  tra: "First, I thank them and listen carefully. Then I check their timesheet, overtime, leave and deductions. If it's our mistake, I apologize, inform my manager and Accounting, and correct it as soon as possible, either with an extra payment or in the next payroll. If the salary is correct, I explain each item on the payslip clearly. Finally, I find the root cause so it doesn't happen again.",
  traVi: "Đầu tiên tôi cảm ơn và lắng nghe kỹ. Sau đó kiểm tra bảng công, tăng ca, phép và khấu trừ. Nếu lỗi do công ty, tôi xin lỗi, báo quản lý và Kế toán, sửa sớm nhất có thể, trả bổ sung hoặc vào kỳ lương sau. Nếu lương đúng, tôi giải thích rõ từng dòng trên phiếu lương. Cuối cùng tôi tìm nguyên nhân gốc để không lặp lại.",
  tuKhoa: ["listen", "check", "timesheet", "apologize|apologise|sorry", "correct|fix", "explain", "root cause|again"],
  meo: "Hai nhánh: nếu sai thì sửa, nếu đúng thì giải thích. Kết bằng việc ngăn tái diễn."
},
{
  id: "q23", nhom: "tinh-huong",
  hoi: "A foreign manager wants to fire a worker immediately for being late three times. What do you say?",
  hoiVi: "Quản lý nước ngoài muốn đuổi ngay một công nhân vì đi muộn 3 lần. Bạn nói gì?",
  tra: "I understand his concern, because lateness affects production. But I would explain that under Vietnamese law, we cannot dismiss a worker immediately for being late. We need to follow the disciplinary process in our labor regulations: collect evidence, hold a disciplinary meeting with the trade union, and choose a suitable form of discipline, like a reprimand first. I would suggest giving a written warning and talking with the worker to find the reason.",
  traVi: "Tôi hiểu lo ngại của anh ấy vì đi muộn ảnh hưởng sản xuất. Nhưng tôi sẽ giải thích theo luật Việt Nam không thể đuổi việc ngay vì đi muộn. Cần làm đúng quy trình kỷ luật trong nội quy: thu thập bằng chứng, họp xử lý kỷ luật có công đoàn, chọn hình thức phù hợp, ví dụ khiển trách trước. Tôi đề xuất nhắc nhở bằng văn bản và nói chuyện với công nhân để tìm nguyên nhân.",
  tuKhoa: ["understand", "law|Labor Code", "disciplinary", "evidence", "meeting", "trade union|union", "warning|reprimand"],
  meo: "Câu kiểm tra bạn có dám nói \"không\" với sếp nước ngoài và có hiểu luật không. Công thức: đồng cảm → luật → giải pháp."
},
{
  id: "q24", nhom: "tinh-huong",
  hoi: "What would you do in your first month with us?",
  hoiVi: "Tháng đầu tiên ở công ty bạn sẽ làm gì?",
  tra: "In the first week, I will learn the company rules, HR processes and systems, and meet the department managers. In the second and third weeks, I will take over my daily tasks, like timekeeping, recruitment or SI, and check all employee records to make sure they are complete. By the end of the month, I want to run my tasks independently and suggest one or two small improvements.",
  traVi: "Tuần đầu tôi tìm hiểu nội quy, quy trình, hệ thống nhân sự và gặp các trưởng bộ phận. Tuần 2–3 tôi nhận các việc hằng ngày như chấm công, tuyển dụng, BHXH và rà soát hồ sơ nhân viên xem đủ chưa. Cuối tháng tôi muốn tự làm được việc của mình và đề xuất một hai cải tiến nhỏ.",
  tuKhoa: ["first week", "learn", "managers", "take over|tasks", "records", "independently", "improvements|improve"],
  meo: "Cho thấy bạn có kế hoạch và chủ động, nhưng không hứa thay đổi lớn khi chưa hiểu công ty."
},
// ---------- LƯƠNG & KẾT THÚC ----------
{
  id: "q25", nhom: "ket-thuc",
  hoi: "What is your expected salary?",
  hoiVi: "Mức lương mong muốn của bạn?",
  tra: "Based on my nearly five years of experience and the market rate for this position, I'm looking for 15 to 17 million dong gross per month. But I'm open to discussing it, and I'd also like to know more about the total package, like allowances, bonus and benefits.",
  traVi: "Dựa trên gần 5 năm kinh nghiệm và mặt bằng thị trường cho vị trí này, tôi mong 15–17 triệu gross/tháng. Nhưng tôi sẵn sàng trao đổi và muốn biết thêm về tổng đãi ngộ như phụ cấp, thưởng, phúc lợi.",
  tuKhoa: ["experience", "market", "gross", "open|negotiable", "package|benefits"],
  meo: "Thay khoảng lương 15–17 triệu bằng mức phù hợp với bạn. Luôn nói gross, đưa khoảng chứ không đưa một con số.",
  suaLai: true
},
{
  id: "q26", nhom: "ket-thuc",
  hoi: "When can you start?",
  hoiVi: "Khi nào bạn có thể bắt đầu?",
  tra: "I'm available to start immediately. If you need some time to prepare, I'm also flexible.",
  traVi: "Tôi có thể bắt đầu ngay. Nếu công ty cần thời gian chuẩn bị, tôi cũng linh hoạt.",
  tuKhoa: ["available", "immediately|right away|now", "flexible"],
  meo: "Nếu đang đi làm, nói: \"My notice period is 30 days, so I can start on...\"."
},
{
  id: "q27", nhom: "ket-thuc",
  hoi: "Why should we hire you?",
  hoiVi: "Vì sao chúng tôi nên chọn bạn?",
  tra: "You should hire me because I can do almost every HR task from day one: recruitment, payroll, social insurance, PIT, contracts and administration. I have handled high-volume recruitment for a 10,000-employee company and full HR work for smaller companies. I know Vietnamese labor law well, I'm careful with numbers, and I'm improving my English every day. I'm looking for a long-term career with your company.",
  traVi: "Anh chị nên chọn tôi vì tôi làm được gần như mọi việc nhân sự ngay từ ngày đầu: tuyển dụng, lương, BHXH, thuế TNCN, hợp đồng và hành chính. Tôi từng tuyển số lượng lớn cho công ty 10.000 người và làm trọn nhân sự cho công ty nhỏ hơn. Tôi nắm vững luật lao động Việt Nam, cẩn thận với số liệu và cải thiện tiếng Anh mỗi ngày. Tôi tìm sự nghiệp lâu dài với công ty.",
  tuKhoa: ["day one|from day one", "recruitment", "payroll", "10,000|10000|ten thousand", "labor law", "long-term|long term"],
  meo: "Tóm tắt 3 điểm: làm được ngay, có kinh nghiệm quy mô lớn và nhỏ, gắn bó lâu dài."
},
{
  id: "q28", nhom: "ket-thuc",
  hoi: "There is a gap in your CV from April to July 2023. Can you explain?",
  hoiVi: "CV của bạn có khoảng trống từ 4/2023 đến 7/2023. Bạn giải thích được không?",
  tra: "Yes. After leaving Dreamtech, I took about three months to review my career and improve my skills. I took an HR and administration course at Vinatrain to strengthen my C&B and social insurance knowledge. Then I joined Ngan Son, where I used those skills in payroll and social insurance.",
  traVi: "Vâng. Sau khi rời Dreamtech, tôi dành khoảng 3 tháng nhìn lại định hướng và nâng cao kỹ năng. Tôi học khóa nghiệp vụ Hành chính – Nhân sự ở Vinatrain để củng cố kiến thức C&B và BHXH. Sau đó tôi vào Ngân Sơn và áp dụng các kỹ năng đó vào lương và BHXH.",
  tuKhoa: ["three months|3 months", "skills", "course|Vinatrain", "C&B|payroll", "social insurance"],
  meo: "Sửa cho đúng sự thật (thời điểm học Vinatrain, lý do nghỉ). Nói ngắn, tích cực, rồi chuyển sang công việc tiếp theo.",
  suaLai: true
},
// ---------- CÂU BẠN HỎI LẠI ----------
{
  id: "q29", nhom: "hoi-lai",
  hoi: "Do you have any questions for us?",
  hoiVi: "Bạn có câu hỏi nào cho chúng tôi không?",
  tra: "Yes, I have a few questions. First, what are the main HR priorities for the team this year? Second, what does a typical day look like in this role? And finally, what are the next steps in the hiring process?",
  traVi: "Có, tôi có vài câu hỏi. Thứ nhất, ưu tiên chính của đội nhân sự năm nay là gì? Thứ hai, một ngày làm việc điển hình ở vị trí này ra sao? Cuối cùng, các bước tiếp theo của quy trình tuyển dụng là gì?",
  tuKhoa: ["priorities|challenges", "typical day|day-to-day", "next steps"],
  meo: "Chọn 2–3 câu. Tránh hỏi lương, phép ở vòng đầu trừ khi người phỏng vấn nhắc trước."
},
{
  id: "q30", nhom: "hoi-lai",
  hoi: "(Your question) How will my performance be measured in this role?",
  hoiVi: "(Bạn hỏi) Hiệu quả công việc của tôi ở vị trí này được đánh giá thế nào?",
  tra: "How will my performance be measured in this role? Are there specific KPIs for the first six months?",
  traVi: "Hiệu quả công việc của tôi ở vị trí này được đánh giá thế nào? Có KPI cụ thể cho 6 tháng đầu không?",
  tuKhoa: ["performance", "measured", "KPI|KPIs", "six months|6 months"],
  meo: "Câu hỏi cho thấy bạn hướng tới kết quả. Ghi lại câu trả lời để chuẩn bị nếu trúng tuyển."
},
{
  id: "q31", nhom: "hoi-lai",
  hoi: "(Your question) Who will I work with most closely?",
  hoiVi: "(Bạn hỏi) Tôi sẽ làm việc sát nhất với ai?",
  tra: "Who will I work with most closely? Will I report to the HR Manager directly, and how big is the HR team?",
  traVi: "Tôi sẽ làm việc sát nhất với ai? Tôi báo cáo trực tiếp cho Trưởng phòng nhân sự phải không, và đội nhân sự có bao nhiêu người?",
  tuKhoa: ["work with", "report to", "HR team|team"],
  meo: "Giúp bạn hiểu cơ cấu và người quản lý tương lai, nhất là ở công ty FDI có cả quản lý người Việt và người nước ngoài."
},
{
  id: "q32", nhom: "hoi-lai",
  hoi: "(Your question) What opportunities are there for training and development?",
  hoiVi: "(Bạn hỏi) Có cơ hội đào tạo và phát triển nào không?",
  tra: "What opportunities are there for training and development? For example, does the company support English courses or HR certificates?",
  traVi: "Có những cơ hội đào tạo và phát triển nào? Ví dụ công ty có hỗ trợ học tiếng Anh hay chứng chỉ nhân sự không?",
  tuKhoa: ["training", "development", "English|certificates"],
  meo: "Thể hiện tinh thần học hỏi, và cho bạn biết công ty có hỗ trợ học tiếng Anh không."
}
];
