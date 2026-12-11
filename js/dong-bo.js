// HR English – đồng bộ tiến độ (chuyển từ app Learn Thai with Linh).
// ĐỒNG BỘ TIẾN ĐỘ GIỮA CÁC MÁY (máy tính ↔ điện thoại)
//
// Bật đồng bộ ở trang Tiến độ: máy tạo một "mã đồng bộ" 16 ký tự và một link có sẵn mã.
// Mở link đó (hoặc nhập mã) trên máy khác một lần là hai máy dùng chung tiến độ.
//
// Cách chạy:
//  - Tệp này nạp TRƯỚC mọi tệp khác để theo dõi localStorage: mục nào tên bắt đầu bằng "hre-" đổi giá trị
//    thì đánh dấu "có thay đổi" và sau 1,5 giây gửi toàn bộ các mục "hre-" lên máy chủ (netlify/functions/dong-bo.mjs).
//  - Mở trang hoặc quay lại trang (chuyển tab, mở lại ứng dụng trên điện thoại): hỏi máy chủ có bản mới hơn không.
//    Có thì chép về máy này rồi tải lại trang.
//  - Hai máy cùng sửa khi chưa kịp đồng bộ (ví dụ học lúc mất mạng): hỏi người học giữ bản nào.
//  - Những gì các tệp khác tự ghi lúc vừa mở trang (sửa dữ liệu cũ, sang ngày mới...) không tính là thay đổi
//    cho tới khi hỏi máy chủ xong, để mở máy cũ không đè lên tiến độ vừa học ở máy kia.
//
// localStorage "hre-dong-bo" = { ma: "ABCDEFGHJKLMNPQR", phien: 3, ban: false, luc: "ISO giờ đồng bộ gần nhất" }
//   phien: số phiên trên máy chủ mà máy này đang giữ. ban: có thay đổi chưa gửi lên.
// Mục này KHÔNG được đồng bộ (mỗi máy giữ trạng thái riêng).

var DB_API = "/api/dong-bo";
var DB_DIA_CHI_WEB = "https://hr-english-linh.netlify.app";   // địa chỉ bản trên Netlify (đổi nếu đặt tên site khác)
var KHOA_DONG_BO = "hre-dong-bo";
var DB_CHU_MA = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";   // không có I, O, 0, 1 cho khỏi đọc nhầm
var DB_CHO_GUI = 1500;

var DB_TRANG_THAI = "";        // "" | "dang-gui" | "dang-tai" | "loi" | "mat-mang"
var DB_DA_HOI_LAN_DAU = false; // đã hỏi máy chủ lần đầu sau khi mở trang chưa
var DB_DOI_LUC_DAU = false;    // có mục "hre-" đổi trong lúc chờ lần hỏi đầu tiên
var DB_HEN_GUI = null;
var DB_DANG_CHAY = false;      // đang gửi / đang tải: không chạy chồng
var DB_TU_GHI = false;         // đang chép dữ liệu máy chủ vào máy: không đánh dấu thay đổi
var DB_HEN_GUI_LAI = false;    // có thay đổi trong lúc đang gửi

function dbCoTheDung() {
  if (/github\.io$/.test(location.hostname)) return false;   // GitHub Pages không có máy chủ đồng bộ
  return location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
}

function dbDoc() {
  try {
    var v = JSON.parse(localStorage.getItem(KHOA_DONG_BO) || "null");
    if (v && typeof v.ma === "string" && /^[A-HJ-NP-Z2-9]{16}$/.test(v.ma)) return v;
  } catch (e) {}
  return null;
}
var DB = dbDoc();

function dbLuu() {
  try {
    if (DB) localStorage.setItem(KHOA_DONG_BO, JSON.stringify(DB));
    else localStorage.removeItem(KHOA_DONG_BO);
  } catch (e) {}
}

function dongBoDangBat() { return !!DB; }

function dbLaKhoaDongBo(k) { return typeof k === "string" && k.indexOf("hre-") === 0 && k !== KHOA_DONG_BO; }

// Mọi mục "hre-" trên máy này (trừ mục đồng bộ), dạng chuỗi như trong localStorage.
function dbGomDuLieu() {
  var d = {};
  for (var i = 0; i < localStorage.length; i++) {
    var k = localStorage.key(i);
    if (dbLaKhoaDongBo(k)) d[k] = localStorage.getItem(k);
  }
  return d;
}

