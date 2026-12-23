/* \u2550\u2550\u2550 V.1036 (local1036 \u00b7 RUN-1036) \u00b7 FINANCE \u2014 ADVANCE : \u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07 (DRAFT) \u0e02\u0e2d\u0e07\u0e01\u0e32\u0e23\u0e2d\u0e2d\u0e01 RECEIPT ADVANCE (ADVANCE PDF) \u2014 \u0e15\u0e49\u0e19\u0e41\u0e1a\u0e1a = \u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e02\u0e2d\u0e07 FINANCE \u2014 RECEIPT (V.931)
   \u0e41\u0e17\u0e47\u0e1a "\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07 (DRAFT)" + \u0e08\u0e33\u0e19\u0e27\u0e19\u0e08\u0e23\u0e34\u0e07 (njacc_adf1036_list) \u00b7 \u0e2b\u0e19\u0e49\u0e32\u0e15\u0e48\u0e32\u0e07 ADVANCE PDF \u0e40\u0e14\u0e34\u0e21 : \u0e1b\u0e38\u0e48\u0e21 \ud83d\udcbe \u0e1a\u0e31\u0e19\u0e17\u0e36\u0e01\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07 (njacc_adf1036_save \u00b7 \u0e27\u0e31\u0e19\u0e17\u0e35\u0e48 / \u0e27\u0e34\u0e18\u0e35\u0e23\u0e31\u0e1a\u0e0a\u0e33\u0e23\u0e30 \u0e40\u0e27\u0e49\u0e19\u0e27\u0e48\u0e32\u0e07\u0e44\u0e14\u0e49)
   \u0e40\u0e1b\u0e34\u0e14\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e17\u0e33\u0e15\u0e48\u0e2d = \u0e2b\u0e19\u0e49\u0e32\u0e15\u0e48\u0e32\u0e07\u0e40\u0e14\u0e34\u0e21 (\u0e15\u0e23\u0e27\u0e08\u0e02\u0e49\u0e2d\u0e21\u0e39\u0e25\u0e25\u0e48\u0e32\u0e2a\u0e38\u0e14\u0e08\u0e32\u0e01 Server \u0e17\u0e38\u0e01\u0e04\u0e23\u0e31\u0e49\u0e07) \u00b7 \u2795 \u0e40\u0e1e\u0e34\u0e48\u0e21 INVOICE / \u2715 \u0e19\u0e33\u0e2d\u0e2d\u0e01 \u00b7 \u0e22\u0e37\u0e19\u0e22\u0e31\u0e19 = njacc_adf1036_post (\u0e40\u0e23\u0e35\u0e22\u0e01 njacc_radv788_issue \u0e40\u0e14\u0e34\u0e21\u0e17\u0e31\u0e49\u0e07\u0e15\u0e31\u0e27)
   \u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e44\u0e21\u0e48\u0e2d\u0e2d\u0e01\u0e40\u0e25\u0e02 ADV \u00b7 \u0e44\u0e21\u0e48\u0e40\u0e1b\u0e25\u0e35\u0e48\u0e22\u0e19 PAID \u00b7 \u0e44\u0e21\u0e48\u0e15\u0e31\u0e14\u0e22\u0e2d\u0e14 \u00b7 \u0e02\u0e49\u0e2d\u0e21\u0e39\u0e25\u0e40\u0e01\u0e47\u0e1a\u0e17\u0e35\u0e48 Supabase (\u0e44\u0e21\u0e48\u0e43\u0e0a\u0e49 LocalStorage) \u00b7 \u0e41\u0e22\u0e01\u0e08\u0e32\u0e01\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e02\u0e2d\u0e07 RECEIPT \u0e17\u0e31\u0e49\u0e07\u0e2b\u0e21\u0e14 \u2550\u2550\u2550 */
