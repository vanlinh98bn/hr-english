// NHÁNH EMAIL THEO TÌNH HUỐNG: đọc email đến → câu hỏi đọc hiểu → cụm từ hay dùng → viết trả lời → so với bài mẫu.
// #/email/<mã>/<số bước>. Tiến độ: hre-email { e01: { buoc, xong, dung: { 0: true } } }; bài viết: hre-email-viet { e01: "..." }.
// Dùng các hàm chung trong app.js (esc, docKho, ghiKho, nutDoc, chamTuKhoa, danhDauHoc...): chỉ gọi khi vẽ trang, lúc đó app.js đã nạp xong.
var EM_THEO_ID = {};
EMAIL.sort(function (a, b) { return a.id < b.id ? -1 : 1; });
EMAIL.forEach(function (e, i) { e.so = i + 1; EM_THEO_ID[e.id] = e; });
var NHOM_EMAIL = [];
EMAIL.forEach(function (e) { if (NHOM_EMAIL.indexOf(e.nhom) < 0) NHOM_EMAIL.push(e.nhom); });

function tienDoEmail() { return docKho("hre-email", {}); }
function emailTiepTheo() {
  var td = tienDoEmail();
  return EMAIL.slice().sort(function (a, b) { return a.tuan - b.tuan || a.so - b.so; })
    .find(function (e) { return !(td[e.id] || {}).xong; }) || null;
}
function cacBuocEmail(e) {
  var ds = [{ phan: "mo" }, { phan: "doc" }];
  e.hoi.forEach(function (h, i) { ds.push({ phan: "hoi", i: i }); });
  ds.push({ phan: "cum" }, { phan: "viet" }, { phan: "mau" });
  return ds;
}
var TEN_PHAN_EM = { mo: "Bắt đầu", doc: "Đọc email", hoi: "Câu hỏi", cum: "Cụm từ", viet: "Viết trả lời", mau: "Bài mẫu" };

function veThuDen(e) {
  return '<div class="thu-den"><div class="thu-dau"><b>From:</b> ' + esc(e.den.tu) + "<br><b>Subject:</b> " + esc(e.den.tieuDe) + "</div>" +
    '<div class="thu-than">' + esc(e.den.noiDung) + "</div></div>";
}

function veDsEmail() {
  var td = tienDoEmail();
  var xong = EMAIL.filter(function (e) { return (td[e.id] || {}).xong; }).length;
  var html = '<section class="the"><h2>Email theo tình huống</h2><p class="ghi-chu">' + EMAIL.length +
    " tình huống HR thật: đọc email đến, trả lời câu hỏi, rồi tự viết thư trả lời và so với bài mẫu. Mỗi tình huống khoảng 15 phút.</p>" +
    '<div class="thanh"><i style="width:' + Math.round(xong * 100 / EMAIL.length) + '%"></i></div>' +
    '<p class="ghi-chu nho" style="margin-top:6px">Đã xong ' + xong + "/" + EMAIL.length + "</p></section>";
  NHOM_EMAIL.forEach(function (nhom) {
    html += '<section class="the"><h2>' + esc(nhom) + "</h2>" + EMAIL.filter(function (e) { return e.nhom === nhom; }).map(function (e) {
      var t = td[e.id] || {};
      var lop = t.xong ? "xong" : t.buoc ? "dang-hoc" : "";
      return '<a class="dong-bai ' + lop + '" href="#/email/' + e.id + '"><span class="so-bai">' + (t.xong ? "✓" : "E" + e.so) + "</span>" +
        '<span style="flex:1;min-width:0"><span class="ten">' + esc(e.tenVi) + '</span><br><span class="phu">' + esc(e.den.tieuDe) + " · Tuần " + e.tuan + "</span></span></a>";
    }).join("") + "</section>";
  });
  return html;
}

