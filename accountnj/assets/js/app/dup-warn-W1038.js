/* ═══ V.1038 (local1038 · RUN-1038) · ตรวจข้อมูลซ้ำ 4 หัวข้อ = WARNING ONLY (ไม่บล็อก SAVE / POST · ไม่ต้องยืนยัน / ระบุเหตุผล / ขออนุมัติ)
   ใช้ร่วมกัน : DOCUMENT — SERVICE / ADVANCE (เปิดงานใหม่ · แก้ไข JOB) และ ACCOUNTING — SERVICE / ADVANCE (หน้าต่างออกวางบิล)
   Customer Job No. · เลขใบขนสินค้า · Invoice No. · House B/L No. — ตรวจแยกกัน · เลข JOB ที่ซ้ำครบทุก JOB จากฐานข้อมูล (RPC njacc_dup1038_check · อ่านอย่างเดียว)
   ตรวจอัตโนมัติ : เปิดหน้าต่าง · กรอก / แก้ไข (หน่วง 450 ms) · ค่าที่ระบบเติมให้ (Upload PDF / COPY) · ผลเก่าที่ตอบช้าถูกทิ้ง (seq)
   UI : ปุ่มมุมขวาบนของหน้าต่าง + กรอบพื้นแดงอ่อน เปิด–ปิดได้ · เลื่อนดูได้ครบ · ไม่ทับปุ่มด้านล่าง
   ไฟล์นี้ไม่บันทึกข้อมูล · ตรวจไม่สำเร็จ / ฐานข้อมูลยังไม่พร้อม = ไม่แสดงกรอบ และไม่ขัดขวางการทำงาน ═══ */
