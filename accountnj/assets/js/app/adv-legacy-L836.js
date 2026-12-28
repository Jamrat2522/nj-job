/* ═══ V.836 (RUN-836) · V.837 (RUN-837) · FLOW B — ข้อมูลระบบเก่า (UPLOAD EXCEL)
   (1) FINANCE → ADVANCE แถบย่อย "ระบบเก่า (UPLOAD EXCEL)" : UPLOAD EXCEL (SUPER_ADMIN) · รอรับชำระ · ออก RECEIPT ADVANCE (ADV) · ใบเสร็จที่ออกแล้ว · PDF (Template RECEIPT ADVANCE เดิม)
   (2) หน้าต่าง "ตรวจสอบ / แก้ไข CUSTOMER" (ใช้ร่วม FINANCE → RECEIPT SERVICE และ FINANCE → ADVANCE) — ยืนยันต่อชื่อลูกค้าใน Excel · ไม่สร้าง / ไม่แก้ Customer Master
   FLOW A (ACCOUNTING) ไม่ผ่านไฟล์นี้ · ทุกการบันทึกตรวจสิทธิ์ / ข้อมูลซ้ำที่ Server (RUN-836) ═══ */
import { m as RPC } from "./chunk-SGWIBJH6.js";
import { a as TOAST } from "./chunk-OFOOXWUM.js";
import { a as MODAL, b as MCLOSE } from "./chunk-LNP7HEMP.js";
import { e as ESC } from "./chunk-NQOCXXA2.js";
import { a as XLSX836, b as XJS925 } from "./chunk-FHYZBT2Q.js";   /* V.925 : + ExcelJS (EXPORT รายการย่อยชำระ) */
import { a as APP } from "./chunk-GDT6F23K.js";
import { a as PGN } from "./chunk-6REVCVGI.js";

const n = (v) => ESC(v == null ? "" : String(v));
const M = (v) => { let x = Number(v); return isFinite(x) ? x.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "-"; };
const N = (v) => { let x = Number(v); return isFinite(x) ? x.toLocaleString("th-TH") : "0"; };
const D = (v) => { let m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(v || "")); return m ? m[3] + "/" + m[2] + "/" + m[1] : ""; };
const TX = (v) => (v == null ? "" : String(v).replace(/ /g, " ").trim());
const NH = (h) => String(h == null ? "" : h).toLowerCase().replace(/[\s._\-\/()#:*]+/g, "");
const SA = () => String(APP.profile && APP.profile.role) === "SUPER_ADMIN";
const RQ = (p) => { try { return p + "-" + crypto.randomUUID(); } catch (e) { return p + "-" + Date.now() + "-" + Math.random().toString(36).slice(2); } };
const TD = () => { let d = new Date(), p = (x) => String(x).padStart(2, "0"); return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()); };

export function RE836(e) {   /* V.837 : + ข้อความแก้ไขใบเสร็จ (R837) */   /* ข้อความ Error จาก Server → ภาษาไทย */
  let m = String((e && (e.message || e.error_description || e.details)) || e || "");
  if (/PGRST202|schema cache|Could not find the function/i.test(m) && /836/.test(m)) return "ระบบฐานข้อมูลยังไม่พร้อม (ต้องรัน RUN-836)";
  if (/NJACC_MODULE_FORBIDDEN|NJACC_FORBIDDEN/.test(m)) return "ไม่มีสิทธิ์ทำรายการนี้";
  if (/NJACC_CUST836_REQUIRED/.test(m)) return "ยังไม่ได้ตรวจสอบ / ยืนยัน CUSTOMER — กด “ตรวจสอบ / แก้ไข CUSTOMER” ก่อนออกใบเสร็จ";
  if (/NJACC_CUST836_INVALID/.test(m)) { let j = m.replace(/^.*NJACC_CUST836_INVALID:\s*/, ""); try { return "ข้อมูลลูกค้าไม่ครบ / ไม่ถูกต้อง : " + JSON.parse(j).join(" · "); } catch (x) { return "ข้อมูลลูกค้าไม่ครบ / ไม่ถูกต้อง"; } }
  if (/NJACC_CUST836_CHANGED/.test(m)) return "มีผู้ใช้อื่นแก้ไขข้อมูลลูกค้านี้แล้ว — โหลดข้อมูลล่าสุดแล้ว กรุณาตรวจสอบอีกครั้ง";
  if (/NJACC_CUST836_NO_EXCEL/.test(m)) return "ไม่พบชื่อลูกค้านี้ในรายการ UPLOAD EXCEL";
  if (/NJACC_RADV_CHANGED|NJACC_RCP_CHANGED/.test(m)) return "ข้อมูลเปลี่ยนแปลงหลังดูตัวอย่าง (ยอด / ลูกค้า) — โหลดข้อมูลล่าสุดแล้ว กรุณาดูตัวอย่างใหม่";
  if (/NJACC_RADV_INVALID/.test(m)) return "มีรายการที่ออกใบเสร็จไม่ได้ (ออกแล้ว / รอตรวจสอบ) — โหลดข้อมูลล่าสุดแล้ว";
  if (/NJACC_RADV_DATE_BEFORE_START/.test(m)) return "วันที่เอกสารต้องตั้งแต่ 01/11/2026";
  if (/NJACC_RADV_LOCKED/.test(m)) return "รายการออกใบเสร็จแล้ว — แก้ไข / ลบไม่ได้";
  if (/NJACC_AX836_CHANGED/.test(m)) return "มีผู้อื่นบันทึกข้อมูลเดียวกันระหว่างนี้ — กรุณา UPLOAD ใหม่อีกครั้ง";
  if (/NJACC_AX836_INVALID/.test(m)) return "ข้อมูลในไฟล์ไม่ถูกต้อง : " + m.replace(/^.*NJACC_AX836_INVALID:\s*/, "").slice(0, 300);
  return m.replace(/^.*?NJACC_[A-Z0-9_]+:\s*/, "") || "เกิดข้อผิดพลาด";
}

function ST836() {
  if (document.getElementById("st836")) return;
  let s = document.createElement("style"); s.id = "st836";
  s.textContent = [
    ".hd836{display:none!important}",
    ".l836-sw{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0 4px;font-size:13px}.l836-sw>span{font-weight:700;color:#475569}",
    ".l836-sw button{border:1px solid #cbd5e1;background:#fff;color:#0f2a4d;border-radius:999px;padding:5px 14px;font-weight:700;cursor:pointer;font-size:13px}",
    ".l836-sw button.on{background:#0f2a4d;color:#fff;border-color:#0f2a4d}",
    ".btn.up836{background:#ea580c!important;border:1px solid #ea580c!important;color:#fff!important;font-weight:700;white-space:nowrap}.btn.up836:hover:not(:disabled){background:#c2410c!important}.btn.up836:disabled{opacity:.6;cursor:wait}",
    ".btn.rp836{background:#1e3a8a!important;border:1px solid #1e3a8a!important;color:#fff!important;font-weight:700;white-space:nowrap;min-width:0!important;width:auto!important;flex:0 0 auto;padding-left:12px;padding-right:12px}/* V.917 */.btn.rp836:disabled{opacity:.5}",
    ".btn.cu836{background:#fff!important;border:1px solid #0f766e!important;color:#0f766e!important;font-weight:700;white-space:nowrap}",
    ".p836 .fbar{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end}.p836 .fl836{display:flex;flex-direction:column;gap:2px;font-size:12px;color:#475569}.p836 .fl836 .inp,.p836 .fl836 .sel{min-width:120px}",
    ".p836 .fl836-q .inp{min-width:240px}.sum836{display:flex;flex-wrap:wrap;gap:14px;margin:8px 0;font-size:13px;color:#334155}.sum836 b{color:#0f2a4d}",
    ".t836 td,.t836 th{font-size:12.5px;vertical-align:top}.t836 .r{text-align:right}.t836 .why836{color:#b45309;font-size:11.5px;display:block;max-width:260px}",
    ".bd836{display:inline-block;padding:1px 8px;border-radius:999px;font-size:11px;font-weight:700;white-space:nowrap}.bd836.ok{background:#dcfce7;color:#15803d}.bd836.need{background:#fef3c7;color:#b45309}.bd836.bad{background:#fee2e2;color:#b91c1c}",
    ".sel836{display:inline-flex;gap:8px;align-items:center;font-size:12.5px;color:#0f2a4d;font-weight:700}",
    ".c836-ov{position:fixed;inset:0;z-index:3300;background:rgba(15,23,42,.55);display:flex;align-items:flex-start;justify-content:center;padding:16px;overflow:auto}",
    ".c836-b{background:#fff;border-radius:12px;max-width:760px;width:100%;box-shadow:0 10px 30px rgba(0,0,0,.3);font-size:13.5px;color:#0f172a}",
    ".c836-h{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-bottom:1px solid #e2e8f0}.c836-h h3{margin:0;font-size:16px}",
    ".c836-c{padding:12px 16px;display:grid;gap:10px}.c836-f{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;padding:12px 16px;border-top:1px solid #e2e8f0}",
    ".c836-g{display:grid;grid-template-columns:1fr 1fr;gap:10px}.c836-g label,.c836-c label{display:flex;flex-direction:column;gap:3px;font-size:12px;color:#475569;font-weight:700}",
    ".c836-c .inp,.c836-c .sel,.c836-c textarea{width:100%;box-sizing:border-box}.c836-c textarea{min-height:64px;padding:6px 8px;border:1px solid #cbd5e1;border-radius:6px;font:inherit}",
    ".c836-ro{background:#f8fafc;border:1px solid #e2e8f0;border-radius:6px;padding:6px 8px;font-weight:600;color:#0f172a}",
    ".c836-cands{max-height:180px;overflow:auto;border:1px solid #e2e8f0;border-radius:6px}.c836-cand{display:block;width:100%;text-align:left;border:0;border-bottom:1px solid #f1f5f9;background:#fff;padding:6px 8px;cursor:pointer;font-size:12.5px}",
    ".c836-cand:hover,.c836-cand.on{background:#eff6ff}.c836-cand small{display:block;color:#64748b}",
    ".c836-err{background:#fef2f2;border:1px solid #fecaca;color:#b91c1c;border-radius:6px;padding:6px 10px;font-size:12.5px}.c836-ok{background:#f0fdf4;border:1px solid #bbf7d0;color:#15803d;border-radius:6px;padding:6px 10px;font-size:12.5px}",
    ".c836-hist{font-size:12px;color:#475569;max-height:140px;overflow:auto}.c836-hist table{width:100%;border-collapse:collapse}.c836-hist td{border-top:1px solid #f1f5f9;padding:3px 4px;vertical-align:top}",
    ".c836-src{display:flex;gap:14px;flex-wrap:wrap}.c836-src label{flex-direction:row;align-items:center;gap:6px;font-weight:600;color:#0f172a}",
    ".u836-pb{height:12px;border-radius:999px;background:#e2e8f0;overflow:hidden}.u836-pb>i{display:block;height:100%;background:#16a34a;width:0;transition:width .2s}",
    ".u836 table{width:100%;border-collapse:collapse;font-size:12.5px}.u836 td,.u836 th{border-top:1px solid #e2e8f0;padding:4px 6px;text-align:left;vertical-align:top}.u836 .r{text-align:right}",
    ".u836-k{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin:8px 0}.u836-k>div{background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:6px 10px}.u836-k b{display:block;font-size:18px;color:#0f2a4d}",
    ".g836{border:1px solid #e2e8f0;border-radius:10px;padding:10px;margin:10px 0}.g836-h{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-weight:700}",
    ".cb836{display:grid;grid-template-columns:auto 1fr;gap:2px 10px;font-size:12.5px;background:#f8fafc;border:1px dashed #cbd5e1;border-radius:8px;padding:8px;margin:8px 0}.cb836 span{color:#64748b}",
    "@media (max-width:640px){.c836-g{grid-template-columns:1fr}.p836 .fl836-q .inp{min-width:0;width:100%}.p836 .fl836{flex:1 1 100%}.c836-ov{padding:6px}.l836-sw button{flex:1 1 0}}"
  ].join("");
  document.head.appendChild(s);
}

/* ══════════ (2) CUSTOMER ══════════ */
const TYPES = [["JURISTIC", "นิติบุคคล"], ["PERSON", "บุคคลธรรมดา"], ["FOREIGN", "ต่างประเทศ"]];
export function CHK836(t, nm, ad, tx, br) {   /* กติกาเดียวกับ njacc_cust836_chk (Server ตรวจซ้ำ) */
  let o = [], s = (v) => String(v == null ? "" : v).trim();
  if (!TYPES.some((x) => x[0] === t)) o.push("ประเภทลูกค้า");
  if (!s(nm)) o.push("CUSTOMER NAME");
  if (!s(ad)) o.push("ADDRESS");
  if (t === "JURISTIC" && !/^\d{13}$/.test(s(tx))) o.push("TAX ID (นิติบุคคล = ตัวเลข 13 หลัก)");
  if (t === "PERSON" && !/^\d{13}$/.test(s(tx))) o.push("TAX ID (บุคคลธรรมดา = เลขประจำตัว 13 หลัก)");
  if (t === "FOREIGN" && s(tx).length > 30) o.push("TAX ID (ไม่เกิน 30 ตัวอักษร)");
  if (t === "JURISTIC" && !/^\d{5}$/.test(s(br))) o.push("BRANCH (ตัวเลข 5 หลัก · สำนักงานใหญ่ = 00000)");
  if (t === "PERSON" && s(br) && !/^\d{5}$/.test(s(br))) o.push("BRANCH (เว้นว่าง หรือ ตัวเลข 5 หลัก)");
  if (t === "FOREIGN" && s(br).length > 20) o.push("BRANCH (ไม่เกิน 20 ตัวอักษร)");
  return o;
}
const STL = { CONFIRMED: ["ok", "ยืนยันแล้ว"], INVALID: ["bad", "ข้อมูลไม่ครบ"], SUGGEST: ["need", "พบใน Master — รอยืนยัน"], MULTI: ["need", "พบหลายรายการ — เลือก"], NONE: ["bad", "ไม่พบใน Master — กรอกเอง"] };

/* เปิดหน้าต่างตรวจสอบ / แก้ไข CUSTOMER (ซ้อนเหนือหน้าต่างอื่นได้) · คืน true เมื่อมีการบันทึก */
export function cust836(keys, opts) {
  ST836(); opts = opts || {};
  keys = [...new Set([].concat(keys || []).map((k) => String(k || "").trim().toUpperCase()).filter(Boolean))];
  if (!keys.length) return Promise.resolve(false);
  return new Promise((res) => {
    let saved = false, data = {}, cur = keys[0], form = {};
    let ov = document.createElement("div"); ov.className = "c836-ov"; ov.id = "c836-ov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true");
    ov.innerHTML = `<div class="c836-b"><div class="c836-h"><h3>ตรวจสอบ / แก้ไข CUSTOMER</h3><button type="button" class="btn-icon" data-x836 aria-label="ปิด">✕</button></div>
      <div class="c836-c" id="c836-c"><div class="load-row"><div class="spin"></div></div></div>
      <div class="c836-f"><button type="button" class="btn btn-o" data-x836>ปิด</button><button type="button" class="btn btn-p" id="c836-save" disabled>✅ บันทึก / ยืนยัน CUSTOMER</button></div></div>`;
    document.body.appendChild(ov);
    let C = ov.querySelector("#c836-c"), SV = ov.querySelector("#c836-save");
    let close = () => { document.removeEventListener("keydown", key, !0); ov.remove(); res(saved); };
    let key = (ev) => { if (ev.key === "Escape") { ev.preventDefault(); ev.stopPropagation(); close(); } };
    document.addEventListener("keydown", key, !0);
    ov.addEventListener("click", (ev) => { if (ev.target === ov || (ev.target.closest && ev.target.closest("[data-x836]"))) close(); });
    let val = (id) => { let e = C.querySelector("#" + id); return e ? String(e.value || "").trim() : ""; };
    let check = () => {
      let t = val("c836-type"), p = CHK836(t, val("c836-name"), val("c836-addr"), t === "FOREIGN" ? val("c836-tax") : val("c836-tax").replace(/[\s-]/g, ""), t === "FOREIGN" ? val("c836-br") : val("c836-br").replace(/\s/g, ""));
      let box = C.querySelector("#c836-v"); box && (box.innerHTML = p.length ? `<div class="c836-err"><b>ข้อมูลที่ขาด / ไม่ถูกต้อง :</b> ${p.map(n).join(" · ")}</div>` : '<div class="c836-ok">ข้อมูลครบ พร้อมบันทึก</div>');
      SV.disabled = !!p.length; return p;
    };
    let fill = (o) => {
      [["c836-name", o.name], ["c836-addr", o.address], ["c836-tax", o.tax_id], ["c836-br", o.branch_code]].forEach(([id, v]) => { let e = C.querySelector("#" + id); e && (e.value = v == null ? "" : String(v)); });
      if (o.cust_type) C.querySelector("#c836-type").value = o.cust_type;
      check();
    };
    let draw = () => {
      let d = data[cur] || {}, m = d.mapping, st = STL[d.status] || ["need", d.status || "-"];
      form.cid = m ? m.customer_id : null; form.src = m ? (m.source === "MASTER" ? "MASTER" : "MANUAL") : (d.status === "NONE" ? "MANUAL" : "MASTER");
      let ci = [...new Set([].concat(d.company_invoices || [], opts.company && opts.company[cur] || []))].filter(Boolean);
      C.innerHTML = (keys.length > 1 ? `<label>ชื่อลูกค้าใน Excel (${keys.length} ชื่อ)<select class="sel" id="c836-key">${keys.map((k) => `<option value="${n(k)}"${k === cur ? " selected" : ""}>${n(k)} — ${n((STL[(data[k] || {}).status] || ["", ""])[1])}</option>`).join("")}</select></label>` : "")
        + `<div class="c836-g"><label>CUSTOMER NAME (Excel)<div class="c836-ro">${n(cur)}</div></label><label>สถานะ<div class="c836-ro"><span class="bd836 ${st[0]}">${n(st[1])}</span>${m ? ` <small>ver ${n(m.ver)} · ${n(m.updated_by_name || "")} ${n(String(m.updated_at || "").slice(0, 16).replace("T", " "))}</small>` : ""}</div></label></div>`
        + `<label>COMPANY INVOICE (แสดงอย่างเดียว)<div class="c836-ro">${ci.length ? n(ci.join(", ")) : "-"}</div></label>`
        + `<div class="c836-src"><label><input type="radio" name="c836-src" value="MASTER"${form.src === "MASTER" ? " checked" : ""}> เลือกจาก Customer Master</label><label><input type="radio" name="c836-src" value="MANUAL"${form.src === "MANUAL" ? " checked" : ""}> กรอกเอง</label></div>`
        + `<div id="c836-ms"${form.src === "MASTER" ? "" : " hidden"}><label>ค้นหา Customer Master (ชื่อ / รหัส / TAX ID)<input class="inp" id="c836-q" placeholder="พิมพ์เพื่อค้นหา" autocomplete="off"></label>`
        + `<div class="c836-cands" id="c836-cands">${CAND(d.candidates || [], form.cid)}</div></div>`
        + `<div class="c836-g"><label>ประเภทลูกค้า <span class="req">*</span><select class="sel" id="c836-type">${TYPES.map((t) => `<option value="${t[0]}">${t[1]}</option>`).join("")}</select></label><label>CUSTOMER NAME <span class="req">*</span><input class="inp" id="c836-name" maxlength="300"></label></div>`
        + `<label>ADDRESS <span class="req">*</span><textarea id="c836-addr" maxlength="1000"></textarea></label>`
        + `<div class="c836-g"><label>TAX ID <span class="req" id="c836-taxr">*</span><input class="inp" id="c836-tax" maxlength="30" inputmode="numeric"></label><label>BRANCH <span class="req" id="c836-brr">*</span><input class="inp" id="c836-br" maxlength="20" placeholder="00000 = สำนักงานใหญ่"></label></div>`
        + `<div id="c836-v"></div><small style="color:#64748b">บันทึกเฉพาะข้อมูลลูกค้าสำหรับใบเสร็จของรายการ UPLOAD EXCEL (ชื่อ “${n(cur)}”) — ไม่แก้ Customer Master · ใช้ซ้ำทุก INVOICE ของชื่อนี้ทั้ง SERVICE และ ADVANCE</small>`
        + `<div class="c836-hist"><b>ประวัติการแก้ไข</b>${(d.hist || []).length ? `<table>${d.hist.map((h) => `<tr><td>${n(String(h.at || "").slice(0, 19).replace("T", " "))}</td><td>${n(h.by || "")}</td><td>${h.old ? n((h.old.name || "") + " · " + (h.old.tax_id || "-") + " / " + (h.old.branch_code || "-")) + " → " : ""}${n((h.new && h.new.name || "") + " · " + (h.new && h.new.tax_id || "-") + " / " + (h.new && h.new.branch_code || "-"))}</td></tr>`).join("")}</table>` : " <span>— ยังไม่มี —</span>"}</div>`;
      let ex = (d.candidates || []).find((c) => c.exact);
      if (m) fill(m);
      else if (d.status === "SUGGEST" && ex) { form.cid = ex.id; fill({ cust_type: "JURISTIC", name: ex.name, address: ex.address, tax_id: ex.tax_id, branch_code: ex.branch_code }); }
      else fill({ cust_type: "JURISTIC" });
      let ks = C.querySelector("#c836-key"); ks && (ks.onchange = () => { cur = ks.value; draw(); });
      C.querySelectorAll('input[name="c836-src"]').forEach((r) => { r.onchange = () => { form.src = r.value; C.querySelector("#c836-ms").hidden = r.value !== "MASTER"; if (r.value === "MANUAL") form.cid = null; }; });
      ["c836-type", "c836-name", "c836-addr", "c836-tax", "c836-br"].forEach((id) => { let e = C.querySelector("#" + id); e && e.addEventListener("input", check); e && e.addEventListener("change", () => { if (id === "c836-type") { let f = C.querySelector("#c836-type").value === "FOREIGN"; C.querySelector("#c836-taxr").hidden = f; C.querySelector("#c836-brr").hidden = f || C.querySelector("#c836-type").value === "PERSON"; } check(); }); });
      let pick = (id) => {
        let c = ((data[cur] || {}).candidates || []).concat(form.found || []).find((z) => z.id === id); if (!c) return;
        form.cid = c.id; form.src = "MASTER"; C.querySelectorAll(".c836-cand").forEach((b) => b.classList.toggle("on", b.dataset.cid === id));
        fill({ cust_type: (C.querySelector("#c836-type").value || "JURISTIC"), name: c.name, address: c.address, tax_id: c.tax_id || c.citizen_id, branch_code: c.branch_code });
      };
      C.querySelector("#c836-cands").onclick = (ev) => { let b = ev.target.closest && ev.target.closest("[data-cid]"); b && pick(b.dataset.cid); };
      let qt = 0, qi = C.querySelector("#c836-q");
      qi && (qi.oninput = () => { clearTimeout(qt); qt = setTimeout(async () => { let q = qi.value.trim(); if (!q) { C.querySelector("#c836-cands").innerHTML = CAND((data[cur] || {}).candidates || [], form.cid); return; }
        try { let r = await RPC("njacc_cust836_search", { p: { q } }); form.found = r || []; C.querySelector("#c836-cands").innerHTML = CAND(form.found, form.cid) || '<div style="padding:6px 8px;color:#64748b">ไม่พบ — เลือก “กรอกเอง”</div>'; } catch (e) { TOAST("ค้นหาไม่สำเร็จ — " + RE836(e), "err"); } }, 300); });
    };
    let load = async (k) => {
      try { let r = await RPC("njacc_cust836_get", { p: { keys } }); (r || []).forEach((x) => { data[x.customer_key] = x; }); if (k) cur = k; draw(); }
      catch (e) { C.innerHTML = `<div class="c836-err">${n(RE836(e))}</div>`; }
    };
    SV.onclick = async () => {
      if (SV.disabled || check().length) return;
      let d = data[cur] || {}, t = val("c836-type");
      SV.disabled = !0; let lb = SV.textContent; SV.textContent = "กำลังบันทึก…";
      try {
        await RPC("njacc_cust836_save", { p: { customer_key: cur, excel_name: cur, customer_id: form.src === "MASTER" ? form.cid : null, cust_type: t, name: val("c836-name"), address: val("c836-addr"),
          tax_id: val("c836-tax"), branch_code: val("c836-br"), ver: d.mapping ? d.mapping.ver : null } });
        saved = !0; TOAST("บันทึก CUSTOMER “" + cur + "” แล้ว", "ok");
        let nx = keys.find((k) => k !== cur && !["CONFIRMED"].includes((data[k] || {}).status));
        await load(cur);
        if (nx) { cur = nx; draw(); } else if (opts.closeOnSave !== !1) close();
      } catch (e) { TOAST(RE836(e), "err"); /CHANGED/.test(String(e && e.message || e)) && (await load(cur)); }
      finally { SV.textContent = lb; check(); }
    };
    load();
  });
}
function CAND(a, cid) {
  return (a || []).map((c) => `<button type="button" class="c836-cand${c.id === cid ? " on" : ""}" data-cid="${n(c.id)}"><b>${n(c.name || "-")}</b>${c.exact ? ' <span class="bd836 ok">ตรงชื่อ / รหัส</span>' : ""}<small>รหัส ${n(c.code || "-")} · TAX ID ${n(c.tax_id || c.citizen_id || "-")} · BRANCH ${n(c.branch_code || "-")} · ${n(c.address || "-")}</small></button>`).join("");
}

/* ══════════ (1) FINANCE → ADVANCE : ระบบเก่า (UPLOAD EXCEL) ══════════ */
const S = { q: "", view: "all", customer_key: "", from: "", to: "", page: 1, size: 50, iq: "", ifrom: "", ito: "", cust850: "", comp850: "", ipage: 1, isize: 20 };   /* V.850 */
const SEL = new Map();
let CTX = null, PERM = { issue: !1, upload: !1 }, TK = 0;

export function mount836(host, ctx) {
  ST836(); CTX = Object.assign({}, CTX || {}, ctx || {}, { host });
  let tab = CTX.tab === "issued" ? "issued" : "pending";
  if (host.__tab836 !== tab || !host.__b836) {
    host.__tab836 = tab; host.__b836 = 1;
    let dk = tab === "issued" && CTX.deps && CTX.deps.MQ850 && !CTX.deps.MQ850();   /* V.850 : Desktop */
    host.innerHTML = tab === "issued" ? (dk ? HI850() : HI()) : HP();
    tab === "issued" ? AI(host) : AP(host);
    dk && OP850(host);
  }
  return tab === "issued" ? LI(host) : LP(host);
}
export function reload836() { let h = CTX && CTX.host; h && h.isConnected && (h.__tab836 === "issued" ? LI(h) : LP(h)); }