function veEmail(e, p2) {
  var td = tienDoEmail();
  var buoc = cacBuocEmail(e);
  var t = td[e.id] = td[e.id] || {};
  var n = /^\d+$/.test(p2 || "") ? +p2 : (t.buoc || 0);
  if (n >= buoc.length) n = buoc.length - 1;
  t.buoc = n;
  var s = buoc[n];
  if (s.phan === "mau" && !t.xong) { t.xong = true; danhDauHoc(); }
  ghiKho("hre-email", td);

  var phanDs = [];
  buoc.forEach(function (x, k) { if (x.phan !== "mo" && !phanDs.some(function (p) { return p.phan === x.phan; })) phanDs.push({ phan: x.phan, dau: k }); });
  var html = '<div class="dau-buoc"><a href="#/lo-trinh/email" class="dong-bai-x" aria-label="Thoát">✕</a>' +
    '<div style="flex:1;min-width:0"><div class="ghi-chu nho">Email ' + e.so + " · " + TEN_PHAN_EM[s.phan] + (s.i != null ? " " + (s.i + 1) + "/" + e.hoi.length : "") + "</div>" +
    '<div class="thanh"><i style="width:' + Math.round(n * 100 / (buoc.length - 1)) + '%"></i></div></div></div>' +
    '<nav class="phan-bai">' + phanDs.map(function (p) {
      var lop = p.phan === s.phan ? "dang-mo" : p.dau < n ? "da-qua" : "";
      return '<a href="#/email/' + e.id + "/" + p.dau + '" class="' + lop + '">' + (lop === "da-qua" ? "✓ " : "") + TEN_PHAN_EM[p.phan] + "</a>";
    }).join("") + "</nav>";
  var nutTiep = "Tiếp →";
  var sau = "#/email/" + e.id + "/" + (n + 1);

  if (s.phan === "mo") {
    html += '<section class="the buoc-the"><p class="nhan-nho vang">' + esc(e.nhom) + " · Tuần " + e.tuan + "</p>" +
      '<h1 style="margin-top:8px">' + esc(e.tenVi) + "</h1>" +
      '<p class="ghi-chu">Bạn nhận được email: <b>' + esc(e.den.tieuDe) + "</b></p>" +
      '<ol class="ds-buoc"><li>Đọc email (nghe được, có bản dịch)</li><li>' + e.hoi.length + " câu hỏi đọc hiểu</li><li>" + e.cum.length + " cụm từ hay dùng</li>" +
      "<li>Tự viết thư trả lời, máy kiểm tra đủ ý chưa</li><li>So với thư mẫu</li></ol>" +
      '<p class="ghi-chu nho">Khoảng 15 phút. Thư bạn viết được tự lưu.</p></section>';
    nutTiep = "Bắt đầu →";
  } else if (s.phan === "doc") {
    html += '<section class="the"><p class="ghi-chu nho">Đọc kỹ, gạch ý chính trong đầu: ai gửi, họ muốn gì, hạn khi nào.</p>' + veThuDen(e) +
      '<div class="hang-nut">' + nutDoc(e.den.noiDung, "Nghe email") + '<button type="button" class="nut-gat" data-doc-cham="' + esc(e.den.noiDung) + '">🐢 Nghe chậm</button></div>' +
      '<details><summary>Xem bản dịch</summary><div class="tra-loi-mau thu-than" style="margin-top:8px">' + esc(e.den.dich) + "</div></details></section>";
  } else if (s.phan === "hoi") {
    var h = e.hoi[s.i];
    html += '<section class="the"><p class="ghi-chu nho">Câu hỏi ' + (s.i + 1) + "/" + e.hoi.length + '</p><div class="cau-hoi-lon">' + esc(h.de) + "</div>" +
      '<div class="lua-chon" style="margin-top:10px">' + h.pa.map(function (p, k) { return '<button type="button" data-em-chon="' + k + '">' + esc(p) + "</button>"; }).join("") + "</div>" +
      '<div id="em-phan-hoi"></div></section>' +
      '<details class="the"><summary>Xem lại email</summary>' + veThuDen(e) + "</details>";
  } else if (s.phan === "cum") {
    html += '<section class="the"><h2>Cụm từ hay dùng khi trả lời</h2><ul class="ds">' + e.cum.map(function (c) {
      return "<li>" + nutDoc(c[0]) + '<div class="noi-dung"><b>' + esc(c[0]) + '</b><div class="phu">' + esc(c[1]) + "</div></div></li>";
    }).join("") + "</ul></section>" +
      '<section class="the"><h2>Mẹo</h2><ul class="ghi-chu" style="padding-left:20px;margin:0">' + e.meo.map(function (m) { return '<li style="margin-bottom:6px">' + esc(m) + "</li>"; }).join("") + "</ul></section>";
  } else if (s.phan === "viet") {
    var nhap = docKho("hre-email-viet", {})[e.id] || "";
    html += '<section class="the"><h2>Viết thư trả lời</h2><p class="tra-loi-mau">' + esc(e.yeuCau) + "</p>" +
      '<textarea id="em-viet" data-email="' + e.id + '" style="min-height:220px" placeholder="Dear ...,&#10;&#10;Viết bằng tiếng Anh ở đây. Thư được tự lưu.">' + esc(nhap) + "</textarea>" +
      '<div class="hang-nut"><button type="button" class="nut-chinh" id="em-kiem-tra">Kiểm tra ý chính</button></div>' +
      '<div id="em-kq"></div>' +
      '<p class="ghi-chu nho">Máy chỉ kiểm tra bạn đã nhắc đủ các ý chính chưa, không chấm ngữ pháp. Sau đó xem thư mẫu để so cách viết.</p></section>' +
      '<details class="the"><summary>Xem lại email đến</summary>' + veThuDen(e) + "</details>" +
      '<details class="the"><summary>Xem lại cụm từ</summary><ul class="ds">' + e.cum.map(function (c) { return '<li><div class="noi-dung"><b>' + esc(c[0]) + '</b><div class="phu">' + esc(c[1]) + "</div></div></li>"; }).join("") + "</ul></details>";
    nutTiep = "Xem thư mẫu →";
  } else if (s.phan === "mau") {
    var cuaBan = docKho("hre-email-viet", {})[e.id] || "";
    var tiep = emailTiepTheo();
    html += '<section class="the"><h2>Thư mẫu</h2><div class="thu-den"><div class="thu-dau"><b>Subject:</b> Re: ' + esc(e.den.tieuDe) + '</div><div class="thu-than">' + esc(e.mau) + "</div></div>" +
      '<div class="hang-nut">' + nutDoc(e.mau, "Nghe thư mẫu") + '<button type="button" class="nut-gat" data-doc-cham="' + esc(e.mau) + '">🐢 Nghe chậm</button></div></section>' +
      (cuaBan.trim() ? '<section class="the"><h2>Thư của bạn</h2><div class="thu-than">' + esc(cuaBan) + "</div>" +
        '<p class="ghi-chu nho" style="margin-top:8px">So sánh: cách mở đầu, thứ tự các ý, câu kết. Chép lại 1–2 câu hay của thư mẫu vào thư của bạn.</p>' +
        '<a class="nut-gat" href="#/email/' + e.id + "/" + (n - 1) + '">✎ Sửa thư của bạn</a></section>' :
        '<section class="the"><p class="ghi-chu">Bạn chưa viết thư. Thử <a href="#/email/' + e.id + "/" + (n - 1) + '">tự viết</a> trước khi xem mẫu sẽ nhớ lâu hơn.</p></section>');
    sau = tiep ? "#/email/" + tiep.id + "/0" : "#/lo-trinh/email";
    nutTiep = tiep ? "Email tiếp →" : "Xong ✓";
  }
  html += '<div class="thanh-buoc">' +
    (n > 0 ? '<a class="nut-gat nut-lui" href="#/email/' + e.id + "/" + (n - 1) + '" aria-label="Bước trước">←</a>' : '<a class="nut-gat nut-lui" href="#/lo-trinh/email" aria-label="Thoát">✕</a>') +
    '<a class="nut-chinh nut-tiep" href="' + sau + '">' + nutTiep + "</a></div>";
  return html;
}