// Máy này đã học gì chưa (để hỏi trước khi thay bằng dữ liệu máy khác).
function dbMayCoTienDo() {
  try {
    var co = ["hre-bai", "hre-the", "hre-pv"].some(function (k) {
      var v = JSON.parse(localStorage.getItem(k) || "null");
      return v && typeof v === "object" && Object.keys(v).length > 0;
    });
    if (co) return true;
  } catch (e) {}
  return false;
}

// ---------- Theo dõi thay đổi ----------
(function () {
  var p = window.Storage && Storage.prototype;
  if (!p) return;
  var ghiGoc = p.setItem, xoaGoc = p.removeItem;
  function laLocal(o) { try { return o === window.localStorage; } catch (e) { return false; } }
  p.setItem = function (k, v) {
    var doi = false;
    if (!DB_TU_GHI && laLocal(this) && dbLaKhoaDongBo(k)) doi = this.getItem(k) !== String(v);
    ghiGoc.call(this, k, v);
    if (doi) dbCoThayDoi();
  };
  p.removeItem = function (k) {
    var doi = false;
    if (!DB_TU_GHI && laLocal(this) && dbLaKhoaDongBo(k)) doi = this.getItem(k) !== null;
    xoaGoc.call(this, k);
    if (doi) dbCoThayDoi();
  };
})();

function dbCoThayDoi() {
  if (!DB) return;
  if (!DB_DA_HOI_LAN_DAU) { DB_DOI_LUC_DAU = true; return; }
  if (DB_DANG_CHAY) DB_HEN_GUI_LAI = true;   // bản đang gửi chưa có thay đổi này: gửi xong phải gửi thêm lần nữa
  if (!DB.ban) { DB.ban = true; dbLuu(); }
  dbHenGui();
  dbVeTrangThai();
}

function dbHenGui() {
  clearTimeout(DB_HEN_GUI);
  DB_HEN_GUI = setTimeout(dbGui, DB_CHO_GUI);
}

// ---------- Nói chuyện với máy chủ ----------
function dbGoi(phuongThuc, ma, than, giuKetNoi) {
  return fetch(DB_API, {
    method: phuongThuc,
    headers: { "Content-Type": "application/json", "X-Ma-Dong-Bo": ma },
    body: than ? JSON.stringify(than) : undefined,
    cache: "no-store",
    keepalive: !!giuKetNoi
  }).then(function (tl) {
    return tl.json().catch(function () { return {}; }).then(function (noiDung) { return { ma: tl.status, noiDung: noiDung }; });
  });
}

function dbGioNgan(iso) {
  var d = new Date(iso);
  if (isNaN(d)) return "";
  function h(s) { return (s < 10 ? "0" : "") + s; }
  return h(d.getHours()) + ":" + h(d.getMinutes()) + " ngày " + d.getDate() + "/" + (d.getMonth() + 1);
}

// Chép bản trên máy chủ vào máy này rồi tải lại trang để mọi phần đọc lại dữ liệu mới.
function dbApDung(ban, loiNhan) {
  var d = ban.duLieu || {};
  DB_TU_GHI = true;
  try {
    Object.keys(dbGomDuLieu()).forEach(function (k) { if (!(k in d)) localStorage.removeItem(k); });
    Object.keys(d).forEach(function (k) { if (dbLaKhoaDongBo(k)) localStorage.setItem(k, d[k]); });
  } finally { DB_TU_GHI = false; }
  DB.phien = ban.phien;
  DB.ban = false;
  DB.luc = new Date().toISOString();
  dbLuu();
  try { sessionStorage.setItem("hre-dong-bo-bao", loiNhan || "Đã lấy tiến độ mới nhất từ máy khác."); } catch (e) {}
  location.reload();
}

// Máy chủ có bản mới hơn trong khi máy này cũng có thay đổi chưa gửi.
function dbXuLyXungDot(banMayChu) {
  var layMayKia = confirm("Tiến độ trên máy này có thay đổi chưa đồng bộ, nhưng máy khác đã cập nhật tiến độ lúc " +
    dbGioNgan(banMayChu.capNhat) + ".\n\nOK = lấy tiến độ của máy kia (bỏ thay đổi trên máy này).\n" +
    "Hủy = giữ tiến độ của máy này (ghi đè lên máy kia).");
  if (layMayKia) { dbApDung(banMayChu); return; }
  DB.phien = banMayChu.phien;
  DB.ban = true;
  dbLuu();
  dbGui();
}

