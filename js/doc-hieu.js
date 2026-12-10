// NHÁNH ĐỌC VĂN BẢN HR: từ khóa → đọc văn bản (từng đoạn nghe được, bấm xem dịch) → câu hỏi đọc hiểu → kết quả.
// #/doc/<mã>/<số bước>. Tiến độ: hre-doc { d01: { buoc, tra: { 0: true, 1: false }, diem, xong } }.
// Dùng hàm chung trong app.js (esc, docKho, ghiKho, nutDoc, danhDauHoc, $, $$...) khi vẽ trang.
var DH_THEO_ID = {};
DOC_HIEU.sort(function (a, b) { return a.id < b.id ? -1 : 1; });
DOC_HIEU.forEach(function (d, i) { d.so = i + 1; DH_THEO_ID[d.id] = d; });
var NHOM_DOC = [];
DOC_HIEU.forEach(function (d) { if (NHOM_DOC.indexOf(d.nhom) < 0) NHOM_DOC.push(d.nhom); });

function tienDoDoc() { return docKho("hre-doc", {}); }
function docTiepTheo() {
  var td = tienDoDoc();
  return DOC_HIEU.slice().sort(function (a, b) { return a.tuan - b.tuan || a.so - b.so; })
    .find(function (d) { return !(td[d.id] || {}).xong; }) || null;
}
function cacBuocDoc(d) {
  var ds = [{ phan: "mo" }, { phan: "tu" }, { phan: "doc" }];
  d.hoi.forEach(function (h, i) { ds.push({ phan: "hoi", i: i }); });
  ds.push({ phan: "ket" });
  return ds;
}
var TEN_PHAN_DOC = { mo: "Bắt đầu", tu: "Từ khóa", doc: "Đọc", hoi: "Câu hỏi", ket: "Kết quả" };

function veVanBan(d, coDich) {
  return '<div class="van-ban"><div class="vb-loai">' + esc(d.loai) + '</div><div class="vb-tieu-de">' + esc(d.tieuDe) + "</div>" +
    d.doan.map(function (p, k) {
      if (p.bang) {
        return '<table class="vb-bang">' + p.bang.map(function (r) {
          var dau = !r[2] || r[0] === "Indicator";   // dòng tiêu đề nhóm của bảng
          return "<tr" + (dau ? ' class="dau"' : "") + "><td>" + esc(r[0]) + (coDich ? '<div class="vb-vi">' + esc(r[1]) + "</div>" : "") + "</td><td>" + esc(r[2]) + "</td></tr>";
        }).join("") + "</table>";
      }
      return '<div class="vb-doan"><div class="vb-en">' + esc(p[0]) + "</div>" +
        (coDich ? '<div class="hang-nut" style="margin-top:6px">' + nutDoc(p[0], "Nghe đoạn " + (k + 1)) +
          '<button type="button" class="nut-gat" data-dich-doan="' + k + '" style="padding:5px 12px">Dịch</button></div>' +
          '<div class="vb-vi an" id="dich-doan-' + k + '">' + esc(p[1]) + "</div>" : "") + "</div>";
    }).join("") + "</div>";
}

function veDsDoc() {
  var td = tienDoDoc();
  var xong = DOC_HIEU.filter(function (d) { return (td[d.id] || {}).xong; }).length;
  var html = '<section class="the"><h2>Đọc văn bản HR</h2><p class="ghi-chu">' + DOC_HIEU.length +
    " văn bản hay gặp ở công ty FDI: nội quy, hợp đồng, phiếu lương, chính sách, thư mời làm việc, thông báo, báo cáo. Mỗi bài khoảng 15 phút, có 5 câu hỏi đọc hiểu.</p>" +
    '<div class="thanh"><i style="width:' + Math.round(xong * 100 / DOC_HIEU.length) + '%"></i></div>' +
    '<p class="ghi-chu nho" style="margin-top:6px">Đã xong ' + xong + "/" + DOC_HIEU.length + "</p></section>";
  NHOM_DOC.forEach(function (nhom) {
    html += '<section class="the"><h2>' + esc(nhom) + "</h2>" + DOC_HIEU.filter(function (d) { return d.nhom === nhom; }).map(function (d) {
      var t = td[d.id] || {};
      var lop = t.xong ? "xong" : t.buoc ? "dang-hoc" : "";
      return '<a class="dong-bai ' + lop + '" href="#/doc/' + d.id + '"><span class="so-bai">' + (t.xong ? "✓" : "D" + d.so) + "</span>" +
        '<span style="flex:1;min-width:0"><span class="ten">' + esc(d.tenVi) + '</span><br><span class="phu">' + esc(d.loai) + " · Tuần " + d.tuan +
        (t.diem != null ? " · Đúng " + t.diem + "%" : "") + "</span></span></a>";
    }).join("") + "</section>";
  });
  return html;
}