function UB(id) { return SA() ? `<button type="button" class="btn btn-sm up836" ${id ? `id="${id}"` : ""} data-up836 title="UPLOAD EXCEL — ADVANCE ระบบเก่า (.xlsx / .xls · เลือกได้หลายไฟล์ · SUPER_ADMIN)">⬆ UPLOAD EXCEL</button>` : ""; }
function HP() {
  return `<div class="ch-panel p836-in"><div class="fbar">`
    + `<label class="fl836 fl836-q"><span>ค้นหา</span><input class="inp" data-a836="q" value="${n(S.q)}" placeholder="INVOICE ADV / ลูกค้า / บริษัท / Customer Job No. / Invoice No. * / Billing Note / CASE / วันที่" autocomplete="off"></label>`
    + `<label class="fl836"><span>สถานะ</span><select class="sel" data-a836="view"><option value="all">ทั้งหมด</option><option value="ready">พร้อมออกใบเสร็จ</option><option value="review">รอตรวจสอบ</option></select></label>`
    + `<label class="fl836"><span>ลูกค้า (Excel)</span><select class="sel" data-a836="customer_key"><option value="">ทั้งหมด</option></select></label>`
    + `<label class="fl836"><span>Date invoice ตั้งแต่</span><input class="inp" type="date" data-a836="from" value="${n(S.from)}"></label>`
    + `<label class="fl836"><span>ถึง</span><input class="inp" type="date" data-a836="to" value="${n(S.to)}"></label>`
    + `<button type="button" class="btn btn-o btn-sm" data-clr836>ล้างค้นหา</button><button type="button" class="btn btn-sm rf884" data-rf884 title="โหลดข้อมูลล่าสุดจากฐานข้อมูล (คงตัวกรอง / หน้า / แท็บ / ระบบ เดิม)">⟳ รีเฟรช</button>${UB("l836-up")}${SA() ? '<button type="button" class="btn btn-sm hd837" id="l836-hd" title="INVOICE ที่นำออกจากใบเสร็จ — ตรวจสอบการรับชำระก่อนคืนเข้ารอรับชำระ (SUPER_ADMIN)">รอตรวจสอบการรับชำระ</button>' : ""}`   /* V.837 */
    + `<button type="button" class="btn btn-sm xl734" data-xl836>⬇ EXPORT EXCEL</button>`
    + `<button type="button" class="btn btn-sm xl734 dsv1006" data-dsv1006 title="EXCEL SOA DSV — เลือกลูกค้าและวันที่สรุปยอด แล้วดึง INVOICE ค้างชำระทั้งหมดของลูกค้าอัตโนมัติ (ฟอร์มสรุปอินวอยค้างจ่าย SOA ตามแบบฟอร์ม DSV)">⬇ EXCEL SOA DSV</button>`
    + `<button type="button" class="btn btn-sm xl734 dsv1006" data-kn1029 title="SOA KN — BILLING STATEMENT (ADVANCE DAY 7) ตามแบบฟอร์ม KN · ดาวน์โหลดทันทีตามคำค้น / ตัวกรองปัจจุบัน (ทุกหน้า)">⬇ SOA KN</button>`   /* V.1029 */
    + `<button type="button" class="btn btn-sm xl734 dsv1006" data-mk1045 title="SOA MAERSK — แบบฟอร์ม SOA ของ Maersk (INVOICE ADV) · ดาวน์โหลดทันทีตามคำค้น / ตัวกรองปัจจุบัน (ทุกหน้า)">⬇ SOA MAERSK</button>`   /* V.1045 */   /* V.1006 · V.1007 */
    + `<button type="button" class="btn btn-sm rp836" id="l836-rp" disabled hidden>🧾 ADVANCE PDF</button>`
    + `<button type="button" class="btn btn-sm pst1054-btn" id="l836-pst" hidden title="วางเลข INVOICE ADV หลายรายการ แล้วค้นหาและติ๊กเลือกให้อัตโนมัติ (ทุกหน้า · ไม่ออกเอกสาร)">📋 PASTE</button>`   /* V.1054 */   /* V.917 : ชื่อปุ่มสั้นลง · V.921 : ย้าย Comment ออกจากสตริง HTML (เดิมหลุดมาแสดงบนหน้าจอ) */
    + `<button type="button" class="btn btn-sm cu836" id="l836-cu" title="ตรวจสอบ / แก้ไข CUSTOMER ของรายการที่เลือก (หรือของลูกค้าที่กรอง)">ตรวจสอบ / แก้ไข CUSTOMER</button>`
    + `<span class="sel836" id="l836-si"></span><button type="button" class="btn btn-sm btn-o" id="l836-clr" disabled>ล้างรายการที่เลือก</button></div>`
    + `<div class="sum836" id="l836-sum"></div><div class="card mt-2" id="l836-pgn"></div>`
    + `<div class="tbl-wrap lp-scroll"><table class="tbl t836"><thead><tr><th class="center"><input type="checkbox" id="l836-all" aria-label="เลือกทั้งหน้า"></th><th>INVOICE ADV ระบบเก่า</th><th>Date invoice</th><th>ลูกค้า</th><th>บริษัท INVOICE</th><th>Customer Job No.</th><th>Invoice No. *</th><th class="r">ยอด ADVANCE</th><th class="r">ยอดรวมสำหรับตรวจสอบ</th><th>Billing Note no.</th><th>CASE</th><th>สถานะ</th></tr></thead>`
    + `<tbody id="l836-tb"><tr><td colspan="12" class="load-row"><div class="spin"></div></td></tr></tbody></table></div></div>`;
}
function HI() {
  return `<div class="ch-panel p836-in"><div class="fbar">`
    + `<label class="fl836 fl836-q"><span>ค้นหา</span><input class="inp" data-i836="iq" value="${n(S.iq)}" placeholder="เลขใบเสร็จ / INVOICE ADV / ลูกค้า / บริษัท / Customer Job No. / วันที่" autocomplete="off"></label>`
    + `<label class="fl836"><span>วันที่ออก ตั้งแต่</span><input class="inp" type="date" data-i836="ifrom" value="${n(S.ifrom)}"></label>`
    + `<label class="fl836"><span>ถึง</span><input class="inp" type="date" data-i836="ito" value="${n(S.ito)}"></label>`
    + `<button type="button" class="btn btn-o btn-sm" data-iclr836>ล้างค้นหา</button><button type="button" class="btn btn-sm rf881" data-irf881 title="โหลดรายการใบเสร็จล่าสุดจากฐานข้อมูล (คงตัวกรอง / หน้า / แท็บ เดิม)">⟳ รีเฟรช</button><button type="button" class="btn btn-sm xl734" data-ixl836>⬇ EXPORT EXCEL</button>${UB("")}</div>`
    + `<div class="sum836" id="l836-isum"></div><div class="card mt-2" id="l836-ipgn"></div>`
    + `<div class="tbl-wrap lp-scroll"><table class="tbl t836"><thead><tr><th>เลขที่ใบเสร็จ</th><th>วันที่ออก</th><th>Customer</th><th class="center">จำนวน INVOICE</th><th class="r">ยอดรวม</th><th>สถานะ</th><th class="center col-act">จัดการ</th></tr></thead>`
    + `<tbody id="l836-itb"><tr><td colspan="7" class="load-row"><div class="spin"></div></td></tr></tbody></table></div></div>`;
}
function HI850() {   /* V.850 (RUN-850) : แถบใบเสร็จที่ออกแล้ว (ระบบเก่า · Desktop) */
  let dp = CTX.deps; dp.ST850();
  return `<div class="ch-panel p836-in">` + dp.FB850("data-i836", { iq: S.iq, ifrom: S.ifrom, ito: S.ito }, ["iq", "ifrom", "ito"], `<button type="button" class="btn btn-sm go850" data-igo850>ค้นหา</button><button type="button" class="btn btn-sm clr850" data-iclr836>ล้างค้นหา</button><button type="button" class="btn btn-sm rf881" data-irf881 title="โหลดรายการใบเสร็จล่าสุดจากฐานข้อมูล (คงตัวกรอง / หน้า / แท็บ เดิม)">⟳ รีเฟรช</button><button type="button" class="btn btn-sm xl734" data-ixl836>⬇ EXPORT EXCEL</button>${UB("")}`)
    + `<div class="sum850" id="l836-isum"></div><div class="card mt-2" id="l836-ipgn"></div>`
    + `<div class="tbl-wrap lp-scroll"><table class="tbl t836 t850"><thead><tr>${dp.RH850}</tr></thead><tbody id="l836-itb"><tr><td colspan="9" class="load-row"><div class="spin"></div></td></tr></tbody></table></div></div>`;
}
async function OP850(host) {   /* V.850 : Dropdown ลูกค้า / บริษัท (ยังไม่รัน RUN-850 = ทั้งหมดเท่านั้น) */
  let r = null; try { r = await RPC("njacc_adv850_opts", { p: { src: "xls" } }); } catch (e) { r = null; }
  /* V.880 (RUN-880 : pairs) : ลูกค้า ↔ บริษัท สัมพันธ์กัน — แสดงเฉพาะคู่ที่มีใบเสร็จจริง · ยังไม่รัน RUN-880 = รายชื่อเดิม */
  let P = r && Array.isArray(r.pairs) ? r.pairs : null, el = (k) => host.querySelector('[data-i836="' + k + '"]'), first = !0;
  let fill = () => {
    let sc = el("cust850"), sk = el("comp850"), cv = first ? String(S.cust850 || "") : sc ? sc.value : "", kv = first ? String(S.comp850 || "") : sk ? sk.value : ""; first = !1;
    [["cust850", "ลูกค้าทั้งหมด", "customers", 0, cv, kv], ["comp850", "บริษัททั้งหมด", "companies", 1, kv, cv]].forEach(([k, ph, f, ix, cur, ov]) => {
      let s = el(k); if (!s) return;
      let h = `<option value="">${ph}</option>` + ((r && r[f]) || []).filter((v) => !P || !ov || v === cur || P.some((p) => p[ix] === v && p[1 - ix] === ov)).map((v) => `<option value="${n(v)}">${n(v)}</option>`).join("");
      s.__h880 !== h && ((s.__h880 = h), (s.innerHTML = h)); s.value !== cur && (s.value = cur); s.__fl880 = fill;
      P && !s.__f880 && ((s.__f880 = 1), s.addEventListener("change", () => { s.__fl880 && s.__fl880(); }));
    });
  };
  fill();
}
function IR850(o, i) {   /* V.850 : 1 Receipt ID = 1 แถว (9 คอลัมน์) */
  let id = n(o.receipt_id), no = n(o.receipt_no), off = (S.ipage - 1) * S.isize;
  return `<tr class="r850"><td class="center">${N(off + i + 1)}</td><td class="nowrap"><button type="button" class="an850" data-it836="${id}" title="เปิดรายละเอียด ${no}">${no}</button></td>`
    + `<td class="center nowrap">${D(o.receipt_date)}</td><td class="c850" title="${n(o.customer_name)}">${n(o.customer_name)}</td><td class="center">${N(o.job_count || 0)}</td><td class="center">${N(o.invoice_count)}</td>`
    + `<td class="r">${M(o.total)}</td><td class="r pay850">${M(o.total)}</td>`
    + `<td class="center nowrap col-act"><button type="button" class="btn btn-sm b850" data-it836="${id}">รายการ</button><button type="button" class="btn btn-sm p850" data-ipm850="${id}" aria-haspopup="menu" title="PREVIEW / PRINT / SAVE PDF — ${no} (เลขเดิม)">พิมพ์ ▼</button>`
    + (SA() ? `<button type="button" class="btn btn-sm e850" data-ed836="${id}" title="แก้ไข — เพิ่ม / นำออก INVOICE ADV · ใช้เลขเดิม (SUPER_ADMIN)">แก้ไข</button>` : "") + `</td></tr>`;
}
async function DOC850(k, id, b) {   /* V.850 : PREVIEW / PRINT / SAVE PDF = เอกสารที่บันทึก (เลขเดิม · ไม่ออกเลขใหม่) */
  if (!id || (b && b.disabled)) return; b && (b.disabled = !0);
  try { let docs = await LD([id]), dp = CTX.deps;
    if (k === "pv") await dp.RW788(docs, { sample: !1, title: "RECEIPT ADVANCE " + docs[0].receipt_no + " (UPLOAD EXCEL)" }, null);
    else if (k === "pr") { dp.ST788(); dp.RX788(dp.RF788(docs[0], !1), "RECEIPT_ADVANCE_" + docs[0].receipt_no); }
    else await dp.SVH791(dp.RF788(docs[0], !1), "RECEIPT_ADVANCE_" + docs[0].receipt_no, null);
  } catch (e) { TOAST("เปิด RECEIPT ADVANCE ไม่สำเร็จ — " + RE836(e), "err"); }
  finally { b && (b.disabled = !1); }
}
function filt() { return { q: S.q || null, view: S.view, customer_key: S.customer_key || null, from: S.from || null, to: S.to || null }; }
function sync(host) {
  let cnt = SEL.size, sum = 0; SEL.forEach((r) => { sum += Math.round(Number(r.advance_amount || 0) * 100); });
  let rp = host.querySelector("#l836-rp"), si = host.querySelector("#l836-si"), cl = host.querySelector("#l836-clr");
  rp && (rp.hidden = !PERM.issue, rp.disabled = !cnt, rp.textContent = "🧾 ADVANCE PDF"/* V.917 */ + (cnt ? " (" + cnt + ")" : ""));
  let ps1054 = host.querySelector("#l836-pst"); ps1054 && (ST1054(), ps1054.hidden = !PERM.issue);   /* V.1054 : สิทธิ์เดียวกับ Checkbox */
  si && (si.textContent = cnt ? "เลือก " + N(cnt) + " รายการ · ADVANCE รวม " + M(sum / 100) : "");
  cl && (cl.disabled = !cnt);
  let cbs = [...host.querySelectorAll(".l836-cb")], all = host.querySelector("#l836-all");
  all && (all.checked = cbs.length > 0 && cbs.every((c) => c.checked), all.indeterminate = !all.checked && cbs.some((c) => c.checked), all.disabled = !cbs.length || !PERM.issue);
}
function CS(r) {
  let s = r.cust_status === "OK" ? ["ok", "CUSTOMER ✓"] : r.cust_status === "INVALID" ? ["bad", "CUSTOMER ไม่ครบ"] : ["need", "ยังไม่ยืนยัน CUSTOMER"];
  return `<span class="bd836 ${s[0]}" title="${n(r.cust_name || "")}">${s[1]}</span>`;
}
function RW(r) {
  let id = n(r.id), ok = !r.reason && PERM.issue;
  return `<tr data-ax="${id}"><td class="center" data-l="เลือก">${ok ? `<input type="checkbox" class="l836-cb" data-ax836="${id}"${SEL.has(r.id) ? " checked" : ""} aria-label="เลือก ${n(r.invoice_no)}">` : `<span title="${n(r.reason || "ไม่มีสิทธิ์ออกใบเสร็จ")}">–</span>`}</td>`
    + `<td class="nowrap" data-l="INVOICE ADV ระบบเก่า"><b>${n(r.invoice_no)}</b></td><td class="nowrap" data-l="Date invoice">${D(r.doc_date) || "-"}</td>`
    + `<td data-l="ลูกค้า">${n(r.customer_name || "-")}<br>${CS(r)}</td><td data-l="บริษัท INVOICE">${n(r.company_invoice || "-")}</td><td data-l="Customer Job No.">${n(r.customer_job_no || "-")}</td>`
    + `<td data-l="Invoice No. *" style="max-width:220px;word-break:break-all">${n(r.source_invoice_no || "-")}</td><td class="r" data-l="ยอด ADVANCE"><b>${M(r.advance_amount)}</b></td><td class="r" data-l="ยอดรวมสำหรับตรวจสอบ">${M(r.total_check)}</td>`
    + `<td data-l="Billing Note no.">${n(r.billing_note || "-")}</td><td data-l="CASE">${n(r.case_no || "-")}</td>`
    + `<td data-l="สถานะ">${r.reason ? `<span class="bd836 need">รอตรวจสอบ</span><span class="why836">${n(r.reason)}</span>` : '<span class="bd836 ok">พร้อมออกใบเสร็จ</span>'}</td></tr>`;
}
async function LP(host, rf) {   /* V.884 : rf = กดรีเฟรช */
  let tk = ++TK, tb = host.querySelector("#l836-tb"); if (!tb) return;
  try {
    let r = await RPC("njacc_ax836_pending", { p: Object.assign(filt(), { page: S.page, size: S.size }) }); if (tk !== TK || !host.isConnected) return;
    PERM = r && r.perm || PERM; host.__rows836 = r && r.rows || [];
    let k = r && r.kpi || {}, cs = host.querySelector('[data-a836="customer_key"]');
    cs && (cs.innerHTML = '<option value="">ทั้งหมด</option>' + (r.customers || []).map((c) => `<option value="${n(c.key)}"${c.key === S.customer_key ? " selected" : ""}>${n(c.key)} (${N(c.count)})${c.status === "OK" ? "" : " · ยังไม่ยืนยัน"}</option>`).join(""));
    let vs = host.querySelector('[data-a836="view"]'); vs && (vs.value = S.view);
    host.querySelector("#l836-sum").innerHTML = `<span>รายการรอรับชำระ (ระบบเก่า) <b>${N(k.rows)}</b></span><span>พร้อมออก <b>${N(k.ready)}</b> · ADVANCE <b>${M(k.amount)}</b></span><span>รอตรวจสอบ <b>${N(k.review)}</b></span><span>ลูกค้ายังไม่ยืนยัน <b>${N(k.cust_missing)}</b> ชื่อ</span>`;
    tb.innerHTML = host.__rows836.length ? host.__rows836.map(RW).join("") : '<tr><td colspan="12" class="empty">ไม่มีรายการ — กด “⬆ UPLOAD EXCEL” เพื่อนำเข้าข้อมูล ADVANCE ระบบเก่า</td></tr>';
    PGN(host.querySelector("#l836-pgn"), { page: S.page, size: S.size, total: r && r.total || 0 }, ({ page: a, size: z }) => { S.page = a; S.size = z; LP(host); }, { lp: !0 });
    sync(host);
    let hb = host.querySelector("#l836-hd"); hb && hcount837("ADV").then((c) => { hb.isConnected && (hb.textContent = "รอตรวจสอบการรับชำระ (" + N(c) + ")"); });   /* V.837 */
    return !0;
  } catch (e) {
    if (tk !== TK || !host.isConnected) return;
    if (rf) { TOAST("รีเฟรชไม่สำเร็จ — " + RE836(e) + " (ยังแสดงข้อมูลเดิม)", "err"); return !1; }   /* V.884 */
    tb.innerHTML = `<tr><td colspan="12" class="empty">โหลดรายการไม่สำเร็จ — ${n(RE836(e))} <button type="button" class="btn btn-sm btn-o" data-rt836>ลองใหม่</button></td></tr>`;
    let b = tb.querySelector("[data-rt836]"); b && (b.onclick = () => LP(host));
  }
}
function AP(host) {
  let tm = 0, run = () => { tm = 0; let o = {}; host.querySelectorAll("[data-a836]").forEach((e) => { o[e.dataset.a836] = String(e.value || "").trim(); }); Object.assign(S, o, { page: 1 }); LP(host); };
  let on = (ev) => { let e = ev.target; if (!e || !e.dataset || !e.dataset.a836 || ev.isComposing) return; clearTimeout(tm); tm = setTimeout(run, e.tagName === "INPUT" && e.type !== "date" ? 300 : 0); };
  host.addEventListener("input", on); host.addEventListener("change", (ev) => {
    let c = ev.target;
    if (c && c.classList && c.classList.contains("l836-cb")) { let r = (host.__rows836 || []).find((x) => x.id === c.dataset.ax836); c.checked && r ? SEL.set(r.id, r) : SEL.delete(c.dataset.ax836); sync(host); return; }
    if (c && c.id === "l836-all") { (host.__rows836 || []).forEach((r) => { if (r.reason || !PERM.issue) return; c.checked ? SEL.set(r.id, r) : SEL.delete(r.id); }); host.querySelectorAll(".l836-cb").forEach((x) => { x.checked = SEL.has(x.dataset.ax836); }); sync(host); return; }
    on(ev);
  });
  host.addEventListener("click", (ev) => {
    let b = ev.target.closest && ev.target.closest("[data-clr836],[data-xl836],[data-dsv1006],[data-kn1029],[data-mk1045],#l836-rp,#l836-pst,#l836-cu,#l836-clr,#l836-hd,[data-rf884]"); if (!b) return;
    ev.preventDefault();
    if (b.id === "l836-pst") { PL1054(host); return; }   /* V.1054 */
    if (b.hasAttribute("data-rf884")) { clearTimeout(tm); RF884(host, b); return; }   /* V.884 */
    if (b.hasAttribute("data-clr836")) { host.querySelectorAll("[data-a836]").forEach((e) => { e.value = ""; }); Object.assign(S, { q: "", view: "all", customer_key: "", from: "", to: "", page: 1 }); LP(host); }
    else if (b.hasAttribute("data-xl836")) XP(b);
    else if (b.hasAttribute("data-dsv1006")) XD1006L(b);
    else if (b.hasAttribute("data-mk1045")) XD1045L(b);   /* V.1045 */
    else if (b.hasAttribute("data-kn1029")) XD1029L(b);   /* V.1029 */   /* V.1006 · V.1007 */
    else if (b.id === "l836-rp") RO(host);
    else if (b.id === "l836-hd") holds837("ADV", { onDone: () => LP(host) });   /* V.837 */
    else if (b.id === "l836-clr") { SEL.clear(); host.querySelectorAll(".l836-cb").forEach((x) => { x.checked = !1; }); sync(host); }
    else if (b.id === "l836-cu") {
      let ks = [...new Set([...SEL.values()].map((r) => r.customer_key).filter(Boolean))];
      if (!ks.length && S.customer_key) ks = [S.customer_key];
      if (!ks.length) ks = [...new Set((host.__rows836 || []).filter((r) => r.customer_key && r.cust_status !== "OK").map((r) => r.customer_key))].slice(0, 50);
      if (!ks.length) { TOAST("เลือกรายการ หรือเลือกลูกค้าในตัวกรองก่อน", "err"); return; }
      cust836(ks, { closeOnSave: !1 }).then((s) => { s && LP(host); });
    }
  });
}
async function LI(host, rf) {   /* V.881 : rf = กดรีเฟรช */
  let tk = ++TK, tb = host.querySelector("#l836-itb"); if (!tb) return;
  try {
    let r = await RPC("njacc_radv836_list", { p: { q: S.iq || null, from: S.ifrom || null, to: S.ito || null, cust850: S.cust850 || null, comp850: S.comp850 || null, page: S.ipage, size: S.isize } }); if (tk !== TK || !host.isConnected) return;   /* V.850 */
    let k = r && r.kpi || {};
    if (host.querySelector("table.t850")) {   /* V.850 : Desktop */
      host.querySelector("#l836-isum").innerHTML = `<span>ใบเสร็จ <b>${N(k.receipts)}</b> ใบ</span><span>JOB <b>0</b></span><span>INVOICE <b>${N(k.invoices)}</b></span><span>ยอดรวม ADVANCE <b>${M(k.amount)}</b></span>`;
      let rw = r && r.rows || []; tb.innerHTML = rw.length ? rw.map(IR850).join("") : '<tr><td colspan="9" class="empty">ไม่พบรายการ</td></tr>';
      PGN(host.querySelector("#l836-ipgn"), { page: S.ipage, size: S.isize, total: r && r.total || 0 }, ({ page: a, size: z }) => { S.ipage = a; S.isize = z; LI(host); }, { lp: !0 });
      return !0;
    }
    host.querySelector("#l836-isum").innerHTML = `<span>ใบเสร็จ (ระบบเก่า) <b>${N(k.receipts)}</b> ใบ</span><span>INVOICE <b>${N(k.invoices)}</b></span><span>ยอดรวม <b>${M(k.amount)}</b></span>`;
    let rows = r && r.rows || [];
    ST837();   /* V.837 */
    try { CTX.deps.ST850 && CTX.deps.ST850(); } catch (e8) {}   /* V.857 : สไตล์ปุ่ม Mobile */
    tb.innerHTML = rows.length ? rows.map((o) => { let id = n(o.receipt_id), no = n(o.receipt_no);
      return `<tr><td class="nowrap" data-l="เลขที่ใบเสร็จ"><b>${no}</b>${o.replaces_no ? `<span class="rp837">แทน ${n(o.replaces_no)} (VOID)</span>` : ""}</td><td class="nowrap" data-l="วันที่ออก">${D(o.receipt_date)}</td><td data-l="Customer">${n(o.customer_name)}</td>`
        + `<td class="center" data-l="จำนวน INVOICE">${N(o.invoice_count)}</td><td class="r" data-l="ยอดรวม"><b>${M(o.total)}</b></td><td data-l="สถานะ"><span class="bdg789 bd836 ok">ออกใบเสร็จแล้ว</span></td>`
        + `<td class="center nowrap col-act" data-l="จัดการ"><button type="button" class="btn btn-sm b850" data-it836="${id}">รายการ</button><button type="button" class="btn btn-sm p850" data-ipm850="${id}" aria-haspopup="menu" title="PREVIEW / PRINT / SAVE PDF — ${no} (เลขเดิม)">พิมพ์ ▼</button>${SA() ? `<button type="button" class="btn btn-sm e850" data-ed836="${id}" title="แก้ไข — เพิ่ม / นำออก INVOICE ADV · ใช้เลขเดิม (SUPER_ADMIN)">แก้ไข</button>` : ""}</td></tr>`;   /* V.857 : Mobile = ปุ่มเดียวกับ Desktop */ }).join("")
      : '<tr><td colspan="7" class="empty">ไม่พบรายการ</td></tr>';
    PGN(host.querySelector("#l836-ipgn"), { page: S.ipage, size: S.isize, total: r && r.total || 0 }, ({ page: a, size: z }) => { S.ipage = a; S.isize = z; LI(host); }, { lp: !0 });
    return !0;
  } catch (e) {
    if (tk !== TK || !host.isConnected) return;
    if (rf) { TOAST("รีเฟรชไม่สำเร็จ — " + RE836(e) + " (ยังแสดงข้อมูลเดิม)", "err"); return !1; }   /* V.881 : ไม่ล้างข้อมูลเดิม */
    tb.innerHTML = `<tr><td colspan="9" class="empty">โหลดรายการไม่สำเร็จ — ${n(RE836(e))} <button type="button" class="btn btn-sm btn-o" data-rt885>ลองใหม่</button></td></tr>`;
    let rb885 = tb.querySelector("[data-rt885]"); rb885 && (rb885.onclick = (ev) => { ev.stopPropagation(); tb.innerHTML = '<tr><td colspan="9" class="load-row"><div class="spin"></div></td></tr>'; LI(host); });   /* V.885 */
  }
}
/* ═══ V.881 · FINANCE → ADVANCE · ใบเสร็จที่ออกแล้ว · ระบบเก่า (UPLOAD EXCEL) : ปุ่ม "⟳ รีเฟรช" (สีน้ำเงิน · ต่อจาก ล้างค้นหา ก่อน EXPORT EXCEL)
   โหลดรายการ / จำนวนใบเสร็จ / ยอดรวม / Pagination ใหม่จากฐานข้อมูล (RPC เดิม njacc_radv836_list) ด้วยตัวกรอง + หน้า + แท็บ + โหมด เดิมทุกค่า · ไม่โหลดทั้งเว็บ
   ระหว่างโหลด = "กำลังรีเฟรช…" + กดซ้ำไม่ได้ · ไม่สำเร็จ = แจ้งข้อผิดพลาด คงข้อมูลเดิม ═══ */
function ST881() { if (document.getElementById("st881")) return; let s = document.createElement("style"); s.id = "st881";
  s.textContent = ".btn.rf881{background:#2563eb!important;border:1px solid #2563eb!important;color:#fff!important;font-weight:700;white-space:nowrap}.btn.rf881:hover:not(:disabled){background:#1d4ed8!important;border-color:#1d4ed8!important}.btn.rf881:disabled{opacity:.65;cursor:wait}"; document.head.appendChild(s); }
async function RF881(host, b) {
  if (!b || b.disabled) return; let t0 = b.textContent; b.disabled = !0; b.setAttribute("aria-busy", "true"); b.textContent = "กำลังรีเฟรช…";
  try { let ok = await LI(host, !0); ok === !0 && OP850(host).catch(() => {}); }
  catch (e) { try { TOAST("รีเฟรชไม่สำเร็จ — " + RE836(e), "err"); } catch (_) {} }
  finally { b.disabled = !1; b.removeAttribute("aria-busy"); b.textContent = t0; }
}
function AI(host) {
  ST881();   /* V.881 */
  let tm = 0, run = () => { let o = {}; host.querySelectorAll("[data-i836]").forEach((e) => { o[e.dataset.i836] = String(e.value || "").trim(); }); Object.assign(S, o, { ipage: 1 }); LI(host); };
  let on = (ev) => { let e = ev.target; if (!e || !e.dataset || !e.dataset.i836) return; clearTimeout(tm); tm = setTimeout(run, e.type === "date" ? 0 : 300); };
  host.addEventListener("input", on); host.addEventListener("change", on);
  host.addEventListener("click", async (ev) => {
    let b = ev.target.closest && ev.target.closest("[data-iclr836],[data-ixl836],[data-it836],[data-ed836],[data-pv836],[data-pr836],[data-sv836],[data-igo850],[data-ipm850],[data-irf881]"); if (!b) return;
    ev.preventDefault();
    if (b.hasAttribute("data-irf881")) { clearTimeout(tm); RF881(host, b); return; }   /* V.881 */
    if (b.hasAttribute("data-igo850")) { clearTimeout(tm); run(); return; }   /* V.850 */
    if (b.dataset.ipm850) { let id = b.dataset.ipm850; CTX.deps.P850(b, [["📄", "PREVIEW", () => DOC850("pv", id, null)], ["🖨", "PRINT", () => DOC850("pr", id, null)], ["⬇", "SAVE PDF", () => DOC850("sv", id, null)]]); return; }   /* V.850 */
    if (b.hasAttribute("data-iclr836")) { host.querySelectorAll("[data-i836]").forEach((e) => { e.value = ""; }); Object.assign(S, { iq: "", ifrom: "", ito: "", cust850: "", comp850: "", ipage: 1 }); LI(host); return; }
    if (b.hasAttribute("data-ixl836")) { XI(b); return; }
    if (b.dataset.it836) { DT(b.dataset.it836); return; }
    if (b.dataset.ed836) { let dp = CTX.deps; edit837({ src: "ADV", id: b.dataset.ed836, pv: (docs, o, h) => dp.RW788(docs, o, h), load: (i) => LD([i]), onDone: () => LI(host) }); return; }   /* V.837 */
    let id = b.dataset.pv836 || b.dataset.pr836 || b.dataset.sv836; if (b.disabled) return; b.disabled = !0;
    try {
      let docs = await LD([id]), dp = CTX.deps;
      if (b.dataset.pv836) await dp.RW788(docs, { sample: !1, title: "RECEIPT ADVANCE " + docs[0].receipt_no + " (UPLOAD EXCEL)" }, null);
      else if (b.dataset.pr836) { dp.ST788(); dp.RX788(dp.RF788(docs[0], !1), "RECEIPT_ADVANCE_" + docs[0].receipt_no); }
      else await dp.SVH791(dp.RF788(docs[0], !1), "RECEIPT_ADVANCE_" + docs[0].receipt_no, null);
    } catch (e) { TOAST("เปิด RECEIPT ADVANCE ไม่สำเร็จ — " + RE836(e), "err"); }
    finally { b.disabled = !1; }
  });
}
export async function LD(ids) {   /* เอกสารที่บันทึก (สำเนา ณ เวลาออก) → รูปแบบ Template RECEIPT ADVANCE เดิม · ไม่ออกเลขใหม่ */
  let docs = [];
  for (let id of [].concat(ids || []).filter(Boolean)) {
    let r = await RPC("njacc_radv836_get", { p_id: id }), s = r && r.snapshot || {};
    docs.push({ receipt_no: r.receipt_no, receipt_date: r.receipt_date, payment_method: s.payment_method || r.payment_method, issuer: s.issuer || {}, customer: s.customer || {},
      items: s.items || [], total: s.total != null ? s.total : r.total, credit: s.credit, status: "ACTIVE" });
  }
  return docs;
}
async function DT(id) {
  try {
    let d = await RPC("njacc_radv836_items", { p_id: id }), c = d.customer || {}, it = d.items || [];
    let body = `<div class="u836"><div class="cb836"><span>เลขที่ใบเสร็จ</span><b>${n(d.receipt_no)}</b><span>วันที่ออก</span><b>${D(d.receipt_date)}</b><span>Customer</span><b>${n(c.name || d.customer_name)}</b>`
      + `<span>TAX ID / BRANCH</span><b>${n(c.tax_id || "-")} / ${n(c.branch_code || "-")}</b><span>ADDRESS</span><b>${n(c.address || "-")}</b><span>ชื่อใน Excel</span><b>${n((c.excel_names || []).join(", "))}</b></div>`
      + `<div class="tbl-wrap"><table><thead><tr><th>ลำดับ</th><th>INVOICE ADV ระบบเก่า</th><th>Date invoice</th><th>ลูกค้า (Excel)</th><th>บริษัท INVOICE</th><th>Customer Job No.</th><th class="r">Amount</th></tr></thead><tbody>`
      + it.map((z, j) => `<tr><td>${j + 1}</td><td>${n(z.invoice_no)}</td><td>${D(z.invoice_date)}</td><td>${n(z.customer_name || "-")}</td><td>${n(z.company_invoice || "-")}</td><td>${n(z.customer_job_no || "-")}</td><td class="r">${M(z.amount)}</td></tr>`).join("")
      + `</tbody><tfoot><tr><td colspan="6" class="r"><b>ยอดรวม (${N(it.length)} รายการ)</b></td><td class="r"><b>${M(d.total)}</b></td></tr></tfoot></table></div></div>`;
    let f = document.createElement("div"), dk = CTX.deps && CTX.deps.MQ850 && !CTX.deps.MQ850();   /* V.850 : Desktop = PREVIEW / PRINT / SAVE PDF ในหน้าต่างรายละเอียด */
    f.innerHTML = (dk ? '<button class="btn btn-sm b850" data-dt850="pv">PREVIEW</button><button class="btn btn-sm b850" data-dt850="pr">PRINT</button><button class="btn btn-sm b850" data-dt850="sv">SAVE PDF</button>' : "") + '<button class="btn btn-o" data-close>ปิด</button>';
    dk && f.querySelectorAll("[data-dt850]").forEach((x) => { x.onclick = () => DOC850(x.dataset.dt850, id, x); });
    MODAL({ title: "RECEIPT ADVANCE " + d.receipt_no + " — รายการ (UPLOAD EXCEL)", body, footer: f, wide: !0 });
  } catch (e) { TOAST("เปิดรายละเอียดใบเสร็จไม่สำเร็จ — " + RE836(e), "err"); }
}