// Gửi toàn bộ dữ liệu lên. giuKetNoi = gửi lúc đóng trang (trình duyệt vẫn gửi nốt sau khi trang đóng).
function dbGui(giuKetNoi) {
  clearTimeout(DB_HEN_GUI);
  if (!DB || !DB.ban || !dbCoTheDung()) return Promise.resolve();
  if (DB_DANG_CHAY && !giuKetNoi) { dbHenGui(); return Promise.resolve(); }
  DB_DANG_CHAY = true;
  DB_TRANG_THAI = "dang-gui";
  dbVeTrangThai();
  var maLucGui = DB.ma;
  return dbGoi("PUT", DB.ma, { phien: DB.phien || 0, duLieu: dbGomDuLieu() }, giuKetNoi).then(function (kq) {
    DB_DANG_CHAY = false;
    if (!DB || DB.ma !== maLucGui) return;
    if (kq.ma === 200) {
      DB.phien = kq.noiDung.phien;
      DB.luc = kq.noiDung.capNhat;
      // Trong lúc gửi mà lại có thay đổi mới thì vẫn còn "ban" và hẹn gửi tiếp.
      DB.ban = !!DB_HEN_GUI_LAI;
      DB_HEN_GUI_LAI = false;
      dbLuu();
      DB_TRANG_THAI = "";
      if (DB.ban) dbHenGui();
    } else if (kq.ma === 409) {
      DB_TRANG_THAI = "";
      dbXuLyXungDot(kq.noiDung);
    } else {
      DB_TRANG_THAI = "loi";
    }
    dbVeTrangThai();
  }, function () {
    DB_DANG_CHAY = false;
    DB_TRANG_THAI = "mat-mang";   // giữ "ban", có mạng lại thì gửi tiếp
    dbVeTrangThai();
  });
}

// Hỏi máy chủ có bản mới hơn không.
function dbKeo() {
  if (!DB || !dbCoTheDung()) { DB_DA_HOI_LAN_DAU = true; return Promise.resolve(); }
  if (DB_DANG_CHAY) return Promise.resolve();
  DB_DANG_CHAY = true;
  DB_TRANG_THAI = "dang-tai";
  dbVeTrangThai();
  var maLucHoi = DB.ma;
  return dbGoi("GET", DB.ma).then(function (kq) {
    DB_DANG_CHAY = false;
    DB_TRANG_THAI = "";
    if (!DB || DB.ma !== maLucHoi) return;
    var lanDau = !DB_DA_HOI_LAN_DAU;
    DB_DA_HOI_LAN_DAU = true;
    if (kq.ma === 200 && kq.noiDung.phien > (DB.phien || 0)) {
      if (DB.ban) dbXuLyXungDot(kq.noiDung);
      else dbApDung(kq.noiDung);   // thay đổi tự ghi lúc mở trang bị bỏ: trang tải lại và tự tính lại
      return;
    }
    if (kq.ma === 404) { DB.phien = 0; DB.ban = true; }   // máy chủ chưa có (hoặc đã mất) dữ liệu: gửi lại bản của máy này
    else if (kq.ma !== 200) DB_TRANG_THAI = "loi";
    if (lanDau && DB_DOI_LUC_DAU) DB.ban = true;
    DB_DOI_LUC_DAU = false;
    dbLuu();
    if (DB.ban) dbGui();
    dbVeTrangThai();
  }, function () {
    DB_DANG_CHAY = false;
    DB_DA_HOI_LAN_DAU = true;
    if (DB_DOI_LUC_DAU) { DB_DOI_LUC_DAU = false; DB.ban = true; dbLuu(); }
    DB_TRANG_THAI = "mat-mang";
    dbVeTrangThai();
  });
}

// ---------- Bật / nối / tắt ----------
function dbTaoMa() {
  var so = new Uint8Array(16), ma = "";
  crypto.getRandomValues(so);
  for (var i = 0; i < 16; i++) ma += DB_CHU_MA.charAt(so[i] % 32);
  return ma;
}

function dbMaDep(ma) { return ma.replace(/(.{4})(?=.)/g, "$1-"); }