function veDoc(d, p2) {
  var td = tienDoDoc();
  var buoc = cacBuocDoc(d);
  var t = td[d.id] = td[d.id] || {};
  var n = /^\d+$/.test(p2 || "") ? +p2 : (t.buoc || 0);
  if (n >= buoc.length) n = buoc.length - 1;
  t.buoc = n;
  var s = buoc[n];
  if (s.phan === "ket") {
    var tra = t.tra || {};
    var dung = d.hoi.filter(function (h, i) { return tra[i] === true; }).length;
    var diem = Math.round(dung * 100 / d.hoi.length);
    t.diem = Math.max(t.diem || 0, diem);
    t.xong = true;
    danhDauHoc();
  }
  ghiKho("hre-doc", td);

  var phanDs = [];
  buoc.forEach(function (x, k) { if (x.phan !== "mo" && !phanDs.some(function (p) { return p.phan === x.phan; })) phanDs.push({ phan: x.phan, dau: k }); });
  var html = '<div class="dau-buoc"><a href="#/lo-trinh/doc" class="dong-bai-x" aria-label="Thoát">✕</a>' +
    '<div style="flex:1;min-width:0"><div class="ghi-chu nho">Bài đọc ' + d.so + " · " + TEN_PHAN_DOC[s.phan] + (s.i != null ? " " + (s.i + 1) + "/" + d.hoi.length : "") + "</div>" +
    '<div class="thanh"><i style="width:' + Math.round(n * 100 / (buoc.length - 1)) + '%"></i></div></div></div>' +
    '<nav class="phan-bai">' + phanDs.map(function (p) {
      var lop = p.phan === s.phan ? "dang-mo" : p.dau < n ? "da-qua" : "";
      return '<a href="#/doc/' + d.id + "/" + p.dau + '" class="' + lop + '">' + (lop === "da-qua" ? "✓ " : "") + TEN_PHAN_DOC[p.phan] + "</a>";
    }).join("") + "</nav>";
  var nutTiep = "Tiếp →";
  var sau = "#/doc/" + d.id + "/" + (n + 1);

  if (s.phan === "mo") {
    html += '<section class="the buoc-the"><p class="nhan-nho vang">' + esc(d.nhom) + " · Tuần " + d.tuan + "</p>" +
      '<h1 style="margin-top:8px">' + esc(d.tenVi) + '</h1><p class="ghi-chu">' + esc(d.loai) + "</p>" +
      '<ol class="ds-buoc"><li>' + d.tu.length + " từ khóa nên biết trước</li><li>Đọc văn bản (nghe từng đoạn, bấm Dịch khi bí)</li><li>" + d.hoi.length + " câu hỏi đọc hiểu</li></ol>" +
      '<p class="ghi-chu nho">Khoảng 15 phút. Cố đọc hiểu ý chính bằng tiếng Anh trước, chỉ bấm Dịch khi thật sự cần.</p></section>';
    nutTiep = "Bắt đầu →";
  } else if (s.phan === "tu") {
    html += '<section class="the"><h2>Từ khóa trong bài</h2><ul class="ds">' + d.tu.map(function (w) {
      return "<li>" + nutDoc(w[0]) + '<div class="noi-dung"><b>' + esc(w[0]) + '</b><div class="phu">' + esc(w[1]) + "</div></div></li>";
    }).join("") + "</ul></section>";
  } else if (s.phan === "doc") {
    html += '<section class="the">' + veVanBan(d, true) + "</section>" +
      '<section class="the"><h2>Mẹo đọc</h2><ul class="ghi-chu" style="padding-left:20px;margin:0">' + d.meo.map(function (m) { return '<li style="margin-bottom:6px">' + esc(m) + "</li>"; }).join("") + "</ul></section>";
    nutTiep = "Làm câu hỏi →";
  } else if (s.phan === "hoi") {
    var h = d.hoi[s.i];
    html += '<section class="the"><p class="ghi-chu nho">Câu ' + (s.i + 1) + "/" + d.hoi.length + '</p><div class="cau-hoi-lon">' + esc(h.de) + "</div>" +
      '<div class="lua-chon" style="margin-top:10px">' + h.pa.map(function (p, k) { return '<button type="button" data-dh-chon="' + k + '">' + esc(p) + "</button>"; }).join("") + "</div>" +
      '<div id="dh-phan-hoi"></div></section>' +
      '<details class="the"><summary>Xem lại văn bản</summary>' + veVanBan(d, false) + "</details>";
  } else if (s.phan === "ket") {
    var traKq = t.tra || {};
    var soDung = d.hoi.filter(function (h, i) { return traKq[i] === true; }).length;
    var tiep = docTiepTheo();
    html += '<section class="the" style="text-align:center"><div class="diem-lon">' + soDung + "/" + d.hoi.length + "</div>" +
      "<p>" + (soDung === d.hoi.length ? "Đọc hiểu hoàn toàn! 🎉" : soDung >= d.hoi.length - 1 ? "Tốt lắm! ✓" : "Đọc lại văn bản, chú ý các câu làm sai.") + "</p>" +
      '<div class="hang-nut" style="justify-content:center"><button type="button" class="nut-gat" id="dh-lam-lai">Làm lại câu hỏi</button></div></section>' +
      '<section class="the"><h2>Đáp án</h2><ul class="ds">' + d.hoi.map(function (h, i) {
        var ok = traKq[i] === true;
        return '<li><span class="nhan-nho ' + (ok ? "xanh" : "do") + '">' + (ok ? "✓" : "✗") + '</span><div class="noi-dung"><b>' + esc(h.de) + '</b><div class="phu">' + esc(h.pa[h.dung]) + " — " + esc(h.giai) + "</div></div></li>";
      }).join("") + "</ul></section>";
    sau = tiep ? "#/doc/" + tiep.id + "/0" : "#/lo-trinh/doc";
    nutTiep = tiep ? "Bài đọc tiếp →" : "Xong ✓";
  }
  html += '<div class="thanh-buoc">' +
    (n > 0 ? '<a class="nut-gat nut-lui" href="#/doc/' + d.id + "/" + (n - 1) + '" aria-label="Bước trước">←</a>' : '<a class="nut-gat nut-lui" href="#/lo-trinh/doc" aria-label="Thoát">✕</a>') +
    '<a class="nut-chinh nut-tiep" href="' + sau + '">' + nutTiep + "</a></div>";
  return html;
}