/* ── ออก RECEIPT ADVANCE (ADV) จากรายการ Excel ที่เลือก ── */
async function RO(host) {
  let ids = [...SEL.keys()]; if (!ids.length) return;
  /* V.1055 (RUN-1055) : ยกเลิกข้อจำกัด 3,000 รายการต่อครั้ง (Server ไม่จำกัดจำนวนแล้ว) */
  let dp = CTX.deps, st = { pv: null, seen: !1, req: RQ("radv836"), busy: !1, done: null };
  let body = document.createElement("div"); body.className = "radv788-m";
  body.innerHTML = `<div id="r836-form"><div class="radv788-f"><label>วันที่เอกสาร <span class="req">*</span><input type="date" class="inp" id="r836-date" value="${TD()}" min="2026-11-01"></label>
    <label>วิธีรับชำระ <span class="req">*</span><select class="sel" id="r836-method"><option value="">— เลือก —</option>${(dp.PM788 || []).map((p) => `<option value="${p[0]}">${n(p[1])} (${n(p[2])})</option>`).join("")}</select></label></div>
    <div id="r836-sum" class="radv788-sum"><div class="load-row"><div class="spin"></div></div></div></div><div id="r836-doc" hidden></div>`;
  let foot = document.createElement("div"); foot.className = "radv788-foot";
  foot.innerHTML = '<button class="btn btn-o" data-close>ปิด</button><button class="btn btn-o" id="r836-pv" disabled>👁 ดูตัวอย่าง</button><button class="btn btn-p" id="r836-ok" disabled>✅ ยืนยันออก RECEIPT ADVANCE</button>';
  MODAL({ title: "RECEIPT ADVANCE — ใบรับเงินสำรองจ่าย (UPLOAD EXCEL ระบบเก่า)", body, footer: foot, fullscreen: !0, wide: !0 });
  let q = (s) => body.querySelector(s) || foot.querySelector(s), sum = q("#r836-sum"), pf = q("#r836-form"), pd = q("#r836-doc");
  let back = () => { pd.hidden = !0; pd.innerHTML = ""; pf.hidden = !1; };
  let need = () => !!(st.pv && st.pv.groups.some((g) => g.customer_status !== "OK"));
  let sc = () => {
    let ready = st.pv && st.pv.groups.length && q("#r836-date").value && q("#r836-method").value && !st.done;
    q("#r836-pv").disabled = !ready || st.busy;
    q("#r836-ok").disabled = !ready || st.pv.errors.length || need() || !st.seen || st.busy;
    q("#r836-ok").title = need() ? "กรุณาตรวจสอบ / ยืนยัน CUSTOMER ก่อน" : ready && !st.seen ? "กรุณากดดูตัวอย่างก่อนยืนยัน" : "";
  };
  let draw = () => {
    let p = st.pv; if (!p) return;
    let tot = p.groups.reduce((s, g) => s + Math.round(Number(g.total || 0) * 100), 0);
    sum.innerHTML = (p.errors.length ? `<div class="radv788-err"><b>⚠ รายการที่ออกเอกสารไม่ได้ (${p.errors.length}) — ระงับการยืนยัน</b><ul>${p.errors.map((e) => `<li>${n(e.invoice_no)} — ${n(e.reason)}</li>`).join("")}</ul><button class="btn btn-sm btn-o" id="r836-drop">นำรายการที่มีปัญหาออกจากรายการที่เลือก</button></div>` : "")
      + (need() ? '<div class="radv788-err"><b>⚠ ยังไม่ได้ตรวจสอบ / ยืนยัน CUSTOMER</b> — กด “ตรวจสอบ / แก้ไข CUSTOMER” ในแต่ละฉบับก่อนออกเอกสาร (ข้อมูลที่ยืนยันจะใช้ซ้ำครั้งต่อไป)</div>' : "")
      + `<div class="radv788-hd">เอกสารที่จะออก ${p.groups.length} ฉบับ (แยกตามลูกค้าที่ยืนยัน · ชื่อ + TAX ID + BRANCH ตรงกัน = ฉบับเดียว) · ${N(p.groups.reduce((s, g) => s + Number(g.count || 0), 0))} รายการ · ADVANCE รวม <b>${M(tot / 100)}</b> · ไม่หัก WHT</div>`
      + p.groups.map((g, k) => GB(g, k)).join("");
    let dr = q("#r836-drop"); dr && (dr.onclick = () => { p.errors.forEach((e) => SEL.delete(e.ax836_id)); ids = [...SEL.keys()]; sync(host); host.querySelectorAll(".l836-cb").forEach((c) => { c.checked = SEL.has(c.dataset.ax836); }); ids.length ? load() : (sum.innerHTML = '<div class="empty">ไม่มีรายการที่เลือก</div>', st.pv = null, sc()); });
    sum.querySelectorAll("[data-c836]").forEach((b) => { b.onclick = async () => { let co = {}; (st.pv.groups[+b.dataset.g] || {}).items.forEach((z) => { (co[z.customer_key] = co[z.customer_key] || []).push(z.company_invoice); }); (await cust836(JSON.parse(b.dataset.c836), { company: co })) && load(); }; });
    sc();
  };
  let load = async () => {
    st.pv = null; st.seen = !1; sc(); sum.innerHTML = '<div class="load-row"><div class="spin"></div><div class="mt-1">กำลังตรวจข้อมูลล่าสุดจาก Server…</div></div>';
    try { let r = await RPC("njacc_radv836_preview", { p: { ax_ids: ids } }); st.pv = { errors: r && r.errors || [], groups: r && r.groups || [] }; draw(); }
    catch (e) { sum.innerHTML = `<div class="radv788-err">${n(RE836(e))}</div>`; sc(); }
  };
  let showDocs = async (docs, o) => { pf.hidden = !0; pd.hidden = !1; pd.innerHTML = '<div class="load-row"><div class="spin"></div></div>'; await dp.RW788(docs, Object.assign({ back }, o), pd); };
  q("#r836-date").onchange = () => { st.seen = !1; sc(); };
  q("#r836-method").onchange = () => { st.seen = !1; sc(); };
  q("#r836-pv").onclick = async () => {
    let d = q("#r836-date").value, m = q("#r836-method").value; if (!st.pv || !d || !m) return;
    let I = dp.IS790((await import("./chunk-UWAYW6DC.js")).a);
    let docs = st.pv.groups.map((g) => ({ receipt_no: "SAMPLE", receipt_date: d, payment_method: m, issuer: I, customer: { name: g.customer_name, tax_id: g.customer_tax_id, branch_code: g.customer_branch, address: g.customer_address },
      items: (g.items || []).map((x, i) => ({ no: i + 1, invoice_no: x.invoice_no, invoice_date: x.invoice_date, description: "Advance Charge", amount: x.amount })), total: g.total, credit: g.credit }));
    st.seen = !0; sc(); await showDocs(docs, { sample: !0 });
  };
  q("#r836-ok").onclick = async () => {
    if (st.busy || !st.pv || st.pv.errors.length || need() || !st.seen) return;
    let d = q("#r836-date").value, m = q("#r836-method").value, ng = st.pv.groups.length, cnt = st.pv.groups.reduce((s, g) => s + Number(g.count || 0), 0);
    back();
    let ok0 = await new Promise((res) => { let old = pf.querySelector(".radv788-ask"); old && old.remove();
      pf.insertAdjacentHTML("afterbegin", `<div class="radv788-ask"><div>ออกเอกสาร <b>${ng} ฉบับ</b> · ${cnt} รายการ · วันที่ ${D(d)}<br>เมื่อยืนยันแล้ว ระบบจะออกเลข ADV จริง (ลำดับเดียวกับ ACCOUNTING) เปลี่ยนรายการเป็น PAID และล็อกข้อมูลทันที</div><div class="radv788-ask-b"><button class="btn btn-o" data-ask="0">ยกเลิก</button><button class="btn btn-p" data-ask="1">ยืนยันออกเอกสาร</button></div></div>`);
      pf.querySelectorAll("[data-ask]").forEach((x) => { x.onclick = () => { pf.querySelector(".radv788-ask").remove(); res(x.dataset.ask === "1"); }; }); });
    if (!ok0) return;
    st.busy = !0; sc(); let ok = q("#r836-ok"); ok.textContent = "กำลังบันทึก…";
    try {
      let I = dp.IS790((await import("./chunk-UWAYW6DC.js")).a);
      let exp = st.pv.groups.flatMap((g) => (g.items || []).map((x) => ({ ax836_id: x.ax836_id, amount: x.amount, customer_key: x.customer_key, invoice_no: x.invoice_no, cust_ver: x.cust_ver })));
      let r = await RPC("njacc_radv836_issue", { p: { request_id: st.req, ax_ids: exp.map((x) => x.ax836_id), receipt_date: d, payment_method: m, issuer: I, expected: exp } });
      st.done = r && r.receipts || []; st.req = RQ("radv836"); SEL.clear(); sync(host);
      sum.innerHTML = `<div class="radv788-okbox"><b>✅ ออก RECEIPT ADVANCE สำเร็จ ${st.done.length} ฉบับ</b> — รายการเปลี่ยนเป็น PAID และล็อกแล้ว</div><table class="tbl radv788-t"><thead><tr><th>Receipt No.</th><th>ลูกค้า</th><th class="r">รายการ</th><th class="r">ยอดรวม</th><th></th></tr></thead><tbody>`
        + st.done.map((x) => `<tr><td class="t-b">${n(x.receipt_no)}</td><td>${n(x.customer_name)}</td><td class="r">${N(x.count)}</td><td class="r">${M(x.total)}</td><td class="r"><button class="btn btn-sm btn-p" data-o836="${n(x.id)}">ดู / ดาวน์โหลด / พิมพ์</button></td></tr>`).join("") + "</tbody></table>";
      let open = async (a) => { try { await showDocs(await LD(a), { sample: !1 }); } catch (e) { back(); TOAST("เปิด RECEIPT ADVANCE ไม่สำเร็จ — " + RE836(e), "err"); } };
      sum.querySelectorAll("[data-o836]").forEach((b) => { b.onclick = () => open([b.dataset.o836]); });
      ok.textContent = "✅ ออกแล้ว"; TOAST("ออก RECEIPT ADVANCE " + st.done.map((x) => x.receipt_no).join(", ") + " แล้ว", "ok");
      await open(st.done.map((x) => x.id)); LP(host);
    } catch (e) {
      TOAST("ออก RECEIPT ADVANCE ไม่สำเร็จ — " + RE836(e), "err"); ok.textContent = "✅ ยืนยันออก RECEIPT ADVANCE";
      if (/NJACC_RADV_(CHANGED|INVALID)|NJACC_CUST836/.test(String(e && e.message || e))) { await load(); sum.insertAdjacentHTML("afterbegin", `<div class="radv788-err">${n(RE836(e))}</div>`); }
    } finally { st.busy = !1; sc(); }
  };
  await load();
}
function GB(g, k) {   /* ฉบับ + กล่อง CUSTOMER */
  let okc = g.customer_status === "OK";
  return `<div class="g836"><div class="g836-h"><span>ฉบับที่ ${k + 1} · <b>${n(g.customer_name)}</b> ${okc ? '<span class="bd836 ok">CUSTOMER ✓</span>' : '<span class="bd836 need">ยังไม่ยืนยัน CUSTOMER</span>'}</span><span>${N(g.count)} รายการ · <b>${M(g.total)}</b></span></div>`
    + `<div class="cb836"><span>CUSTOMER NAME</span><b>${n(okc ? g.customer_name : "-")}</b><span>ADDRESS</span><b>${n(g.customer_address || "-")}</b><span>TAX ID / BRANCH</span><b>${n(g.customer_tax_id || "-")} / ${n(g.customer_branch || "-")}</b>`
    + `<span>ชื่อใน Excel</span><b>${n((g.customer_keys || []).join(", "))}</b><span>COMPANY INVOICE</span><b>${n((g.company_invoices || []).filter(Boolean).join(", ") || "-")}</b>`
    + `${!okc && (g.customer_problems || []).length ? `<span>ต้องแก้</span><b style="color:#b91c1c">${n(g.customer_problems.join(" · "))}</b>` : ""}</div>`
    + `<button type="button" class="btn btn-sm cu836" data-g="${k}" data-c836='${n(JSON.stringify(g.customer_keys || [g.customer_key]))}'>ตรวจสอบ / แก้ไข CUSTOMER</button>`
    + `<table class="tbl radv788-t"><thead><tr><th>No.</th><th>INVOICE NO.</th><th>Invoice Date</th><th>บริษัท INVOICE</th><th class="r">Advance Amount</th></tr></thead><tbody>${(g.items || []).map((x, i) => `<tr><td class="center">${i + 1}</td><td>${n(x.invoice_no)}</td><td>${D(x.invoice_date)}</td><td>${n(x.company_invoice || "")}</td><td class="r">${M(x.amount)}</td></tr>`).join("")}</tbody></table></div>`;
}

/* ── EXPORT EXCEL (ตามตัวกรองปัจจุบัน · ทุกหน้า) ── */
async function XP(b) {
  if (b.disabled) return; b.disabled = !0; let lb = b.textContent; b.textContent = "กำลังส่งออก…";
  try {
    let rows = [], pg = 1, t = 0;
    do { let r = await RPC("njacc_ax836_pending", { p: Object.assign(filt(), { page: pg, size: 500 }) }); rows = rows.concat(r.rows || []); t = r.total || 0; pg++; } while (rows.length < t && pg < 400);
    let XL = await XLSX836(), H = ["INVOICE ADV ระบบเก่า", "Date invoice", "ลูกค้า", "CUSTOMER (ยืนยัน)", "บริษัท INVOICE", "Customer Job No.", "Invoice No. *", "ยอด ADVANCE", "ยอดรวมสำหรับตรวจสอบ", "Billing Note no.", "CASE", "สถานะ", "ไฟล์"];
    let A = [H].concat(rows.map((r) => [r.invoice_no, D(r.doc_date), r.customer_name || "", r.cust_name || "", r.company_invoice || "", r.customer_job_no || "", r.source_invoice_no || "", Number(r.advance_amount || 0), Number(r.total_check || 0), r.billing_note || "", r.case_no || "", r.reason ? "รอตรวจสอบ — " + r.reason : "พร้อมออกใบเสร็จ", r.file_name || ""]));
    let wb = XL.utils.book_new(); XL.utils.book_append_sheet(wb, XL.utils.aoa_to_sheet(A), "ADVANCE ระบบเก่า"); XL.writeFile(wb, "FINANCE_ADVANCE_UPLOAD_EXCEL_" + TD() + ".xlsx");
  } catch (e) { TOAST("ส่งออก Excel ไม่สำเร็จ — " + RE836(e), "err"); }
  finally { b.disabled = !1; b.textContent = lb; }
}
async function XI(b) {
  if (b.disabled) return; b.disabled = !0;
  try {
    let rows = [], pg = 1, t = 0;
    do { let r = await RPC("njacc_radv836_list", { p: { q: S.iq || null, from: S.ifrom || null, to: S.ito || null, cust850: S.cust850 || null, comp850: S.comp850 || null, page: pg, size: 200 } }); rows = rows.concat(r.rows || []); t = r.total || 0; pg++; } while (rows.length < t && pg < 400);   /* V.850 */
    let XL = await XLSX836(), A = [["Receipt (ADV)", "Receipt Date", "Customer", "Qty Job", "Qty Ad", "Advance", "Payment Received"]]   /* V.850 : หัวข้อเดียวกับหน้ารายงาน */
      .concat(rows.map((r) => [r.receipt_no, D(r.receipt_date), r.customer_name, Number(r.job_count || 0), Number(r.invoice_count || 0), Number(r.total || 0), Number(r.total || 0)]));
    let wb = XL.utils.book_new(); XL.utils.book_append_sheet(wb, XL.utils.aoa_to_sheet(A), "RECEIPT ADVANCE ระบบเก่า"); XL.writeFile(wb, "RECEIPT_ADVANCE_UPLOAD_EXCEL_" + TD() + ".xlsx");
  } catch (e) { TOAST("ส่งออก Excel ไม่สำเร็จ — " + RE836(e), "err"); }
  finally { b.disabled = !1; }
}

/* ══════════ UPLOAD EXCEL (ADVANCE ระบบเก่า) ══════════
   อ่านหัวคอลัมน์ตามชื่อจริง · ข้ามแถว TOTAL / แถวว่าง · Name CS / Status / Contact ห้ามนำเข้า · หัวที่ไม่มีในรายงาน = ข้าม
   ตรวจซ้ำ : ไฟล์เดิม (hash) · ซ้ำในไฟล์ / ข้ามไฟล์ · ซ้ำกับ Database · ออกใบเสร็จแล้ว · ข้อมูลเปลี่ยน → ยกเลิก | ดูรายการซ้ำ | ยืนยันใช้ไฟล์ล่าสุด
   บันทึก : BATCH 500 ตามลำดับ (Import ID) · Timeout = ตรวจสถานะก่อน แล้วแบ่ง 250 / 100 / 50 · สูงสุด 3 ครั้ง · ช่องว่างไม่ลบค่าเดิม */
const MAP = [
  [["invoiceno"], "invoice_no", "INVOICE ADV ระบบเก่า", "key"],
  [["date"], "doc_date", "Date invoice", "date"],
  [["customername"], "customer_name", "ลูกค้า", "text"],
  [["companyinvoice"], "company_invoice", "บริษัท INVOICE", "text"],
  [["customerjobno"], "customer_job_no", "Customer Job No.", "text"],
  [["dclinv", "dclinvoice"], "source_invoice_no", "Invoice No. *", "text"],
  [["advance"], "advance_amount", "ยอด ADVANCE", "num"],
  [["totalamout", "totalamount"], "total_check", "ยอดรวมสำหรับตรวจสอบ", "num"],
  [["aplbilling"], "billing_note", "Billing Note no.", "text"],
  [["case"], "case_no", "CASE", "text"]
];
const BAN = { namecs: 1, status: 1, contact: 1 };
const FLD = MAP.slice(1).map((m) => m[1]);
function NUM(v) { if (typeof v === "number") return isFinite(v) ? Math.round(v * 100) / 100 : NaN; let s = TX(v).replace(/[,\s฿]/g, ""); if (!s || s === "-") return null; let ng = /^\(.*\)$/.test(s); s = s.replace(/[()]/g, ""); if (!/^-?\d+(\.\d+)?$/.test(s)) return NaN; let x = Math.round(Number(s) * 100) / 100; return ng ? -x : x; }
function DTE(raw, txt, XL) {
  let p = (x) => String(x).padStart(2, "0"), ok = (y, m, d) => { y > 2400 && (y -= 543); let x = new Date(Date.UTC(y, m - 1, d)); return y > 1900 && x.getUTCFullYear() === y && x.getUTCMonth() === m - 1 && x.getUTCDate() === d ? y + "-" + p(m) + "-" + p(d) : null; };
  if (typeof raw === "number" && raw > 20000 && raw < 80000) { try { let c = XL.SSF.parse_date_code(raw); if (c) return ok(c.y, c.m, c.d); } catch (e) {} }
  let s = TX(txt != null && txt !== "" ? txt : raw), m;
  if ((m = s.match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4})$/))) return ok(+m[3], +m[2], +m[1]);
  if ((m = s.match(/^(\d{4})[\/.\-](\d{1,2})[\/.\-](\d{1,2})$/))) return ok(+m[1], +m[2], +m[3]);
  return null;
}
export function RV836(d) {   /* กติกาเดียวกับ njacc_ax836_rv (Server ตรวจซ้ำ) */
  if (!TX(d.customer_name)) return "ไม่มีชื่อลูกค้า";
  if (!d.doc_date) return "ไม่มีวันที่ INVOICE (Date)";
  if (!TX(d.company_invoice)) return "ไม่มีบริษัท INVOICE";
  if (d.advance_amount == null || Number.isNaN(d.advance_amount)) return "ไม่มียอด ADVANCE";
  if (d.advance_amount < 0) return "ยอด ADVANCE ติดลบ";
  if (d.advance_amount === 0 && (d.total_check || 0) > 0) return "Advance = 0 แต่ Total Amount > 0 (ห้ามใช้ Total แทน Advance)";
  if (d.advance_amount === 0) return "ยอด ADVANCE = 0";
  return "";
}
async function SHA(buf) {
  try { let h = await crypto.subtle.digest("SHA-256", buf); return [...new Uint8Array(h)].map((x) => x.toString(16).padStart(2, "0")).join(""); }
  catch (e) { let a = new Uint8Array(buf), h1 = 2166136261, h2 = 0; for (let j = 0; j < a.length; j++) { h1 = Math.imul(h1 ^ a[j], 16777619) >>> 0; h2 = (h2 * 31 + a[j]) >>> 0; } return "fnv" + h1.toString(16) + h2.toString(16) + a.length; }
}
export async function READ836(buf, name, seq, XL) {   /* ไฟล์ → แถว (ใช้ทดสอบได้) */
  let o = { seq, name, size: buf.byteLength, hash: await SHA(buf), sheet: "", rows: [], bad: [], used: [], skipped: [], total: 0, blank: 0, err: "" };
  let wb; try { wb = XL.read(new Uint8Array(buf), { type: "array", cellDates: !1, cellNF: !0, cellText: !0 }); } catch (e) { o.err = "อ่านไฟล์ไม่ได้ (ไม่ใช่ Excel .xlsx / .xls)"; return o; }
  for (let sn of wb.SheetNames || []) {
    let ws = wb.Sheets[sn], A = XL.utils.sheet_to_json(ws, { header: 1, raw: !1, defval: "", blankrows: !0 }), W = XL.utils.sheet_to_json(ws, { header: 1, raw: !0, defval: "", blankrows: !0 }), hi = -1, r0 = 0;
    try { r0 = XL.utils.decode_range(ws["!ref"]).s.r; } catch (e) {}
    for (let j = 0; j < Math.min(A.length, 40); j++) if ((A[j] || []).some((c) => NH(c) === "invoiceno")) { hi = j; break; }
    if (hi < 0) continue;
    let fx = {};
    (A[hi] || []).forEach((h0, j) => { let h = TX(h0), k = NH(h); if (!h) return;
      if (BAN[k]) { o.skipped.push(h + " (ห้ามนำเข้า)"); return; }
      let m = MAP.find((z) => z[0].includes(k));
      if (m && fx[m[1]] == null) { fx[m[1]] = j; o.used.push(h + " → " + m[2]); return; }
      o.skipped.push(h + (m ? " (ซ้ำ — ใช้คอลัมน์แรก)" : " (ไม่มีคอลัมน์ในหน้ารายงาน)")); });
    o.sheet = sn;
    for (let j = hi + 1; j < A.length; j++) {
      let r = A[j] || [], w = W[j] || [], rn = r0 + j + 1;
      if (!r.some((c) => TX(c))) { o.blank++; continue; }
      if (r.some((c) => TX(c).toUpperCase() === "TOTAL")) { o.total++; continue; }
      let inv = TX(r[fx.invoice_no]);
      if (!inv) { o.bad.push({ r: rn, inv: "", why: "ไม่มี Invoice No." }); continue; }
      if (/^NO\s*INV/i.test(inv)) { o.bad.push({ r: rn, inv, why: "Invoice No. ไม่ถูกต้อง" }); continue; }
      if (inv.length > 60) { o.bad.push({ r: rn, inv, why: "Invoice No. ยาวเกิน 60 ตัวอักษร" }); continue; }
      let d = { invoice_no: inv, key: inv.toUpperCase(), seq, r: rn };
      MAP.slice(1).forEach((m) => { let c = fx[m[1]]; if (c == null) return; let t = TX(r[c]);
        if (m[3] === "num") { let x = NUM(w[c] !== "" && w[c] != null ? w[c] : t); d[m[1]] = Number.isNaN(x) ? null : x; }
        else if (m[3] === "date") d[m[1]] = DTE(w[c], t, XL);
        else d[m[1]] = t.slice(0, 300); });
      d.rv = RV836(d); o.rows.push(d);
    }
    break;
  }
  if (!o.sheet && !o.err) o.err = "ไม่พบหัวคอลัมน์ “Invoice No.”";
  return o;
}
const SAME = (a, b) => (a == null || a === "" ? "" : String(a)) === (b == null || b === "" ? "" : String(b));
const NV = (k, v) => (k === "advance_amount" || k === "total_check") ? (v == null || v === "" ? null : Number(v).toFixed(2)) : (v == null ? "" : String(v));

