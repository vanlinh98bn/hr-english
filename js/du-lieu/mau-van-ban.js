// MẪU VĂN BẢN HR BẰNG TIẾNG ANH – điền vào ô là có văn bản dùng ngay.
//   truong: [mã, tên ô (tiếng Việt), giá trị gợi ý]
//   noiDung: văn bản, {{mã}} được thay bằng giá trị trong ô.
window.MAU_VAN_BAN = [
{
  id: "ung-tuyen", nhom: "Tìm việc", ten: "Application email", tenVi: "Email ứng tuyển (gửi kèm CV)",
  truong: [["viTri", "Vị trí ứng tuyển", "HR Executive"], ["congTy", "Tên công ty", "ABC Vietnam Co., Ltd."], ["nguon", "Bạn thấy tin ở đâu", "TopCV"], ["ten", "Họ tên bạn", "Nguyen Van Linh"], ["sdt", "Số điện thoại", "0369 xxx xxx"]],
  noiDung: "Subject: Application for {{viTri}} – {{ten}}\n\nDear Hiring Manager,\n\nI'm writing to apply for the {{viTri}} position at {{congTy}}, which I saw on {{nguon}}.\n\nI have nearly five years of HR experience in manufacturing and retail companies ranging from 80 to 10,000 employees. My experience includes high-volume recruitment (up to 200 hires per day), timekeeping and payroll, social insurance, PIT reporting and labor contracts. I'm familiar with Vietnamese labor regulations and HR software such as Odoo, iBHXH and BKAV IVAN.\n\nPlease find my CV attached. I would welcome the opportunity to discuss how I can contribute to your HR team.\n\nThank you for your time and consideration.\n\nBest regards,\n{{ten}}\n{{sdt}}"
},
{
  id: "cam-on-phong-van", nhom: "Tìm việc", ten: "Thank-you email after an interview", tenVi: "Email cảm ơn sau phỏng vấn",
  truong: [["nguoi", "Tên người phỏng vấn", "Ms. Kim"], ["viTri", "Vị trí", "HR Executive"], ["congTy", "Tên công ty", "ABC Vietnam"], ["diem", "Điều bạn ấn tượng trong buổi phỏng vấn", "your plan to open a second factory next year"], ["ten", "Họ tên bạn", "Nguyen Van Linh"]],
  noiDung: "Subject: Thank you – {{viTri}} interview\n\nDear {{nguoi}},\n\nThank you for taking the time to meet with me today about the {{viTri}} position at {{congTy}}.\n\nI enjoyed learning about {{diem}}. It made me even more excited about the opportunity. I believe my experience in recruitment, payroll and social insurance can support your team.\n\nPlease let me know if you need any further information. I look forward to hearing from you.\n\nBest regards,\n{{ten}}"
},
{
  id: "moi-phong-van", nhom: "Tuyển dụng", ten: "Interview invitation", tenVi: "Thư mời phỏng vấn",
  truong: [["ungVien", "Tên ứng viên", "Ms. Hoa"], ["viTri", "Vị trí", "Purchasing Staff"], ["ngay", "Ngày giờ", "Thursday, May 8, 2026 at 9:00 a.m."], ["diaChi", "Địa điểm", "ABC Vietnam, Lot 12, Que Vo Industrial Park, Bac Ninh"], ["lienHe", "Người liên hệ", "Linh (HR) – 0369 xxx xxx"], ["congTy", "Tên công ty", "ABC Vietnam"]],
  noiDung: "Subject: Interview invitation – {{viTri}} – {{congTy}}\n\nDear {{ungVien}},\n\nThank you for your application for the {{viTri}} position. We are pleased to invite you to an interview.\n\nDate and time: {{ngay}}\nLocation: {{diaChi}}\nDuration: about 45 minutes\n\nPlease bring your citizen ID and a copy of your CV. When you arrive, please register at the security gate.\n\nKindly confirm your attendance by replying to this email. If you have any questions, please contact {{lienHe}}.\n\nBest regards,\nHR Department\n{{congTy}}"
},
{
  id: "offer-letter", nhom: "Tuyển dụng", ten: "Offer letter", tenVi: "Thư mời nhận việc",
  truong: [["ungVien", "Tên ứng viên", "Ms. Tran Thi Hoa"], ["viTri", "Vị trí", "Purchasing Staff"], ["phong", "Phòng ban", "Purchasing Department"], ["quanLy", "Quản lý trực tiếp", "Purchasing Manager"], ["batDau", "Ngày bắt đầu", "June 2, 2026"], ["luong", "Lương gộp (gross)", "13,000,000 VND per month"], ["thuViec", "Thời gian thử việc", "60 days (salary during probation: 100%)"], ["phucLoi", "Phụ cấp, phúc lợi", "lunch allowance, 13th-month salary, annual health check-up"], ["hanXacNhan", "Hạn xác nhận", "May 30, 2026"], ["congTy", "Tên công ty", "ABC Vietnam Co., Ltd."]],
  noiDung: "OFFER LETTER\n\nDear {{ungVien}},\n\nWe are pleased to offer you the position of {{viTri}} at {{congTy}}. The details of the offer are as follows:\n\nPosition: {{viTri}}\nDepartment: {{phong}}\nReporting to: {{quanLy}}\nStart date: {{batDau}}\nGross salary: {{luong}}\nProbation: {{thuViec}}\nBenefits: {{phucLoi}}, and social, health and unemployment insurance according to Vietnamese law.\nWorking hours: 8:00 a.m. – 5:00 p.m., Monday to Friday\n\nPlease sign and return this letter by {{hanXacNhan}} to confirm your acceptance.\n\nWe look forward to welcoming you to our team.\n\nSincerely,\nHR Department\n{{congTy}}\n\nAccepted by: ____________________   Date: __________"
},
{
  id: "tu-choi", nhom: "Tuyển dụng", ten: "Rejection email", tenVi: "Email từ chối ứng viên",
  truong: [["ungVien", "Tên ứng viên", "Mr. Nam"], ["viTri", "Vị trí", "HR Assistant"], ["congTy", "Tên công ty", "ABC Vietnam"]],
  noiDung: "Subject: Your application for {{viTri}}\n\nDear {{ungVien}},\n\nThank you for your interest in the {{viTri}} position and for taking the time to interview with us.\n\nAfter careful consideration, we regret to inform you that we have decided to proceed with other candidates whose experience more closely matches our current needs.\n\nWe will keep your CV on file and may contact you for future openings. We wish you every success in your job search.\n\nBest regards,\nHR Department\n{{congTy}}"
},
{
  id: "jd", nhom: "Tuyển dụng", ten: "Job description", tenVi: "Bản mô tả công việc (JD)",
  truong: [["viTri", "Vị trí", "Warehouse Staff"], ["noiLam", "Nơi làm việc", "Que Vo Industrial Park, Bac Ninh"], ["soLuong", "Số lượng", "3"], ["nhiemVu", "Nhiệm vụ (mỗi ý một dòng)", "Receive, check and store goods.\nPick and pack orders accurately.\nKeep the warehouse clean and safe."], ["yeuCau", "Yêu cầu (mỗi ý một dòng)", "High school diploma or above.\nAble to work shifts.\nHonest and careful."], ["quyenLoi", "Quyền lợi (mỗi ý một dòng)", "Salary: 7–9 million VND gross + OT.\nFree lunch and shuttle bus.\nFull social insurance."]],
  noiDung: "JOB DESCRIPTION – {{viTri}}\n\nLocation: {{noiLam}}\nNumber of positions: {{soLuong}}\nType: Full-time\n\nResponsibilities:\n{{nhiemVu}}\n\nRequirements:\n{{yeuCau}}\n\nBenefits:\n{{quyenLoi}}\n\nHow to apply: Send your CV to the HR Department or come directly to the company gate from 8:00 a.m. to 4:00 p.m., Monday to Saturday."
},
{
  id: "chao-mung", nhom: "Nhân viên mới", ten: "Welcome email for a new employee", tenVi: "Email chào mừng nhân viên mới",
  truong: [["nhanVien", "Tên nhân viên mới", "Hoa"], ["batDau", "Ngày đi làm", "Monday, June 2"], ["gio", "Giờ có mặt", "7:45 a.m."], ["giayTo", "Giấy tờ cần mang", "citizen ID, degree certificates, health certificate, 2 photos (3x4)"], ["nguoiDon", "Người đón", "Linh from HR"], ["congTy", "Tên công ty", "ABC Vietnam"]],
  noiDung: "Subject: Welcome to {{congTy}}!\n\nDear {{nhanVien}},\n\nWelcome to {{congTy}}! We are very happy to have you on our team.\n\nYour first day is {{batDau}}. Please arrive at {{gio}} at the main gate, where {{nguoiDon}} will meet you.\n\nPlease bring: {{giayTo}}.\n\nOn your first day, you will join the orientation session, receive your employee ID badge and uniform, and meet your manager and team.\n\nIf you have any questions before your start date, feel free to contact me.\n\nSee you soon!\n\nBest regards,\nHR Department\n{{congTy}}"
},
{
  id: "thong-bao-chung", nhom: "Thông báo", ten: "General announcement", tenVi: "Thông báo chung toàn công ty",
  truong: [["tieuDe", "Tiêu đề", "Office closure for Hung Kings' Commemoration Day"], ["noiDungChinh", "Nội dung chính", "The office will be closed on Monday, April 27, 2026 for Hung Kings' Commemoration Day. Work will resume as normal on Tuesday, April 28."], ["luuY", "Lưu ý", "Production lines with urgent orders will receive a separate overtime schedule from their managers."]],
  noiDung: "Subject: {{tieuDe}}\n\nDear all,\n\nWe would like to inform you about the following:\n\n{{noiDungChinh}}\n\nPlease note: {{luuY}}\n\nShould you have any questions, please contact the HR Department.\n\nThank you for your attention.\n\nBest regards,\nHR Department"
},
{
  id: "thong-bao-luong", nhom: "Thông báo", ten: "Payroll / timesheet reminder", tenVi: "Nhắc nộp chấm công, thông báo lịch trả lương",
  truong: [["thang", "Tháng", "May 2026"], ["hanCong", "Hạn chốt chấm công", "May 25"], ["ngayLuong", "Ngày trả lương", "June 10"]],
  noiDung: "Subject: {{thang}} payroll schedule – timesheet deadline {{hanCong}}\n\nDear Managers and Team Leaders,\n\nThis is a friendly reminder about the payroll schedule for {{thang}}:\n\n- Timesheet, overtime and leave approval deadline: {{hanCong}}\n- Payslips sent by email and salary paid by bank transfer: {{ngayLuong}}\n\nPlease check your team's attendance, overtime and leave in the system and approve them before the deadline. Data approved after the deadline will be included in next month's payroll.\n\nThank you for your cooperation.\n\nBest regards,\nHR Department"
},
{
  id: "duyet-phep", nhom: "Thông báo", ten: "Leave request reply", tenVi: "Trả lời đơn xin nghỉ phép",
  truong: [["nhanVien", "Tên nhân viên", "Minh"], ["tuNgay", "Từ ngày", "June 16"], ["denNgay", "Đến ngày", "June 18"], ["conLai", "Số ngày phép còn lại sau khi nghỉ", "6"]],
  noiDung: "Subject: Re: Leave request {{tuNgay}} – {{denNgay}}\n\nDear {{nhanVien}},\n\nYour annual leave request from {{tuNgay}} to {{denNgay}} has been approved by your manager.\n\nAfter this leave, your remaining annual leave balance will be {{conLai}} days.\n\nPlease make sure your work is handed over to a colleague before you leave.\n\nHave a good rest!\n\nBest regards,\nHR Department"
},
{
  id: "chap-nhan-nghi-viec", nhom: "Nghỉ việc & kỷ luật", ten: "Resignation acceptance", tenVi: "Xác nhận đơn nghỉ việc",
  truong: [["nhanVien", "Tên nhân viên", "Mr. Nguyen Van Nam"], ["ngayDon", "Ngày nhận đơn", "May 15, 2026"], ["ngayCuoi", "Ngày làm việc cuối", "June 30, 2026"], ["congTy", "Tên công ty", "ABC Vietnam"]],
  noiDung: "Subject: Confirmation of your resignation\n\nDear {{nhanVien}},\n\nWe have received your resignation letter dated {{ngayDon}}. This email confirms that your last working day will be {{ngayCuoi}}.\n\nBefore your last day, please:\n- Complete the handover of your work to your manager.\n- Return company assets (ID badge, uniform, laptop, keys).\n- Join a short exit interview with HR.\n\nYour final salary and any other payments will be settled within 14 working days after your last working day. Your social insurance book and related documents will be returned according to the law.\n\nThank you for your contributions to {{congTy}}. We wish you all the best in the future.\n\nBest regards,\nHR Department"
},
{
  id: "canh-cao", nhom: "Nghỉ việc & kỷ luật", ten: "Written reminder / warning", tenVi: "Nhắc nhở bằng văn bản",
  truong: [["nhanVien", "Tên nhân viên", "Mr. Le Van Hung"], ["boPhan", "Bộ phận", "Production – Line 3"], ["viPham", "Vi phạm", "arriving late to work 3 times in May 2026 (May 5, 12 and 20)"], ["dieu", "Điều khoản nội quy", "Article 5 of the Company's Labor Regulations"]],
  noiDung: "WRITTEN REMINDER\n\nTo: {{nhanVien}}\nDepartment: {{boPhan}}\n\nThis letter is a formal reminder regarding {{viPham}}. This is against {{dieu}}.\n\nWe understand that there may be personal reasons. If you are facing any difficulties, please talk to your supervisor or the HR Department so we can support you.\n\nPlease follow the working hours from now on. If the violation continues, the Company may apply disciplinary measures according to the Labor Regulations and the Labor Code.\n\nHR Department\n\nEmployee's acknowledgment: ____________________   Date: __________"
}
];