document.addEventListener("click", function (ev) {
  var el = ev.target.closest("[data-em-chon]");
  if (el) {
    var p = duongDan(), e = EM_THEO_ID[p[1]];
    var buoc = cacBuocEmail(e)[+p[2] || 0];
    if (!e || !buoc || buoc.phan !== "hoi") return;
    var h = e.hoi[buoc.i], chon = +el.getAttribute("data-em-chon"), dung = chon === h.dung;
    $$(".lua-chon button").forEach(function (nut, k) { nut.disabled = true; if (k === h.dung) nut.classList.add("dung"); else if (k === chon) nut.classList.add("sai"); });
    $("#em-phan-hoi").innerHTML = '<div class="phan-hoi ' + (dung ? "dung" : "sai") + '">' + (dung ? "✓ Chính xác!" : "✗ Chưa đúng. Đáp án: <b>" + esc(h.pa[h.dung]) + "</b>") +
      '<div style="margin-top:6px">' + esc(h.giai) + "</div></div>";
    var td = tienDoEmail(); td[e.id] = td[e.id] || {}; td[e.id].dung = td[e.id].dung || {}; td[e.id].dung[buoc.i] = dung; ghiKho("hre-email", td);
    return;
  }
  if (ev.target.id === "em-kiem-tra") {
    var o = $("#em-viet"), em = EM_THEO_ID[o.getAttribute("data-email")];
    var chu = o.value.trim();
    if (cacTu(chu).length < 15) { $("#em-kq").innerHTML = '<div class="phan-hoi sai">Thư còn ngắn quá. Viết ít nhất 3–4 câu rồi kiểm tra nhé.</div>'; return; }
    var du = 0;
    var ds = em.y.map(function (y) {
      var k = y[1].split("|").some(function (p) { var c = chuanHoa(p).trim(); return c && chuanHoa(chu).indexOf(" " + c) >= 0; });   // khớp đầu từ: uniform → uniforms, approve → approved
      if (k) du++;
      return '<li class="' + (k ? "co" : "thieu") + '">' + (k ? "✓ " : "✗ ") + esc(y[0]) + "</li>";
    }).join("");
    $("#em-kq").innerHTML = '<div class="phan-hoi ' + (du === em.y.length ? "dung" : "sai") + '"><b>Đủ ' + du + "/" + em.y.length + " ý chính</b>" +
      '<ul class="ds-y">' + ds + "</ul>" + (du < em.y.length ? '<div class="nho">Ý có dấu ✗: máy chưa thấy từ khóa. Thêm ý đó, hoặc nếu bạn đã viết bằng từ khác thì bỏ qua.</div>' : "") + "</div>";
    danhDauHoc();
  }
});
var HEN_LUU_EM = null;
document.addEventListener("input", function (ev) {
  var t = ev.target;
  if (t.id !== "em-viet") return;
  clearTimeout(HEN_LUU_EM);
  HEN_LUU_EM = setTimeout(function () { var v = docKho("hre-email-viet", {}); v[t.getAttribute("data-email")] = t.value; ghiKho("hre-email-viet", v); }, 600);
});