export async function upload836(files, opts) {   /* เลือกไฟล์ → อ่าน → ตรวจซ้ำ (Server) → Preview → ยืนยัน → บันทึก BATCH */
  ST836(); opts = opts || {};
  if (!SA()) { TOAST("UPLOAD EXCEL ได้เฉพาะ SUPER_ADMIN", "err"); return; }
  files = [...(files || [])]; if (!files.length) return;
  let XL, F = [];
  try {
    XL = await XLSX836();
    for (let j = 0; j < files.length; j++) {
      let f = files[j];
      if (!/\.(xlsx|xls)$/i.test(f.name)) { F.push({ seq: j + 1, name: f.name, size: f.size, hash: "", rows: [], bad: [], used: [], skipped: [], err: "รองรับเฉพาะ .xlsx / .xls" }); continue; }
      F.push(await READ836(await f.arrayBuffer(), f.name, j + 1, XL));
    }
  } catch (e) { TOAST("อ่านไฟล์ Excel ไม่สำเร็จ — " + (e && e.message || e), "err"); return; }
  return PV(F, opts);
}
export async function PV(F, opts) {
  opts = opts || {};
  let body = document.createElement("div"); body.className = "u836"; body.innerHTML = '<div class="load-row"><div class="spin"></div><div class="mt-1">กำลังตรวจข้อมูลซ้ำกับ Database…</div></div>';
  let foot = document.createElement("div"); foot.innerHTML = '<button class="btn btn-o" data-close>ยกเลิก</button>';
  MODAL({ title: "UPLOAD EXCEL — ADVANCE ระบบเก่า", body, footer: foot, fullscreen: !0, wide: !0 });
  /* ไฟล์เดียวกันซ้ำในการเลือกครั้งนี้ = ใช้ไฟล์แรก */
  let seen = {}, dupF = [];
  F.forEach((f) => { if (f.hash && seen[f.hash]) { dupF.push(f.name + " = " + seen[f.hash]); f.err = f.err || "ไฟล์ซ้ำกับ " + seen[f.hash] + " (ไม่ใช้ซ้ำ)"; f.rows = []; } else if (f.hash) seen[f.hash] = f.name; });
  /* ซ้ำในไฟล์ / ข้ามไฟล์ : ยึดไฟล์ล่าสุด (ลำดับที่เลือกหลังสุด) แถวล่าสุด · ค่าว่างไม่ลบค่าที่มี */
  let byK = new Map(), dups = [];
  F.forEach((f) => (f.rows || []).forEach((d) => {
    let p = byK.get(d.key);
    if (!p) { byK.set(d.key, Object.assign({}, d, { src: [f.name + " แถว " + d.r] })); return; }
    let diff = FLD.filter((k) => d[k] != null && d[k] !== "" && !SAME(NV(k, d[k]), NV(k, p[k])));
    dups.push({ kind: p.seq === d.seq ? "ซ้ำในไฟล์" : "ซ้ำข้ามไฟล์", inv: d.invoice_no, from: p.src[p.src.length - 1], to: f.name + " แถว " + d.r, diff: diff.map((k) => k + " : " + (NV(k, p[k]) || "∅") + " → " + NV(k, d[k])) });
    FLD.forEach((k) => { if (d[k] != null && d[k] !== "") p[k] = d[k]; }); p.seq = d.seq; p.r = d.r; p.src.push(f.name + " แถว " + d.r); p.rv = RV836(p);
  }));
  let all = [...byK.values()], ex = {}, acc = new Set(), oldF = [];
  try {
    for (let i = 0; i < all.length; i += 4000) {
      let c = await RPC("njacc_ax836_check", { p: { keys: all.slice(i, i + 4000).map((d) => d.key), hashes: i ? [] : F.map((f) => f.hash).filter(Boolean) } });
      (c.rows || []).forEach((x) => { ex[x.key] = x; }); (c.acc || []).forEach((k) => acc.add(k)); i || (oldF = c.files || []);
    }
  } catch (e) { body.innerHTML = `<div class="radv788-err">ตรวจข้อมูลกับ Database ไม่สำเร็จ — ${n(RE836(e))}</div>`; return; }
  let ins = [], upd = [], same = [], lock = [], dbd = [];
  all.forEach((d) => {
    let x = ex[d.key]; if (!x) { ins.push(d); return; }
    let diff = FLD.filter((k) => d[k] != null && d[k] !== "" && !SAME(NV(k, d[k]), NV(k, x[k])));
    if (!diff.length) { same.push(d); return; }
    let dd = { kind: x.receipt_no ? "ออกใบเสร็จแล้ว (" + x.receipt_no + ") — ไม่เขียนทับ" : "ซ้ำกับ Database — ข้อมูลเปลี่ยน", inv: d.invoice_no, from: "Database (" + (x.file_name || "-") + ")", to: d.src[d.src.length - 1], diff: diff.map((k) => k + " : " + (NV(k, x[k]) || "∅") + " → " + NV(k, d[k])) };
    dbd.push(dd); x.receipt_no ? lock.push(d) : (d.ver = x.ver, upd.push(d));
  });
  let send = ins.concat(upd), rev = send.filter((d) => d.rv), accN = send.filter((d) => acc.has(d.key)).length;
  let hasDup = dupF.length || dups.length || dbd.length || oldF.length;
  let fileT = `<table><thead><tr><th>ไฟล์</th><th class="r">แถว</th><th class="r">TOTAL / ว่าง</th><th class="r">ไม่มี / ผิด Invoice No.</th><th>คอลัมน์ที่ใช้</th><th>คอลัมน์ที่ข้าม</th></tr></thead><tbody>`
    + F.map((f) => `<tr><td>${n(f.seq + ". " + f.name)}${f.err ? `<div style="color:#b91c1c">${n(f.err)}</div>` : ""}</td><td class="r">${N((f.rows || []).length)}</td><td class="r">${N(f.total || 0)} / ${N(f.blank || 0)}</td><td class="r">${N((f.bad || []).length)}</td><td style="font-size:11.5px">${n((f.used || []).join(" · "))}</td><td style="font-size:11.5px">${n((f.skipped || []).join(" · "))}</td></tr>`).join("") + "</tbody></table>";
  let dupT = () => `<table><thead><tr><th>ประเภท</th><th>INVOICE ADV</th><th>เดิม</th><th>ใหม่ (ไฟล์ล่าสุด)</th><th>ช่องที่ต่าง</th></tr></thead><tbody>`
    + dupF.map((x) => `<tr><td>ไฟล์ซ้ำ</td><td colspan="4">${n(x)}</td></tr>`).join("")
    + oldF.map((x) => `<tr><td>ไฟล์เคยอัปโหลดแล้ว</td><td colspan="4">${n(x.file_name)} · ${n(String(x.uploaded_at || "").slice(0, 16).replace("T", " "))} · ${n(x.uploaded_by_name || "")} (${n(x.job_status || "")})</td></tr>`).join("")
    + dups.concat(dbd).slice(0, 2000).map((x) => `<tr><td>${n(x.kind)}</td><td>${n(x.inv)}</td><td>${n(x.from)}</td><td>${n(x.to)}</td><td style="font-size:11.5px">${n(x.diff.join(" · ") || "ค่าเดียวกัน")}</td></tr>`).join("") + "</tbody></table>";
  body.innerHTML = `<div class="u836-k"><div>รายการในไฟล์ (ไม่ซ้ำ)<b>${N(all.length)}</b></div><div>ใหม่<b>${N(ins.length)}</b></div><div>มีแล้ว — เปลี่ยน (ใช้ไฟล์ล่าสุด)<b>${N(upd.length)}</b></div><div>มีแล้ว — ค่าเดิม (ไม่บันทึก)<b>${N(same.length)}</b></div>`
    + `<div>ออกใบเสร็จแล้ว — ไม่เขียนทับ<b>${N(lock.length)}</b></div><div>รอตรวจสอบ (บันทึกได้ · ออกใบเสร็จไม่ได้)<b>${N(rev.length)}</b></div><div>มี INVOICE ใน ACCOUNTING<b>${N(accN)}</b></div><div>ซ้ำ (ไฟล์ / ในไฟล์ / ข้ามไฟล์ / Database)<b>${N(dupF.length + oldF.length + dups.length + dbd.length)}</b></div></div>`
    + `<div class="mt-2"><b>ไฟล์</b>${fileT}</div><div class="mt-2" id="u836-dup" hidden><b>รายการซ้ำ</b>${hasDup ? dupT() : ""}</div>`
    + `<div class="mt-2" id="u836-run" hidden><div class="u836-pb"><i id="u836-bar"></i></div><div id="u836-st" class="mt-1"></div></div>`
    + `<small style="color:#64748b">บันทึกเฉพาะ 10 ช่องตาม Mapping (INVOICE ADV ระบบเก่า · Date invoice · ลูกค้า · บริษัท INVOICE · Customer Job No. · Invoice No. * · ยอด ADVANCE · ยอดรวมสำหรับตรวจสอบ · Billing Note no. · CASE) · ไม่สร้าง JOB No. / INVOICE NJAD · ช่องว่างไม่ลบค่าเดิม</small>`;
  foot.innerHTML = `<button class="btn btn-o" data-close>ยกเลิก</button>${hasDup ? '<button class="btn btn-o" id="u836-vd">ดูรายการซ้ำ</button>' : ""}<button class="btn btn-p" id="u836-ok"${send.length ? "" : " disabled"}>${hasDup ? "ยืนยันใช้ไฟล์ล่าสุด" : "ยืนยันบันทึก"} (${N(send.length)} รายการ)</button>`;
  let vd = foot.querySelector("#u836-vd"); vd && (vd.onclick = () => { let x = body.querySelector("#u836-dup"); x.hidden = !x.hidden; x.hidden || x.scrollIntoView({ block: "nearest" }); });
  let okb = foot.querySelector("#u836-ok");
  okb.onclick = () => SAVE(F, send, body, foot, opts);
  return { all: all.length, ins: ins.length, upd: upd.length, same: same.length, lock: lock.length, rev: rev.length, dups: dups.length + dbd.length + dupF.length + oldF.length };
}
async function SAVE(F, send, body, foot, opts) {
  let okb = foot.querySelector("#u836-ok"); if (!okb || okb.disabled) return;
  okb.disabled = !0; foot.querySelectorAll("[data-close]").forEach((b) => { b.disabled = !0; });
  let run = body.querySelector("#u836-run"), bar = body.querySelector("#u836-bar"), st = body.querySelector("#u836-st"); run.hidden = !1;
  let job, seq = 0, done = 0, q = [], SIZES = [500, 250, 100, 50];
  let row = (d) => ({ invoice_no: d.invoice_no, ver: d.ver == null ? null : d.ver, file_seq: d.seq, row_no: d.r, doc_date: d.doc_date || "", customer_name: d.customer_name || "", company_invoice: d.company_invoice || "",
    customer_job_no: d.customer_job_no || "", source_invoice_no: d.source_invoice_no || "", advance_amount: d.advance_amount == null ? "" : String(d.advance_amount), total_check: d.total_check == null ? "" : String(d.total_check),
    billing_note: d.billing_note || "", case_no: d.case_no || "" });
  let show = (msg) => { bar.style.width = Math.round(done * 100 / Math.max(send.length, 1)) + "%"; st.innerHTML = `บันทึกแล้ว <b>${N(done)}</b> / ${N(send.length)} รายการ${job ? " · Import ID " + n(String(job.job_id).slice(0, 8)) : ""}${msg ? " · " + msg : ""}`; };
  try {
    job = await RPC("njacc_ax836_begin", { p: { request_id: RQ("ax836"), total: send.length, files: F.filter((f) => f.hash && !/ไฟล์ซ้ำ/.test(f.err || "")).map((f) => ({ seq: f.seq, name: f.name, hash: f.hash, size: f.size, sheet: f.sheet,
      columns_used: f.used, columns_skipped: f.skipped, stats: { rows: (f.rows || []).length, total: f.total || 0, blank: f.blank || 0, bad: (f.bad || []).length } })) } });
  } catch (e) { st.innerHTML = `<div class="radv788-err">เริ่มบันทึกไม่สำเร็จ — ${n(RE836(e))}</div>`; okb.disabled = !1; foot.querySelectorAll("[data-close]").forEach((b) => { b.disabled = !1; }); return; }
  for (let i = 0; i < send.length; i += 500) q.push({ rows: send.slice(i, i + 500), lv: 0, tries: 0 });
  let fail = null;
  while (q.length) {
    let c = q.shift(), s = ++seq; show("BATCH " + s + " (" + c.rows.length + " รายการ)");
    try { await RPC("njacc_ax836_run", { p: { job_id: job.job_id, seq: s, rows: c.rows.map(row) } }); done += c.rows.length; continue; }
    catch (e) {
      let m = String(e && e.message || e);
      if (/NJACC_AX836_(INVALID|CHANGED)|NJACC_FORBIDDEN/.test(m)) { fail = RE836(e); try { await RPC("njacc_ax836_fail", { p: { job_id: job.job_id, seq: s, units: c.rows.length, error: m.slice(0, 500) } }); } catch (x) {} q.unshift(c); break; }
      let js = null; try { js = await RPC("njacc_ax836_status", { p: { job_id: job.job_id } }); } catch (x) {}
      let b = js && (js.batches || []).find((z) => z.seq === s);
      if (b && b.status === "DONE") { done += c.rows.length; continue; }   /* Timeout แต่บันทึกสำเร็จแล้ว = ไม่บันทึกซ้ำ */
      try { await RPC("njacc_ax836_fail", { p: { job_id: job.job_id, seq: s, units: c.rows.length, error: m.slice(0, 500) } }); } catch (x) {}
      let lv = Math.min(c.lv + 1, SIZES.length - 1), sz = SIZES[lv];
      if (c.lv === SIZES.length - 1) { c.tries++; if (c.tries >= 3) { fail = "บันทึก BATCH ไม่สำเร็จหลังลองใหม่ 3 ครั้ง — " + RE836(e); q.unshift(c); break; } q.unshift(c); continue; }
      let parts = []; for (let i = 0; i < c.rows.length; i += sz) parts.push({ rows: c.rows.slice(i, i + sz), lv, tries: 0 });
      q.unshift(...parts); show("ลองใหม่ ขนาด " + sz);
    }
  }
  let fin = null; try { fin = await RPC("njacc_ax836_finish", { p: { job_id: job.job_id } }); } catch (e) {}
  show(fail ? '<span style="color:#b91c1c">' + n(fail) + "</span>" : "เสร็จ");
  body.insertAdjacentHTML("afterbegin", `<div class="${fail ? "radv788-err" : "radv788-okbox"}"><b>${fail ? "⚠ บันทึกได้บางส่วน" : "✅ บันทึกครบ"}</b> — Import ID ${n(job.job_id)} · สถานะ ${n(fin && fin.status || (fail ? "PARTIAL" : "-"))}`
    + (fin ? ` · ใหม่ ${N(fin.inserted)} · แก้ไข ${N(fin.updated)} · ค่าเดิม ${N(fin.unchanged)} · ไม่เขียนทับ (ออกใบเสร็จแล้ว) ${N(fin.locked)} · รอตรวจสอบ ${N(fin.review)} · อยู่ใน Database จริง ${N(fin.db_rows)}` : "") + "</div>");
  foot.querySelectorAll("[data-close]").forEach((b) => { b.disabled = !1; });
  if (q.length) {
    okb.disabled = !1; okb.textContent = "ทำต่อ (" + N(q.reduce((s, c) => s + c.rows.length, 0)) + " รายการที่เหลือ)";
    okb.onclick = () => { okb.disabled = !0; let rest = q.flatMap((c) => c.rows); SAVE2(job, seq, rest, body, foot, opts, done, send.length); };
  } else { okb.textContent = "✅ บันทึกแล้ว"; }
  try { opts.onDone && opts.onDone(fin); } catch (e) {}
  reload836();
}
async function SAVE2(job, seq0, rest, body, foot, opts, done0, total) {   /* ทำต่อ : Import เดิม · seq ใหม่ · ส่วนที่สำเร็จแล้วไม่ส่งซ้ำ */
  let okb = foot.querySelector("#u836-ok"), st = body.querySelector("#u836-st"), bar = body.querySelector("#u836-bar"), seq = seq0, done = done0, fail = null;
  let row = (d) => ({ invoice_no: d.invoice_no, ver: d.ver == null ? null : d.ver, file_seq: d.seq, row_no: d.r, doc_date: d.doc_date || "", customer_name: d.customer_name || "", company_invoice: d.company_invoice || "",
    customer_job_no: d.customer_job_no || "", source_invoice_no: d.source_invoice_no || "", advance_amount: d.advance_amount == null ? "" : String(d.advance_amount), total_check: d.total_check == null ? "" : String(d.total_check),
    billing_note: d.billing_note || "", case_no: d.case_no || "" });
  for (let i = 0; i < rest.length; i += 50) {
    let c = rest.slice(i, i + 50), s = ++seq, ok = !1;
    for (let t = 0; t < 3 && !ok; t++) {
      try { await RPC("njacc_ax836_run", { p: { job_id: job.job_id, seq: s, rows: c.map(row) } }); ok = !0; }
      catch (e) { let js = null; try { js = await RPC("njacc_ax836_status", { p: { job_id: job.job_id } }); } catch (x) {} let b = js && (js.batches || []).find((z) => z.seq === s); if (b && b.status === "DONE") ok = !0; else fail = RE836(e); }
    }
    if (!ok) { okb.disabled = !1; okb.textContent = "ทำต่อ (" + N(rest.length - i) + " รายการที่เหลือ)"; okb.onclick = () => { okb.disabled = !0; SAVE2(job, seq, rest.slice(i), body, foot, opts, done, total); }; break; }
    done += c.length; fail = null; bar.style.width = Math.round(done * 100 / Math.max(total, 1)) + "%"; st.innerHTML = `บันทึกแล้ว <b>${N(done)}</b> / ${N(total)} รายการ`;
  }
  let fin = null; try { fin = await RPC("njacc_ax836_finish", { p: { job_id: job.job_id } }); } catch (e) {}
  if (!fail) { okb.textContent = "✅ บันทึกแล้ว"; okb.disabled = !0; }
  st.innerHTML += fin ? ` · สถานะ ${n(fin.status)} · อยู่ใน Database จริง ${N(fin.db_rows)}` : "";
  reload836();
}

/* ══════════ V.837 (RUN-837) · แก้ไขใบเสร็จที่ออกแล้ว (FLOW B — UPLOAD EXCEL · SERVICE RCP / ADVANCE ADV) ══════════
   แก้ไข → เพิ่ม / นำออก INVOICE บางรายการ · ตรวจ CUSTOMER → ยอดเดิม / ใหม่ → PREVIEW ฉบับใหม่ → ยืนยัน (SUPER_ADMIN · Server ตรวจซ้ำทุกครั้ง)
   → VOID ใบเดิม + ออกใบใหม่เลขถัดไป (RCP / ADV ตัวนับส่วนกลางเดิม · ธุรกรรมเดียว) · INVOICE ที่นำออก = รอตรวจสอบการรับชำระ (ไม่ลบ · ไม่คืนรอรับชำระอัตโนมัติ)
   ใบเดิม / PDF เดิม / ประวัติ เปิดดูได้ · FLOW A (ACCOUNTING) ไม่ผ่านส่วนนี้ ═══ */
function ST837() {
  if (document.getElementById("st837")) return;
  let s = document.createElement("style"); s.id = "st837";
  s.textContent = [
    ".btn.ed837{background:#fff!important;border:1px solid #b45309!important;color:#b45309!important;font-weight:700;margin-right:4px}.btn.ed837:hover{background:#fffbeb!important}",
    ".rp837{display:block;font-size:11px;color:#64748b;font-weight:600}",
    ".btn.hd837{background:#fff!important;border:1px solid #7c3aed!important;color:#6d28d9!important;font-weight:700;white-space:nowrap}",
    ".e837{font-size:13px;color:#0f172a}.e837 h4{margin:14px 0 6px;font-size:14px;color:#0f2a4d}",
    ".e837-hd{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px 18px;padding:10px 12px;border:1px solid #dbe4f0;border-radius:10px;background:#f8fafc}",
    ".e837-hd>div{display:flex;flex-direction:column;gap:2px;min-width:0}.e837-hd span{font-size:12px;color:#64748b}.e837-hd b{overflow-wrap:anywhere}",
    ".e863-bar{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:6px 0 8px}.e863-bar .e863-i{height:30px;font-size:12.5px;padding:2px 8px;min-width:140px;max-width:200px}.e863-n{font-size:12px;color:#475569;font-weight:600}",   /* V.863 */
    "@media (min-width:1025px){.e837 .e837-hd{display:none!important}.e837 .e837-hd+h4,.e837 .e837-hd+.e837-note{margin-top:0}}",   /* V.863 : Desktop ซ่อนกรอบสรุปบน (Mobile / Tablet แสดงเหมือนเดิม) */
    ".e837-cu{display:grid;grid-template-columns:1fr 1fr;gap:10px}.e837-cu>div{border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px}",
    ".e837-cu .cb836{margin:6px 0 0}.e837-tb td,.e837-tb th{font-size:12.5px;vertical-align:top}.e837-tb .r{text-align:right}",
    ".e837-tb tr.rm837 td{background:#fef2f2;color:#991b1b;text-decoration:line-through}.e837-tb tr.rm837 td.keep837{text-decoration:none}",
    ".e837-tb tr.ad837 td{background:#f0fdf4}.bd837{display:inline-block;padding:1px 8px;border-radius:999px;font-size:11px;font-weight:700;white-space:nowrap}",
    ".bd837.k{background:#e2e8f0;color:#334155}.bd837.a{background:#dcfce7;color:#15803d}.bd837.r{background:#fee2e2;color:#b91c1c}.bd837.v{background:#fee2e2;color:#b91c1c}.bd837.h{background:#ede9fe;color:#6d28d9}",
    ".e837-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:6px 0}",
    ".e837-sum{width:100%;border-collapse:collapse;margin:6px 0}.e837-sum th,.e837-sum td{border:1px solid #e2e8f0;padding:6px 8px;text-align:center;font-size:13px}.e837-sum th{background:#f1f5f9;font-size:12px}",
    ".e837-sum td.n{font-weight:800}.e837-sum td.neg{color:#b91c1c;font-weight:800}.e837-sum td.pos{color:#15803d;font-weight:800}",
    ".e837-f{display:grid;grid-template-columns:200px 1fr;gap:10px;align-items:start}.e837-f label{display:flex;flex-direction:column;gap:3px;font-size:12px;color:#475569;font-weight:700}",
    ".e837-f textarea{min-height:56px;padding:6px 8px;border:1px solid #cbd5e1;border-radius:6px;font:inherit;width:100%;box-sizing:border-box}",
    ".e837-note{background:#fffbeb;border:1px solid #fde68a;color:#92400e;border-radius:8px;padding:8px 10px;font-size:12.5px;margin:8px 0}",
    ".e837-h table{width:100%;border-collapse:collapse}.e837-h td,.e837-h th{border-top:1px solid #e2e8f0;padding:4px 6px;font-size:12px;text-align:left;vertical-align:top}",
    ".c837-list{max-height:55vh;overflow:auto;border:1px solid #e2e8f0;border-radius:8px}.c837-list table{width:100%;border-collapse:collapse}.c837-list td,.c837-list th{border-top:1px solid #f1f5f9;padding:4px 6px;font-size:12.5px;text-align:left}",
    ".c837-list tr.dis td{color:#94a3b8}.c837-list .r{text-align:right}",
    "@media (max-width:760px){.e837-cu,.e837-f{grid-template-columns:1fr}.e837-sum th,.e837-sum td{font-size:11.5px;padding:4px}.e837 .tbl-wrap{overflow:auto}}"
  ].join("");
  document.head.appendChild(s);
}
const R837 = (e) => {
  let m = String((e && (e.message || e.error_description || e.details)) || e || "");
  if (/NJACC_R837_INVALID/.test(m)) { try { return "ตรวจไม่ผ่าน : " + JSON.parse(m.replace(/^.*NJACC_R837_INVALID:\s*/, "")).join(" · "); } catch (x) {} }
  if (/NJACC_R837_CHANGED/.test(m)) return "ข้อมูลเปลี่ยนแปลงหลัง PREVIEW (รายการ / ยอด / CUSTOMER) — โหลดข้อมูลล่าสุดแล้ว กรุณา PREVIEW ใหม่";
  if (/NJACC_R837_NOT_ACTIVE/.test(m)) return "ใบเสร็จนี้ถูกยกเลิก (VOID) แล้ว — แก้ไขได้เฉพาะใบที่มีผล";
  if (/NJACC_R837_NOCHANGE/.test(m)) return "ยังไม่มีรายการที่เพิ่ม / นำออก หรือ CUSTOMER ที่เปลี่ยน";
  if (/NJACC_RE932_APPROVE/.test(m)) return "ยอดเงินของใบเสร็จเปลี่ยน — ต้องติ๊กยืนยันการตรวจสอบและอนุมัติก่อนบันทึก";   /* V.932 */
  if (/NJACC_RE932_ADV_SRC/.test(m)) return m.replace(/^.*NJACC_RE932_ADV_SRC:\s*/, "");
  if (/NJACC_RDF_IN_DRAFT/.test(m)) { try { return "INVOICE อยู่ในฉบับร่าง : " + JSON.parse(m.replace(/^.*NJACC_RDF_IN_DRAFT:\s*/, "")).map((x) => (x.invoice_no || "") + " (" + (x.draft || "") + ")").join(" · ") + " — เพิ่มเข้าใบเสร็จไม่ได้ (ลบฉบับร่างก่อน)"; } catch (x) {} }
  if (/PGRST202|schema cache|Could not find the function/i.test(m) && /932/.test(m)) return "ระบบฐานข้อมูลยังไม่พร้อม (ต้องรัน RUN-932)";
  if (/PGRST202|schema cache|Could not find the function/i.test(m) && /837/.test(m)) return "ระบบฐานข้อมูลยังไม่พร้อม (ต้องรัน RUN-837)";
  return RE836(e);
};
const MONEY = (v) => { let x = Number(v); return isFinite(x) ? x.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "-"; };
function CUB(c) {   /* กล่อง CUSTOMER */
  c = c || {};
  return `<div class="cb836"><span>CUSTOMER NAME</span><b>${n(c.name || "-")}</b><span>ADDRESS</span><b>${n(c.address || "-")}</b><span>TAX ID / BRANCH</span><b>${n(c.tax_id || "-")} / ${n(c.branch_code || "-")}</b>`
    + (c.excel_names ? `<span>ชื่อใน Excel</span><b>${n([].concat(c.excel_names).join(", "))}</b>` : "") + `</div>`;
}
function DOC837(src, pv, g, date) {   /* ข้อมูล PREVIEW ฉบับใหม่ → รูปแบบ Template เดิม (ยังไม่ออกเลข) */
  let cu = pv.customer_new || {}, items = (pv.items || []).map((x, i) => src === "RCP"
    ? { no: i + 1, invoice_no: x.invoice_no, invoice_date: x.invoice_date, description: "SERVICE CHARGE", invoice_amount: x.invoice_amount, wht_amount: x.wht_amount, received: x.amount }
    : { no: i + 1, invoice_no: x.invoice_no, invoice_date: x.invoice_date, description: "Advance Charge", amount: x.amount });
  let d = { receipt_no: "SAMPLE", receipt_date: date, payment_method: g.payment_method, issuer: g.issuer || {}, items, total: pv.new.amount, credit: { days: null, mixed: !1 },
            customer: { name: cu.name, tax_id: cu.tax_id, branch_code: cu.branch_code, address: cu.address } };
  if (src === "RCP") Object.assign(d, { invoice_amount: pv.new.invoice_amount, wht_amount: pv.new.wht_amount });
  else d.status = "ACTIVE";
  return [d];
}
/* ═══ V.863 · หน้าแก้ไขใบเสร็จ (UPLOAD EXCEL · SERVICE RCP / ADVANCE ADV) : ค้นหาภายในใบเสร็จ + เรียงเลข INVOICE น้อย → มาก
   กรอง / เรียง = การแสดงผลเท่านั้น · รายการที่บันทึก (st.add / st.rem) และยอดรวมไม่เปลี่ยน ═══ */
