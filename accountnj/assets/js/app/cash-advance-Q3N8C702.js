import{approve725 as A725,slips725 as S725,cell725 as L725,draft725 as F725,css725 as K725}from"./adv-slip-A725.js";import{css724 as C724,job724 as J724,st724 as T724,items724 as IT724,tl724 as TL724,I724}from"./ca-detail-D724.js";import{m as RPC,l as SB}from"./chunk-SGWIBJH6.js";import{a as TOAST}from"./chunk-OFOOXWUM.js";import{a as LX}from"./chunk-LAFWE2EM.js";import{a as AS}from"./chunk-GDT6F23K.js";import{tlHTML708 as T708,chip708 as C708}from"./adv-tl-T708.js";import{html716 as D716}from"./adv-doc-D716.js";
/* ═══ V.724 · รายละเอียด (Desktop / Tablet) ตามภาพล่าสุด : ข้อมูล JOB บนสุด 2 คอลัมน์ → แถบสถานะ → Card รายการ + สลิปโอนเงินประจำรายการ → INVOICE ADV / เอกสารเพิ่มเติม → Timeline (พับทุกครั้ง)
     Desktop : กว้าง 850 → 1020px (+20%) · สูงสูงสุด 85vh → 110.5vh (+30%) จำกัดไม่เกินหน้าจอ − 32px · หน้าหลักไม่เลื่อนตาม · Component ร่วม ca-detail-D724.js (ใช้กับมือถือด้วย)
   V.722 · List View : คลิกแถวใดก็ได้ = เปิดรายละเอียด (ปุ่มในแถวทำงานเดิม · ไม่เปิดซ้ำ) · Desktop (≥ 1025px) : ซ่อนปุ่ม "ดู" + Hover แถว + รายละเอียดเป็น Modal กลางจอ (850px · 85vh · Overlay)
     Header / Footer อยู่กับที่ · Scroll เฉพาะเนื้อหา · มือถือ (หน้า adv-approve) / Tablet คงเดิม
   V.720 · List View : เส้นตารางครบทุกช่อง (#D9E2EC 1px) · Company / Customer แสดง 10 ตัวอักษรแรก (Tooltip / แตะ = ชื่อเต็ม) · Export Excel = คอลัมน์เดียวกับหน้ารายงาน + Thin Border ทุก Cell (ExcelJS เดิมในระบบ) · ชื่อเต็ม
   V.719 · List View (3 สถานะ) : ซ่อน "ยอดขอเบิก" + "ยอดจ่ายจริง" · เพิ่ม "ยอดรวมเก็บลูกค้า" (DOCUMENT → ADVANCE : ยอดก่อนหัก + VAT) + "เก็บลูกค้าแล้ว"
     (มี AMOUNT รายบรรทัดใน INVOICE ADV ที่ POST แล้วของ JOB เดียวกัน = ยอดรวมเก็บลูกค้า → วางบิลแล้ว · ไม่พบ = ไม่วางบิล) — RPC อ่านอย่างเดียว njacc_cash_adv719_bill (RUN-719) · Export Excel ใช้ชุดเดียวกัน
   V.710 · ยกเลิกปิดงาน DOCUMENT อัตโนมัติ (RUN-710) : จ่ายครบแล้ว JOB ยังอยู่ DOCUMENT → ADVANCE — USER ปิดงานเอง · ไม่มีปุ่ม "ลองปิดงานอีกครั้ง"
   V.708 · Desktop (≥ 901px) : ปุ่มสถานะ 3 ช่องแบบ Compact Status Filter Bar (สูง 48px) · มือถือ / จอเล็กคงแบบ V.706 · Timeline History = Component กลาง adv-tl-T708.js (แบบเดียวกับ DOCUMENT / ACCOUNTING → ADVANCE)
   V.706 · ยกเลิกตัวกรอง INVOICE 2 ปุ่ม — จัดกลุ่มตามสถานะคำขอเท่านั้น (PENDING / APPROVED+PAID / REJECTED) · ปุ่มสถานะ 3 กลุ่มแบบการ์ด · Timeline แยก DOCUMENT / ACCOUNTING (ตามภาพ)
   V.705 · Desktop ตามภาพล่าสุด (ปุ่มสถานะ 3 ปุ่ม + ตัวกรอง INVOICE ในแถวเดียว · ปุ่มดำเนินการในคอลัมน์จัดการ) · Role อื่นที่ได้สิทธิ์ CASH_ADVANCE = ดูอย่างเดียว
   จ่ายเงิน = njacc_adv705_pay (njacc_adv701_pay เดิม + ปิดงาน DOCUMENT อัตโนมัติเมื่อจ่ายครบ) · ปิดไม่สำเร็จ = ลองใหม่ njacc_adv705_close · รายละเอียด = njacc_cash_adv705_get
   V.704 · CASH ADVANCE : ศูนย์กลางเดียว — รออนุมัติ / อนุมัติแล้ว (ยังไม่ออก INVOICE · ออก INVOICE แล้ว) / ไม่อนุมัติ · SUPER_ADMIN (ตรวจที่ฐานข้อมูล)
   รายการ : RPC อ่านอย่างเดียว njacc_cash_adv704_list (RUN-704 · กรอง / นับ / แบ่งหน้าที่ฐานข้อมูล)
   ดำเนินการ : RPC เดิม RUN-701 เท่านั้น (njacc_adv701_get / approve / reject / pay) · INVOICE ADV : njacc_cash_adv702_get (RUN-702) · Timeline : njacc_adv698_get
   มือถือ (window.__NJ_MOBILE) : ใช้หน้า Mobile เดิม (adv-approve · Bottom Navigation 4 เมนู) · สลิป : Storage private (Signed URL อายุ 2 นาที) ═══ */
var S = null, BK = "njacc-adv-slips", MAXF = 5242880, XURL = "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js", EXURL720 = "https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js";
var RS = ["เอกสารไม่ครบ", "ยอดเงินไม่ถูกต้อง", "เลขบัญชีไม่ถูกต้อง"];
var TABS = { PENDING: ["รออนุมัติ", "วันที่ส่งคำขอ", "pending"], APPROVED: ["อนุมัติแล้ว", "วันที่อนุมัติ", "approved"], REJECTED: ["ไม่อนุมัติ", "วันที่ไม่อนุมัติ", "rejected"], DEPOSIT: ["มัดจำตู้", "วันที่อนุมัติ", "deposit"] };   /* V.807 */
var IC = {
  wal: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 7H5a2 2 0 0 1 0-4h13v4"/><path d="M3 5v14a2 2 0 0 0 2 2h15V7"/><path d="M16 14h.01"/></svg>',
  eye: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  rf: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>',
  xl: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
  q: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  cp: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
  fl: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h18l-7 8v6l-4 2v-8z"/></svg>'
};
function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function fm(x) { return (Number(x) || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
function p2(x) { return String(x).padStart(2, "0"); }
function dtm(x) { if (!x) return "-"; var d = new Date(x); return isNaN(d) ? "-" : p2(d.getDate()) + "/" + p2(d.getMonth() + 1) + "/" + d.getFullYear() + " " + p2(d.getHours()) + ":" + p2(d.getMinutes()); }
function dd(x) { if (!x) return "-"; var p = String(x).slice(0, 10).split("-"); return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : String(x); }
function today() { var d = new Date(); return d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate()); }
function toast(m, t) { try { TOAST(m, t || "ok"); } catch (e) {} }
function errMsg(e) {
  var m = String(e && (e.message || e.code) || e || "");
  if (/NJACC_CASHADV_FORBIDDEN/.test(m)) return "CASH ADVANCE : ไม่มีสิทธิ์เข้าเมนูนี้";
  if (/NJACC_CASHADV_SUPER_ONLY|NJACC_ADV701_SUPER_ONLY/.test(m)) return "อนุมัติ / ไม่อนุมัติ / ยืนยันจ่าย ได้เฉพาะ SUPER_ADMIN";
  if (/NJACC_FORBIDDEN/.test(m)) return "ไม่มีสิทธิ์ดู JOB นี้ (นอกขอบเขตข้อมูลของคุณ)";
  if (/NJACC_REASON_REQUIRED/.test(m)) return "กรุณาระบุเหตุผลที่ไม่อนุมัติ";
  if (/NJACC_JOB_LINKED|NJACC_JOB_HAS_INVOICE/.test(m)) return "ไม่อนุมัติไม่ได้ — JOB เชื่อมกับ INVOICE / BILLING แล้ว (Flow ยกเลิกงานเดิมไม่อนุญาต) · ไม่มีการเปลี่ยนแปลงใด ๆ";
  if (/NJACC_CANCEL_ADMIN_ONLY/.test(m)) return "ยกเลิก JOB ไม่ได้ — สิทธิ์ยกเลิกงานไม่ผ่าน · ไม่มีการเปลี่ยนแปลงใด ๆ";
  if (/NJACC_ADV701_STATE|NJACC_ADV701_NOT_APPROVED|NJACC_ADV701_ALL_PAID/.test(m)) return "สถานะคำขอเปลี่ยนไปแล้ว — โหลดข้อมูลล่าสุดแล้ว";
  if (/NJACC_ADV701_ITEM_PAID/.test(m)) return "รายการนี้ยืนยันจ่ายไปแล้ว — จ่ายซ้ำไม่ได้";
  if (/NJACC_ADV701_SLIP_NOT_FOUND|NJACC_ADV701_SLIP_INVALID/.test(m)) return "ไฟล์สลิปไม่ถูกต้อง / อัปโหลดไม่สำเร็จ — กรุณาเลือกไฟล์ใหม่";
  if (/NJACC_ADV701_PAY_DATE/.test(m)) return "วันที่จ่ายไม่ถูกต้อง (ห้ามเป็นวันในอนาคต)";
  if (/NJACC_JOB_CANCELED/.test(m)) return "JOB ถูกยกเลิกแล้ว — อนุมัติ / จ่ายเงินต่อไม่ได้";
  if (/njacc_cash_adv704_|njacc_cash_adv705_|njacc_adv705_|njacc_cash_adv807_|njacc_adv807_|PGRST202|42883|schema cache/i.test(m) && /(does not exist|Could not find|schema cache|42883|PGRST202)/i.test(m)) return "CASH ADVANCE ยังไม่พร้อม (ต้องรัน RUN-704 + RUN-705 ก่อน)";
  if (/row-level security|Unauthorized|403/i.test(m)) return "ไม่มีสิทธิ์อัปโหลด / เปิดไฟล์สลิปนี้";
  return m || "ทำรายการไม่สำเร็จ";
}
function css() {
  if (document.getElementById("ca7-css")) return;
  var s = document.createElement("style"); s.id = "ca7-css";
  s.textContent = [
    ".ca7{font-size:13px;color:#0f172a;min-width:0}.ca7 *{box-sizing:border-box}",
    ".ca7-hd{display:flex;align-items:center;gap:10px;margin:0 0 8px;min-height:40px}",
    ".ca7-ic{flex:none;width:36px;height:36px;border-radius:9px;background:#7c3aed;color:#fff;display:inline-flex;align-items:center;justify-content:center}",
    ".ca7-hd h2{margin:0;font-size:18px;line-height:1.15}.ca7-hd small{display:block;color:#64748b;font-size:12px}.ca7-sp{flex:1}",
    ".ca7-b{display:inline-flex;align-items:center;gap:5px;height:32px;padding:0 12px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;color:#1e293b;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit;white-space:nowrap}",
    ".ca7-b:hover{background:#f1f5f9}.ca7-b:disabled{opacity:.6;cursor:not-allowed}.ca7-b.g{background:#16a34a;border-color:#16a34a;color:#fff}.ca7-b.g:hover{background:#15803d}.ca7-b.p{background:#2563eb;border-color:#2563eb;color:#fff}.ca7-b.p:hover{background:#1d4ed8}",
    ".ca7-b.d{background:#dc2626;border-color:#dc2626;color:#fff}.ca7-b.d:hover{background:#b91c1c}.ca7-b.dl{background:#fff;border-color:#fca5a5;color:#dc2626}",
    ".ca7-f{display:flex;flex-wrap:wrap;align-items:flex-end;gap:6px 8px;background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;margin:0 0 8px}",
    ".ca7-f label{display:flex;flex-direction:column;gap:2px;font-size:11.5px;color:#475569;font-weight:600;min-width:0}",
    ".ca7-f input{height:30px;border:1px solid #cbd5e1;border-radius:7px;padding:0 8px;font-size:12.5px;font-family:inherit;background:#fff;color:#0f172a;min-width:0}",
    ".ca7-f input[type=date]{width:132px}.ca7-f .w1{width:140px}.ca7-f .w2{width:170px}.ca7-dt{display:flex;align-items:center;gap:4px}",
    ".ca7-ft{display:none}",
    ".ca7-tabs{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 6px}",
    ".ca7-tabs{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;width:100%}",
    ".ca7-tab{min-height:64px;padding:8px 12px;border-radius:12px;cursor:pointer;font-family:inherit;border:2px solid transparent;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:#0f172a}",
    ".ca7-tab b{font-size:15px;font-weight:700}.ca7-tab span{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600}",
    ".ca7-tab.o{background:#fdf3e4}.ca7-tab.o span{color:#ea580c}.ca7-tab.o.on{border-color:#f97316;background:#fde7cc}",
    ".ca7-tab.i{background:#e8f5ec}.ca7-tab.i span{color:#16a34a}.ca7-tab.i.on{border-color:#22c55e;background:#d3efdc}",
    ".ca7-tab.x{background:#fbecec}.ca7-tab.x span{color:#dc2626}.ca7-tab.x.on{border-color:#ef4444;background:#f8dcdc}",
    ".ca7-tlg{border:1px solid #e2e8f0;border-radius:12px;padding:10px 12px}.ca7-tlh{display:flex;align-items:center;gap:6px;font-weight:700;font-size:13.5px;color:#0f172a;margin:4px 0 4px}.ca7-tlh svg{color:#2563eb}.ca7-tlh.a svg{color:#16a34a}",
    ".ca7-tlr{display:grid;grid-template-columns:minmax(0,1.4fr) 120px minmax(0,1fr);gap:8px;padding:7px 0;border-bottom:1px solid #f1f5f9;font-size:12.5px;align-items:start}.ca7-tlr small{display:block;color:#64748b}.ca7-tlr .w{color:#334155;white-space:nowrap}.ca7-tlr .x{color:#b91c1c}",
    ".ca7-tls{border-top:1px solid #e2e8f0;margin:8px 0 2px}.ca7-tle{color:#64748b;font-size:12.5px;padding:4px 0}",
    ".ca7-sub{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:0 0 6px}",
    ".ca7-sb{height:28px;padding:0 12px;border-radius:999px;font-weight:600;font-size:12.5px;cursor:pointer;font-family:inherit;border:1px solid #cbd5e1;background:#fff;color:#334155}",
    ".ca7-sb.n.on{background:#f97316;border-color:#f97316;color:#fff}.ca7-sb.v.on{background:#16a34a;border-color:#16a34a;color:#fff}",
    ".ca7-sum{margin-left:auto;font-size:12.5px;color:#334155;white-space:nowrap}.ca7-sum b{color:#0f172a}",
    ".ca7-tw{overflow:auto;border:1px solid #D9E2EC;border-radius:10px;background:#fff;max-width:100%}",   /* V.720 : กรอบ = สีเส้นตาราง */
    ".ca7-t{width:100%;min-width:980px;border-collapse:collapse;font-size:12.5px}",
    ".ca7-t th{background:#f1f5f9;color:#334155;font-weight:600;text-align:left;padding:6px 8px;white-space:nowrap;border-bottom:1px solid #e2e8f0;position:sticky;top:0}",
    ".ca7-t td{padding:5px 8px;border-bottom:1px solid #f1f5f9;vertical-align:middle;line-height:1.3}",
    ".ca7-t th,.ca7-t td{border:1px solid #D9E2EC}.ca7-t tr>:first-child{border-left:0}.ca7-t tr>:last-child{border-right:0}.ca7-t thead th{border-top:0;background:#eef3f8;color:#1e3a8a;font-weight:700;vertical-align:middle}.ca7-t tbody tr:last-child td{border-bottom:0}.ca7-t tbody td{background:#fff}",   /* V.720 : เส้นครบทุกช่อง (ขอบนอก = กรอบ .ca7-tw มุมโค้งเดิม · ไม่ซ้อน) */
    ".ca7-t .ca7-nm{display:block;white-space:nowrap;cursor:help}.ca7-t th.ca7-nmh{width:96px}",
    ".ca7-t tr:hover td{background:#f8fafc}.ca7-t .r{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}.ca7-t .c{text-align:center}",
    ".ca7-el{display:block;max-width:220px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ca7-job{white-space:nowrap;font-weight:600}",
    ".ca7-bd{display:inline-flex;align-items:center;height:20px;padding:0 7px;border-radius:999px;font-size:11px;font-weight:700;white-space:nowrap}",
    ".ca7-b719::before{content:\"\";width:7px;height:7px;border-radius:50%;background:currentColor;margin-right:5px;flex:none}",   /* V.719 */
    ".ca7-bd.g{background:#dcfce7;color:#15803d}.ca7-bd.o{background:#ffedd5;color:#c2410c}.ca7-bd.b{background:#dbeafe;color:#1d4ed8}.ca7-bd.r{background:#fee2e2;color:#b91c1c}.ca7-bd.x{background:#f1f5f9;color:#475569}",
    ".ca7-no{color:#b91c1c;font-weight:600;white-space:nowrap}.ca7-inv{white-space:nowrap;font-weight:600;color:#1d4ed8}",
    ".ca7-ib{width:28px;height:28px;border-radius:7px;border:1px solid #bfdbfe;background:#eff6ff;color:#1d4ed8;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0}",
    ".ca7-em{padding:22px;text-align:center;color:#64748b}",
    ".ca7-pg{display:flex;align-items:center;gap:8px;justify-content:flex-end;flex-wrap:wrap;margin:6px 0 0;font-size:12.5px;color:#475569}",
    ".ca7-pg select{height:28px;border:1px solid #cbd5e1;border-radius:7px;font-family:inherit}.ca7-pg button{width:30px;height:28px;border-radius:7px;border:1px solid #cbd5e1;background:#fff;cursor:pointer}.ca7-pg button:disabled{opacity:.45;cursor:default}",
    ".ca7-dw{position:fixed;top:0;right:0;bottom:0;width:min(560px,100%);background:#fff;z-index:1200;box-shadow:-10px 0 30px rgba(15,23,42,.18);display:flex;flex-direction:column}",
    ".ca7-dh{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid #e2e8f0}.ca7-dh b{flex:1;font-size:15px}",
    ".ca7-dx{width:32px;height:32px;border-radius:8px;border:1px solid #e2e8f0;background:#fff;font-size:18px;cursor:pointer}",
    ".ca7-db{flex:1;overflow:auto;padding:10px 14px 18px}",
    ".ca7-df{display:flex;flex-direction:column;gap:8px;padding:10px 14px;border-top:1px solid #e2e8f0;background:#f8fafc}.ca7-df:empty{display:none}.ca7-dfa{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap}",
    ".ca7-dfa .ca7-b{height:38px;font-size:14px;padding:0 18px}",
    ".ca7-st{border-radius:9px;padding:8px 10px;font-weight:700;margin:0 0 10px}.ca7-st small{display:block;font-weight:500;opacity:.9}.ca7-st.g{background:#dcfce7;color:#14532d}.ca7-st.b{background:#eff6ff;color:#1e3a8a}.ca7-st.o{background:#fff7ed;color:#9a3412}.ca7-st.r{background:#fef2f2;color:#991b1b}",
    ".ca7-h3{display:flex;align-items:center;gap:6px;font-size:13.5px;font-weight:700;color:#1e3a8a;margin:12px 0 6px}",
    ".ca7-dl{display:grid;grid-template-columns:118px minmax(0,1fr);gap:3px 10px;font-size:12.5px}.ca7-dl dt{color:#64748b}.ca7-dl dd{margin:0;font-weight:600;word-break:break-word}",
    ".ca7-it{border:1px solid #e2e8f0;border-radius:9px;padding:8px 10px;margin:0 0 6px;font-size:12.5px}.ca7-it .h{display:flex;justify-content:space-between;gap:6px;font-weight:700}",
    ".ca7-it .g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px 10px;margin-top:4px;color:#334155}",
    ".ca7-cp{display:inline-flex;align-items:center;gap:3px;height:24px;padding:0 8px;border-radius:6px;border:1px solid #bfdbfe;background:#eff6ff;color:#1d4ed8;font-size:11.5px;font-weight:600;cursor:pointer;font-family:inherit;margin-left:4px}",
    ".ca7-iv{width:100%;border-collapse:collapse;font-size:12.5px}.ca7-iv th,.ca7-iv td{border:1px solid #e2e8f0;padding:4px 6px;text-align:left}.ca7-iv th{background:#f8fafc}",
    ".ca7-warn{margin-top:6px;padding:6px 8px;border-radius:8px;background:#fff7ed;color:#9a3412;font-size:12px}",
    ".ca7-sl{border:1px solid #e2e8f0;border-radius:9px;padding:8px 10px;margin:0 0 6px;font-size:12.5px}.ca7-sl .a{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}",
    ".ca7-tl{list-style:none;margin:0;padding:0}.ca7-tl li{display:grid;grid-template-columns:10px 112px minmax(0,1fr);gap:8px;padding:5px 0;border-bottom:1px dashed #eef2f7;font-size:12.5px}",
    ".ca7-dot{width:9px;height:9px;border-radius:50%;margin-top:4px;background:#64748b}.ca7-dot.o{background:#f97316}.ca7-dot.i{background:#2563eb}.ca7-dot.c{background:#16a34a}.ca7-dot.p{background:#7c3aed}.ca7-dot.x{background:#dc2626}",
    ".ca7-tl small{display:block;color:#64748b}",
    ".ca7-pf{margin-top:8px;border-top:1px dashed #cbd5e1;padding-top:8px;display:grid;gap:6px}.ca7-pf label{font-weight:600;font-size:12.5px}.ca7-pf input[type=date]{height:32px;border:1px solid #cbd5e1;border-radius:7px;padding:0 8px;font-family:inherit;width:160px}",
    ".ca7-pf input[type=file]{font-size:12.5px;font-family:inherit}.ca7-pf .pv img{max-width:100%;max-height:200px;border-radius:8px;border:1px solid #e2e8f0}.ca7-pf .a{display:flex;gap:6px;justify-content:flex-end}",
    ".ca7-hint{font-size:12px;color:#64748b}.ca7-req{color:#dc2626}",
    ".ca7-rc{display:flex;gap:6px;flex-wrap:wrap}.ca7-rc button{height:30px;padding:0 12px;border-radius:999px;border:1px solid #fca5a5;background:#fff;color:#b91c1c;font-weight:600;font-size:12.5px;cursor:pointer;font-family:inherit}.ca7-rc button.on{background:#dc2626;border-color:#dc2626;color:#fff}",
    ".ca7-df textarea{width:100%;min-height:70px;border:1px solid #cbd5e1;border-radius:8px;padding:6px 8px;font-family:inherit;font-size:13px;resize:vertical}",
    ".ca7-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 8px}.ca7-row .ca7-tabs,.ca7-row .ca7-sub{margin:0}",
    ".ca7-sub.box{border:1px dashed #94a3b8;border-radius:10px;padding:4px 6px}.ca7-sub[hidden]{display:none}.ca7-sb{height:30px}",
    ".ca7-act{display:flex;gap:6px;align-items:center;justify-content:flex-start;flex-wrap:nowrap}.ca7-act .ca7-b{height:28px;padding:0 10px;font-size:12px}",
    ".ca7-t .ca7-act .ca7-ib{flex:none}.ca7-pg .pn{min-width:30px;width:auto;padding:0 8px}.ca7-pg .pn.on{background:#2563eb;border-color:#2563eb;color:#fff}",
    ".ca7-ro{margin:0 0 8px;padding:6px 10px;border-radius:8px;background:#f1f5f9;color:#334155;font-size:12.5px}",
    ".ca7-retry{border:1px solid #fdba74;background:#fff7ed;color:#9a3412;border-radius:9px;padding:8px 10px;margin:0 0 10px;display:flex;gap:8px;align-items:center;flex-wrap:wrap}.ca7-retry b{flex:1;min-width:200px}",
    ".ca7-mb{margin-left:auto;min-width:20px;height:20px;border-radius:10px;background:#dc2626;color:#fff;font-size:11.5px;font-weight:700;line-height:20px;text-align:center;padding:0 6px}",
    ".ca7-tab .ic,.ca7-tab .d{display:none}",
    "@media (min-width:901px){.ca7-tabs{display:flex!important;flex-wrap:wrap;gap:8px;width:auto;margin:0 0 4px}.ca7-tab{height:48px;min-height:0;min-width:168px;padding:0 18px;flex-direction:row;gap:7px;border-width:1.5px;border-radius:10px;box-shadow:none}.ca7-tab b{font-size:14.5px;font-weight:700;color:#0f172a}.ca7-tab .m{display:none}.ca7-tab .ic{display:inline-flex;align-items:center}.ca7-tab .ic svg{width:15px;height:15px}.ca7-tab .d{display:inline-flex;font-size:13px;font-weight:600;color:#0f172a}.ca7-tab.o .ic{color:#ea580c}.ca7-tab.i .ic{color:#16a34a}.ca7-tab.x .ic{color:#dc2626}.ca7-tab.on{box-shadow:inset 0 0 0 1px currentColor}.ca7-tab.o.on{color:#f97316}.ca7-tab.i.on{color:#22c55e}.ca7-tab.x.on{color:#ef4444}.ca7-tabs+.ca7-row{margin-top:2px!important;margin-bottom:6px}}",
    ".ca7-ov{display:none}",
    "@media (min-width:1025px){.ca7-t tbody tr[data-row]{cursor:pointer}.ca7-t tbody tr[data-row]:hover td{background:#f1f5f9}.ca7-t .ca7-act [data-view]{display:none}" +   /* V.722 : Desktop */
      ".ca7-ov{display:block;position:fixed;inset:0;background:rgba(15,23,42,.45);z-index:1199}" +
      ".ca7-dw{top:50%;left:50%;right:auto;bottom:auto;transform:translate(-50%,-50%);width:min(850px,calc(100vw - 80px));max-height:85vh;border-radius:12px;box-shadow:0 18px 48px rgba(15,23,42,.28);overflow:hidden}" +
      ".ca7-dh{padding:14px 20px}.ca7-dh b{font-size:16px}.ca7-db{min-height:0;overflow-y:auto;overflow-x:hidden;padding:16px 20px 20px}.ca7-df{padding:12px 20px}" +
      ".ca7-dw .ca7-dl{grid-template-columns:170px minmax(0,1fr);gap:6px 16px;font-size:13px}.ca7-dw .ca7-dl dd{overflow-wrap:anywhere}" +
      ".ca7-dw .ca7-it{padding:12px 14px;font-size:13px;max-width:100%;box-sizing:border-box}.ca7-dw .ca7-it .g{gap:4px 20px}.ca7-dw .ca7-it .g>*{min-width:0;overflow-wrap:anywhere}.ca7-dw .ca7-it .h>*{min-width:0;overflow-wrap:anywhere}" +
      ".ca7-dw .ca7-db>*{max-width:100%;box-sizing:border-box}}",
    ".ca7-dh.ca24-hd{background:linear-gradient(90deg,#dbeafe,#eef4ff 55%,#e0e7ff);gap:10px}.ca7-dh.ca24-hd b{font-size:17px;font-weight:800;color:#0f172a}.ca7-db{overscroll-behavior:contain}",   /* V.724 */
    "@media (min-width:1025px){.ca7-dw{width:min(1020px,calc(100vw - 32px));max-height:min(110.5vh,calc(100vh - 32px));border-radius:16px}.ca7-dh.ca24-hd{padding:12px 20px}.ca7-dh.ca24-hd b{font-size:19px}html.ca24-lock,html.ca24-lock body{overflow:hidden}}",
    "@media (max-width:900px){.ca7-ft{display:inline-flex}.ca7-f .ca7-more{display:none}.ca7-f.open .ca7-more{display:flex}.ca7-sum{margin-left:0;white-space:normal}}"
  ].join("");
  document.head.appendChild(s);
}
function rpc(n, a) { return RPC(n, a).then(pend737); }
async function bill719(rows) {   /* V.719 : { job_id → { collect, billed, match_no } } · โหลดไม่ได้ = null (แสดง "-") */
  var ids = [], seen = {};
  (rows || []).forEach(function (x) { x && x.job_id && !seen[x.job_id] && (seen[x.job_id] = 1, ids.push(x.job_id)); });
  var m = {};
  for (var i = 0; i < ids.length; i += 500) {
    var r = await rpc("njacc_cash_adv784_bill", { p_jobs: ids.slice(i, i + 500) });   /* V.784 : + Grand Total / state (RUN-784) */
    ((r && r.rows) || []).forEach(function (b) { b && b.job_id && (m[b.job_id] = b); });
  }
  return m;
}
function nm720(v) { var t = String(v == null ? "" : v).trim(); if (!t) return '<span class="ca7-nm">-</span>'; var a = Array.from(t), sh = a.length > 10 ? a.slice(0, 10).join("") : t;   /* V.720 : 10 ตัวอักษรแรก · ไม่เติม … · ชื่อจริงไม่แก้ */
  return '<span class="ca7-nm" title="' + esc(t) + '" data-full="' + esc(t) + '">' + esc(sh) + "</span>"; }
function b719(x) { return S && S.bill && x && S.bill[x.job_id] || null; }
function colTd719(x) { var b = b719(x); return '<td class="r">' + (b ? fm(b.collect) : "-") + "</td>"; }
function billTd719(x) {
  var b = b719(x);
  if (!b) return '<td><span class="ca7-bd x">—</span></td>';
  var s = ST784[b.state] || ST784.check;   /* V.784 */
  return '<td><span class="ca7-bd ' + s[0] + ' ca7-b719" title="' + esc(s[2]) + '">' + s[1] + "</span></td>";
}
function billText719(m, x) { var b = m && x && m[x.job_id]; return b ? (ST784[b.state] || ST784.check)[1] : ""; }   /* V.784 */
function colNum719(m, x) { var b = m && x && m[x.job_id]; return b ? Number(b.collect) || 0 : ""; }
function copy(text, ok) {
  var done = function () { toast(ok, "ok"); };
  try { if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(done, fb); return; } } catch (e) {}
  fb();
  function fb() { try { var t = document.createElement("textarea"); t.value = text; t.setAttribute("readonly", ""); t.style.cssText = "position:fixed;left:-9999px;top:0"; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove(); done(); } catch (e) { toast("คัดลอกไม่สำเร็จ", "err"); } }
}
function payBadge(x) {
  if (x.status === "PAID") return '<span class="ca7-bd g">จ่ายเงินแล้ว</span>';
  if (Number(x.paid_count) > 0) return '<span class="ca7-bd b">จ่ายแล้ว ' + x.paid_count + "/" + x.item_count + "</span>";
  return '<span class="ca7-bd o">รอจ่ายเงิน</span>';
}
function payText(x) { return x.status === "PAID" ? "จ่ายเงินแล้ว" : Number(x.paid_count) > 0 ? "จ่ายแล้ว " + x.paid_count + "/" + x.item_count + " รายการ" : "รอจ่ายเงิน"; }
function jobSt(x) { return x.job_canceled ? '<span class="ca7-bd r">ยกเลิก JOB แล้ว</span>' : '<span class="ca7-bd x">' + esc(x.job_status || "-") + "</span>"; }
/* V.737 : คำขอก่อน POST ยังไม่มีเลข JOB AD → แสดง "รอออกเลข JOB" (อ้างอิงภายใน = req id / job id เดิม) */
function pend737(v, d) { try { d = d || 0; if (!v || typeof v !== "object" || d > 3) return v; if (Array.isArray(v)) { v.forEach(function (x) { pend737(x, d + 1); }); return v; }
  if ("job_no" in v && !String(v.job_no || "").trim() && ("req_id" in v || "status" in v || "operational_status" in v || "job_id" in v)) v.job_no = "รอออกเลข JOB";
  ["rows", "req", "job", "items"].forEach(function (k) { v[k] && typeof v[k] === "object" && k !== "items" && pend737(v[k], d + 1); }); } catch (e) {} return v; }
