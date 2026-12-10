// HR ENGLISH – tiếng Anh chuyên ngành Nhân sự & luyện phỏng vấn.
// Web tĩnh, không cần build. Dữ liệu học nằm trong js/du-lieu/*.js, tiến độ lưu trong localStorage (tên bắt đầu "hre-"),
// được đồng bộ giữa các máy bằng js/dong-bo.js.
//
// localStorage:
//   hre-bai      { b01: { mo: true, diem: 85, xong: true, luc: "ISO" } }   tiến độ từng bài
//   hre-the      { "b01-0": { hop: 2, han: "2026-12-12" } }                  thẻ từ (lặp lại ngắt quãng)
//   hre-pv       { q01: { lan: 3, tot: 88, cuoi: 75, luc: "ISO" } }          luyện câu phỏng vấn
//   hre-viet     { b01: "bài viết của tôi" }
//   hre-mau      { "offer-letter": { ungVien: "..." } }                      ô đã điền trong mẫu văn bản
//   hre-ngay     ["2026-12-10", ...]                                         các ngày có học (tính chuỗi ngày)
//   hre-cai-dat  { toc: 0.9, giong: "tên giọng", batDau: "2026-12-10", ghiAm: true, tuDocThe: true }
"use strict";

// ================= TIỆN ÍCH =================
function $(s, goc) { return (goc || document).querySelector(s); }
function $$(s, goc) { return Array.prototype.slice.call((goc || document).querySelectorAll(s)); }
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
function docKho(k, macDinh) {
  try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? macDinh : v; } catch (e) { return macDinh; }
}
function ghiKho(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
function ngayChu(d) {
  d = d || new Date();
  function h(n) { return (n < 10 ? "0" : "") + n; }
  return d.getFullYear() + "-" + h(d.getMonth() + 1) + "-" + h(d.getDate());
}
function homNay() { return ngayChu(new Date()); }
function congNgay(chu, n) { var d = new Date(chu + "T00:00:00"); d.setDate(d.getDate() + n); return ngayChu(d); }
function soNgayGiua(a, b) { return Math.round((new Date(b + "T00:00:00") - new Date(a + "T00:00:00")) / 86400000); }
function tron(mang) {
  var a = mang.slice();
  for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
function boNgoac(s) { return String(s).replace(/[\[\]]/g, ""); }
var HEN_BAO = null;
function baoTin(chu) {
  var o = $("#bao-tin");
  if (!o) { o = document.createElement("div"); o.id = "bao-tin"; o.className = "bao-tin"; o.setAttribute("role", "status"); document.body.appendChild(o); }
  o.textContent = chu;
  o.classList.remove("an");
  clearTimeout(HEN_BAO);
  HEN_BAO = setTimeout(function () { o.classList.add("an"); }, 3500);
}
var LA_DIEN_THOAI = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

function caiDat() {
  var cd = docKho("hre-cai-dat", {});
  if (typeof cd.toc !== "number") cd.toc = 0.9;
  if (typeof cd.ghiAm !== "boolean") cd.ghiAm = !LA_DIEN_THOAI;
  if (typeof cd.tuDocThe !== "boolean") cd.tuDocThe = true;
  return cd;
}
function luuCaiDat(thayDoi) { var cd = docKho("hre-cai-dat", {}); Object.keys(thayDoi).forEach(function (k) { cd[k] = thayDoi[k]; }); ghiKho("hre-cai-dat", cd); }

// Ghi nhận hôm nay có học (để tính chuỗi ngày).
function danhDauHoc() {
  var ds = docKho("hre-ngay", []);
  var h = homNay();
  if (ds[ds.length - 1] !== h && ds.indexOf(h) < 0) { ds.push(h); if (ds.length > 400) ds = ds.slice(-400); ghiKho("hre-ngay", ds); }
}
function chuoiNgay() {
  var ds = docKho("hre-ngay", []);
  if (!ds.length) return 0;
  var bo = {}; ds.forEach(function (d) { bo[d] = true; });
  var d = homNay(), n = 0;
  if (!bo[d]) d = congNgay(d, -1);   // hôm nay chưa học thì vẫn giữ chuỗi tới hôm qua
  while (bo[d]) { n++; d = congNgay(d, -1); }
  return n;
}

// ================= DỮ LIỆU =================
BAI.sort(function (a, b) { return a.id < b.id ? -1 : 1; });
// Gộp phần bổ sung (js/du-lieu/bo-sung-*.js): từ và mẫu câu nối vào cuối (mã thẻ từ cũ giữ nguyên), hội thoại thành đoạn 2, 3.
BAI.forEach(function (b) {
  var bs = (window.BO_SUNG || {})[b.id] || {};
  if (bs.tu) b.tu = b.tu.concat(bs.tu);
  if (bs.cau) b.cau = b.cau.concat(bs.cau);
  b.hoiThoaiDs = (Array.isArray(b.hoiThoai) ? b.hoiThoai : [b.hoiThoai]).concat(bs.hoiThoai || []);
});
// Bài chính (26 bài lộ trình) và bài nhánh Giao tiếp (nhom: "gt", số hiệu C1, C2...).
var BAI_CHINH = BAI.filter(function (b) { return !b.nhom; });
var BAI_GT = BAI.filter(function (b) { return b.nhom === "gt"; });
var BAI_THEO_ID = {};
var TU_THEO_ID = {};
BAI_CHINH.forEach(function (b, i) { b.so = i + 1; });
BAI_GT.forEach(function (b, i) { b.so = "C" + (i + 1); });
BAI.forEach(function (b) {
  BAI_THEO_ID[b.id] = b;
  b.tu.forEach(function (t, j) { TU_THEO_ID[b.id + "-" + j] = { id: b.id + "-" + j, en: t[0], vi: t[1], vd: t[2] || "", bai: b.id }; });
});
var PV_THEO_ID = {};
PHONG_VAN.forEach(function (q) { PV_THEO_ID[q.id] = q; });
var MAU_THEO_ID = {};
MAU_VAN_BAN.forEach(function (m) { MAU_THEO_ID[m.id] = m; });
var GIAI_DOAN = [
  { so: 1, ten: "Nền tảng", tuan: "Tuần 1–3", mo: "Nói và viết về chính mình, công việc HR hằng ngày, email, con số." },
  { so: 2, ten: "Nghiệp vụ HR", tuan: "Tuần 4–8", mo: "Tuyển dụng, C&B, BHXH, thuế, hợp đồng, quan hệ lao động, hành chính, báo cáo." },
  { so: 3, ten: "Phỏng vấn", tuan: "Tuần 9–12", mo: "Giới thiệu bản thân, STAR, câu hỏi chuyên môn, lương, làm việc với sếp nước ngoài." }
];

function tienDoBai() { return docKho("hre-bai", {}); }
// Bài chưa xong đầu tiên trong cùng nhánh (mặc định: 26 bài lộ trình chính).
function baiTiepTheo(nhom) {
  var td = tienDoBai();
  var ds = nhom === "gt" ? BAI_GT : BAI_CHINH;
  for (var i = 0; i < ds.length; i++) if (!(td[ds[i].id] && td[ds[i].id].xong)) return ds[i];
  return null;
}
function trangNhanh(b) { return b.nhom === "gt" ? "#/lo-trinh/giao-tiep" : "#/lo-trinh"; }

// ================= ĐỌC TO (Text-to-speech) =================
var GIONG = [];
function napGiong() {
  if (!window.speechSynthesis) return;
  GIONG = speechSynthesis.getVoices().filter(function (v) { return /^en([-_]|$)/i.test(v.lang); });
}
if (window.speechSynthesis) { napGiong(); speechSynthesis.onvoiceschanged = napGiong; }
function chonGiong(thu) {
  var ten = caiDat().giong;
  var uuTien = GIONG.filter(function (v) { return /en[-_]US/i.test(v.lang); });
  if (!uuTien.length) uuTien = GIONG;
  var chinh = GIONG.find(function (v) { return v.name === ten; }) ||
    uuTien.find(function (v) { return /Google|Aria|Jenny|Samantha|Natural/i.test(v.name); }) || uuTien[0];
  if (!thu) return chinh;
  // Giọng thứ hai cho hội thoại: khác giọng chính nếu máy có.
  return uuTien.find(function (v) { return v !== chinh; }) || GIONG.find(function (v) { return v !== chinh; }) || chinh;
}
function docTo(chu, tuyChon) {
  tuyChon = tuyChon || {};
  if (!window.speechSynthesis) { baoTin("Trình duyệt này không đọc được tiếng Anh. Hãy dùng Chrome hoặc Safari."); return null; }
  if (!tuyChon.noiTiep) speechSynthesis.cancel();
  var u = new SpeechSynthesisUtterance(boNgoac(chu));
  u.lang = "en-US";
  u.rate = tuyChon.toc || caiDat().toc;
  var g = chonGiong(tuyChon.giongPhu);
  if (g) u.voice = g;
  if (tuyChon.xong) u.onend = tuyChon.xong;
  speechSynthesis.speak(u);
  return u;
}

// ================= NGHE GIỌNG NÓI (Speech recognition) =================
var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
var NGHE = null;   // { rec, dang, chot, tam, khiDoi, khiXong }
function coTheNghe() { return !!SR; }
function batDauNghe(khiDoi, khiXong, lienTuc) {
  if (!SR) { baoTin("Trình duyệt này chưa nhận dạng giọng nói. Hãy dùng Chrome (máy tính, Android) hoặc Safari (iPhone), hoặc gõ câu trả lời."); return false; }
  dungNghe(true);
  if (window.speechSynthesis) speechSynthesis.cancel();
  var rec = new SR();
  rec.lang = "en-US";
  rec.interimResults = true;
  rec.continuous = !!lienTuc;
  rec.maxAlternatives = 1;
  var phien = { rec: rec, dang: true, chot: "", tam: "", khiDoi: khiDoi, khiXong: khiXong, lienTuc: !!lienTuc };
  NGHE = phien;
  rec.onresult = function (e) {
    var tam = "";
    for (var i = e.resultIndex; i < e.results.length; i++) {
      var r = e.results[i];
      if (r.isFinal) phien.chot += r[0].transcript.trim() + " ";
      else tam += r[0].transcript;
    }
    phien.tam = tam;
    if (phien.khiDoi) phien.khiDoi((phien.chot + tam).trim());
  };
  rec.onerror = function (e) {
    if (e.error === "not-allowed" || e.error === "service-not-allowed") {
      phien.dang = false;
      baoTin("Chưa được phép dùng micro. Bấm biểu tượng ổ khóa cạnh địa chỉ web để cho phép micro.");
    } else if (e.error === "audio-capture") {
      phien.dang = false;
      baoTin("Không tìm thấy micro, hoặc micro đang bị ứng dụng khác dùng.");
    } else if (e.error === "network") {
      phien.dang = false;
      baoTin("Nhận dạng giọng nói cần có mạng.");
    }
  };
  rec.onend = function () {
    // Điện thoại hay tự dừng khi im lặng: nếu người học chưa bấm Dừng thì nghe tiếp.
    if (phien.dang && phien.lienTuc && NGHE === phien) {
      try { rec.start(); return; } catch (e) {}
    }
    phien.dang = false;
    if (NGHE === phien) NGHE = null;
    if (phien.khiXong) phien.khiXong((phien.chot + phien.tam).trim());
  };
  try { rec.start(); } catch (e) { baoTin("Không bật được micro, thử lại."); return false; }
  return true;
}
function dungNghe(huy) {
  if (!NGHE) return;
  var p = NGHE;
  p.dang = false;
  if (huy) { p.khiXong = null; p.khiDoi = null; NGHE = null; }
  try { p.rec.stop(); } catch (e) {}
}

// Ghi âm để nghe lại giọng của mình (MediaRecorder).
var GHI_AM = null;   // { may, manh, luong }
function batDauGhiAm() {
  if (!caiDat().ghiAm || !window.MediaRecorder || !navigator.mediaDevices) return;
  navigator.mediaDevices.getUserMedia({ audio: true }).then(function (luong) {
    var may = new MediaRecorder(luong);
    GHI_AM = { may: may, manh: [], luong: luong };
    may.ondataavailable = function (e) { if (e.data && e.data.size) GHI_AM && GHI_AM.manh.push(e.data); };
    may.start();
  }, function () {});
}
function dungGhiAm(khiCo) {
  if (!GHI_AM) return;
  var g = GHI_AM; GHI_AM = null;
  g.may.onstop = function () {
    g.luong.getTracks().forEach(function (t) { t.stop(); });
    if (g.manh.length && khiCo) khiCo(URL.createObjectURL(new Blob(g.manh, { type: g.may.mimeType || "audio/webm" })));
  };
  try { g.may.stop(); } catch (e) {}
}

// ================= SO SÁNH CÂU NÓI =================
function chuanHoa(s) {
  return " " + String(s).toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/(\d),(\d)/g, "$1$2")
    .replace(/%/g, " percent ")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9'.\s-]/g, " ")
    .replace(/(\D)\.|\.(\D|$)/g, "$1 $2")
    .replace(/-/g, " ")
    .replace(/\s+/g, " ").trim() + " ";
}
function cacTu(s) { return chuanHoa(s).trim().split(" ").filter(Boolean); }

// Câu mẫu so với câu đã nói: từ nào nói được (xanh), từ nào thiếu (đỏ).
function soSanhCau(mau, daNoi) {
  var noi = {}; cacTu(daNoi).forEach(function (t) { noi[t.replace(/'s$/, "")] = true; noi[t] = true; });
  var phan = boNgoac(mau).split(/(\s+)/);
  var tong = 0, dung = 0;
  var html = phan.map(function (p) {
    if (/^\s+$/.test(p) || !p) return p;
    var tu = cacTu(p);
    if (!tu.length) return esc(p);
    tong++;
    var co = tu.every(function (t) { return noi[t] || noi[t.replace(/'s$/, "")]; });
    if (co) dung++;
    return '<span class="' + (co ? "dung" : "sai") + '">' + esc(p) + "</span>";
  }).join("");
  return { diem: tong ? Math.round(dung * 100 / tong) : 0, html: html };
}

// Từ khóa câu phỏng vấn: "a|b" = nói a hoặc b đều tính.
function chamTuKhoa(tuKhoa, daNoi) {
  var noi = chuanHoa(daNoi);
  var kq = tuKhoa.map(function (k) {
    var co = k.split("|").some(function (p) { var c = chuanHoa(p).trim(); return c && noi.indexOf(" " + c + " ") >= 0; });
    return { chu: k.split("|")[0], co: co };
  });
  var dung = kq.filter(function (k) { return k.co; }).length;
  return { ds: kq, diem: tuKhoa.length ? Math.round(dung * 100 / tuKhoa.length) : 0 };
}

// ================= THẺ TỪ (lặp lại ngắt quãng) =================
var KHOANG_ON = [0, 1, 3, 7, 14, 30, 60];   // số ngày tới lần ôn sau, theo "hộp"
function themTuCuaBai(maBai) {
  var bo = docKho("hre-the", {});
  var b = BAI_THEO_ID[maBai];
  if (!b) return 0;
  var them = 0;
  b.tu.forEach(function (t, j) { var id = maBai + "-" + j; if (!bo[id]) { bo[id] = { hop: 0, han: homNay() }; them++; } });
  if (them) ghiKho("hre-the", bo);
  return them;
}
function theDenHan() {
  var bo = docKho("hre-the", {}), h = homNay();
  return Object.keys(bo).filter(function (id) { return TU_THEO_ID[id] && bo[id].han <= h; });
}
function chamThe(id, muc) {   // muc: 0 quên, 1 nhớ, 2 dễ
  var bo = docKho("hre-the", {});
  var t = bo[id] || { hop: 0, han: homNay() };
  if (muc === 0) t.hop = 0;
  else t.hop = Math.min(KHOANG_ON.length - 1, t.hop + muc);
  t.han = congNgay(homNay(), muc === 0 ? 0 : KHOANG_ON[t.hop]);
  bo[id] = t;
  ghiKho("hre-the", bo);
  danhDauHoc();
}

// ================= ĐIỀU HƯỚNG =================
var TRANG_HIEN_TAI = "";
function duongDan() { return (location.hash.replace(/^#\/?/, "") || "").split("/"); }
function hienTrang() {
  dungNghe(true);
  dungGhiAm();
  if (PV_DANG && PV_DANG.hen) clearInterval(PV_DANG.hen);
  if (window.speechSynthesis) speechSynthesis.cancel();
  var p = duongDan();
  var trang = p[0] || "";
  var html;
  if (trang === "" || trang === "trang-chu") html = veTrangChu();
  else if (trang === "lo-trinh") html = veLoTrinh(p[1]);
  else if (trang === "ngu-phap" && NP_THEO_ID[p[1]]) html = veNguPhap(NP_THEO_ID[p[1]], p[2]);
  else if (trang === "email" && EM_THEO_ID[p[1]]) html = veEmail(EM_THEO_ID[p[1]], p[2]);
  else if (trang === "doc" && DH_THEO_ID[p[1]]) html = veDoc(DH_THEO_ID[p[1]], p[2]);
  else if (trang === "bai" && BAI_THEO_ID[p[1]]) html = veBai(BAI_THEO_ID[p[1]], p[2], p[3]);
  else if (trang === "the") html = veTheTu();
  else if (trang === "phong-van" && PV_THEO_ID[p[1]]) html = veCauPhongVan(PV_THEO_ID[p[1]]);
  else if (trang === "phong-van") html = veDanhSachPhongVan();
  else if (trang === "phong-van-thu") html = vePhongVanThu();
  else if (trang === "mau" && MAU_THEO_ID[p[1]]) html = veMau(MAU_THEO_ID[p[1]]);
  else if (trang === "mau") html = veDanhSachMau();
  else if (trang === "tien-do") html = veTienDo();
  else html = veTrangChu();
  $("#trang").innerHTML = html;
  // Đang học từng bước: ẩn thanh menu dưới, chỉ còn nút Tiếp cho đỡ rối.
  document.body.classList.toggle("trong-bai", (trang === "bai" && p[2] !== "on") || trang === "ngu-phap" || ((trang === "email" || trang === "doc") && !!p[1]));
  var khu = trang === "bai" || trang === "ngu-phap" || trang === "email" || trang === "doc" ? "lo-trinh" : trang === "phong-van-thu" ? "phong-van" : (trang || "trang-chu");
  $$(".thanh-duoi a").forEach(function (a) { a.classList.toggle("dang-mo", a.getAttribute("data-khu") === khu); });
  if (TRANG_HIEN_TAI !== location.hash) window.scrollTo(0, 0);
  TRANG_HIEN_TAI = location.hash;
  if (typeof SAU_KHI_VE === "function") { var f = SAU_KHI_VE; SAU_KHI_VE = null; f(); }
}
var SAU_KHI_VE = null;

function nutDoc(chu, nhan) {
  return '<button type="button" class="nut-tron" data-doc="' + esc(boNgoac(chu)) + '" aria-label="' + esc(nhan || "Nghe") + '" title="Nghe">🔊</button>';
}

// ================= TRANG CHỦ =================
function veTrangChu() {
  var cd = caiDat();
  var td = tienDoBai();
  var xong = BAI_CHINH.filter(function (b) { return td[b.id] && td[b.id].xong; }).length;
  var tuan = cd.batDau ? Math.min(12, Math.floor(soNgayGiua(cd.batDau, homNay()) / 7) + 1) : 1;
  var tiep = baiTiepTheo();
  var denHan = theDenHan().length;
  var pv = docKho("hre-pv", {});
  var daLuyen = Object.keys(pv).length;
  // Câu phỏng vấn gợi ý: câu chưa luyện hoặc điểm thấp nhất (bỏ nhóm hỏi lại).
  var goiY = PHONG_VAN.filter(function (q) { return q.nhom !== "hoi-lai"; })
    .slice().sort(function (a, b) { return ((pv[a.id] || {}).tot || -1) - ((pv[b.id] || {}).tot || -1); })[0];

  var html = '<section class="the noi-bat"><p class="ghi-chu nho">Lộ trình 12 tuần · Tuần ' + tuan + "</p>" +
    "<h1>Chào Linh 👋</h1>" +
    '<p class="ghi-chu">Mục tiêu: làm việc và phỏng vấn tự tin bằng tiếng Anh ở công ty FDI và công ty Âu – Mỹ.</p>' +
    '<div class="thanh" aria-label="Tiến độ"><i style="width:' + Math.round(xong * 100 / BAI_CHINH.length) + '%"></i></div>' +
    '<p class="ghi-chu nho" style="margin-top:6px">Đã xong ' + xong + "/" + BAI_CHINH.length + " bài · Chuỗi " + chuoiNgay() + " ngày học</p></section>";

  html += '<section class="the"><h2>Hôm nay học gì?</h2><ul class="ds">';
  if (tiep) {
    html += '<li><span class="nhan-nho">Bài học</span><div class="noi-dung"><b>Bài ' + tiep.so + ": " + esc(tiep.tenVi) + '</b><div class="phu">' + esc(tiep.ten) + " · khoảng 20 phút</div></div>" +
      '<a class="nut-chinh" href="#/bai/' + tiep.id + '">Học</a></li>';
  } else {
    html += '<li><span class="nhan-nho xanh">Xong</span><div class="noi-dung"><b>Bạn đã học hết 26 bài!</b><div class="phu">Tập trung ôn thẻ từ và phỏng vấn thử.</div></div></li>';
  }
  var np = nguPhapTiepTheo();
  if (np) {
    html += '<li><span class="nhan-nho xanh">Ngữ pháp</span><div class="noi-dung"><b>' + esc(np.tenVi) + '</b><div class="phu">' + esc(np.ten) + " · khoảng 15 phút</div></div>" +
      '<a class="nut-gat" href="#/ngu-phap/' + np.id + '">Học</a></li>';
  }
  var gt = baiTiepTheo("gt");
  if (gt) {
    html += '<li><span class="nhan-nho xanh">Giao tiếp</span><div class="noi-dung"><b>Bài ' + gt.so + ": " + esc(gt.tenVi) + '</b><div class="phu">' + esc(gt.ten) + " · Tuần " + gt.tuan + "</div></div>" +
      '<a class="nut-gat" href="#/bai/' + gt.id + '">Học</a></li>';
  }
  var em = emailTiepTheo();
  if (em) {
    html += '<li><span class="nhan-nho">Email</span><div class="noi-dung"><b>' + esc(em.tenVi) + '</b><div class="phu">Đọc và viết trả lời · khoảng 15 phút</div></div>' +
      '<a class="nut-gat" href="#/email/' + em.id + '">Viết</a></li>';
  }
  var dh = docTiepTheo();
  if (dh) {
    html += '<li><span class="nhan-nho vang">Đọc</span><div class="noi-dung"><b>' + esc(dh.tenVi) + '</b><div class="phu">' + esc(dh.loai) + " · khoảng 15 phút</div></div>" +
      '<a class="nut-gat" href="#/doc/' + dh.id + '">Đọc</a></li>';
  }
  html += '<li><span class="nhan-nho">Nghe chép</span><div class="noi-dung"><b>Nghe và gõ lại 10 câu</b><div class="phu">Câu từ các bài đã học · khoảng 10 phút</div></div>' +
    '<a class="nut-gat" href="#/lo-trinh/chep">Chép</a></li>';
  html += '<li><span class="nhan-nho vang">Thẻ từ</span><div class="noi-dung"><b>' + (denHan ? denHan + " thẻ cần ôn" : "Không có thẻ đến hạn") + '</b><div class="phu">Khoảng 10 phút</div></div>' +
    '<a class="nut-gat" href="#/the">Ôn</a></li>';
  if (goiY) {
    html += '<li><span class="nhan-nho do">Nói</span><div class="noi-dung"><b>' + esc(goiY.hoi) + '</b><div class="phu">' + esc(goiY.hoiVi) + "</div></div>" +
      '<a class="nut-gat" href="#/phong-van/' + goiY.id + '">Luyện</a></li>';
  }
  html += "</ul></section>";

  html += '<div class="luoi-so" style="margin-bottom:14px">' +
    '<div class="o-so"><b>' + Object.keys(docKho("hre-the", {})).length + "</b><span>từ trong bộ thẻ</span></div>" +
    '<div class="o-so"><b>' + daLuyen + "/" + PHONG_VAN.length + "</b><span>câu phỏng vấn đã luyện</span></div>" +
    '<div class="o-so"><b>' + chuoiNgay() + "</b><span>ngày học liên tiếp</span></div></div>";

  html += '<section class="the"><h2>Một buổi học 45–60 phút</h2><ol class="ghi-chu" style="padding-left:20px;margin:0">' +
    "<li><b>10 phút</b> ôn thẻ từ (nghe và đọc to từng từ).</li>" +
    "<li><b>20 phút</b> một bài học: từ vựng → mẫu câu (bấm 🎤 để nói thử) → hội thoại → bài tập.</li>" +
    "<li><b>15 phút</b> luyện nói 2–3 câu phỏng vấn, ghi âm và nghe lại.</li>" +
    "<li><b>5–10 phút</b> viết: bài viết trong bài học hoặc điền một mẫu văn bản.</li></ol>" +
    '<p class="ghi-chu nho" style="margin-top:8px">Từ tuần 9 trở đi, mỗi tuần làm 1–2 buổi <a href="#/phong-van-thu">phỏng vấn thử</a> trọn bộ.</p></section>';
  return html;
}

// ================= LỘ TRÌNH =================
// Các nhánh học. Thêm nhánh mới: thêm một dòng ở đây và một hàm vẽ danh sách.
var NHANH = [["", "Nghiệp vụ HR"], ["ngu-phap", "Ngữ pháp"], ["giao-tiep", "Giao tiếp"], ["email", "Email"], ["doc", "Đọc"], ["chep", "Nghe chép"]];
function veLoTrinh(nhanh) {
  nhanh = nhanh || "";
  var html = "<h1>Lộ trình 12 tuần</h1>" +
    '<nav class="tab-bai">' + NHANH.map(function (n) {
      return '<a href="#/lo-trinh' + (n[0] ? "/" + n[0] : "") + '"' + (n[0] === nhanh ? ' class="dang-mo"' : "") + ">" + n[1] + "</a>";
    }).join("") + "</nav>";
  if (nhanh === "ngu-phap") return html + veDsNguPhap();
  if (nhanh === "giao-tiep") return html + veDsGiaoTiep();
  if (nhanh === "email") return html + veDsEmail();
  if (nhanh === "doc") return html + veDsDoc();
  if (nhanh === "chep") return html + veChep();
  var td = tienDoBai();
  html += '<p class="ghi-chu">Học theo thứ tự. Mỗi bài có từ vựng, mẫu câu, hội thoại thực tế và bài tập. Xong bài khi bài tập đạt từ 70%.</p>';
  GIAI_DOAN.forEach(function (gd) {
    var ds = BAI.filter(function (b) { return b.giaiDoan === gd.so; });
    var xong = ds.filter(function (b) { return td[b.id] && td[b.id].xong; }).length;
    html += '<section class="the"><p class="nhan-nho vang">' + gd.tuan + "</p><h2 style=\"margin-top:6px\">Giai đoạn " + gd.so + ": " + gd.ten + "</h2>" +
      '<p class="ghi-chu">' + gd.mo + "</p>" +
      '<div class="thanh" style="margin-bottom:12px"><i style="width:' + Math.round(xong * 100 / ds.length) + '%"></i></div>';
    ds.forEach(function (b) {
      var t = td[b.id] || {};
      var lop = t.xong ? "xong" : t.mo ? "dang-hoc" : "";
      html += '<a class="dong-bai ' + lop + '" href="#/bai/' + b.id + '"><span class="so-bai">' + (t.xong ? "✓" : b.so) + "</span>" +
        '<span style="flex:1;min-width:0"><span class="ten">' + esc(b.tenVi) + '</span><br><span class="phu">' + esc(b.ten) + " · Tuần " + b.tuan +
        (t.diem != null ? " · Bài tập " + t.diem + "%" : "") + "</span></span></a>";
    });
    if (gd.so === 3) html += '<a class="nut-chinh" href="#/phong-van-thu" style="margin-top:6px">Phỏng vấn thử trọn bộ</a>';
    html += "</section>";
  });
  return html;
}
function veDsGiaoTiep() {
  var td = tienDoBai();
  var xong = BAI_GT.filter(function (b) { return (td[b.id] || {}).xong; }).length;
  return '<section class="the"><h2>Giao tiếp hằng ngày và họp hành</h2><p class="ghi-chu">' + BAI_GT.length + " bài: chào hỏi, điện thoại, nhờ việc, hỏi lại khi không hiểu, xin lỗi, báo cáo trong họp, nêu ý kiến, họp online, chủ trì họp, làm việc với sếp nước ngoài. Học xen kẽ với bài nghiệp vụ, theo tuần gợi ý.</p>" +
    '<div class="thanh" style="margin-bottom:12px"><i style="width:' + Math.round(xong * 100 / BAI_GT.length) + '%"></i></div>' +
    BAI_GT.map(function (b) {
      var t = td[b.id] || {};
      var lop = t.xong ? "xong" : t.mo ? "dang-hoc" : "";
      return '<a class="dong-bai ' + lop + '" href="#/bai/' + b.id + '"><span class="so-bai">' + (t.xong ? "✓" : b.so) + "</span>" +
        '<span style="flex:1;min-width:0"><span class="ten">' + esc(b.tenVi) + '</span><br><span class="phu">' + esc(b.ten) + " · Tuần " + b.tuan +
        (t.diem != null ? " · Bài tập " + t.diem + "%" : "") + "</span></span></a>";
    }).join("") + "</section>";
}
function veDsNguPhap() {
  var td = tienDoNguPhap();
  var xong = NGU_PHAP.filter(function (g) { return (td[g.id] || {}).xong; }).length;
  return '<section class="the"><h2>Ngữ pháp công sở</h2><p class="ghi-chu">12 bài ngắn (~15 phút), mỗi bài gắn với một việc HR. Học xen kẽ với bài nghiệp vụ, theo tuần gợi ý.</p>' +
    '<div class="thanh" style="margin-bottom:12px"><i style="width:' + Math.round(xong * 100 / NGU_PHAP.length) + '%"></i></div>' +
    NGU_PHAP.slice().sort(function (a, b) { return a.tuan - b.tuan || a.so - b.so; }).map(function (g) {
      var t = td[g.id] || {};
      var lop = t.xong ? "xong" : t.buoc ? "dang-hoc" : "";
      return '<a class="dong-bai ' + lop + '" href="#/ngu-phap/' + g.id + '"><span class="so-bai">' + (t.xong ? "✓" : "G" + g.so) + "</span>" +
        '<span style="flex:1;min-width:0"><span class="ten">' + esc(g.tenVi) + '</span><br><span class="phu">' + esc(g.ten) + " · Tuần " + g.tuan +
        (t.diem != null ? " · Bài tập " + t.diem + "%" : "") + "</span></span></a>";
    }).join("") + "</section>";
}

// ================= BÀI HỌC =================
var TAB_BAI = [["tu", "Từ vựng"], ["cau", "Mẫu câu"], ["hoi-thoai", "Hội thoại"], ["ghi-chu", "Lưu ý"], ["viet", "Viết"], ["bai-tap", "Bài tập"]];

// Bài học đi từng bước: #/bai/<mã>/<số bước>. Mỗi màn hình một việc, nút Tiếp ở đáy.
// Kiểu danh sách (ôn nhanh cả bài): #/bai/<mã>/on/<tab>.
function veBai(b, p2, p3) {
  var td = tienDoBai();
  if (!td[b.id] || !td[b.id].mo) { td[b.id] = td[b.id] || {}; td[b.id].mo = true; ghiKho("hre-bai", td); }
  themTuCuaBai(b.id);   // chỉ thêm từ còn thiếu (kể cả từ bổ sung sau này)
  if (p2 === "on") return veBaiOnNhanh(b, p3 || "tu");
  var buoc = cacBuoc(b);
  var n = /^\d+$/.test(p2 || "") ? +p2 : (td[b.id].buoc || 0);
  if (n >= buoc.length) n = buoc.length - 1;
  if (td[b.id].buoc !== n) { td[b.id].buoc = n; ghiKho("hre-bai", td); }
  return veBuoc(b, buoc, n);
}

function cacBuoc(b) {
  var ds = [{ phan: "mo" }];
  b.tu.forEach(function (t, i) { ds.push({ phan: "tu", i: i }); });
  b.cau.forEach(function (c, i) { ds.push({ phan: "cau", i: i }); });
  b.hoiThoaiDs.forEach(function (h, i) { ds.push({ phan: "hoi-thoai", i: i }); });
  ds.push({ phan: "ghi-chu" });
  if (b.viet) ds.push({ phan: "viet" });
  ds.push({ phan: "bai-tap" });
  return ds;
}
var TEN_PHAN = { mo: "Bắt đầu", tu: "Từ vựng", cau: "Mẫu câu", "hoi-thoai": "Hội thoại", "ghi-chu": "Lưu ý", viet: "Viết", "bai-tap": "Bài tập" };
var HT = null;   // hội thoại đang hiện: { bai, hien }

function veBuoc(b, buoc, n) {
  var s = buoc[n];
  var phanDs = [];
  buoc.forEach(function (x, k) { if (x.phan !== "mo" && !phanDs.some(function (p) { return p.phan === x.phan; })) phanDs.push({ phan: x.phan, dau: k }); });
  var soCuaPhan = buoc.filter(function (x) { return x.phan === s.phan; }).length;
  var thuTu = s.i != null ? " " + (s.i + 1) + "/" + soCuaPhan : "";
  var html = '<div class="dau-buoc"><a href="' + trangNhanh(b) + '" class="dong-bai-x" aria-label="Thoát bài">✕</a>' +
    '<div style="flex:1;min-width:0"><div class="ghi-chu nho">Bài ' + b.so + " · " + TEN_PHAN[s.phan] + thuTu + "</div>" +
    '<div class="thanh"><i style="width:' + Math.round(n * 100 / (buoc.length - 1)) + '%"></i></div></div></div>' +
    '<nav class="phan-bai">' + phanDs.map(function (p) {
      var lop = p.phan === s.phan ? "dang-mo" : p.dau < n ? "da-qua" : "";
      return '<a href="#/bai/' + b.id + "/" + p.dau + '" class="' + lop + '">' + (lop === "da-qua" ? "✓ " : "") + TEN_PHAN[p.phan] + "</a>";
    }).join("") + "</nav>";

  var nutTiep = "Tiếp →";
  var anThanh = false;
  if (s.phan === "mo") {
    html += '<section class="the buoc-the"><p class="nhan-nho vang">Bài ' + b.so + " · Tuần " + b.tuan + "</p>" +
      '<h1 style="margin-top:8px">' + esc(b.tenVi) + '</h1><p class="ghi-chu">' + esc(b.ten) + "</p>" +
      '<p><b>Mục tiêu:</b> ' + esc(b.mucTieu) + "</p>" +
      '<ol class="ds-buoc">' + phanDs.map(function (p) {
        var so = buoc.filter(function (x) { return x.phan === p.phan; }).length;
        return "<li>" + TEN_PHAN[p.phan] + (so > 1 ? ' <span class="ghi-chu nho">(' + so + ")</span>" : "") + "</li>";
      }).join("") + "</ol>" +
      '<p class="ghi-chu nho">Khoảng 40 phút, nên chia 2 buổi (buổi 1: từ vựng; buổi 2: mẫu câu, hội thoại, bài tập). Bật loa, ngồi chỗ có thể đọc to. Thoát giữa chừng thì lần sau vào lại đúng chỗ đang học.</p>' +
      '<p class="nho"><a href="#/bai/' + b.id + '/on/tu">Xem cả bài dạng danh sách (ôn nhanh)</a></p></section>';
    nutTiep = "Bắt đầu học →";
  } else if (s.phan === "tu") {
    var t = b.tu[s.i];
    html += '<section class="the buoc-the giua"><div class="tu-lon">' + esc(t[0]) + "</div>" +
      '<button type="button" class="nut-loa" data-doc="' + esc(t[0]) + '" aria-label="Nghe">🔊</button>' +
      '<div class="nghia-lon">' + esc(t[1]) + "</div>" +
      (t[2] ? '<div class="vi-du-lon"><span>' + esc(t[2]) + '</span> <button type="button" class="nut-tron" data-doc="' + esc(t[2]) + '" aria-label="Nghe câu ví dụ">🔊</button></div>' : "") +
      '<button type="button" class="nut-gat nut-mic nut-to" data-noi-mau="' + esc(t[0]) + '" data-kq="kq-buoc">🎤 Đọc thử từ này</button>' +
      '<div class="ket-qua-noi an" id="kq-buoc"></div></section>';
    SAU_KHI_VE = function () { docTo(t[0]); };
  } else if (s.phan === "cau") {
    var c = b.cau[s.i];
    html += '<section class="the buoc-the giua"><p class="ghi-chu nho">Nghe, rồi bấm 🎤 và đọc to theo</p>' +
      '<div class="cau-lon">' + esc(c[0]).replace(/\[([^\]]+)\]/, "<b>$1</b>") + "</div>" +
      '<button type="button" class="nut-loa" data-doc="' + esc(boNgoac(c[0])) + '" aria-label="Nghe">🔊</button>' +
      '<button type="button" class="nut-gat" data-doc-cham="' + esc(boNgoac(c[0])) + '">🐢 Nghe chậm</button>' +
      '<div class="nghia-lon" style="font-size:1rem">' + esc(c[1]) + "</div>" +
      '<button type="button" class="nut-gat nut-mic nut-to" data-noi-mau="' + esc(c[0]) + '" data-kq="kq-buoc">🎤 Đọc theo</button>' +
      '<div class="ket-qua-noi an" id="kq-buoc"></div></section>';
    SAU_KHI_VE = function () { docTo(c[0]); };
  } else if (s.phan === "hoi-thoai") {
    var ht = b.hoiThoaiDs[s.i];
    var anViCu = HT && HT.anVi;
    if (!HT || HT.bai !== b.id || HT.doan !== s.i) HT = { bai: b.id, doan: s.i, hien: 1, anVi: anViCu };
    html += '<section class="the"><p><b>Bối cảnh:</b> ' + esc(ht.boiCanh) + "</p>" +
      '<div class="hang-nut" style="margin:6px 0 0"><label class="ghi-chu nho"><input type="checkbox" id="an-vi-ht"' + (HT.anVi ? " checked" : "") + "> Ẩn tiếng Việt</label>" +
      '<button type="button" class="nut-gat" id="nghe-lai-ht" style="padding:5px 12px">▶ Nghe lại từ đầu</button></div></section>' +
      '<div class="chat' + (HT.anVi ? " an-vi" : "") + '" id="chat">' + ht.loi.slice(0, HT.hien).map(veBongChat).join("") + "</div>";
    var conLai = ht.loi.length - HT.hien;
    if (conLai > 0) nutTiep = "Câu tiếp (" + conLai + ") ↓";
    var cuoi = ht.loi[HT.hien - 1];
    SAU_KHI_VE = function () { docTo(cuoi[1], { giongPhu: !laLinh(cuoi[0]) }); cuonXuongCuoi(); };
  } else if (s.phan === "ghi-chu") {
    html += veTabGhiChu(b);
  } else if (s.phan === "viet") {
    html += veTabViet(b);
  } else if (s.phan === "bai-tap") {
    html += '<div id="bai-tap"></div>';
    anThanh = true;
    SAU_KHI_VE = function () { batDauBaiTap(b); };
  }

  if (!anThanh) {
    html += '<div class="thanh-buoc">' +
      (n > 0 ? '<a class="nut-gat nut-lui" href="#/bai/' + b.id + "/" + (n - 1) + '" aria-label="Bước trước">←</a>' : '<a class="nut-gat nut-lui" href="' + trangNhanh(b) + '" aria-label="Thoát">✕</a>') +
      '<button type="button" class="nut-chinh nut-tiep" id="nut-tiep-buoc" data-bai="' + b.id + '" data-n="' + n + '">' + nutTiep + "</button></div>";
  }
  return html;
}
function laLinh(ai) { return /^Linh/.test(ai); }
function veBongChat(l) {
  var minh = laLinh(l[0]);
  return '<div class="bong' + (minh ? " cua-minh" : "") + '"><div class="ai">' + esc(l[0]) + "</div>" +
    '<div class="cau-en">' + esc(l[1]) + '</div><div class="cau-vi">' + esc(l[2]) + "</div>" +
    '<button type="button" class="nut-tron nho-loa" data-doc="' + esc(l[1]) + '" aria-label="Nghe">🔊</button></div>';
}
function cuonXuongCuoi() {
  var bong = $$("#chat .bong");
  if (bong.length > 1 && bong[bong.length - 1].scrollIntoView) bong[bong.length - 1].scrollIntoView({ behavior: "smooth", block: "center" });
}
function buocTiep(maBai, n) {
  var b = BAI_THEO_ID[maBai];
  var buoc = cacBuoc(b);
  var ht = buoc[n].phan === "hoi-thoai" ? b.hoiThoaiDs[buoc[n].i] : null;
  if (ht && HT && HT.bai === maBai && HT.doan === buoc[n].i && HT.hien < ht.loi.length) {
    var l = ht.loi[HT.hien];
    HT.hien++;
    $("#chat").insertAdjacentHTML("beforeend", veBongChat(l));
    docTo(l[1], { giongPhu: !laLinh(l[0]) });
    cuonXuongCuoi();
    var conLai = ht.loi.length - HT.hien;
    $("#nut-tiep-buoc").textContent = conLai > 0 ? "Câu tiếp (" + conLai + ") ↓" : "Tiếp →";
    return;
  }
  location.hash = "#/bai/" + maBai + "/" + Math.min(n + 1, buoc.length - 1);
}

function veBaiOnNhanh(b, tab) {
  var tabs = TAB_BAI.filter(function (t) { return t[0] !== "viet" || b.viet; });
  if (!tabs.some(function (t) { return t[0] === tab; })) tab = "tu";
  var html = '<p class="ghi-chu nho"><a href="#/bai/' + b.id + '">← Học từng bước</a> · Bài ' + b.so + " · Ôn nhanh</p>" +
    "<h1>" + esc(b.tenVi) + '</h1><p class="ghi-chu">' + esc(b.ten) + " — " + esc(b.mucTieu) + "</p>" +
    '<nav class="tab-bai">' + tabs.map(function (t) {
      return '<a href="#/bai/' + b.id + "/on/" + t[0] + '"' + (t[0] === tab ? ' class="dang-mo"' : "") + ">" + t[1] + "</a>";
    }).join("") + "</nav>";
  if (tab === "tu") html += veTabTu(b);
  else if (tab === "cau") html += veTabCau(b);
  else if (tab === "hoi-thoai") html += veTabHoiThoai(b);
  else if (tab === "ghi-chu") html += veTabGhiChu(b);
  else if (tab === "viet") html += veTabViet(b);
  else if (tab === "bai-tap") { html += '<div id="bai-tap"></div>'; SAU_KHI_VE = function () { batDauBaiTap(b); }; }
  // Nút sang tab sau
  var vt = tabs.map(function (t) { return t[0]; }).indexOf(tab);
  if (vt >= 0 && vt < tabs.length - 1) {
    html += '<div class="hang-nut"><a class="nut-chinh" href="#/bai/' + b.id + "/on/" + tabs[vt + 1][0] + '">Tiếp: ' + tabs[vt + 1][1] + " →</a></div>";
  }
  return html;
}

function veTabTu(b) {
  return '<section class="the"><p class="ghi-chu nho">Bấm 🔊 để nghe, đọc to theo 2–3 lần. Các từ này đã có trong bộ thẻ từ để ôn hằng ngày.</p><ul class="ds">' +
    b.tu.map(function (t) {
      return "<li>" + nutDoc(t[0]) + '<div class="noi-dung"><b>' + esc(t[0]) + '</b> — <span>' + esc(t[1]) + "</span>" +
        (t[2] ? '<div class="vi-du">' + esc(t[2]) + " " + '<button type="button" class="nut-tron" style="width:28px;height:28px;font-size:.8rem" data-doc="' + esc(t[2]) + '" aria-label="Nghe câu ví dụ">🔊</button></div>' : "") +
        "</div></li>";
    }).join("") + "</ul></section>";
}

function veTabCau(b) {
  return '<section class="the"><p class="ghi-chu nho">Nghe 🔊 rồi bấm 🎤 và đọc to câu. Từ màu xanh là đọc đúng, màu đỏ là máy chưa nghe ra: đọc chậm và rõ hơn.</p><ul class="ds">' +
    b.cau.map(function (c, i) {
      return "<li>" + nutDoc(c[0]) + '<div class="noi-dung"><b>' + esc(boNgoac(c[0])) + '</b><div class="phu">' + esc(c[1]) + '</div>' +
        '<div class="ket-qua-noi an" id="kq-cau-' + i + '"></div></div>' +
        '<button type="button" class="nut-tron nut-mic" data-noi-mau="' + esc(c[0]) + '" data-kq="kq-cau-' + i + '" aria-label="Nói thử câu này" title="Nói thử">🎤</button></li>';
    }).join("") + "</ul></section>";
}

function veTabHoiThoai(b) {
  return '<div class="hang-nut"><label class="ghi-chu nho"><input type="checkbox" id="an-vi"> Ẩn tiếng Việt</label>' +
    '<label class="ghi-chu nho"><input type="checkbox" id="dong-vai"> Đóng vai Linh (che câu của Linh, tự nói)</label></div>' +
    b.hoiThoaiDs.map(function (h, k) {
      return '<section class="the"><p class="nhan-nho">Hội thoại ' + (k + 1) + "/" + b.hoiThoaiDs.length + '</p><p style="margin-top:6px"><b>Bối cảnh:</b> ' + esc(h.boiCanh) + "</p>" +
        '<div class="hang-nut"><button type="button" class="nut-chinh" data-nghe-doan="' + k + '">▶ Nghe cả đoạn</button></div>' +
        '<div class="hoi-thoai" id="hoi-thoai-' + k + '">' + h.loi.map(function (l, i) {
          return '<div class="loi' + (laLinh(l[0]) ? " cua-toi" : "") + '" data-loi="' + i + '"><div class="ai">' + esc(l[0]) + "</div>" +
            '<div class="noi-dung" style="flex:1"><div class="cau-en">' + esc(l[1]) + '</div><div class="cau-vi">' + esc(l[2]) + "</div></div>" +
            nutDoc(l[1]) + "</div>";
        }).join("") + "</div></section>";
    }).join("");
}

function veTabGhiChu(b) {
  var html = '<section class="the"><h2>Lưu ý và mẹo</h2><ul style="padding-left:20px;margin:0">' +
    b.ghiChu.map(function (g) { return '<li style="margin-bottom:8px">' + esc(g) + "</li>"; }).join("") + "</ul></section>";
  if (b.mau && b.mau.length) {
    html += '<section class="the"><h2>Mẫu văn bản liên quan</h2>' + b.mau.map(function (id) {
      var m = MAU_THEO_ID[id];
      return m ? '<a class="dong-bai" href="#/mau/' + id + '"><span class="so-bai">✉</span><span><span class="ten">' + esc(m.tenVi) + '</span><br><span class="phu">' + esc(m.ten) + "</span></span></a>" : "";
    }).join("") + "</section>";
  }
  return html;
}

function veTabViet(b) {
  var nhap = docKho("hre-viet", {})[b.id] || "";
  return '<section class="the"><h2>Bài viết</h2><p>' + esc(b.viet.de) + "</p>" +
    '<textarea id="o-viet" data-bai="' + b.id + '" placeholder="Viết bằng tiếng Anh ở đây. Bài viết được tự lưu.">' + esc(nhap) + "</textarea>" +
    '<details><summary>Xem bài mẫu</summary><div class="tra-loi-mau" style="margin-top:8px;white-space:pre-wrap">' + esc(b.viet.mau) + "</div>" +
    '<div class="hang-nut">' + nutDoc(b.viet.mau, "Nghe bài mẫu") + '<span class="ghi-chu nho">So sánh với bài của bạn: cấu trúc, từ nối, cách mở và kết.</span></div></details></section>';
}

// ---------- Bài tập (tạo tự động từ từ vựng và mẫu câu) ----------
var BT = null;   // { bai, ds: [câu hỏi], vt, dung, sai: [] }
function taoCauHoi(b) {
  var tu = b.tu.map(function (t, j) { return { id: b.id + "-" + j, en: t[0], vi: t[1] }; });
  function phuongAn(dung, truong, nguon) {
    var khac = tron(nguon.filter(function (x) { return x[truong] !== dung[truong]; })).slice(0, 3).map(function (x) { return x[truong]; });
    return tron([dung[truong]].concat(khac));
  }
  var ds = [];
  var tuTron = tron(tu);
  tuTron.slice(0, 5).forEach(function (t) {
    ds.push({ loai: "nghia", de: t.en, doc: t.en, goiY: "Nghĩa tiếng Việt là gì?", pa: phuongAn(t, "vi", tu), dung: t.vi, tuId: t.id });
  });
  tuTron.slice(5, 9).forEach(function (t) {
    ds.push({ loai: "nguoc", de: t.vi, goiY: "Tiếng Anh là gì?", pa: phuongAn(t, "en", tu), dung: t.en, tuId: t.id });
  });
  tuTron.slice(9, 11).forEach(function (t) {
    ds.push({ loai: "nghe", de: "🔊 Nghe và chọn từ đúng", doc: t.en, goiY: "Bấm 🔊 để nghe lại.", pa: phuongAn(t, "en", tu), dung: t.en, tuId: t.id });
  });
  // Điền từ: lấy từ trong [ngoặc] của mẫu câu, phương án sai lấy từ các câu khác (cả bài khác nếu thiếu).
  var khoTuDien = [];
  BAI.forEach(function (bb) { bb.cau.forEach(function (c) { var m = /\[([^\]]+)\]/.exec(c[0]); if (m) khoTuDien.push(m[1]); }); });
  tron(b.cau).slice(0, 4).forEach(function (c) {
    var m = /\[([^\]]+)\]/.exec(c[0]);
    if (!m) return;
    var dung = m[1];
    var trongBai = b.cau.map(function (x) { var k = /\[([^\]]+)\]/.exec(x[0]); return k ? k[1] : null; }).filter(function (x) { return x && x.toLowerCase() !== dung.toLowerCase(); });
    var sai = tron(trongBai).concat(tron(khoTuDien)).filter(function (x, i, a) { return x.toLowerCase() !== dung.toLowerCase() && a.indexOf(x) === i; }).slice(0, 3);
    ds.push({ loai: "dien", de: c[0].replace(/\[[^\]]+\]/, "_____"), goiY: c[1], pa: tron([dung].concat(sai)), dung: dung, doc: boNgoac(c[0]) });
  });
  return tron(ds);
}
function batDauBaiTap(b) {
  BT = { bai: b, ds: taoCauHoi(b), vt: 0, dung: 0, sai: [] };
  veCauBaiTap();
}
function veCauBaiTap() {
  var o = $("#bai-tap");
  if (!o || !BT) return;
  if (BT.vt >= BT.ds.length) { veKetQuaBaiTap(); return; }
  var c = BT.ds[BT.vt];
  o.innerHTML = '<section class="the"><p class="ghi-chu nho">Câu ' + (BT.vt + 1) + "/" + BT.ds.length + " · Đúng " + BT.dung + "</p>" +
    '<div class="thanh" style="margin-bottom:12px"><i style="width:' + Math.round(BT.vt * 100 / BT.ds.length) + '%"></i></div>' +
    '<div class="hang-nut" style="margin:0"><div class="cau-hoi-lon" style="flex:1">' + esc(c.de) + "</div>" + (c.doc && c.loai !== "dien" ? nutDoc(c.doc) : "") + "</div>" +
    '<p class="ghi-chu">' + esc(c.goiY) + "</p>" +
    '<div class="lua-chon">' + c.pa.map(function (p, i) { return '<button type="button" data-chon="' + i + '">' + esc(p) + "</button>"; }).join("") + "</div>" +
    '<div id="phan-hoi"></div></section>';
  if (c.loai === "nghe" || c.loai === "nghia") setTimeout(function () { docTo(c.doc); }, 250);
}
function chonDapAn(i) {
  var c = BT.ds[BT.vt];
  var chon = c.pa[i];
  var dung = chon === c.dung;
  $$(".lua-chon button").forEach(function (nut, k) {
    nut.disabled = true;
    if (c.pa[k] === c.dung) nut.classList.add("dung");
    else if (k === i) nut.classList.add("sai");
  });
  if (dung) BT.dung++;
  else { BT.sai.push(c); if (c.tuId) chamThe(c.tuId, 0); }
  var giai = c.loai === "dien" ? "<b>" + esc(c.doc) + "</b><br>" + esc(c.goiY) : c.tuId ? "<b>" + esc(TU_THEO_ID[c.tuId].en) + "</b> — " + esc(TU_THEO_ID[c.tuId].vi) : "";
  $("#phan-hoi").innerHTML = '<div class="phan-hoi ' + (dung ? "dung" : "sai") + '">' + (dung ? "✓ Chính xác!" : "✗ Chưa đúng. Đáp án: <b>" + esc(c.dung) + "</b>") +
    (giai ? '<div style="margin-top:6px">' + giai + "</div>" : "") + '</div><div class="hang-nut"><button type="button" class="nut-chinh" id="cau-tiep">' +
    (BT.vt + 1 < BT.ds.length ? "Câu tiếp →" : "Xem kết quả") + "</button></div>";
  if (c.doc) docTo(c.doc);
  var nut = $("#cau-tiep"); if (nut) nut.focus();
}
function veKetQuaBaiTap() {
  var diem = Math.round(BT.dung * 100 / BT.ds.length);
  var td = tienDoBai();
  var t = td[BT.bai.id] || {};
  t.mo = true;
  t.diem = Math.max(t.diem || 0, diem);
  if (diem >= 70) t.xong = true;
  t.luc = new Date().toISOString();
  td[BT.bai.id] = t;
  ghiKho("hre-bai", td);
  danhDauHoc();
  var tiep = baiTiepTheo(BT.bai.nhom);
  $("#bai-tap").innerHTML = '<section class="the" style="text-align:center"><div class="diem-lon">' + diem + "%</div>" +
    "<p>" + (diem >= 90 ? "Xuất sắc! 🎉" : diem >= 70 ? "Đạt! Bài này đã hoàn thành. ✓" : "Chưa đạt 70%. Xem lại từ vựng và mẫu câu rồi làm lại nhé.") + "</p>" +
    (BT.sai.length ? '<div style="text-align:left"><h3>Câu làm sai</h3><ul class="ds">' + BT.sai.map(function (c) {
      return "<li>" + (c.doc ? nutDoc(c.doc) : "") + '<div class="noi-dung"><b>' + esc(c.loai === "dien" ? c.doc : c.dung) + '</b><div class="phu">' + esc(c.loai === "dien" ? c.goiY : c.de) + "</div></div></li>";
    }).join("") + '</ul><p class="ghi-chu nho">Các từ làm sai đã được đưa lên đầu bộ thẻ từ để ôn lại hôm nay.</p></div>' : "") +
    '<div class="hang-nut" style="justify-content:center"><button type="button" class="nut-gat" id="lam-lai">Làm lại</button>' +
    (tiep && diem >= 70 ? '<a class="nut-chinh" href="#/bai/' + tiep.id + '">Bài tiếp: ' + esc(tiep.tenVi) + " →</a>" : '<a class="nut-chinh" href="#/bai/' + BT.bai.id + '/tu">Xem lại từ vựng</a>') +
    "</div></section>";
}

// ================= THẺ TỪ =================
var PHIEN_THE = null;   // { ds: [id], vt, lat: false }
function veTheTu() {
  var cd = caiDat();
  var tongThe = Object.keys(docKho("hre-the", {})).length;
  if (!PHIEN_THE || PHIEN_THE.vt >= PHIEN_THE.ds.length) {
    var den = tron(theDenHan()).slice(0, 30);
    PHIEN_THE = den.length ? { ds: den, vt: 0, lat: false, xong: 0 } : null;
  }
  var chieu = cd.chieuThe || "en";
  var html = "<h1>Thẻ từ</h1>" +
    '<div class="hang-nut" style="margin-top:0"><span class="ghi-chu nho">Mặt trước:</span>' +
    '<button type="button" class="' + (chieu === "en" ? "nut-chinh" : "nut-gat") + '" data-chieu="en">Tiếng Anh</button>' +
    '<button type="button" class="' + (chieu === "vi" ? "nut-chinh" : "nut-gat") + '" data-chieu="vi">Tiếng Việt</button></div>';
  if (!PHIEN_THE) {
    var tiep = BAI.find(function (b) { return !(tienDoBai()[b.id] || {}).mo; });
    return html + '<section class="the" style="text-align:center"><p class="diem-lon">✓</p><h2>Không còn thẻ cần ôn hôm nay</h2>' +
      '<p class="ghi-chu">Bộ thẻ có ' + tongThe + " từ. Từ nhớ tốt sẽ quay lại sau 1, 3, 7, 14, 30 rồi 60 ngày.</p>" +
      '<div class="hang-nut" style="justify-content:center">' +
      (tiep ? '<button type="button" class="nut-chinh" data-them-bai="' + tiep.id + '">Thêm từ bài ' + tiep.so + "</button>" : "") +
      (tongThe ? '<button type="button" class="nut-gat" id="on-them">Ôn thêm 10 thẻ ngẫu nhiên</button>' : "") + "</div></section>";
  }
  var id = PHIEN_THE.ds[PHIEN_THE.vt];
  var t = TU_THEO_ID[id];
  var truoc = chieu === "en" ? t.en : t.vi;
  var sau = chieu === "en" ? t.vi : t.en;
  html += '<p class="ghi-chu nho">Thẻ ' + (PHIEN_THE.vt + 1) + "/" + PHIEN_THE.ds.length + " · Bài " + BAI_THEO_ID[t.bai].so + "</p>" +
    '<section class="the the-tu"><div class="mat-truoc">' + esc(truoc) + "</div>" +
    (chieu === "en" || PHIEN_THE.lat ? nutDoc(t.en) : "") +
    (PHIEN_THE.lat ? '<div class="mat-sau"><b>' + esc(sau) + "</b></div>" + (t.vd ? '<div class="vi-du">' + esc(t.vd) + "</div>" : "") : "") +
    "</section>";
  if (!PHIEN_THE.lat) {
    html += '<div class="hang-nut" style="justify-content:center"><button type="button" class="nut-chinh" id="lat-the" style="min-width:200px">Lật thẻ</button></div>' +
      '<p class="ghi-chu nho" style="text-align:center">Tự nói nghĩa (và đọc to từ tiếng Anh) trước khi lật.</p>';
  } else {
    html += '<div class="hang-nut" style="justify-content:center">' +
      '<button type="button" class="nut-gat nut-xoa" data-cham="0">Quên</button>' +
      '<button type="button" class="nut-chinh" data-cham="1">Nhớ</button>' +
      '<button type="button" class="nut-gat" data-cham="2">Dễ</button></div>';
  }
  if (chieu === "en" && !PHIEN_THE.lat && cd.tuDocThe) SAU_KHI_VE = function () { docTo(t.en); };
  return html;
}

// ================= PHỎNG VẤN =================
function veDanhSachPhongVan() {
  var pv = docKho("hre-pv", {});
  var html = "<h1>Luyện phỏng vấn</h1>" +
    '<section class="the noi-bat"><h2>Phỏng vấn thử trọn bộ</h2><p class="ghi-chu">8 câu hỏi như buổi phỏng vấn thật: máy đọc câu hỏi, bạn trả lời bằng giọng nói, cuối buổi xem điểm từng câu.</p>' +
    '<a class="nut-chinh" href="#/phong-van-thu" style="background:var(--vang);color:var(--than-dam)">Bắt đầu phỏng vấn thử</a></section>' +
    '<p class="ghi-chu">Câu trả lời mẫu viết theo CV của bạn. Câu có nhãn <span class="nhan-nho vang">Sửa cho đúng</span> chứa chi tiết bạn nên chỉnh lại theo sự thật trước khi thuộc.</p>';
  NHOM_PHONG_VAN.forEach(function (n) {
    var ds = PHONG_VAN.filter(function (q) { return q.nhom === n.ma; });
    html += '<section class="the"><h2>' + esc(n.ten) + "</h2>" + ds.map(function (q) {
      var k = pv[q.id];
      var lop = k ? (k.tot >= 70 ? "xong" : "dang-hoc") : "";
      return '<a class="dong-bai ' + lop + '" href="#/phong-van/' + q.id + '"><span class="so-bai">' + (k ? k.tot : "?") + "</span>" +
        '<span style="flex:1;min-width:0"><span class="ten">' + esc(q.hoi) + '</span><br><span class="phu">' + esc(q.hoiVi) +
        (q.suaLai ? ' <span class="nhan-nho vang">Sửa cho đúng</span>' : "") + "</span></span></a>";
    }).join("") + "</section>";
  });
  return html;
}

var PV_DANG = null;   // { q, batDau, giay, hen, banGhi, ghiAm }
function veCauPhongVan(q) {
  var pv = docKho("hre-pv", {})[q.id];
  var ds = PHONG_VAN;
  var vt = ds.indexOf(q);
  PV_DANG = { q: q, giay: 0 };
  return '<p class="ghi-chu nho"><a href="#/phong-van">← Danh sách câu hỏi</a> · Câu ' + (vt + 1) + "/" + ds.length + "</p>" +
    '<section class="the"><div class="hang-nut" style="margin:0;align-items:flex-start"><div class="cau-phong-van" style="flex:1">' + esc(q.hoi) + "</div>" + nutDoc(q.hoi, "Nghe câu hỏi") + "</div>" +
    '<p class="ghi-chu">' + esc(q.hoiVi) + "</p>" +
    (pv ? '<p class="ghi-chu nho">Đã luyện ' + pv.lan + " lần · Điểm cao nhất " + pv.tot + "%</p>" : "") +
    "</section>" + veKhungTraLoi("pv") +
    '<details class="the"><summary>Câu trả lời mẫu và mẹo</summary>' + veTraLoiMau(q) + "</details>" +
    '<div class="hang-nut">' + (vt > 0 ? '<a class="nut-gat" href="#/phong-van/' + ds[vt - 1].id + '">← Câu trước</a>' : "") +
    (vt < ds.length - 1 ? '<a class="nut-gat" href="#/phong-van/' + ds[vt + 1].id + '">Câu sau →</a>' : "") + "</div>";
}
function veTraLoiMau(q) {
  return '<div class="tra-loi-mau" style="margin-top:10px"><div class="hang-nut" style="margin-top:0">' + nutDoc(q.tra, "Nghe câu trả lời mẫu") +
    '<button type="button" class="nut-gat" data-doc-cham="' + esc(q.tra) + '">Nghe chậm</button></div>' +
    "<div>" + esc(q.tra) + '</div><div class="vi">' + esc(q.traVi) + "</div></div>" +
    '<p style="margin-top:10px"><b>Ý chính cần có:</b></p><div class="tu-khoa">' + q.tuKhoa.map(function (k) { return "<span>" + esc(k.replace(/\|/g, " / ")) + "</span>"; }).join("") + "</div>" +
    '<p class="ghi-chu"><b>Mẹo:</b> ' + esc(q.meo) + "</p>" +
    (q.suaLai ? '<p class="ghi-chu"><span class="nhan-nho vang">Sửa cho đúng</span> Câu trả lời có chi tiết giả định. Sửa lại theo trải nghiệm thật của bạn.</p>' : "");
}
function veKhungTraLoi(tienTo) {
  return '<section class="the" id="khung-tra-loi"><div class="hang-nut" style="margin-top:0">' +
    '<button type="button" class="nut-chinh nut-mic" id="nut-noi">🎤 Bắt đầu trả lời</button>' +
    '<span class="dong-ho" id="dong-ho">0:00</span>' +
    '<span class="ghi-chu nho">' + (coTheNghe() ? "Nói bằng tiếng Anh, xong bấm Dừng." : "Trình duyệt này chưa nhận giọng nói: hãy gõ câu trả lời.") + "</span></div>" +
    '<label class="nhan" for="o-tra-loi">Câu trả lời của bạn (máy ghi lại, bạn sửa hoặc gõ được)</label>' +
    '<textarea id="o-tra-loi" placeholder="Bấm 🎤 và nói, hoặc gõ câu trả lời bằng tiếng Anh..."></textarea>' +
    '<div class="hang-nut"><button type="button" class="nut-gat" id="nut-cham">Chấm điểm</button>' +
    '<audio id="nghe-lai" controls class="an" style="max-width:100%;height:36px"></audio></div>' +
    '<div id="ket-qua-pv"></div></section>';
}
function dinhDangGiay(g) { return Math.floor(g / 60) + ":" + (g % 60 < 10 ? "0" : "") + (g % 60); }
function batTatNoiPhongVan() {
  var nut = $("#nut-noi");
  if (!nut || !PV_DANG) return;
  if (NGHE && NGHE.dang) { dungNghe(); return; }
  var o = $("#o-tra-loi");
  var truoc = o.value.trim();
  var ok = batDauNghe(function (chu) { o.value = (truoc ? truoc + " " : "") + chu; }, function () {
    clearInterval(PV_DANG && PV_DANG.hen);
    nut.classList.remove("dang-nghe");
    nut.textContent = "🎤 Nói tiếp";
    dungGhiAm(function (url) { var a = $("#nghe-lai"); if (a) { a.src = url; a.classList.remove("an"); } });
    if (o.value.trim() && PV_DANG && !PV_DANG.thu) chamPhongVan();   // phỏng vấn thử: chấm ở cuối buổi
  }, true);
  if (!ok) return;
  batDauGhiAm();
  nut.classList.add("dang-nghe");
  nut.textContent = "⏹ Dừng";
  var batDau = Date.now() - PV_DANG.giay * 1000;
  clearInterval(PV_DANG.hen);
  PV_DANG.hen = setInterval(function () {
    if (!PV_DANG) return;
    PV_DANG.giay = Math.round((Date.now() - batDau) / 1000);
    var dh = $("#dong-ho"); if (dh) dh.textContent = dinhDangGiay(PV_DANG.giay);
  }, 500);
}
function danhGiaTraLoi(q, chu, giay) {
  var tk = chamTuKhoa(q.tuKhoa, chu);
  var soTu = cacTu(chu).length;
  var nhanXet = [];
  if (soTu < 25 && q.nhom !== "ket-thuc" && q.nhom !== "hoi-lai") nhanXet.push("Câu trả lời hơi ngắn (" + soTu + " từ). Câu trả lời tốt thường 60–150 từ, kèm một ví dụ.");
  if (soTu > 200) nhanXet.push("Câu trả lời khá dài (" + soTu + " từ). Thử rút gọn còn 1–2 phút.");
  if (giay > 5 && soTu) {
    var tocDo = Math.round(soTu * 60 / giay);
    nhanXet.push("Tốc độ khoảng " + tocDo + " từ/phút" + (tocDo < 70 ? ": còn chậm, luyện thêm để trôi chảy hơn." : tocDo > 170 ? ": hơi nhanh, nói chậm lại cho rõ." : ": tốt."));
  }
  var thieu = tk.ds.filter(function (k) { return !k.co; }).map(function (k) { return k.chu; });
  if (thieu.length) nhanXet.push("Nên nhắc thêm: " + thieu.join(", ") + ".");
  if (/\b(we)\b/i.test(chu) && !/\b(I)\b/.test(chu) && q.nhom === "kinh-nghiem") nhanXet.push("Dùng \"I\" để nói rõ việc bạn đã làm, không chỉ \"we\".");
  return { tk: tk, soTu: soTu, nhanXet: nhanXet };
}
function chamPhongVan() {
  if (!PV_DANG) return;
  var q = PV_DANG.q;
  var chu = $("#o-tra-loi").value.trim();
  if (!chu) { baoTin("Chưa có câu trả lời. Bấm 🎤 để nói hoặc gõ vào ô."); return; }
  var dg = danhGiaTraLoi(q, chu, PV_DANG.giay);
  var ds = docKho("hre-pv", {});
  var k = ds[q.id] || { lan: 0, tot: 0 };
  k.lan++; k.cuoi = dg.tk.diem; k.tot = Math.max(k.tot || 0, dg.tk.diem); k.luc = new Date().toISOString();
  ds[q.id] = k; ghiKho("hre-pv", ds);
  danhDauHoc();
  $("#ket-qua-pv").innerHTML = '<div class="ket-qua-noi"><div class="hang-nut" style="margin-top:0"><span class="diem-lon">' + dg.tk.diem + "%</span>" +
    '<span class="ghi-chu">ý chính đã nói · ' + dg.soTu + " từ" + (PV_DANG.giay ? " · " + dinhDangGiay(PV_DANG.giay) : "") + "</span></div>" +
    '<div class="tu-khoa">' + dg.tk.ds.map(function (x) { return '<span class="' + (x.co ? "co" : "thieu") + '">' + (x.co ? "✓ " : "✗ ") + esc(x.chu) + "</span>"; }).join("") + "</div>" +
    (dg.nhanXet.length ? '<ul style="padding-left:20px;margin:6px 0">' + dg.nhanXet.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul>" : "") +
    '<p class="ghi-chu nho" style="margin:6px 0 0">Điểm chỉ đếm ý chính có trong câu trả lời, chưa chấm ngữ pháp. Mở "Câu trả lời mẫu" để so sánh, rồi nói lại lần nữa.</p></div>';
}

// ---------- Phỏng vấn thử trọn bộ ----------
var PVT = null;   // { ds: [q], vt, traLoi: [{chu, giay}], anChu }
function chonBoCauThu() {
  function lay(nhom, n) { return tron(PHONG_VAN.filter(function (q) { return q.nhom === nhom && q.id !== "q01" && q.id !== "q25" && q.id !== "q29"; })).slice(0, n); }
  return [PV_THEO_ID.q01].concat(lay("chung", 2), lay("kinh-nghiem", 2), lay("chuyen-mon", 1), lay("tinh-huong", 1), [PV_THEO_ID.q25], [PV_THEO_ID.q29]).slice(0, 9);
}
function vePhongVanThu() {
  if (!PVT) {
    return '<p class="ghi-chu nho"><a href="#/phong-van">← Luyện phỏng vấn</a></p><h1>Phỏng vấn thử</h1>' +
      '<section class="the"><p>Buổi phỏng vấn gồm 9 câu: giới thiệu, động lực, kinh nghiệm, chuyên môn, tình huống, lương và câu hỏi ngược lại. Mất khoảng 15–20 phút.</p>' +
      '<ul class="ghi-chu" style="padding-left:20px"><li>Máy đọc câu hỏi bằng tiếng Anh. Bạn trả lời bằng giọng nói (hoặc gõ).</li>' +
      "<li>Như phỏng vấn thật: không xem câu trả lời mẫu cho đến khi kết thúc.</li><li>Ngồi chỗ yên tĩnh, dùng tai nghe có micro nếu có.</li></ul>" +
      '<label class="ghi-chu"><input type="checkbox" id="an-chu-hoi"> Ẩn chữ câu hỏi (chỉ nghe, khó hơn – giống phỏng vấn thật)</label>' +
      '<div class="hang-nut"><button type="button" class="nut-chinh" id="bat-dau-pvt">Bắt đầu</button></div></section>';
  }
  if (PVT.vt >= PVT.ds.length) return veKetQuaPhongVanThu();
  var q = PVT.ds[PVT.vt];
  PV_DANG = { q: q, giay: 0, thu: true };
  SAU_KHI_VE = function () { setTimeout(function () { docTo(q.hoi); }, 400); };
  return '<p class="ghi-chu nho">Phỏng vấn thử · Câu ' + (PVT.vt + 1) + "/" + PVT.ds.length + "</p>" +
    '<div class="thanh" style="margin-bottom:12px"><i style="width:' + Math.round(PVT.vt * 100 / PVT.ds.length) + '%"></i></div>' +
    '<section class="the"><div class="hang-nut" style="margin:0;align-items:flex-start"><div class="cau-phong-van' + (PVT.anChu ? " che" : "") + '" style="flex:1" id="chu-cau-hoi">' + esc(q.hoi) + "</div>" + nutDoc(q.hoi, "Nghe lại câu hỏi") + "</div>" +
    (PVT.anChu ? '<p class="ghi-chu nho">Câu hỏi đang bị che. Bấm vào để xem nếu không nghe được.</p>' : "") + "</section>" +
    veKhungTraLoi("pvt").replace('<button type="button" class="nut-gat" id="nut-cham">Chấm điểm</button>', '<button type="button" class="nut-chinh" id="nut-cau-sau-pvt">' + (PVT.vt + 1 < PVT.ds.length ? "Câu tiếp →" : "Kết thúc và xem kết quả") + "</button>");
}
function luuCauPhongVanThu() {
  dungNghe(true);
  dungGhiAm();
  var chu = ($("#o-tra-loi") || {}).value || "";
  PVT.traLoi[PVT.vt] = { chu: chu.trim(), giay: PV_DANG ? PV_DANG.giay : 0 };
  clearInterval(PV_DANG && PV_DANG.hen);
  PVT.vt++;
  hienTrang();
}
function veKetQuaPhongVanThu() {
  var tong = 0;
  var ds = docKho("hre-pv", {});
  var dong = PVT.ds.map(function (q, i) {
    var tl = PVT.traLoi[i] || { chu: "", giay: 0 };
    var dg = danhGiaTraLoi(q, tl.chu, tl.giay);
    tong += dg.tk.diem;
    if (tl.chu) {
      var k = ds[q.id] || { lan: 0, tot: 0 };
      k.lan++; k.cuoi = dg.tk.diem; k.tot = Math.max(k.tot || 0, dg.tk.diem); k.luc = new Date().toISOString(); ds[q.id] = k;
    }
    return '<details class="the"><summary>' + (i + 1) + ". " + esc(q.hoi) + ' — <span class="nhan-nho ' + (dg.tk.diem >= 70 ? "xanh" : dg.tk.diem >= 40 ? "vang" : "do") + '">' + dg.tk.diem + "%</span></summary>" +
      '<p style="margin-top:10px"><b>Bạn trả lời:</b> <span class="ban-ghi">' + (tl.chu ? esc(tl.chu) : "(bỏ trống)") + "</span></p>" +
      '<div class="tu-khoa">' + dg.tk.ds.map(function (x) { return '<span class="' + (x.co ? "co" : "thieu") + '">' + (x.co ? "✓ " : "✗ ") + esc(x.chu) + "</span>"; }).join("") + "</div>" +
      (dg.nhanXet.length ? '<ul class="ghi-chu" style="padding-left:20px">' + dg.nhanXet.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul>" : "") +
      veTraLoiMau(q) + '<a class="nut-gat" href="#/phong-van/' + q.id + '">Luyện riêng câu này</a></details>';
  });
  ghiKho("hre-pv", ds);
  danhDauHoc();
  var tb = Math.round(tong / PVT.ds.length);
  var ketLuan = tb >= 75 ? "Rất tốt! Bạn đã sẵn sàng cho phỏng vấn thật. Luyện thêm phần phát âm và độ trôi chảy." :
    tb >= 50 ? "Khá. Xem lại các câu điểm thấp, học thuộc ý chính rồi phỏng vấn thử lại sau vài ngày." :
    "Cần luyện thêm. Luyện riêng từng câu ở trang Phỏng vấn, mỗi ngày 2–3 câu, rồi làm lại buổi thử.";
  return "<h1>Kết quả phỏng vấn thử</h1>" +
    '<section class="the noi-bat" style="text-align:center"><div class="diem-lon" style="color:#fff">' + tb + '%</div><p class="ghi-chu">' + ketLuan + "</p>" +
    '<button type="button" class="nut-chinh" id="lam-lai-pvt" style="background:var(--vang);color:var(--than-dam)">Phỏng vấn thử lần nữa</button></section>' +
    dong.join("");
}

// ================= NHÁNH NGỮ PHÁP CÔNG SỞ =================
// #/ngu-phap/<mã>/<số bước>. Tiến độ: hre-ngu-phap { ng01: { buoc, diem, xong } }
var NP_THEO_ID = {};
NGU_PHAP.forEach(function (g, i) { g.so = i + 1; NP_THEO_ID[g.id] = g; });
function tienDoNguPhap() { return docKho("hre-ngu-phap", {}); }
function nguPhapTiepTheo() {
  var td = tienDoNguPhap();
  return NGU_PHAP.slice().sort(function (a, b) { return a.tuan - b.tuan || a.so - b.so; })
    .find(function (g) { return !(td[g.id] || {}).xong; }) || null;
}
function cacBuocNguPhap(g) {
  var ds = [{ phan: "mo" }, { phan: "cong-thuc" }];
  g.viDu.forEach(function (v, i) { ds.push({ phan: "vi-du", i: i }); });
  ds.push({ phan: "loi-sai" });
  ds.push({ phan: "bai-tap" });
  g.noi.forEach(function (n, i) { ds.push({ phan: "noi", i: i }); });
  return ds;
}
var TEN_PHAN_NP = { mo: "Bắt đầu", "cong-thuc": "Cách dùng", "vi-du": "Ví dụ", "loi-sai": "Lỗi hay gặp", "bai-tap": "Bài tập", noi: "Luyện nói" };

function veNguPhap(g, p2) {
  var td = tienDoNguPhap();
  var buoc = cacBuocNguPhap(g);
  var n = /^\d+$/.test(p2 || "") ? +p2 : ((td[g.id] || {}).buoc || 0);
  if (n >= buoc.length) n = buoc.length - 1;
  td[g.id] = td[g.id] || {};
  if (td[g.id].buoc !== n) { td[g.id].buoc = n; ghiKho("hre-ngu-phap", td); }
  var s = buoc[n];
  var phanDs = [];
  buoc.forEach(function (x, k) { if (x.phan !== "mo" && !phanDs.some(function (p) { return p.phan === x.phan; })) phanDs.push({ phan: x.phan, dau: k }); });
  var soCuaPhan = buoc.filter(function (x) { return x.phan === s.phan; }).length;
  var html = '<div class="dau-buoc"><a href="#/lo-trinh/ngu-phap" class="dong-bai-x" aria-label="Thoát bài">✕</a>' +
    '<div style="flex:1;min-width:0"><div class="ghi-chu nho">Ngữ pháp ' + g.so + " · " + TEN_PHAN_NP[s.phan] + (s.i != null ? " " + (s.i + 1) + "/" + soCuaPhan : "") + "</div>" +
    '<div class="thanh"><i style="width:' + Math.round(n * 100 / (buoc.length - 1)) + '%"></i></div></div></div>' +
    '<nav class="phan-bai">' + phanDs.map(function (p) {
      var lop = p.phan === s.phan ? "dang-mo" : p.dau < n ? "da-qua" : "";
      return '<a href="#/ngu-phap/' + g.id + "/" + p.dau + '" class="' + lop + '">' + (lop === "da-qua" ? "✓ " : "") + TEN_PHAN_NP[p.phan] + "</a>";
    }).join("") + "</nav>";
  var nutTiep = n < buoc.length - 1 ? "Tiếp →" : "Hoàn thành ✓";
  var anThanh = false;

  if (s.phan === "mo") {
    html += '<section class="the buoc-the"><p class="nhan-nho vang">Ngữ pháp công sở · nên học cùng tuần ' + g.tuan + "</p>" +
      '<h1 style="margin-top:8px">' + esc(g.tenVi) + '</h1><p class="ghi-chu">' + esc(g.ten) + "</p>" +
      "<p><b>Dùng khi:</b> " + esc(g.dungKhi) + "</p>" +
      '<p class="ghi-chu nho">Khoảng 15 phút: cách dùng → ' + g.viDu.length + " ví dụ → lỗi hay gặp → " + g.baiTap.length + " câu bài tập → luyện nói.</p></section>";
    nutTiep = "Bắt đầu →";
  } else if (s.phan === "cong-thuc") {
    html += '<section class="the buoc-the"><h2>Cách dùng</h2><p>' + esc(g.dungKhi) + '</p><ul class="cong-thuc">' +
      g.congThuc.map(function (c) {
        var phan = c.split(/:\s(?=[A-Z])/);   // phần ví dụ sau dấu ":" in đậm
        return "<li>" + esc(phan[0]) + (phan[1] ? ': <b class="vd-ct">' + esc(phan.slice(1).join(": ")) + "</b>" : "") + "</li>";
      }).join("") + "</ul></section>";
  } else if (s.phan === "vi-du") {
    var v = g.viDu[s.i];
    html += '<section class="the buoc-the giua"><p class="ghi-chu nho">Nghe, đọc theo, chú ý phần ngữ pháp của bài</p>' +
      '<div class="cau-lon">' + esc(v[0]) + "</div>" +
      '<button type="button" class="nut-loa" data-doc="' + esc(v[0]) + '" aria-label="Nghe">🔊</button>' +
      '<div class="nghia-lon" style="font-size:1rem">' + esc(v[1]) + "</div>" +
      '<button type="button" class="nut-gat nut-mic nut-to" data-noi-mau="' + esc(v[0]) + '" data-kq="kq-buoc">🎤 Đọc theo</button>' +
      '<div class="ket-qua-noi an" id="kq-buoc"></div></section>';
    SAU_KHI_VE = function () { docTo(v[0]); };
  } else if (s.phan === "loi-sai") {
    html += '<section class="the buoc-the"><h2>Lỗi người Việt hay mắc</h2>' + g.loiSai.map(function (l) {
      return '<div class="loi-sai"><div class="sai-cau">✗ ' + esc(l[0]) + '</div><div class="dung-cau">✓ ' + esc(l[1]) + " " +
        '<button type="button" class="nut-tron nho-loa-inline" data-doc="' + esc(l[1]) + '" aria-label="Nghe">🔊</button></div><div class="ghi-chu nho">' + esc(l[2]) + "</div></div>";
    }).join("") + "</section>";
  } else if (s.phan === "bai-tap") {
    html += '<div id="bai-tap-np"></div>';
    anThanh = true;
    SAU_KHI_VE = function () { batDauBaiTapNP(g, n); };
  } else if (s.phan === "noi") {
    var de = g.noi[s.i];
    html += '<section class="the buoc-the"><p class="nhan-nho do">Luyện nói ' + (s.i + 1) + "/" + g.noi.length + '</p><h2 style="margin-top:8px">' + esc(de[0]) + "</h2>" +
      '<p class="ghi-chu nho">Tự nói trước (dùng ngữ pháp của bài), rồi mới xem câu mẫu.</p>' +
      '<div class="hang-nut"><button type="button" class="nut-chinh nut-mic nut-to" id="np-mic">🎤 Bắt đầu nói</button></div>' +
      '<textarea id="np-tra-loi" placeholder="Bấm 🎤 và nói, hoặc gõ bằng tiếng Anh..."></textarea>' +
      '<div id="np-kq"></div>' +
      '<details><summary>Xem câu mẫu</summary><div class="tra-loi-mau" style="margin-top:8px"><div class="hang-nut" style="margin-top:0">' + nutDoc(de[1], "Nghe câu mẫu") +
      '<button type="button" class="nut-gat" data-doc-cham="' + esc(de[1]) + '">🐢 Nghe chậm</button></div>' + esc(de[1]) + "</div></details></section>";
    if (n === buoc.length - 1) nutTiep = "Hoàn thành ✓";
  }
  if (!anThanh) {
    var sau = n < buoc.length - 1 ? "#/ngu-phap/" + g.id + "/" + (n + 1) : "#/lo-trinh/ngu-phap";
    html += '<div class="thanh-buoc">' +
      (n > 0 ? '<a class="nut-gat nut-lui" href="#/ngu-phap/' + g.id + "/" + (n - 1) + '" aria-label="Bước trước">←</a>' : '<a class="nut-gat nut-lui" href="#/lo-trinh/ngu-phap" aria-label="Thoát">✕</a>') +
      '<a class="nut-chinh nut-tiep" href="' + sau + '">' + nutTiep + "</a></div>";
  }
  return html;
}

// ---------- Bài tập ngữ pháp: chọn từ, sắp xếp câu, chọn câu đúng ----------
var NPT = null;   // { g, n, ds, vt, dung, sai, ghep: [chỉ số từ đã chọn] }
function batDauBaiTapNP(g, n) {
  NPT = { g: g, n: n, ds: tron(g.baiTap), vt: 0, dung: 0, sai: [] };
  veCauNP();
}
function tuSap(cau) { return cau.split(" "); }
function veCauNP() {
  var o = $("#bai-tap-np");
  if (!o || !NPT) return;
  if (NPT.vt >= NPT.ds.length) { veKetQuaNP(); return; }
  var c = NPT.ds[NPT.vt];
  var dau = '<section class="the"><p class="ghi-chu nho">Câu ' + (NPT.vt + 1) + "/" + NPT.ds.length + " · Đúng " + NPT.dung + "</p>" +
    '<div class="thanh" style="margin-bottom:12px"><i style="width:' + Math.round(NPT.vt * 100 / NPT.ds.length) + '%"></i></div>';
  if (c.loai === "chon" || c.loai === "dung") {
    o.innerHTML = dau + '<p class="ghi-chu">' + (c.loai === "chon" ? "Chọn từ đúng điền vào chỗ trống" : "Câu nào đúng?") + "</p>" +
      (c.loai === "chon" ? '<div class="cau-hoi-lon">' + esc(c.de) + "</div>" : "") +
      '<div class="lua-chon">' + c.pa.map(function (p, i) { return '<button type="button" data-np-chon="' + i + '">' + esc(p) + "</button>"; }).join("") + "</div>" +
      '<div id="np-phan-hoi"></div></section>';
  } else {
    if (!c.thuTu) {
      var tu = tuSap(c.cau), tt;
      do { tt = tron(tu.map(function (x, i) { return i; })); } while (tu.length > 1 && tt.every(function (x, i) { return x === i; }));
      c.thuTu = tt;
    }
    NPT.ghep = [];
    o.innerHTML = dau + '<p class="ghi-chu">Bấm các từ theo đúng thứ tự để tạo câu: <i>' + esc(c.vi) + "</i></p>" +
      '<div class="o-ghep" id="o-ghep"><span class="ghi-chu nho">Câu của bạn sẽ hiện ở đây</span></div>' +
      '<div class="cac-tu" id="cac-tu">' + c.thuTu.map(function (i) { return '<button type="button" class="chip" data-np-tu="' + i + '">' + esc(tuSap(c.cau)[i]) + "</button>"; }).join("") + "</div>" +
      '<div class="hang-nut"><button type="button" class="nut-chinh" id="np-kiem-tra" disabled>Kiểm tra</button></div>' +
      '<div id="np-phan-hoi"></div></section>';
  }
}
function veOGhep() {
  var c = NPT.ds[NPT.vt], tu = tuSap(c.cau);
  $("#o-ghep").innerHTML = NPT.ghep.length ? NPT.ghep.map(function (i, k) { return '<button type="button" class="chip da-chon" data-np-bo="' + k + '">' + esc(tu[i]) + "</button>"; }).join("") : '<span class="ghi-chu nho">Câu của bạn sẽ hiện ở đây</span>';
  $$("#cac-tu [data-np-tu]").forEach(function (b) { b.classList.toggle("an", NPT.ghep.indexOf(+b.getAttribute("data-np-tu")) >= 0); });
  $("#np-kiem-tra").disabled = NPT.ghep.length !== tu.length;
}
function phanHoiNP(dung, noiDung, doc) {
  if (dung) NPT.dung++; else NPT.sai.push(NPT.ds[NPT.vt]);
  $("#np-phan-hoi").innerHTML = '<div class="phan-hoi ' + (dung ? "dung" : "sai") + '">' + (dung ? "✓ Chính xác!" : "✗ Chưa đúng.") +
    '<div style="margin-top:6px">' + noiDung + '</div></div><div class="hang-nut"><button type="button" class="nut-chinh" id="np-tiep">' +
    (NPT.vt + 1 < NPT.ds.length ? "Câu tiếp →" : "Xem kết quả") + "</button></div>";
  if (doc) docTo(doc);
  var nut = $("#np-tiep"); if (nut) nut.focus();
}
function veKetQuaNP() {
  var g = NPT.g;
  var diem = Math.round(NPT.dung * 100 / NPT.ds.length);
  var td = tienDoNguPhap();
  var t = td[g.id] || {};
  t.diem = Math.max(t.diem || 0, diem);
  if (diem >= 70) t.xong = true;
  td[g.id] = t;
  ghiKho("hre-ngu-phap", td);
  danhDauHoc();
  $("#bai-tap-np").innerHTML = '<section class="the" style="text-align:center"><div class="diem-lon">' + diem + "%</div>" +
    "<p>" + (diem >= 70 ? "Đạt! Còn phần luyện nói nữa là xong bài." : "Chưa đạt 70%. Xem lại cách dùng và lỗi hay gặp rồi làm lại.") + "</p>" +
    '<div class="hang-nut" style="justify-content:center"><button type="button" class="nut-gat" id="np-lam-lai">Làm lại</button>' +
    '<a class="nut-chinh" href="#/ngu-phap/' + g.id + "/" + (NPT.n + 1) + '">Sang luyện nói →</a></div></section>';
}

// ================= MẪU VĂN BẢN =================
function veDanhSachMau() {
  var nhom = [];
  MAU_VAN_BAN.forEach(function (m) { if (nhom.indexOf(m.nhom) < 0) nhom.push(m.nhom); });
  return "<h1>Mẫu văn bản HR</h1><p class=\"ghi-chu\">Điền thông tin, xem bản tiếng Anh hoàn chỉnh, rồi chép vào email hoặc Word. Phần bạn điền được tự lưu.</p>" +
    nhom.map(function (n) {
      return '<section class="the"><h2>' + esc(n) + "</h2>" + MAU_VAN_BAN.filter(function (m) { return m.nhom === n; }).map(function (m) {
        return '<a class="dong-bai" href="#/mau/' + m.id + '"><span class="so-bai">✉</span><span><span class="ten">' + esc(m.tenVi) + '</span><br><span class="phu">' + esc(m.ten) + "</span></span></a>";
      }).join("") + "</section>";
    }).join("");
}
function giaTriMau(m) {
  var luu = docKho("hre-mau", {})[m.id] || {};
  var gt = {};
  m.truong.forEach(function (t) { gt[t[0]] = luu[t[0]] != null ? luu[t[0]] : t[2]; });
  return gt;
}
function dienMau(m, gt, danhDau) {
  var phan = m.noiDung.split(/(\{\{\w+\}\})/);
  return phan.map(function (p) {
    var k = /^\{\{(\w+)\}\}$/.exec(p);
    if (!k) return danhDau ? esc(p) : p;
    var v = gt[k[1]] || "";
    // Ô nhiều dòng (nhiệm vụ, yêu cầu...) thành gạch đầu dòng.
    if (/\n/.test(v)) v = v.split("\n").filter(function (x) { return x.trim(); }).map(function (x) { return "- " + x.trim().replace(/^-\s*/, ""); }).join("\n");
    return danhDau ? "<mark>" + esc(v) + "</mark>" : v;
  }).join("");
}
function veMau(m) {
  var gt = giaTriMau(m);
  return '<p class="ghi-chu nho"><a href="#/mau">← Mẫu văn bản</a> · ' + esc(m.nhom) + "</p><h1>" + esc(m.tenVi) + '</h1><p class="ghi-chu">' + esc(m.ten) + "</p>" +
    '<div class="hai-cot"><section class="the" id="o-mau" data-mau="' + m.id + '"><h2>Điền thông tin</h2>' + m.truong.map(function (t) {
      var nhieuDong = /\n/.test(t[2]);
      return '<label class="nhan" for="mau-' + t[0] + '">' + esc(t[1]) + "</label>" +
        (nhieuDong ? '<textarea id="mau-' + t[0] + '" data-truong="' + t[0] + '">' + esc(gt[t[0]]) + "</textarea>"
          : '<input type="text" id="mau-' + t[0] + '" data-truong="' + t[0] + '" value="' + esc(gt[t[0]]) + '">');
    }).join("") + '<div class="hang-nut"><button type="button" class="nut-gat nut-xoa" id="mau-mac-dinh">Trả về nội dung gợi ý</button></div></section>' +
    '<section><div class="hang-nut" style="margin-top:0"><button type="button" class="nut-chinh" id="chep-mau">Chép văn bản</button>' +
    nutDoc(dienMau(m, gt), "Nghe văn bản") + '<span class="ghi-chu nho">Phần tô vàng là phần bạn điền.</span></div>' +
    '<div class="ban-xem" id="ban-xem">' + dienMau(m, gt, true) + "</div></section></div>";
}

// ================= TIẾN ĐỘ & CÀI ĐẶT =================
function veTienDo() {
  var cd = caiDat();
  var td = tienDoBai();
  var pv = docKho("hre-pv", {});
  var the = docKho("hre-the", {});
  var thuoc = Object.keys(the).filter(function (k) { return the[k].hop >= 3; }).length;
  var diemPv = Object.keys(pv).map(function (k) { return pv[k].tot; });
  var tbPv = diemPv.length ? Math.round(diemPv.reduce(function (a, b) { return a + b; }, 0) / diemPv.length) : 0;
  var html = "<h1>Tiến độ và cài đặt</h1>" +
    '<div class="luoi-so" style="margin-bottom:14px">' +
    '<div class="o-so"><b>' + BAI_CHINH.filter(function (b) { return (td[b.id] || {}).xong; }).length + "/" + BAI_CHINH.length + "</b><span>bài đã xong</span></div>" +
    '<div class="o-so"><b>' + thuoc + "/" + Object.keys(the).length + "</b><span>từ đã nhớ chắc (ôn ≥ 3 lần)</span></div>" +
    '<div class="o-so"><b>' + Object.keys(pv).length + "/" + PHONG_VAN.length + "</b><span>câu phỏng vấn đã luyện</span></div>" +
    '<div class="o-so"><b>' + tbPv + "%</b><span>điểm phỏng vấn trung bình</span></div>" +
    '<div class="o-so"><b>' + chuoiNgay() + "</b><span>ngày học liên tiếp</span></div>" +
    '<div class="o-so"><b>' + docKho("hre-ngay", []).length + "</b><span>tổng số ngày đã học</span></div></div>";

  html += '<section class="the"><h2>Theo giai đoạn</h2>' + GIAI_DOAN.map(function (gd) {
    var ds = BAI.filter(function (b) { return b.giaiDoan === gd.so; });
    var x = ds.filter(function (b) { return (td[b.id] || {}).xong; }).length;
    return '<p style="margin:10px 0 4px"><b>Giai đoạn ' + gd.so + ": " + gd.ten + '</b> <span class="ghi-chu nho">' + x + "/" + ds.length + " bài</span></p>" +
      '<div class="thanh"><i style="width:' + Math.round(x * 100 / ds.length) + '%"></i></div>';
  }).join("") + (function () {
    var x = BAI_GT.filter(function (b) { return (td[b.id] || {}).xong; }).length;
    var tdE = tienDoEmail(), xE = EMAIL.filter(function (e) { return (tdE[e.id] || {}).xong; }).length;
    return '<p style="margin:10px 0 4px"><b>Giao tiếp và họp hành</b> <span class="ghi-chu nho">' + x + "/" + BAI_GT.length + " bài</span></p>" +
      '<div class="thanh"><i style="width:' + Math.round(x * 100 / BAI_GT.length) + '%"></i></div>' +
      '<p style="margin:10px 0 4px"><b>Email theo tình huống</b> <span class="ghi-chu nho">' + xE + "/" + EMAIL.length + " tình huống</span></p>" +
      '<div class="thanh"><i style="width:' + Math.round(xE * 100 / EMAIL.length) + '%"></i></div>' +
      (function () {
        var tdD = tienDoDoc(), xD = DOC_HIEU.filter(function (d) { return (tdD[d.id] || {}).xong; }).length;
        return '<p style="margin:10px 0 4px"><b>Đọc văn bản HR</b> <span class="ghi-chu nho">' + xD + "/" + DOC_HIEU.length + " bài</span></p>" +
          '<div class="thanh"><i style="width:' + Math.round(xD * 100 / DOC_HIEU.length) + '%"></i></div>';
      })();
  })() + "</section>";

  var luaGiong = GIONG.length ? '<label class="nhan" for="cd-giong">Giọng đọc</label><select id="cd-giong"><option value="">Tự chọn</option>' +
    GIONG.map(function (g) { return '<option value="' + esc(g.name) + '"' + (g.name === cd.giong ? " selected" : "") + ">" + esc(g.name + " (" + g.lang + ")") + "</option>"; }).join("") + "</select>" : "";
  html += '<section class="the"><h2>Cài đặt</h2>' +
    '<label class="nhan" for="cd-toc">Tốc độ đọc: <span id="cd-toc-so">' + cd.toc.toFixed(2) + "</span></label>" +
    '<input type="range" id="cd-toc" min="0.6" max="1.2" step="0.05" value="' + cd.toc + '" style="width:100%">' +
    luaGiong +
    '<div class="hang-nut">' + nutDoc("Hello, I'm an HR and Admin Executive. Nice to meet you.", "Nghe thử giọng") + '<span class="ghi-chu nho">Nghe thử</span></div>' +
    '<label class="nhan" for="cd-bat-dau">Ngày bắt đầu lộ trình</label><input type="date" id="cd-bat-dau" value="' + esc(cd.batDau || homNay()) + '">' +
    '<p style="margin-top:10px"><label><input type="checkbox" id="cd-ghi-am"' + (cd.ghiAm ? " checked" : "") + "> Ghi âm khi luyện phỏng vấn để nghe lại</label></p>" +
    '<p class="ghi-chu nho">Trên điện thoại Android, nếu bật ghi âm mà micro không nhận giọng nói thì tắt mục này.</p>' +
    '<p><label><input type="checkbox" id="cd-doc-the"' + (cd.tuDocThe ? " checked" : "") + "> Tự đọc từ khi mở thẻ từ</label></p></section>";

  if (typeof veDongBo === "function" && !/github\.io$/.test(location.hostname)) html += veDongBo();

  html += '<section class="the"><h2>Sao lưu tiến độ</h2><p class="ghi-chu">Xuất tệp để cất giữ, hoặc nhập lại khi đổi máy (nếu không dùng đồng bộ).</p>' +
    '<div class="hang-nut"><button type="button" class="nut-gat" id="xuat-tep">Xuất tệp sao lưu</button>' +
    '<label class="nut-gat" style="cursor:pointer">Nhập tệp sao lưu<input type="file" id="nhap-tep" accept=".json,application/json" class="an"></label></div></section>';
  return html;
}
function xuatSaoLuu() {
  var d = {};
  for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k.indexOf("hre-") === 0 && k !== "hre-dong-bo") d[k] = localStorage.getItem(k); }
  var blob = new Blob([JSON.stringify({ ungDung: "hr-english", luc: new Date().toISOString(), duLieu: d }, null, 1)], { type: "application/json" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "hr-english-sao-luu-" + homNay() + ".json";
  document.body.appendChild(a); a.click(); a.remove();
}
function nhapSaoLuu(tep) {
  var r = new FileReader();
  r.onload = function () {
    try {
      var v = JSON.parse(r.result);
      if (!v || v.ungDung !== "hr-english" || !v.duLieu) throw new Error();
      if (!confirm("Thay tiến độ trên máy này bằng tệp sao lưu ngày " + String(v.luc).slice(0, 10) + "?")) return;
      Object.keys(v.duLieu).forEach(function (k) { if (/^hre-[a-z0-9-]+$/.test(k) && k !== "hre-dong-bo") localStorage.setItem(k, v.duLieu[k]); });
      baoTin("Đã nhập tệp sao lưu.");
      hienTrang();
    } catch (e) { baoTin("Tệp không đúng định dạng sao lưu của HR English."); }
  };
  r.readAsText(tep);
}

// ================= SỰ KIỆN =================
document.addEventListener("click", function (e) {
  var el;
  if ((el = e.target.closest("[data-doc]"))) { docTo(el.getAttribute("data-doc")); return; }
  if ((el = e.target.closest("[data-doc-cham]"))) { docTo(el.getAttribute("data-doc-cham"), { toc: 0.7 }); return; }
  if ((el = e.target.closest(".che"))) { el.classList.remove("che"); return; }

  // Mẫu câu: nói thử
  if ((el = e.target.closest("[data-noi-mau]"))) {
    var kq = document.getElementById(el.getAttribute("data-kq"));
    if (el.classList.contains("dang-nghe")) { dungNghe(); return; }
    $$(".nut-mic.dang-nghe").forEach(function (n) { n.classList.remove("dang-nghe"); });
    var mau = el.getAttribute("data-noi-mau");
    kq.classList.remove("an");
    kq.innerHTML = '<span class="ghi-chu">Đang nghe… hãy đọc câu.</span>';
    var ok = batDauNghe(function (chu) { kq.innerHTML = '<span class="ban-ghi">' + esc(chu) + "</span>"; }, function (chu) {
      el.classList.remove("dang-nghe");
      if (!chu) { kq.innerHTML = '<span class="ghi-chu">Chưa nghe thấy gì. Bấm 🎤 và đọc to, rõ hơn.</span>'; return; }
      var ss = soSanhCau(mau, chu);
      kq.innerHTML = "<b>" + ss.diem + "%</b> · " + ss.html + '<div class="ban-ghi nho">Máy nghe được: "' + esc(chu) + '"</div>';
      danhDauHoc();
    }, false);
    if (ok) el.classList.add("dang-nghe");
    else kq.classList.add("an");
    return;
  }

  if ((el = e.target.closest("[data-nghe-doan]"))) { ngheCaDoan("#hoi-thoai-" + el.getAttribute("data-nghe-doan")); return; }

  // Ngữ pháp: bài tập
  if ((el = e.target.closest("[data-np-chon]")) && NPT) {
    var cnp = NPT.ds[NPT.vt], chonNp = +el.getAttribute("data-np-chon");
    $$(".lua-chon button").forEach(function (nut, k) { nut.disabled = true; if (k === cnp.dung) nut.classList.add("dung"); else if (k === chonNp) nut.classList.add("sai"); });
    var cauDung = cnp.loai === "chon" ? cnp.de.replace("___", cnp.pa[cnp.dung]) : cnp.pa[cnp.dung];
    phanHoiNP(chonNp === cnp.dung, "<b>" + esc(cauDung) + "</b><br>" + esc(cnp.giai), cauDung);
    return;
  }
  if ((el = e.target.closest("[data-np-tu]")) && NPT) { NPT.ghep.push(+el.getAttribute("data-np-tu")); veOGhep(); return; }
  if ((el = e.target.closest("[data-np-bo]")) && NPT && !$("#np-tiep")) { NPT.ghep.splice(+el.getAttribute("data-np-bo"), 1); veOGhep(); return; }
  if (e.target.id === "np-kiem-tra" && NPT) {
    var cs = NPT.ds[NPT.vt], tuCs = tuSap(cs.cau);
    var ghep = NPT.ghep.map(function (i) { return tuCs[i]; }).join(" ");
    var dungCs = chuanHoa(ghep) === chuanHoa(cs.cau);
    e.target.disabled = true;
    $$("#cac-tu .chip, #o-ghep .chip").forEach(function (b) { b.disabled = true; });
    phanHoiNP(dungCs, (dungCs ? "" : "Câu đúng: ") + "<b>" + esc(cs.cau) + ".</b><br>" + esc(cs.vi), cs.cau);
    return;
  }
  if (e.target.id === "np-tiep" && NPT) { NPT.vt++; veCauNP(); window.scrollTo(0, 0); return; }
  if (e.target.id === "np-lam-lai" && NPT) { batDauBaiTapNP(NPT.g, NPT.n); return; }
  if (e.target.id === "np-mic") {
    var nutMic = e.target, oNp = $("#np-tra-loi");
    if (NGHE && NGHE.dang) { dungNghe(); return; }
    var truocNp = oNp.value.trim();
    var okNp = batDauNghe(function (chu) { oNp.value = (truocNp ? truocNp + " " : "") + chu; }, function () {
      nutMic.classList.remove("dang-nghe"); nutMic.textContent = "🎤 Nói tiếp";
      var gNp = NP_THEO_ID[duongDan()[1]];
      var bNp = cacBuocNguPhap(gNp)[duongDan()[2] ? +duongDan()[2] : (tienDoNguPhap()[gNp.id] || {}).buoc || 0];
      if (oNp.value.trim() && bNp && bNp.phan === "noi") {
        var ss = soSanhCau(gNp.noi[bNp.i][1], oNp.value);
        $("#np-kq").innerHTML = '<div class="ket-qua-noi">Giống câu mẫu khoảng <b>' + ss.diem + "%</b> số từ. Bạn không cần nói y hệt: mở câu mẫu để so cách dùng ngữ pháp.</div>";
        danhDauHoc();
      }
    }, true);
    if (okNp) { nutMic.classList.add("dang-nghe"); nutMic.textContent = "⏹ Dừng"; }
    return;
  }
  if ((el = e.target.closest("#nut-tiep-buoc"))) { buocTiep(el.getAttribute("data-bai"), +el.getAttribute("data-n")); return; }
  if (e.target.id === "nghe-lai-ht") {
    HT.hien = 1; hienTrang();
    return;
  }

  // Bài tập
  if ((el = e.target.closest("[data-chon]")) && BT) { chonDapAn(+el.getAttribute("data-chon")); return; }
  if (e.target.id === "cau-tiep") { BT.vt++; veCauBaiTap(); window.scrollTo(0, $("#bai-tap").offsetTop - 70); return; }
  if (e.target.id === "lam-lai" && BT) { batDauBaiTap(BT.bai); return; }

  // Thẻ từ
  if (e.target.id === "lat-the") { PHIEN_THE.lat = true; hienTrang(); var tt = TU_THEO_ID[PHIEN_THE.ds[PHIEN_THE.vt]]; docTo(tt.en); return; }
  if ((el = e.target.closest("[data-cham]"))) {
    var muc = +el.getAttribute("data-cham");
    var id = PHIEN_THE.ds[PHIEN_THE.vt];
    chamThe(id, muc);
    if (muc === 0) PHIEN_THE.ds.push(id);   // quên: gặp lại cuối phiên
    PHIEN_THE.vt++; PHIEN_THE.lat = false;
    hienTrang();
    return;
  }
  if ((el = e.target.closest("[data-chieu]"))) { luuCaiDat({ chieuThe: el.getAttribute("data-chieu") }); hienTrang(); return; }
  if ((el = e.target.closest("[data-them-bai]"))) {
    var maBai = el.getAttribute("data-them-bai");
    var n = themTuCuaBai(maBai);
    var td = tienDoBai(); td[maBai] = td[maBai] || {}; td[maBai].mo = true; ghiKho("hre-bai", td);
    baoTin("Đã thêm " + n + " từ.");
    PHIEN_THE = null; hienTrang();
    return;
  }
  if (e.target.id === "on-them") {
    PHIEN_THE = { ds: tron(Object.keys(docKho("hre-the", {})).filter(function (k) { return TU_THEO_ID[k]; })).slice(0, 10), vt: 0, lat: false };
    hienTrang();
    return;
  }

  // Phỏng vấn
  if (e.target.id === "nut-noi") { batTatNoiPhongVan(); return; }
  if (e.target.id === "nut-cham") { dungNghe(true); dungGhiAm(function (url) { var a = $("#nghe-lai"); if (a) { a.src = url; a.classList.remove("an"); } }); var nn = $("#nut-noi"); if (nn) { nn.classList.remove("dang-nghe"); nn.textContent = "🎤 Nói tiếp"; } clearInterval(PV_DANG && PV_DANG.hen); chamPhongVan(); return; }
  if (e.target.id === "bat-dau-pvt") { PVT = { ds: chonBoCauThu(), vt: 0, traLoi: [], anChu: $("#an-chu-hoi").checked }; hienTrang(); return; }
  if (e.target.id === "nut-cau-sau-pvt") { luuCauPhongVanThu(); return; }
  if (e.target.id === "lam-lai-pvt") { PVT = null; hienTrang(); return; }

  // Mẫu văn bản
  if (e.target.id === "chep-mau") {
    var m = MAU_THEO_ID[duongDan()[1]];
    var chu = dienMau(m, giaTriMau(m));
    var xong = function () { baoTin("Đã chép. Dán vào email hoặc Word."); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(chu).then(xong, function () { baoTin("Không chép được, hãy bôi đen văn bản để chép."); });
    else baoTin("Hãy bôi đen văn bản để chép.");
    return;
  }
  if (e.target.id === "mau-mac-dinh") {
    var mm = MAU_THEO_ID[duongDan()[1]];
    var luu = docKho("hre-mau", {}); delete luu[mm.id]; ghiKho("hre-mau", luu);
    hienTrang();
    return;
  }

  // Tiến độ
  if (e.target.id === "xuat-tep") { xuatSaoLuu(); return; }
});

document.addEventListener("change", function (e) {
  var t = e.target;
  if (t.id === "an-vi") { $$(".hoi-thoai").forEach(function (h) { h.classList.toggle("an-vi", t.checked); }); return; }
  if (t.id === "an-vi-ht") { HT.anVi = t.checked; $("#chat").classList.toggle("an-vi", t.checked); return; }
  if (t.id === "dong-vai") { $$(".hoi-thoai .cua-toi .cau-en").forEach(function (c) { c.classList.toggle("che", t.checked); }); return; }
  if (t.id === "cd-giong") { luuCaiDat({ giong: t.value }); return; }
  if (t.id === "cd-bat-dau") { if (t.value) luuCaiDat({ batDau: t.value }); return; }
  if (t.id === "cd-ghi-am") { luuCaiDat({ ghiAm: t.checked }); return; }
  if (t.id === "cd-doc-the") { luuCaiDat({ tuDocThe: t.checked }); return; }
  if (t.id === "cd-toc") { luuCaiDat({ toc: +t.value }); return; }
  if (t.id === "nhap-tep" && t.files[0]) { nhapSaoLuu(t.files[0]); t.value = ""; return; }
});

var HEN_LUU = null;
document.addEventListener("input", function (e) {
  var t = e.target;
  if (t.id === "cd-toc") { $("#cd-toc-so").textContent = (+t.value).toFixed(2); return; }
  if (t.id === "o-viet") {
    clearTimeout(HEN_LUU);
    HEN_LUU = setTimeout(function () { var v = docKho("hre-viet", {}); v[t.getAttribute("data-bai")] = t.value; ghiKho("hre-viet", v); danhDauHoc(); }, 600);
    return;
  }
  if (t.hasAttribute("data-truong")) {
    var khung = $("#o-mau");
    var m = MAU_THEO_ID[khung.getAttribute("data-mau")];
    var gt = {};
    $$("[data-truong]", khung).forEach(function (o) { gt[o.getAttribute("data-truong")] = o.value; });
    $("#ban-xem").innerHTML = dienMau(m, gt, true);
    var nutNghe = $("#ban-xem").parentNode.querySelector("[data-doc]");
    if (nutNghe) nutNghe.setAttribute("data-doc", dienMau(m, gt));
    clearTimeout(HEN_LUU);
    HEN_LUU = setTimeout(function () { var l = docKho("hre-mau", {}); l[m.id] = gt; ghiKho("hre-mau", l); }, 600);
  }
});

// Bàn phím trong bài tập: phím 1–4 chọn đáp án, Enter sang câu tiếp.
document.addEventListener("keydown", function (e) {
  if (!BT || !$("#bai-tap") || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
  if (/^[1-4]$/.test(e.key)) { var nut = $$(".lua-chon button")[+e.key - 1]; if (nut && !nut.disabled) nut.click(); }
  else if (e.key === "Enter") { var tiep = $("#cau-tiep"); if (tiep && document.activeElement !== tiep) tiep.click(); }
});

// Hội thoại: đọc lần lượt từng lời, hai giọng khác nhau.
function ngheCaDoan(khung) {
  var dong = $$(khung + " .loi");
  if (!dong.length || !window.speechSynthesis) return;
  speechSynthesis.cancel();
  var nguoiDau = null;
  var i = 0;
  function tiep() {
    dong.forEach(function (d) { d.style.background = ""; });
    if (i >= dong.length) return;
    var d = dong[i];
    d.style.background = "var(--vang-nhat)";
    var ai = $(".ai", d).textContent;
    if (nguoiDau === null) nguoiDau = ai;
    var chu = $(".cau-en", d).textContent;
    i++;
    docTo(chu, { giongPhu: ai !== nguoiDau, noiTiep: true, xong: function () { setTimeout(tiep, 350); } });
  }
  tiep();
}

window.addEventListener("hashchange", hienTrang);

// ================= KHỞI ĐỘNG =================
(function () {
  var cd = docKho("hre-cai-dat", null);
  if (!cd || !cd.batDau) luuCaiDat({ batDau: homNay() });
  hienTrang();
  if (typeof khoiDongDongBo === "function") { try { khoiDongDongBo(); } catch (e) { console.error(e); } }
})();