function NK863(v) { return String(v == null ? "" : v).trim().toUpperCase().replace(/\d+/g, (d) => d.padStart(20, "0")); }   /* คีย์เรียง : 2 มาก่อน 10 */
function CM863(a, b) { let x = NK863(a), y = NK863(b); return x < y ? -1 : x > y ? 1 : 0; }
function MT863(x, f) {   /* ตรงทุกเงื่อนไขที่กรอก (บางส่วน · ไม่แยกตัวพิมพ์) */
  let h = (v, q) => { q = String(q == null ? "" : q).trim().toLowerCase(); return !q || String(v == null ? "" : v).toLowerCase().includes(q); };
  return h(x.invoice_no, f.inv) && h(x.company_invoice, f.comp) && h(x.customer_job_no, f.cjn);
}
function ON863(f) { return !!(String(f.inv || "").trim() || String(f.comp || "").trim() || String(f.cjn || "").trim()); }
function SB863(f, nn, shown, all) {   /* แถบค้นหาเหนือรายการ INVOICE */
  return `<div class="e863-bar"><input type="search" class="inp e863-i" id="e863-inv" placeholder="INVOICE" value="${nn(f.inv || "")}" aria-label="\u0E04\u0E49\u0E19\u0E2B\u0E32 INVOICE">`
    + `<input type="search" class="inp e863-i" id="e863-comp" placeholder="\u0E1A\u0E23\u0E34\u0E29\u0E31\u0E17 INVOICE" value="${nn(f.comp || "")}" aria-label="\u0E04\u0E49\u0E19\u0E2B\u0E32\u0E1A\u0E23\u0E34\u0E29\u0E31\u0E17 INVOICE">`
    + `<input type="search" class="inp e863-i" id="e863-cjn" placeholder="Customer Job No." value="${nn(f.cjn || "")}" aria-label="\u0E04\u0E49\u0E19\u0E2B\u0E32 Customer Job No.">`
    + `<button type="button" class="btn btn-sm btn-p" id="e863-go">\u0E04\u0E49\u0E19\u0E2B\u0E32</button><button type="button" class="btn btn-sm" id="e863-clr">\u0E25\u0E49\u0E32\u0E07\u0E04\u0E49\u0E19\u0E2B\u0E32</button>`
    + (ON863(f) ? `<span class="e863-n" id="e863-n">\u0E41\u0E2A\u0E14\u0E07 <b>${shown.toLocaleString("th-TH")}</b> \u0E08\u0E32\u0E01 <b>${all.toLocaleString("th-TH")}</b> \u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 (\u0E01\u0E23\u0E2D\u0E07\u0E01\u0E32\u0E23\u0E41\u0E2A\u0E14\u0E07\u0E1C\u0E25\u0E40\u0E17\u0E48\u0E32\u0E19\u0E31\u0E49\u0E19)</span>` : "")
    + `</div>`;
}
/* ═══ V.932 (RUN-932) · แก้ไขใบเสร็จที่ออกแล้วจาก FINANCE → RECEIPT : ระบบใหม่ (njacc_re932_*) + ระบบเก่า (njacc_r837_* เดิม + วิธีรับชำระ / เลขงาน) — เลขเดิมเสมอ ═══ */
const PM932 = [["TRANSFER", "โอนเงิน (Bank Transfer)"], ["CASH", "เงินสด (Cash)"], ["CHEQUE", "เช็ค (Cheque)"], ["OTHER", "อื่น ๆ (Other)"]];
function ST932() {
  if (document.getElementById("st932")) return;
  let s = document.createElement("style"); s.id = "st932";
  s.textContent = ".e932-fc{display:flex;flex-direction:column;gap:8px}.e932-fc .sel{height:34px}"
    + ".e932-ap{display:flex;gap:8px;align-items:flex-start;margin:8px 0;padding:8px 10px;border:1px solid #f59e0b;background:#fffbeb;border-radius:8px;font-size:13px;color:#92400e;cursor:pointer}.e932-ap input{margin-top:3px;flex:0 0 auto}"
    + ".btn.e932-sv{background:#2563EB!important;border:1px solid #2563EB!important;color:#fff!important;font-weight:700}.btn.e932-pr{background:#fff!important;border:1px solid #17365D!important;color:#17365D!important;font-weight:700}.btn.e932-sv:disabled,.btn.e932-pr:disabled{opacity:.5}"
    + ".e942-rw{flex:1 1 100%;order:-1;margin:0 0 6px;padding:6px 9px;border:1px solid #dc2626;background:#fef2f2;border-radius:6px;font-size:12.5px;line-height:1.5;color:#991b1b;text-align:left}.e942-rw b{color:#991b1b}.e942-rw ul{margin:4px 0 0;padding-left:18px}"   /* V.942 : เหตุผลที่บันทึกไม่ได้ — แสดงติดปุ่มบันทึก */
    + ".e837 .inp.e932-job{width:130px;min-width:110px;height:30px;padding:2px 6px;font-size:12.5px}"
    + ".radv788-foot:has(#e932-pr){display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}@media (max-width:640px){.radv788-foot:has(#e932-pr){width:100%}.radv788-foot:has(#e932-pr) .btn{flex:1 1 45%;min-width:0;margin:0;white-space:nowrap;padding-left:6px;padding-right:6px}}";
  document.head.appendChild(s);
}
export async function edit837(o) {
  ST836(); ST837(); o = o || {};
  let src = o.src === "ADV" ? "ADV" : "RCP", id = o.id, acc = o.sys === "ACC", X9 = !!o.x932 /* V.932 : acc = ระบบใหม่ · X9 = เปิดจาก FINANCE → RECEIPT */, st = { x: null, meth: "", jobs: new Map(), jobs0: {}, appr: !1, g: null, add: new Map(), rem: new Set(), pv: null, seen: !1, busy: !1, req: RQ("r837"), done: null, tm: 0, tk: 0, f863: { inv: "", comp: "", cjn: "" }, d863: { inv: "", comp: "", cjn: "" }, err942: "" };   /* V.863 · V.942 */
  let lab = src === "RCP" ? "RECEIPT (SERVICE)" : "RECEIPT ADVANCE";
  let body = document.createElement("div"); body.className = "e837";
  body.innerHTML = '<div id="e837-form"><div class="load-row"><div class="spin"></div></div></div><div id="e837-doc" hidden></div>';
  let foot = document.createElement("div"); foot.className = "radv788-foot";
  foot.innerHTML = X9 ? '<button class="btn btn-o" data-close>ปิด</button><button class="btn btn-o" id="e837-pv" disabled>👁️ ดูตัวอย่าง</button><button class="btn e932-sv" id="e837-ok" disabled>🔵 บันทึกการแก้ไข</button><button class="btn e932-pr" id="e932-pr" disabled>🖨️ พิมพ์ PDF</button><div class="e942-rw" id="e942-rw" hidden></div>'   /* V.942 */   /* V.932 */
    : '<button class="btn btn-o" data-close>ปิด</button><button class="btn btn-o" id="e837-pv" disabled>👁 PREVIEW ฉบับแก้ไข</button><button class="btn btn-green" id="e837-ok" disabled>💾 บันทึกการแก้ไข</button>';   /* V.845 */
  X9 && ST932();
  let M845 = MODAL({ title: "แก้ไข " + lab + (acc ? " — ACCOUNTING (ระบบใหม่)" : " — UPLOAD EXCEL (ระบบเก่า)"), body, footer: foot, fullscreen: !0, wide: !0 });
  let q = (s) => body.querySelector(s) || foot.querySelector(s), F = q("#e837-form"), PD = q("#e837-doc");
  let back = () => { PD.hidden = !0; PD.innerHTML = ""; F.hidden = !1; };
  let showDocs = async (docs, opt) => { F.hidden = !0; PD.hidden = !1; PD.innerHTML = '<div class="load-row"><div class="spin"></div></div>'; await o.pv(docs, Object.assign({ back }, opt), PD); };
  /* V.932 : วิธีรับชำระ / วันที่ / เลขงาน (ไม่เปลี่ยนรายการ) · ยอดเปลี่ยน = ต้องยืนยันอนุมัติ */
  let JD932 = () => { let o9 = {}; st.jobs.forEach((v, k9) => { let a9 = String(v || "").trim(), b9 = String(st.jobs0[k9] || "").trim(); a9 !== b9 && (o9[k9] = a9); }); return o9; };
  let meta = () => !!(st.x && st.g) && (st.meth !== String(st.g.payment_method || "") || (!!st.date && st.date !== String(st.g.receipt_date || "").slice(0, 10)) || Object.keys(JD932()).length > 0);
  let amt = () => { let p9 = st.pv, a9 = p9 && p9.adv849; return !!p9 && (Math.round(Number(p9.diff || 0) * 100) !== 0 || !!p9.amount_changed || !!p9.void_only || !!(a9 && ((a9.add || []).length || (a9.rem || []).length))); };
  F.addEventListener("change", (ev) => { let t9 = ev.target; if (!t9) return; if (t9.id === "e932-ap") st.appr = t9.checked; else if (t9.id === "e932-method") { st.meth = t9.value; st.seen = !1; sc(); } });
  F.addEventListener("input", (ev) => { let t9 = ev.target; if (t9 && t9.dataset && t9.dataset.j932) { st.jobs.set(t9.dataset.j932, t9.value); sc(); } });
  let changed = () => st.add.size > 0 || st.rem.size > 0 || !!(st.pv && st.pv.customer_changed) || meta();
  let sc = () => {
    let g = st.g, act = g && g.status === "ACTIVE" && !st.done, why = q("#e837-why"), rs = why ? why.value.trim() : "", e = st.pv && (st.pv.errors || []).length;
    let vo = !!(st.pv && st.pv.void_only);   /* V.845 : นำออกทั้งหมด = VOID อย่างเดียว (ไม่มีฉบับใหม่ให้ PREVIEW) */
    q("#e837-pv").disabled = !act || !st.pv || !!e || !changed() || st.busy || vo;
    let cs8 = q("#e837-cusave"); cs8 && (cs8.disabled = !act || st.busy || !(st.pv && st.pv.customer_changed && st.pv.customer_new));   /* V.842 */
    q("#e837-ok").disabled = !act || !st.pv || !!e || !changed() || st.busy;   /* V.845 : บันทึกได้โดยไม่ต้อง PREVIEW ก่อน */
    q("#e837-ok").title = !act ? "" : !changed() ? "ยังไม่มีรายการที่เพิ่ม / นำออก" : !st.pv ? "กำลังคำนวณยอดจาก Database…" : e ? "แก้ไขข้อผิดพลาดก่อน" : rs.length < 5 ? "กรุณาระบุเหตุผล (อย่างน้อย 5 ตัวอักษร)" : vo ? "VOID ใบเสร็จเดิม · INVOICE ทั้งหมดกลับรอรับชำระ (ไม่ออกใบใหม่)" : X9 ? "บันทึกการแก้ไข — ใช้เลขใบเสร็จเดิม" : "บันทึก : VOID ใบเดิม + ออกใบใหม่";
    let pr9 = q("#e932-pr"); pr9 && (pr9.disabled = !g || g.status !== "ACTIVE" || st.busy || changed(), pr9.title = changed() ? "มีการแก้ไขที่ยังไม่บันทึก — บันทึกการแก้ไขก่อนพิมพ์" : "พิมพ์ PDF ใบเสร็จ " + ((g && g.receipt_no) || "") + " (เลขเดิม)");   /* V.932 */
    RW942(act, e, rs);   /* V.942 : ห้ามปล่อยให้ปุ่มบันทึก Disabled โดยไม่แจ้งเหตุผล */
  };
  /* V.942 (RUN-942) : เหตุผลที่ปุ่ม "บันทึกการแก้ไข" ยังกดไม่ได้ — แสดงติดปุ่มทันที (ไม่ปล่อยให้ Disabled เงียบ ๆ) */
  let RW942 = (act, e, rs) => {
    let box = q("#e942-rw"); if (!box) return;
    if (st.err942) { box.hidden = !1; box.innerHTML = st.err942; return; }
    let p = st.pv, dis = q("#e837-ok").disabled, msg = "";
    if (dis && act && st.busy) msg = "<b>กำลังบันทึก…</b>";
    else if (dis && act) {
      if (e) msg = "<b>⚠ ยังบันทึกไม่ได้ :</b><ul>" + (p.errors || []).map((x) => "<li>" + n(x) + "</li>").join("") + "</ul>";
      else if (!p) msg = "<b>กำลังคำนวณยอดใหม่จาก Database…</b> รอสักครู่แล้วปุ่มบันทึกจะเปิดให้กด";
      else if (changed() && String(rs || "").length < 5) msg = "<b>⚠ ยังบันทึกไม่ได้ :</b> กรุณาระบุเหตุผลการแก้ไข (อย่างน้อย 5 ตัวอักษร)";
      else if (changed()) msg = "<b>⚠ ยังบันทึกไม่ได้</b> — กรุณาตรวจสอบข้อมูลในหน้าต่างนี้อีกครั้ง";
    }
    box.hidden = !msg; box.innerHTML = msg;
  };
  /* V.942 : ใบ ADVANCE ที่จะถูก VOID (ไม่เหลือรายการ) — ข้อความเดียวใช้ทั้งสรุปยอดและหน้าต่างยืนยัน */
  let VD942 = (p) => (p && p.adv849 && (p.adv849.void || [])) || [];
  let VT942 = (p) => VD942(p).map((z) => `<b>${n(z.adv_no)}</b> (${MONEY(z.amount)})`).join(" · ");
  let SUM = () => {
    let p = st.pv, g = st.g; if (!p) return '<div class="load-row"><div class="spin"></div></div>';
    let d = Number(p.diff || 0);
    return `<table class="e837-sum"><thead><tr><th>จำนวน INVOICE เดิม</th><th>เพิ่ม</th><th>นำออก</th><th>จำนวนใหม่</th><th>ยอดเดิม</th><th>ผลต่าง</th><th>ยอดใหม่</th></tr></thead><tbody><tr>`
      + `<td>${N(p.old.count)}</td><td class="pos">+${N(p.add_count)}</td><td class="neg">−${N(p.rem_count)}</td><td class="n">${N(p.new.count)}</td>`
      + `<td>${MONEY(p.old.amount)}</td><td class="${d < 0 ? "neg" : d > 0 ? "pos" : ""}">${d > 0 ? "+" : ""}${MONEY(d)}</td><td class="n">${MONEY(p.new.amount)}</td></tr></tbody></table>`
      + (p.void_only ? "" : src === "RCP" ? `<div style="font-size:12px;color:#475569">ใบใหม่ : Invoice Amount ${MONEY(p.new.invoice_amount)} · WHT 3% ${MONEY(p.new.wht_amount)} · Payment Received ${MONEY(p.new.amount)} (สูตรเดิม · WHT ต่อ INVOICE ปัด 2 ตำแหน่ง · ไม่รวม ADVANCE)</div>`
                     : '<div style="font-size:12px;color:#475569">ยอด = ADVANCE ที่ตรวจแล้วเท่านั้น (ไม่หัก WHT · ไม่ใช้ Total Amount แทน)</div>')
      + ((p.errors || []).length ? `<div class="radv788-err"><b>⚠ ยืนยันไม่ได้ :</b><ul>${p.errors.map((e) => `<li>${n(e)}</li>`).join("")}</ul></div>` : "")
      + (st.x && changed() && !(p.errors || []).length && amt() ? `<label class="e932-ap" id="e932-apbox"><input type="checkbox" id="e932-ap"${st.appr ? " checked" : ""}><span><b>ยอดเงินของใบเสร็จเปลี่ยนจากที่ออกไว้</b> — ข้าพเจ้า (SUPER_ADMIN) ตรวจสอบและอนุมัติการแก้ไขเอกสารนี้แล้ว (บันทึกชื่อผู้อนุมัติ วันที่ และเวลา)</span></label>` : "")   /* V.932 */
      + (changed() && !(p.errors || []).length && p.void_only ? `<div class="radv788-err" id="e845-vo"><b>⚠ นำ INVOICE ออกทั้งหมด (${N(p.rem_count)} รายการ)</b> — เมื่อบันทึก : <b>VOID ${n(g.receipt_no)}</b> อย่างเดียว · ไม่ออกใบเสร็จใหม่ (ไม่มีใบยอดศูนย์ · ไม่ใช้เลขใหม่) · INVOICE ทั้งหมดกลับไป <b>รอรับชำระ</b> · ไม่ลบ INVOICE · เก็บประวัติ / Audit ครบ${src === "RCP" ? " · ใบ ADVANCE คู่<b>คงเดิมทุกอย่าง</b>" : ""}</div>` : "")   /* V.946 */
      + (changed() && !(p.errors || []).length && VD942(p).length ? `<div class="radv788-err" id="e942-vo"><b>⚠ ใบ ADVANCE จะถูก VOID เมื่อยืนยัน</b> — ${VT942(p)} : ไม่เหลือรายการหลังนำ INVOICE ออก · ใช้<b>เลขเดิม</b> ไม่สร้างใบยอดศูนย์ · เก็บยอดเดิม / Snapshot / ประวัติก่อน VOID ครบ · ยอด ADVANCE กลับไป<b>รอรับชำระ</b> · ไม่ลบ INVOICE / JOB ต้นทาง</div>` : "")   /* V.942 */
      + (changed() && !(p.errors || []).length && !p.void_only ? `<div class="e837-note">` + (p.v849 ? `เมื่อบันทึก : แก้ไขใบเสร็จ<b>เลขเดิม ${n(g.receipt_no)}</b> (ไม่ออกเลขใหม่ · ไม่ใช้ตัวนับ · เก็บฉบับก่อนแก้ไข + Audit Log)` + (p.adv849 && ((p.adv849.add || []).length || (p.adv849.rem || []).length) ? `<br>ADVANCE คู่ : ` + (p.adv849.target ? `<b>${n(p.adv849.target.receipt_no)}</b> (เลขเดิม) ` : "") + ((p.adv849.add || []).length ? (p.adv849.target ? `เพิ่ม ${N(p.adv849.add.length)} INVOICE · ${MONEY(p.adv849.add_amount)}` : `<b>ยังไม่มีใบ ADV ของชุดนี้</b> — INVOICE ที่เพิ่ม ${N(p.adv849.add.length)} รายการมี ADVANCE ${MONEY(p.adv849.add_amount)} ต้องออกใบ ADV ใหม่ (ปุ่ม ออก ADV)`) : "") + ((p.adv849.rem || []).length ? ` · นำออก ${N(p.adv849.rem.length)} INVOICE · ${MONEY(p.adv849.rem_amount)} (กลับรอรับชำระ)` : "") : "") + ``
        : `เมื่อบันทึก : <b>VOID ${n(g.receipt_no)}</b> (เก็บเลข / รายการ / ยอด / PDF เดิมไว้ครบ) → ออกใบใหม่เลขถัดไป <b>${n(p.next_no || g.next_no)}</b> (ตัวนับส่วนกลาง · ออกเลขจริงเมื่อยืนยัน)`)
        + (p.rem_count ? (p.v845 ? ` · INVOICE ที่นำออก ${N(p.rem_count)} รายการ = <b>กลับไปรอรับชำระ</b> ` + (acc ? (src === "ADV" ? "(ไม่ลบ INVOICE · ใบ RCP ไม่เปลี่ยน)" : "(FINANCE → RECEIPT → รอรับชำระ · ไม่ลบ INVOICE · ใบ ADV คู่ปรับพร้อมกัน)") : src === "ADV" ? "(FINANCE → ADVANCE → รอรับชำระ · ไม่ลบ INVOICE / JOB ต้นทาง · ไม่ต้อง UPLOAD EXCEL ใหม่ · ใบ RCP / SERVICE ไม่เปลี่ยน)" : "(FINANCE → RECEIPT → รอรับชำระ · ไม่ลบ INVOICE · ไม่ต้อง UPLOAD EXCEL ใหม่ · ADVANCE ไม่เปลี่ยน)")
          : ` · INVOICE ที่นำออก ${N(p.rem_count)} รายการ = <b>รอตรวจสอบการรับชำระ</b> (ไม่ลบ · ไม่คืนรอรับชำระจนกว่าจะตรวจสอบเงินจริง)`) : "") + `</div>` : "");
  };
  let ROWS = () => {
    let g = st.g, cur = g.items || [], act = g.status === "ACTIVE" && !st.done;
    let money = (x) => src === "RCP" ? `<td class="r">${MONEY(x.invoice_amount)}</td><td class="r">${MONEY(x.wht_amount)}</td><td class="r"><b>${MONEY(x.amount)}</b></td>` : `<td class="r"><b>${MONEY(x.amount)}</b></td>`;
    let row = (x, k, i) => `<tr class="${k === "r" ? "rm837" : k === "a" ? "ad837" : ""}"><td class="center keep837">${act ? (k === "a" ? `<button type="button" class="btn btn-sm btn-o" data-un837="${n(x.item_id)}" title="ไม่เพิ่มรายการนี้">✕</button>`
        : k === "r" ? `<button type="button" class="btn btn-sm btn-o" data-back837="${n(x.item_id)}" title="ไม่นำออก">คืน</button>` : `<input type="checkbox" class="e837-cb" data-it="${n(x.item_id)}" aria-label="เลือก ${n(x.invoice_no)}">`) : ""}</td>`
      + `<td>${i}</td><td><b>${n(x.invoice_no)}</b></td><td>${D(x.invoice_date)}</td><td>${n(x.excel_name || "-")}</td><td>${n(x.company_invoice || "-")}</td><td>${n(x.customer_job_no || "-")}</td>${!X9 || !(acc || st.x) ? "" : acc ? `<td>${n(x.job_no || "-")}</td>` : `<td><input type="text" class="inp e932-job" data-j932="${n(x.item_id)}" maxlength="60" value="${n(st.jobs.has(x.item_id) ? st.jobs.get(x.item_id) : "")}" placeholder="เลขงาน" aria-label="เลขงาน ${n(x.invoice_no)}"${act && k !== "r" ? "" : " disabled"}></td>`}${money(x)}`
      + `<td class="keep837"><span class="bd837 ${k}">${k === "a" ? "เพิ่ม" : k === "r" ? "นำออก" : "เดิม"}</span></td></tr>`;
    let L8 = (cur.map((x) => ({ x, k: st.rem.has(x.item_id) ? "r" : "k" })).concat([...st.add.values()].map((x) => ({ x, k: "a" }))));   /* V.863 : รายการทั้งหมดในใบเสร็จ */
    let f8 = st.f863, U8 = (ON863(f8) ? L8.filter((z) => MT863(z.x, f8)) : L8).slice().sort((p8, q8) => CM863(p8.x.invoice_no, q8.x.invoice_no));   /* V.863 : กรองคำค้น → เรียงเลข INVOICE น้อย → มาก (ทั้งชุด) */
    let i = 0, h = U8.map((z) => row(z.x, z.k, ++i)).join("");
    return SB863(st.d863, n, U8.length, L8.length) + `<div class="tbl-wrap"><table class="tbl e837-tb"><thead><tr><th class="center">${act ? '<input type="checkbox" id="e837-all" aria-label="เลือกทั้งหมด">' : ""}</th><th>No.</th><th>INVOICE</th><th>วันที่ INVOICE</th><th>${acc ? "ลูกค้า" : "ลูกค้า (Excel)"}</th><th>บริษัท INVOICE</th><th>Customer Job No.</th>${X9 && (acc || st.x) ? "<th>เลขงาน (JOB NO.)</th>" : ""}`
      + (src === "RCP" ? '<th class="r">Invoice Amount</th><th class="r">' + (acc ? "WHT 3%" : "WHT 7%") + '</th><th class="r">Amount Charge</th>' : '<th class="r">Advance Amount</th>') + `<th>สถานะ</th></tr></thead><tbody>${h || (ON863(st.f863) ? '<tr><td colspan="12" class="empty">ไม่พบรายการตามคำค้น · กด “ล้างค้นหา” เพื่อแสดงทั้งหมด</td></tr>' : '<tr><td colspan="12" class="empty">ไม่มีรายการ</td></tr>')}</tbody></table></div>`;
  };
  let HIST = () => {
    let g = st.g, ch = g.chain || [], lg = g.log || [], hd = g.holds || [];
    return `<div class="e837-h"><h4>ประวัติเอกสาร</h4><div class="tbl-wrap"><table><thead><tr><th>เลขที่ใบเสร็จ</th><th>สถานะ</th><th>วันที่</th><th class="r">จำนวน</th><th class="r">ยอด</th><th>ผู้ออก / ผู้ VOID · เหตุผล</th><th></th></tr></thead><tbody>`
      + ch.map((c) => `<tr><td><b>${n(c.receipt_no)}</b>${c.current ? ' <span class="bd837 k">ใบนี้</span>' : ""}</td><td>${c.status === "VOID" ? '<span class="bd837 v">VOID</span>' : '<span class="bd837 a">มีผล</span>'}</td><td>${D(c.receipt_date)}</td>`
        + `<td class="r">${N(c.count)}</td><td class="r">${MONEY(c.amount)}</td><td>${n(c.issued_by_name || "")}${c.status === "VOID" ? `<br><small>VOID ${n(String(c.voided_at || "").slice(0, 16).replace("T", " "))} · ${n(c.voided_by_name || "")} · ${n(c.void_reason || "")}</small>` : ""}</td>`
        + `<td><button type="button" class="btn btn-sm" data-old837="${n(c.id)}" data-st="${n(c.status)}">PDF</button></td></tr>`).join("") + `</tbody></table></div>`
      + (hd.length ? `<h4>INVOICE ที่นำออก (${N(hd.length)})</h4><div class="tbl-wrap"><table><thead><tr><th>INVOICE</th><th class="r">ยอด</th><th>นำออกจาก</th><th>สถานะ</th><th>ผลตรวจสอบ</th></tr></thead><tbody>`
        + hd.map((h) => `<tr><td>${n(h.invoice_no)}</td><td class="r">${MONEY(h.amount)}</td><td>${n(h.from_receipt_no)}${h.new_receipt_no ? " → " + n(h.new_receipt_no) : " (VOID)"}</td><td>${h.status === "HOLD" ? '<span class="bd837 h">รอตรวจสอบการรับชำระ</span>' : h.status === "RELEASED" ? '<span class="bd837 a">คืนรอรับชำระแล้ว</span>' : '<span class="bd837 k">ปิด (รับเงินแล้ว)</span>'}</td><td>${n(h.resolved_by_name || "")} ${n(h.resolve_note || "")}</td></tr>`).join("") + `</tbody></table></div>` : "")
      + (lg.length ? `<h4>บันทึกการแก้ไข (Audit)</h4><div class="tbl-wrap"><table><thead><tr><th>เวลา</th><th>รายการ</th><th>เดิม → ใหม่</th><th>จำนวน</th><th class="r">ยอด</th><th>เหตุผล</th><th>ผู้ทำ</th></tr></thead><tbody>`
        + lg.map((l) => `<tr><td>${n(String(l.at || "").slice(0, 16).replace("T", " "))}</td><td>${n(l.action === "VOID_REISSUE" ? "VOID + ออกใหม่" : l.action === "VOID_ONLY" ? "VOID (นำ INVOICE ออกทั้งหมด)" : l.action === "EDIT_INPLACE" ? "แก้ไข (เลขเดิม)" : l.action === "EDIT_INPLACE_SYNC" ? "ADVANCE ปรับตาม SERVICE (เลขเดิม)" : l.action === "HOLD_RELEASE" ? "คืนรอรับชำระ" : l.action === "HOLD_CLOSE" ? "ปิดรายการ" : l.action === "CUSTOMER_EDIT" ? "แก้ไข CUSTOMER (เลขเดิม)" : l.action === "EDIT_META932" || l.action === "EDIT_META" ? "แก้ไขรายละเอียดการรับชำระ / เลขงาน (เลขเดิม)" : l.action)}`
          + `${(l.added || []).length ? `<br><small>เพิ่ม : ${n(l.added.map((z) => z.invoice_no).join(", "))}</small>` : ""}${(l.removed || []).length ? `<br><small>นำออก : ${n(l.removed.map((z) => z.invoice_no).join(", "))}</small>` : ""}</td>`
          + `<td>${n(l.old_receipt_no || "")}${l.new_receipt_no ? " → " + n(l.new_receipt_no) : ""}</td><td>${l.count_new != null ? N(l.count_old) + " → " + N(l.count_new) : N(l.count_old)}</td>`
          + `<td class="r">${l.amount_new != null ? MONEY(l.amount_old) + " → " + MONEY(l.amount_new) : MONEY(l.amount_old)}</td><td>${n(l.reason || "")}</td><td>${n(l.by_name || "")}</td></tr>`).join("") + `</tbody></table></div>` : "") + `</div>`;
  };
  let CUN = () => {
    let g = st.g, pv = st.pv, cn = pv && pv.customer_new, conf = (g.customers || []).filter((c) => c.ok);
    let cm = cn || (!pv && conf[0] ? { name: conf[0].name, tax_id: conf[0].tax_id, branch_code: conf[0].branch_code, address: conf[0].address, excel_names: g.keys } : null);
    return (cm ? CUB(cm) : '<div class="radv788-err">ยังไม่ได้ตรวจสอบ / ยืนยัน CUSTOMER ของ INVOICE ในใบใหม่</div>')
      + (pv && pv.customer_changed ? '<div class="e837-note" style="margin:6px 0 0">CUSTOMER ต่างจากใบเดิม — กด <b>💾 บันทึกการแก้ไข</b> เพื่อบันทึกลงใบเสร็จเลขเดิม (หรือใช้กับใบใหม่เมื่อ VOID + ออกใบใหม่)</div>' : "");
  };
  let draw = () => {
    let g = st.g, act = g.status === "ACTIVE" && !st.done;
    F.innerHTML = `<div class="e837-hd"><div><span>เลขที่ใบเสร็จ (เดิม)</span><b>${n(g.receipt_no)}</b></div><div><span>สถานะ</span><b>${g.status === "VOID" ? '<span class="bd837 v">VOID</span>' : '<span class="bd837 a">มีผล</span>'}</b></div>`
      + `<div><span>วันที่ใบเสร็จ</span><b>${D(g.receipt_date)}</b></div><div><span>จำนวน INVOICE</span><b>${N(g.count)}</b></div><div><span>ยอดรวม (Receipt Amount)</span><b>${MONEY(g.amount)}</b></div>`
      + `<div><span>วิธีรับชำระ</span><b>${n(g.payment_method || "-")}</b></div><div><span>COMPANY INVOICE</span><b>${n((g.company_invoices || []).join(", ") || "-")}</b></div>`
      + ((g.prev_nos || []).length ? `<div><span>แทนใบเดิม (VOID)</span><b>${n(g.prev_nos.join(", "))}</b></div>` : "") + `</div>`
      + (g.status === "VOID" ? `<div class="e837-note">ใบนี้ถูกยกเลิก (VOID) แล้ว${g.void_reason ? " — " + n(g.void_reason) : ""} · แก้ไขได้เฉพาะใบที่มีผล (ดูประวัติด้านล่าง)</div>` : "")
      + (acc ? `<h4>ข้อมูล CUSTOMER</h4><div class="e837-cu"><div>${CUB(g.customer)}</div></div>` : `<h4>ข้อมูล CUSTOMER</h4><div class="e837-cu"><div><b>ในใบเสร็จเดิม</b>${CUB(g.customer)}</div><div><b>ที่จะใช้ในใบใหม่ (ข้อมูลที่ยืนยันแล้ว)</b><div id="e837-cunew">${CUN()}</div>`
      + (act ? `<div style="margin-top:6px"><button type="button" class="btn btn-sm cu836" id="e837-cu">ตรวจสอบ / แก้ไข CUSTOMER</button> <button type="button" class="btn btn-sm btn-p" id="e837-cusave" disabled title="บันทึก CUSTOMER ที่ยืนยันแล้วลงใบเสร็จเลขเดิม (ไม่ VOID · ไม่ออกเลขใหม่)">💾 บันทึกการแก้ไข</button> <small style="color:#64748b">เลือกจาก Customer Master หรือกรอกเอง · ไม่แก้ Customer Master · เก็บประวัติ</small></div>` : "") + `</div></div>`)
      + `<h4>รายการ INVOICE ภายในใบเสร็จ</h4>`
      + (act ? `<div class="e837-bar"><button type="button" class="btn btn-sm btn-p" id="e837-add">${src === "ADV" ? "+ เพิ่ม INVOICE ADV" : "+ เพิ่ม INVOICE"}</button><button type="button" class="btn btn-sm" id="e837-rm" style="border:1px solid #b91c1c;color:#b91c1c;background:#fff;font-weight:700" disabled>นำรายการที่เลือกออก</button><span id="e837-sel" style="color:#475569"></span></div>` : "")
      + ROWS() + `<div id="e837-sum">${act ? SUM() : ""}</div>`
      + (act ? `<div class="e837-f"><div class="e932-fc"><label>${st.x ? "วันที่ใบเสร็จ" : "วันที่ใบเสร็จฉบับใหม่"}<input type="date" class="inp" id="e837-date" min="2026-11-01" value="${n(st.date || String(g.receipt_date || "").slice(0, 10))}"></label>`
        + (st.x ? `<label>วิธีรับชำระ<select class="sel" id="e932-method">${PM932.map((z) => `<option value="${z[0]}"${st.meth === z[0] ? " selected" : ""}>${n(z[1])}</option>`).join("")}</select></label>` : "") + `</div>`   /* V.932 */
        + `<label>เหตุผลการแก้ไข <span class="req">*</span><textarea id="e837-why" maxlength="500" placeholder="เช่น นำ INVOICE ที่ลูกค้ายังไม่ชำระออก / เพิ่ม INVOICE ที่ชำระพร้อมกัน">${n(st.why || "")}</textarea></label></div>` : "")
      + HIST();
    let all = F.querySelector("#e837-all"), cbs = () => [...F.querySelectorAll(".e837-cb")], rm = F.querySelector("#e837-rm"), sel = F.querySelector("#e837-sel");
    let syncSel = () => { let k = cbs().filter((c) => c.checked).length; rm && (rm.disabled = !k); sel && (sel.textContent = k ? "เลือก " + N(k) + " รายการ" : ""); all && (all.checked = k > 0 && k === cbs().length); };
    all && (all.onchange = () => { cbs().forEach((c) => { c.checked = all.checked; }); syncSel(); });
    F.querySelectorAll(".e837-cb").forEach((c) => { c.onchange = syncSel; });
    rm && (rm.onclick = () => { cbs().filter((c) => c.checked).forEach((c) => st.rem.add(c.dataset.it)); recalc(); });
    F.querySelectorAll("[data-back837]").forEach((b) => { b.onclick = () => { st.rem.delete(b.dataset.back837); recalc(); }; });
    F.querySelectorAll("[data-un837]").forEach((b) => { b.onclick = () => { st.add.delete(b.dataset.un837); recalc(); }; });
    let ad = F.querySelector("#e837-add"); ad && (ad.onclick = () => pick());
    let cu = F.querySelector("#e837-cu"); cu && (cu.onclick = async () => { let ks = [...new Set((g.keys || []).concat([...st.add.values()].map((x) => x.customer_key)))].filter(Boolean); if (await cust836(ks, { closeOnSave: !1 })) { await load(); } });
    let cs = F.querySelector("#e837-cusave"); cs && (cs.onclick = async () => {   /* V.842 (RUN-842) : บันทึก CUSTOMER ลงใบเสร็จเดิม — รอ Database ยืนยันก่อนแจ้งสำเร็จ */
      if (cs.disabled || st.busy) return; st.busy = !0; sc(); let lb = cs.textContent; cs.textContent = "กำลังบันทึก…";
      try {
        let r = await RPC("njacc_r842_cust_save", { p: { src, id, idk: (st.pv && st.pv.customer_new && st.pv.customer_new.idk) || "" } });
        if (!r || !r.ok) throw new Error("Database ไม่ยืนยันผลการบันทึก");
        st.busy = !1; TOAST("บันทึกข้อมูล CUSTOMER สำเร็จ", "ok"); o.onDone && o.onDone(r); await load();
        F.insertAdjacentHTML("afterbegin", `<div class="radv788-okbox" id="e842-ok"><b>✅ บันทึกข้อมูล CUSTOMER สำเร็จ</b> — ${n(r.receipt_no)} · ${n((r.customer || {}).name || "")} (เลขเดิม · ยอด / รายการไม่เปลี่ยน)</div>`);
      } catch (e) { st.busy = !1; cs.textContent = lb; sc(); TOAST("บันทึกข้อมูล CUSTOMER ไม่สำเร็จ — " + (/PGRST202|schema cache|Could not find the function/i.test(String(e && e.message || e)) ? "ระบบฐานข้อมูลยังไม่พร้อม (ต้องรัน RUN-842)" : R837(e)), "err"); }
    });
    let V8 = (s8) => { let e8 = F.querySelector(s8); return e8 ? e8.value : ""; };   /* V.863 : ค้นหา / ล้างค้นหา (กรองการแสดงผลเท่านั้น) */
    let GO8 = () => { st.d863 = { inv: V8("#e863-inv"), comp: V8("#e863-comp"), cjn: V8("#e863-cjn") }; st.f863 = Object.assign({}, st.d863); draw(); };
    ["#e863-inv", "#e863-comp", "#e863-cjn"].forEach((s8) => { let e8 = F.querySelector(s8); if (!e8) return;
      e8.oninput = () => { st.d863 = { inv: V8("#e863-inv"), comp: V8("#e863-comp"), cjn: V8("#e863-cjn") }; };
      e8.onkeydown = (ev) => { if (ev.key === "Enter") { ev.preventDefault(); GO8(); } }; });
    let gb8 = F.querySelector("#e863-go"); gb8 && (gb8.onclick = GO8);
    let cb8 = F.querySelector("#e863-clr"); cb8 && (cb8.onclick = () => { st.d863 = { inv: "", comp: "", cjn: "" }; st.f863 = { inv: "", comp: "", cjn: "" }; draw(); });
    let why = F.querySelector("#e837-why"); why && (why.oninput = () => { st.why = why.value; sc(); });
    let dt = F.querySelector("#e837-date"); dt && (dt.onchange = () => { st.date = dt.value; st.seen = !1; upd(); });
    F.querySelectorAll("[data-old837]").forEach((b) => { b.onclick = async () => {
      if (b.disabled) return; b.disabled = !0;
      try { let docs = await o.load(b.dataset.old837); if (b.dataset.st === "VOID") docs.forEach((d) => { d.receipt_no = d.receipt_no + " (VOID)"; }); await showDocs(docs, { sample: !1, title: lab + " " + docs.map((d) => d.receipt_no).join(", ") }); }
      catch (e) { TOAST("เปิด PDF ไม่สำเร็จ — " + R837(e), "err"); } finally { b.disabled = !1; } }; });
    sc();
  };
  let paint = () => { let s = q("#e837-sum"); s && (s.innerHTML = SUM()); let c = q("#e837-cunew"); c && (c.innerHTML = CUN()); sc(); };
  let recalc = () => { st.seen = !1; st.pv = null; draw(); upd(); };   /* รายการเปลี่ยน = วาดตารางใหม่ + ยอดใหม่จาก Server */
  let upd = () => {   /* ยอดใหม่จาก Server (อ่านอย่างเดียว · ไม่ออกเลข) */
    st.seen = !1; st.pv = null; st.err942 = "";   /* V.942 : มีการแก้ไขใหม่ = ล้างข้อความผิดพลาดครั้งก่อน */
    paint();
    clearTimeout(st.tm); let tk = ++st.tk;
    st.tm = setTimeout(async () => {
      try {
        let dt = q("#e837-date");
        let r = await RPC(acc ? "njacc_re932_preview" : "njacc_r837_preview", { p: { src, id, add: [...st.add.keys()], remove: [...st.rem], receipt_date: dt ? dt.value || null : null } }); if (tk !== st.tk) return;
        st.pv = r; paint();
      } catch (e) { if (tk !== st.tk) return; let s2 = q("#e837-sum"); s2 && (s2.innerHTML = `<div class="radv788-err">${n(R837(e))}</div>`); sc(); }
    }, 120);
  };
  let load = async () => {
    try {
      st.g = await RPC(acc ? "njacc_re932_get" : "njacc_r837_get", { p: acc ? { sys: "ACC", src, id } : { src, id } });
      st.x = acc ? st.g : null;   /* V.932 : ระบบเก่า = ข้อมูลเสริม (วิธีรับชำระ / เลขงาน) — ยังไม่รัน RUN-932 = หน้าต่างเดิมทุกอย่าง */
      if (X9 && !acc) { try { st.x = await RPC("njacc_re932_get", { p: { sys: "XLS", src, id } }); } catch (e9) { st.x = null; } }
      st.meth = String(st.g.payment_method || ""); st.jobs0 = Object.assign({}, (st.x && st.x.job_nos) || {}); st.jobs = new Map(Object.entries(st.jobs0)); st.appr = !1;
    } catch (e) { F.innerHTML = `<div class="radv788-err">${n(R837(e))}</div>`; return; }
    if (st.g.status === "ACTIVE" && !st.done) recalc(); else draw();
  };
  let pick = () => {   /* + เพิ่ม INVOICE : รอรับชำระ FLOW B ประเภทเดียวกัน · ลูกค้าเดียวกัน (ชื่อใน Excel หรือ TAX ID + BRANCH + ที่อยู่ที่ยืนยันตรงกัน) */
    let ov = document.createElement("div"); ov.className = "c836-ov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true");
    ov.innerHTML = `<div class="c836-b" style="max-width:980px"><div class="c836-h"><h3>+ เพิ่ม INVOICE (รอรับชำระ · ${acc ? "ACCOUNTING" : "UPLOAD EXCEL"} · ${src === "RCP" ? "SERVICE" : "ADVANCE"})</h3><button type="button" class="btn-icon" data-x837 aria-label="ปิด">✕</button></div>`
      + `<div class="c836-c"><input class="inp" id="c837-q" placeholder="${acc ? "ค้นหา INVOICE NJ / เลขงาน (JOB NO.) / Customer Job No." : "ค้นหา INVOICE / บริษัท / Customer Job No. / ลูกค้า"}" autocomplete="off"><div id="c837-k" style="font-size:12px;color:#475569"></div><div class="c837-list" id="c837-l"><div class="load-row"><div class="spin"></div></div></div></div>`
      + `<div class="c836-f"><span id="c837-n" style="margin-right:auto;color:#475569"></span><span id="c837-pg" style="color:#475569;margin-right:10px;white-space:nowrap"></span><button type="button" class="btn btn-sm" id="c837-pv871" disabled>‹ ก่อนหน้า</button><button type="button" class="btn btn-sm" id="c837-nx871" style="margin-right:8px" disabled>ถัดไป ›</button><button type="button" class="btn btn-o" data-x837>ยกเลิก</button><button type="button" class="btn btn-p" id="c837-ok" disabled>เพิ่มรายการที่เลือก</button></div></div>`;
    document.body.appendChild(ov);
    let rows = [], pickd = new Map(), L = ov.querySelector("#c837-l"), ok = ov.querySelector("#c837-ok"), cn = ov.querySelector("#c837-n");
    let P871 = { page: 1, size: 300, total: 0, q: "" };   /* V.871 : แบ่งหน้า — ไม่ตัดรายการเก่าทิ้ง */
    let HID874 = 0;   /* V.874 */
    let PG871 = ov.querySelector("#c837-pg"), BP871 = ov.querySelector("#c837-pv871"), BN871 = ov.querySelector("#c837-nx871");
    let pager871 = () => { let np = Math.max(1, Math.ceil(P871.total / P871.size));
      PG871.textContent = "ทั้งหมด " + N(P871.total) + " รายการ"
        + (HID874 > 0 ? " (อยู่ในใบเสร็จนี้แล้ว " + N(HID874) + ")" : "") + " · หน้า " + P871.page + " / " + np;   /* V.874 */
      BP871.disabled = P871.page <= 1; BN871.disabled = P871.page >= np; };
    let close = () => { document.removeEventListener("keydown", key, !0); ov.remove(); };
    let key = (ev) => { if (ev.key === "Escape") { ev.preventDefault(); ev.stopPropagation(); close(); } };
    document.addEventListener("keydown", key, !0);
    ov.addEventListener("click", (ev) => { if (ev.target === ov || (ev.target.closest && ev.target.closest("[data-x837]"))) close(); });
    let sync = () => { let s = 0, sa = 0; pickd.forEach((x) => { s += Math.round(Number(x.amount || 0) * 100); sa += Math.round(Number(x.adv_amount || 0) * 100); }); ok.disabled = !pickd.size; ok.textContent = "เพิ่มรายการที่เลือก" + (pickd.size ? " (" + pickd.size + ")" : ""); cn.textContent = pickd.size ? "เลือก " + N(pickd.size) + " รายการ (คงไว้ข้ามหน้า) · Service " + MONEY(s / 100) + (src === "RCP" && sa > 0 ? " · Advance " + MONEY(sa / 100) + " (ไปใบ ADVANCE)" : "") : "ยังไม่ได้เลือกรายการ"; };   /* V.871 · V.875 */
    let render = () => {
      let have = new Set([...(st.g.items || []).map((x) => x.item_id), ...st.add.keys()]);
      let list = rows.filter((x) => !have.has(x.item_id));
      HID874 = rows.length - list.length;   /* V.874 : จำนวนที่ซ่อนเพราะอยู่ในใบเสร็จนี้แล้ว */
      L.innerHTML = list.length ? `<table><thead><tr><th></th><th>INVOICE</th><th>วันที่</th><th>${acc ? "เลขงาน (JOB NO.)" : "ลูกค้า (Excel)"}</th><th>บริษัท INVOICE</th><th>Customer Job No.</th>${src === "RCP" ? '<th class="r">Service</th><th class="r">Advance</th>' : '<th class="r">Advance</th>'}<th>สถานะ</th></tr></thead><tbody>`
        + list.map((x) => `<tr class="${x.reason ? "dis" : ""}"><td>${x.reason ? "–" : `<input type="checkbox" data-c837="${n(x.item_id)}"${pickd.has(x.item_id) ? " checked" : ""}>`}</td><td><b>${n(x.invoice_no)}</b></td><td>${D(x.invoice_date)}</td><td>${n((acc ? x.job_no : x.excel_name) || "-")}</td><td>${n(x.company_invoice || "-")}</td><td>${n(x.customer_job_no || "-")}</td>${src === "RCP" ? `<td class="r">${MONEY(x.svc_amount != null ? x.svc_amount : x.amount)}</td><td class="r">${MONEY(x.adv_amount || 0)}</td>` : `<td class="r">${MONEY(x.amount)}</td>`}<td>${x.reason ? n(x.reason) : (x.only_adv ? '<span class="bd837 a" style="background:#fff7ed;color:#9a3412;border-color:#fdba74">เพิ่มได้ — เฉพาะ Advance</span>' : '<span class="bd837 a">เพิ่มได้</span>')}</td></tr>`).join("") + "</tbody></table>"
        : '<div class="empty" style="padding:12px">' + (HID874 > 0
            ? "รายการที่พบ (" + N(HID874) + ") อยู่ในใบเสร็จนี้แล้ว — เพิ่มซ้ำไม่ได้"
            : "ไม่พบ INVOICE รอรับชำระของลูกค้าเดียวกัน") + '</div>';   /* V.874 */
      L.querySelectorAll("[data-c837]").forEach((c) => { c.onchange = () => { let r = rows.find((x) => x.item_id === c.dataset.c837); c.checked && r ? pickd.set(r.item_id, r) : pickd.delete(c.dataset.c837); sync(); }; });
      sync();
    };
    let tm = 0, get = async (qq, pno) => {
      P871.q = qq || ""; P871.page = Math.max(1, pno || 1);
      L.innerHTML = '<div class="load-row"><div class="spin"></div></div>';
      try { let r = await RPC(acc ? "njacc_re932_cands" : "njacc_r837_cands", { p: { src, id, q: qq || null, page: P871.page, size: P871.size } });   /* V.871 : แบ่งหน้า (ค้นหาบนฐานข้อมูลทั้งหมด) */
        rows = r.rows || []; P871.total = Number(r.total != null ? r.total : rows.length);
        let kk = (r.keys || []);
        ov.querySelector("#c837-k").textContent = kk.length
          ? (acc ? "ลูกค้า : " : "ลูกค้า (ชื่อใน Excel / TAX ID + BRANCH ที่ยืนยันตรงกัน) : ") + kk.join(", ")
          : "⚠ ยังจับคู่ลูกค้าไม่ได้ — ตรวจ Customer Master / TAX ID / BRANCH ของใบเสร็จนี้";
        render(); pager871(); }
      catch (e) { L.innerHTML = `<div class="radv788-err">${n(R837(e))}</div>`; }
    };
    BP871.onclick = () => { if (P871.page > 1) get(P871.q, P871.page - 1); };
    BN871.onclick = () => get(P871.q, P871.page + 1);
    ov.querySelector("#c837-q").oninput = (ev) => { clearTimeout(tm); tm = setTimeout(() => get(ev.target.value.trim(), 1), 300); };
    ok.onclick = () => { pickd.forEach((x, k) => st.add.set(k, x)); close(); recalc(); };
    get("", 1);
  };
  q("#e837-pv").onclick = async () => {
    if (!st.pv || (st.pv.errors || []).length) return;
    let dt = q("#e837-date"); st.seen = !0; sc();
    try { let dc9 = DOC837(src, st.pv, st.g, (dt && dt.value) || st.g.receipt_date);
      if (st.x) dc9.forEach((d9) => { d9.payment_method = st.meth || d9.payment_method; acc && src === "RCP" && (d9.items || []).forEach((it9, j9) => { let s9 = ((st.pv.items || [])[j9] || {}).service_amount; s9 != null && (it9.service_amount = s9); }); });   /* V.932 : วิธีรับชำระที่แก้ไข · ยอด SERVICE ที่พิมพ์ (ระบบใหม่) */
      await showDocs(dc9, { sample: !0, title: lab + (X9 ? " — ตัวอย่างฉบับแก้ไข" : " — ตัวอย่างฉบับใหม่") }); } catch (e) { back(); TOAST("PREVIEW ไม่สำเร็จ — " + R837(e), "err"); }
  };
  q("#e837-ok").onclick = async () => {
    if (st.busy || q("#e837-ok").disabled) return;
    let g = st.g, p = st.pv, wy = q("#e837-why"), why = wy ? wy.value.trim() : "", dt = q("#e837-date").value || null, vo = !!p.void_only;
    back();
    if (why.length < 5) { TOAST("กรุณาระบุเหตุผลการแก้ไข (อย่างน้อย 5 ตัวอักษร) ก่อนบันทึก", "err"); if (wy) { wy.scrollIntoView && wy.scrollIntoView({ block: "center" }); wy.focus(); } return; }   /* V.845 */
    if (st.x && amt() && !st.appr) { TOAST("ยอดเงินของใบเสร็จเปลี่ยน — กรุณาติ๊กยืนยันการตรวจสอบและอนุมัติก่อนบันทึก", "err"); let a9 = q("#e932-ap"); a9 && (a9.scrollIntoView && a9.scrollIntoView({ block: "center" }), a9.focus()); return; }   /* V.932 */
    let yes = await new Promise((res) => { let old = F.querySelector(".radv788-ask"); old && old.remove();
      F.insertAdjacentHTML("afterbegin", `<div class="radv788-ask"><div>` + (vo ? (src === "RCP" ? `<b>ใบเสร็จ SERVICE เลขที่ ${n(g.receipt_no)} จะถูกยกเลิก ยืนยันหรือไม่?</b><br>นำ INVOICE ออกทั้งหมด ${N(p.rem_count)} รายการ · ใช้<b>เลขเดิม</b> ไม่ออกใบเสร็จใหม่ · INVOICE กลับไป<b>รอรับชำระ</b> · ใบ ADVANCE คู่<b>คงรายการ / ยอดเงิน / สถานะเดิม</b><br>` : `<b>⚠ นำ INVOICE ออกทั้งหมด</b> — ยืนยัน <b>VOID ${n(g.receipt_no)}</b> โดย<b>ไม่ออกใบเสร็จใหม่</b> · INVOICE ${N(p.rem_count)} รายการกลับไปรอรับชำระ<br>`)
        : (p.v849 ? `บันทึกการแก้ไข <b>${n(g.receipt_no)}</b> — <b>ใช้เลขเดิม</b> (${N(p.new.count)} INVOICE · ${MONEY(p.new.amount)}) วันที่ ${D(dt || g.receipt_date)}`
          : `บันทึกการแก้ไข : <b>VOID ${n(g.receipt_no)}</b> และออกใบใหม่ (${N(p.new.count)} INVOICE · ${MONEY(p.new.amount)}) วันที่ ${D(dt || g.receipt_date)}`)
          + (p.add_count ? ` · เพิ่ม ${N(p.add_count)}` : "") + (p.rem_count ? ` · นำออก ${N(p.rem_count)}` + (p.v845 ? " (กลับรอรับชำระ)" : "") : "") + `<br>`) + (VD942(p).length ? `<b>⚠ ใบ ADVANCE ${VT942(p)} จะถูก VOID</b> (ไม่เหลือรายการ · ใช้เลขเดิม · ไม่สร้างใบยอดศูนย์ · ยอด ADVANCE กลับรอรับชำระ)<br>` : "")   /* V.942 */ + (p.v849 && !vo ? "ระบบจะตรวจสิทธิ์ / ข้อมูลจาก Database อีกครั้ง · ไม่ออกเลขใหม่ · SERVICE และ ADVANCE คู่บันทึกในธุรกรรมเดียว (ล้มเหลว = ไม่เปลี่ยนอะไร)" : "ระบบจะตรวจสิทธิ์ / ข้อมูลจาก Database อีกครั้ง · ออกเลขจริงจากตัวนับส่วนกลาง · ทำทั้งหมดในธุรกรรมเดียว (ล้มเหลว = ไม่เปลี่ยนอะไร)") + `</div><div class="radv788-ask-b"><button class="btn btn-o" data-ask="0">ยกเลิก</button><button class="btn btn-p" data-ask="1">ยืนยัน</button></div></div>`);
      F.querySelectorAll("[data-ask]").forEach((x) => { x.onclick = () => { F.querySelector(".radv788-ask").remove(); res(x.dataset.ask === "1"); }; });
      F.scrollIntoView && F.scrollIntoView({ block: "start" }); });
    if (!yes) return;
    st.busy = !0; sc(); let ok = q("#e837-ok"), lb = ok.textContent; ok.textContent = "กำลังบันทึก…";
    try {
      let P9 = { request_id: st.req, src, id, add: [...st.add.keys()], remove: [...st.rem], receipt_date: dt, reason: why,
        expected: { count: p.new.count, amount: p.new.amount, idk: p.customer_new && p.customer_new.idk || "", item_ids: (p.items || []).map((x) => x.item_id) } };
      let r = st.x ? await RPC("njacc_re932_commit", { p: Object.assign(P9, { sys: acc ? "ACC" : "XLS", payment_method: st.meth || null, job_nos: acc ? {} : JD932(), approve_amount: !!st.appr }) })   /* V.932 : เลขเดิม · ระบบใหม่ / ส่วนเสริมระบบเก่า */
        : await RPC("njacc_r837_commit", { p: P9 });
      st.done = r; st.req = RQ("r837"); ok.textContent = "✅ บันทึกแล้ว";
      let ono = (r.old && r.old.receipt_no) || g.receipt_no, rt = r.removed ? " · นำออก " + N(r.removed) + " รายการ = " + (r.released ? "กลับรอรับชำระแล้ว" : "รอตรวจสอบการรับชำระ") : "";   /* V.845 */
      if (r.void_only || !r.new) {   /* V.845 : นำออกทั้งหมด = VOID อย่างเดียว (ไม่มีใบใหม่) */
        TOAST((src === "ADV" ? "บันทึกการแก้ไขใบเสร็จ ADVANCE สำเร็จ" : "บันทึกการแก้ไขแล้ว") + " — VOID " + ono + " · INVOICE กลับรอรับชำระ", "ok");   /* V.846 */
        o.onDone && o.onDone(r);
        st.add.clear(); st.rem.clear(); st.done = null; st.why = ""; st.date = ""; await load(); ok.textContent = lb;
        F.insertAdjacentHTML("afterbegin", `<div class="radv788-okbox"><b>✅ ${src === "ADV" ? "บันทึกการแก้ไขใบเสร็จ ADVANCE สำเร็จ" : "บันทึกการแก้ไขแล้ว"} — VOID ${n(ono)}</b> (ไม่ออกใบเสร็จใหม่)${n(rt)}</div>`);
        return;
      }
      if (r.inplace) {   /* V.849 (RUN-849) : แก้ไขใบเดิม — เลขเดิม · ADVANCE คู่ปรับพร้อมกัน */
        let a9 = r.adv || {}, at9 = (a9.added ? " · ADVANCE " + (a9.target_no || "") + " เพิ่ม " + N(a9.added) : "") + (a9.removed ? " · ADVANCE นำออก " + N(a9.removed) : "") + ((a9.voided || []).length ? " · VOID " + a9.voided.join(", ") + " (ไม่เหลือรายการ)" : "") + (a9.need ? " · มี ADVANCE ที่ยังไม่มีใบ ADV " + N(a9.need) + " INVOICE (ออกใบ ADV ใหม่)" : "");
        TOAST("บันทึกการแก้ไขสำเร็จ — ใช้เลขใบเสร็จเดิม", "ok");
        o.onDone && o.onDone(r);
        st.add.clear(); st.rem.clear(); st.done = null; st.why = ""; st.date = ""; await load(); ok.textContent = lb;
        F.insertAdjacentHTML("afterbegin", `<div class="radv788-okbox" id="e849-ok"><b>✅ บันทึกการแก้ไขสำเร็จ — ใช้เลขใบเสร็จเดิม ${n(r.new.receipt_no)}</b> — ${N(r.new.count)} INVOICE · ${MONEY(r.new.amount)}${n(rt)}${n(at9)}`
          + ` <button type="button" class="btn btn-sm btn-p" id="e837-open">ดู / PRINT / SAVE PDF ฉบับแก้ไข</button></div>`);
        let op9 = F.querySelector("#e837-open"); op9 && (op9.onclick = async () => { try { await showDocs(await o.load(r.new.id), { sample: !1, title: lab + " " + r.new.receipt_no }); } catch (e) { TOAST(R837(e), "err"); } });
        return;
      }
      TOAST((src === "ADV" ? "บันทึกการแก้ไขใบเสร็จ ADVANCE สำเร็จ" : "บันทึกการแก้ไขแล้ว") + " — VOID " + ono + " · ออกใบใหม่ " + r.new.receipt_no, "ok");   /* V.846 */
      o.onDone && o.onDone(r);
      id = r.new.id; st.add.clear(); st.rem.clear(); st.done = null; st.why = ""; st.date = ""; await load(); ok.textContent = lb;
      F.insertAdjacentHTML("afterbegin", `<div class="radv788-okbox"><b>✅ ${src === "ADV" ? "บันทึกการแก้ไขใบเสร็จ ADVANCE สำเร็จ — " : ""}VOID ${n(ono)} · ออกใบใหม่ ${n(r.new.receipt_no)}</b> — ${N(r.new.count)} INVOICE · ${MONEY(r.new.amount)}${n(rt)}`
        + ` <button type="button" class="btn btn-sm btn-p" id="e837-open">ดู / PRINT / SAVE PDF ฉบับใหม่</button></div>`);
      let op = F.querySelector("#e837-open"); op && (op.onclick = async () => { try { await showDocs(await o.load(r.new.id), { sample: !1, title: lab + " " + r.new.receipt_no }); } catch (e) { TOAST(R837(e), "err"); } });
    } catch (e) {
      ok.textContent = lb; TOAST("บันทึกไม่สำเร็จ — " + R837(e), "err");
      st.err942 = `<b>⚠ บันทึกไม่สำเร็จ :</b> ${n(R837(e))}<br><small>ไม่มีการเปลี่ยนแปลงข้อมูลใด ๆ (SERVICE + ADVANCE อยู่ในธุรกรรมเดียว — ล้มเหลว = ย้อนกลับทั้งหมด)</small>`;   /* V.942 */
      if (/R837_(CHANGED|INVALID|NOT_ACTIVE)|CUST836|RDF_IN_DRAFT/.test(String(e && e.message || e))) { await load(); F.insertAdjacentHTML("afterbegin", `<div class="radv788-err">${n(R837(e))}</div>`); }
    } finally { st.busy = !1; sc(); }
  };
  { let pb9 = q("#e932-pr"); pb9 && (pb9.onclick = async () => {   /* V.932 : พิมพ์ PDF ใบเสร็จ (ฉบับที่บันทึกล่าสุด · เลขเดิม) */
      if (pb9.disabled || st.busy || !st.g) return;
      if (changed()) { TOAST("มีการแก้ไขที่ยังไม่บันทึก — กรุณาบันทึกการแก้ไขก่อนพิมพ์", "err"); return; }
      try { o.print ? await o.print(id, pb9) : await showDocs(await o.load(id), { sample: !1, title: lab + " " + st.g.receipt_no }); } catch (e) { TOAST("พิมพ์ไม่สำเร็จ — " + R837(e), "err"); } }); }
  M845.addEventListener("click", (ev) => {   /* V.845 */
    let t = ev.target; if (!(t === M845 || (t.closest && t.closest("[data-close]")))) return;
    if (st.busy) { ev.stopPropagation(); ev.preventDefault(); TOAST("กำลังบันทึก — กรุณารอผลจาก Database", "err"); return; }
    if (st.cx || !st.g || st.g.status !== "ACTIVE" || !(st.add.size || st.rem.size || meta())) return;
    ev.stopPropagation(); ev.preventDefault(); back();
    let old = F.querySelector("#e845-cx"); old && old.remove();
    F.insertAdjacentHTML("afterbegin", `<div class="radv788-ask" id="e845-cx"><div><b>⚠ ยังไม่ได้บันทึกการแก้ไข</b> — เพิ่ม ${N(st.add.size)} · นำออก ${N(st.rem.size)} รายการ<br>หากปิดตอนนี้ รายการที่แก้ไขจะไม่ถูกบันทึก (ใบเสร็จเดิมไม่เปลี่ยน)</div>`
      + `<div class="radv788-ask-b"><button class="btn btn-o" data-cx845="0">กลับไปแก้ไข / บันทึก</button><button class="btn btn-danger" data-cx845="1">ปิดโดยไม่บันทึก</button></div></div>`);
    F.querySelectorAll("[data-cx845]").forEach((x) => { x.onclick = () => { let y = x.dataset.cx845 === "1", b = F.querySelector("#e845-cx"); b && b.remove(); if (y) { st.cx = !0; MCLOSE(); } }; });
    F.scrollIntoView && F.scrollIntoView({ block: "start" });
  }, !0);
  await load();
}