function dbLinkNoi(ma) {
  return location.origin + location.pathname + "?dong-bo=" + dbMaDep(ma) + "#/tien-do";
}

// Máy đã bật đồng bộ thì địa chỉ trang luôn mang "?dong-bo=<mã>" (phần # vẫn dùng để chuyển trang).
// Nhờ vậy "Thêm vào màn hình chính", mở bằng trình duyệt khác hay chép địa chỉ đều giữ được mã: icon trên
// màn hình chính (trên iPhone có kho lưu riêng, không chung với Safari) mở ra là tự nối mã và lấy tiến độ về.
function dbGanMaVaoDiaChi() {
  try {
    var u = new URL(location.href), moi = DB ? dbMaDep(DB.ma) : null;
    if (u.searchParams.get("dong-bo") !== moi) {
      if (moi) u.searchParams.set("dong-bo", moi); else u.searchParams.delete("dong-bo");
      history.replaceState(history.state, "", u.pathname + u.search + u.hash);
    }
  } catch (e) {}
  dbCapNhatManifest();
}

// Ứng dụng cài từ trình duyệt mở bằng start_url của manifest chứ không bằng địa chỉ đang xem:
// thay manifest bằng bản có start_url kèm mã (id giữ như cũ để không thành ứng dụng khác).
var DB_MANIFEST_GOC = null;
function dbCapNhatManifest() {
  var the = document.querySelector('link[rel="manifest"]');
  if (!the || !window.fetch || !window.Blob || !window.URL || !URL.createObjectURL) return;
  if (!DB_MANIFEST_GOC) DB_MANIFEST_GOC = the.href;
  var goc = DB_MANIFEST_GOC;
  if (!DB) { the.href = goc; return; }
  var ma = dbMaDep(DB.ma);
  fetch(goc, { cache: "no-cache" }).then(function (tl) { return tl.json(); }).then(function (m) {
    if (!DB || dbMaDep(DB.ma) !== ma) return;
    var tuyetDoi = function (s) { return new URL(s || "./", goc).href; };
    var batDau = new URL(m.start_url || "./", goc);
    m.id = tuyetDoi(m.id || m.start_url);
    m.scope = tuyetDoi(m.scope);
    batDau.searchParams.set("dong-bo", ma);
    m.start_url = batDau.href;
    (m.icons || []).forEach(function (bt) { bt.src = tuyetDoi(bt.src); });
    the.href = URL.createObjectURL(new Blob([JSON.stringify(m)], { type: "application/manifest+json" }));
  }).catch(function () {});
}

function dbBatMoi() {
  if (!dbCoTheDung()) return;
  var ma = dbTaoMa();
  DB_TRANG_THAI = "dang-gui";
  dbVeTrangThai();
  dbGoi("PUT", ma, { phien: 0, duLieu: dbGomDuLieu() }).then(function (kq) {
    DB_TRANG_THAI = "";
    if (kq.ma !== 200) { baoTin(kq.noiDung.loi || "Chưa bật được đồng bộ, thử lại sau."); dbVeTrangThai(); return; }
    DB = { ma: ma, phien: kq.noiDung.phien, ban: false, luc: kq.noiDung.capNhat };
    DB_DA_HOI_LAN_DAU = true;
    dbLuu();
    dbGanMaVaoDiaChi();
    baoTin("Đã bật đồng bộ. Mở link đồng bộ trên điện thoại để học tiếp ở đó.");
    if (typeof hienTrang === "function") hienTrang();
  }, function () {
    DB_TRANG_THAI = "";
    baoTin("Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.");
    dbVeTrangThai();
  });
}

