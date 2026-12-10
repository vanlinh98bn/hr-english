// NGHE CHÉP CHÍNH TẢ: nghe một câu, gõ lại, máy so từng từ (đúng / thiếu / thừa).
// Nguồn câu: mẫu câu các bài (nghiệp vụ + giao tiếp) và ví dụ ngữ pháp, chia theo độ dài.
// #/lo-trinh/chep. Lưu: hre-chep { tong, dung, sai: [[en, vi], ...] } – câu chép chưa đúng hoàn toàn để ôn lại.
// Dùng hàm chung trong app.js (esc, docKho, ghiKho, docTo, cacTu, tron, tienDoBai, danhDauHoc...) khi chạy.
var MUC_CHEP = [["ngan", "Ngắn", "≤ 6 từ"], ["vua", "Vừa", "7–10 từ"], ["dai", "Dài", "11 từ trở lên"], ["sai", "Ôn câu sai", ""]];
var CHEP = null;   // { muc, ds: [[en, vi]], vt, ketQua: [điểm], daKiem }

function khoCauChep(chiBaiDaHoc) {
  var td = tienDoBai(), kho = [], co = {};
  function them(en, vi) { en = boNgoac(en).trim(); if (!co[en]) { co[en] = true; kho.push([en, vi]); } }
  BAI.forEach(function (b) { if (!chiBaiDaHoc || (td[b.id] || {}).mo) b.cau.forEach(function (c) { them(c[0], c[1]); }); });
  if (!chiBaiDaHoc) NGU_PHAP.forEach(function (g) { g.viDu.forEach(function (v) { them(v[0], v[1]); }); });
  return kho;
}
function mucCuaCau(en) { var n = en.split(/\s+/).length; return n <= 6 ? "ngan" : n <= 10 ? "vua" : "dai"; }
// Từ để so khi chép: bỏ dấu nháy (I'm = im) và dấu chấm viết tắt (p.m. = pm), vì gõ trên điện thoại hay bỏ.
function tuChep(s) { return cacTu(String(s).replace(/['’]/g, "").replace(/\b([a-z])\.([a-z])\.?/gi, "$1$2")); }
function cauTheoMuc(muc) {
  if (muc === "sai") return docKho("hre-chep", {}).sai || [];
  var daHoc = khoCauChep(true).filter(function (c) { return mucCuaCau(c[0]) === muc; });
  return daHoc.length >= 10 ? daHoc : khoCauChep(false).filter(function (c) { return mucCuaCau(c[0]) === muc; });
}

// So câu gõ với câu gốc: dãy con chung dài nhất trên các từ đã chuẩn hóa.
function soChep(goc, go) {
  var token = goc.split(/\s+/).filter(Boolean);
  var dich = [], thuocToken = [];
  token.forEach(function (t, i) { tuChep(t).forEach(function (w) { dich.push(w); thuocToken.push(i); }); });
  var vao = tuChep(go);
  var n = dich.length, m = vao.length, L = [];
  for (var i = 0; i <= n; i++) { L.push(new Array(m + 1).fill(0)); }
  for (i = n - 1; i >= 0; i--) for (var j = m - 1; j >= 0; j--) L[i][j] = dich[i] === vao[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  var khop = {}, thua = [];
  i = 0; j = 0;
  while (i < n && j < m) {
    if (dich[i] === vao[j]) { khop[i] = true; i++; j++; }
    else if (L[i + 1][j] >= L[i][j + 1]) i++;
    else { thua.push(vao[j]); j++; }
  }
  while (j < m) { thua.push(vao[j]); j++; }
  var tokOk = token.map(function () { return true; });
  dich.forEach(function (w, k) { if (!khop[k]) tokOk[thuocToken[k]] = false; });
  var soDung = Object.keys(khop).length;
  var diem = n ? Math.round(Math.max(0, soDung - thua.length * 0.5) * 100 / n) : 0;
  var html = token.map(function (t, k) { return '<span class="' + (tokOk[k] ? "dung" : "sai") + '">' + esc(t) + "</span>"; }).join(" ");
  return { diem: Math.min(100, diem), html: html, thua: thua };
}

function veChep() {
  var luu = docKho("hre-chep", {});
  var html = "";
  if (!CHEP) {
    html += '<section class="the"><h2>Nghe chép chính tả</h2><p>Nghe một câu tiếng Anh rồi gõ lại. Máy so từng từ: <span class="dung">xanh</span> là đúng, <span class="sai">đỏ</span> là thiếu hoặc sai. Mỗi lượt 10 câu, khoảng 10 phút.</p>' +
      '<p class="ghi-chu nho">Câu lấy từ các bài bạn đã mở (đủ câu thì chỉ lấy bài đã học), nên vừa luyện nghe vừa ôn bài. Không cần viết hoa hay dấu câu.</p>' +
      '<div class="lua-chon">' + MUC_CHEP.map(function (m) {
        var so = m[0] === "sai" ? (luu.sai || []).length : 0;
        if (m[0] === "sai" && !so) return "";
        return '<button type="button" data-chep-muc="' + m[0] + '"><b>' + m[1] + "</b>" + (m[2] ? ' <span class="ghi-chu nho">· ' + m[2] + "</span>" : ' <span class="ghi-chu nho">· ' + so + " câu</span>") + "</button>";
      }).join("") + "</div></section>" +
      (luu.tong ? '<p class="ghi-chu nho">Đã chép ' + luu.tong + " câu, đúng hoàn toàn " + (luu.dung || 0) + " câu.</p>" : "");
    return html;
  }
  if (CHEP.vt >= CHEP.ds.length) {
    var tb = Math.round(CHEP.ketQua.reduce(function (a, b) { return a + b; }, 0) / CHEP.ketQua.length);
    var hoan = CHEP.ketQua.filter(function (d) { return d === 100; }).length;
    html += '<section class="the" style="text-align:center"><div class="diem-lon">' + tb + "%</div><p>Đúng hoàn toàn " + hoan + "/" + CHEP.ds.length + " câu.</p>" +
      '<p class="ghi-chu nho">Câu chưa đúng hoàn toàn đã được lưu vào mục \"Ôn câu sai\".</p>' +
      '<div class="hang-nut" style="justify-content:center"><button type="button" class="nut-chinh" data-chep-muc="' + CHEP.muc + '">Làm 10 câu nữa</button>' +
      '<button type="button" class="nut-gat" id="chep-ve">Chọn mức khác</button></div></section>';
    return html;
  }
  var c = CHEP.ds[CHEP.vt];
  html += '<p class="ghi-chu nho">' + MUC_CHEP.find(function (m) { return m[0] === CHEP.muc; })[1] + " · Câu " + (CHEP.vt + 1) + "/" + CHEP.ds.length + "</p>" +
    '<div class="thanh" style="margin-bottom:12px"><i style="width:' + Math.round(CHEP.vt * 100 / CHEP.ds.length) + '%"></i></div>' +
    '<section class="the" style="text-align:center"><div class="hang-nut" style="justify-content:center;margin-top:0">' +
    '<button type="button" class="nut-loa" data-doc="' + esc(c[0]) + '" aria-label="Nghe">🔊</button>' +
    '<button type="button" class="nut-gat" data-doc-cham="' + esc(c[0]) + '">🐢 Nghe chậm</button></div>' +
    '<input type="text" id="chep-o" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Gõ câu vừa nghe…" style="margin-top:12px">' +
    '<div class="hang-nut" style="justify-content:center"><button type="button" class="nut-chinh" id="chep-kiem">Kiểm tra</button>' +
    '<button type="button" class="nut-gat" id="chep-goi-y">Gợi ý nghĩa</button></div>' +
    '<div id="chep-kq"></div></section>' +
    '<p class="ghi-chu nho" style="text-align:center"><a href="#/lo-trinh/chep" id="chep-thoat">Dừng lượt này</a></p>';
  SAU_KHI_VE = function () { docTo(c[0]); var o = $("#chep-o"); if (o && window.innerWidth > 700) o.focus(); };
  return html;
}

function kiemChep() {
  var o = $("#chep-o");
  if (!CHEP || CHEP.daKiem || !o) return;
  if (!o.value.trim()) { o.focus(); return; }
  var c = CHEP.ds[CHEP.vt];
  var kq = soChep(c[0], o.value);
  CHEP.daKiem = true;
  CHEP.ketQua.push(kq.diem);
  o.disabled = true;
  var luu = docKho("hre-chep", {});
  luu.tong = (luu.tong || 0) + 1;
  luu.sai = (luu.sai || []).filter(function (x) { return x[0] !== c[0]; });
  if (kq.diem === 100) luu.dung = (luu.dung || 0) + 1;
  else { luu.sai.unshift(c); luu.sai = luu.sai.slice(0, 60); }
  ghiKho("hre-chep", luu);
  danhDauHoc();
  $("#chep-kq").innerHTML = '<div class="phan-hoi ' + (kq.diem === 100 ? "dung" : "sai") + '" style="text-align:left"><b>' + (kq.diem === 100 ? "✓ Chính xác!" : kq.diem + "%") + "</b>" +
    '<div class="cau-chep">' + kq.html + "</div>" +
    (kq.thua.length ? '<div class="nho">Từ gõ thừa/sai: <s>' + esc(kq.thua.join(" ")) + "</s></div>" : "") +
    '<div class="ghi-chu nho" style="margin-top:6px">' + esc(c[1]) + "</div></div>" +
    '<div class="hang-nut" style="justify-content:center"><button type="button" class="nut-chinh" id="chep-tiep">' + (CHEP.vt + 1 < CHEP.ds.length ? "Câu tiếp →" : "Xem kết quả") + "</button></div>";
  var t = $("#chep-tiep"); if (t) t.focus();
}

document.addEventListener("click", function (ev) {
  var el = ev.target.closest("[data-chep-muc]");
  if (el) {
    var muc = el.getAttribute("data-chep-muc");
    var ds = tron(cauTheoMuc(muc).slice()).slice(0, 10);
    if (!ds.length) { baoTin("Chưa có câu nào ở mức này."); return; }
    CHEP = { muc: muc, ds: ds, vt: 0, ketQua: [], daKiem: false };
    hienTrang();
    return;
  }
  if (ev.target.id === "chep-kiem") { kiemChep(); return; }
  if (ev.target.id === "chep-goi-y" && CHEP) { baoTin(CHEP.ds[CHEP.vt][1]); return; }
  if (ev.target.id === "chep-tiep" && CHEP) { CHEP.vt++; CHEP.daKiem = false; hienTrang(); return; }
  if (ev.target.id === "chep-ve" || ev.target.id === "chep-thoat") { ev.preventDefault(); CHEP = null; hienTrang(); }
});
document.addEventListener("keydown", function (ev) {
  if (ev.key !== "Enter" || !CHEP) return;
  if (ev.target.id === "chep-o") { ev.preventDefault(); kiemChep(); }
});