var PMT = { TRANSFER: "\u0e42\u0e2d\u0e19\u0e40\u0e07\u0e34\u0e19", CASH: "\u0e40\u0e07\u0e34\u0e19\u0e2a\u0e14", CHEQUE: "\u0e40\u0e0a\u0e47\u0e04", OTHER: "\u0e2d\u0e37\u0e48\u0e19 \u0e46" };
var H = function (v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
var M = function (v) { var x = Number(v); return isFinite(x) ? x.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "-"; };
var D = function (v) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(v || "")); return m ? m[3] + "/" + m[2] + "/" + m[1] : ""; };
var DT = function (v) { try { if (!v) return ""; return new Intl.DateTimeFormat("th-TH-u-ca-gregory", { timeZone: "Asia/Bangkok", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: !1 }).format(new Date(v)); } catch (e) { return String(v || ""); } };
function css() {
  if (document.getElementById("st1036")) return; var s = document.createElement("style"); s.id = "st1036";
  s.textContent = ".hd925{display:none!important}"
    + ".radv789-tabs .radv789-tab.radv789-adf1036{background:#FFEFD0!important;color:#B45309!important;border-color:#F5A623!important}.radv789-tabs .radv789-tab.radv789-adf1036.active{background:#D97706!important;color:#fff!important;border-color:#D97706!important;box-shadow:0 2px 6px rgba(217,119,6,.35)}"
    + ".radv789-tab .n1036{display:inline-block;margin-left:6px;padding:0 7px;border-radius:999px;background:rgba(255,255,255,.3);font-size:11.5px;line-height:18px}.radv789-tab:not(.active) .n1036{background:rgba(180,83,9,.14)}.radv789-tab .n1036:empty{display:none}"
    + ".adf1036-p{margin-top:10px}.adf1036-tb{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:0 0 10px}.adf1036-tb input{flex:1 1 260px;max-width:420px}.adf1036-tb .cnt{margin-left:auto;font-size:13px;color:#92400E;font-weight:600}"
    + ".adf1036-t td,.adf1036-t th{white-space:nowrap}.adf1036-t td.cu{white-space:normal;min-width:220px;max-width:420px}.adf1036-t .lb{font-weight:700;color:#B45309}.adf1036-t small{color:#64748B;display:block;font-size:11.5px}"
    + ".adf1036-ac{display:flex;gap:6px;justify-content:flex-end;flex-wrap:wrap}.adf1036-ac .op{background:#D97706;border:1px solid #D97706;color:#fff}.adf1036-ac .cn{background:#fff;border:1px solid #F5A623;color:#B45309}.adf1036-ac .dl{background:#fff;border:1px solid #FCA5A5;color:#B91C1C}"
    + ".adf1036-cf{display:inline-flex;gap:6px;align-items:center;font-size:12.5px;color:#B91C1C;font-weight:600}"
    + ".adf1036-bar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:0 0 10px;padding:8px 12px;border:1px solid #F5A623;background:#FFF7E6;border-radius:10px;color:#92400E;font-size:13px}.adf1036-bar b{color:#B45309}.adf1036-bar .dy{color:#B91C1C;font-weight:700}.adf1036-bar .sp{margin-left:auto;display:flex;gap:8px}"
    + ".adf1036-sv{background:#FFEFD0!important;border:1px solid #F5A623!important;color:#B45309!important;font-weight:700}.adf1036-sv:disabled{opacity:.5;cursor:not-allowed}"
    + ".adf1036-x{width:26px;height:26px;border-radius:7px;border:1px solid #FCA5A5;background:#fff;color:#B91C1C;font-weight:700;cursor:pointer;line-height:1}.adf1036-x:hover{background:#FEE2E2}"
    + ".adf1036-w{margin:0 0 10px;padding:9px 12px;border:1px solid #FCA5A5;background:#FEF2F2;border-radius:10px;color:#991B1B;font-size:13px}.adf1036-w.n{border-color:#FCD34D;background:#FFFBEB;color:#92400E}.adf1036-w ul{margin:6px 0 6px 18px;padding:0}"
    + ".adf1036-pk{margin:0 0 10px;padding:10px 12px;border:1px solid #F5A623;background:#fff;border-radius:10px}.adf1036-pk .hd{display:flex;gap:8px;align-items:center;margin:0 0 8px}.adf1036-pk .hd input{flex:1}.adf1036-pk .ls{max-height:300px;overflow:auto;border:1px solid #E2E8F0;border-radius:8px}.adf1036-pk label{display:grid;grid-template-columns:24px 150px 100px 150px 1fr 120px;gap:8px;align-items:center;padding:6px 10px;border-bottom:1px solid #F1F5F9;font-size:13px;cursor:pointer}.adf1036-pk label:hover{background:#FFF7E6}.adf1036-pk label .r{text-align:right}.adf1036-pk .ft{display:flex;gap:8px;justify-content:flex-end;margin-top:8px}";
  document.head.appendChild(s);
}
export function E1036(e, RE) {   /* \u0e02\u0e49\u0e2d\u0e04\u0e27\u0e32\u0e21 Error \u0e02\u0e2d\u0e07\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07 \u2192 \u0e20\u0e32\u0e29\u0e32\u0e44\u0e17\u0e22 (\u0e2d\u0e37\u0e48\u0e19 \u0e46 = \u0e15\u0e31\u0e27\u0e41\u0e1b\u0e25\u0e40\u0e14\u0e34\u0e21\u0e02\u0e2d\u0e07\u0e2b\u0e19\u0e49\u0e32\u0e15\u0e48\u0e32\u0e07 ADVANCE PDF) */
  var m = String(e && e.message || e || ""), j = function (s) { try { return JSON.parse(m.slice(m.indexOf(s) + s.length).trim()); } catch (x) { return null; } };
  if (/NJACC_ADF_IN_DRAFT/.test(m)) { var a = j("NJACC_ADF_IN_DRAFT:") || []; return "INVOICE \u0e2d\u0e22\u0e39\u0e48\u0e43\u0e19\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e41\u0e25\u0e49\u0e27 : " + a.slice(0, 8).map(function (x) { return (x.invoice_no || "") + " (" + (x.draft || "") + (x.by ? " \u00b7 " + x.by : "") + ")"; }).join(" \u00b7 ") + (a.length > 8 ? " \u2026" : "") + " \u2014 \u0e40\u0e1b\u0e34\u0e14\u0e17\u0e33\u0e15\u0e48\u0e2d\u0e17\u0e35\u0e48\u0e41\u0e17\u0e47\u0e1a \u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07 (DRAFT) \u0e2b\u0e23\u0e37\u0e2d\u0e22\u0e01\u0e40\u0e25\u0e34\u0e01\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e19\u0e31\u0e49\u0e19\u0e01\u0e48\u0e2d\u0e19"; }
  if (/NJACC_ADF_VER/.test(m)) { var w = m.replace(/^.*NJACC_ADF_VER:\s*/, "").trim(); return "\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e19\u0e35\u0e49\u0e16\u0e39\u0e01\u0e41\u0e01\u0e49\u0e44\u0e02\u0e42\u0e14\u0e22\u0e1c\u0e39\u0e49\u0e43\u0e0a\u0e49\u0e2d\u0e37\u0e48\u0e19" + (w ? " (" + w + ")" : "") + " \u2014 \u0e01\u0e23\u0e38\u0e13\u0e32\u0e1b\u0e34\u0e14\u0e41\u0e25\u0e49\u0e27\u0e40\u0e1b\u0e34\u0e14\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e43\u0e2b\u0e21\u0e48"; }
  if (/NJACC_ADF_POSTED/.test(m)) return "\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e19\u0e35\u0e49\u0e2d\u0e2d\u0e01 RECEIPT ADVANCE \u0e41\u0e25\u0e49\u0e27";
  if (/NJACC_ADF_(GONE|NOT_FOUND)/.test(m)) return "\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e19\u0e35\u0e49\u0e16\u0e39\u0e01\u0e22\u0e01\u0e40\u0e25\u0e34\u0e01 / \u0e25\u0e1a\u0e41\u0e25\u0e49\u0e27";
  if (/NJACC_ADF_DELETE_SUPER_ONLY/.test(m)) return "\u0e25\u0e1a\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e44\u0e14\u0e49\u0e40\u0e09\u0e1e\u0e32\u0e30 SUPER_ADMIN";
  if (/NJACC_RADV_EMPTY/.test(m)) return "\u0e44\u0e21\u0e48\u0e21\u0e35\u0e23\u0e32\u0e22\u0e01\u0e32\u0e23 INVOICE";
  if (/njacc_adf1036|PGRST202|schema cache/i.test(m) && !/NJACC_/.test(m)) return "\u0e23\u0e30\u0e1a\u0e1a\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e22\u0e31\u0e07\u0e44\u0e21\u0e48\u0e1e\u0e23\u0e49\u0e2d\u0e21 (\u0e15\u0e49\u0e2d\u0e07\u0e23\u0e31\u0e19 RUN-1036)";
  return RE ? RE(e) : m;
}
export function TX1036(d) { var on = !!(d && d.adf1036) && !(d && d.sub925) && !(d && d.cx1011); return '<button type="button" role="tab" class="radv789-tab radv789-adf1036' + (on ? " active" : "") + '" data-adf1036="1" aria-selected="' + on + '">\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07 (DRAFT)<span class="n1036"></span></button>'; }
export function PN1036() { return '<div id="adf1036" class="p836 adf1036-p" hidden></div>'; }
/* \u0e08\u0e33\u0e19\u0e27\u0e19\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e08\u0e23\u0e34\u0e07\u0e1a\u0e19\u0e41\u0e17\u0e47\u0e1a (\u0e23\u0e30\u0e1a\u0e1a\u0e43\u0e2b\u0e21\u0e48) \u2014 \u0e40\u0e23\u0e35\u0e22\u0e01\u0e40\u0e21\u0e37\u0e48\u0e2d\u0e40\u0e02\u0e49\u0e32\u0e2b\u0e19\u0e49\u0e32 / \u0e1a\u0e31\u0e19\u0e17\u0e36\u0e01 / \u0e22\u0e01\u0e40\u0e25\u0e34\u0e01 / \u0e25\u0e1a / \u0e2d\u0e2d\u0e01\u0e40\u0e2d\u0e01\u0e2a\u0e32\u0e23 / \u0e21\u0e35\u0e23\u0e32\u0e22\u0e01\u0e32\u0e23\u0e40\u0e1b\u0e25\u0e35\u0e48\u0e22\u0e19 (Realtime \u0e40\u0e14\u0e34\u0e21) */
export function NC1036(t, o) {
  try { var z = t && t.querySelector("[data-adf1036] .n1036"); if (!z) return; if (o && o.xls && o.xls()) { z.textContent = ""; return; }
    o.rpc("njacc_adf1036_list", { p: { page: 1, size: 1 } }).then(function (r) { z.isConnected && (z.textContent = Number(r && r.count || 0).toLocaleString("th-TH")); }).catch(function () {}); } catch (e) {}
}
export function VD1036(t, d, o, pre) {
  var p = t && t.querySelector("#adf1036"); if (!p) return !1; css();
  var on = !!(d && d.adf1036) && !(d && d.sub925) && !(d && d.cx1011);
  p.hidden = !on;
  var tb = t.querySelector("[data-adf1036]"); tb && (tb.classList.toggle("active", on), tb.setAttribute("aria-selected", on));
  t.__o1036 = o;
  if (!t.__b1036) {
    t.__b1036 = 1;
    t.addEventListener("click", function (ev) {
      var b = ev.target.closest && ev.target.closest("[data-adf1036]"); if (!b || !t.contains(b)) return;
      ev.preventDefault();
      var c = t.__ctx789, dd = c && c.state; if (!dd || (dd.adf1036 && !dd.sub925 && !dd.cx1011)) return;
      delete dd.sub925; delete dd.cx1011; dd.adf1036 = 1;
      try { t.__o1036.clearSel(); } catch (e) {}   /* \u0e40\u0e1b\u0e25\u0e35\u0e48\u0e22\u0e19\u0e41\u0e16\u0e1a = \u0e25\u0e49\u0e32\u0e07\u0e23\u0e32\u0e22\u0e01\u0e32\u0e23\u0e17\u0e35\u0e48\u0e40\u0e25\u0e37\u0e2d\u0e01 (\u0e01\u0e15\u0e34\u0e01\u0e32\u0e40\u0e14\u0e34\u0e21) */
      c.refresh ? c.refresh() : VD1036(t, dd, t.__o1036);
    });
    var tm = 0, pend = !1, off = function () { window.removeEventListener("njacc:jobs-changed", ev1); document.removeEventListener("visibilitychange", vs1); };
    var go = function () { tm = 0; if (!t.isConnected) { off(); return; } if (document.hidden) { pend = !0; return; } NC1036(t, t.__o1036); var pp = t.querySelector("#adf1036"); pp && !pp.hidden && pp.__rf1036 && pp.__rf1036(); };
    var ev1 = function () { if (!t.isConnected) { off(); return; } tm || (tm = setTimeout(go, 1500)); }, vs1 = function () { if (!t.isConnected) { off(); return; } if (!document.hidden && pend) { pend = !1; go(); } };
    window.addEventListener("njacc:jobs-changed", ev1); document.addEventListener("visibilitychange", vs1);
    NC1036(t, o);
  }
  if (pre || !on) return !1;
  t.querySelectorAll("#ch-kpi,.ch-panel,#radv811,#radv836,.bn850").forEach(function (e) { p.contains(e) || e.classList.add("hd925"); });
  t.querySelectorAll("[data-radv789]").forEach(function (x) { x.classList.remove("active"); x.setAttribute("aria-selected", !1); });
  LP1036(t, p);
  return !0;
}
/* \u2500\u2500 \u0e41\u0e1c\u0e07\u0e23\u0e32\u0e22\u0e01\u0e32\u0e23\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07 \u2500\u2500 */
function LP1036(t, p) {
  var o = t.__o1036, S = p.__s1036 || (p.__s1036 = { q: "", page: 1, size: 20, seq: 0 });
  if (o.xls && o.xls()) { p.innerHTML = '<div class="card empty">\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07 (DRAFT) \u0e02\u0e2d\u0e07 FINANCE \u2014 ADVANCE \u0e43\u0e0a\u0e49\u0e01\u0e31\u0e1a "\u0e23\u0e30\u0e1a\u0e1a\u0e43\u0e2b\u0e21\u0e48 (ACCOUNTING)" \u2014 \u0e01\u0e23\u0e38\u0e13\u0e32\u0e2a\u0e25\u0e31\u0e1a\u0e41\u0e16\u0e1a\u0e22\u0e48\u0e2d\u0e22\u0e40\u0e1b\u0e47\u0e19\u0e23\u0e30\u0e1a\u0e1a\u0e43\u0e2b\u0e21\u0e48</div>'; p.__rf1036 = null; return; }
  if (!p.__w1036) {
    p.__w1036 = 1;
    p.innerHTML = '<div class="card"><div class="adf1036-tb"><input type="search" class="inp" id="adf1036-q" placeholder="\u0e04\u0e49\u0e19\u0e2b\u0e32 : \u0e40\u0e25\u0e02\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07 / INVOICE ADV / \u0e40\u0e25\u0e02\u0e17\u0e35\u0e48\u0e07\u0e32\u0e19 / \u0e25\u0e39\u0e01\u0e04\u0e49\u0e32" autocomplete="off"><button type="button" class="btn btn-o btn-sm" data-rf1036>\u21bb \u0e23\u0e35\u0e40\u0e1f\u0e23\u0e0a</button><span class="cnt" id="adf1036-cnt"></span></div><div id="adf1036-body"><div class="load-row"><div class="spin"></div></div></div></div>';
    var tq = 0;
    p.addEventListener("input", function (ev) { if (ev.target.id !== "adf1036-q") return; clearTimeout(tq); tq = setTimeout(function () { S.q = ev.target.value.trim(); S.page = 1; load(); }, 350); });
    p.addEventListener("click", async function (ev) {
      var b = ev.target.closest && ev.target.closest("button"); if (!b || !p.contains(b)) return; var o2 = t.__o1036;
      if (b.hasAttribute("data-rf1036")) { load(); return; }
      if (b.dataset.pg1036) { S.page = Math.max(1, S.page + Number(b.dataset.pg1036)); load(); return; }
      var tr = b.closest("tr[data-id]"), id = tr && tr.dataset.id, row = id && (S.rows || []).find(function (x) { return x.id === id; }); if (!row) return;
      if (b.dataset.op1036) {   /* \u0e40\u0e1b\u0e34\u0e14\u0e14\u0e39 / \u0e17\u0e33\u0e15\u0e48\u0e2d : \u0e02\u0e49\u0e2d\u0e21\u0e39\u0e25\u0e25\u0e48\u0e32\u0e2a\u0e38\u0e14\u0e08\u0e32\u0e01 Server */
        if (b.disabled) return; b.disabled = !0;
        try { var g = await o2.rpc("njacc_adf1036_get", { p: { id: id } }); if (g.status !== "DRAFT") throw new Error("NJACC_ADF_GONE"); if (!(g.job_ids || []).length) throw new Error("NJACC_RADV_EMPTY"); await o2.open(g); }
        catch (e) { o2.toast("\u0e40\u0e1b\u0e34\u0e14\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e44\u0e21\u0e48\u0e2a\u0e33\u0e40\u0e23\u0e47\u0e08 \u2014 " + E1036(e), "err"); load(); }
        finally { b.disabled = !1; }
        return;
      }
      if (b.dataset.ask1036) {   /* \u0e22\u0e01\u0e40\u0e25\u0e34\u0e01 / \u0e25\u0e1a : \u0e22\u0e37\u0e19\u0e22\u0e31\u0e19\u0e43\u0e19\u0e41\u0e16\u0e27 */
        var md = b.dataset.ask1036, ac = tr.querySelector(".adf1036-ac");
        ac.innerHTML = '<span class="adf1036-cf">' + (md === "delete" ? "\u0e25\u0e1a\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e19\u0e35\u0e49 ?" : "\u0e22\u0e01\u0e40\u0e25\u0e34\u0e01\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e19\u0e35\u0e49 ?") + ' (INVOICE \u0e01\u0e25\u0e31\u0e1a\u0e44\u0e1b\u0e17\u0e33\u0e23\u0e32\u0e22\u0e01\u0e32\u0e23\u0e44\u0e14\u0e49 \u00b7 \u0e44\u0e21\u0e48\u0e25\u0e1a INVOICE)</span><button type="button" class="btn btn-sm ' + (md === "delete" ? "dl" : "cn") + '" data-do1036="' + md + '">\u0e22\u0e37\u0e19\u0e22\u0e31\u0e19</button><button type="button" class="btn btn-sm btn-o" data-no1036>\u0e44\u0e21\u0e48</button>';
        return;
      }
      if (b.hasAttribute("data-no1036")) { draw(); return; }
      if (b.dataset.do1036) {
        if (b.disabled) return; b.disabled = !0;
        try { await o2.rpc("njacc_adf1036_close", { p: { id: id, ver: row.ver, mode: b.dataset.do1036 } }); o2.toast((b.dataset.do1036 === "delete" ? "\u0e25\u0e1a" : "\u0e22\u0e01\u0e40\u0e25\u0e34\u0e01") + "\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07 " + row.draft_label + " \u0e41\u0e25\u0e49\u0e27 \u2014 INVOICE \u0e01\u0e25\u0e31\u0e1a\u0e44\u0e1b\u0e17\u0e33\u0e23\u0e32\u0e22\u0e01\u0e32\u0e23\u0e44\u0e14\u0e49", "ok"); }
        catch (e) { o2.toast((b.dataset.do1036 === "delete" ? "\u0e25\u0e1a" : "\u0e22\u0e01\u0e40\u0e25\u0e34\u0e01") + "\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e44\u0e21\u0e48\u0e2a\u0e33\u0e40\u0e23\u0e47\u0e08 \u2014 " + E1036(e), "err"); }
        load(); NC1036(t, o2);
      }
    });
  }
  var body = p.querySelector("#adf1036-body"), cnt = p.querySelector("#adf1036-cnt");
  function draw() {
    var r = S.res || {}, rows = S.rows || [], pages = Math.max(1, Math.ceil(Number(r.total || 0) / S.size));
    cnt.textContent = "\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e17\u0e31\u0e49\u0e07\u0e2b\u0e21\u0e14 " + Number(r.count || 0).toLocaleString("th-TH") + " \u0e23\u0e32\u0e22\u0e01\u0e32\u0e23";
    var z = t.querySelector("[data-adf1036] .n1036"); z && (z.textContent = Number(r.count || 0).toLocaleString("th-TH"));
    if (!rows.length) { body.innerHTML = '<div class="empty">' + (S.q ? "\u0e44\u0e21\u0e48\u0e1e\u0e1a\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e15\u0e32\u0e21\u0e04\u0e33\u0e04\u0e49\u0e19" : "\u0e22\u0e31\u0e07\u0e44\u0e21\u0e48\u0e21\u0e35\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07 \u2014 \u0e40\u0e25\u0e37\u0e2d\u0e01\u0e23\u0e32\u0e22\u0e01\u0e32\u0e23\u0e17\u0e35\u0e48\u0e41\u0e17\u0e47\u0e1a \u0e23\u0e2d\u0e23\u0e31\u0e1a\u0e0a\u0e33\u0e23\u0e30 \u2192 ADVANCE PDF \u2192 \ud83d\udcbe \u0e1a\u0e31\u0e19\u0e17\u0e36\u0e01\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07") + "</div>"; return; }
    body.innerHTML = '<div class="tbl-wrap"><table class="tbl adf1036-t"><thead><tr><th>\u0e40\u0e25\u0e02\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07</th><th>\u0e25\u0e39\u0e01\u0e04\u0e49\u0e32</th><th class="r">INVOICE</th><th class="r">\u0e40\u0e2d\u0e01\u0e2a\u0e32\u0e23 (\u0e09\u0e1a\u0e31\u0e1a)</th><th class="r">ADVANCE \u0e23\u0e27\u0e21</th><th>\u0e27\u0e31\u0e19\u0e17\u0e35\u0e48\u0e40\u0e2d\u0e01\u0e2a\u0e32\u0e23</th><th>\u0e27\u0e34\u0e18\u0e35\u0e23\u0e31\u0e1a\u0e0a\u0e33\u0e23\u0e30</th><th>\u0e1c\u0e39\u0e49\u0e2a\u0e23\u0e49\u0e32\u0e07</th><th>\u0e41\u0e01\u0e49\u0e44\u0e02\u0e25\u0e48\u0e32\u0e2a\u0e38\u0e14</th><th class="r">\u0e08\u0e31\u0e14\u0e01\u0e32\u0e23</th></tr></thead><tbody>'
      + rows.map(function (x) {
        return '<tr data-id="' + H(x.id) + '"><td class="lb">' + H(x.draft_label) + '</td><td class="cu">' + H(x.customer_names || "-") + '</td><td class="r">' + Number(x.item_count || 0) + '</td><td class="r">' + Number(x.doc_count || 0) + '</td><td class="r t-b">' + M(x.total_amount) + "</td><td>" + (D(x.receipt_date) || '<span class="t-3">\u0e22\u0e31\u0e07\u0e44\u0e21\u0e48\u0e23\u0e30\u0e1a\u0e38</span>') + "</td><td>" + (x.payment_method ? H(PMT[x.payment_method] || x.payment_method) : '<span class="t-3">\u0e22\u0e31\u0e07\u0e44\u0e21\u0e48\u0e23\u0e30\u0e1a\u0e38</span>')
          + "</td><td>" + H(x.created_by_name || "-") + "<small>" + H(DT(x.created_at)) + "</small></td><td>" + H(x.updated_by_name || "-") + "<small>" + H(DT(x.updated_at)) + '</small></td><td><div class="adf1036-ac"><button type="button" class="btn btn-sm op" data-op1036="1">\ud83d\udcc2 \u0e40\u0e1b\u0e34\u0e14 / \u0e17\u0e33\u0e15\u0e48\u0e2d</button>'
          + (r.can_edit ? '<button type="button" class="btn btn-sm cn" data-ask1036="cancel">\u0e22\u0e01\u0e40\u0e25\u0e34\u0e01\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07</button>' : "") + (r.can_delete ? '<button type="button" class="btn btn-sm dl" data-ask1036="delete">\ud83d\uddd1 \u0e25\u0e1a</button>' : "") + "</div></td></tr>";
      }).join("") + "</tbody></table></div>"
      + (pages > 1 ? '<div class="adf1036-tb" style="margin:10px 0 0;justify-content:flex-end"><button type="button" class="btn btn-o btn-sm" data-pg1036="-1"' + (S.page <= 1 ? " disabled" : "") + ">\u25c0</button><span>\u0e2b\u0e19\u0e49\u0e32 " + S.page + " / " + pages + '</span><button type="button" class="btn btn-o btn-sm" data-pg1036="1"' + (S.page >= pages ? " disabled" : "") + ">\u25b6</button></div>" : "");
  }
  async function load() {
    var my = ++S.seq, o2 = t.__o1036;
    try { var r = await o2.rpc("njacc_adf1036_list", { p: { q: S.q, page: S.page, size: S.size } }); if (my !== S.seq || !p.isConnected) return; S.res = r || {}; S.rows = (r && r.rows) || []; draw(); }
    catch (e) { if (my !== S.seq) return; body.innerHTML = '<div class="empty">\u0e42\u0e2b\u0e25\u0e14\u0e23\u0e32\u0e22\u0e01\u0e32\u0e23\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e44\u0e21\u0e48\u0e2a\u0e33\u0e40\u0e23\u0e47\u0e08 \u2014 ' + H(E1036(e)) + "</div>"; }
  }
  p.__rf1036 = load; load();
}
/* \u2500\u2500 \u0e2b\u0e19\u0e49\u0e32\u0e15\u0e48\u0e32\u0e07 ADVANCE PDF (RO788 \u0e40\u0e14\u0e34\u0e21) : \u0e2a\u0e48\u0e27\u0e19\u0e40\u0e2a\u0e23\u0e34\u0e21\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07 \u2014 c = \u0e1a\u0e23\u0e34\u0e1a\u0e17\u0e02\u0e2d\u0e07\u0e2b\u0e19\u0e49\u0e32\u0e15\u0e48\u0e32\u0e07 \u2500\u2500 */
export function AW1036(c) {
  css();
  var st = c.st, q = c.q, pf = c.pf, warned = !1, chk = 0;
  var sv = function () { return q("#adf1036-save"); };
  pf.insertAdjacentHTML("afterbegin", '<div class="adf1036-bar" id="adf1036-bar" hidden></div>');
  var bar = function () {
    var b = q("#adf1036-bar"); if (!b) return; var d = st.dr;
    if (!d) { b.hidden = !0; return; }
    b.hidden = !1;
    b.innerHTML = "<span>\ud83d\udcdd \u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07 <b>" + H(d.draft_label || "") + "</b> \u00b7 \u0e2a\u0e23\u0e49\u0e32\u0e07\u0e42\u0e14\u0e22 " + H(d.created_by_name || "-") + (d.created_at ? " (" + H(DT(d.created_at)) + ")" : "") + " \u00b7 \u0e41\u0e01\u0e49\u0e44\u0e02\u0e25\u0e48\u0e32\u0e2a\u0e38\u0e14 " + H(d.updated_by_name || "-") + (d.updated_at ? " (" + H(DT(d.updated_at)) + ")" : "")
      + ' \u00b7 \u0e22\u0e31\u0e07\u0e44\u0e21\u0e48\u0e2d\u0e2d\u0e01\u0e40\u0e25\u0e02 ADV \u00b7 \u0e22\u0e31\u0e07\u0e44\u0e21\u0e48\u0e40\u0e1b\u0e25\u0e35\u0e48\u0e22\u0e19 PAID</span>' + (st.dirty ? '<span class="dy">\u25cf \u0e21\u0e35\u0e01\u0e32\u0e23\u0e41\u0e01\u0e49\u0e44\u0e02\u0e17\u0e35\u0e48\u0e22\u0e31\u0e07\u0e44\u0e21\u0e48\u0e1a\u0e31\u0e19\u0e17\u0e36\u0e01</span>' : "") + (st.done ? "" : '<span class="sp"><button type="button" class="btn btn-sm adf1036-sv" id="adf1036-add">\u2795 \u0e40\u0e1e\u0e34\u0e48\u0e21 INVOICE</button></span>');
    var ad = q("#adf1036-add"); ad && (ad.onclick = pick);
  };
  var sync = function () {
    var b = sv(); if (!b) return; var bad = (st.inDraft || []).length > 0;
    b.hidden = !!st.done || !!(c.one && c.one.length && !st.dr);
    b.disabled = !!st.busy || !!st.done || !st.pv || !st.pv.groups.length || !!st.pv.errors.length || bad;
    b.textContent = st.dr ? "\ud83d\udcbe \u0e1a\u0e31\u0e19\u0e17\u0e36\u0e01\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07 (\u0e2d\u0e31\u0e1b\u0e40\u0e14\u0e15 " + (st.dr.draft_label || "") + ")" : "\ud83d\udcbe \u0e1a\u0e31\u0e19\u0e17\u0e36\u0e01\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07";
    b.title = bad ? "\u0e21\u0e35\u0e23\u0e32\u0e22\u0e01\u0e32\u0e23\u0e17\u0e35\u0e48\u0e2d\u0e22\u0e39\u0e48\u0e43\u0e19\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e2d\u0e37\u0e48\u0e19" : st.pv && st.pv.errors.length ? "\u0e21\u0e35\u0e23\u0e32\u0e22\u0e01\u0e32\u0e23\u0e17\u0e35\u0e48\u0e2d\u0e2d\u0e01\u0e40\u0e2d\u0e01\u0e2a\u0e32\u0e23\u0e44\u0e21\u0e48\u0e44\u0e14\u0e49 \u2014 \u0e19\u0e33\u0e2d\u0e2d\u0e01\u0e01\u0e48\u0e2d\u0e19\u0e1a\u0e31\u0e19\u0e17\u0e36\u0e01\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07" : "\u0e1a\u0e31\u0e19\u0e17\u0e36\u0e01\u0e44\u0e27\u0e49\u0e17\u0e33\u0e15\u0e48\u0e2d\u0e20\u0e32\u0e22\u0e2b\u0e25\u0e31\u0e07 \u2014 \u0e22\u0e31\u0e07\u0e44\u0e21\u0e48\u0e2d\u0e2d\u0e01\u0e40\u0e25\u0e02 \u00b7 \u0e22\u0e31\u0e07\u0e44\u0e21\u0e48\u0e40\u0e1b\u0e25\u0e35\u0e48\u0e22\u0e19 PAID";
    if (bad) { var ok = q("#radv788-ok"); ok && (ok.disabled = !0, ok.title = "\u0e21\u0e35\u0e23\u0e32\u0e22\u0e01\u0e32\u0e23\u0e17\u0e35\u0e48\u0e2d\u0e22\u0e39\u0e48\u0e43\u0e19\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e2d\u0e37\u0e48\u0e19"); }
    bar();
  };
  var save = async function (quiet) {
    if (st.busy && !quiet) return null; var was = st.busy; st.busy = !0; c.sync();
    try {
      var ids = c.ids(), r = await c.rpc("njacc_adf1036_save", { p: { draft_id: st.dr ? st.dr.id : null, ver: st.dr ? st.dr.ver : null, job_ids: ids, receipt_date: q("#radv788-date").value || null, payment_method: q("#radv788-method").value || null } });
      st.dr = Object.assign({}, st.dr || {}, r, { saved: null }); st.dirty = !1;
      if (!(c.one && c.one.length)) { try { ids.forEach(function (i) { c.sel.delete(String(i)); }); c.rs(); } catch (e) {} }
      try { c.changed(); } catch (e) {}
      quiet || c.toast("\u0e1a\u0e31\u0e19\u0e17\u0e36\u0e01\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07 " + (r.draft_label || "") + " \u0e41\u0e25\u0e49\u0e27 \u2014 \u0e22\u0e31\u0e07\u0e44\u0e21\u0e48\u0e2d\u0e2d\u0e01\u0e40\u0e25\u0e02 ADV \u00b7 \u0e22\u0e31\u0e07\u0e44\u0e21\u0e48\u0e40\u0e1b\u0e25\u0e35\u0e48\u0e22\u0e19 PAID \u00b7 \u0e40\u0e1b\u0e34\u0e14\u0e17\u0e33\u0e15\u0e48\u0e2d\u0e44\u0e14\u0e49\u0e17\u0e35\u0e48\u0e41\u0e17\u0e47\u0e1a \u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07 (DRAFT)", "ok");
      return r;
    } catch (e) {
      if (quiet) throw new Error(E1036(e, c.RE));
      c.toast("\u0e1a\u0e31\u0e19\u0e17\u0e36\u0e01\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e44\u0e21\u0e48\u0e2a\u0e33\u0e40\u0e23\u0e47\u0e08 \u2014 " + E1036(e, c.RE), "err");
      if (/NJACC_RADV_INVALID|NJACC_ADF_IN_DRAFT/.test(String(e && e.message || e))) { st.busy = was; await c.load(); }
      return null;
    } finally { st.busy = was; c.sync(); }
  };
  var b0 = sv(); b0 && (b0.onclick = function () { save(!1); });
  /* \u2795 \u0e40\u0e1e\u0e34\u0e48\u0e21 INVOICE (\u0e40\u0e09\u0e1e\u0e32\u0e30\u0e2b\u0e19\u0e49\u0e32\u0e15\u0e48\u0e32\u0e07\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07) : \u0e23\u0e32\u0e22\u0e01\u0e32\u0e23\u0e17\u0e35\u0e48\u0e22\u0e31\u0e07\u0e2d\u0e2d\u0e01 RECEIPT ADVANCE \u0e44\u0e14\u0e49 \u0e41\u0e25\u0e30\u0e44\u0e21\u0e48\u0e2d\u0e22\u0e39\u0e48\u0e43\u0e19\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e2d\u0e37\u0e48\u0e19 \u2014 \u0e15\u0e23\u0e27\u0e08\u0e17\u0e35\u0e48 Server */
  var pick = function () {
    if (st.busy || st.done) return; var old = pf.querySelector(".adf1036-pk"); if (old) { old.remove(); return; }
    var bx = q("#adf1036-bar"); bx.insertAdjacentHTML("afterend", '<div class="adf1036-pk"><div class="hd"><b>\u2795 \u0e40\u0e1e\u0e34\u0e48\u0e21 INVOICE \u0e43\u0e19\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07</b><input type="search" class="inp" placeholder="\u0e04\u0e49\u0e19\u0e2b\u0e32 : INVOICE ADV / \u0e40\u0e25\u0e02\u0e17\u0e35\u0e48\u0e07\u0e32\u0e19 / \u0e25\u0e39\u0e01\u0e04\u0e49\u0e32" autocomplete="off"></div><div class="ls"><div class="load-row"><div class="spin"></div></div></div><div class="ft"><button type="button" class="btn btn-o btn-sm" data-pkc>\u0e1b\u0e34\u0e14</button><button type="button" class="btn btn-sm adf1036-sv" data-pka disabled>\u0e40\u0e1e\u0e34\u0e48\u0e21\u0e23\u0e32\u0e22\u0e01\u0e32\u0e23\u0e17\u0e35\u0e48\u0e40\u0e25\u0e37\u0e2d\u0e01</button></div></div>');
    var pk = pf.querySelector(".adf1036-pk"), ls = pk.querySelector(".ls"), inp = pk.querySelector("input"), add = pk.querySelector("[data-pka]"), sq = 0, tq = 0;
    var ld = async function () {
      var my = ++sq; ls.innerHTML = '<div class="load-row"><div class="spin"></div></div>';
      try {
        var r = await c.rpc("njacc_adf1036_pick", { p: { q: inp.value.trim(), draft_id: st.dr ? st.dr.id : null } }); if (my !== sq || !pk.isConnected) return;
        var cur = c.ids().map(String), rows = ((r && r.rows) || []).filter(function (x) { return cur.indexOf(String(x.job_id)) < 0; });
        ls.innerHTML = rows.length ? rows.map(function (x) { return '<label><input type="checkbox" value="' + H(x.job_id) + '"><span><b>' + H(x.invoice_no) + "</b></span><span>" + H(D(x.invoice_date)) + '</span><span class="t-3">' + H(x.job_no || "") + "</span><span>" + H(x.customer_name || "") + '</span><span class="r">' + M(x.amount) + "</span></label>"; }).join("") : '<div class="empty">\u0e44\u0e21\u0e48\u0e21\u0e35 INVOICE \u0e17\u0e35\u0e48\u0e40\u0e1e\u0e34\u0e48\u0e21\u0e44\u0e14\u0e49</div>';
        add.disabled = !0;
      } catch (e) { if (my === sq) ls.innerHTML = '<div class="empty">' + H(E1036(e, c.RE)) + "</div>"; }
    };
    inp.oninput = function () { clearTimeout(tq); tq = setTimeout(ld, 350); };
    ls.onchange = function () { add.disabled = !ls.querySelector("input:checked"); };
    pk.querySelector("[data-pkc]").onclick = function () { pk.remove(); };
    add.onclick = function () { var v = [].slice.call(ls.querySelectorAll("input:checked")).map(function (x) { return x.value; }); if (!v.length) return; c.setIds(c.ids().concat(v)); st.dirty = !0; st.seen = !1; pk.remove(); c.load(); };
    ld(); inp.focus();
  };
  return {
    th: function () { return st.dr && !st.done ? "<th></th>" : ""; },
    rm: function (x) { return st.dr && !st.done ? '<td class="center"><button type="button" class="adf1036-x" data-rm1036="' + H(x.job_id) + '" title="\u0e19\u0e33 INVOICE \u0e19\u0e35\u0e49\u0e2d\u0e2d\u0e01\u0e08\u0e32\u0e01\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07">\u2715</button></td>' : ""; },
    dirty: function () { if (st.dr) { st.dirty = !0; } },
    sync: sync,
    drawn: function () {   /* \u0e2b\u0e25\u0e31\u0e07\u0e27\u0e32\u0e14\u0e23\u0e32\u0e22\u0e01\u0e32\u0e23 : \u2715 \u0e19\u0e33\u0e2d\u0e2d\u0e01 \u00b7 \u0e40\u0e15\u0e37\u0e2d\u0e19\u0e23\u0e32\u0e22\u0e01\u0e32\u0e23\u0e17\u0e35\u0e48\u0e2d\u0e22\u0e39\u0e48\u0e43\u0e19\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e2d\u0e37\u0e48\u0e19 \u00b7 \u0e40\u0e15\u0e37\u0e2d\u0e19\u0e02\u0e49\u0e2d\u0e21\u0e39\u0e25\u0e15\u0e49\u0e19\u0e17\u0e32\u0e07\u0e40\u0e1b\u0e25\u0e35\u0e48\u0e22\u0e19\u0e08\u0e32\u0e01\u0e15\u0e2d\u0e19\u0e1a\u0e31\u0e19\u0e17\u0e36\u0e01\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07 */
      c.sum.querySelectorAll("[data-rm1036]").forEach(function (b) { b.onclick = function () {
        if (st.busy || st.done) return; var ids = c.ids();
        if (ids.length <= 1) { c.toast("\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e15\u0e49\u0e2d\u0e07\u0e21\u0e35\u0e2d\u0e22\u0e48\u0e32\u0e07\u0e19\u0e49\u0e2d\u0e22 1 INVOICE \u2014 \u0e2b\u0e32\u0e01\u0e44\u0e21\u0e48\u0e15\u0e49\u0e2d\u0e07\u0e01\u0e32\u0e23\u0e41\u0e25\u0e49\u0e27\u0e43\u0e2b\u0e49\u0e22\u0e01\u0e40\u0e25\u0e34\u0e01\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e17\u0e35\u0e48\u0e41\u0e17\u0e47\u0e1a \u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07 (DRAFT)", "err"); return; }
        c.setIds(ids.filter(function (z) { return String(z) !== b.dataset.rm1036; })); st.dirty = !0; st.seen = !1; c.load(); }; });
      var d = st.dr, p = st.pv;
      if (d && d.saved_groups && p && !warned) {
        warned = !0; var was = {}, now = {}, ch = [];
        (d.saved_groups || []).forEach(function (g) { (g.items || []).forEach(function (x) { was[x.job_id] = x; }); });
        (p.groups || []).forEach(function (g) { (g.items || []).forEach(function (x) { now[x.job_id] = x; }); });
        Object.keys(was).forEach(function (k) { var a = was[k], b = now[k]; if (b && Math.round(Number(a.amount) * 100) !== Math.round(Number(b.amount) * 100)) ch.push(H(a.invoice_no || "") + " : " + M(a.amount) + " \u2192 " + M(b.amount)); });
        var gone = (p.errors || []).filter(function (e) { return was[e.job_id]; }).map(function (e) { return H((e.invoice_no || e.job_no || "") + " \u2014 " + (e.reason || "")); });
        if (ch.length || gone.length) c.sum.insertAdjacentHTML("afterbegin", '<div class="adf1036-w n"><b>\u26a0 \u0e02\u0e49\u0e2d\u0e21\u0e39\u0e25\u0e15\u0e49\u0e19\u0e17\u0e32\u0e07\u0e40\u0e1b\u0e25\u0e35\u0e48\u0e22\u0e19\u0e08\u0e32\u0e01\u0e15\u0e2d\u0e19\u0e1a\u0e31\u0e19\u0e17\u0e36\u0e01\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07 \u2014 \u0e01\u0e23\u0e38\u0e13\u0e32\u0e15\u0e23\u0e27\u0e08\u0e2a\u0e2d\u0e1a\u0e01\u0e48\u0e2d\u0e19\u0e22\u0e37\u0e19\u0e22\u0e31\u0e19</b><ul>' + ch.concat(gone).map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul></div>");
      }
      var my = ++chk, ids2 = c.ids();
      c.rpc("njacc_adf1036_check", { p: { job_ids: ids2, draft_id: d ? d.id : null } }).then(function (r) {
        if (my !== chk || st.done) return; st.inDraft = (r && r.in_draft) || [];
        var o = c.sum.querySelector(".adf1036-w.d"); o && o.remove();
        if (st.inDraft.length) {
          c.sum.insertAdjacentHTML("afterbegin", '<div class="adf1036-w d"><b>\u26a0 \u0e23\u0e32\u0e22\u0e01\u0e32\u0e23\u0e17\u0e35\u0e48\u0e2d\u0e22\u0e39\u0e48\u0e43\u0e19\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07\u0e2d\u0e37\u0e48\u0e19 (' + st.inDraft.length + ") \u2014 \u0e17\u0e33\u0e23\u0e32\u0e22\u0e01\u0e32\u0e23\u0e0b\u0e49\u0e33\u0e44\u0e21\u0e48\u0e44\u0e14\u0e49</b><ul>" + st.inDraft.map(function (x) { return "<li>" + H(x.invoice_no || "") + " \u2014 " + H(x.draft || "") + (x.by ? " \u00b7 " + H(x.by) : "") + "</li>"; }).join("") + '</ul><button type="button" class="btn btn-sm btn-o" data-dp1036>\u0e19\u0e33\u0e23\u0e32\u0e22\u0e01\u0e32\u0e23\u0e40\u0e2b\u0e25\u0e48\u0e32\u0e19\u0e35\u0e49\u0e2d\u0e2d\u0e01\u0e08\u0e32\u0e01\u0e23\u0e32\u0e22\u0e01\u0e32\u0e23\u0e17\u0e35\u0e48\u0e40\u0e25\u0e37\u0e2d\u0e01</button> <span>\u0e2b\u0e23\u0e37\u0e2d\u0e40\u0e1b\u0e34\u0e14\u0e17\u0e33\u0e15\u0e48\u0e2d\u0e17\u0e35\u0e48\u0e41\u0e17\u0e47\u0e1a \u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07 (DRAFT)</span></div>');
          var dp = c.sum.querySelector("[data-dp1036]"); dp && (dp.onclick = function () { var bad = st.inDraft.map(function (x) { return String(x.job_id); }), rest = c.ids().filter(function (z) { return bad.indexOf(String(z)) < 0; });
            try { bad.forEach(function (i) { c.sel.delete(i); }); c.rs(); } catch (e) {}
            st.inDraft = []; c.setIds(rest); rest.length ? c.load() : (c.sum.innerHTML = '<div class="empty">\u0e44\u0e21\u0e48\u0e21\u0e35\u0e23\u0e32\u0e22\u0e01\u0e32\u0e23\u0e17\u0e35\u0e48\u0e40\u0e25\u0e37\u0e2d\u0e01</div>', st.pv = null, c.sync()); });
        }
        c.sync();
      }).catch(function () { st.inDraft = []; });   /* \u0e22\u0e31\u0e07\u0e44\u0e21\u0e48\u0e23\u0e31\u0e19 RUN-1036 = \u0e44\u0e21\u0e48\u0e21\u0e35\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07 \u2192 \u0e17\u0e33\u0e07\u0e32\u0e19\u0e41\u0e1a\u0e1a\u0e40\u0e14\u0e34\u0e21 */
    },
    issue: async function (a) {   /* \u0e22\u0e37\u0e19\u0e22\u0e31\u0e19\u0e2d\u0e2d\u0e01 RECEIPT ADVANCE : \u0e44\u0e21\u0e48\u0e21\u0e35\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07 = \u0e1f\u0e31\u0e07\u0e01\u0e4c\u0e0a\u0e31\u0e19\u0e40\u0e14\u0e34\u0e21 \u00b7 \u0e21\u0e35\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07 = \u0e1a\u0e31\u0e19\u0e17\u0e36\u0e01\u0e01\u0e32\u0e23\u0e41\u0e01\u0e49\u0e44\u0e02\u0e17\u0e35\u0e48\u0e04\u0e49\u0e32\u0e07 \u0e41\u0e25\u0e49\u0e27\u0e2d\u0e2d\u0e01\u0e40\u0e2d\u0e01\u0e2a\u0e32\u0e23 + \u0e1b\u0e34\u0e14\u0e09\u0e1a\u0e31\u0e1a\u0e23\u0e48\u0e32\u0e07 \u0e43\u0e19\u0e18\u0e38\u0e23\u0e01\u0e23\u0e23\u0e21\u0e40\u0e14\u0e35\u0e22\u0e27 */
      if (!st.dr) { try { return await c.rpc("njacc_radv788_issue", { p: a }); } catch (e) { if (/NJACC_ADF_/.test(String(e && e.message || e))) throw new Error(E1036(e)); throw e; } }
      if (st.dirty) await save(!0);
      try {
        var r = await c.rpc("njacc_adf1036_post", { p: { draft_id: st.dr.id, ver: st.dr.ver, request_id: a.request_id, receipt_date: a.receipt_date, payment_method: a.payment_method, issuer: a.issuer, expected: a.expected } });
        st.posted = st.dr; st.dr = null; st.dirty = !1; try { c.changed(); } catch (e2) {}
        return r;
      } catch (e) { if (/NJACC_ADF_/.test(String(e && e.message || e))) throw new Error(E1036(e)); throw e; }
    }
  };
}