/* INVOICE ที่นำออกจากใบเสร็จ : รอตรวจสอบการรับชำระ → คืนรอรับชำระ (ตรวจแล้ว ยังไม่ได้รับเงิน) | ปิด (รับเงินแล้ว / ปรับปรุงแล้ว) · SUPER_ADMIN */
export async function holds837(src, o) {
  ST836(); ST837(); o = o || {}; src = src === "ADV" ? "ADV" : "RCP";
  let st = { all: !1, q: "", sel: new Set(), rows: [] }, did = !1;
  let body = document.createElement("div"); body.className = "e837";
  body.innerHTML = `<div class="e837-bar"><label class="sel836"><input type="checkbox" id="h837-all"> แสดงที่ดำเนินการแล้วด้วย</label><input class="inp" id="h837-q" placeholder="ค้นหา INVOICE / เลขใบเสร็จ / ลูกค้า" style="min-width:220px"></div>`
    + `<div id="h837-l"><div class="load-row"><div class="spin"></div></div></div>`
    + `<div class="e837-f" style="margin-top:10px"><label>คืนเข้ารอรับชำระ<span style="font-weight:600;color:#0f172a"><input type="checkbox" id="h837-ok"> ตรวจสอบเงินจริงแล้ว — ยังไม่ได้รับเงิน</span></label>`
    + `<label>หมายเหตุ (จำเป็นเมื่อปิดรายการ)<textarea id="h837-note" maxlength="500" placeholder="เช่น รับเงินแล้ว ตามใบเสร็จ RCP… / ปรับปรุงกับลูกค้าแล้ว"></textarea></label></div>`;
  let foot = document.createElement("div"); foot.className = "radv788-foot";
  foot.innerHTML = '<button class="btn btn-o" data-close>ปิด</button><button class="btn btn-o" id="h837-close" disabled>ปิดรายการ (รับเงินแล้ว)</button><button class="btn btn-p" id="h837-rel" disabled>คืนเข้ารอรับชำระ</button>';
  MODAL({ title: "INVOICE รอตรวจสอบการรับชำระ — " + (src === "RCP" ? "SERVICE (RCP)" : "ADVANCE (ADV)") + " · UPLOAD EXCEL", body, footer: foot, wide: !0 });
  let q = (s) => body.querySelector(s) || foot.querySelector(s), L = q("#h837-l");
  let sc = () => { let k = st.sel.size; q("#h837-rel").disabled = !k || !q("#h837-ok").checked; q("#h837-close").disabled = !k || q("#h837-note").value.trim().length < 5;
    q("#h837-rel").textContent = "คืนเข้ารอรับชำระ" + (k ? " (" + k + ")" : ""); q("#h837-close").textContent = "ปิดรายการ (รับเงินแล้ว)" + (k ? " (" + k + ")" : ""); };
  let load = async () => {
    L.innerHTML = '<div class="load-row"><div class="spin"></div></div>';
    try {
      let r = await RPC("njacc_r837_holds", { p: { src, status: st.all ? "ALL" : "HOLD", q: st.q || null } }); st.rows = r.rows || []; st.sel.clear();
      L.innerHTML = st.rows.length ? `<div class="tbl-wrap"><table class="tbl e837-tb"><thead><tr><th></th><th>INVOICE</th><th>วันที่ INVOICE</th><th>ลูกค้า (Excel)</th><th>บริษัท INVOICE</th><th class="r">ยอด</th><th>นำออกจาก → ใบใหม่</th><th>นำออกเมื่อ / โดย · เหตุผล</th><th>สถานะ</th></tr></thead><tbody>`
        + st.rows.map((h) => `<tr><td>${h.status === "HOLD" ? `<input type="checkbox" data-h837="${n(h.id)}">` : ""}</td><td><b>${n(h.invoice_no)}</b></td><td>${D(h.invoice_date)}</td><td>${n(h.excel_name || "-")}</td><td>${n(h.company_invoice || "-")}</td>`
          + `<td class="r">${MONEY(h.amount)}</td><td>${n(h.from_receipt_no)} → ${n(h.new_receipt_no || "-")}</td><td>${n(String(h.created_at || "").slice(0, 16).replace("T", " "))} · ${n(h.created_by_name || "")}<br><small>${n(h.reason || "")}</small></td>`
          + `<td>${h.status === "HOLD" ? '<span class="bd837 h">รอตรวจสอบ</span>' : h.status === "RELEASED" ? '<span class="bd837 a">คืนรอรับชำระแล้ว</span>' : '<span class="bd837 k">ปิดแล้ว</span>'}${h.resolve_note ? `<br><small>${n(h.resolve_note)}</small>` : ""}</td></tr>`).join("") + "</tbody></table></div>"
        : '<div class="empty" style="padding:12px">ไม่มีรายการรอตรวจสอบการรับชำระ</div>';
      L.querySelectorAll("[data-h837]").forEach((c) => { c.onchange = () => { c.checked ? st.sel.add(c.dataset.h837) : st.sel.delete(c.dataset.h837); sc(); }; });
    } catch (e) { L.innerHTML = `<div class="radv788-err">${n(R837(e))}</div>`; }
    sc();
  };
  let act = async (a, b) => {
    if (b.disabled) return; b.disabled = !0;
    try {
      await RPC("njacc_r837_hold_act", { p: { src, ids: [...st.sel].map(Number), action: a, note: q("#h837-note").value.trim(), confirm_unpaid: a === "RELEASE" ? q("#h837-ok").checked : !1 } });
      did = !0; o.onDone && o.onDone(); TOAST(a === "RELEASE" ? "คืนเข้ารอรับชำระแล้ว" : "ปิดรายการแล้ว", "ok"); q("#h837-ok").checked = !1; q("#h837-note").value = ""; await load();
    } catch (e) { TOAST(R837(e), "err"); await load(); }
  };
  q("#h837-all").onchange = (ev) => { st.all = ev.target.checked; load(); };
  let tm = 0; q("#h837-q").oninput = (ev) => { clearTimeout(tm); tm = setTimeout(() => { st.q = ev.target.value.trim(); load(); }, 300); };
  q("#h837-ok").onchange = sc; q("#h837-note").oninput = sc;
  q("#h837-rel").onclick = (ev) => act("RELEASE", ev.currentTarget);
  q("#h837-close").onclick = (ev) => act("CLOSE", ev.currentTarget);
  await load();
}
export async function hcount837(src) { try { let r = await RPC("njacc_r837_holds", { p: { src, status: "HOLD" } }); return Number(r && r.count || 0); } catch (e) { return 0; } }
/* ═══ V.884 · ระบบเก่า (รอรับชำระ) : ปุ่ม ⟳ รีเฟรช · รีเซ็ตตัวกรองทุกช่องของระบบเก่าเมื่อสลับแถบ / ระบบ / เข้าหน้าใหม่ (เรียกจาก charge-page) ═══ */
async function RF884(host, b) {
  if (!b || b.disabled) return; let t0 = b.textContent; b.disabled = !0; b.setAttribute("aria-busy", "true"); b.textContent = "กำลังรีเฟรช…";
  try { await LP(host, !0); } catch (e) { try { TOAST("รีเฟรชไม่สำเร็จ — " + RE836(e), "err"); } catch (_) {} }
  finally { b.disabled = !1; b.removeAttribute("aria-busy"); b.textContent = t0; }
}
export function reset884() {
  Object.assign(S, { q: "", view: "all", customer_key: "", from: "", to: "", page: 1, iq: "", ifrom: "", ito: "", cust850: "", comp850: "", ipage: 1 });
  try { let h = CTX && CTX.host; if (h && h.isConnected) { h.querySelectorAll("[data-a836],[data-i836]").forEach((e) => { e.value = e.dataset.a836 === "view" ? "all" : ""; }); h.querySelector('[data-i836="cust850"]') && OP850(h).catch(() => {}); } } catch (e) {}
}