function filt() { return { date_from: S.f.date_from, date_to: S.f.date_to, job_no: S.f.job_no, company: S.f.company, customer: S.f.customer, hbl: S.f.hbl, q: S.f.q, company_x: S.f.company_x, customer_x: S.f.customer_x, ptype: S.f.ptype, inv_no: S.f.inv_no, billed: S.f.billed }; }   /* V.760 */
function params(lim, off) { return Object.assign({ tab: S.tab, sub: "ALL", invoice_tab: null, limit: lim, offset: off, with_options: !0 /* V.880 : ตัวเลือกของแท็บ + เงื่อนไขปัจจุบัน ทุกครั้งที่โหลด */ }, filt(), BP807()); }   /* V.807 : ตัวกรองแยกแท็บ */   /* V.706 : ไม่กรองตาม INVOICE (สถานะคำขอเท่านั้น) */
function badgeSet(c) {
  try {
    var el = document.querySelector('[data-nav="cash-advance"]'); if (!el || !c) return;
    var b = el.querySelector(".aq7-mb"); if (!b) { b = document.createElement("span"); b.className = "aq7-mb ca7-mb"; el.appendChild(b); }
    b.textContent = String(c.pending || 0); b.hidden = !c.pending;
  } catch (e) {}
}

/* ── หน้าหลัก (Compact) ── */
function shell() {
  return '<div class="ca7"><div class="ca7-hd"><span class="ca7-ic">' + IC.wal + '</span><div><h2>CASH ADVANCE</h2><small>รายการเบิกเงินสำรองจ่ายที่อยู่ระหว่างอนุมัติและจ่ายเงิน</small></div><span class="ca7-sp"></span>' +
    '<button type="button" class="ca7-b" data-rf title="โหลดใหม่">' + IC.rf + "REFRESH</button>" +
    '<button type="button" class="ca7-b g" data-xl>' + IC.xl + "Export Excel</button></div>" +
    '<div class="ca7-ro" data-ro hidden>ดูอย่างเดียว — แสดงเฉพาะ JOB ในขอบเขตข้อมูลของคุณ · อนุมัติ / ไม่อนุมัติ / ยืนยันจ่าย ได้เฉพาะ SUPER_ADMIN</div>' +
    '<form class="ca7-f ca760" data-f autocomplete="off"><label><span data-dlb>วันที่ส่งคำขอ</span><span class="ca7-dt"><input type="date" name="date_from" aria-label="ตั้งแต่วันที่"> – <input type="date" name="date_to" aria-label="ถึงวันที่"></span></label>' +   /* V.760 : ลำดับตามภาพ */
    '<label>JOB No.<input class="w1" name="job_no" placeholder="JOBAD…"></label>' + DH760("company_x", "co", 1) + DH760("customer_x", "cu", 1) +
    '<label class="ca7-more">House B/L<input class="w1" name="hbl" placeholder="House B/L"></label>' + DH760("ptype", "ty", 1) +
    /* V.805 : ซ่อนช่องค้นหา INVOICE AD */ DH760("billed", "bl", 1) + BQ960() +   /* V.960 */
    '<button type="submit" class="ca7-b p">' + IC.q + 'ค้นหา</button><button type="button" class="ca7-b" data-clr>ล้างกรอง</button>' +
    '<button type="button" class="ca7-b ca7-ft" data-ft>' + IC.fl + "Filter</button></form>" +
    '<div class="ca7-tabs" data-tabs></div><div class="ca7-row" style="margin-top:8px"><span class="ca7-sum" data-sum></span><span class="ca7-sp"></span><span data-rj807></span></div><div data-body></div></div>';
}
var SI706 = { PENDING: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  APPROVED: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>',
  DEPOSIT: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/><path d="m7.5 5.5 9 5"/></svg>',   /* V.807 */
  REJECTED: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/></svg>' };
function tabsHTML() {   /* V.706 : ปุ่มสถานะหลัก 3 กลุ่มเท่านั้น (จำนวนจริงจากระบบ) */
  var c = S.counts || {}, t = function (k, cls) { return '<button type="button" class="ca7-tab ' + cls + (S.tab === k ? " on" : "") + '" data-tab="' + k + '"><i class="ic">' + SI706[k] + "</i><b>" + TABS[k][0] + '</b><span class="m">' + SI706[k] + (c[TABS[k][2]] || 0) + ' รายการ</span><span class="d">(' + (c[TABS[k][2]] || 0) + ")</span></button>"; };   /* V.708 : .m = มือถือ (เดิม) · .ic + .d = Desktop */
  return t("PENDING", "o") + t("APPROVED", "i") + t("DEPOSIT", "dp807");   /* V.807 : ไม่อนุมัติ = ปุ่มประวัติ (SUPER_ADMIN) */
}
function sumHTML() { var s = S.sum || {}; if (S.err && !S.stale1049) return '<span style="color:#b91c1c">โหลดข้อมูลไม่สำเร็จ</span>';/* V.1049 : ไม่แสดง 0 รายการเมื่อโหลดไม่สำเร็จ */ if (S.loading && S.ok1049 == null && !(S.rows || []).length) return "กำลังโหลด…"; return (S.total || 0) + " รายการ · " + ((S.tab === "APPROVED" || S.tab === "DEPOSIT") ? "ยอดอนุมัติ <b>" + fm(s.requested) + "</b> · จ่ายจริง <b>" + fm(s.paid) + "</b> · รอจ่าย <b>" + fm(s.wait) + "</b>" : "ยอดขอเบิก <b>" + fm(s.requested) + "</b>"); }
function actHTML(x) {   /* V.705 : ปุ่มดำเนินการตามสถานะรายการ (SUPER_ADMIN) · Role อื่น = ดูรายละเอียดเท่านั้น */
  var v = '<button type="button" class="ca7-ib" data-view="' + esc(x.job_id) + '" title="ดูรายละเอียด">' + IC.eye + "</button>", j = esc(x.job_id);
  if (!S.sup || x.job_canceled && x.status !== "PAID") return '<div class="ca7-act">' + v + RC965(x) + CB960(x) + "</div>";
  if (x.status === "PENDING") return '<div class="ca7-act">' + v + RC965(x) + CB960(x) + '<button type="button" class="ca7-b g" data-qapv="' + j + '">✓ อนุมัติ</button><button type="button" class="ca7-b d" data-qrej="' + j + '">✕ ไม่อนุมัติ</button></div>';
  if (x.status === "APPROVED") return '<div class="ca7-act">' + v + RC965(x) + CB960(x) + '<button type="button" class="ca7-b" data-qpay="' + j + '">📎 แนบสลิป</button><button type="button" class="ca7-b g" data-qpay="' + j + '">✓ ยืนยันจ่าย</button></div>';
  if (x.status === "PAID") {
    /* V.974 : ซ่อนปุ่ม ดูสลิป / ดาวน์โหลด ในคอลัมน์จัดการ เฉพาะแท็บ อนุมัติแล้ว และ มัดจำตู้ และเฉพาะบนคอมพิวเตอร์
       (ซ่อนด้วย CSS @media min-width:901px เท่านั้น — บนมือถือยังแสดงเหมือนเดิม · ปุ่มและคำสั่งเดิมไม่ถูกตัดออก) */
    var hd974 = (S.tab === "APPROVED" || S.tab === "DEPOSIT") ? " hd974" : "";
    return '<div class="ca7-act">' + v + RC965(x) + CB960(x) + '<button type="button" class="ca7-b' + hd974 + '" data-qsv="' + j + '">👁 ดูสลิป</button><button type="button" class="ca7-b' + hd974 + '" data-qsd="' + j + '">⬇ ดาวน์โหลด</button></div>';
  }
  return '<div class="ca7-act">' + v + RC965(x) + CB960(x) + "</div>";
}
function rowHTML(x, i) {
  var no = '<td class="c">' + (S.off + i + 1) + "</td>", job = '<td><span class="ca7-job">' + esc(x.job_no) + "</span>" + (x.job_canceled && S.tab !== "REJECTED" ? ' <span class="ca7-bd r">JOB ยกเลิก</span>' : "") + "</td>";
  var co = "<td>" + nm720(x.company) + "</td><td>" + nm720(x.customer) + "</td>";   /* V.720 */
  var vw = '<td>' + actHTML(x) + "</td>", hb = '<td style="white-space:nowrap">' + esc(x.hbl || "-") + "</td><td>" + esc(x.requested_by || "-") + "</td>" + ty735(x);
  var tr722 = '<tr data-row="' + esc(x.job_id) + '">';   /* V.722 : คลิกแถว = ดูรายละเอียด */
  if (S.tab === "REJECTED") return tr722 + no + '<td style="white-space:nowrap">' + esc(dtm(x.rejected_at)) + "</td>" + job + co + hb + colTd719(x) + gtTd784(x) + billTd719(x) + "<td>" + esc(x.rejected_by || "-") + '</td><td><span class="ca7-el" title="' + esc(x.reject_reason || "") + '">' + esc(x.reject_reason || "-") + "</span></td><td>" + jobSt(x) + "</td>" + vw + "</tr>";
  var pend = x.status === "PENDING", il1026 = IL1026(x, pend), inv = il1026.length ? il1026.map(function (n) { return '<span class="ca7-inv">' + esc(n) + "</span>"; }).join("<br>") : "—";   /* V.1026 */
  return tr722 + no + '<td style="white-space:nowrap">' + esc(dtm(pend ? x.requested_at : x.approved_at)) + "</td>" + job + co + hb + '<td class="r">' + (pend ? "-" : fm(x.total_real)) + "</td>" + colTd719(x) + gtTd784(x) + billTd719(x) +   /* V.719 : ซ่อนยอดขอเบิก / ยอดจ่ายจริง */
    "<td>" + (pend ? '<span class="ca7-bd b">รออนุมัติ</span>' : payBadge(x)) + "</td><td>" + inv + "</td>" + NJC1043(x)/* V.1043 */ + DT1027(x, il1026) + NC960(x) + CS1035(x) + RVC1043(x)/* V.1043 */ + vw + "</tr>";   /* V.960 */
}
function ty735(x) {   /* V.735 : ประเภทจริงของคำขอ (njacc_cash_adv704_list.types = รายการเบิกของ JOB เดียวกัน · จับคู่ด้วย JOB ID ที่ Server) · ไม่ซ้ำ คั่นด้วย , · ไม่มี = - */
  var seen = {}, t = ((x && x.types) || []).map(function (v) { return String(v == null ? "" : v).trim(); }).filter(function (v) { if (!v || seen[v]) return !1; seen[v] = 1; return !0; }).join(", ");
  return '<td class="ca7-ty735" title="' + esc(t) + '">' + esc(t || "-") + "</td>";
}
function hd735() {   /* V.735 : Desktop เท่านั้น — ซ่อนแถบบนสุด (ชื่อหน้า CASH ADVANCE / เวอร์ชัน / Avatar ชื่อ ตำแหน่ง ผู้ใช้) เฉพาะหน้า CASH ADVANCE · ≤1100px คงเดิม (มีปุ่มเมนู) · ไม่แตะ Sidebar / Session */
  var on = function () { document.documentElement.classList.toggle("ca735", /^#\/?cash-advance(?:[/?]|$)/.test(location.hash || "")); };
  on(); if (!hd735.b) { hd735.b = !0; window.addEventListener("hashchange", on); }
  try { if (!document.getElementById("ca735-css")) { var st = document.createElement("style"); st.id = "ca735-css";
    st.textContent = "@media (min-width:1101px){html.ca735 .app-main>header.tb{display:none!important}}.ca7-t td.ca7-ty735{white-space:normal;word-break:break-word;min-width:90px}"; document.head.appendChild(st); } } catch (e) {}
}
function headHTML() {   /* V.705 : คอลัมน์ตามภาพล่าสุด (ไม่มีคอลัมน์สถานะ DOCUMENT / ปิดงาน) */
  var A = '<th class="c" style="width:38px">#</th><th style="width:116px">' + TABS[S.tab][1] + '</th><th style="width:140px">JOB No.</th><th class="ca7-nmh">Company</th><th class="ca7-nmh">Customer</th><th style="width:110px">House B/L</th><th style="width:110px">ผู้ส่งคำขอ</th><th style="width:120px">ประเภท</th>';   /* V.735 : ประเภท (DOCUMENT → ADVANCE → เบิกเงินสำรองจ่าย) ต่อจากผู้ส่งคำขอ */
  var B719 = '<th class="r" style="width:110px">ยอดรวมเก็บลูกค้า</th><th class="r" style="width:104px">Grand Total</th><th style="width:118px">เก็บลูกค้าแล้ว</th>';   /* V.784 : + Grand Total */   /* V.719 */
  if (S.tab === "REJECTED") return A + B719 + '<th style="width:110px">ผู้ไม่อนุมัติ</th><th>เหตุผล</th><th style="width:110px">สถานะ JOB</th><th style="width:70px">จัดการ</th>';
  return A + '<th class="r" style="width:96px">ยอดอนุมัติ</th>' + B719 + '<th style="width:100px">สถานะจ่ายเงิน</th><th style="width:130px">INVOICE ADV</th>' + NJH1043()/* V.1043 */ + (S.tab === "DEPOSIT" ? '<th style="width:92px">DATE</th>' : "")/* V.1027 */ + NH960() + '<th class="cs1035-h" style="width:96px;text-align:center">CS ตั้งเบิก</th>'/* V.1035 */ + RVH1043()/* V.1043 */ + '<th style="width:' + (S.tab === "APPROVED" ? 330 : S.sup ? 250 : 70) + 'px">จัดการ</th>';   /* V.960 */
}
function bodyHTML() {
  if (S.err && !S.stale1049) return ER1049();   /* V.1049 */
  var cols = 15 + (S.tab === "APPROVED" || S.tab === "DEPOSIT" ? 1 : 0) + (S.tab !== "REJECTED" ? 1 : 0)/* V.1035 */ + (S.tab === "APPROVED" ? 2 : 0)/* V.1043 */, rows = S.rows.map(rowHTML).join("");   /* V.960 */   /* V.735 : +ประเภท */
  var from = S.total ? S.off + 1 : 0, to = S.off + S.rows.length;
  return SB1049()/* V.1049 */ + '<div class="ca7-tw"><table class="ca7-t" data-tb="' + S.tab + '"><thead><tr>' + headHTML() + "</tr></thead><tbody>" +
    (rows || '<tr><td colspan="' + cols + '" class="ca7-em">' + (S.loading ? "กำลังโหลด…" : "ไม่มีรายการ") + "</td></tr>") + "</tbody></table></div>" +
    '<div class="ca7-pg">แสดง <select data-lim>' + [10, 20, 50].map(function (n) { return '<option value="' + n + '"' + (S.lim === n ? " selected" : "") + ">" + n + "</option>"; }).join("") + "</select> รายการ / หน้า · " +
    from + " - " + to + " จาก " + (S.total || 0) + ' <button type="button" data-pv' + (S.off <= 0 ? " disabled" : "") + '>‹</button>' + pages() + '<button type="button" data-nx' + (to >= S.total ? " disabled" : "") + ">›</button></div>";
}
function pages() {   /* V.705 : เลขหน้า */
  var n = Math.max(1, Math.ceil((S.total || 0) / S.lim)), c = Math.floor(S.off / S.lim) + 1, a = [], i;
  for (i = 1; i <= n; i++) if (i === 1 || i === n || Math.abs(i - c) <= 2) a.push(i); else if (a[a.length - 1] !== "…") a.push("…");
  return a.map(function (p) { return p === "…" ? "<span>…</span>" : '<button type="button" class="pn' + (p === c ? " on" : "") + '" data-pg="' + p + '">' + p + "</button>"; }).join("");
}
function paint() {
  if (!S || !S.root.isConnected || (S.el && !S.el.isConnected)) return;   /* V.803 */
  var t = S.root.querySelector("[data-tabs]"), u = S.root.querySelector("[data-sub]"), b = S.root.querySelector("[data-body]"), l = S.root.querySelector("[data-dlb]"), sm = S.root.querySelector("[data-sum]"), ro = S.root.querySelector("[data-ro]");
  t && (t.innerHTML = tabsHTML()); sm && (sm.innerHTML = sumHTML()); b && (b.innerHTML = bodyHTML()); l && (l.textContent = TABS[S.tab][1]); ro && (ro.hidden = S.sup); var rj = S.root.querySelector("[data-rj807]"); rj && (rj.innerHTML = RJ807());   /* V.807 */
}
/* ═══ V.1049 (local1049) · CASH ADVANCE ทุกเมนูย่อย : การโหลดรายการที่ทนต่อความล้มเหลว (เฉพาะการแสดงผล — ไม่แก้ข้อมูล / เงื่อนไข / สิทธิ์)
   (1) โหลดไม่สำเร็จ = ไม่แสดง "0 รายการ" และไม่ค้าง "กำลังโหลด…" → แจ้งข้อผิดพลาด + ปุ่ม "ลองใหม่"
   (2) Refresh / โหลดซ้ำมุมมองเดิมแล้วล้มเหลว = คงข้อมูลล่าสุดที่โหลดสำเร็จไว้ พร้อมแถบแจ้งว่าข้อมูลยังไม่ได้อัปเดต
   (3) ลองใหม่อัตโนมัติเฉพาะข้อผิดพลาดชั่วคราว แบบจำกัดครั้ง (Timeout / 5xx = 1 ครั้ง · เครือข่ายขาด = 2 ครั้ง) · ข้อผิดพลาดสิทธิ์ / เงื่อนไข = ไม่ลองซ้ำ
   (4) คำขอที่เงื่อนไขเหมือนกันและกำลังทำงานอยู่ = ใช้คำขอเดิม ไม่ยิงซ้ำซ้อนพร้อมกัน ═══ */
var LQ1049 = {};
function TT1049(e) {   /* 2 = Timeout / เซิร์ฟเวอร์ชั่วคราว · 1 = เครือข่าย · 0 = ไม่ใช่ข้อผิดพลาดชั่วคราว */
  var m = String(e && (e.message || "") || e || "") + " " + String(e && e.code || "") + " " + String(e && e.details || ""), st = Number(e && e.status) || 0;
  if (/NJACC_/.test(m)) return 0;
  if (/57014|statement timeout|canceling statement|upstream request timeout|Gateway Time-?out|\b50[234]\b/i.test(m) || st === 502 || st === 503 || st === 504) return 2;
  if (/Failed to fetch|NetworkError|Load failed|fetch failed|network request failed|ERR_NETWORK|ERR_INTERNET/i.test(m)) return 1;
  return 0;
}
function EM1049(e) { var t = TT1049(e); return t === 2 ? "ฐานข้อมูลตอบช้าเกินกำหนด (Timeout) — ยังไม่ได้ข้อมูลล่าสุด" : t === 1 ? "เชื่อมต่อเครือข่ายไม่ได้ — ยังไม่ได้ข้อมูลล่าสุด" : errMsg(e); }
function LR1049(q) {
  var k = JSON.stringify(q); if (LQ1049[k]) return LQ1049[k];
  var run = async function () {
    for (var n = 0; ; n++) {
      try { return await rpc("njacc_cash_adv807_list", { p: q }); }
      catch (e) { var t = TT1049(e); if (!t || n >= (t === 2 ? 1 : 2)) throw e; await new Promise(function (ok) { setTimeout(ok, n ? 1500 : 700); }); }
    }
  };
  var pr = run(), done = function () { LQ1049[k] === pr && delete LQ1049[k]; }; LQ1049[k] = pr; pr.then(done, done); return pr;
}
function ER1049() {   /* กล่องข้อผิดพลาด (ไม่มีข้อมูลเดิมของมุมมองนี้) */
  return '<div class="ca7-tw"><div class="ca7-em" data-er1049 role="alert" style="padding:26px 18px"><div style="font-size:15px;font-weight:800;color:#b91c1c;margin-bottom:6px">โหลดข้อมูลไม่สำเร็จ</div><div style="color:#475569;margin-bottom:12px">' + esc(S.err) + '</div><button type="button" class="ca7-b" data-rt1049>ลองใหม่</button></div></div>';
}
function SB1049() {   /* แถบแจ้ง : ข้อมูลที่แสดงเป็นชุดล่าสุดที่โหลดสำเร็จ */
  return S.err && S.stale1049 ? '<div data-st1049 role="alert" style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:0 0 8px;padding:9px 12px;border:1px solid #fcd34d;background:#fffbeb;color:#92400e;border-radius:9px;font-size:13px;font-weight:600"><span>⚠ โหลดข้อมูลล่าสุดไม่สำเร็จ — ข้อมูลที่แสดงยังไม่ได้อัปเดต (' + esc(S.err) + ')</span><button type="button" class="ca7-b" data-rt1049>ลองใหม่</button></div>' : "";
}
async function load() {
  if (!S) return;
  var S0 = S, my = ++S.seq;   /* V.803 : ผลของรอบก่อน (ออก / เข้าหน้าใหม่) ไม่ทับรอบใหม่ */ S.loading = !0; S.err = ""; S.stale1049 = !1; paint();
  var q1049 = params(S.lim, S.off), k1049 = JSON.stringify(q1049);
  try {
    var r = await LR1049(q1049);   /* V.807 · V.1049 */
    if (S !== S0 || my !== S.seq) return;
    S.ok1049 = k1049;
    S.rows = (r && r.rows) || []; S.total = (r && r.total) || 0; S.counts = (r && r.counts) || {}; S.sum = (r && r.sum) || {}; r && r.options && (S.opt = r.options, S.root.querySelector("[data-f]") && S.root.querySelector("[data-f]").__ca760s && S.root.querySelector("[data-f]").__ca760s());   /* V.760 */ r && typeof r.is_super === "boolean" && (S.sup = r.is_super);
    if (FV880(r)) { S.off = 0; S.loading = !1; return load(); }   /* V.880 : ตัวกรองเดิมที่ไม่มีรายการรองรับในแท็บนี้ = ล้างแล้วค้นหาใหม่ */
    var bm = null; try { bm = S.rows.length ? await bill719(S.rows) : {}; } catch (e7) { bm = null; }
    if (S === S0 && my === S.seq && S.tab === "DEPOSIT" && S.rows.length) { try { await DI1026(S.rows); } catch (e1026) {} }   /* V.1026 : INVOICE NJ ที่ Company + House B/L ตรงกัน (Batch) */   /* V.719 : โหลดไม่ได้ (ยังไม่รัน RUN-719) = แสดง "-" รายการเดิมยังใช้ได้ */
    if (S !== S0 || my !== S.seq) return;
    S.bill = bm;
    if (!S.rows.length && S.off > 0 && S.total > 0) { S.off = Math.max(0, Math.floor((S.total - 1) / S.lim) * S.lim); S.loading = !1; return load(); }
    S.sup && !(S.f.date_from || S.f.date_to || S.f.job_no || S.f.company || S.f.customer || S.f.hbl || S.f.q || S.f.company_x || S.f.customer_x || S.f.ptype || S.f.inv_no || S.f.billed) && badgeSet(S.counts); BG774();   /* V.774 */
  } catch (e) { if (S !== S0 || my !== S.seq) return; S.err = EM1049(e);
    if (S.ok1049 === k1049) S.stale1049 = !0;   /* V.1049 : มุมมองเดิม = คงข้อมูลล่าสุดที่โหลดสำเร็จ */
    else { S.rows = []; S.total = 0; S.sum = {}; S.ok1049 = null; } }
  S.loading = !1; paint();
}

/* ── Side Panel : รายละเอียด + ดำเนินการ (RUN-701 เดิม) ── */
function closeView() { var d = document.querySelector(".ca7-dw"); d && d.remove(); document.documentElement.classList.remove("ca24-lock");   /* V.724 */ document.querySelectorAll(".ca7-ov").forEach(function (o) { o.remove(); });   /* V.722 */ if (S) { S.cur = null; S.busy = !1; if (S.purl) { try { URL.revokeObjectURL(S.purl); } catch (e) {} S.purl = null; } } }
function itemsHTML(r) {
  return (r.items || []).map(function (it, i) {
    var n = i + 1, p = (r.pays || []).find(function (x) { return Number(x.item_no) === n; });
    return '<div class="ca7-it" data-item="' + n + '"><div class="h"><span>' + (r.item_count > 1 ? "รายการที่ " + n + " : " : "") + esc(it.payment_type || "-") + "</span><span>" + fm(it.real_pay) + " บาท</span></div><div class=\"g\">" +
      "<span>ธนาคาร : <b>" + esc(it.bank_name || "-") + "</b></span><span>ชื่อบัญชี : <b>" + esc(it.account_name || "-") + "</b></span>" +
      '<span style="grid-column:1/-1">เลขบัญชี : <b>' + esc(it.account_no || "-") + '</b><button type="button" class="ca7-cp" data-cpacc="' + n + '">' + IC.cp + "COPY</button></span>" +
      "<span>ยอดก่อนหัก : " + fm(it.gross) + "</span><span>ยอดหัก (" + esc(String(it.deduct_pct || 0)) + "%) : " + fm(it.deduct) + "</span>" +
      "<span>VAT (" + esc(String(it.vat_pct || 0)) + "%) : " + fm(it.vat) + "</span><span>ยอดจ่ายสุทธิ : <b>" + fm(it.real_pay) + "</b></span>" +
      '<div style="grid-column:1/-1;display:flex;align-items:center;gap:6px;flex-wrap:wrap">สถานะการจ่าย : ' + (p ? '<span class="ca7-bd g">จ่ายแล้ว ' + esc(dd(p.pay_date)) + "</span><span>โดย " + esc(p.paid_by || "-") + "</span>" :
        r.status === "APPROVED" ? '<span class="ca7-bd o">รอจ่ายเงิน</span><span class="ca7-sp"></span>' + (S.sup && !r.job_canceled705 ? '<button type="button" class="ca7-b g" data-pay="' + n + '">📎 แนบสลิป / ยืนยันจ่ายเงิน</button>' : "") : '<span class="ca7-bd x">' + (r.status === "PENDING" ? "รออนุมัติ" : "ไม่อนุมัติ") + "</span>") + "</div></div><div data-pf></div></div>";
  }).join("");
}
function invHTML(g) {
  var r = g.req, inv = g.invoices || [], post = inv.filter(function (x) { return x.status === "POSTED"; }), other = inv.filter(function (x) { return x.status !== "POSTED"; });
  if (!post.length) return '<div class="ca7-no">ยังไม่ออก INVOICE</div>' + (other.length ? '<div class="ca7-warn">มี INVOICE ADV ที่ยังไม่ POST ' + other.length + " ใบ (" + other.map(function (x) { return esc(x.invoice_no || "ร่าง") + " · " + esc(x.status); }).join(", ") + ") — ยังไม่นับว่าออก INVOICE แล้ว</div>" : "");
  var tot = post.reduce(function (a, x) { return a + (Number(x.total_amount) || 0); }, 0);
  var h = '<table class="ca7-iv"><thead><tr><th>INVOICE ADV No.</th><th>วันที่ INVOICE</th><th>สถานะ</th><th style="text-align:right">ยอด INVOICE</th></tr></thead><tbody>' +
    post.map(function (x) { return "<tr><td><b>" + esc(x.invoice_no || "-") + "</b></td><td>" + esc(dd(x.invoice_date)) + '</td><td><span class="ca7-bd g">POST แล้ว</span></td><td style="text-align:right">' + fm(x.total_amount) + "</td></tr>"; }).join("") + "</tbody></table>";
  if (post.length > 1) h += '<div class="ca7-warn" style="background:#eff6ff;color:#1e3a8a">มี INVOICE ADV ที่ POST แล้ว ' + post.length + " ใบ · ยอดรวม " + fm(tot) + " บาท</div>";
  if (tot + 0.005 < (Number(r.total_real) || 0)) h += '<div class="ca7-warn">ยอด INVOICE ADV ที่ POST (' + fm(tot) + " บาท) น้อยกว่ายอดอนุมัติ (" + fm(r.total_real) + " บาท) — อาจออก INVOICE เพียงบางส่วน / ตรวจสอบการเรียกเก็บ</div>";
  if (other.length) h += '<div class="ca7-warn">มี INVOICE ADV ที่ยังไม่ POST ' + other.length + " ใบ (ไม่นับรวม)</div>";
  return h;
}
function slipsHTML(r) {
  if (!(r.pays || []).length) return '<div style="color:#64748b">ยังไม่มีสลิป — รอจ่ายเงิน</div>';
  return r.pays.map(function (p) {
    var it = (r.items || [])[p.item_no - 1] || {};
    return '<div class="ca7-sl"><b>🧾 ' + esc(p.slip_name || "-") + "</b>" + (p.slip_size ? " · " + Math.max(1, Math.round(Number(p.slip_size) / 1024)) + " KB" : "") + '<div style="color:#64748b">' + (r.item_count > 1 ? "รายการที่ " + p.item_no + " : " : "") + esc(it.payment_type || "-") +
      " · ยอดจ่าย " + fm(p.amount) + " บาท · วันที่จ่าย " + esc(dd(p.pay_date)) + " · โดย " + esc(p.paid_by || "-") + '</div><div class="a"><button type="button" class="ca7-b" data-slipv="' + p.item_no + '">👁 ดูสลิป</button><button type="button" class="ca7-b" data-slipd="' + p.item_no + '">⬇ ดาวน์โหลดสลิป</button>' +
      '<button type="button" class="ca7-b" data-cpacc="' + p.item_no + '">' + IC.cp + 'COPY เลขบัญชี</button><button type="button" class="ca7-b" data-cppaid="' + p.item_no + '">📋 COPY ข้อความจ่ายแล้ว</button></div></div>';
  }).join("");
}
var TL = { CREATE_JOB: ["สร้างงาน", "s"], EDIT_JOB: ["แก้ไขงาน", "s"], EDIT_JOB_DOC_FIELDS: ["แก้ไขงาน", "s"], POST_JOB: ["ออกเลข AD", "p"], SET_JOB_STATUS: ["เปลี่ยนสถานะงาน", "s"], CANCEL_JOB: ["ยกเลิกงาน", "x"],
  ADV698_ITEMS: ["บันทึกรายการจ่าย", "i"], SAVE_INVOICE_DRAFT: ["บันทึก INVOICE ADV (ร่าง)", "s"], ISSUE_INVOICE_NO_ON_SAVE: ["ออกเลข INVOICE", "p"], POST_DRAFT_INVOICE: ["POST INVOICE ADV", "c"],
  POST_INVOICE: ["POST INVOICE ADV", "c"], UNPOST_INVOICE: ["UNPOST INVOICE ADV", "x"], UNPOST_TO_DRAFT: ["UNPOST INVOICE ADV", "x"], VOID_INVOICE: ["VOID INVOICE ADV", "x"],
  ACC_HANDOFF: ["ส่งต่อ FINANCE", "p"], ADVANCE_PAY: ["FINANCE ยืนยันจ่ายแล้ว (PAY)", "p"], ADVANCE_UNPAY: ["FINANCE ย้อนกลับ PAY", "x"],
  ADV705_AUTO_CLOSE: ["ปิดงาน DOCUMENT อัตโนมัติ (จ่ายครบ) → ส่ง ACCOUNTING", "c"], ADV705_AUTO_CLOSE_FAIL: ["ปิดงานอัตโนมัติไม่สำเร็จ", "x"] };
var TLA706 = /^(SAVE_INVOICE_DRAFT|ISSUE_INVOICE_NO_ON_SAVE|POST_DRAFT_INVOICE|POST_INVOICE|UNPOST_INVOICE|UNPOST_TO_DRAFT|VOID_INVOICE|EDIT_INVOICE_DATE|RESET_INVOICE_NO|ACC_HANDOFF|ACC_REOPEN|ADVANCE_PAY|ADVANCE_UNPAY)$/;
function tlHTML(g, tl) {   /* V.708 : Timeline History มาตรฐานเดียว (adv-tl-T708.js) · DOCUMENT — ADVANCE + ACCOUNTING — ADVANCE · ประวัติอื่นใน "ดูประวัติทั้งหมด" */
  return T708({ key: "ca:" + ((g.req && g.req.id) || (g.job && g.job.id) || ""), scope: "cash", timeline: tl || [], req: g.req, invoices: Array.isArray(g.invoices) ? g.invoices : null });
}
function paidText(g, n) {
  var r = g.req, j = g.job || {}, d = function (v) { v = String(v == null ? "" : v).trim(); return v || "-"; }, L = [], tot = 0;
  L.push("✅ จ่ายเงิน ADVANCE เรียบร้อยแล้ว", "", "JOB: " + d(r.job_no), "Company: " + d(j.company_invoice), "Customer: " + d(j.customer_name), "House B/L: " + d(j.house_bl_no), "");
  (r.pays || []).filter(function (p) { return !n || Number(p.item_no) === Number(n); }).forEach(function (p) {
    var it = (r.items || [])[p.item_no - 1] || {};
    L.push("💰 " + (r.item_count > 1 ? "รายการที่ " + p.item_no : "รายการ") + ": " + d(it.payment_type), "ธนาคาร: " + d(it.bank_name), "ชื่อบัญชี: " + d(it.account_name), "เลขบัญชี: " + d(it.account_no), "จ่ายจริง: " + fm(p.amount) + " บาท", "วันที่จ่าย: " + dd(p.pay_date), "");
    tot += Number(p.amount) || 0;
  });
  L.push("✅ ยอดจ่ายสุทธิ " + fm(Math.round(tot * 100) / 100) + " บาท");
  return L.join("\n");
}
function stBar(r) {
  if (r.status === "PENDING") return '<div class="ca7-st o">🕒 รออนุมัติ<small>ส่งโดย ' + esc(r.requested_by || "-") + " · " + esc(dtm(r.requested_at)) + " · ยอดเบิก " + fm(r.total_real) + " บาท</small></div>";
  if (r.status === "APPROVED") return '<div class="ca7-st b">✅ อนุมัติแล้ว — รอจ่ายเงิน' + (Number(r.paid_count) > 0 ? " (จ่ายแล้ว " + r.paid_count + "/" + r.item_count + ")" : "") + "<small>อนุมัติโดย " + esc(r.approved_by || "-") + " · " + esc(dtm(r.approved_at)) + " · ยอดอนุมัติ " + fm(r.total_real) + " บาท</small></div>";
  if (r.status === "PAID") return '<div class="ca7-st g">✅ อนุมัติแล้ว — จ่ายเงินแล้ว<small>ยอดจ่าย ' + fm(r.paid_total) + " บาท · " + esc(dtm(r.paid_at)) + "</small></div>";
  return '<div class="ca7-st r">❌ ไม่อนุมัติ — ผู้ขอแก้ไขและส่งคำขอใหม่ได้<small>โดย ' + esc(r.rejected_by || "-") + " · " + esc(dtm(r.rejected_at)) + '</small><div style="margin-top:4px;white-space:pre-wrap">เหตุผล: ' + esc(r.reject_reason || "-") + "</div></div>";
}
function footHTML(r) {
  if (!S.sup) return "";
  if (r.status === "PENDING") return '<div class="ca7-dfa"><button type="button" class="ca7-b dl" data-rej>✕ ไม่อนุมัติ</button><button type="button" class="ca7-b g" data-apv>✓ อนุมัติ</button></div>';
  if (r.status === "PAID") return '<div class="ca7-dfa"><button type="button" class="ca7-b" data-cppaidall>📋 COPY ข้อความจ่ายแล้ว (ทุกรายการ)</button></div>';
  return "";
}
async function openView(jobId) {
  closeView();
  var d = document.createElement("div"); d.className = "ca7-dw"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "รายละเอียด CASH ADVANCE"); d.dataset.job = jobId;
  C724(); document.documentElement.classList.add("ca24-lock");   /* V.724 */
  d.innerHTML = '<div class="ca7-dh ca24-hd"><span class="ca24-hi">' + I724.hd + '</span><b>รายละเอียด CASH ADVANCE</b><button type="button" class="ca7-dx" data-x aria-label="ปิด">×</button></div><div class="ca7-db"><div class="ca7-em">กำลังโหลด…</div></div><div class="ca7-df"></div>';
  var ov = document.createElement("div"); ov.className = "ca7-ov"; ov.setAttribute("aria-hidden", "true"); document.body.appendChild(ov);   /* V.722 : Overlay (แสดงเฉพาะ Desktop) */
  document.body.appendChild(d);
  var me = d;
  d.addEventListener("click", function (e) { panelClick(e, me); });
  try {
    var res = await Promise.all([rpc("njacc_cash_adv705_get", { p_job: jobId }), rpc("njacc_adv698_get", { p_job: jobId }).catch(function () { return null; })]), g0 = res[0];
    if (!me.isConnected) return;
    if (!g0 || !g0.req) { me.querySelector(".ca7-db").innerHTML = '<div class="ca7-em">JOB นี้ยังไม่มีคำขออนุมัติ</div>'; return; }
    typeof g0.is_super === "boolean" && (S.sup = g0.is_super);
    var ap = g0.req.status === "APPROVED" || g0.req.status === "PAID";
    var g = { req: g0.req, job: g0.job || {}, invoices: g0.invoices || [] }, r = g.req, j = g.job;
    r.job_canceled705 = j.operational_status === "CANCELED";
    S.cur = g;
    K725(); ev725();   /* V.725 : สลิปแนบล่วงหน้าแยกรายการ (รออนุมัติ / อนุมัติแล้ว) */
    if (r.status === "PENDING" || r.status === "APPROVED") { await S725(r.id); if (!me.isConnected) return; }
    var paid = Number(r.paid_total) || 0, wait = (Number(r.total_real) || 0) - paid;
    me.querySelector(".ca7-dh b").textContent = "CASH ADVANCE · " + (r.job_no || "");
    var rt = !1 && S.sup && r.status === "PAID" && j.operational_status !== "CLOSE" && j.operational_status !== "CANCELED"   /* V.710 : ยกเลิกปิดงานอัตโนมัติ */
      ? '<div class="ca7-retry" data-rtw><b>⚠ จ่ายครบแล้ว แต่ปิดงาน DOCUMENT อัตโนมัติยังไม่สำเร็จ — การจ่าย / สลิปบันทึกครบแล้ว</b><button type="button" class="ca7-b p" data-retry>↻ ลองปิดงานอีกครั้ง</button></div>' : "";
    me.querySelector(".ca7-db").innerHTML = J724(r, j, ap) + T724(r) + rt + IT724(r, r.status === "APPROVED" && S.sup && !r.job_canceled705, function (n) { return L725(r, n); }, S.sup && !r.job_canceled705 /* V.949 */) +   /* V.724 : ข้อมูล JOB → สถานะ → รายการ + สลิปประจำรายการ */
      (ap ? '<div class="ca7-h3">ข้อมูล INVOICE ADV</div>' + (g.invoices ? invHTML(g) : '<div class="ca7-warn">โหลดข้อมูล INVOICE ADV ไม่สำเร็จ</div>') : "") +
      D716(jobId, { src: "CASH_ADVANCE", reload: !0, del: !0 }) +   /* V.725 : ปุ่มลบ (SUPER_ADMIN · JOB ยังไม่ปิด / ยกเลิก) */   /* V.716 : เอกสารเพิ่มเติม (แยกจากสลิป) */
      TL724(tlHTML(g, res[1] && res[1].timeline), C708());   /* V.724 : Timeline ล่างสุด · พับทุกครั้งที่เปิด */
    me.querySelector(".ca7-df").innerHTML = footHTML(r);
  } catch (e) { if (me.isConnected) me.querySelector(".ca7-db").innerHTML = '<div class="ca7-em">' + esc(errMsg(e)) + "</div>"; }
}
function panelClick(e, me) {
  var b = e.target.closest("button"); if (!b || !me.contains(b)) return;
  if (b.hasAttribute("data-x")) { closeView(); return; }
  var g = S && S.cur; if (!g) return; var r = g.req;
  if (b.hasAttribute("data-cpacc")) { var it = (r.items || [])[Number(b.dataset.cpacc) - 1]; it && String(it.account_no || "").trim() ? copy(String(it.account_no).trim(), "คัดลอกเลขบัญชีแล้ว") : toast("ยังไม่มีเลขบัญชี", "err"); return; }
  if (b.hasAttribute("data-cppaid")) { var n = Number(b.dataset.cppaid); if ((r.pays || []).some(function (x) { return Number(x.item_no) === n; })) copy(paidText(g, n), "คัดลอกข้อความจ่ายแล้วเรียบร้อย"); return; }
  if (b.hasAttribute("data-cppaidall")) { if (r.status === "PAID") copy(paidText(g, 0), "คัดลอกข้อความจ่ายแล้วเรียบร้อย"); return; }
  if (b.hasAttribute("data-slipv") || b.hasAttribute("data-slipd")) { slip(r, Number(b.dataset.slipv || b.dataset.slipd), b.hasAttribute("data-slipd"), b); return; }
  if (!S.sup) return;
  if (b.hasAttribute("data-retry")) { retryClose(r, b); return; }
  if (b.hasAttribute("data-apv")) { approveBox(me, r); return; }
  if (b.hasAttribute("data-rej")) { rejectBox(me, r); return; }
  if (b.hasAttribute("data-pay")) { payBox(me, r, Number(b.dataset.pay)); return; }
}
async function after(jobId, msg) { toast(msg, "ok"); load(); await openView(jobId); }
function AP739(r, pr) { try { if (pr && pr.status === "PAID" && pr.job_no && pr.job_no !== "รอออกเลข JOB" && r && r.job_no === "รอออกเลข JOB") toast("✅ จ่ายเงิน + แนบสลิปครบทุกรายการ — AUTO POST ออกเลข JOB AD " + pr.job_no + " แล้ว · USER ปิดงานเองใน DOCUMENT → ADVANCE", "ok"); } catch (e) {} }   /* V.739 */
function acMsg(ac) {   /* V.705 : ผลปิดงานอัตโนมัติหลังจ่ายครบ */
  if (!ac) return;
  if (ac.ok) { toast(ac.already_closed ? "จ่ายครบแล้ว — JOB นี้ปิดงาน DOCUMENT อยู่แล้ว" : "✅ จ่ายครบทุกรายการ — ปิดงาน DOCUMENT อัตโนมัติแล้ว → ส่ง ACCOUNTING → ADVANCE", "ok"); return; }
  toast("จ่ายครบแล้ว แต่ปิดงาน DOCUMENT อัตโนมัติไม่สำเร็จ — " + (ac.code === "JOB_CANCELED" ? "JOB ถูกยกเลิก" : errMsg(ac.error || ac.code)) + " · กด “ลองปิดงานอีกครั้ง” ได้โดยไม่ต้องจ่ายซ้ำ", "err");
}
async function retryClose(r, b) {
  if (S.busy) return; S.busy = !0; b.disabled = !0;
  try { var ac = await rpc("njacc_adv705_close", { p: { req_id: r.id } }); S.busy = !1; acMsg(ac); load(); await openView(r.job_id); }
  catch (er) { S.busy = !1; b.disabled = !1; toast(errMsg(er), "err"); }
}
function approveBox(me, r) {   /* V.725 : หน้าต่าง "ยืนยันการอนุมัติ" (แนบสลิปแยกรายการ · ไม่บังคับ) — ยังไม่กดยืนยัน = คงรออนุมัติ · ยืนยันสำเร็จเท่านั้นจึงย้ายแท็บ */
  var g = S && S.cur;
  A725(r, { job: g && g.req === r ? g.job : {}, done: function () { after(r.job_id, "✅ อนุมัติแล้ว — รอจ่ายเงิน · " + (r.job_no === "รอออกเลข JOB" ? "ยังไม่ออกเลข JOB AD (ออกอัตโนมัติเมื่อจ่ายเงิน + แนบสลิปครบ)" : "JOB " + r.job_no)); },
    close: function (ch) { if (ch && me.isConnected) openView(r.job_id); }, stale: function () { load(); me.isConnected && openView(r.job_id); } });
}
var EV725 = !1;
function ev725() {   /* V.725 : ลบสลิปใน Detail Modal → แสดงข้อมูลล่าสุด (หน้าต่างยืนยันจัดการเอง) */
  if (EV725) return; EV725 = !0;
  window.addEventListener("njacc:slip725", function (e) {
    var d = e.detail || {}, w = document.querySelector(".ca7-dw");
    if (d.act === "add" || document.querySelector(".a725-ov") || !w || !S || !S.cur || !S.cur.req || S.cur.req.id !== d.req_id) return;
    openView(w.dataset.job);
  });
}
function rejectBox(me, r) {
  var f = me.querySelector(".ca7-df"), pick = "";
  f.innerHTML = '<div class="ca7-st r" style="margin:0">ไม่อนุมัติ · JOB ' + esc(r.job_no) + "<small>ไม่ยกเลิก JOB · ไม่ POST / ไม่ออกเลข · ผู้ขอแก้ไขข้อมูลแล้วส่งคำขอใหม่ได้</small></div>" +
    '<div><b>เหตุผลที่ไม่อนุมัติ <span class="ca7-req">*</span></b></div><div class="ca7-rc">' + RS.map(function (t) { return '<button type="button" data-rs="' + esc(t) + '">' + esc(t) + "</button>"; }).join("") + '<button type="button" data-rs="">เหตุผลอื่น — กรอกเอง</button></div>' +
    '<textarea data-rt maxlength="500" placeholder="ระบุเหตุผล / รายละเอียดเพิ่มเติม"></textarea><div class="ca7-dfa"><button type="button" class="ca7-b" data-back>ย้อนกลับ</button><button type="button" class="ca7-b d" data-go disabled>✕ ยืนยันไม่อนุมัติ</button></div>';
  var ta = f.querySelector("[data-rt]"), go = f.querySelector("[data-go]");
  var why = function () { var t = ta.value.trim(); return pick ? (t ? pick + " — " + t : pick) : t; };
  var ok = function () { go.disabled = !why(); };
  ta.addEventListener("input", ok);
  f.onclick = async function (e) {
    var x = e.target.closest("button"); if (!x) return; e.stopPropagation();
    if (x.hasAttribute("data-rs")) { pick = x.dataset.rs; f.querySelectorAll("[data-rs]").forEach(function (y) { y.classList.toggle("on", y === x); }); if (!pick) ta.focus(); ok(); return; }
    if (x.hasAttribute("data-back")) { f.onclick = null; f.innerHTML = footHTML(r); return; }
    if (!x.hasAttribute("data-go") || x.disabled || S.busy) return;
    var rs = why(); if (!rs) { toast("กรุณาระบุเหตุผลที่ไม่อนุมัติ", "err"); return; }
    S.busy = !0; x.disabled = !0;
    try { await rpc("njacc_adv701_reject", { p: { req_id: r.id, reason: rs } }); S.busy = !1; after(r.job_id, "❌ ไม่อนุมัติแล้ว · JOB " + r.job_no + " — ผู้ขอแก้ไขและส่งใหม่ได้"); }
    catch (er) { S.busy = !1; toast(errMsg(er), "err"); x.disabled = !1; if (/STATE/.test(String(er && er.message))) { load(); openView(r.job_id); } }
  };
}
function rnd() { var a = new Uint8Array(12); (window.crypto || window.msCrypto).getRandomValues(a); return Array.prototype.map.call(a, function (x) { return (x % 36).toString(36); }).join(""); }
function payBox(me, r, n) {
  me.querySelectorAll("[data-pf]").forEach(function (x) { x.innerHTML = ""; });
  var box = me.querySelector('[data-item="' + n + '"] [data-pf]'); if (!box) return; var file = null, dr = F725(r.id, n);   /* V.725 : มีสลิปแนบล่วงหน้า = ใช้ไฟล์นั้น */
  box.innerHTML = (dr ? '<div class="ca7-pf"><label>สลิปการโอนเงิน <span class="ca7-hint">ใช้สลิปที่แนบไว้ล่วงหน้า</span></label><div class="ca7-hint">📎 ' + esc(dr.name) + ' — ต้องการเปลี่ยนสลิป ให้ลบสลิปเดิมแล้วแนบใหม่</div><input type="file" data-f hidden disabled><div class="pv" data-pv></div>'
      : '<div class="ca7-pf"><label>สลิปการโอนเงิน <span class="ca7-req">*</span> <span class="ca7-hint">JPG / PNG / PDF ไม่เกิน 5 MB</span></label><input type="file" data-f accept="image/jpeg,image/png,application/pdf,.jpg,.jpeg,.png,.pdf"><div class="pv" data-pv></div>') +
    '<label>วันที่จ่ายเงิน <span class="ca7-req">*</span></label><input type="date" data-d value="' + today() + '" max="' + today() + '"><div class="ca7-hint">ตรวจสอบบัญชีและยอดเงินก่อนยืนยัน · ยืนยันแล้วแก้ไข / จ่ายซ้ำไม่ได้</div>' +
    '<div class="a"><button type="button" class="ca7-b" data-pcancel>ยกเลิก</button><button type="button" class="ca7-b g" data-pgo disabled>✓ ยืนยันจ่ายเงินแล้ว</button></div></div>';
  var fi = box.querySelector("[data-f]"), pv = box.querySelector("[data-pv]"), go = box.querySelector("[data-pgo]"), dt = box.querySelector("[data-d]");
  var ok = function () { go.disabled = !((file || dr) && dt.value); };
  fi.addEventListener("change", function () {
    file = null; pv.innerHTML = ""; if (S.purl) { try { URL.revokeObjectURL(S.purl); } catch (e) {} S.purl = null; }
    var f = fi.files && fi.files[0]; if (!f) { ok(); return; }
    var ty = String(f.type || "").toLowerCase(), ex = (String(f.name || "").split(".").pop() || "").toLowerCase();
    if (!/^(image\/jpeg|image\/png|application\/pdf)$/.test(ty) || !/^(jpe?g|png|pdf)$/.test(ex)) { toast("รองรับเฉพาะไฟล์ JPG / PNG / PDF", "err"); fi.value = ""; ok(); return; }
    if (f.size > MAXF) { toast("ไฟล์ใหญ่เกิน 5 MB", "err"); fi.value = ""; ok(); return; }
    file = f;
    if (ty !== "application/pdf") { S.purl = URL.createObjectURL(f); pv.innerHTML = '<img alt="ตัวอย่างสลิป" src="' + S.purl + '">'; }
    pv.insertAdjacentHTML("beforeend", '<div class="ca7-hint">' + (ty === "application/pdf" ? "📄 " : "") + esc(f.name) + " · " + Math.max(1, Math.round(f.size / 1024)) + " KB</div>");
    ok();
  });
  dt.addEventListener("change", ok); ok();   /* V.725 : มีสลิปแนบล่วงหน้า = พร้อมยืนยันเมื่อมีวันที่จ่าย */
  box.onclick = async function (e) {
    var x = e.target.closest("button"); if (!x) return; e.stopPropagation();
    if (x.hasAttribute("data-pcancel")) { box.onclick = null; box.innerHTML = ""; return; }
    if (!x.hasAttribute("data-pgo") || x.disabled || S.busy) return;
    if (!(file || dr) || !dt.value) return;
    if (dt.value > today()) { toast("วันที่จ่ายห้ามเป็นวันในอนาคต", "err"); return; }
    S.busy = !0; x.disabled = !0; x.textContent = dr ? "กำลังบันทึก…" : "กำลังอัปโหลดสลิป…";
    var ty = dr ? "" : String(file.type).toLowerCase(), ext = ty === "application/pdf" ? "pdf" : ty === "image/png" ? "png" : "jpg";
    var path = dr ? dr.path : r.job_id + "/" + r.id + "/" + n + "-" + rnd() + "." + ext;
    try {
      if (!dr) { var up = await SB().storage.from(BK).upload(path, file, { contentType: ty, upsert: !1, cacheControl: "3600" });
        if (up.error) throw up.error; }
      x.textContent = "กำลังบันทึก…";
      var pr = await rpc("njacc_adv705_pay", { p: { req_id: r.id, item_no: n, pay_date: dt.value, slip_path: path, slip_name: String(dr ? dr.name : file.name || "").slice(0, 150) } });
      S.busy = !1;
      await after(r.job_id, "✅ จ่ายเงินแล้ว — แนบสลิปสำเร็จ · JOB " + r.job_no + (r.item_count > 1 ? " รายการที่ " + n : ""));
      pr && acMsg(pr.auto_close); AP739(r, pr);
    } catch (er) { S.busy = !1; x.disabled = !1; x.textContent = "✓ ยืนยันจ่ายเงินแล้ว"; toast(errMsg(er), "err"); if (/ITEM_PAID|STATE|NOT_APPROVED|ALL_PAID/.test(String(er && er.message))) { load(); openView(r.job_id); } }
  };
}
async function slip(r, n, dl, b) {
  var p = (r.pays || []).find(function (x) { return Number(x.item_no) === n; }); if (!p) return;
  if (!p.slip_path) { toast("ยังไม่มีสลิปโอนเงิน", "err"); return; }   /* V.949 : ลบสลิปแล้ว */
  var w = dl ? null : window.open("", "_blank"); b && (b.disabled = !0);
  try {
    var q = await SB().storage.from(BK).createSignedUrl(p.slip_path, 120, dl ? { download: p.slip_name || !0 } : void 0);
    if (q.error || !q.data || !q.data.signedUrl) throw q.error || new Error("no url");
    if (dl) { var rs = await fetch(q.data.signedUrl); if (!rs.ok) throw new Error("HTTP " + rs.status); var ou = URL.createObjectURL(await rs.blob()), a = document.createElement("a"); a.href = ou; a.download = p.slip_name || "slip"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(ou); }, 15e3); }
    else if (w) { try { w.opener = null; } catch (e) {} w.location.href = q.data.signedUrl; } else location.href = q.data.signedUrl;
  } catch (e) { w && w.close(); toast("เปิดสลิปไม่ได้ — ไม่มีสิทธิ์หรือไฟล์ไม่พบ", "err"); }
  b && (b.disabled = !1);
}