function dbNoiVaoMa(maNhap) {
  if (!dbCoTheDung()) return;
  var ma = String(maNhap || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (!/^[A-HJ-NP-Z2-9]{16}$/.test(ma)) { baoTin("Mã đồng bộ gồm 16 chữ và số, ví dụ ABCD-EFGH-JKLM-NPQR."); return; }
  if (DB && DB.ma === ma) { baoTin("Máy này đang đồng bộ bằng mã này rồi."); return; }
  DB_TRANG_THAI = "dang-tai";
  dbVeTrangThai();
  dbGoi("GET", ma).then(function (kq) {
    DB_TRANG_THAI = "";
    if (kq.ma === 404) { baoTin("Không tìm thấy dữ liệu của mã này. Kiểm tra lại mã trên máy kia."); dbVeTrangThai(); return; }
    if (kq.ma !== 200) { baoTin(kq.noiDung.loi || "Chưa nối được, thử lại sau."); dbVeTrangThai(); return; }
    if (dbMayCoTienDo() && !confirm("Máy này đã có tiến độ học. Thay bằng tiến độ đã đồng bộ (cập nhật lúc " +
      dbGioNgan(kq.noiDung.capNhat) + ")?\n\nNên xuất tệp sao lưu trước nếu muốn giữ tiến độ hiện tại.")) {
      dbVeTrangThai();
      return;
    }
    DB = { ma: ma, phien: 0, ban: false };
    dbApDung(kq.noiDung, "Đã nối đồng bộ. Tiến độ trên máy này giờ giống máy kia.");
  }, function () {
    DB_TRANG_THAI = "";
    baoTin("Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.");
    dbVeTrangThai();
  });
}

function dbTat() {
  if (!confirm("Tắt đồng bộ trên máy này? Tiến độ trên máy này vẫn giữ nguyên, chỉ không tự cập nhật với máy khác nữa.")) return;
  clearTimeout(DB_HEN_GUI);
  DB = null;
  dbLuu();
  dbGanMaVaoDiaChi();
  baoTin("Đã tắt đồng bộ trên máy này.");
  if (typeof hienTrang === "function") hienTrang();
}

function dbChepLink() {
  if (!DB) return;
  var link = dbLinkNoi(DB.ma);
  if (navigator.share) {
    navigator.share({ title: "Đồng bộ tiến độ HR English", text: "Mở link này trên máy khác để học tiếp:", url: link }).catch(function () {});
    return;
  }
  var xong = function () { baoTin("Đã chép link. Gửi link này sang điện thoại (Zalo, Messenger...) rồi mở trên điện thoại."); };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(link).then(xong, function () { dbChonO("db-link"); });
  } else dbChonO("db-link");
}

function dbChonO(id) {
  var o = document.getElementById(id);
  if (o) { o.focus(); o.select(); baoTin("Bấm giữ (hoặc Ctrl+C) để chép."); }
}

// ---------- Giao diện (trang Tiến độ) ----------
function dbChuTrangThai() {
  if (DB_TRANG_THAI === "dang-gui") return "Đang gửi tiến độ lên…";
  if (DB_TRANG_THAI === "dang-tai") return "Đang kiểm tra tiến độ trên máy chủ…";
  if (DB_TRANG_THAI === "mat-mang") return "Đang mất mạng. Tiến độ vẫn lưu trên máy này và sẽ tự gửi khi có mạng.";
  if (DB_TRANG_THAI === "loi") return "Máy chủ đồng bộ đang lỗi. Tiến độ vẫn lưu trên máy này, sẽ thử lại sau.";
  if (!DB) return "";
  if (DB.ban) return "Có thay đổi chưa gửi lên.";
  return DB.luc ? "Đã đồng bộ lúc " + dbGioNgan(DB.luc) + "." : "Đã đồng bộ.";
}

function dbVeTrangThai() {
  var o = document.getElementById("db-trang-thai");
  if (o) o.textContent = dbChuTrangThai();
}