/* ═══ V.925 (RUN-925) · FINANCE → RECEIPT / ADVANCE : หน้าต่าง "รายการย่อยชำระ" (READ-ONLY)
   1 แถว = 1 INVOICE ที่ออกใบเสร็จแล้ว · คอลัมน์ตามตาราง "รอรับชำระ" ของเมนู / ระบบนั้น + Receipt (ADV) + RECEIPT (RCP) ต่อจากเลข INVOICE
   ข้อมูลทั้งหมดจาก njacc_sub925_list (อ่านอย่างเดียว · จับคู่ด้วยรหัสที่บันทึกไว้จริง · ค้นหา / กรอง / แบ่งหน้า / ยอดรวม ที่ Server ครบทุกหน้า)
   เลขใบเสร็จ = ลิงก์เปิดรายการในใบเสร็จ (RPC รายการเดิมของแต่ละชนิด) · EXPORT EXCEL = ตามตัวกรอง หรือเฉพาะรายการที่ติ๊กเลือก
   ไม่มีปุ่มแก้ไข / ออกใบเสร็จ / ย้อนรายการ — ไม่เรียก RPC ที่เขียนข้อมูล · ใช้ร่วมกันทั้ง FINANCE → RECEIPT และ FINANCE → ADVANCE (ระบบใหม่ / ระบบเก่า) ═══ */
const K925 = { ADV: "njacc_radv811_items", RCP: "njacc_rcp811_items", XADV: "njacc_radv836_items", XLS: "njacc_rcp835_items" };
const SY925 = { new: "ระบบใหม่ (ACCOUNTING)", xls: "ระบบเก่า (UPLOAD EXCEL)" };
function CO925(menu, sys) {
  const T = (l, k) => ({ l, k, t: "t" }), DD = (l, k) => ({ l, k, t: "d" }), NM = (l, k) => ({ l, k, t: "n" });
  const A = { l: "Receipt (ADV)", k: "adv", t: "a" }, R = { l: "RECEIPT (RCP)", k: "rcp", t: "r" };
  if (menu === "RECEIPT") return [{ l: "INVOICE NJ", k: "invoice_no", t: "i" }, A, R, DD("DATE", "invoice_date"), T("ลูกค้า", "customer_name"), T("บริษัท INVOICE", "company_invoice"),
    T("Customer Job No.", "customer_job_no"), T("เลขใบขนสินค้า", "customs_declaration_no"), T("Invoice ต้นทาง (Source)", "source_invoice_no"), T("House B/L No.", "house_bl_no"), T("Master B/L No.", "master_bl_no"),
    NM("Service charge", "service_amount"), NM("Advance", "advance_amount"), NM("VAT 7%", "vat_amount"), NM("Amount", "subtotal"), NM("WHT 3%", "wht_amount"), NM("Total Amount", "net_payable"),
    T("ชื่อ USER", "user_name"), T("Billing Note no.", "billing_note_no"), T("Case", "case_no")];
  if (sys === "xls") return [{ l: "INVOICE ADV ระบบเก่า", k: "invoice_no", t: "i" }, A, R, DD("Date invoice", "invoice_date"), T("ลูกค้า", "customer_name"), T("บริษัท INVOICE", "company_invoice"),
    T("Customer Job No.", "customer_job_no"), T("Invoice No. *", "source_invoice_no"), NM("ยอด ADVANCE", "advance_amount"), NM("ยอดรวมสำหรับตรวจสอบ", "total_check"), T("Billing Note no.", "billing_note_no"), T("CASE", "case_no")];
  return [{ l: "INVOICE ADV", k: "invoice_no", t: "i" }, A, R, DD("Date invoice", "invoice_date"), T("Job No.", "job_no"), T("BILLING NOTE NO.", "billing_note_no"), T("ลูกค้า", "customer_name"),
    T("เลขใบขนสินค้า", "customs_declaration_no"), T("Invoice ต้นทาง (Source)", "source_invoice_no"), T("House B/L No.", "house_bl_no"), T("Master B/L No.", "master_bl_no"), T("Customer Job No.", "customer_job_no"),
    DD("Date", "job_date"), NM("Advance", "advance_amount"), NM("Total", "total_amount")];
}
function ST925() {
  if (document.getElementById("st925")) return;
  let s = document.createElement("style"); s.id = "st925";
  s.textContent = [
    ".s925 .fbar{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end}",
    ".s925 .fl925{display:flex;flex-direction:column;gap:2px;font-size:12px;font-weight:700;color:#334155}",
    ".s925 .fl925 .inp,.s925 .fl925 .sel{min-width:118px;height:36px;font-weight:400}.s925 .fl925-q .inp{min-width:250px}.s925 .fl925-s .sel{min-width:150px;max-width:210px}",
    ".s925 .fbar .btn{height:36px;white-space:nowrap}.s925 .act925{display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end}",
    ".sum925{display:flex;flex-wrap:wrap;gap:6px 24px;align-items:center;margin:10px 0 0;padding:9px 14px;background:#f1f5f9;border-radius:10px;font-size:13px;color:#334155}",
    ".sum925 b{color:#0f172a;font-size:15px;font-variant-numeric:tabular-nums}.sum925 .sl925{margin-left:auto;display:flex;gap:8px;align-items:center;color:#1D4ED8;font-weight:700}",
    ".t925 th,.t925 td{white-space:nowrap}.t925 td.el925{max-width:190px;overflow:hidden;text-overflow:ellipsis}",
    ".t925 th.ha925{background:#EDE9FE!important;color:#5B21B6!important}.t925 th.hr925{background:#DBEAFE!important;color:#1E40AF!important}",
    ".t925 td.ca925{background:#FAF5FF}.t925 td.cr925{background:#EFF6FF}.t925 td.r{font-variant-numeric:tabular-nums}",
    ".t925 .iv925{font-weight:700;color:#0f2a4d}",
    ".lk925{display:inline;background:none;border:0;padding:0;margin:0;font:inherit;font-weight:700;text-decoration:underline;cursor:pointer}.lk925.a{color:#7C3AED}.lk925.r{color:#1D4ED8}.lk925:hover{opacity:.75}",
    ".s925 .fbar .act925 .btn.btn-o[data-rs925]{background:#fff!important;color:#334155!important;border:1px solid #cbd5e1!important}",
    ".n925{display:inline-block;margin-left:6px;padding:0 7px;border-radius:999px;background:rgba(15,42,77,.12);font-size:11.5px;font-weight:700;line-height:18px}.n925:empty{display:none}",
    ".d925 .cb925{display:grid;grid-template-columns:max-content 1fr max-content 1fr;gap:4px 14px;margin:0 0 10px;font-size:13px}.d925 .cb925 span{color:#64748b}.d925 td,.d925 th{white-space:nowrap}"
  ].join("");
  document.head.appendChild(s);
}
function PF925(st, ex) {
  return Object.assign({ menu: st.menu, sys: st.sys, company_group: "NJ", q: st.q || null, from: st.from || null, to: st.to || null,
    customers: st.customer ? [st.customer] : [], companies: st.company ? [st.company] : [], invoice_no: st.invoice_no || null, cjob: st.cjob || null }, ex || {});
}
function RL925(a, cls) {   /* เลขใบเสร็จ (ลิงก์) — หลายใบ = แสดงครบในช่องเดียว · ไม่มี = - */
  return Array.isArray(a) && a.length ? a.map((z) => `<button type="button" class="lk925 ${cls}" data-rc925="${n(z.id)}" data-k925="${n(z.k)}" title="เปิดรายการในใบเสร็จ ${n(z.no)}">${n(z.no)}</button>`).join(", ") : "-";
}
function RW925(st, r, i) {
  let no = (st.page - 1) * st.size + i + 1;
  return `<tr data-id925="${n(r.id)}"><td class="center"><input type="checkbox" class="cb925" data-cb925="${n(r.id)}"${st.sel.has(String(r.id)) ? " checked" : ""} aria-label="เลือก ${n(r.invoice_no)}"></td><td class="center">${no}</td>`
    + st.cols.map((c) => {
      let v = r[c.k];
      if (c.t === "i") return `<td class="iv925">${n(v || "-")}</td>`;
      if (c.t === "a") return `<td class="ca925">${RL925(r.adv, "a")}</td>`;
      if (c.t === "r") return `<td class="cr925">${RL925(r.rcp, "r")}</td>`;
      if (c.t === "d") return `<td>${D(v) || "-"}</td>`;
      if (c.t === "n") return `<td class="r">${v == null || v === "" ? "-" : M(v)}</td>`;
      let x = TX(v); return `<td class="el925" title="${n(x)}">${n(x || "-")}</td>`;
    }).join("") + "</tr>";
}
function SM925(host) {
  let st = host.__s925, r = st.last || {}, sm = r.sum || {}, el = host.querySelector("[data-sum925]"); if (!el) return;
  let amt = st.menu === "RECEIPT" ? sm.total : sm.advance, k = st.sel.size;
  el.innerHTML = `<span>รายการย่อยชำระ: <b>${N(r.total || 0)}</b> รายการ</span><span>ใบเสร็จ RCP <b>${N(r.rcp_n || 0)}</b> ใบ</span><span>ใบเสร็จ ADV <b>${N(r.adv_n || 0)}</b> ใบ</span><span>ยอดรวม <b>${M(amt || 0)}</b></span>`
    + (k ? `<span class="sl925">เลือกแล้ว ${N(k)} รายการ<button type="button" class="btn btn-sm btn-o" data-clr925>ล้างรายการที่เลือก</button></span>` : "");
  let all = host.querySelector("[data-all925]"), cbs = [...host.querySelectorAll(".cb925")];
  if (all) { let on = cbs.filter((x) => x.checked).length; all.checked = cbs.length > 0 && on === cbs.length; all.indeterminate = on > 0 && on < cbs.length; }
}
async function LD925(host, keep) {
  let st = host.__s925; if (!st) return; let seq = ++st.seq, tb = host.querySelector("[data-tb925]"), nc = st.cols.length + 2;
  keep || (tb.innerHTML = `<tr><td colspan="${nc}" class="load-row"><div class="spin"></div></td></tr>`);
  try {
    let r = await RPC("njacc_sub925_list", { p: PF925(st, { page: st.page, size: st.size }) });
    if (seq !== st.seq || !host.isConnected) return;
    st.last = r; st.rows = r.rows || [];
    tb.innerHTML = st.rows.length ? st.rows.map((x, i) => RW925(st, x, i)).join("") : `<tr><td colspan="${nc}" class="empty">ไม่พบรายการ INVOICE ที่ออกใบเสร็จแล้วตามเงื่อนไข</td></tr>`;
    let o = r.opts || {};
    [["customer", o.customers, "ลูกค้าทั้งหมด"], ["company", o.companies, "บริษัททั้งหมด"]].forEach(([k, a, all]) => {
      let s = host.querySelector(`[data-s925="${k}"]`); if (!s) return;
      let L = Array.isArray(a) ? a.slice() : []; st[k] && !L.includes(st[k]) && L.unshift(st[k]);
      s.innerHTML = `<option value="">${all}</option>` + L.map((v) => `<option value="${n(v)}"${v === st[k] ? " selected" : ""}>${n(v)}</option>`).join("");
    });
    PGN(host.querySelector("[data-pg925]"), { page: st.page, size: st.size, total: r.total || 0 }, ({ page: a, size: z }) => { st.page = a; st.size = z; LD925(host); }, { lp: !0 });
    SM925(host);
    try { st.onCount && st.onCount(Number(r.total || 0)); } catch (e) {}
  } catch (e) {
    if (seq !== st.seq || !host.isConnected) return;
    tb.innerHTML = `<tr><td colspan="${nc}" class="empty">โหลดรายการย่อยชำระไม่สำเร็จ — ${n(RE836(e))}</td></tr>`;
  }
}
async function DT925(kind, id) {   /* รายการในใบเสร็จ (อ่านอย่างเดียว) — RPC รายการเดิมของใบเสร็จชนิดนั้น */
  let fn = K925[kind]; if (!fn || !id) return;
  try {
    let d = await RPC(fn, { p_id: id }), it = (d.items || []).filter((z) => z.active !== !1), adv = kind === "ADV" || kind === "XADV";
    let body = `<div class="u836 d925"><div class="cb925"><span>เลขที่ใบเสร็จ</span><b>${n(d.receipt_no)}</b><span>วันที่ออก</span><b>${D(d.receipt_date) || "-"}</b>`
      + `<span>Customer</span><b>${n(d.customer_name || "-")}</b><span>ประเภท</span><b>${adv ? "Receipt (ADV)" : "RECEIPT (RCP)"} · ${kind === "XADV" || kind === "XLS" ? SY925.xls : SY925.new}</b></div>`
      + `<div class="tbl-wrap"><table><thead><tr><th>ลำดับ</th><th>INVOICE</th><th>Date invoice</th><th>ลูกค้า</th><th class="r">${adv ? "Advance" : "Payment Received"}</th></tr></thead><tbody>`
      + it.map((z, j) => `<tr><td>${j + 1}</td><td>${n(z.invoice_no || "-")}</td><td>${D(z.invoice_date) || "-"}</td><td>${n(z.customer_name || "-")}</td><td class="r">${M(z.amount)}</td></tr>`).join("")
      + `</tbody><tfoot><tr><td colspan="4" class="r"><b>ยอดรวม (${N(it.length)} INVOICE)</b></td><td class="r"><b>${M(d.total)}</b></td></tr></tfoot></table></div></div>`;
    let f = document.createElement("div"); f.innerHTML = '<button class="btn btn-o" data-close>ปิด</button>';
    MODAL({ title: (adv ? "Receipt (ADV) " : "RECEIPT (RCP) ") + (d.receipt_no || "") + " — รายการ INVOICE ในใบเสร็จ", body, footer: f, wide: !0 });
  } catch (e) { TOAST("เปิดรายการในใบเสร็จไม่สำเร็จ — " + RE836(e), "err"); }
}
async function XP925(host, b) {   /* EXPORT EXCEL : ติ๊กเลือก = เฉพาะรายการนั้น · ไม่ติ๊ก = ตามผลการค้นหาทั้งหมด (ครบทุกหน้า) */
  let st = host.__s925; if (!st || b.disabled) return; b.disabled = !0; let lb = b.textContent; b.textContent = "กำลังส่งออก…";
  try {
    let ids = [...st.sel.keys()];
    let r = await RPC("njacc_sub925_list", { p: PF925(st, ids.length ? { ids, all: !0, q: null, from: null, to: null, customers: [], companies: [], invoice_no: null, cjob: null } : { all: !0 }) });
    let rows = r.rows || []; if (!rows.length) { TOAST("ไม่มีรายการให้ส่งออก", "err"); return; }
    let XJ = await XJS925(), wb = new XJ.Workbook(), ws = wb.addWorksheet("รายการย่อยชำระ", { views: [{ state: "frozen", xSplit: 2, ySplit: 4 }] });
    let C = st.cols, NC = C.length + 1, thin = { style: "thin", color: { argb: "FFCBD5E1" } }, bd = { top: thin, left: thin, bottom: thin, right: thin };
    let ttl = "FINANCE — " + st.menu + " · รายการย่อยชำระ · " + SY925[st.sys];
    let flt = ids.length ? "เฉพาะรายการที่เลือก " + ids.length + " รายการ"
      : ([st.q && "ค้นหา: " + st.q, st.from && "ตั้งแต่ " + D(st.from), st.to && "ถึง " + D(st.to), st.customer && "ลูกค้า: " + st.customer, st.company && "บริษัท: " + st.company, st.invoice_no && "INVOICE NO.: " + st.invoice_no, st.cjob && "Customer Job No.: " + st.cjob].filter(Boolean).join(" · ") || "ทั้งหมด (ไม่มีตัวกรอง)");
    ws.addRow([ttl]); ws.addRow(["ตัวกรอง : " + flt]); ws.addRow(["จำนวน " + rows.length + " INVOICE · ใบเสร็จ RCP " + (r.rcp_n || 0) + " ใบ · ใบเสร็จ ADV " + (r.adv_n || 0) + " ใบ · ส่งออกเมื่อ " + new Date().toLocaleString("th-TH")]);
    [1, 2, 3].forEach((i) => ws.mergeCells(i, 1, i, NC)); ws.getRow(1).font = { bold: !0, size: 14, color: { argb: "FF0F2A4D" } }; ws.getRow(2).font = { color: { argb: "FF475569" } }; ws.getRow(3).font = { color: { argb: "FF475569" } };
    let hr = ws.addRow(["#"].concat(C.map((c) => c.l))); hr.height = 24;
    hr.eachCell((cell, ci) => { let c = C[ci - 2], fill = c && c.t === "a" ? "FFEDE9FE" : c && c.t === "r" ? "FFDBEAFE" : "FF0F2A4D", fg = c && c.t === "a" ? "FF5B21B6" : c && c.t === "r" ? "FF1E40AF" : "FFFFFFFF";
      cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: fill } }; cell.font = { bold: !0, color: { argb: fg } }; cell.alignment = { vertical: "middle", horizontal: "center", wrapText: !0 }; cell.border = bd; });
    let tot = {}, jn = (a) => (Array.isArray(a) && a.length ? a.map((z) => z.no).join(", ") : "-");
    rows.forEach((x, i) => {
      let row = ws.addRow([i + 1].concat(C.map((c) => c.t === "a" ? jn(x.adv) : c.t === "r" ? jn(x.rcp) : c.t === "d" ? (D(x[c.k]) || "") : c.t === "n" ? (x[c.k] == null || x[c.k] === "" ? null : Number(x[c.k])) : TX(x[c.k]))));
      C.forEach((c) => { c.t === "n" && x[c.k] != null && x[c.k] !== "" && (tot[c.k] = Math.round(((tot[c.k] || 0) + Number(x[c.k])) * 100) / 100); });
      row.eachCell({ includeEmpty: !0 }, (cell, ci) => { let c = C[ci - 2]; cell.border = bd; cell.alignment = { vertical: "middle", horizontal: c && c.t === "n" ? "right" : ci === 1 || (c && c.t === "d") ? "center" : "left" };
        c && c.t === "n" && (cell.numFmt = "#,##0.00"); c && c.t === "a" && (cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFFAF5FF" } }); c && c.t === "r" && (cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFEFF6FF" } }); });
    });
    let fr = ws.addRow(["รวม " + rows.length + " INVOICE"].concat(C.map((c) => (c.t === "n" ? (tot[c.k] == null ? null : tot[c.k]) : ""))));
    fr.eachCell({ includeEmpty: !0 }, (cell, ci) => { let c = C[ci - 2]; cell.border = bd; cell.font = { bold: !0 }; cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF1F5F9" } };
      c && c.t === "n" && (cell.numFmt = "#,##0.00", cell.alignment = { horizontal: "right" }); });
    ws.getColumn(1).width = 7; C.forEach((c, i) => { ws.getColumn(i + 2).width = c.t === "n" ? 16 : c.t === "d" ? 13 : c.t === "a" || c.t === "r" || c.t === "i" ? 22 : 24; });
    let buf = await wb.xlsx.writeBuffer(), a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([buf], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
    a.download = "FINANCE_" + st.menu + "_SUBPAY_" + (st.sys === "xls" ? "UPLOAD_EXCEL" : "ACCOUNTING") + "_" + TD() + ".xlsx";
    document.body.appendChild(a); a.click(); setTimeout(() => { try { URL.revokeObjectURL(a.href); a.remove(); } catch (e) {} }, 2000);
    TOAST("ส่งออก Excel " + rows.length.toLocaleString("th-TH") + " INVOICE แล้ว", "ok");
  } catch (e) { TOAST("ส่งออก Excel ไม่สำเร็จ — " + RE836(e), "err"); }
  finally { b.disabled = !1; b.textContent = lb; }
}
export function sub925(host, opt) {
  if (!host) return; ST925(); try { ST836(); } catch (e) {}
  let o = opt || {}, menu = o.menu === "ADVANCE" ? "ADVANCE" : "RECEIPT", sys = o.sys === "xls" ? "xls" : "new", cur = host.__s925;
  if (cur && !o.reset && cur.menu === menu && cur.sys === sys && host.querySelector("[data-tb925]")) { cur.onCount = o.onCount || cur.onCount; return; }   /* แผงเดิมยังอยู่ (เช่น Realtime โหลดซ้ำ) = คงตัวกรอง / หน้า / รายการที่เลือก */
  let st = host.__s925 = { menu, sys, cols: CO925(menu, sys), q: "", from: "", to: "", customer: "", company: "", invoice_no: "", cjob: "", page: 1, size: 20, sel: new Map(), seq: (cur && cur.seq) || 0, rows: [], last: null, onCount: o.onCount || null };
  host.classList.remove("hd836", "hd811");
  host.innerHTML = `<div class="ch-panel p836-in s925" data-menu925="${menu}" data-sys925="${sys}"><div class="fbar">`
    + `<label class="fl925 fl925-q"><span>ค้นหาทั่วไป</span><input class="inp" data-s925="q" placeholder="เลขใบเสร็จ / INVOICE / JOB / ลูกค้า / บริษัท / Customer Job No. / วันที่" autocomplete="off"></label>`
    + `<label class="fl925"><span>วันที่เริ่มต้น</span><input class="inp" type="date" data-s925="from"></label>`
    + `<label class="fl925"><span>วันที่สิ้นสุด</span><input class="inp" type="date" data-s925="to"></label>`
    + `<label class="fl925 fl925-s"><span>ค้นหาลูกค้า</span><select class="sel" data-s925="customer"><option value="">ลูกค้าทั้งหมด</option></select></label>`
    + `<label class="fl925 fl925-s"><span>ค้นหาบริษัท</span><select class="sel" data-s925="company"><option value="">บริษัททั้งหมด</option></select></label>`
    + `<label class="fl925"><span>INVOICE NO.</span><input class="inp" data-s925="invoice_no" placeholder="INVOICE NO." autocomplete="off"></label>`
    + `<label class="fl925"><span>Customer Job No.</span><input class="inp" data-s925="cjob" placeholder="Customer Job No." autocomplete="off"></label>`
    + `<div class="act925"><button type="button" class="btn btn-p btn-sm" data-go925>ค้นหา</button><button type="button" class="btn btn-o btn-sm" data-rs925>ล้างตัวกรอง</button>`
    + `<button type="button" class="btn btn-sm rf881" data-rf925 title="โหลดข้อมูลล่าสุดจากฐานข้อมูล (คงตัวกรอง / หน้า เดิม)">⟳ รีเฟรช</button><button type="button" class="btn btn-sm xl734" data-xl925>⬇ EXPORT EXCEL</button></div></div>`
    + `<div class="sum925" data-sum925></div><div class="card mt-2" data-pg925></div>`
    + `<div class="tbl-wrap lp-scroll"><table class="tbl t836 t925"><thead><tr><th class="center"><input type="checkbox" data-all925 aria-label="เลือกทั้งหน้า"></th><th class="center">#</th>`
    + st.cols.map((c) => `<th class="${c.t === "a" ? "ha925" : c.t === "r" ? "hr925" : c.t === "n" ? "r" : ""}">${n(c.l)}</th>`).join("")
    + `</tr></thead><tbody data-tb925></tbody></table></div></div>`;
  let rd = () => { host.querySelectorAll("[data-s925]").forEach((e) => { st[e.dataset.s925] = String(e.value || "").trim(); }); }, go = () => { rd(); st.page = 1; LD925(host); };
  host.onclick = (ev) => {
    let b = ev.target.closest && ev.target.closest("[data-go925],[data-rs925],[data-rf925],[data-xl925],[data-clr925],[data-rc925]"); if (!b || !host.contains(b)) return;
    ev.preventDefault();
    if (b.hasAttribute("data-go925")) go();
    else if (b.hasAttribute("data-rs925")) { host.querySelectorAll("[data-s925]").forEach((e) => { e.value = ""; }); st.sel.clear(); go(); }
    else if (b.hasAttribute("data-rf925")) LD925(host);
    else if (b.hasAttribute("data-xl925")) XP925(host, b);
    else if (b.hasAttribute("data-clr925")) { st.sel.clear(); host.querySelectorAll(".cb925").forEach((x) => { x.checked = !1; }); SM925(host); }
    else if (b.dataset.rc925) DT925(b.dataset.k925, b.dataset.rc925);
  };
  host.onchange = (ev) => {
    let e = ev.target; if (!e || !host.contains(e)) return;
    if (e.hasAttribute && e.hasAttribute("data-all925")) { host.querySelectorAll(".cb925").forEach((x) => { x.checked = e.checked; let r = st.rows.find((z) => String(z.id) === x.dataset.cb925); e.checked ? r && st.sel.set(String(r.id), r) : st.sel.delete(x.dataset.cb925); }); SM925(host); return; }
    if (e.classList && e.classList.contains("cb925")) { let r = st.rows.find((z) => String(z.id) === e.dataset.cb925); e.checked ? r && st.sel.set(String(r.id), r) : st.sel.delete(e.dataset.cb925); SM925(host); return; }
    if (e.dataset && e.dataset.s925 && (e.tagName === "SELECT" || e.type === "date")) go();
  };
  host.onkeydown = (ev) => { ev.key === "Enter" && ev.target && ev.target.dataset && ev.target.dataset.s925 && (ev.preventDefault(), go()); };
  return LD925(host);
}
/* ═══ V.1006 · V.1007 · V.1025 : EXCEL SOA DSV — FINANCE → ADVANCE ระบบเก่า (UPLOAD EXCEL · รอรับชำระ)
   V.1025 : กดแล้วดาวน์โหลดทันที (ไม่มี Popup) — ทุกหน้าตามคำค้น / ตัวกรองปัจจุบัน (ชุดเดียวกับ EXPORT EXCEL เดิม) · ไฟล์เดียว · มีคอลัมน์ บริษัท + ลูกค้า · อ่านอย่างเดียว ═══ */