/* ── Export Excel (ตามแท็บ + ตัวกรองที่เลือก · ดึงทีละ 500 รายการ) ── */
async function exportXls(btn) {
  btn.disabled = !0; var lb = btn.innerHTML; btn.textContent = "กำลังส่งออก…";
  try {
    var all = [], off = 0, tot = 1, tab = S.tab;
    while (off < tot && off < 20000) {
      var r = await rpc("njacc_cash_adv807_list", { p: Object.assign(params(500, off), { with_options: !1 }) });   /* V.807 : ตรงกับตัวกรองปัจจุบัน */
      tot = (r && r.total) || 0; all = all.concat((r && r.rows) || []); off += 500; if (!r || !(r.rows || []).length) break;
    }
    var bm = null; try { bm = await bill719(all); } catch (e7) { bm = null; }
    if (tab === "DEPOSIT" && all.length) { try { await DI1026(all); } catch (e1026) {} }   /* V.1026 : Export ตรงกับหน้ารายงาน */   /* V.719 : ชุดเดียวกับหน้ารายงาน */
    await LX(EXURL720); var EX = window.ExcelJS; if (!EX) throw new Error("โหลดไลบรารี Excel ไม่สำเร็จ");   /* V.720 : ExcelJS (มีในระบบแล้ว) เพื่อใส่เส้น */
    var rej = tab === "REJECTED", pend = tab === "PENDING", ap960 = tab === "APPROVED", cl986 = tab === "DEPOSIT";   /* V.986 */   /* V.960 */
    var H = ["#", TABS[tab][1], "JOB No.", "Company", "Customer", "House B/L", "ผู้ส่งคำขอ"].concat(rej ? ["ยอดรวมเก็บลูกค้า", "Grand Total", "เก็บลูกค้าแล้ว", "ผู้ไม่อนุมัติ", "เหตุผล", "สถานะ JOB"] : ["ยอดอนุมัติ", "ยอดรวมเก็บลูกค้า", "Grand Total", "เก็บลูกค้าแล้ว", "สถานะจ่ายเงิน", "INVOICE ADV"]).concat(ap960 ? ["หมายเหตุ", "สถานะปิดงาน"] : cl986 ? ["สถานะปิดงาน", "ผู้ปิดงาน", "วันที่ปิดงาน"] : [])   /* V.986 */.concat(["สถานะรับชุดงาน", "ผู้รับชุดงาน", "วันที่รับชุดงาน"]);   /* V.960 · V.965 */
    var W = (rej ? [6, 17, 18, 34, 28, 18, 18, 16, 16, 18, 16, 36, 16] : [6, 17, 18, 34, 28, 18, 18, 14, 16, 16, 18, 18, 22]).concat(ap960 ? [42, 14] : cl986 ? [14, 18, 18] : [])   /* V.986 */.concat([16, 18, 18]);   /* V.960 · V.965 */   /* V.784 : + Grand Total */
    var nc = rej ? [8, 9] : [8, 9, 10];   /* คอลัมน์จำนวนเงิน (1-based) */
    var M = function (x, i) {
      var head = [i + 1, dtm(rej ? x.rejected_at : pend ? x.requested_at : x.approved_at), x.job_no || "", x.company || "", x.customer || "", x.hbl || "", x.requested_by || ""];   /* Company / Customer = ชื่อเต็ม */
      if (rej) return head.concat([colNum719(bm, x), gtNum784(bm, x), billText719(bm, x), x.rejected_by || "", x.reject_reason || "", x.job_canceled ? "ยกเลิก JOB แล้ว" : x.job_status || ""]);
      return head.concat([pend ? "-" : Number(x.total_real) || 0, colNum719(bm, x), gtNum784(bm, x), billText719(bm, x), pend ? "รออนุมัติ" : payText(x), IL1026(x, pend).length ? IL1026(x, pend).join(", ") : "—"/* V.1026 */]).concat(ap960 ? [String(x.note960 || ""), x.closed_at960 ? "ปิดงานแล้ว" + (x.closed_by960 ? " (" + x.closed_by960 + ")" : "") : ""] : cl986 ? [x.closed_at960 ? "ปิดงานแล้ว" : "", x.closed_at960 ? String(x.closed_by960 || "") : "", x.closed_at960 ? dtm(x.closed_at960) : ""] : [])   /* V.986 */
        .concat([x.recv_at965 ? "รับชุดงานแล้ว" : "", x.recv_by965 || "", x.recv_at965 ? dtm(x.recv_at965) : ""]);   /* V.960 · V.965 */
    };
    var nm = tab === "PENDING" ? "รออนุมัติ" : tab === "REJECTED" ? "ไม่อนุมัติ" : tab === "DEPOSIT" ? "มัดจำตู้" : "อนุมัติแล้ว";
    var wb = new EX.Workbook(), ws = wb.addWorksheet(nm.slice(0, 31));
    ws.columns = W.map(function (w) { return { width: w }; });
    var A = [H].concat(all.map(M)), TH = { style: "thin", color: { argb: "FFD9E2EC" } }, BD = { top: TH, left: TH, bottom: TH, right: TH };
    A.forEach(function (row, ri) {
      var rr = ws.getRow(ri + 1);
      for (var ci = 0; ci < H.length; ci++) { var c = rr.getCell(ci + 1), v = row[ci]; c.value = v === undefined || v === null ? "" : v; c.border = BD;   /* Thin Border ครบทุก Cell */
        if (ri > 0 && nc.indexOf(ci + 1) >= 0 && typeof v === "number") c.numFmt = "#,##0.00"; }
      rr.commit && rr.commit();
    });
    var d = new Date(), fn = "CASH_ADVANCE_" + (tab === "PENDING" ? "PENDING" : tab === "REJECTED" ? "REJECTED" : tab === "DEPOSIT" ? "DEPOSIT" : "APPROVED") + "_" + d.getFullYear() + p2(d.getMonth() + 1) + p2(d.getDate()) + ".xlsx";
    var buf = await wb.xlsx.writeBuffer(), url = URL.createObjectURL(new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" })), lk = document.createElement("a");
    lk.href = url; lk.download = fn; document.body.appendChild(lk); lk.click(); lk.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    toast("ส่งออก Excel " + all.length + " รายการแล้ว", "ok");
  } catch (e) { toast("ส่งออก Excel ไม่สำเร็จ — " + errMsg(e), "err"); }
  btn.disabled = !1; btn.innerHTML = lb;
}

async function quick(b) {   /* V.705 : ปุ่มในคอลัมน์จัดการ → เปิดรายละเอียด + ขั้นตอนเดิม (ยืนยันอนุมัติ / เหตุผลไม่อนุมัติ / แนบสลิปรายการแรกที่ยังไม่จ่าย) */
  var job = b.dataset.qapv || b.dataset.qrej || b.dataset.qpay;
  if (b.dataset.qapv) {   /* V.725 : ปุ่มอนุมัติในรายการ → หน้าต่างยืนยันการอนุมัติ (รายการยังอยู่แท็บรออนุมัติจนกว่าจะยืนยันสำเร็จ) */
    if (b.disabled) return; b.disabled = !0;
    try {
      var g0 = await rpc("njacc_cash_adv705_get", { p_job: job }), r0 = g0 && g0.req; b.disabled = !1;
      if (!r0) return;
      if (r0.status !== "PENDING") { toast("สถานะคำขอเปลี่ยนไปแล้ว — โหลดข้อมูลล่าสุด", "err"); load(); return; }
      K725(); A725(r0, { job: g0.job || {}, done: function () { toast("✅ อนุมัติแล้ว — รอจ่ายเงิน · " + (r0.job_no === "รอออกเลข JOB" ? "ยังไม่ออกเลข JOB AD (ออกอัตโนมัติเมื่อจ่ายเงิน + แนบสลิปครบ)" : "JOB " + r0.job_no), "ok"); load(); }, stale: function () { load(); } });
    } catch (e) { b.disabled = !1; toast(errMsg(e), "err"); }
    return;
  }
  await openView(job);
  var me = document.querySelector(".ca7-dw"), g = S && S.cur; if (!me || !g || !S.sup) return; var r = g.req;
  if (b.dataset.qapv && r.status === "PENDING") approveBox(me, r);
  else if (b.dataset.qrej && r.status === "PENDING") rejectBox(me, r);
  else if (b.dataset.qpay && r.status === "APPROVED") { var n = 0; (r.items || []).some(function (it, i) { var k = i + 1; if (!(r.pays || []).some(function (p) { return Number(p.item_no) === k; })) { n = k; return true; } return false; });
    if (n) { payBox(me, r, n); var it = me.querySelector('[data-item="' + n + '"]'); it && it.scrollIntoView({ block: "nearest" }); } }
}
async function quickSlip(b) {
  var job = b.dataset.qsv || b.dataset.qsd; b.disabled = !0;
  try { var g = await rpc("njacc_cash_adv705_get", { p_job: job }), r = g && g.req; b.disabled = !1;
    if (r && (r.pays || []).length === 1) { slip(r, Number(r.pays[0].item_no), !!b.dataset.qsd, b); return; }
    await openView(job); var s = document.querySelector(".ca7-dw .ca24-slip.has, .ca7-dw .ca7-sl"); s && s.scrollIntoView({ block: "nearest" }); }
  catch (e) { b.disabled = !1; toast(errMsg(e), "err"); }
}
function OFF803(m) { return S !== m || !(m && m.el && m.el.isConnected); }   /* V.803 : หน้าที่ออกไปแล้ว (State เก่า / Element หน้าเดิมไม่อยู่ในจอ) = ไม่รับ Event */
async function render(root, args) {
  args = args || {};
  if (typeof window !== "undefined" && window.__NJ_MOBILE) { var mm = await import("./adv-approve-K7Q2M701.js"); return mm.render(root, args); }   /* มือถือ = CASH ADVANCE Mobile View (Bottom Navigation 4 เมนู) */
  css(); hd735(); closeView();   /* V.735 */
  S = { sup: ((AS && AS.profile) || {}).role === "SUPER_ADMIN", root: root, tab: /^(PENDING|APPROVED|DEPOSIT|REJECTED)$/.test(args.tab || "") ? args.tab : "PENDING", f: { billed: CA774D }, lim: 20, off: 0, rows: [], total: 0, counts: {}, sum: {}, seq: 0, err: "", loading: !1, cur: null, busy: !1 };
  args.tab === "INV" && (S.tab = "APPROVED");   /* V.706 : ลิงก์เดิม tab=INV → อนุมัติแล้ว */
  root.innerHTML = shell();
  var me = S, fo = root.querySelector("[data-f]"); me.el = root.firstElementChild;   /* V.803 */ CA760(fo);   /* V.760 */ S.tab === "REJECTED" && !S.sup && (S.tab = "PENDING"); RB807(fo);   /* V.807 */
  var readF = function () { var f = {}; ["date_from", "date_to", "job_no", "company", "customer", "hbl", "company_x", "customer_x", "ptype", "inv_no", "billed", "bil_date960", "sc960"].forEach(function (k) { var el = fo.elements[k]; f[k] = el ? (el.type === "checkbox" ? (el.checked ? "1" : "") : String(el.value || "").trim()) : ""; });   /* V.960 */ return f; };
  fo.addEventListener("submit", function (e) { e.preventDefault(); if (OFF803(me)) return; S.f = readF(); S.off = 0; load(); });
  /* V.802 : ค้นหา Real-Time — ช่องพิมพ์ (JOB No. / House B/L / INVOICE AD) Debounce 280 ms · Dropdown / วันที่ = ทันที → ตัวกรองเดิม (readF) · หน้า 1 · load() เดิม ภายในแท็บสถานะปัจจุบัน (กันผลเก่าด้วย S.seq เดิม) · เงื่อนไขไม่เปลี่ยน = ไม่เรียกซ้ำ */
  var t802r = 0, k802 = ["date_from", "date_to", "job_no", "company", "customer", "hbl", "company_x", "customer_x", "ptype", "inv_no", "billed", "bil_date960", "sc960"];   /* V.960 */
  var go802 = function () { t802r = 0; if (OFF803(me)) return; var f = readF(); if (k802.every(function (k) { return String(f[k] || "") === String((S.f || {})[k] || ""); })) return; S.f = f; S.off = 0; load(); };
  var on802 = function (e) { if (OFF803(me) || !e.target || !e.target.name || e.isComposing) return; clearTimeout(t802r); t802r = setTimeout(go802, e.target.type === "text" || e.target.type === "search" || (e.target.tagName === "INPUT" && !e.target.type) ? 280 : 0); };
  fo.addEventListener("input", on802); fo.addEventListener("change", on802); fo.addEventListener("compositionend", on802);
  fo.addEventListener("change", function () { SY960(fo); }); SY960(fo);   /* V.960 */
  root.addEventListener("click", function (e) {
    if (OFF803(me)) return; var nm = e.target.closest && e.target.closest(".ca7-nm[data-full]"); if (nm && root.contains(nm) && !(window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches)) { toast(nm.dataset.full, "ok"); return; }   /* V.720 : แตะชื่อ (จอสัมผัส) · V.722 : เมาส์ = Tooltip + คลิกแถว */
    var rv965 = e.target.closest && e.target.closest("[data-rv965]");
    if (rv965 && root.contains(rv965)) { rv965.disabled = !0; OR965(rv965.dataset.rv965, !0); return; }   /* V.965 */
    var nt960 = e.target.closest && e.target.closest("[data-nt960]");
    if (nt960 && root.contains(nt960)) { OE960(nt960.dataset.nt960); return; }   /* V.960 : คลิกช่องหมายเหตุ = แก้ไข */
    var b = e.target.closest("button");
    if (!b) { var tr7 = e.target.closest && e.target.closest(".ca7-t tbody tr[data-row]"); if (tr7 && root.contains(tr7) && !e.target.closest("a,input,select,textarea,label") && !(window.getSelection && String(window.getSelection()).trim())) { openView(tr7.dataset.row); } return; }   /* V.722 : คลิกแถว (ไม่รวมปุ่ม / ลิงก์ / การลากเลือกข้อความ) */
    if (!root.contains(b)) return;
    if (b.dataset.tab) { if (S.tab !== b.dataset.tab && (b.dataset.tab !== "REJECTED" || S.sup)) { S.tab = b.dataset.tab; S.off = 0; RB807(fo); load(); }   /* V.807 */ return; }
    if (b.hasAttribute("data-rf") || b.hasAttribute("data-rt1049")/* V.1049 : ลองใหม่ */) { load(); return; }
    if (b.hasAttribute("data-xl")) { exportXls(b); return; }
    if (b.hasAttribute("data-clr")) { fo.reset(); S.f = { billed: BD807(S.tab) }; SY960(fo); S.off = 0; load(); return;   /* V.807 · V.960 */ }   /* V.774 */
    if (b.hasAttribute("data-ft")) { fo.classList.toggle("open"); return; }
    if (b.hasAttribute("data-pv")) { S.off = Math.max(0, S.off - S.lim); load(); return; }
    if (b.hasAttribute("data-nx")) { S.off += S.lim; load(); return; }
    if (b.dataset.pg) { S.off = (Number(b.dataset.pg) - 1) * S.lim; load(); return; }
    if (b.dataset.un965) { OR965(b.dataset.un965, !1); return; }   /* V.965 */
    if (b.dataset.cl960) { OC960(b.dataset.cl960, !0); return; }   /* V.960 */
    if (b.dataset.ro960) { OC960(b.dataset.ro960, !1); return; }
    if (b.dataset.view) { openView(b.dataset.view); return; }
    if (b.dataset.qapv || b.dataset.qrej || b.dataset.qpay) { quick(b); return; }
    if (b.dataset.qsv || b.dataset.qsd) { quickSlip(b); return; }
  });
  root.addEventListener("change", function (e) { if (OFF803(me) || !e.target.matches("[data-lim]")) return; S.lim = Number(e.target.value) || 20; S.off = 0; load(); });
  window.addEventListener("hashchange", function hc() { if (OFF803(me)) { window.removeEventListener("hashchange", hc); return; } closeView(); });
  document.addEventListener("keydown", function kd(e) { if (OFF803(me)) { document.removeEventListener("keydown", kd); return; } if (e.key === "Escape" && !S.busy) closeView(); });
  if (args.job) {   /* เปิดจาก DOCUMENT → ADVANCE (#/cash-advance?job=…) : เลือกแท็บตามสถานะจริง แล้วเปิดรายละเอียด JOB */
    try {
      var g = await rpc("njacc_cash_adv705_get", { p_job: String(args.job) }); var st = g && g.req && g.req.status; if (st) S.tab = st === "PAID" || st === "APPROVED" ? ((await DQ808(g.req)) ? "DEPOSIT" : "APPROVED") : st === "REJECTED" && !S.sup ? "PENDING" : st; RB807(fo);   /* V.807 */
    } catch (e) {}
  }
  await load();
  args.job && S === me && openView(String(args.job));
  /* ตรวจรายการใหม่ทุก 60 วินาที (เฉพาะเมื่อหน้านี้เปิดอยู่และมองเห็น · ไม่รบกวนขณะเปิดรายละเอียด) */
  var tk = setInterval(function () {
    if (OFF803(me) || !root.isConnected || !root.querySelector(".ca7")) { clearInterval(tk); return; }
    if (document.hidden || S.loading || S.busy || document.querySelector(".ca7-dw")) return;
    load();
  }, 6e4);
  var tk1026 = setInterval(function () {   /* V.1026 : แท็บ มัดจำตู้ — ตรวจเลข INVOICE NJ ซ้ำทุก 15 วินาที (เฉพาะคอลัมน์ · เบา) */
    if (OFF803(me) || !root.isConnected || !root.querySelector(".ca7")) { clearInterval(tk1026); return; }
    if (document.hidden || S.loading || S.busy || S.tab !== "DEPOSIT" || document.querySelector(".ca7-dw")) return;
    RF1026();
  }, 15e3);
}
/* ═══ V.760 · CASH ADVANCE : แถบค้นหาทุกแท็บสถานะ — วันที่ (เงื่อนไขเดิม) / JOB No. / Company / Customer / House B/L / ประเภท / INVOICE AD / เก็บลูกค้าแล้ว
   Company / Customer / ประเภท = Dropdown ค้นหาได้ (ตัวเลือกจากข้อมูล CASH ADVANCE จริงในสิทธิ์ผู้ใช้ : njacc_cash_adv704_list.options · RUN-760) · เก็บลูกค้าแล้ว = ทั้งหมด / เก็บลูกค้าแล้ว / ไม่วางบิล
   (กรองที่ Server จากผล njacc_cash_adv719_bill เดียวกับคอลัมน์ "เก็บลูกค้าแล้ว") · INVOICE AD = เลข INVOICE ADV ที่เชื่อมกับรายการจริง (บางส่วน · ไม่แยกพิมพ์เล็ก–ใหญ่)
   ค่าทั้งหมดอยู่ใน <form data-f> เดิม (hidden input ตามชื่อพารามิเตอร์) → กด "ค้นหา" = submit เดิม (หน้า 1) · "ล้างกรอง" = reset เดิม ═══ */
var CA760O = null, CA760A = "ทั้งหมด", CA760B = [["none", "ไม่วางบิล"], ["match", "วางบิลแล้ว"], ["diff", "ยอดไม่ตรงกัน"], ["check", "รอตรวจสอบข้อมูล"]];   /* V.784 */
function DH760(nm, k, more) {
  return '<div class="ca760-l' + (more ? " ca7-more" : "") + '"><span>' + esc({ co: "Company", cu: "Customer", ty: "ประเภท", bl: "เก็บลูกค้าแล้ว" }[k]) + '</span><div class="ca760-dd" data-dd760="' + k + '"><input type="hidden" name="' + nm + '" value="' + (k === "bl" ? CA774D : "") + '">' +
    '<button type="button" class="ca760-tg" aria-haspopup="listbox" aria-expanded="false"><span class="ca760-tx">' + CA760A + '</span><span class="ca760-cr" aria-hidden="true"></span></button>' +
    '<div class="ca760-pan" hidden>' + (k === "bl" ? "" : '<div class="ca760-sw"><input type="text" class="ca760-s" autocomplete="off" placeholder="พิมพ์ค้นหา…" aria-label="ค้นหาตัวเลือก"></div>') + '<div class="ca760-ls" role="listbox"></div></div></div></div>';
}
function CS760() {
  try {
    if (document.getElementById("ca760-css")) return;
    var s = document.createElement("style"); s.id = "ca760-css"; var F = ".ca7-f.ca760";
    s.textContent = [
      F + "{gap:10px 10px;padding:12px 14px;border-color:#E2E8F0;border-radius:12px;align-items:flex-end}",
      F + " label," + F + " .ca760-l{display:flex;flex-direction:column;gap:4px;font-size:12px;color:#334155;font-weight:600;min-width:0;flex:0 0 auto}",
      F + " input{height:36px;border:1px solid #CBD5E1;border-radius:8px;padding:0 10px;font-size:13px;color:#0F172A;background:#fff;outline:none}",
      F + " input[type=date]{width:136px}" + F + " .w1{width:150px}",
      F + " input:focus," + F + " .ca760-tg:focus-visible," + F + " .ca760-dd.open .ca760-tg{border-color:#2563EB;box-shadow:0 0 0 3px rgba(37,99,235,.15)}",
      F + " .ca760-dd{position:relative;height:36px}",
      F + " [data-dd760=co]," + F + " [data-dd760=cu]{width:200px}" + F + " [data-dd760=ty]{width:170px}" + F + " [data-dd760=bl]{width:150px}",
      F + " .ca760-tg{display:flex;align-items:center;width:100%;height:36px;margin:0;padding:0 30px 0 10px;border:1px solid #CBD5E1;border-radius:8px;background:#fff;color:#0F172A;font:inherit;font-size:13px;font-weight:600;text-align:left;cursor:pointer;outline:none;position:relative}",
      F + " .ca760-tx{flex:1 1 auto;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}",
      F + " .ca760-dd:not(.on) .ca760-tx{color:#64748B;font-weight:500}",
      F + " .ca760-cr{position:absolute;right:12px;top:50%;width:7px;height:7px;margin-top:-5px;border-right:2px solid #64748B;border-bottom:2px solid #64748B;transform:rotate(45deg);pointer-events:none}",
      F + " .ca760-dd.open .ca760-cr{margin-top:-1px;transform:rotate(-135deg)}",
      F + " .ca760-pan{position:fixed;z-index:3000;display:flex;flex-direction:column;background:#fff;border:1px solid #E2E8F0;border-radius:10px;box-shadow:0 8px 24px rgba(15,23,42,.14);overflow:hidden;font-weight:400}",
      F + " .ca760-pan[hidden]{display:none}",
      F + " .ca760-sw{padding:8px;border-bottom:1px solid #F1F5F9;flex:0 0 auto}",
      F + " .ca760-s{width:100%!important;height:34px!important}",
      F + " .ca760-ls{flex:1 1 auto;overflow-y:auto;overflow-x:hidden;padding:4px 0;overscroll-behavior:contain}",
      F + " .ca760-it{display:flex;align-items:center;gap:10px;min-height:38px;padding:7px 12px;cursor:pointer;font-size:13px;color:#0F172A;line-height:1.3}",
      F + " .ca760-it.act{background:#F5F8FF}" + F + " .ca760-it.sel{background:#E0EDFF}",
      F + " .ca760-rd{position:relative;flex:0 0 18px;width:18px;height:18px;border:1.5px solid #94A3B8;border-radius:50%;background:#fff}",
      F + " .ca760-it.sel .ca760-rd{border-color:#DC2626}",
      F + " .ca760-it.sel .ca760-rd::after{content:'';position:absolute;left:3px;top:3px;width:9px;height:9px;border-radius:50%;background:#DC2626}",
      F + " .ca760-lb{flex:1 1 auto;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}",
      F + " .ca760-it.sel .ca760-lb{font-weight:600}",
      F + " .ca760-em{padding:10px 12px;color:#64748B;font-size:12.5px}",
      F + " .ca7-b{height:36px;padding:0 14px;border-radius:8px}",
      "@media (max-width:900px){" + F + " .ca7-more{display:none}" + F + ".open .ca7-more{display:flex}}"   /* Tablet : ปุ่ม Filter เดิม */
    ].join("");
    document.head.appendChild(s);
  } catch (e) {}
}
function CA760(fo) {
  try {
    if (!fo || fo.__ca760) return; fo.__ca760 = 1; CS760();
    var D = [];
    var items = function (k) {
      var o = (S && S.opt) || {}, L = k === "bl" ? CA760B.map(function (x) { return { v: x[0], t: x[1] }; }) : ((k === "co" ? o.companies : k === "cu" ? o.customers : o.types) || []).map(function (v) { var t = String(v == null ? "" : v).trim(); return { v: t, t: t }; }).filter(function (x, i, A) { return x.v && A.findIndex(function (y) { return y.v.toLowerCase() === x.v.toLowerCase(); }) === i; });
      k !== "bl" && L.sort(function (a, b) { return a.t.localeCompare(b.t, "th"); });
      if (k === "bl" && S && S.tab === "APPROVED") return BL960.map(function (x) { return { v: x[0], t: x[1] }; }).concat([{ v: "", t: CA760A }]);   /* V.960 : วางบิลแล้ว / ไม่วางบิล / ยอดไม่ตรงกัน / ทั้งหมด */
      return [{ v: "", t: CA760A }].concat(L);
    };
    fo.querySelectorAll("[data-dd760]").forEach(function (w) {
      var k = w.getAttribute("data-dd760"), hid = w.querySelector("input[type=hidden]"), tg = w.querySelector(".ca760-tg"), tx = w.querySelector(".ca760-tx"), pan = w.querySelector(".ca760-pan"), s = w.querySelector(".ca760-s"), ls = w.querySelector(".ca760-ls"), vis = [], act = -1;
      var text = function (v) { if (!v) return CA760A; var f = items(k).find(function (x) { return x.v === v; }); return f ? f.t : v; };
      var sync = function () { var v = hid.value, t = text(v); tx.textContent = t; tg.title = t; w.classList.toggle("on", !!v); };
      var mark = function (i) { vis.forEach(function (e, j) { e.classList.toggle("act", j === i); }); act = i; vis[i] && vis[i].scrollIntoView({ block: "nearest" }); };
      var paint = function () {
        var q = s ? s.value.trim().toLowerCase() : "", cur = hid.value; ls.innerHTML = ""; vis = []; var n = 0;
        items(k).forEach(function (o) {
          if (q && o.v && o.t.toLowerCase().indexOf(q) < 0) return;
          var e = document.createElement("div"), on = o.v === cur; e.className = "ca760-it" + (on ? " sel" : ""); e.setAttribute("role", "option"); e.setAttribute("aria-selected", on ? "true" : "false"); e.dataset.v = o.v;
          e.innerHTML = '<span class="ca760-rd" aria-hidden="true"></span><span class="ca760-lb"></span>'; e.lastChild.textContent = o.t; e.lastChild.title = o.t; ls.appendChild(e); vis.push(e); o.v && n++;
        });
        if (!n && k !== "bl") { var m = document.createElement("div"); m.className = "ca760-em"; m.textContent = q ? "ไม่พบรายการ" : (S && S.opt ? "ไม่มีข้อมูล" : "กำลังโหลด…"); ls.appendChild(m); }
        mark(Math.max(0, vis.findIndex(function (e) { return e.classList.contains("sel"); })));
      };
      var place = function () {
        var b = tg.getBoundingClientRect(), W = Math.min(Math.max(b.width, 240), 380, innerWidth - 16), dn = innerHeight - b.bottom - 12, up = b.top - 12, top = dn >= 220 || dn >= up;
        pan.style.width = W + "px"; pan.style.left = Math.max(8, Math.min(b.left, innerWidth - W - 8)) + "px"; pan.style.maxHeight = Math.max(150, Math.min(380, top ? dn : up)) + "px";
        if (top) { pan.style.top = b.bottom + 4 + "px"; pan.style.bottom = "auto"; } else { pan.style.top = "auto"; pan.style.bottom = innerHeight - b.top + 4 + "px"; }
      };
      var out = function (ev) { w.contains(ev.target) || close(); }, scl = function (ev) { pan.contains(ev.target) || close(); }, rsz = function () { close(); };
      var close = function (back) {
        if (pan.hidden) return; pan.hidden = !0; w.classList.remove("open"); tg.setAttribute("aria-expanded", "false"); CA760O === close && (CA760O = null);
        document.removeEventListener("mousedown", out, !0); removeEventListener("scroll", scl, !0); removeEventListener("resize", rsz); back && tg.focus();
      };
      var open = function () {
        CA760O && CA760O !== close && CA760O(); CA760O = close; s && (s.value = "");
        place(); pan.hidden = !1; w.classList.add("open"); tg.setAttribute("aria-expanded", "true"); paint();
        var e = ls.querySelector(".ca760-it.sel"); e && (ls.scrollTop = Math.max(0, e.offsetTop - (ls.clientHeight - e.offsetHeight) / 2));
        document.addEventListener("mousedown", out, !0); addEventListener("scroll", scl, !0); addEventListener("resize", rsz); (s || tg).focus();
      };
      var pick = function (v) { var o802 = hid.value; hid.value = v; sync(); close(!0); o802 !== v && hid.dispatchEvent(new Event("change", { bubbles: !0 }));   /* V.802 : เลือก = ค้นหาทันที */ };
      var key = function (ev) {
        var K = ev.key;
        if (K === "ArrowDown" || K === "ArrowUp") { ev.preventDefault(); if (pan.hidden) return open(); vis.length && mark((act + (K === "ArrowDown" ? 1 : -1) + vis.length) % vis.length); }
        else if (K === "Enter" && !pan.hidden) { ev.preventDefault(); vis[act] && pick(vis[act].dataset.v); }
        else if (K === "Escape" && !pan.hidden) { ev.preventDefault(); ev.stopPropagation(); close(!0); }
        else if (K === "Tab") close();
      };
      tg.addEventListener("click", function () { pan.hidden ? open() : close(); });
      tg.addEventListener("keydown", key); s && s.addEventListener("keydown", key); s && s.addEventListener("input", paint);
      ls.addEventListener("mousedown", function (ev) { ev.preventDefault(); });
      ls.addEventListener("click", function (ev) { var e = ev.target.closest(".ca760-it"); e && pick(e.dataset.v); });
      ls.addEventListener("mousemove", function (ev) { var i = vis.indexOf(ev.target.closest(".ca760-it")); i >= 0 && i !== act && mark(i); });
      D.push(sync); sync();
    });
    fo.addEventListener("reset", function () { CA760O && CA760O(); fo.querySelectorAll("[data-dd760] input[type=hidden]").forEach(function (h) { var d0 = h.name === "billed" ? BD807(S && S.tab) : "";   /* V.807 */ h.value = d0; h.defaultValue = d0; });   /* V.774 */ setTimeout(function () { D.forEach(function (f) { f(); }); }, 0); });
    fo.__ca760s = function () { D.forEach(function (f) { f(); }); };
  } catch (e) { try { console.warn("CA760", e); } catch (_) {} }
}
/* ═══ V.774 · CASH ADVANCE → หน้ารายงาน : ตัวกรอง "เก็บลูกค้าแล้ว" ค่าเริ่มต้น = "ไม่วางบิล" (billed = not)
   เปิดหน้า / เข้าเมนูอีกครั้ง / รีเฟรชหน้าเว็บ / ล้างกรอง = ไม่วางบิล ทุกครั้ง (ไม่จำค่าครั้งก่อน) · เลือก "เก็บลูกค้าแล้ว" เอง = เฉพาะที่เก็บลูกค้าแล้ว · "ทั้งหมด" ยังเลือกได้
   กรองที่ Server เดิม (njacc_cash_adv704_list · billed · ผล njacc_cash_adv719_bill) ร่วมกับช่องค้นหา + แท็บสถานะ → จำนวน / ยอดรวม / Export = ชุดเดียวกัน · เงื่อนไขคำนวณสถานะเดิม
   Badge เมนู (SUPER_ADMIN) = จำนวนรออนุมัติทั้งหมดเหมือนเดิม (ไม่ถูกตัวกรองเริ่มต้นนี้ลดลง) ═══ */
var CA774D = "";   /* V.784 : ค่าเริ่มต้น = ทั้งหมด (เดิม V.774 = ไม่วางบิล) */
function BG774() {
  try {
    if (!S || !S.sup || !S.f.billed || S.f.date_from || S.f.date_to || S.f.job_no || S.f.company || S.f.customer || S.f.hbl || S.f.q || S.f.company_x || S.f.customer_x || S.f.ptype || S.f.inv_no) return;
    rpc("njacc_cash_adv704_list", { p: { tab: "PENDING", sub: "ALL", invoice_tab: null, limit: 1, offset: 0, with_options: !1 } }).then(function (r) { r && r.counts && badgeSet(r.counts); }, function () {});
  } catch (e) {}
}
/* ═══ V.1026 (local1026 · RUN-1026) · CASH ADVANCE → มัดจำตู้ : คอลัมน์ INVOICE ADV แสดงเลข INVOICE NJ ของ ACCOUNTING — SERVICE ที่ Company + House B/L ตรงกันทั้ง 2 ช่อง
   แสดงผลเท่านั้น — เก็บในช่อง inv1026 ของแถว (ไม่แตะ inv_count / inv_nos เดิม → ปุ่ม / สถานะ / เงื่อนไขปิดงาน / ยอด / ตัวนับ ไม่เปลี่ยน) · เฉพาะแท็บ มัดจำตู้
   ดึงครั้งเดียวต่อหน้า (Batch 500 JOB) หลังโหลดรายการ + ตรวจซ้ำอัตโนมัติทุก 15 วินาทีขณะเปิดแท็บนี้ (วาดใหม่เฉพาะเมื่อเลขเปลี่ยน) → ออก / แก้ / ยกเลิก INVOICE NJ แล้วแสดงเองไม่ต้อง REFRESH
   ยังไม่รัน RUN-1026 / เรียกไม่สำเร็จ = แสดงตามเดิม ═══ */
async function DI1026(rows) {
  var ids = [], seen = {};
  (rows || []).forEach(function (x) { x && x.job_id && !seen[x.job_id] && (seen[x.job_id] = 1, ids.push(x.job_id)); });
  var m = {}, dm = {};
  for (var i = 0; i < ids.length; i += 500) {
    var r = await rpc("njacc_dep1026_inv", { p: { job_ids: ids.slice(i, i + 500) } });
    ((r && r.rows) || []).forEach(function (b) { b && b.job_id && (m[b.job_id] = Array.isArray(b.inv_nos) ? b.inv_nos : [], (b.inv || []).forEach(function (v) { v && v.no && v.date && ((dm[b.job_id] = dm[b.job_id] || {})[String(v.no).trim()] = v.date); })); });
    ((r && r.dates) || []).forEach(function (v) { v && v.job_id && v.no && v.date && ((dm[v.job_id] = dm[v.job_id] || {}), dm[v.job_id][String(v.no).trim()] || (dm[v.job_id][String(v.no).trim()] = v.date)); });   /* V.1027 */
  }
  (rows || []).forEach(function (x) { x && (x.inv1026 = m[x.job_id] || [], x.dt1027 = dm[x.job_id] || {}); });
  return m;
}
function IL1026(x, pend) {   /* เลขที่แสดงในช่อง INVOICE ADV : ของเดิม (ถ้ามี) + เลขที่จับคู่ได้ — ไม่ซ้ำ */
  if (pend || !x) return [];
  var out = [], seen = {}, add = function (n) { n = String(n == null ? "" : n).trim(); n && !seen[n] && (seen[n] = 1, out.push(n)); };
  Number(x.inv_count) > 0 && (x.inv_nos || []).forEach(add);
  (x.inv1026 || []).forEach(add);
  return out;
}
async function RF1026() {   /* ตรวจซ้ำเฉพาะคอลัมน์ (เบา) — วาดใหม่เมื่อเลขเปลี่ยนเท่านั้น */
  if (!S || S.tab !== "DEPOSIT" || !S.rows || !S.rows.length) return;
  var S0 = S, my = S.seq, rows = S.rows, sig = function () { return rows.map(function (x) { return (x.inv1026 || []).join(",") + "~" + JSON.stringify(x.dt1027 || {}); }).join("|"); }, a = sig();
  try { await DI1026(rows); } catch (e) { return; }
  if (S !== S0 || my !== S.seq || S.rows !== rows || S.loading) return;
  sig() !== a && paint();
}
/* ═══ V.1027 (local1027 · RUN-1027) · CASH ADVANCE → มัดจำตู้ : คอลัมน์ DATE ต่อจาก INVOICE ADV = วันที่ออก INVOICE NJ ของเลขนั้นโดยตรง (DD/MM/YYYY · ไม่มีเวลา)
   บรรทัดตรงกับเลขในช่อง INVOICE ADV ทีละบรรทัด · ไม่มีเลข = "—" · มีเลขแต่ไม่มีวันที่ = "—" ในบรรทัดนั้น · เฉพาะแท็บ มัดจำตู้ ═══ */
function DD1027(v) { var p = String(v == null ? "" : v).slice(0, 10).split("-"); return p.length === 3 && p[0].length === 4 ? p[2] + "/" + p[1] + "/" + p[0] : ""; }
function DT1027(x, nos) {
  if (!S || S.tab !== "DEPOSIT") return "";
  var m = (x && x.dt1027) || {};
  return '<td class="ca7-dt1027" style="white-space:nowrap">' + (nos && nos.length ? nos.map(function (n) { return '<span style="font-weight:600">' + (DD1027(m[n]) || "—") + "</span>"; }).join("<br>") : "—") + "</td>";
}
export{render};

/* ═══ V.784 · CASH ADVANCE (Desktop) : Grand Total + สถานะ "เก็บลูกค้าแล้ว" 4 แบบ (njacc_cash_adv784_bill · RUN-784 · เชื่อมด้วย JOB ID)
   Grand Total = ACCOUNTING → ADVANCE Grand Total (Σ total_amount ของ INVOICE ADV ที่ POST แล้วของ JOB · นับแต่ละใบครั้งเดียว) · ไม่มี / ระบุไม่ได้ = —
   ไม่วางบิล (แดงอ่อน) · วางบิลแล้ว = วางบิลจริง + ยอดตรง (เขียวอ่อน) · ยอดไม่ตรงกัน (ส้มอ่อน) · รอตรวจสอบข้อมูล (เทา) — เทียบเงินที่ Server เป็นจำนวนสตางค์ ═══ */
var ST784 = {
  none: ["r", "ไม่วางบิล", "ยังไม่มี INVOICE ADV ที่ POST แล้วของ JOB นี้"],
  match: ["g", "วางบิลแล้ว", "วางบิลแล้ว · ยอดรวมเก็บลูกค้า = Grand Total"],
  diff: ["o", "ยอดไม่ตรงกัน", "วางบิลแล้ว · ยอดรวมเก็บลูกค้า ≠ Grand Total"],
  check: ["x", "รอตรวจสอบข้อมูล", "วางบิลแล้ว แต่ข้อมูลเบิกเงิน / Grand Total ไม่ครบ"]
};
function gt784(b) { return b && b.grand != null && b.grand !== "" && isFinite(Number(b.grand)) ? Number(b.grand) : null; }
function gtTd784(x) { var g = gt784(b719(x)); return '<td class="r">' + (g == null ? "—" : fm(g)) + "</td>"; }
function gtNum784(m, x) { var g = gt784(m && x && m[x.job_id]); return g == null ? "—" : g; }

/* ═══ V.807 · CASH ADVANCE : แท็บหลัก 3 แท็บ = รออนุมัติ / อนุมัติแล้ว / มัดจำตู้ (สถานะจริงในฐานข้อมูลเดิม · ไม่สร้างสถานะใหม่)
   มัดจำตู้ = คำขอที่อนุมัติแล้ว (APPROVED / PAID) และมีรายการประเภท "ค่ามัดจำตู้" / "มัดจำตู้" (njacc_adv807_dep · RUN-807) → ไม่แสดงซ้ำในแท็บอนุมัติแล้ว
   ไม่อนุมัติ : ซ่อนจากแท็บปกติ · SUPER_ADMIN ดูย้อนหลังได้จากปุ่ม "ประวัติไม่อนุมัติ" (ข้อมูล / เหตุผล / ปุ่มไม่อนุมัติเดิม)
   เก็บลูกค้าแล้ว : ตัวกรองแยกตามแท็บ — อนุมัติแล้ว ค่าเริ่มต้น "รายการที่ต้องติดตาม" (ไม่วางบิล / ยอดไม่ตรงกัน / รอตรวจสอบข้อมูล) · แท็บอื่นค่าเริ่มต้น "ทั้งหมด"
   เปลี่ยนแท็บ / เข้าหน้าใหม่ / ล้างกรอง = คืนค่าเริ่มต้นของแท็บนั้น · สถานะวางบิลจาก njacc_cash_adv784_bill เดิม (ทศนิยม 2 ตำแหน่ง) · รายการ = njacc_cash_adv807_list (RUN-807 · อ่านอย่างเดียว) ═══ */
/* ═══ V.960 (RUN-960) · CASH ADVANCE → อนุมัติแล้ว
   (1) คอลัมน์ "หมายเหตุ" ต่อจาก INVOICE ADV — หลายบรรทัด · บันทึกลงฐานข้อมูลจริง (njacc_adv960_note) · แยกตามรายการ (req_id)
   (2) ปุ่ม "ปิดงาน" / "เปิดงานอีกครั้ง" (SUPER_ADMIN) — njacc_adv960_close · เป็นสถานะการติดตามของ CASH ADVANCE เท่านั้น
       ไม่แตะสถานะจ่ายเงิน / วางบิล / INVOICE ADV · ไม่ลบรายการ · ปิดแล้วหายจากตารางทันทีโดยไม่ต้องรีเฟรช + ปรับ KPI ทันที
   (3) ตัวกรอง "เก็บลูกค้าแล้ว" = วางบิลแล้ว / ไม่วางบิล / ยอดไม่ตรงกัน / ทั้งหมด (ค่าเริ่มต้น)
       "วางบิลแล้ว" ต้องเลือกวันที่วางบิล (njacc_invoices.invoice_date) ก่อนจึงแสดงข้อมูล
   (4) Checkbox "แสดงงานปิดแล้ว" ข้างตัวกรอง — ไม่เพิ่มตัวเลือกที่ 5
   ตัวเลือกเดิม "รายการที่ต้องติดตาม" / "รอตรวจสอบข้อมูล" ซ่อนจาก Dropdown เท่านั้น สถานะจริงในฐานข้อมูลไม่ถูกลบ ═══ */
var BL960 = [["match", "วางบิลแล้ว"], ["none", "ไม่วางบิล"], ["diff", "ยอดไม่ตรงกัน"]];
/* ═══ V.965 (RUN-965) · CASH ADVANCE : ปุ่มติ๊ก "รับชุดงาน" ในคอลัมน์จัดการ
   บันทึกถาวรที่ njacc_adv_req701.ca965_recv_at / ca965_recv_by ผ่าน njacc_adv965_receive
   แยกตามรายการ (req_id) · ไม่แตะสถานะจ่ายเงิน / เก็บลูกค้าแล้ว / ปิดงาน / หมายเหตุ
   SUPER_ADMIN ยกเลิกกรณีกดผิดได้ (ยืนยันก่อน · บันทึกประวัติที่ njacc_audit_logs)
   แสดงทุกแท็บ : รออนุมัติ / อนุมัติแล้ว / มัดจำตู้ / ไม่อนุมัติ ═══ */
function ST965() {
  try {
    if (document.getElementById("st965-css")) return "";
    var e = document.createElement("style"); e.id = "st965-css";
    e.textContent = ".ca7-rv965{display:inline-flex;align-items:center;gap:5px;padding:2px 9px;border-radius:999px;background:#DCFCE7;color:#15803D;font-size:11px;font-weight:700;white-space:nowrap;margin-right:4px}"
      + ".ca7-rvb965{display:inline-flex;align-items:center;gap:5px;white-space:nowrap}"
      + ".ca7-rvb965 input{width:14px;height:14px;margin:0;cursor:pointer}";
    document.head.appendChild(e);
  } catch (x) {}
  return "";
}
function RC965(x) {
  /* ช่องติ๊กรับชุดงาน / ป้ายรับแล้ว (+ ปุ่มยกเลิกของ SUPER_ADMIN) */
  if (!x || !x.req_id) return "";
  ST965();
  var id = esc(x.req_id);
  if (x.recv_at965) {
    var ti = "รับชุดงานเมื่อ " + esc(dtm(x.recv_at965)) + (x.recv_by965 ? " โดย " + esc(x.recv_by965) : "");
    return '<span class="ca7-rv965" data-rvs965="' + id + '" title="' + ti + '">✅ รับชุดงานแล้ว</span>'
      + (S.sup ? '<button type="button" class="ca7-b" data-un965="' + id + '" title="SUPER_ADMIN : ยกเลิกการรับชุดงาน (กดผิด)">↩ ยกเลิกรับชุดงาน</button>' : "");
  }
  return '<label class="ca7-rvb965" title="ติ๊กเมื่อได้รับชุดเอกสารของ JOB นี้แล้ว"><input type="checkbox" data-rv965="' + id + '"><span>รับชุดงาน</span></label>';
}
async function OR965(id, on) {
  /* on = true : ติ๊กทันที · on = false : ยกเลิก (SUPER_ADMIN · ยืนยันก่อน) */
  var x = (S.rows || []).filter(function (r) { return String(r.req_id) === String(id); })[0];
  if (!x) return;
  var go = async function () {
    try {
      var r = await rpc("njacc_adv965_receive", { p: { req_id: id, receive: !!on } });
      x.recv_at965 = on ? ((r && r.recv_at) || new Date().toISOString()) : null;
      x.recv_by965 = on ? ((r && r.recv_by) || null) : null;
      paint();
      toast(on ? "รับชุดงาน " + (x.job_no || "") + " แล้ว" : "ยกเลิกรับชุดงาน " + (x.job_no || "") + " แล้ว", "ok");
      return !1;
    } catch (e) {
      paint();
      toast((on ? "บันทึกรับชุดงานไม่สำเร็จ — " : "ยกเลิกรับชุดงานไม่สำเร็จ — ") + (e && e.message || e), "err");
      return !0;
    }
  };
  if (on) { await go(); return; }
  MD960("ยืนยันยกเลิกรับชุดงาน",
    "ยกเลิกสถานะรับชุดงานของ <b>" + esc(x.job_no || "") + "</b> ?<br><br>ระบบจะบันทึกประวัติการเปลี่ยนแปลงไว้<br>สถานะจ่ายเงิน / เก็บลูกค้าแล้ว / ปิดงาน ไม่เปลี่ยนแปลง",
    "ยกเลิกรับชุดงาน", "d", go);
}
function ST960() {
  try {
    if (document.getElementById("st960-css")) return "";
    var e = document.createElement("style"); e.id = "st960-css";
    e.textContent = ".ca7-nt960{display:block;max-width:186px;white-space:pre-wrap;word-break:break-word;font-size:12px;line-height:1.35;max-height:54px;overflow:hidden;cursor:pointer;color:#0F172A}"
      + ".ca7-nt960.e{color:#94A3B8;font-style:italic}"
      + ".ca7-cl960{display:inline-block;padding:1px 8px;border-radius:999px;background:#64748B;color:#fff;font-size:11px;font-weight:700;white-space:nowrap;margin-right:4px}"
      + ".ca960-ov{position:fixed;inset:0;background:rgba(15,23,42,.45);display:flex;align-items:center;justify-content:center;z-index:9999;padding:16px}"
      + ".ca960-bx{background:#fff;border-radius:12px;box-shadow:0 18px 48px rgba(15,23,42,.28);width:min(520px,100%);max-height:86vh;display:flex;flex-direction:column;overflow:hidden}"
      + ".ca960-hd{padding:14px 18px;border-bottom:1px solid #E2E8F0;font-weight:700;font-size:15px}"
      + ".ca960-bd{padding:16px 18px;overflow:auto;font-size:13px;line-height:1.55}"
      + ".ca960-bd textarea{width:100%;min-height:140px;resize:vertical;border:1px solid #CBD5E1;border-radius:8px;padding:10px;font:inherit;font-size:13px;line-height:1.5;box-sizing:border-box}"
      + ".ca960-ft{padding:12px 18px;border-top:1px solid #E2E8F0;display:flex;gap:8px;justify-content:flex-end}"
      + ".ca960-ft button{padding:7px 16px;border-radius:8px;border:1px solid #CBD5E1;background:#fff;font:inherit;font-size:13px;cursor:pointer}"
      + ".ca960-ft button.p{background:#2563EB;border-color:#2563EB;color:#fff;font-weight:600}"
      + ".ca960-ft button.d{background:#DC2626;border-color:#DC2626;color:#fff;font-weight:600}"
      + ".ca960-ft button[disabled]{opacity:.6;cursor:not-allowed}"
      + ".ca7-d960[hidden],.ca7-c960[hidden]{display:none!important}"   /* V.960 : .ca7-f label{display:flex} ของเดิมชนะ [hidden] ต้องปิดให้ชัด */
      + ".ca7-d960 input{min-width:148px}.ca7-c960:not([hidden]){display:inline-flex!important;align-items:center;gap:6px;white-space:nowrap}"
      + ".ca7-c960 input{width:16px;height:16px;margin:0}";
    document.head.appendChild(e);
  } catch (x) {}
  return "";
}
function MD960(title, bodyHTML, okLabel, okClass, onOk) {
  /* หน้าต่างยืนยัน / แก้ไข (ปิดด้วย Esc หรือคลิกนอกกล่อง) */
  ST960();
  var ov = document.createElement("div"); ov.className = "ca960-ov";
  ov.innerHTML = '<div class="ca960-bx" role="dialog" aria-modal="true"><div class="ca960-hd"></div><div class="ca960-bd"></div>'
    + '<div class="ca960-ft"><button type="button" data-no>ยกเลิก</button><button type="button" class="' + okClass + '" data-ok></button></div></div>';
  ov.querySelector(".ca960-hd").textContent = title;
  ov.querySelector(".ca960-bd").innerHTML = bodyHTML;
  ov.querySelector("[data-ok]").textContent = okLabel;
  var kd = function (e) { if (e.key === "Escape") close(); };
  var close = function () { try { document.removeEventListener("keydown", kd); ov.remove(); } catch (x) {} };
  ov.addEventListener("click", function (e) { if (e.target === ov || (e.target.hasAttribute && e.target.hasAttribute("data-no"))) close(); });
  ov.querySelector("[data-ok]").addEventListener("click", function () {
    var btn = this; if (btn.disabled) return; btn.disabled = !0;
    Promise.resolve(onOk(ov, close)).then(function (keep) { if (!keep) close(); else btn.disabled = !1; }, function () { btn.disabled = !1; });
  });
  document.addEventListener("keydown", kd); document.body.appendChild(ov);
  return ov;
}
/* V.1035 : CS ตั้งเบิก — สถานะจาก JOB ADVANCE ต้นทาง (njacc_cash_adv807_list.cs1035) · ติ๊ก = ข้อความ · ไม่ติ๊ก / ข้อมูลเก่า = ช่องว่างจริง */
function CS1035(x) { return '<td class="cs1035-c" style="text-align:center;white-space:nowrap">' + (x && x.cs1035 === true ? '<b style="color:#1d4ed8;font-weight:700">CS ตั้งเบิก</b>' : "") + "</td>"; }
function NH960() { return S && S.tab === "APPROVED" ? '<th style="width:186px">หมายเหตุ</th>' : ""; }
function NC960(x) {
  if (!S || S.tab !== "APPROVED") return "";
  ST960();
  var v = String((x && x.note960) || "").trim();
  return '<td><span class="ca7-nt960' + (v ? "" : " e") + '" data-nt960="' + esc(x.req_id) + '" title="' + esc(v || "คลิกเพื่อเพิ่มหมายเหตุ") + '">'
    + (v ? esc(v) : "— เพิ่มหมายเหตุ —") + "</span></td>";
}
function CB960(x) {
  /* ปุ่มปิดงาน / เปิดงานอีกครั้ง + ป้ายสถานะปิดงาน (เฉพาะแท็บอนุมัติแล้ว) */
  if (!S || !x || !x.req_id) return "";
  var dep986 = S.tab === "DEPOSIT";   /* V.986 (RUN-986) : แท็บมัดจำตู้ */
  if (S.tab !== "APPROVED" && !dep986) return "";
  if (dep986 && !S.sup) return "";    /* V.986 : ปิดงานมัดจำตู้ = SUPER_ADMIN เท่านั้น (Backend ตรวจซ้ำอีกชั้น) */
  ST960();
  if (x.auto1051) return '<span class="ca7-cl960" data-au1051 style="background:#dbeafe;color:#1e40af;border-color:#93c5fd" title="ซ่อนอัตโนมัติ — มีเลข INVOICE ADV และ INVOICE NJ ครบทั้ง 2 ช่อง (ยังไม่ได้กดปิดงาน) · หากเลขไม่ครบ รายการจะกลับมาแสดงเอง">ครบ INVOICE</span>';   /* V.1051 (RUN-1051) : เห็นเฉพาะเมื่อติ๊ก แสดงงานปิดแล้ว */
  if (x.closed_at960) {
    return '<span class="ca7-cl960" title="ปิดงานเมื่อ ' + esc(dtm(x.closed_at960)) + (x.closed_by960 ? " โดย " + esc(x.closed_by960) : "") + '">ปิดงานแล้ว</span>'
      + (x.keep1052 ? '<span class="ca7-cl960" data-kp1052 style="background:#ffedd5;color:#9a3412;border-color:#fdba74" title="เก็บลูกค้าแล้ว = ยอดไม่ตรงกัน (ยอดรวมเก็บลูกค้า ≠ Grand Total) — รายการยังแสดงจนกว่ายอดจะตรงกัน แล้วจึงซ่อนตามการปิดงานเดิม">ยอดไม่ตรง — ยังแสดง</span>' : "")   /* V.1052 (RUN-1052) */
      + (S.sup ? '<button type="button" class="ca7-b" data-ro960="' + esc(x.req_id) + '" title="เปิดงานอีกครั้ง (SUPER_ADMIN)">↩ เปิดงานอีกครั้ง</button>' : "");
  }
  return WB1043(x)/* V.1043 */ + '<button type="button" class="ca7-b" data-cl960="' + esc(x.req_id) + '" title="ปิดงาน — ซ่อนจากรายงานติดตาม (ไม่เปลี่ยนสถานะการเงิน)">✔ ปิดงาน</button>';
}
function FR960(id) { return (S && S.rows || []).filter(function (r) { return String(r.req_id) === String(id); })[0] || null; }
function KP960(x) {
  /* รายการหายจากตาราง + ปรับ KPI ทันทีโดยไม่ต้องโหลดใหม่ */
  try {
    S.rows = (S.rows || []).filter(function (r) { return r !== x; });
    S.total = Math.max(0, (S.total || 0) - 1);
    var s = S.sum || (S.sum = {});
    s.requested = (Number(s.requested) || 0) - (Number(x.total_real) || 0);
    s.paid = (Number(s.paid) || 0) - (Number(x.paid_total) || 0);
    s.wait = (Number(s.wait) || 0) - (Number(x.wait_total) || 0);
    if (S.counts) S.counts.approved = Math.max(0, (Number(S.counts.approved) || 0) - 1);
  } catch (e) {}
}
function OE960(id) {
  /* แก้ไขหมายเหตุ (หลายบรรทัด) */
  var x = FR960(id); if (!x) return;
  var ov = MD960("หมายเหตุ — " + (x.job_no || ""), '<textarea maxlength="2000" placeholder="พิมพ์หมายเหตุ (หลายบรรทัดได้)"></textarea>', "บันทึก", "p", async function (o) {
    var ta = o.querySelector("textarea"), nv = String(ta.value || "");
    try {
      var r = await rpc("njacc_adv960_note", { p: { req_id: id, note: nv } });
      x.note960 = (r && r.note) || null;
      var cell = S.root && S.root.querySelector('[data-nt960="' + id + '"]');
      if (cell) { var t = String(x.note960 || "").trim(); cell.textContent = t || "— เพิ่มหมายเหตุ —"; cell.title = t || "คลิกเพื่อเพิ่มหมายเหตุ"; cell.classList.toggle("e", !t); }
      toast("บันทึกหมายเหตุแล้ว", "ok"); return !1;
    } catch (e) { toast("บันทึกหมายเหตุไม่สำเร็จ — " + (e && e.message || e), "err"); return !0; }
  });
  var ta = ov.querySelector("textarea");
  if (ta) { ta.value = String(x.note960 || ""); ta.focus(); try { ta.setSelectionRange(ta.value.length, ta.value.length); } catch (e) {} }
}
/* ═══ V.1043 (local1043 · RUN-1043) · CASH ADVANCE → แท็บ "อนุมัติแล้ว" เท่านั้น
   (1) คอลัมน์ INVOICE NJ (ต่อจาก INVOICE ADV) = เลข INVOICE ของ JOB SERVICE ที่ Company + House B/L ตรงกัน (njacc_cash_adv807_list.nj1043 · จับคู่ที่ฐานข้อมูล · ระบุไม่ได้ / ยังไม่มีเลข = "-")
   (2) ปุ่มปิดงาน → หน้าต่างเลือกประเภท SER / AD (ไม่มีค่าเริ่มต้น) · AD = ปิดทันที · SER = ปิดทันทีเมื่อมี INVOICE NJ แล้ว ไม่มี = ป้ายส้ม "รอ INVOICE NJ" รายการยังอยู่ และหายเองเมื่อมีเลข
   (3) คอลัมน์ "ชื่อกดรับชุดงาน" (ต่อจาก CS ตั้งเบิก) = ผู้กดรับชุดงานจริง (recv_by965 เดิม) · ยังไม่มี = "-"
   ฐานข้อมูลยังไม่รัน RUN-1043 (ไม่มีคีย์ ctype1043) = ปุ่มปิดงานใช้หน้าต่างยืนยันเดิม · แท็บอื่น / EXPORT / การเงิน ไม่เปลี่ยน ═══ */
function AP1043() { return !!S && S.tab === "APPROVED"; }
function ST1043() {
  try { if (document.getElementById("st1043-css")) return; var e = document.createElement("style"); e.id = "st1043-css";
    e.textContent = ".ca7-w1043{display:inline-block;padding:1px 8px;border-radius:999px;background:#F97316;color:#fff;font-size:11px;font-weight:700;white-space:nowrap;margin-right:4px}"
      + ".ca7-t td.nj1043-c{white-space:nowrap}.ca7-t td.rv1043-c{white-space:nowrap;max-width:150px;overflow:hidden;text-overflow:ellipsis}"
      + ".pk1043{display:flex;flex-direction:column;gap:10px;margin-top:4px}.pk1043 label{display:flex;align-items:center;gap:10px;padding:11px 12px;border:1.5px solid #E2E8F0;border-radius:10px;cursor:pointer;font-size:14px;font-weight:700;color:#0F172A}"
      + ".pk1043 label:hover{background:#F8FAFC}.pk1043 input{width:17px;height:17px;margin:0;flex:none}.pk1043 i{flex:none;width:14px;height:14px;border-radius:50%;display:inline-block}"
      + ".pk1043 label.s i{background:#2563EB}.pk1043 label.a i{background:#F97316}.pk1043 label.s.on{border-color:#2563EB;background:#EFF6FF}.pk1043 label.a.on{border-color:#F97316;background:#FFF7ED}"
      + ".pk1043 small{display:block;font-weight:400;color:#64748B;font-size:12px;margin-top:2px}.pk1043-j{color:#475569;font-size:13px;margin-bottom:8px}"
      + ".ca960-ft button[data-ok]:disabled{opacity:.5;cursor:not-allowed}";
    document.head.appendChild(e); } catch (x) {}
}
function NJH1043() { return AP1043() ? '<th style="width:124px">INVOICE NJ</th>' : ""; }
function NJC1043(x) {
  if (!AP1043()) return ""; ST1043();
  var v = x && x.nj1043, nos = v && v.state === "one" && Array.isArray(v.nos) ? v.nos.filter(function (n) { return String(n == null ? "" : n).trim() !== ""; }) : [];
  var ti = v && v.state === "multi" ? "พบ JOB SERVICE หลายรายการที่ Company และ House B/L ตรงกัน — ระบุ INVOICE NJ ไม่ได้" : v && v.state === "one" && v.job_no ? "JOB SERVICE " + v.job_no : "";
  return '<td class="nj1043-c"' + (ti ? ' title="' + esc(ti) + '"' : "") + ">" + (nos.length ? nos.map(function (n) { return '<span class="ca7-inv">' + esc(n) + "</span>"; }).join("<br>") : "-") + "</td>";
}
function RVH1043() { return AP1043() ? '<th style="width:118px">ชื่อกดรับชุดงาน</th>' : ""; }
function RVC1043(x) {
  if (!AP1043()) return ""; ST1043();
  var n = x && x.recv_at965 ? String(x.recv_by965 || "").trim() : "";
  return '<td class="rv1043-c"' + (n ? ' title="' + esc(n + " · รับชุดงานเมื่อ " + dtm(x.recv_at965)) + '"' : "") + ">" + esc(n || "-") + "</td>";
}
function WB1043(x) {   /* ป้ายส้ม : เลือกปิดงานแบบ SER แล้ว ยังไม่มี INVOICE NJ */
  if (!AP1043() || !x || x.closed_at960 || x.ctype1043 !== "SER") return ""; ST1043();
  return '<span class="ca7-w1043" title="' + esc("ปิดงานแบบ SER" + (x.ctype_by1043 ? " โดย " + x.ctype_by1043 : "") + (x.ctype_at1043 ? " · " + dtm(x.ctype_at1043) : "") + " — รายการจะปิดเองเมื่อ ACCOUNTING — SERVICE ออกเลข INVOICE NJ") + '">รอ INVOICE NJ</span>';
}
function PK1043(id) {   /* หน้าต่างเลือกประเภทการปิดงาน */
  var x = FR960(id); if (!x) return; ST1043();
  var ov = MD960("กรุณาเลือกประเภทการปิดงาน",
    '<div class="pk1043-j">JOB <b>' + esc(x.job_no || "-") + "</b></div>"
    + '<div class="pk1043" role="radiogroup" aria-label="ประเภทการปิดงาน">'
    + '<label class="s"><input type="radio" name="pk1043" value="SER"><i></i><span>SER — SERVICE<small>ปิดงานเมื่อมีเลข INVOICE NJ (ยังไม่มี = รายการยังอยู่ แสดง “รอ INVOICE NJ” และปิดเองเมื่อออกเลข)</small></span></label>'
    + '<label class="a"><input type="radio" name="pk1043" value="AD"><i></i><span>AD — ADVANCE<small>ปิดงานทันที รายการหายจากหน้าต่างนี้</small></span></label></div>',
    "ยืนยันปิดงาน", "d", async function (o) {
      var c = o.querySelector('input[name="pk1043"]:checked'), ty = c && c.value;
      if (ty !== "SER" && ty !== "AD") { toast("กรุณาเลือก SER หรือ AD ก่อนยืนยัน", "err"); return !0; }
      try {
        var r = await rpc("njacc_adv960_close", { p: { req_id: id, close: !0, close_type: ty } });
        x.ctype1043 = (r && r.close_type) || ty; r && r.nj && (x.nj1043 = r.nj);
        if (r && r.changed) { x.ctype_at1043 = new Date().toISOString(); x.ctype_by1043 = r.type_by || x.ctype_by1043 || null; }
        if (r && r.closed) {
          x.closed_at960 = r.closed_at || new Date().toISOString(); x.closed_by960 = r.closed_by || x.closed_by960 || null;
          if (x.diff1052) x.keep1052 = !0; else if (!(S.f && S.f.sc960)) KP960(x);   /* V.1052 : ยอดไม่ตรงกัน = ไม่หายจากตาราง */
          paint(); toast("ปิดงานแล้ว (" + x.ctype1043 + ") — " + (x.job_no || "") + (x.diff1052 ? " · ยอดไม่ตรงกัน รายการยังแสดงจนกว่ายอดจะตรง" : ""), "ok");
        } else { paint(); toast("บันทึกปิดงานแบบ SER แล้ว — " + (x.job_no || "") + " รอ INVOICE NJ (รายการจะปิดเองเมื่อออกเลข)", "ok"); }
        return !1;
      } catch (e) { toast("ปิดงานไม่สำเร็จ — " + (e && e.message || e), "err"); return !0; }
    });
  try {
    var ok = ov.querySelector("[data-ok]"); ok.disabled = !0;
    ov.querySelectorAll('input[name="pk1043"]').forEach(function (i) { i.addEventListener("change", function () { ok.disabled = !ov.querySelector('input[name="pk1043"]:checked'); ov.querySelectorAll(".pk1043 label").forEach(function (l) { l.classList.toggle("on", !!l.querySelector("input:checked")); }); }); });
  } catch (e) {}
}
function OC960(id, close) {
  /* ยืนยันปิดงาน / เปิดงานอีกครั้ง */
  var x = FR960(id); if (!x) return;
  if (close && AP1043() && Object.prototype.hasOwnProperty.call(x, "ctype1043")) { PK1043(id); return; }   /* V.1043 */
  var msg = close
    ? "ปิดงาน <b>" + esc(x.job_no || "") + "</b> ?<br><br>รายการจะหายจากรายงานติดตามทันที และเรียกดูย้อนหลังได้จาก Checkbox “แสดงงานปิดแล้ว”<br>สถานะจ่ายเงิน / วางบิล / INVOICE ADV และข้อมูลเดิมทั้งหมดไม่เปลี่ยนแปลง"
    : "เปิดงาน <b>" + esc(x.job_no || "") + "</b> กลับเข้าสู่รายงานตามเงื่อนไขปกติ ?<br><br>ระบบจะบันทึกประวัติการเปลี่ยนสถานะไว้";
  MD960(close ? "ยืนยันปิดงาน" : "ยืนยันเปิดงานอีกครั้ง", msg, close ? "ปิดงาน" : "เปิดงานอีกครั้ง", close ? "d" : "p", async function () {
    try {
      var r = await rpc("njacc_adv960_close", { p: { req_id: id, close: !!close } });
      if (close) {
        x.closed_at960 = (r && r.closed_at) || new Date().toISOString(); x.closed_by960 = (r && r.closed_by) || null;
        if (x.diff1052) x.keep1052 = !0; else if (!(S.f && S.f.sc960)) KP960(x);   /* V.1052 : ยอดไม่ตรงกัน = ไม่หายจากตาราง */   /* ไม่ได้ติ๊ก "แสดงงานปิดแล้ว" = หายจากตารางทันที */
        paint(); toast("ปิดงานแล้ว — " + (x.job_no || ""), "ok");
      } else { x.ctype1043 !== void 0 && (x.ctype1043 = null); toast("เปิดงานอีกครั้งแล้ว — " + (x.job_no || ""), "ok"); load(); }
      return !1;
    } catch (e) { toast((close ? "ปิดงานไม่สำเร็จ — " : "เปิดงานไม่สำเร็จ — ") + (e && e.message || e), "err"); return !0; }
  });
}
function SY960(fo) {
  /* ช่องวันที่วางบิลแสดงเฉพาะตัวกรอง "วางบิลแล้ว" · Checkbox แสดงเฉพาะแท็บอนุมัติแล้ว */
  try {
    if (!fo || !S) return;
    var ap = S.tab === "APPROVED", bl = fo.elements && fo.elements.billed;
    var m = ap && String((bl && bl.value) || "") === "match";
    var d = fo.querySelector("[data-d960]"), c = fo.querySelector("[data-c960]");
    if (d) { d.hidden = !m; var i = d.querySelector("input"); if (!m && i && i.value) { i.value = ""; if (S.f) S.f.bil_date960 = ""; } }
    var sc986 = ap || S.tab === "DEPOSIT";   /* V.986 : แท็บมัดจำตู้ใช้ Checkbox "แสดงงานปิดแล้ว" เรียกดูย้อนหลังได้ */
    if (c) { c.hidden = !sc986; var ck = c.querySelector("input"); if (!sc986 && ck && ck.checked) { ck.checked = !1; if (S.f) S.f.sc960 = ""; } }
  } catch (e) {}
}
function BQ960() {
  ST960();
  return '<label class="ca7-d960" data-d960 hidden>วันที่วางบิล<input type="date" name="bil_date960" aria-label="วันที่วางบิล"></label>'
    + '<label class="ca7-c960" data-c960 hidden><input type="checkbox" name="sc960"><span>แสดงงานปิดแล้ว</span></label>';
}
var BL807 = [["follow", "รายการที่ต้องติดตาม"], ["none", "ไม่วางบิล"], ["match", "วางบิลแล้ว"], ["diff", "ยอดไม่ตรงกัน"], ["check", "รอตรวจสอบข้อมูล"]];
function BD807(t) { return "";   /* V.960 : ค่าเริ่มต้นทุกแท็บ = "ทั้งหมด" · V.1050 (RUN-1050) : แท็บอนุมัติแล้ว "ทั้งหมด" = ทุกรายการที่ยังไม่ได้ปิดงาน CASH ADVANCE (ไม่ซ่อนตามสถานะจ่ายเงิน / วางบิลอีกต่อไป · รายการหายเฉพาะเมื่อกดปิดงาน AD / SER) */ }
function RB807(fo) {   /* ค่าเริ่มต้นตัวกรอง "เก็บลูกค้าแล้ว" ของแท็บปัจจุบัน */
  try { if (!S) return; var v = BD807(S.tab), h = fo && fo.elements && fo.elements.billed; h && (h.value = v, h.defaultValue = v); S.f = Object.assign({}, S.f || {}, { billed: v, bil_date960: "", sc960: "" }); fo && fo.__ca760s && fo.__ca760s(); SY960(fo);   /* V.960 */ } catch (e) {}
}
function BP807() { var t = S.tab, f = (S.f && S.f.billed) || ""; return { bil_pd: t === "PENDING" ? f : "", bil_ap: t === "APPROVED" ? f : BD807("APPROVED"), bil_dp: t === "DEPOSIT" ? f : "", bil_rj: t === "REJECTED" ? f : "",
    bil_ap_date: t === "APPROVED" && f === "match" ? String((S.f && S.f.bil_date960) || "") : "", show_closed: S.f && S.f.sc960 ? "true" : "false" }; }   /* V.960 */
function DP807(items) { return (Array.isArray(items) ? items : []).some(function (it) { var t = String(it && it.payment_type || "").replace(/\s+/g, ""); return t === "ค่ามัดจำตู้" || t === "มัดจำตู้"; }); }
function RJ807() { return S && S.sup ? '<button type="button" class="ca7-b rj807' + (S.tab === "REJECTED" ? " on" : "") + '" data-tab="REJECTED" title="SUPER_ADMIN : ตรวจสอบรายการไม่อนุมัติย้อนหลัง">' + SI706.REJECTED + "ประวัติไม่อนุมัติ" + (S.counts && S.counts.rejected ? " (" + S.counts.rejected + ")" : "") + "</button>" : ""; }
(function () { try { if (typeof document === "undefined" || document.getElementById("ca807-css")) return; var s = document.createElement("style"); s.id = "ca807-css";
  s.textContent = ".ca7-tab.dp807{background:#e8eefb}.ca7-tab.dp807 span{color:#2563eb}.ca7-tab.dp807.on{border-color:#3b82f6;background:#dbe5fb}" +
    "@media (min-width:901px){.ca7-tab.dp807 .ic{color:#2563eb}.ca7-tab.dp807.on{color:#3b82f6}}" +
    ".ca7-b.rj807{height:30px;padding:0 10px;font-size:12px;font-weight:600;color:#b91c1c;border-color:#fecaca;background:#fff}.ca7-b.rj807 svg{width:13px;height:13px}.ca7-b.rj807.on{background:#fef2f2;border-color:#ef4444}" +
    "@media (min-width:901px){.ca7-act .ca7-b.hd974{display:none !important}}";   /* V.974 : คอมพิวเตอร์ซ่อน ดูสลิป / ดาวน์โหลด ในแท็บ อนุมัติแล้ว · มัดจำตู้ · มือถือแสดงตามเดิม */
  document.head.appendChild(s); } catch (e) {} })();

/* ═══ V.808 · CASH ADVANCE มัดจำตู้ = DOCUMENT — ADVANCE ปิดงาน (CLOSE) สำเร็จ + Customer NJ (Customer ID) + ค่ามัดจำตู้ (njacc_dep808 · RUN-808 · ตรวจที่ Database)
   ไม่ใช้การกดอนุมัติ / ชื่อประเภทอย่างเดียว · Customer อื่น = ACCOUNTING — ADVANCE เดิม + คงอยู่ในแท็บอนุมัติแล้ว (ตัวกรองติดตามวางบิลเดิม) · งานเก่าที่ส่ง ACCOUNTING แล้วไม่ย้ายย้อนหลัง ═══ */
async function DQ808(r) {   /* ลิงก์ JOB : อยู่ในแท็บมัดจำตู้จริงหรือไม่ (ถามรายการเดิม · อ่านอย่างเดียว) */
  try { if (!r || !r.job_no || r.job_no === "รอออกเลข JOB") return !1; var x = await rpc("njacc_cash_adv807_list", { p: { tab: "DEPOSIT", job_no: r.job_no, limit: 20, offset: 0, bil_dp: "", bil_ap: "follow" } });
    return ((x && x.rows) || []).some(function (y) { return y.job_id === r.job_id; }); } catch (e) { return !1; }
}
/* ═══ V.880 · CASH ADVANCE : ตัวเลือก บริษัท / ลูกค้า / ประเภท = รายการจริงของ "แท็บปัจจุบัน" และสัมพันธ์กัน (Server : RUN-880)
   สลับแท็บแล้วค่าที่เลือกไว้ไม่มีรายการรองรับ (0 รายการ และค่านั้นไม่อยู่ในตัวเลือก) → ล้างทีละช่อง ประเภท → ลูกค้า → บริษัท แล้วค้นหาใหม่
   ค้นหาด้วยข้อความ / วันที่ แล้วไม่พบ = 0 รายการตามจริง (ไม่ล้างตัวกรอง) ═══ */
function FV880(r) {
  try {
    if (!S || !r || !r.options || (r.total || 0) > 0) return !1;
    var o = r.options, f = S.f || {}, has = function (L, v) { v = String(v).trim().toLowerCase(); return (Array.isArray(L) ? L : []).some(function (x) { return String(x == null ? "" : x).trim().toLowerCase() === v; }); };
    var k = f.ptype && !has(o.types, f.ptype) ? "ptype" : f.customer_x && !has(o.customers, f.customer_x) ? "customer_x" : f.company_x && !has(o.companies, f.company_x) ? "company_x" : "";
    if (!k) return !1;
    S.f = Object.assign({}, f); S.f[k] = "";
    var fo = S.root.querySelector("[data-f]"), el = fo && fo.elements && fo.elements[k]; el && (el.value = ""); fo && fo.__ca760s && fo.__ca760s();
    return !0;
  } catch (e) { return !1; }
}
