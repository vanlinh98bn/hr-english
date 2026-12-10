// ĐỒNG BỘ TIẾN ĐỘ GIỮA CÁC MÁY (Netlify Function, địa chỉ /api/dong-bo)
//
// Mỗi người học có một "mã đồng bộ" 16 ký tự do trình duyệt tự tạo (js/dong-bo.js). Ai có mã thì đọc và ghi được
// bộ dữ liệu của mã đó, nên mã phải giữ kín như mật khẩu. Máy chủ không lưu mã gốc, chỉ lưu bản băm SHA-256 của mã.
//
//   GET  /api/dong-bo   đầu thư "X-Ma-Dong-Bo: <mã>"
//        → 200 { phien, capNhat, duLieu }   hoặc 404 { phien: 0 } nếu mã chưa có dữ liệu
//   PUT  /api/dong-bo   thân { phien, duLieu }
//        phien = số phiên máy này đã có. Khớp với máy chủ thì ghi và trả 200 { phien: phien + 1, capNhat }.
//        Không khớp (máy khác vừa ghi trước) thì trả 409 kèm bản trên máy chủ để máy này chọn giữ bản nào.
//
// duLieu = các mục localStorage của ứng dụng (tên bắt đầu bằng "hre-"), giữ nguyên dạng chuỗi.
// Dữ liệu nằm trong Netlify Blobs, kho "dong-bo-hr-english".

import { getStore } from "@netlify/blobs";

const MAU_MA = /^[A-HJ-NP-Z2-9]{16}$/;          // bỏ I, O, 0, 1 cho khỏi đọc nhầm
const GIOI_HAN_THAN = 1024 * 1024;               // 1 MB – dữ liệu thật chỉ vài chục KB
const GIOI_HAN_SO_MUC = 50;

function traVe(trangThai, noiDung) {
  return new Response(JSON.stringify(noiDung), {
    status: trangThai,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

export function chuanHoaMa(ma) {
  return String(ma || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}

async function khoaCuaMa(ma) {
  const bam = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("hre:" + ma));
  return Array.from(new Uint8Array(bam), (b) => b.toString(16).padStart(2, "0")).join("");
}

export function duLieuHopLe(d) {
  if (!d || typeof d !== "object" || Array.isArray(d)) return false;
  const cacKhoa = Object.keys(d);
  if (cacKhoa.length > GIOI_HAN_SO_MUC) return false;
  return cacKhoa.every((k) => /^hre-[a-z0-9-]{1,40}$/.test(k) && k !== "hre-dong-bo" && typeof d[k] === "string");
}

// Tách riêng phần xử lý để chạy thử được với một kho giả (không cần Netlify).
export async function xuLy(yeuCau, kho) {
  const ma = chuanHoaMa(yeuCau.headers.get("x-ma-dong-bo"));
  if (!MAU_MA.test(ma)) return traVe(400, { loi: "Mã đồng bộ không đúng dạng." });
  const khoa = await khoaCuaMa(ma);

  if (yeuCau.method === "GET") {
    const ban = await kho.get(khoa, { type: "json" });
    return ban ? traVe(200, ban) : traVe(404, { phien: 0 });
  }

  if (yeuCau.method === "PUT") {
    const chu = await yeuCau.text();
    if (chu.length > GIOI_HAN_THAN) return traVe(413, { loi: "Dữ liệu quá lớn." });
    let than;
    try { than = JSON.parse(chu); } catch { return traVe(400, { loi: "Dữ liệu không đọc được." }); }
    if (!than || !Number.isInteger(than.phien) || than.phien < 0 || !duLieuHopLe(than.duLieu)) {
      return traVe(400, { loi: "Dữ liệu không đúng dạng." });
    }

    const hienCo = await kho.getWithMetadata(khoa, { type: "json" });
    const phienMayChu = hienCo && hienCo.data ? hienCo.data.phien : 0;
    if (than.phien !== phienMayChu) return traVe(409, (hienCo && hienCo.data) || { phien: 0 });

    const banMoi = { phien: phienMayChu + 1, capNhat: new Date().toISOString(), duLieu: than.duLieu };
    // Ghi có điều kiện: nếu giữa lúc đọc và lúc ghi có máy khác ghi chen vào thì không ghi đè.
    const ketQua = await kho.setJSON(khoa, banMoi, hienCo ? { onlyIfMatch: hienCo.etag } : { onlyIfNew: true });
    if (ketQua && ketQua.modified === false) {
      const moiNhat = await kho.get(khoa, { type: "json" });
      return traVe(409, moiNhat || { phien: 0 });
    }
    return traVe(200, { phien: banMoi.phien, capNhat: banMoi.capNhat });
  }

  return traVe(405, { loi: "Không hỗ trợ." });
}

export default async (yeuCau) => {
  try {
    return await xuLy(yeuCau, getStore({ name: "dong-bo-hr-english", consistency: "strong" }));
  } catch (e) {
    console.error("dong-bo:", e);
    return traVe(500, { loi: "Máy chủ đồng bộ đang lỗi, thử lại sau." });
  }
};

export const config = { path: "/api/dong-bo" };