async function XD1006L(b) {
  if (b.disabled) return; b.disabled = !0; let lb = b.textContent; b.textContent = "กำลังสร้าง EXCEL SOA DSV…";
  try {
    let rows = [], pg = 1, t = 0;
    do { let r = await RPC("njacc_ax836_pending", { p: Object.assign(filt(), { page: pg, size: 500 }) }); rows = rows.concat(r.rows || []); t = r.total || 0; pg++; } while (rows.length < t && pg < 400);
    let m = await import("./soa-export-IJ44BMZQ.js"), r = await m.exportSoaDsv1025({ kind: "ADV_XLS", rows: rows });
    TOAST(m.soaDsvMsg1025(r), "ok");
  } catch (e) { TOAST(String((e && e.message) || e), "err"); }
  finally { b.disabled = !1; b.textContent = lb; }
}
/* ═══ V.1029 : SOA KN — FINANCE → ADVANCE ระบบเก่า (UPLOAD EXCEL · รอรับชำระ) · กดแล้วดาวน์โหลดทันที — ทุกหน้าตามคำค้น / ตัวกรองปัจจุบัน · แยกอิสระจาก EXCEL SOA DSV · อ่านอย่างเดียว ═══ */
async function XD1029L(b) {
  if (b.disabled) return; b.disabled = !0; let lb = b.textContent; b.textContent = "กำลังสร้าง SOA KN…";
  try {
    let rows = [], pg = 1, t = 0;
    do { let r = await RPC("njacc_ax836_pending", { p: Object.assign(filt(), { page: pg, size: 500 }) }); rows = rows.concat(r.rows || []); t = r.total || 0; pg++; } while (rows.length < t && pg < 400);
    let m = await import("./soa-export-IJ44BMZQ.js"), r = await m.exportSoaKn1029({ kind: "ADV_XLS", rows: rows });
    TOAST(m.soaKnMsg1029(r), "ok");
  } catch (e) { TOAST(String((e && e.message) || e), "err"); }
  finally { b.disabled = !1; b.textContent = lb; }
}
/* ═══ V.1030 (local1030) · FINANCE → ADVANCE (ระบบเก่า) : ปุ่ม EXPORT EXCEL เดิม (รูปแบบเดิมทุกอย่าง) คลิกแล้วแสดง Dropdown ใต้ปุ่ม 3 เมนู — EXPORT EXCEL · EXCEL SOA DSV · SOA KN
   ปุ่ม EXCEL SOA DSV / SOA KN ไม่แสดงด้านนอก (ยังอยู่ในหน้าแบบซ่อน) — แต่ละเมนูเรียกการทำงานเดิมของปุ่มนั้นโดยตรง จึงแยกอิสระและได้ไฟล์รูปแบบเดิมของแต่ละประเภท ═══ */
/* ═══ V.1045 (local1045) : SOA MAERSK — FINANCE → ADVANCE ระบบเก่า (UPLOAD EXCEL · รอรับชำระ) · กดแล้วดาวน์โหลดทันที — ทุกหน้าตามคำค้น / ตัวกรองปัจจุบัน เฉพาะลูกค้า Maersk
   แบบฟอร์ม SOA_WK9 เดียวกับ FINANCE → RECEIPT · แยกอิสระจาก EXCEL SOA DSV / SOA KN · อ่านอย่างเดียว ═══ */
async function XD1045L(b) {
  if (b.disabled) return; b.disabled = !0; let lb = b.textContent; b.textContent = "กำลังสร้าง SOA MAERSK…";
  try {
    let rows = [], pg = 1, t = 0;
    do { let r = await RPC("njacc_ax836_pending", { p: Object.assign(filt(), { page: pg, size: 500 }) }); rows = rows.concat(r.rows || []); t = r.total || 0; pg++; } while (rows.length < t && pg < 400);
    let m = await import("./soa-export-IJ44BMZQ.js"), r = await m.exportSoaMaersk1045({ kind: "ADV_XLS", rows: rows });
    TOAST(m.soaMaerskMsg1045(r), "ok");
  } catch (e) { let s = String((e && e.message) || e); TOAST(s.slice(0, 1) === "❌" ? s : "SOA MAERSK ไม่สำเร็จ — " + s, "err"); }
  finally { b.disabled = !1; b.textContent = lb; }
}
(function () {
  if (typeof document === "undefined" || window.__dd1030l) return; window.__dd1030l = 1;
  var MAIN = 'button[data-xl836]', ITEMS = [["EXPORT EXCEL", null], ["EXCEL SOA DSV", 'button[data-dsv1006]'], ["SOA KN", 'button[data-kn1029]'], ["SOA MAERSK", 'button[data-mk1045]']/* V.1045 */], menu = null, owner = null;
  var st = document.createElement("style"); st.textContent = 'button[data-dsv1006],button[data-kn1029],button[data-mk1045]{display:none!important}.dd1030{position:fixed;z-index:9999;min-width:190px;background:#fff;border:1px solid #cbd5e1;border-radius:8px;box-shadow:0 8px 24px rgba(15,23,42,.18);padding:4px;font-family:inherit}.dd1030 button{display:block;width:100%;text-align:left;border:0;background:transparent;padding:8px 12px;border-radius:6px;font:inherit;font-size:13px;font-weight:600;color:#14532d;cursor:pointer;white-space:nowrap}.dd1030 button:hover,.dd1030 button:focus{background:#dcfce7;outline:0}'; document.head.appendChild(st);
  function close() { menu && menu.remove(); menu = null; owner = null; }
  function open(btn) {
    close(); owner = btn; menu = document.createElement("div"); menu.className = "dd1030"; menu.setAttribute("role", "menu");
    var root = btn.parentNode;
    ITEMS.forEach(function (it) {
      var b = document.createElement("button"); b.type = "button"; b.setAttribute("role", "menuitem"); b.textContent = it[0];
      b.onclick = function (ev) {
        ev.stopPropagation(); close();
        var tg = it[1] ? (root.querySelector(it[1]) || document.querySelector(it[1])) : btn; if (!tg || tg.disabled) return;
        if (!it[1]) { btn.__dd1030 = 1; try { btn.click(); } finally { btn.__dd1030 = 0; } return; }   /* EXPORT EXCEL เดิม */
        tg.click();   /* การทำงานเดิมของปุ่มนั้น */
        var tk = setInterval(function () { if (!tg.isConnected || !tg.disabled) { clearInterval(tk); btn.isConnected && (btn.disabled = !1); } else btn.disabled = !0; }, 150);   /* ระหว่างสร้างไฟล์ : ปุ่มหลักกดซ้ำไม่ได้ */
      };
      menu.appendChild(b);
    });
    document.body.appendChild(menu);
    var r = btn.getBoundingClientRect(), w = menu.offsetWidth; menu.style.top = Math.round(r.bottom + 4) + "px"; menu.style.left = Math.round(Math.max(8, Math.min(r.left, window.innerWidth - w - 8))) + "px";
  }
  document.addEventListener("click", function (ev) {
    var t = ev.target, btn = t && t.closest ? t.closest(MAIN) : null;
    if (menu && menu.contains(t)) return;
    if (!btn) { close(); return; }
    if (btn.__dd1030) return;   /* เมนู EXPORT EXCEL → ปล่อยให้การทำงานเดิมของปุ่มทำต่อ */
    ev.preventDefault(); ev.stopImmediatePropagation(); ev.stopPropagation();
    if (btn.disabled) return;
    menu && owner === btn ? close() : open(btn);
  }, !0);
  document.addEventListener("keydown", function (ev) { ev.key === "Escape" && close(); });
  window.addEventListener("resize", close); window.addEventListener("scroll", close, !0); window.addEventListener("hashchange", close);
})();

/* ═══ V.1054 · FINANCE → ADVANCE → รอรับชำระ : หน้าต่าง 📋 PASTE — วางเลข INVOICE ADV หลายรายการ (ใช้ร่วม ระบบใหม่ / ระบบเก่า แยกตามแท็บที่เปิด)
   หน้าตาเดียวกับ PASTE ของ FINANCE — RECEIPT (V.969 · ชุด CSS เดียวกัน) · รองรับ COPY จาก Excel / Enter / Tab / Comma · ตัดช่องว่าง + เลขซ้ำ · สูงสุด 3,000 เลขต่อครั้ง
   V.1055 : ไม่จำกัดจำนวน · วางแล้วค้นหา + ติ๊กทันที · Progress % · ล้มเหลวทำต่อจากจุดเดิมได้ · ค้นหาทุกหน้า (ครั้งละ 6 หน้าพร้อมกัน · หยุดเมื่อพบครบ) · จับคู่ตรงทั้งเลข (ไม่สนตัวพิมพ์) · เลือกด้วยเงื่อนไข Checkbox เดิมของแต่ละระบบ · ไม่เลือกซ้ำ ไม่ล้างรายการเดิม
   ไม่ออกเอกสาร · ไม่เปลี่ยนสถานะ — แค่ติ๊ก Checkbox ให้ แล้วผู้ใช้กด ADVANCE PDF ตามขั้นตอนเดิม ═══ */
/* V.1055 : ไม่จำกัดจำนวนเลขต่อครั้ง (เดิม 3,000) */
function ST1054() {
  if (!document.getElementById("st1054-css")) { let s = document.createElement("style"); s.id = "st1054-css";
    s.textContent = ".btn.pst1054-btn{background:#DC2626!important;border:1px solid #DC2626!important;color:#fff!important;font-weight:700;white-space:nowrap;flex:0 0 auto}.btn.pst1054-btn:hover{background:#B91C1C!important;border-color:#B91C1C!important}.btn.pst1054-btn[hidden]{display:none!important}"
      + ".sm969 span.o1054{border-color:#FDBA74;background:#FFF7ED;color:#9A3412}.sm969 span.m1054{border-color:#93C5FD;background:#EFF6FF;color:#1E3A8A}"
      + ".pb1055{height:8px;border-radius:999px;background:#E2E8F0;overflow:hidden;margin:10px 0 0}.pb1055>i{display:block;height:100%;width:0;background:#DC2626;transition:width .15s linear}.pb1055[hidden]{display:none}"
      + "@media (max-width:640px){.ov969{padding:8px}.bx969 textarea{min-height:140px}.bx969 .ft .btn{flex:1 1 auto}}";
    document.head.appendChild(s); }
  if (document.getElementById("st969-css")) return;   /* ชุดเดียวกับ ST969 ของ FINANCE — RECEIPT ทุกตัวอักษร (หน้านั้นยังไม่ถูกโหลด = ใส่ให้ · โหลดแล้ว = ใช้ของเดิม) */
  let s = document.createElement("style"); s.id = "st969-css";
  s.textContent = ".btn.rcp969-btn{background:#DC2626!important;border:1px solid #DC2626!important;color:#fff!important;font-weight:700}"
    + ".btn.rcp969-btn:hover{background:#B91C1C!important;border-color:#B91C1C!important}"
    + ".ov969{position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:18px}"
    + ".bx969{background:#fff;border-radius:14px;width:min(760px,100%);max-height:min(88vh,860px);display:flex;flex-direction:column;box-shadow:0 18px 50px rgba(15,23,42,.3)}"
    + ".bx969 .hd{display:flex;align-items:center;gap:10px;padding:14px 18px;border-bottom:1px solid #E2E8F0;font-weight:700;font-size:16px;color:#0F172A}"
    + ".bx969 .bd{padding:14px 18px;overflow:auto;flex:1 1 auto}"
    + ".bx969 .ft{display:flex;gap:8px;align-items:center;padding:12px 18px;border-top:1px solid #E2E8F0;flex-wrap:wrap}"
    + ".bx969 textarea{width:100%;min-height:190px;box-sizing:border-box;border:1px solid #CBD5E1;border-radius:10px;padding:10px 12px;font:13px/1.6 ui-monospace,Menlo,Consolas,monospace;resize:vertical}"
    + ".n969{font-size:12.5px;color:#64748B;line-height:1.6;margin:6px 0 0}"
    + ".sm969{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0 0}"
    + ".sm969 span{border:1px solid #E2E8F0;border-radius:999px;padding:5px 12px;font-size:13px;font-weight:600;background:#F8FAFC;color:#334155}"
    + ".sm969 span.g{border-color:#86EFAC;background:#F0FDF4;color:#166534}.sm969 span.d{border-color:#FCA5A5;background:#FEF2F2;color:#991B1B}"
    + ".sm969 span.w{border-color:#FCD34D;background:#FFFBEB;color:#92400E}"
    + ".ls969{margin:12px 0 0}.ls969 h4{margin:0 0 5px;font-size:13px;font-weight:700;color:#334155}"
    + ".ls969 textarea{min-height:88px;background:#F8FAFC}"
    + ".pg969{font-size:13px;color:#475569;font-weight:600}";
  document.head.appendChild(s);
}
export function PK1054(raw) {   /* แยกเลข : Enter / Tab / Comma / ช่องว่าง · ตัดช่องว่างเกิน · ตัดซ้ำ (ไม่สนตัวพิมพ์) — กติกาเดียวกับ PK969 + นับเลขที่วางซ้ำ */
  let out = [], seen = new Set(), dup = [], raw_n = 0;
  String(raw || "").split(/[\r\n\t,;]+|\s{2,}/).forEach((p) => {
    String(p).trim().split(/\s+/).forEach((w) => {
      let v = w.trim(); if (!v) return; raw_n++;
      let k = v.toUpperCase(); if (seen.has(k)) { dup.push(v); return; }
      seen.add(k); out.push(v);
    });
  });
  return { list: out, raw: raw_n, dup: dup };
}

async function RUN1054(o, nos, prog, S) {   /* V.1055 : S = สถานะการอ่าน (หน้าที่อ่านแล้ว / รายการที่พบ) — ล้มเหลวกลางทาง เรียกซ้ำด้วย S เดิม = ทำต่อจากจุดเดิม ไม่อ่านหน้าที่สำเร็จแล้วซ้ำ */
  let want = new Map(); nos.forEach((v) => want.set(v.toUpperCase(), v));
  let sz = o.size || 100, CC = 6;
  S.hit || (S.hit = new Map(), S.ids = new Set(), S.uq = new Set(), S.pg = new Set(), S.total = 0, S.seen = 0, S.last = 0);
  let hit = S.hit;
  let take = (pg, r) => { if (S.pg.has(pg)) return; S.pg.add(pg); let rows = (r && r.rows) || []; S.seen += rows.length;
    rows.forEach((x) => { let no = String(o.noOf(x) || "").trim().toUpperCase(), id = String(o.idOf(x) || ""); id && S.uq.add(id); if (!no || !want.has(no)) return; if (id && S.ids.has(id)) return; id && S.ids.add(id); hit.has(no) ? hit.get(no).push(x) : hit.set(no, [x]); }); };
  let get = async (pg) => {   /* ลองใหม่อัตโนมัติ 2 ครั้งต่อหน้า (เว้นช่วง) ก่อนถือว่าล้มเหลว */
    for (let a = 0; ; a++) { try { return await o.fetchPage(pg, sz); } catch (e) { if (a >= 2) throw e; await new Promise((z) => setTimeout(z, 600 * (a + 1))); } } };
  let say = () => prog(S.last ? Math.min(S.pg.size, S.last) : 0, S.last || 0, S.seen, S.total);
  say();
  if (!S.pg.has(1)) { let r1 = await get(1); S.total = Number(r1 && r1.total) || 0; take(1, r1); S.last = S.seen ? Math.max(1, Math.ceil(S.total / sz)) : 1; say(); }
  let todo = []; for (let pg = 2; pg <= S.last && pg <= 5000; pg++) S.pg.has(pg) || todo.push(pg);
  while (todo.length && hit.size < want.size) {   /* ครั้งละ CC หน้าพร้อมกัน · หยุดทันทีเมื่อพบครบ */
    let bt = todo.splice(0, CC);
    (await Promise.all(bt.map((pg) => get(pg).then((r) => [pg, r])))).forEach((z) => take(z[0], z[1])); say();
    await new Promise((z) => setTimeout(z, 0));   /* คืนจังหวะให้หน้าจอ — ไม่ค้าง */
  }
  if (hit.size < want.size && S.uq.size < S.total && !S.again) {   /* ลำดับรายการขยับระหว่างอ่าน = อ่านซ้ำทีละหน้าอีก 1 รอบ ให้ครบทุกรายการ */
    S.again = 1; S.pg = new Set();
    for (let pg = 1; pg <= S.last && pg <= 5000 && hit.size < want.size; pg++) { take(pg, await get(pg)); say(); }
  }
  /* ติ๊กเลือก — เงื่อนไข Checkbox เดิม · ไม่เลือกซ้ำ · ไม่แตะรายการนอกชุดที่วาง · ไม่ล้างรายการที่เลือกไว้ก่อน */
  let added = 0, already = [], bad = [];
  hit.forEach((rows, no) => { rows.forEach((x) => {
    let id = String(o.idOf(x) || ""); if (!id) { bad.push([want.get(no), "ไม่พบรหัสรายการ"]); return; }
    o.keep && o.keep(id, x);
    let why = o.why(x); if (why) { bad.push([want.get(no), why]); return; }
    if (o.sel.has(id)) { already.push(want.get(no)); return; }
    o.sel.set(id, x); added++;
  }); });
  let miss = []; want.forEach((v, k) => { hit.has(k) || miss.push(v); });
  o.done && o.done();
  let sum = 0; o.sel.forEach((x) => { sum += Math.round(Number(o.amt(x) || 0) * 100); });
  return { added: added, already: already, bad: bad, miss: miss, pages: S.pg.size, scanned: S.seen, total: S.total, sum: sum / 100, count: o.sel.size };
}
export function paste1054(o) {
  ST1054();
  let ov = document.createElement("div"); ov.className = "ov969"; ov.id = "ov1054";
  ov.innerHTML = '<div class="bx969" role="dialog" aria-modal="true">'
    + '<div class="hd">📋 PASTE — วางเลข INVOICE ADV หลายรายการ</div>'
    + '<div class="bd"><textarea id="pa969" placeholder="วางเลข INVOICE ADV ที่นี่ เช่น&#10;NJAD2612-00002&#10;NJAD2612-00003&#10;NJAD2612-00004" spellcheck="false"></textarea>'
    + '<p class="n969">คั่นด้วย Enter / Tab / Comma หรือวางจาก Excel ได้โดยตรง · ตัดช่องว่างเกินและเลขซ้ำให้อัตโนมัติ · ไม่จำกัดจำนวนรายการ (1,000 / 5,000 / 10,000 ขึ้นไป)'
    + '<br>วางแล้วระบบค้นหาและติ๊กเลือกให้อัตโนมัติทันที · ค้นหาจากรายการรอรับชำระ (' + n(o.where || "") + ') ทุกหน้า โดยยึดคอลัมน์ INVOICE ADV · ไม่ขึ้นกับช่องค้นหา / ตัวกรองบนจอ · วางเพิ่มได้โดยไม่ล้างรายการเดิม · การวางและติ๊กเลือกไม่ออกเอกสารและไม่เปลี่ยนสถานะ</p>'
    + '<div class="pb1055" id="pb1055" hidden><i></i></div><div id="rs969"></div></div>'
    + '<div class="ft"><span class="pg969" id="pg969">ยังไม่ได้วางเลข</span>'
    + '<span style="flex:1 1 auto"></span>'
    + '<button type="button" class="btn btn-sm btn-o" id="cl969">ปิด</button>'
    + '<button type="button" class="btn btn-sm rcp969-btn" id="go969">🔍 ค้นหาและเลือกอัตโนมัติ</button></div></div>';
  document.body.appendChild(ov);
  let ta = ov.querySelector("#pa969"), pg = ov.querySelector("#pg969"), rs = ov.querySelector("#rs969"), go = ov.querySelector("#go969"), cl = ov.querySelector("#cl969"), pb = ov.querySelector("#pb1055"), bar = pb.firstChild;
  let busy = !1, tm = 0, doneKey = "", S = null, SK = "", again = !1;
  let close = () => { if (busy) return; clearTimeout(tm); ov.remove(); document.removeEventListener("keydown", esc, !0); };
  let esc = (e) => { e.key === "Escape" && close(); };
  document.addEventListener("keydown", esc, !0);
  ov.addEventListener("click", (e) => { e.target === ov && close(); });
  cl.onclick = close;
  let count = () => { let p = PK1054(ta.value), k = p.list.length;
    busy || (pg.textContent = k ? "วางแล้ว " + N(k) + " เลข (ตัดซ้ำแล้ว" + (p.dup.length ? " " + N(p.dup.length) + " เลข" : "") + ")" : "ยังไม่ได้วางเลข");
    go.disabled = !k || busy; return p; };
  let run = async function (force) {
    if (busy) { again = !0; return; }
    let p = PK1054(ta.value), nos = p.list; if (!nos.length) return;
    let key = nos.map((v) => v.toUpperCase()).join("\n");
    if (!force && key === doneKey) return;   /* ชุดเดิมที่ค้นจบแล้ว = ไม่ค้นซ้ำ */
    if (key !== SK) { S = {}; SK = key; }   /* ชุดเลขเปลี่ยน = เริ่มอ่านใหม่ · ชุดเดิมที่ล้มเหลว = ทำต่อจากจุดเดิม */
    busy = !0; again = !1; go.disabled = !0; cl.disabled = !0; pb.hidden = !1; bar.style.width = "0%";
    try {
      let r = await RUN1054(o, nos, (dn, all, seen, total) => { let pc = all ? Math.floor(dn * 100 / all) : 0; bar.style.width = pc + "%";
        pg.textContent = "กำลังค้นหา… อ่านแล้ว " + N(seen) + (total ? " / " + N(total) : "") + " รายการ (" + pc + "%)"; }, S);
      bar.style.width = "100%"; doneKey = key; S = null; SK = "";
      pg.textContent = "ค้นหาจบ 100% · อ่าน " + N(r.scanned) + " รายการ (" + N(r.pages) + " หน้า)";
      let dupN = p.dup.length + r.already.length, badN = r.miss.length + r.bad.length;
      let h = '<div class="sm969">'
        + '<span data-k1054="pasted">✅ วางทั้งหมด : ' + N(p.raw) + ' เลข</span>'
        + '<span class="g" data-k1054="picked">✅ เลือกสำเร็จ : ' + N(r.added) + ' รายการ</span>'
        + '<span class="' + (dupN ? "o1054" : "") + '" data-k1054="dup">🟠 ซ้ำ : ' + N(dupN) + ' รายการ</span>'
        + '<span class="' + (badN ? "d" : "") + '" data-k1054="bad">🔴 ไม่พบ / เลือกไม่ได้ : ' + N(badN) + ' รายการ</span>'
        + '<span class="m1054" data-k1054="sum">💰 ยอด ADVANCE รวมที่เลือก : ' + M(r.sum) + ' (' + N(r.count) + ' รายการ)</span></div>';
      if (r.miss.length) h += '<div class="ls969"><h4>🔴 ไม่พบในรายการรอรับชำระของแท็บนี้ (อาจออกเอกสาร / PAID / ยกเลิกไปแล้ว หรืออยู่คนละระบบ) — COPY ไปตรวจสอบได้</h4>'
        + '<textarea readonly spellcheck="false" data-l1054="miss">' + n(r.miss.join("\n")) + "</textarea></div>";
      if (r.bad.length) h += '<div class="ls969"><h4>🔴 พบแล้วแต่เลือกไม่ได้ พร้อมเหตุผล — COPY ไปตรวจสอบได้</h4>'
        + '<textarea readonly spellcheck="false" data-l1054="bad">' + n(r.bad.map((x) => x[0] + "  —  " + x[1]).join("\n")) + "</textarea></div>";
      if (dupN) h += '<div class="ls969"><h4>🟠 รายการซ้ำ (ไม่เลือกซ้ำ · ไม่รวมยอดซ้ำ) — COPY ไปตรวจสอบได้</h4>'
        + '<textarea readonly spellcheck="false" data-l1054="dup">' + n(p.dup.map((x) => x + "  —  วางซ้ำในชุดนี้").concat(r.already.map((x) => x + "  —  เลือกไว้แล้วก่อนหน้านี้")).join("\n")) + "</textarea></div>";
      rs.innerHTML = h;
      (o.toast || TOAST)("PASTE : เลือกเพิ่ม " + N(r.added) + " รายการ · รวมที่เลือก " + N(r.count) + " รายการ · ADVANCE รวม " + M(r.sum), r.added || r.already.length ? "ok" : "err");
    } catch (e) {
      let dn = S && S.pg ? S.pg.size : 0, all = S && S.last || 0;
      rs.innerHTML = '<div class="sm969"><span class="d" data-k1054="fail">ค้นหาไม่สำเร็จ — ' + n((e && e.message) || e) + '</span></div>'
        + '<div class="ls969"><h4>อ่านสำเร็จแล้ว ' + N(dn) + (all ? " / " + N(all) : "") + ' หน้า · ยังไม่มีการติ๊กเลือกจากชุดนี้ · รายการที่เลือกไว้ก่อนหน้ายังอยู่ครบ</h4>'
        + '<button type="button" class="btn btn-sm rcp969-btn" id="rt1055">↻ ทำต่อจากจุดเดิม</button></div>';
      pg.textContent = "ค้นหาไม่สำเร็จ — กด “ทำต่อจากจุดเดิม”";
      let rt = rs.querySelector("#rt1055"); rt && (rt.onclick = () => run(!0));
    }
    busy = !1; cl.disabled = !1; go.disabled = !PK1054(ta.value).list.length;   /* คงข้อความผลการค้นหาไว้ (ไม่เขียนทับด้วยจำนวนที่วาง) */
    if (again) { again = !1; run(!1); }
  };
  ta.addEventListener("paste", () => { clearTimeout(tm); tm = setTimeout(() => { count(); run(!1); }, 60); });   /* วางแล้วค้นหา + ติ๊กทันที */
  ta.addEventListener("input", () => { count(); clearTimeout(tm); tm = setTimeout(() => run(!1), 1200); });   /* พิมพ์เอง = รอหยุดพิมพ์ 1.2 วินาที */
  count();
  setTimeout(() => ta.focus(), 30);
  go.onclick = () => { clearTimeout(tm); run(!0); };
}
function PL1054(host) {   /* ระบบเก่า : รายการรอรับชำระทั้งหมด (njacc_ax836_pending เดิม · ไม่ใส่คำค้น / ตัวกรอง) */
  if (!PERM.issue) { TOAST("ไม่มีสิทธิ์ออกใบเสร็จ", "err"); return; }
  paste1054({ sel: SEL, size: 500, where: "ระบบเก่า",
    fetchPage: (pg, sz) => RPC("njacc_ax836_pending", { p: { q: null, view: "all", customer_key: null, from: null, to: null, page: pg, size: sz } }),
    idOf: (r) => String((r && r.id) || ""), noOf: (r) => String((r && r.invoice_no) || "").trim(),
    why: (r) => (r && r.reason) || (PERM.issue ? "" : "ไม่มีสิทธิ์ออกใบเสร็จ"), amt: (r) => r.advance_amount,
    done: () => { host.querySelectorAll(".l836-cb").forEach((x) => { x.checked = SEL.has(x.dataset.ax836); }); sync(host); },
    toast: TOAST });
}