document.addEventListener("click", function (ev) {
  var el = ev.target.closest("[data-dich-doan]");
  if (el) { var o = $("#dich-doan-" + el.getAttribute("data-dich-doan")); if (o) { o.classList.toggle("an"); el.textContent = o.classList.contains("an") ? "Dịch" : "Ẩn dịch"; } return; }
  el = ev.target.closest("[data-dh-chon]");
  if (el) {
    var p = duongDan(), d = DH_THEO_ID[p[1]];
    var b = d && cacBuocDoc(d)[+p[2] || 0];
    if (!b || b.phan !== "hoi") return;
    var h = d.hoi[b.i], chon = +el.getAttribute("data-dh-chon"), dung = chon === h.dung;
    $$(".lua-chon button").forEach(function (nut, k) { nut.disabled = true; if (k === h.dung) nut.classList.add("dung"); else if (k === chon) nut.classList.add("sai"); });
    $("#dh-phan-hoi").innerHTML = '<div class="phan-hoi ' + (dung ? "dung" : "sai") + '">' + (dung ? "✓ Chính xác!" : "✗ Chưa đúng. Đáp án: <b>" + esc(h.pa[h.dung]) + "</b>") +
      '<div style="margin-top:6px">' + esc(h.giai) + "</div></div>";
    var td = tienDoDoc(); td[d.id] = td[d.id] || {}; td[d.id].tra = td[d.id].tra || {}; td[d.id].tra[b.i] = dung; ghiKho("hre-doc", td);
    return;
  }
  if (ev.target.id === "dh-lam-lai") {
    var ma = duongDan()[1], td2 = tienDoDoc();
    if (td2[ma]) { td2[ma].tra = {}; ghiKho("hre-doc", td2); }
    location.hash = "#/doc/" + ma + "/3";
  }
});