function veDongBo() {
  var html = '<section class="the" id="khoi-dong-bo"><h2>Đồng bộ giữa các máy</h2>';
  if (!dbCoTheDung()) {
    return html + '<p class="ghi-chu">Đồng bộ chỉ chạy khi mở trang trên mạng: ' +
      '<a href="' + DB_DIA_CHI_WEB + '">' + DB_DIA_CHI_WEB.replace("https://", "") + '</a>.</p></section>';
  }
  if (!DB) {
    return html +
      '<p class="ghi-chu">Học trên máy tính rồi học tiếp trên điện thoại (hoặc ngược lại). Bật đồng bộ trên máy đang có tiến độ, ' +
      'sau đó mở link đồng bộ trên máy kia. Bài đã xong, điểm bài tập, thẻ từ, điểm phỏng vấn, bài viết, mẫu văn bản đã điền và chuỗi ngày học sẽ tự cập nhật giữa các máy.</p>' +
      '<div class="hang-nut"><button type="button" class="nut-chinh" id="db-bat">Bật đồng bộ trên máy này</button></div>' +
      '<p class="ghi-chu nho">Đã bật ở máy khác? Nhập mã đồng bộ của máy đó:</p>' +
      '<form class="hang-nut" id="db-form-noi">' +
        '<label class="o-tim db-o-ma"><input type="text" id="db-o-ma" placeholder="ABCD-EFGH-JKLM-NPQR" aria-label="Mã đồng bộ" ' +
          'autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="24"></label>' +
        '<button type="submit" class="nut-gat">Nối</button>' +
      '</form>' +
      '<p class="ghi-chu" id="db-trang-thai" role="status">' + dbChuTrangThai() + '</p></section>';
  }
  return html +
    '<p class="ghi-chu">Máy này đang tự đồng bộ tiến độ. Mở link dưới đây trên điện thoại (một lần) để học tiếp ở đó.</p>' +
    '<p>Mã đồng bộ: <b class="db-ma">' + dbMaDep(DB.ma) + '</b></p>' +
    '<label class="o-tim"><input type="text" id="db-link" readonly value="' + dbLinkNoi(DB.ma) + '" aria-label="Link đồng bộ"></label>' +
    '<div class="hang-nut">' +
      '<button type="button" class="nut-chinh" id="db-chep">' + (navigator.share ? "Chia sẻ link" : "Chép link") + '</button>' +
      '<button type="button" class="nut-gat" id="db-ngay">Đồng bộ ngay</button>' +
      '<button type="button" class="nut-gat nut-xoa" id="db-tat">Tắt đồng bộ trên máy này</button>' +
    '</div>' +
    '<p class="ghi-chu" id="db-trang-thai" role="status">' + dbChuTrangThai() + '</p>' +
    '<p class="ghi-chu nho">Giữ kín mã và link: ai có chúng đều xem và sửa được tiến độ này.</p></section>';
}

// Mở trang bằng link đồng bộ "?dong-bo=<mã>" (hoặc kiểu cũ "#/dong-bo/<mã>"), chạy trước khi vẽ trang.
// Mã trùng mã máy này đang dùng (vd mở từ icon màn hình chính) thì thôi; mã mới thì nối vào và chuyển sang trang Tiến độ.
var DB_MA_TU_LINK = null;
(function () {
  try {
    var u = new URL(location.href);
    var m = /^#\/dong-bo\/([A-Za-z0-9-]+)/.exec(location.hash);
    var ma = m ? m[1] : u.searchParams.get("dong-bo");
    if (!ma) return;
    var gon = ma.toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (DB && DB.ma === gon) {
      if (m) history.replaceState(null, "", u.pathname + u.search + "#/tien-do");
      return;
    }
    DB_MA_TU_LINK = gon;
    u.searchParams.delete("dong-bo");   // nối xong trang tải lại và tự gắn mã vào lại
    history.replaceState(null, "", u.pathname + u.search + "#/tien-do");
  } catch (e) {}
})();

function khoiDongDongBo() {
  try {
    var bao = sessionStorage.getItem("hre-dong-bo-bao");
    if (bao) { sessionStorage.removeItem("hre-dong-bo-bao"); setTimeout(function () { baoTin(bao); }, 300); }
  } catch (e) {}

  document.addEventListener("click", function (e) {
    if (e.target.closest("#db-bat")) dbBatMoi();
    else if (e.target.closest("#db-chep")) dbChepLink();
    else if (e.target.closest("#db-ngay")) dbKeo();   // có bản mới thì lấy về, máy này có thay đổi thì gửi lên
    else if (e.target.closest("#db-tat")) dbTat();
    else if (e.target.id === "db-link") e.target.select();
  });
  document.addEventListener("submit", function (e) {
    if (e.target.id !== "db-form-noi") return;
    e.preventDefault();
    dbNoiVaoMa(document.getElementById("db-o-ma").value);
  });

  // Quay lại trang (đổi tab, mở lại ứng dụng trên điện thoại): hỏi bản mới. Rời trang: gửi nốt thay đổi.
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") dbKeo();
    else if (DB && DB.ban) dbGui(true);
  });
  window.addEventListener("pagehide", function () { if (DB && DB.ban) dbGui(true); });
  window.addEventListener("online", function () { if (DB && DB.ban) dbGui(); else dbKeo(); });

  dbGanMaVaoDiaChi();
  if (DB_MA_TU_LINK) dbNoiVaoMa(DB_MA_TU_LINK);
  else dbKeo();
}