import { m as RPC1038 } from "./chunk-SGWIBJH6.js";
var K1038 = ["customer_job_no", "customs_declaration_no", "source_invoice_no", "house_bl_no"];
var L1038 = { customer_job_no: "Customer Job No.", customs_declaration_no: "เลขใบขนสินค้า", source_invoice_no: "Invoice No.", house_bl_no: "House B/L No." };
var IW1038 = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" fill="#FECACA" stroke="#DC2626"/><path d="M12 9v4M12 17h.01" stroke="#991B1B"/></svg>';
var IH1038 = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/></svg>';
var IC1038 = '<svg class="dw1038-ch" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
function CS1038() {
  if (document.getElementById("st1038")) return; var s = document.createElement("style"); s.id = "st1038";
  s.textContent = "#dw1038c{flex:none;display:inline-flex;align-items:center;gap:8px;height:38px;box-sizing:border-box;margin:0 10px 0 8px;padding:0 12px;border-radius:10px;border:1.5px solid #FCA5A5;background:#FEF2F2;color:#B91C1C;font:inherit;font-size:14.5px;font-weight:800;white-space:nowrap;cursor:pointer;line-height:1}"
    + "#dw1038c[hidden]{display:none!important}#dw1038c:hover{background:#FEE2E2}#dw1038c:focus-visible{outline:3px solid rgba(220,38,38,.3);outline-offset:1px}"
    + "#dw1038c .dw1038-ch,#dw1038h .dw1038-ch{flex:none;transition:transform .12s}#dw1038c[aria-expanded=true] .dw1038-ch,#dw1038h[aria-expanded=true] .dw1038-ch{transform:rotate(180deg)}"
    + "#dw1038c.hs1038{border-color:#BFDBFE;background:#EFF6FF;color:#1D4ED8;font-size:13.5px;height:34px}#dw1038c.hs1038:hover{background:#DBEAFE}"
    + "#dw1038p{position:absolute;z-index:6;right:18px;top:var(--dw1038-top,74px);width:var(--dw1038-w,440px);max-width:calc(100% - 36px);max-height:calc(100% - var(--dw1038-top,74px) - var(--dw1038-bot,66px));display:flex;flex-direction:column;box-sizing:border-box;border:1.5px solid #FCA5A5;border-radius:12px;background:#FEF2F2;box-shadow:0 8px 22px rgba(153,27,27,.14);overflow:hidden}"
    + "#dw1038p[hidden]{display:none!important}#dw1038p.hs1038{border-color:#BFDBFE;background:#fff;box-shadow:0 8px 22px rgba(30,58,138,.10)}"
    + ".dw1038-hd{flex:none;display:flex;align-items:center;gap:8px;padding:11px 12px 6px 14px;color:#B91C1C;font-weight:800;font-size:16px}.dw1038-hd span{flex:1 1 auto}"
    + ".dw1038-x{flex:none;width:28px;height:28px;border:0;border-radius:8px;background:transparent;color:#991B1B;font-size:16px;font-weight:800;cursor:pointer;line-height:1}.dw1038-x:hover{background:#FECACA}"
    + ".dw1038-bd{flex:1 1 auto;min-height:0;overflow:auto;padding:0 14px 10px}"
    + ".dw1038-l{margin:0;padding:0 0 0 20px;list-style:disc;line-height:1.7;font-size:14.5px;color:#1F2937}.dw1038-l li{margin:0;padding:0;word-break:break-word;overflow-wrap:anywhere}.dw1038-l li+li{margin-top:8px}"
    + ".dw1038-k{font-weight:800}.dw1038-v{font-weight:800}.dw1038-j{color:#DC2626;font-weight:800}.dw1038-j span{white-space:nowrap}"
    + ".dw1038-n{flex:none;padding:7px 14px 9px;border-top:1px solid #FECACA;color:#7F1D1D;font-size:12.5px;background:#FFF7F7}"
    + "#dw1038h{flex:none;display:flex;align-items:center;gap:8px;width:100%;box-sizing:border-box;border:0;border-top:1px solid #E2E8F0;background:#fff;padding:10px 14px;font:inherit;font-size:14px;font-weight:800;color:#1D4ED8;cursor:pointer;text-align:left}"
    + "#dw1038h[hidden]{display:none!important}#dw1038h:hover{background:#F8FAFC}#dw1038h span{flex:1 1 auto}#dw1038p.hs1038 #dw1038h{border-top:0}"
    + "#dw1038t{flex:0 1 auto;min-height:0;max-height:200px;overflow:auto;background:#F8FAFC;border-top:1px solid #E2E8F0;padding:6px 14px 10px;font-size:13.5px}#dw1038t[hidden]{display:none!important}"
    + ".dw1038-r{border-left:3px solid #F59E0B;padding:4px 0 4px 10px;margin:6px 0}.dw1038-rt{font-weight:700;color:#334155}.dw1038-rt span{font-weight:400;color:#64748B}.dw1038-rs{color:#92400E}.dw1038-rd{color:#475569;word-break:break-word}"
    + ".fld.dw1038-f .inp,.fld.dw1038-f input{border-color:#F87171!important;background-color:#FFF7F7}"
    + ".modal.dw1038-on>.modal-b{margin-right:calc(var(--dw1038-w,440px) + 26px)}"
    + "#nj-modal .modal .modal-h.dw1038-hx>h3{flex:0 0 auto!important}#nj-modal .modal .modal-h.dw1038-hx>.modal-h-x,#nj-modal .modal .modal-h.dw1038-hx>.jm560-hx{flex:1 1 0!important;width:auto!important;min-width:0!important;margin-right:12px}#nj-modal .modal .modal-h.dw1038-hx>.jm560-hx{max-width:656px}#nj-modal .modal .modal-h.dw1038-hx>.jm560-hx .jm544-card input{min-width:0}#nj-modal .modal .modal-h.dw1038-hx>#dw1038c{margin-left:auto}"
    + "@media (max-width:1180px){.modal.dw1038-on>.modal-b{margin-right:0}}"
    + "@media (max-width:760px){#dw1038c{height:34px;padding:0 9px;font-size:13px;margin:0 6px}#dw1038c .dw1038-tx{max-width:150px;overflow:hidden;text-overflow:ellipsis}#dw1038p{right:8px;max-width:calc(100% - 16px)}}";
  document.head.appendChild(s);
}
function E1038(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
/* md = .modal · o.sel = { หัวข้อ : selector ของช่องกรอก } · o.jobId = () => JOB ID ปัจจุบัน (ว่าง = งานใหม่) · o.hist = แสดงประวัติ POST ข้อมูลซ้ำเดิม (ACCOUNTING) */
export function DW1038(md, o) {
  try {
    if (!md || md.__dw1038) return md && md.__dw1038 || null; o = o || {};
    var hd = md.querySelector(".modal-h"); if (!hd) return null; CS1038();
    var sel = o.sel || {}, rpc = o.rpc || RPC1038, jid = function () { try { return (typeof o.jobId === "function" ? o.jobId() : o.jobId) || null; } catch (e) { return null; } };
    var x = hd.querySelector(":scope > .btn-icon") || null;
    var chip = document.createElement("button"); chip.type = "button"; chip.id = "dw1038c"; chip.hidden = !0; chip.setAttribute("aria-expanded", "false"); chip.setAttribute("aria-controls", "dw1038p");
    x ? hd.insertBefore(chip, x) : hd.appendChild(chip);
    var pan = document.createElement("div"); pan.id = "dw1038p"; pan.hidden = !0; pan.setAttribute("role", "status"); pan.setAttribute("aria-live", "polite");
    pan.innerHTML = '<div class="dw1038-hd">' + IW1038 + '<span>ตรวจพบข้อมูลซ้ำ</span><button type="button" class="dw1038-x" title="ปิดกล่องแจ้งเตือน" aria-label="ปิดกล่องแจ้งเตือน">✕</button></div>'
      + '<div class="dw1038-bd"><ul class="dw1038-l"></ul></div><div class="dw1038-n">แจ้งเตือนเท่านั้น — บันทึก (SAVE) และ POST ได้ตามปกติ</div>'
      + '<button type="button" id="dw1038h" hidden aria-expanded="false"></button><div id="dw1038t" hidden></div>';
    md.appendChild(pan);
    var ul = pan.querySelector(".dw1038-l"), hb = pan.querySelector("#dw1038h"), tl = pan.querySelector("#dw1038t");
    var st = { seq: 0, sig: null, dups: [], hist: [], open: !1, hopen: !1, mode: "", tm: 0, iv: 0, shown: "" };
    var geo = function () { try { var m = md.getBoundingClientRect(), h = hd.getBoundingClientRect(), f = md.querySelector(".modal-f"), fb = f ? m.bottom - f.getBoundingClientRect().top : 0;
      md.style.setProperty("--dw1038-top", Math.round(h.bottom - m.top + 8) + "px"); md.style.setProperty("--dw1038-bot", Math.round(fb + 10) + "px"); md.style.setProperty("--dw1038-w", Math.round(Math.max(300, Math.min(450, m.width * 0.36))) + "px"); } catch (e) {} };
    var setOpen = function (v) { st.open = !!v; v && geo(); pan.hidden = !st.open; md.classList.toggle("dw1038-on", st.open); chip.setAttribute("aria-expanded", st.open ? "true" : "false"); };
    var setHist = function (v) { st.hopen = !!v; tl.hidden = !st.hopen || !st.hist.length; hb.setAttribute("aria-expanded", st.hopen ? "true" : "false"); };
    var p2 = function (n) { return String(n).padStart(2, "0"); };
    var dtm = function (v) { var d = new Date(v); return isNaN(d) ? "-" : p2(d.getDate()) + "/" + p2(d.getMonth() + 1) + "/" + d.getFullYear() + " " + p2(d.getHours()) + ":" + p2(d.getMinutes()); };
    var render = function () {
      var A = st.dups, n = A.length, hn = st.hist.length, mode = n ? "dup" : hn ? "hist" : "";
      var body = A.map(function (d) { return '<li data-f1038="' + E1038(d.field) + '"><span class="dw1038-k">' + E1038(d.label || L1038[d.field] || d.field) + '</span> “<span class="dw1038-v">' + E1038(d.value) + '</span>”<br>มีอยู่แล้วใน <span class="dw1038-j">'
        + (d.jobs || []).map(function (j) { return "<span>" + E1038(j) + "</span>"; }).join(", ") + "</span></li>"; }).join("");
      if (st.shown !== body) { st.shown = body; ul.innerHTML = body; }
      pan.querySelector(".dw1038-hd").hidden = !n; pan.querySelector(".dw1038-bd").hidden = !n; pan.querySelector(".dw1038-n").hidden = !n; pan.className = mode === "hist" ? "hs1038" : "";
      var lab = mode === "dup" ? "ตรวจพบข้อมูลซ้ำ (" + n + ")" : mode === "hist" ? "ประวัติ POST ข้อมูลซ้ำ (" + hn + ")" : "", sg = mode + "|" + lab;
      if (chip.dataset.s !== sg) { chip.dataset.s = sg; chip.hidden = !mode; hd.classList.toggle("dw1038-hx", !!mode); chip.className = mode === "hist" ? "hs1038" : "";
        chip.innerHTML = (mode === "hist" ? IH1038 : IW1038) + '<span class="dw1038-tx"></span>' + IC1038; chip.querySelector(".dw1038-tx").textContent = lab; chip.title = mode === "hist" ? "ดูประวัติการ POST ข้อมูลซ้ำของ JOB นี้" : "กดเพื่อเปิด / ปิดรายละเอียดข้อมูลซ้ำ (แจ้งเตือนเท่านั้น)"; }
      var hs = "h" + hn; if (hb.dataset.s !== hs) { hb.dataset.s = hs; hb.hidden = !hn; hb.innerHTML = IH1038 + "<span></span>" + IC1038; hb.querySelector("span").textContent = "ประวัติการ POST ข้อมูลซ้ำ (" + hn + ")"; }
      if (mode !== st.mode) { var was = st.mode; st.mode = mode; if (!mode) setOpen(!1); else if (mode === "dup" && was !== "dup") setOpen(!0); setHist(mode === "hist"); }   /* พบข้อมูลซ้ำครั้งแรก = เปิดกรอบให้เห็น · ผู้ใช้ปิดแล้วคงปิดไว้จนกว่าข้อมูลซ้ำจะหายแล้วกลับมาใหม่ */
      K1038.forEach(function (k) { var e = sel[k] && md.querySelector(sel[k]), f = e && e.closest(".fld"); f && f.classList.toggle("dw1038-f", A.some(function (d) { return d.field === k; })); });
      st.open && geo();
    };
    var vals = function () { var v = {}, c = 0; K1038.forEach(function (k) { var e = sel[k] && md.querySelector(sel[k]); if (e) { v[k] = String(e.value == null ? "" : e.value); c++; } }); return c ? v : null; };
    var run = async function () {
      var v = vals(), id = jid(); if (!v) return; var sig = JSON.stringify([id, v]); if (sig === st.sig) return; st.sig = sig; var my = ++st.seq;
      try {
        var has = K1038.some(function (k) { var t = String(v[k] || "").trim(); return t && t.toLowerCase() !== "n/a" && !/^-+$/.test(t); });
        var r = has ? await rpc("njacc_dup1038_check", { p: id ? { id: id, values: v } : { values: v } }) : { dups: [] };
        if (my !== st.seq || !md.isConnected) return;   /* ผลเก่า / หน้าต่างปิดแล้ว = ทิ้ง */
        st.dups = r && Array.isArray(r.dups) ? r.dups.filter(function (d) { return d && K1038.indexOf(d.field) >= 0 && Array.isArray(d.jobs) && d.jobs.length; }) : [];
        st.dups.sort(function (a, b) { return K1038.indexOf(a.field) - K1038.indexOf(b.field); }); render();
      } catch (e) { if (my !== st.seq) return; st.dups = []; try { render(); } catch (e2) {} try { console.warn("DW1038", e && e.message || e); } catch (e3) {} }
    };
    var kick = function (ms) { clearTimeout(st.tm); st.tm = setTimeout(run, ms == null ? 450 : ms); };
    var mine = function (t) { return !!t && K1038.some(function (k) { return sel[k] && t.matches && t.matches(sel[k]); }); };
    md.addEventListener("input", function (e) { mine(e.target) && kick(450); }, !0);
    md.addEventListener("change", function (e) { mine(e.target) && kick(0); }, !0);
    chip.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); setOpen(!st.open); });
    pan.querySelector(".dw1038-x").addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); setOpen(!1); });
    hb.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); setHist(!st.hopen); });
    var rz = function () { md.isConnected ? st.open && geo() : (window.removeEventListener("resize", rz), clearInterval(st.iv), clearTimeout(st.tm)); };
    window.addEventListener("resize", rz);
    st.iv = setInterval(function () { if (!md.isConnected) { rz(); return; } if (document.hidden) return; var v = vals(); v && JSON.stringify([jid(), v]) !== st.sig && kick(300); }, 1200);   /* ค่าที่ระบบเติมให้เอง (ไม่มี event) / JOB ID หลัง SAVE ครั้งแรก — เทียบค่าเท่านั้น ไม่เรียกฐานข้อมูลถ้าค่าไม่เปลี่ยน */
    var hist = async function () { if (!o.hist) return; var id = jid(); if (!id) return;
      try { var r = await rpc("njacc_dup946_hist", { p: { job_id: id } }); if (!md.isConnected) return; st.hist = Array.isArray(r) ? r : [];
        tl.innerHTML = st.hist.map(function (h) { return '<div class="dw1038-r"><div class="dw1038-rt">POST ข้อมูลซ้ำ <span>' + E1038(dtm(h.at)) + " · " + E1038(h.by || "-") + (h.invoice_no ? " · INVOICE " + E1038(h.invoice_no) : "") + '</span></div><div class="dw1038-rs">เหตุผล: ' + E1038(h.reason || "-") + '</div><div class="dw1038-rd">'
          + (h.dups || []).map(function (d) { return E1038(d.label || d.field) + " " + E1038(d.value) + " → JOB " + (d.jobs || []).map(E1038).join(", "); }).join(" · ") + "</div></div>"; }).join("");
        render(); setHist(st.mode === "hist" || st.hopen); } catch (e) { st.hist = []; } };
    var api = { check: function () { st.sig = null; kick(0); }, state: function () { return { dups: st.dups, open: st.open }; } };
    md.__dw1038 = api; kick(0); hist();
    return api;
  } catch (e) { try { console.warn("DW1038", e); } catch (e2) {} return null; }
}
