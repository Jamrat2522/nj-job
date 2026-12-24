/* ═══ ★ [local316] TRANSPORT — DSV LOAD : PASTE JOB NO. · AUTO MATCH JOB NO. · ใบวางบิล + ใบส่ง · ทะเบียนใบส่ง (ไฟล์แยก dsv-note.js · IIFE · id/class dsvn-*)
   • งานเอกสารเท่านั้น: ไม่เขียน dsv_jobs / dsv_tx · ไม่คำนวณยอดเงินของ DSV LOAD · ไม่หักเงิน · ไม่คืนเงิน
   • เชื่อม JOB ด้วย Primary Key (dsv_jobs.id) · เขียนข้อมูลใบส่งผ่าน RPC dsv_note_* เท่านั้น (ตรวจสิทธิ์ที่ฐานข้อมูล · Transaction เดียว)
   • ตาราง: dsv_notes / dsv_note_items / dsv_note_files (RUN-314-dsv-notes.sql + RUN-315-dsv-billing.sql)
   • ทุกหน้าของระบบใบส่งเรียงตาม "วันที่เปิดงาน" ล่าสุด → เก่าสุด (วันเดียวกัน: เวลาเปิดงานล่าสุดก่อน → JOB NO. มาก → น้อย) เรียงทั้งชุดก่อนแบ่งหน้า ═══ */
(function(){
  'use strict';
  const B = () => window.__dsvBridge || null;
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const r2 = x => Math.round(((Number(x) || 0) + Number.EPSILON) * 100) / 100;
  const money = v => (Number(v) || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const dmy = s => /^\d{4}-\d{2}-\d{2}/.test(String(s || '')) ? String(s).slice(8, 10) + '/' + String(s).slice(5, 7) + '/' + String(s).slice(0, 4) : '';
  const today = () => { try { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); } catch (_) { return new Date().toISOString().slice(0, 10); } };
  const say = (m, t) => { const b = B(); if (b && b.say) b.say(m, t); };
  /* วันที่เปิดงาน มาก → น้อย · ไม่มีวันที่เปิดงาน = ท้ายสุด (ไม่เดาวันที่) */
  const byOpenDesc = (a, b) => String(b.open_date || '').localeCompare(String(a.open_date || '')) || String(b.created_at || '').localeCompare(String(a.created_at || '')) || String(b.job_no || '').localeCompare(String(a.job_no || ''));
  const normJob = x => String(x == null ? '' : x).replace(/\u00a0/g, ' ').trim().toUpperCase();
  const METHOD = { MANUAL: 'เลือกเอง', PASTE: 'PASTE JOB NO.', AUTO: 'AUTO MATCH JOB NO.' };
  const PER = 10, BUCKET = 'dsv-slips', MAXF = 10 * 1024 * 1024, MIME = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', pdf: 'application/pdf' };
  const ST_NOTE = { ISSUED: ['🟠 รอส่ง', 'w'], DELIVERED: ['🟢 ส่งแล้ว', 'g'], CANCELLED: ['🔴 ยกเลิก', 'r'] };
  const ST_JOB = { NONE: ['🟠 รอออกใบส่ง', 'w'], ISSUED: ['🔵 ออกใบส่งแล้ว', 'b'], DELIVERED: ['🟢 ส่งลูกค้าแล้ว', 'g'] };

  const N = { view: 'all', notes: [], items: [], files: [], byJob: new Map(), ok: null, err: '', loading: null, sel: new Map(), cust: '', custTouched: false, remark: '',
              pf: { q: '', mode: '', from: '', to: '' }, pp: 1, method: 'MANUAL', onlySel: false, auto: null, rf: { q: '', from: '', to: '', st: '' }, rp: 1, busy: false, built: false, sig: '' };

  /* ── ข้อมูล ── */
  async function fetchNotes(){
    const b = B(); if (!b) return false;
    try {
      const [a, i, f] = await Promise.all([
        b.sb.from('dsv_notes').select('*').eq('app_code', 'dsvload').order('id', { ascending: false }),
        b.sb.from('dsv_note_items').select('*').eq('app_code', 'dsvload').order('note_id', { ascending: true }).order('line_no', { ascending: true }),
        b.sb.from('dsv_note_files').select('*').eq('app_code', 'dsvload').order('id', { ascending: true })]);
      const e = a.error || i.error || f.error;
      if (e){ N.ok = false; N.err = /does not exist|relation|not found|schema cache/i.test(String(e.message || '')) ? 'ยังไม่ได้ติดตั้งฐานข้อมูลใบส่ง — ต้องรัน RUN-314-dsv-notes.sql ที่ Supabase ก่อน' : 'โหลดข้อมูลใบส่งไม่สำเร็จ: ' + (e.message || ''); N.notes = []; N.items = []; N.files = []; }
      else { N.ok = true; N.err = ''; N.notes = a.data || []; N.items = i.data || []; N.files = (f.data || []).filter(x => !x.is_deleted); }
    } catch (e){ N.ok = false; N.err = 'เชื่อมต่อฐานข้อมูลไม่ได้: ' + String(e && e.message || e); }
    index(); return N.ok;
  }
  function index(){
    const nb = new Map(N.notes.map(n => [String(n.id), n])); N.byJob = new Map();
    for (const it of N.items) if (it.active){ const n = nb.get(String(it.note_id)); if (n && n.status !== 'CANCELLED') N.byJob.set(String(it.job_id), { note: n, item: it }); }
    for (const k of [...N.sel.keys()]) if (N.byJob.has(k) || !jobs().some(j => String(j.id) === k)) N.sel.delete(k);   /* JOB ที่ออกใบส่งไปแล้ว / ถูกลบ → เอาออกจากรายการเลือก */
  }
  const jobs = () => { const b = B(); return b ? (b.jobs() || []) : []; };
  const pending = () => jobs().filter(j => !N.byJob.has(String(j.id)));
  const itemsOf = n => N.items.filter(i => String(i.note_id) === String(n.id)).sort((a, b) => a.line_no - b.line_no);
  const filesOf = n => N.files.filter(f => String(f.note_id) === String(n.id));
  /* สถานะใบส่งของ JOB — ใช้แสดงผลในหน้ารายการทั้งหมดเท่านั้น (ไม่ใช้เป็นเงื่อนไขตัด JOB) */
  window.__dsvNoteInfo = function(jobId){ const x = N.byJob.get(String(jobId)); if (!x) return { no: '', bill: '', st: 'NONE', label: ST_JOB.NONE[0], cls: ST_JOB.NONE[1] }; const k = x.note.status === 'DELIVERED' ? 'DELIVERED' : 'ISSUED'; return { no: x.note.note_no, bill: x.note.bill_no || '', st: k, label: ST_JOB[k][0], cls: ST_JOB[k][1] }; };
  function defaultCust(){ const b = B(), tx = b ? (b.tx() || []) : []; for (let i = tx.length - 1; i >= 0; i--){ const t = tx[i]; if (!t.is_void && t.kind === 'IN' && String(t.customer_name || '').trim()) return String(t.customer_name).trim(); } return ''; }

  /* ── โครงหน้าจอ ── */
  const CSS = `
  #tab-dsvload .dsvn-menu{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0 10px}
  #tab-dsvload .dsvn-menu button{height:40px;padding:0 16px;border-radius:10px;border:1.5px solid #CBD5E1;background:#fff;color:#0F172A;font:inherit;font-size:14px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:8px}
  #tab-dsvload .dsvn-menu button b{min-width:26px;padding:1px 8px;border-radius:999px;background:#E2E8F0;font-size:12.5px;text-align:center}
  #tab-dsvload .dsvn-menu button.on{background:#1E3A8A;border-color:#1E3A8A;color:#fff} #tab-dsvload .dsvn-menu button.on b{background:#fff;color:#1E3A8A}
  #tab-dsvload.dsvn-hide-all .dsv-toolbar,#tab-dsvload.dsvn-hide-all .dsv-filters,#tab-dsvload.dsvn-hide-all #dsv_caption,#tab-dsvload.dsvn-hide-all .dsv-tablewrap,#tab-dsvload.dsvn-hide-all #dsv_pager,#tab-dsvload.dsvn-hide-all #dsv_status{display:none!important}
  #dsvn_view{display:none;min-width:0} #tab-dsvload.dsvn-hide-all #dsvn_view{display:block}
  .dsvn-scope .dsvn-warn{padding:9px 12px;border-radius:8px;background:#FEF2F2;border:1px solid #FCA5A5;color:#B91C1C;font-weight:700;font-size:13px;margin-bottom:8px}
  .dsvn-scope .dsvn-f{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:8px;font-size:13px}
  .dsvn-scope .dsvn-f input,.dsvn-scope .dsvn-f select{height:34px;padding:0 9px;border:1px solid #CBD5E1;border-radius:8px;font:inherit;font-size:13px;background:#fff;color:#0F172A}
  .dsvn-scope .dsvn-f input[type=search]{flex:1;min-width:200px;max-width:360px}
  .dsvn-scope .dsvn-grid{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:12px;align-items:start}
  .dsvn-scope .dsvn-tw{border:1px solid #B8C6D9;border-radius:9px;overflow:auto;background:#fff}
  .dsvn-scope table.dsvn-t{border-collapse:separate;border-spacing:0;width:100%;font-size:13px}
  .dsvn-scope table.dsvn-t th{background:#1E3A8A;color:#fff;font-weight:700;padding:8px 7px;text-align:center;border-right:1px solid #B8C6D9;border-bottom:1px solid #B8C6D9;white-space:nowrap}
  .dsvn-scope table.dsvn-t td{padding:6px 7px;border-right:1px solid #B8C6D9;border-bottom:1px solid #B8C6D9;color:#0F172A;height:36px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:240px}
  .dsvn-scope table.dsvn-t th:last-child,.dsvn-scope table.dsvn-t td:last-child{border-right:none}
  .dsvn-scope table.dsvn-t tbody tr:nth-child(even) td{background:#F1F6FD}
  .dsvn-scope table.dsvn-t tbody tr.sel td{background:#DBEAFE}
  .dsvn-scope table.dsvn-t td.c{text-align:center} .dsvn-scope table.dsvn-t td.n{text-align:right;font-variant-numeric:tabular-nums;font-weight:700}
  .dsvn-scope table.dsvn-t input[type=checkbox]{width:17px;height:17px;cursor:pointer}
  .dsvn-scope .dsvn-empty{padding:26px;text-align:center;color:#64748B}
  .dsvn-scope .dsvn-pg{display:flex;gap:6px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-top:8px;font-size:13px;color:#334155;font-weight:700}
  .dsvn-scope .dsvn-pg button{height:32px;min-width:34px;padding:0 10px;border-radius:7px;border:1px solid #CBD5E1;background:#fff;font:inherit;font-size:13px;font-weight:700;cursor:pointer}
  .dsvn-scope .dsvn-pg button:disabled{opacity:.45;cursor:not-allowed} .dsvn-scope .dsvn-pg button.on{background:#1E3A8A;color:#fff;border-color:#1E3A8A}
  .dsvn-scope .dsvn-sum{border:1.5px solid #1E3A8A;border-radius:12px;background:#fff;overflow:hidden;position:sticky;top:8px}
  .dsvn-scope .dsvn-sum h3{margin:0;padding:10px 14px;background:#1E3A8A;color:#fff;font-size:15px;font-weight:800}
  .dsvn-scope .dsvn-sum .bd{padding:12px 14px}
  .dsvn-scope .dsvn-sum label{display:block;font-size:12px;font-weight:800;color:#334155;margin-bottom:3px}
  .dsvn-scope .dsvn-sum input[type=text]{width:100%;height:34px;padding:0 9px;border:1px solid #CBD5E1;border-radius:8px;font:inherit;font-size:13.5px;box-sizing:border-box}
  .dsvn-scope .dsvn-list{margin:10px 0;max-height:240px;overflow:auto;border:1px solid #E2E8F0;border-radius:8px}
  .dsvn-scope .dsvn-list div{display:flex;align-items:center;gap:6px;padding:5px 8px;border-bottom:1px solid #EEF2F7;font-size:13px}
  .dsvn-scope .dsvn-list div:last-child{border-bottom:none} .dsvn-scope .dsvn-list span{flex:1;font-family:Consolas,Menlo,monospace;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .dsvn-scope .dsvn-list i{font-style:normal;font-variant-numeric:tabular-nums;font-weight:700} .dsvn-scope .dsvn-list button{border:none;background:#FEE2E2;color:#B91C1C;border-radius:6px;width:22px;height:22px;cursor:pointer;font-weight:800}
  .dsvn-scope .dsvn-list .none{color:#64748B;justify-content:center;padding:14px}
  .dsvn-scope .dsvn-tot{display:flex;justify-content:space-between;font-size:13.5px;font-weight:800;color:#0F172A;margin:4px 0} .dsvn-scope .dsvn-tot.big{font-size:17px;color:#1E3A8A;border-top:2px solid #1E3A8A;padding-top:8px;margin-top:8px}
  .dsvn-scope .dsvn-btns{display:flex;gap:8px;margin-top:12px} .dsvn-scope .dsvn-btns button{flex:1}
  .dsvn-b{height:36px;padding:0 13px;border-radius:8px;border:1px solid #CBD5E1;background:#fff;color:#0F172A;font:inherit;font-size:13px;font-weight:800;cursor:pointer;white-space:nowrap}
  .dsvn-b.pur{background:#6D28D9;border-color:#6D28D9;color:#fff} .dsvn-b.on{background:#DBEAFE;border-color:#1D4ED8;color:#1D4ED8}
  .dsvn-scope .dsvn-list em{font-style:normal;font-size:11.5px;color:#475569;flex:none}
  .dsvn-pres{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin-top:10px} .dsvn-pres div{border:1px solid #CBD5E1;border-radius:8px;padding:6px 8px;font-size:12.5px;font-weight:700;background:#F8FAFC} .dsvn-pres b{font-size:16px;color:#1E3A8A}
  .dsvn-page .ref{font-size:11.5px;color:#475569;margin:-4px 0 8px} .dsvn-page .ref b{color:#0F172A}
  .dsvn-auto{margin-top:10px;border:1.5px solid #CBD5E1;border-radius:9px;padding:8px 10px;font-size:13px} .dsvn-auto div{display:flex;justify-content:space-between;gap:8px;padding:1px 0} .dsvn-auto span{color:#475569;font-weight:700} .dsvn-auto b{font-variant-numeric:tabular-nums} .dsvn-auto .st{justify-content:center;font-weight:800;margin-top:4px}
  .dsvn-auto.g{border-color:#16A34A;background:#F0FDF4} .dsvn-auto.g .st{color:#15803D} .dsvn-auto.w{border-color:#EA580C;background:#FFF7ED} .dsvn-auto.w .st{color:#C2410C} .dsvn-auto.r{border-color:#DC2626;background:#FEF2F2} .dsvn-auto.r .st{color:#B91C1C}
  .dsvn-b:disabled{opacity:.45;cursor:not-allowed} .dsvn-b.pri{background:#1E3A8A;border-color:#1E3A8A;color:#fff} .dsvn-b.ok{background:#15803D;border-color:#15803D;color:#fff} .dsvn-b.red{background:#DC2626;border-color:#DC2626;color:#fff}
  .dsvn-scope .dsvn-act{display:flex;gap:4px;flex-wrap:nowrap;justify-content:center} .dsvn-scope .dsvn-act button{height:28px;padding:0 7px;border-radius:6px;border:1px solid #CBD5E1;background:#fff;font:inherit;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap}
  .dsvn-scope .dsvn-act button:hover:not(:disabled){background:#EFF6FF;border-color:#93C5FD} .dsvn-scope .dsvn-act button:disabled{opacity:.35;cursor:not-allowed}
  .dsvn-st{display:inline-block;padding:2px 9px;border-radius:999px;font-size:12px;font-weight:800;white-space:nowrap}
  .dsvn-st.w{background:#FFEDD5;color:#C2410C} .dsvn-st.b{background:#DBEAFE;color:#1D4ED8} .dsvn-st.g{background:#DCFCE7;color:#15803D} .dsvn-st.r{background:#FEE2E2;color:#B91C1C}
  #tab-dsvload .dsv-table th.l-item{width:262px} #tab-dsvload .dsvn-mini{display:inline-block;margin-left:6px;padding:0 6px;border-radius:999px;font-size:11px;font-weight:800;font-family:Consolas,Menlo,monospace;vertical-align:1px} #tab-dsvload .dsvn-mini.w{background:#FFEDD5;color:#C2410C} #tab-dsvload .dsvn-mini.b{background:#DBEAFE;color:#1D4ED8} #tab-dsvload .dsvn-mini.g{background:#DCFCE7;color:#15803D}
  #tab-dsvload #dsv_caption::after{content:'   ·   สถานะใบส่ง:  🟠 รอออกใบส่ง   🔵 ออกใบส่งแล้ว   🟢 ส่งลูกค้าแล้ว  (ตัวเลขหลังสัญลักษณ์ = เลขที่ใบส่ง เดือน-ลำดับ)';font-weight:600;color:#475569;font-size:12px;white-space:pre}
  .dsvn-ov{position:fixed;inset:0;z-index:1300;display:none;align-items:flex-start;justify-content:center;padding:18px;background:rgba(15,23,42,.6);overflow:auto}
  .dsvn-ov.show{display:flex} .dsvn-mo{background:#fff;border-radius:14px;box-shadow:0 20px 50px rgba(0,0,0,.35);width:100%;max-width:560px;color:#0F172A;overflow:hidden}
  .dsvn-mo.wide{max-width:900px} .dsvn-mo h3{margin:0;padding:12px 18px;background:#1E3A8A;color:#fff;font-size:15.5px;font-weight:800;display:flex;align-items:center;gap:8px} .dsvn-mo h3 span{flex:1}
  .dsvn-mo h3 button{border:none;background:transparent;color:#fff;font-size:18px;cursor:pointer} .dsvn-mo .bd{padding:14px 18px;font-size:13.5px} .dsvn-mo .ft{padding:12px 18px;border-top:1px solid #E5E7EB;display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;background:#F8FAFC}
  .dsvn-mo label{display:block;font-size:12.5px;font-weight:800;margin:8px 0 3px} .dsvn-mo input[type=date],.dsvn-mo input[type=text],.dsvn-mo textarea{width:100%;padding:7px 9px;border:1px solid #CBD5E1;border-radius:8px;font:inherit;font-size:13.5px;box-sizing:border-box}
  .dsvn-mo .er{color:#B91C1C;font-weight:800;margin-top:8px;min-height:18px;white-space:pre-line}
  .dsvn-pvwrap{background:#475569;padding:14px;max-height:calc(100vh - 190px);overflow:auto;text-align:center}
  .dsvn-page{width:794px;height:1123px;background:#fff;color:#0F172A;margin:0 auto 14px;padding:44px 46px 40px;box-sizing:border-box;position:relative;text-align:left;font-family:'Sarabun','Noto Sans Thai','Leelawadee UI',Tahoma,sans-serif;font-size:12.5px;line-height:1.4;box-shadow:0 2px 12px rgba(0,0,0,.4);display:inline-block}
  .dsvn-page .hd{display:flex;align-items:center;gap:14px;border-bottom:3px solid #1E3A8A;padding-bottom:10px}
  .dsvn-page .lg{width:58px;height:58px;border-radius:10px;background:#1E3A8A;color:#fff;font-weight:900;font-size:21px;display:flex;align-items:center;justify-content:center;letter-spacing:1px;flex:none}
  .dsvn-page .co{font-size:17px;font-weight:800;color:#1E3A8A} .dsvn-page .ti{font-size:15px;font-weight:800;margin-top:2px} .dsvn-page .en{font-size:11px;letter-spacing:4px;color:#475569;font-weight:700}
  .dsvn-page .meta{display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:10px;margin:12px 0 10px} .dsvn-page .meta div{border:1px solid #B8C6D9;border-radius:6px;padding:6px 10px} .dsvn-page .meta small{display:block;font-size:10.5px;color:#475569;font-weight:700} .dsvn-page .meta b{font-size:13.5px;overflow-wrap:anywhere}
  .dsvn-page table{border-collapse:collapse;width:100%;table-layout:fixed} .dsvn-page th{background:#1E3A8A;color:#fff;font-weight:700;font-size:11px;padding:6px 4px;border:1px solid #1E3A8A;text-align:center;white-space:nowrap}
  .dsvn-page td{border:1px solid #94A3B8;padding:5px 6px;font-size:11.5px;vertical-align:top;overflow-wrap:anywhere;word-break:break-word} .dsvn-page td.c{text-align:center} .dsvn-page td.n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
  .dsvn-page .tot{display:flex;justify-content:space-between;gap:12px;background:#EEF2FF;font-weight:800;font-size:13px;border:1.5px solid #1E3A8A;padding:7px 10px;margin-top:-1px;font-variant-numeric:tabular-nums}
  .dsvn-page .rm{border:1px solid #94A3B8;border-radius:6px;min-height:48px;padding:6px 10px;margin-top:10px} .dsvn-page .rm small{display:block;font-size:10.5px;color:#475569;font-weight:700}
  .dsvn-page .sg{display:grid;grid-template-columns:1fr 1fr;gap:26px;margin-top:14px} .dsvn-page .sg div.bx{border:1px solid #94A3B8;border-radius:6px;padding:10px 12px} .dsvn-page .sg b{display:block;font-size:12px;color:#1E3A8A;margin-bottom:34px}
  .dsvn-page .sg p{margin:6px 0 0;border-top:1px dotted #64748B;padding-top:4px;font-size:11.5px}
  .dsvn-page .pf{position:absolute;left:46px;right:46px;bottom:18px;display:flex;justify-content:space-between;font-size:10.5px;color:#475569;border-top:1px solid #CBD5E1;padding-top:5px}
  .dsvn-page .cx{position:absolute;top:300px;left:0;right:0;text-align:center;font-size:90px;font-weight:900;color:rgba(220,38,38,.16);transform:rotate(-24deg);pointer-events:none}
  @media (max-width:1100px){ .dsvn-scope .dsvn-grid{grid-template-columns:1fr} }`;
  function build(){
    if (N.built) return true; const tab = $('tab-dsvload'), wrap = tab && tab.querySelector('.dsv-wrap'), tb = wrap && wrap.querySelector('.dsv-toolbar'); if (!wrap || !tb) return false; N.built = true;
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const m = document.createElement('div'); m.className = 'dsvn-menu'; m.id = 'dsvn_menu';
    m.innerHTML = '<button type="button" data-v="all" class="on">🔵 รายการทั้งหมด <b id="dsvn_cAll">0</b></button><button type="button" data-v="pend">🟠 รอออกใบส่ง <b id="dsvn_cPend">0</b></button><button type="button" data-v="reg">🟢 ทะเบียนใบส่ง <b id="dsvn_cReg">0</b></button>';
    wrap.insertBefore(m, tb);
    const v = document.createElement('div'); v.id = 'dsvn_view'; v.className = 'dsvn-scope'; wrap.appendChild(v);
    const ov = document.createElement('div'); ov.innerHTML = '<div class="dsvn-ov" id="dsvn_ov"><div class="dsvn-mo" id="dsvn_mo"></div></div><input type="file" id="dsvn_file" accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf" multiple hidden/>'; while (ov.firstChild) document.body.appendChild(ov.firstChild);
    m.addEventListener('click', e => { const b = e.target.closest('button[data-v]'); if (b) setView(b.dataset.v); });
    v.addEventListener('click', onClick); v.addEventListener('change', onChange); v.addEventListener('input', onInput);
    $('dsvn_ov').addEventListener('mousedown', e => { if (e.target === $('dsvn_ov') && !N.busy) closeMo(); });
    $('dsvn_file').addEventListener('change', e => { const f = [...e.target.files]; e.target.value = ''; if (N.fileNote && f.length) upload(N.fileNote, f); });
    return true;
  }
  function setView(v){ N.view = v; const tab = $('tab-dsvload'); tab.classList.toggle('dsvn-hide-all', v !== 'all');
    document.querySelectorAll('#dsvn_menu button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
    if (v === 'all'){ const b = B(); if (b && b.redraw) b.redraw(); } else draw(); }
  function counts(){ const s = (id, v) => { const e = $(id); if (e) e.textContent = v; }; s('dsvn_cAll', jobs().length); s('dsvn_cPend', pending().length); s('dsvn_cReg', N.notes.length); }
  function pager(total, page, key){ const P = Math.max(1, Math.ceil(total / PER)), p = Math.min(Math.max(1, page), P), a = total ? (p - 1) * PER + 1 : 0, z = Math.min(total, p * PER);
    let lo = Math.max(1, p - 2), hi = Math.min(P, lo + 4); lo = Math.max(1, hi - 4); let nums = ''; for (let i = lo; i <= hi; i++) nums += '<button type="button" data-pg="' + key + ':' + i + '" class="' + (i === p ? 'on' : '') + '">' + i + '</button>';
    return '<div class="dsvn-pg"><span>แสดง ' + a + '–' + z + ' จาก ' + total + ' รายการ | หน้า ' + p + '/' + P + '</span><span><button type="button" data-pg="' + key + ':' + (p - 1) + '"' + (p <= 1 ? ' disabled' : '') + '>◀ ก่อนหน้า</button> ' + nums + ' <button type="button" data-pg="' + key + ':' + (p + 1) + '"' + (p >= P ? ' disabled' : '') + '>ถัดไป ▶</button></span></div>'; }

  /* ── 🟠 รอออกใบส่ง ── */
  function pendFiltered(){ const f = N.pf, q = f.q.trim().toLowerCase();
    return pending().filter(j => (!f.mode || j.mode === f.mode) && (!f.from || String(j.open_date) >= f.from) && (!f.to || String(j.open_date) <= f.to) && (!q || [j.job_no, j.consignee, j.bl_no, j.mode].some(x => String(x || '').toLowerCase().includes(q))))
      .filter(j => !N.onlySel || N.sel.has(String(j.id))).sort(byOpenDesc); }
  const selList = () => [...N.sel.values()].sort(byOpenDesc);
  const toSt = x => Math.round((Number(x) || 0) * 100);   /* หน่วยสตางค์ (จำนวนเต็ม) */
  const autoShort = () => N.method === 'AUTO' && N.auto && toSt(selTotal()) < N.auto.target;   /* AUTO MATCH: ยอดต่ำกว่ายอดที่ต้องการ = ห้ามออกใบวางบิล */
  function autoBox(){ if (N.method !== 'AUTO' || !N.auto) return ''; const got = toSt(selTotal()), d = got - N.auto.target, c = d === 0 ? ['g', '🟢 ยอดตรงกันพอดี'] : d > 0 ? ['w', '🟠 ยอดเกินจากที่กำหนด'] : ['r', '🔴 ยอดไม่เพียงพอ'];
    return '<div class="dsvn-auto ' + c[0] + '" id="dsvn_autobox"><div><span>ยอดเงินที่ต้องการ</span><b>' + money(N.auto.target / 100) + ' บาท</b></div><div><span>ยอด JOB ที่จับคู่ได้</span><b>' + money(got / 100) + ' บาท</b></div><div><span>ผลต่าง</span><b>' + (d >= 0 ? '+' : '−') + money(Math.abs(d) / 100) + ' บาท</b></div><div><span>จำนวน JOB</span><b>' + N.sel.size + ' JOB</b></div><div class="st">' + c[1] + (d < 0 ? ' — ล็อกปุ่มออกใบวางบิล' : '') + '</div></div>'; }
  const selTotal = () => r2([...N.sel.values()].reduce((s, j) => s + Number(j.grand_total || 0), 0));
  function sumHtml(){ const list = selList();
    return '<h3>สรุปใบวางบิล / ใบส่ง</h3><div class="bd"><label for="dsvn_cust">ชื่อบริษัทลูกค้า (ผู้รับใบวางบิล · 1 รายต่อ 1 ชุดเอกสาร)</label><input type="text" id="dsvn_cust" maxlength="200" autocomplete="off" value="' + esc(N.cust) + '" placeholder="ระบุชื่อลูกค้า"/>'
      + '<div style="margin-top:8px;font-size:12.5px;font-weight:700;color:#475569">วิธีเลือกรายการ: <b style="color:#1E3A8A">' + METHOD[N.method] + '</b> · ยอด = ยอดใช้เงินจริงของ JOB</div>'
      + autoBox() + '<div class="dsvn-list" id="dsvn_list">' + (list.length ? list.map(j => '<div><em>' + (dmy(j.open_date) || 'ไม่มีวันที่') + '</em><span title="' + esc(j.job_no) + '">' + esc(j.job_no) + '</span><i>' + money(j.grand_total) + '</i><button type="button" data-un="' + j.id + '" title="นำออกจากรายการเลือก">✕</button></div>').join('') : '<div class="none">ยังไม่ได้เลือก JOB</div>') + '</div>'
      + '<div class="dsvn-tot"><span>รวม</span><span id="dsvn_selN">' + list.length + ' JOB</span></div><div class="dsvn-tot big"><span>GRAND TOTAL</span><span id="dsvn_selT">' + money(selTotal()) + ' บาท</span></div>'
      + '<div class="dsvn-btns"><button type="button" class="dsvn-b" id="dsvn_clr"' + (list.length ? '' : ' disabled') + '>ล้างการเลือก</button><button type="button" class="dsvn-b ok" id="dsvn_go"' + (list.length && N.ok && !autoShort() ? '' : ' disabled') + '>ตรวจสอบและออกใบวางบิล</button></div></div>'; }
  function drawPend(){ const all = pendFiltered(), P = Math.max(1, Math.ceil(all.length / PER)); N.pp = Math.min(Math.max(1, N.pp), P); const rows = all.slice((N.pp - 1) * PER, N.pp * PER), f = N.pf;
    if (!N.custTouched && !N.cust) N.cust = defaultCust();
    const allSel = all.length > 0 && all.every(j => N.sel.has(String(j.id)));
    $('dsvn_view').innerHTML = (N.ok === false ? '<div class="dsvn-warn">⚠️ ' + esc(N.err) + '</div>' : '')
      + '<div class="dsvn-f"><input type="search" id="dsvn_pq" placeholder="🔍 ค้นหา JOB NO. / CONSIGNEE / B/L / MODE" value="' + esc(f.q) + '"/><select id="dsvn_pm"><option value="">Mode: ทั้งหมด</option>' + ['SEA', 'AIR', 'LAND'].map(m => '<option' + (f.mode === m ? ' selected' : '') + '>' + m + '</option>').join('') + '</select>'
      + '<span>วันที่</span><input type="date" id="dsvn_pf" value="' + f.from + '"/><span>ถึง</span><input type="date" id="dsvn_pt" value="' + f.to + '"/><button type="button" class="dsvn-b" id="dsvn_pc">ล้างค้นหา</button></div>'
      + '<div class="dsvn-f dsvn-top"><button type="button" class="dsvn-b pur" id="dsvn_paste">🟣 PASTE JOB NO.</button><button type="button" class="dsvn-b pri" id="dsvn_auto">🔵 AUTO MATCH JOB NO.</button><button type="button" class="dsvn-b" id="dsvn_selall">☑ เลือกทั้งหมด</button><button type="button" class="dsvn-b" id="dsvn_clr2"' + (N.sel.size ? '' : ' disabled') + '>ล้างการเลือก</button>'
      + '<button type="button" class="dsvn-b' + (N.onlySel ? ' on' : '') + '" id="dsvn_only">' + (N.onlySel ? '☑' : '☐') + ' แสดงเฉพาะรายการที่เลือก</button><button type="button" class="dsvn-b ok" id="dsvn_go2"' + (N.sel.size && N.ok && !autoShort() ? '' : ' disabled') + '>🟢 ตรวจสอบและออกใบวางบิล</button></div>'
      + '<div class="dsvn-grid"><div><div class="dsvn-tw"><table class="dsvn-t"><thead><tr><th style="width:74px"><label style="display:flex;gap:5px;align-items:center;justify-content:center;cursor:pointer"><input type="checkbox" id="dsvn_all"' + (allSel ? ' checked' : '') + ' title="เลือกทั้งหมดตามผลการค้นหา"/> เลือก</label></th><th>วันที่เปิดงาน</th><th>JOB NO.</th><th>CONSIGNEE</th><th>B/L</th><th>DETAIL</th><th>MODE</th><th>ยอดใช้เงินจริง (บาท)</th><th>หมายเหตุ</th></tr></thead><tbody>'
      + (rows.length ? rows.map(j => { const on = N.sel.has(String(j.id)); return '<tr class="' + (on ? 'sel' : '') + '" data-j="' + j.id + '"><td class="c"><input type="checkbox" data-sel="' + j.id + '"' + (on ? ' checked' : '') + '/></td><td class="c">' + (dmy(j.open_date) || '<b style="color:#B91C1C" title="ไม่มีวันที่เปิดงาน">⚠ ไม่มีวันที่</b>') + '</td><td title="' + esc(j.job_no) + '"><b>' + esc(j.job_no) + '</b></td><td title="' + esc(j.consignee) + '">' + esc(j.consignee) + '</td><td title="' + esc(j.bl_no) + '">' + esc(j.bl_no) + '</td><td title="' + esc(j.detail) + '">' + esc(j.detail) + '</td><td class="c">' + esc(j.mode) + '</td><td class="n">' + money(j.grand_total) + '</td><td title="' + esc(j.remark) + '">' + esc(j.remark) + '</td></tr>'; }).join('')
        : '<tr><td colspan="9"><div class="dsvn-empty">' + (pending().length ? 'ไม่พบ JOB ตามเงื่อนไขที่ค้นหา' : 'ไม่มี JOB ที่รอออกใบส่ง') + '</div></td></tr>')
      + '</tbody></table></div>' + pager(all.length, N.pp, 'p') + '</div><div class="dsvn-sum" id="dsvn_sum">' + sumHtml() + '</div></div>'; }
  function refreshSum(){ const c = $('dsvn_cust'), keep = c && document.activeElement === c ? [c.selectionStart, c.selectionEnd] : null; const s = $('dsvn_sum'); if (s) s.innerHTML = sumHtml(); if (keep){ const n = $('dsvn_cust'); n.focus(); try { n.setSelectionRange(keep[0], keep[1]); } catch (_) {} }
    document.querySelectorAll('#dsvn_view tr[data-j]').forEach(tr => { const on = N.sel.has(tr.dataset.j); tr.classList.toggle('sel', on); tr.querySelector('input').checked = on; });
    const a = $('dsvn_all'), all = pendFiltered(); if (a) a.checked = all.length > 0 && all.every(j => N.sel.has(String(j.id)));
    ['dsvn_clr2', 'dsvn_go2'].forEach(i => { const b = $(i); if (b) b.disabled = !N.sel.size || (i === 'dsvn_go2' && (!N.ok || autoShort())); }); if (N.onlySel) drawPend(); }

  /* ── 🟢 ทะเบียนใบส่ง ── */
  function regFiltered(){ const f = N.rf, q = f.q.trim().toLowerCase();
    return N.notes.filter(n => (!f.st || n.status === f.st) && (!f.from || String(n.issue_date) >= f.from) && (!f.to || String(n.issue_date) <= f.to)
      && (!q || [n.note_no, n.bill_no, n.customer_name].concat(...itemsOf(n).map(i => [i.job_no, i.consignee, i.bl_no])).some(x => String(x || '').toLowerCase().includes(q))))
      .sort((a, b) => String(b.created_at || '').localeCompare(String(a.created_at || '')) || (b.id - a.id)); }
  function drawReg(){ const all = regFiltered(), P = Math.max(1, Math.ceil(all.length / PER)); N.rp = Math.min(Math.max(1, N.rp), P); const rows = all.slice((N.rp - 1) * PER, N.rp * PER), f = N.rf, sup = B() && B().isSuper();
    $('dsvn_view').innerHTML = (N.ok === false ? '<div class="dsvn-warn">⚠️ ' + esc(N.err) + '</div>' : '')
      + '<div class="dsvn-f"><input type="search" id="dsvn_rq" placeholder="🔍 ค้นหา เลขที่ใบส่ง / เลขที่ใบวางบิล / JOB NO. / CONSIGNEE / B/L / บริษัทลูกค้า" value="' + esc(f.q) + '"/><span>วันที่</span><input type="date" id="dsvn_rf" value="' + f.from + '"/><span>ถึง</span><input type="date" id="dsvn_rt" value="' + f.to + '"/>'
      + '<select id="dsvn_rs"><option value="">สถานะ: ทั้งหมด</option>' + Object.keys(ST_NOTE).map(k => '<option value="' + k + '"' + (f.st === k ? ' selected' : '') + '>' + ST_NOTE[k][0] + '</option>').join('') + '</select><button type="button" class="dsvn-b" id="dsvn_rc">ล้างค้นหา</button></div>'
      + '<div class="dsvn-tw"><table class="dsvn-t"><thead><tr><th>เลขที่ใบส่ง</th><th>เลขที่ใบวางบิล</th><th>วันที่ออกเอกสาร</th><th>บริษัทลูกค้า</th><th>วิธีเลือกรายการ</th><th>จำนวน JOB</th><th>ยอดวางบิลจริง (บาท)</th><th>ผู้จัดทำ</th><th>วันที่ส่งลูกค้า</th><th>สถานะ</th><th>จัดการ</th></tr></thead><tbody>'
      + (rows.length ? rows.map(n => { const nf = filesOf(n).length, s = ST_NOTE[n.status] || ST_NOTE.ISSUED, live = n.status !== 'CANCELLED';
          return '<tr><td class="c"><b style="font-family:Consolas,Menlo,monospace">' + esc(n.note_no) + '</b></td><td class="c"><b style="font-family:Consolas,Menlo,monospace">' + esc(n.bill_no || '—') + '</b></td><td class="c">' + dmy(n.issue_date) + '</td><td title="' + esc(n.customer_name) + '">' + esc(n.customer_name) + '</td><td class="c">' + esc(METHOD[n.select_method] || METHOD.MANUAL) + '</td><td class="c">' + n.job_count + '</td><td class="n">' + money(n.grand_total) + '</td><td title="' + esc(n.created_by_name) + '">' + esc(n.created_by_name || n.created_by) + '</td><td class="c">' + (dmy(n.delivered_date) || '—') + '</td><td class="c"><span class="dsvn-st ' + s[1] + '">' + s[0] + '</span></td>'
            + '<td style="max-width:none;overflow:visible"><div class="dsvn-act" data-n="' + n.id + '"><button type="button" data-a="view" title="ดูรายละเอียด">👁 ดู</button><button type="button" data-a="pdfb" title="ใบวางบิล PDF"' + (n.bill_no ? '' : ' disabled') + '>📥 ใบวางบิล</button><button type="button" data-a="pdf" title="ใบส่ง PDF">📥 ใบส่ง</button><button type="button" data-a="print" title="พิมพ์ใบวางบิล + ใบส่ง">🖨</button><button type="button" data-a="xls" title="EXPORT EXCEL">📊 Excel</button>'
            + '<button type="button" data-a="att" title="แนบหลักฐานรับเอกสาร"' + (live ? '' : ' disabled') + '>📎 แนบ</button><button type="button" data-a="dlf" title="ดาวน์โหลดหลักฐาน"' + (nf ? '' : ' disabled') + '>⬇ หลักฐาน' + (nf ? ' (' + nf + ')' : '') + '</button>'
            + '<button type="button" data-a="deliver" title="ยืนยันส่งลูกค้าแล้ว"' + (n.status === 'ISSUED' ? '' : ' disabled') + '>✅ ส่งแล้ว</button>' + (sup ? '<button type="button" data-a="cancel" title="ยกเลิกใบส่ง (SUPER_ADMIN)"' + (live ? '' : ' disabled') + '>🚫 ยกเลิก</button>' : '') + '</div></td></tr>'; }).join('')
        : '<tr><td colspan="11"><div class="dsvn-empty">' + (N.notes.length ? 'ไม่พบใบส่งตามเงื่อนไขที่ค้นหา' : 'ยังไม่มีใบส่ง') + '</div></td></tr>')
      + '</tbody></table></div>' + pager(all.length, N.rp, 'r'); }
  function draw(){ if (!N.built) return; counts(); if (N.view === 'pend') drawPend(); else if (N.view === 'reg') drawReg(); }

  /* ── เอกสารใบส่ง A4 (แบ่งหน้าอัตโนมัติจากความสูงจริงของแต่ละแถว) ── */
  const DOC = {
    note: { ti: 'ใบส่งมอบเอกสารและสรุปค่าใช้จ่าย', en: 'DOCUMENT DELIVERY NOTE', noLb: 'เลขที่ใบส่ง / Document No.', dtLb: 'วันที่ออกใบส่ง / Issue Date', refLb: 'เลขที่ใบวางบิลอ้างอิง / Billing Note Ref.',
      head: '<tr><th style="width:32px">NO.</th><th style="width:70px">วันที่เปิดงาน</th><th style="width:118px">JOB NO.</th><th style="width:112px">CONSIGNEE</th><th style="width:100px">B/L</th><th>DETAIL</th><th style="width:44px">MODE</th><th style="width:106px">AMOUNT (THB)</th></tr>',
      row: (it, i) => '<tr><td class="c">' + (i + 1) + '</td><td class="c">' + dmy(it.open_date) + '</td><td>' + esc(it.job_no) + '</td><td>' + esc(it.consignee) + '</td><td>' + esc(it.bl_no) + '</td><td>' + esc(it.detail) + '</td><td class="c">' + esc(it.mode) + '</td><td class="n">' + money(it.amount) + '</td></tr>',
      sg: ['ผู้ส่งเอกสาร / Delivered by', 'ผู้รับเอกสาร / Received by', 'วันที่ส่งเอกสาร / Date', 'วันที่รับเอกสาร / Date'] },
    bill: { ti: 'ใบวางบิล', en: 'BILLING NOTE', noLb: 'เลขที่ใบวางบิล / Billing Note No.', dtLb: 'วันที่วางบิล / Billing Date', refLb: 'เลขที่ใบส่งอ้างอิง / Delivery Note Ref.',
      head: '<tr><th style="width:36px">NO.</th><th style="width:84px">วันที่เปิดงาน</th><th style="width:150px">JOB NO.</th><th>CONSIGNEE</th><th style="width:150px">B/L</th><th style="width:116px">AMOUNT (THB)</th></tr>',
      row: (it, i) => '<tr><td class="c">' + (i + 1) + '</td><td class="c">' + dmy(it.open_date) + '</td><td>' + esc(it.job_no) + '</td><td>' + esc(it.consignee) + '</td><td>' + esc(it.bl_no) + '</td><td class="n">' + money(it.amount) + '</td></tr>',
      sg: ['ผู้วางบิล / Billed by', 'ผู้รับวางบิล / Received by', 'วันที่วางบิล / Date', 'วันที่รับวางบิล / Date'] } };
  function docHead(d, k){ const K = DOC[k]; return '<div class="hd"><div class="lg">NJL</div><div><div class="co">N.J. LOGISTICS &amp; FRUITS CO., LTD.</div><div class="ti">' + K.ti + '</div><div class="en">' + K.en + '</div></div></div>'
    + '<div class="meta"><div><small>บริษัทลูกค้า / Customer</small><b>' + esc(d.customer) + '</b></div><div><small>' + K.noLb + '</small><b>' + esc(k === 'bill' ? d.bill : d.no) + '</b></div><div><small>' + K.dtLb + '</small><b>' + dmy(d.date) + '</b></div></div>'
    + '<div class="ref">' + K.refLb + ' : <b>' + esc(k === 'bill' ? d.no : d.bill) + '</b></div>'; }
  function docFoot(d, k){ const K = DOC[k]; return '<div class="tot"><span>รวม ' + d.items.length + ' JOB</span><span>ยอดรวม / GRAND TOTAL (THB) &nbsp; ' + money(d.total) + '</span></div>'
    + '<div class="rm"><small>หมายเหตุ / Remarks</small>' + esc(d.remark || '') + '</div>'
    + '<div class="sg"><div class="bx"><b>' + K.sg[0] + '</b><p>ลงชื่อ / Signature</p><p>ชื่อ / Name</p><p>' + K.sg[2] + '</p></div><div class="bx"><b>' + K.sg[1] + '</b><p>ลงชื่อ / Signature</p><p>ชื่อ / Name</p><p>' + K.sg[3] + '</p></div></div>'; }
  function docPages(d, k){
    k = k || 'note'; const K = DOC[k], host = document.createElement('div'); host.style.cssText = 'position:fixed;left:-10000px;top:0;visibility:hidden'; document.body.appendChild(host);
    host.innerHTML = '<div class="dsvn-page" style="height:auto"><div id="dsvn_mh">' + docHead(d, k) + '</div><table><thead id="dsvn_mth">' + K.head + '</thead><tbody>' + d.items.map(K.row).join('') + '</tbody></table><div id="dsvn_mf">' + docFoot(d, k) + '</div></div>';
    const hs = [...host.querySelectorAll('tbody tr')].map(r => r.getBoundingClientRect().height), hh = host.querySelector('#dsvn_mh').getBoundingClientRect().height + host.querySelector('#dsvn_mth').getBoundingClientRect().height, fh = host.querySelector('#dsvn_mf').getBoundingClientRect().height + 8;
    host.remove();
    const avail = 1123 - 44 - 40 - 26 - hh, pages = []; let cur = [], acc = 0;
    hs.forEach((h, i) => { if (cur.length && acc + h > avail){ pages.push(cur); cur = []; acc = 0; } cur.push(i); acc += h; });
    pages.push(cur); const footOwn = acc + fh > avail;   /* ท้ายเอกสารไม่พอ → ขึ้นหน้าใหม่ (ตารางไม่ทับช่องลงชื่อ) */
    const P = pages.length + (footOwn ? 1 : 0), out = [];
    const pf = p => '<div class="pf"><span>NJL LOGISTICS · ' + esc(k === 'bill' ? d.bill : d.no) + '</span><span>หน้า ' + p + ' / ' + P + '</span></div>' + (d.cancelled ? '<div class="cx">ยกเลิก</div>' : '');
    pages.forEach((idx, p) => out.push('<div class="dsvn-page" data-k="' + k + '">' + docHead(d, k) + '<table><thead>' + K.head + '</thead><tbody>' + idx.map(i => K.row(d.items[i], i)).join('') + '</tbody></table>' + (!footOwn && p === pages.length - 1 ? docFoot(d, k) : '') + pf(p + 1) + '</div>'));
    if (footOwn) out.push('<div class="dsvn-page" data-k="' + k + '">' + docHead(d, k) + docFoot(d, k) + pf(P) + '</div>');
    return out;
  }
  const docOfNote = n => ({ no: n.note_no, bill: n.bill_no || '—', date: n.issue_date, customer: n.customer_name, remark: n.remark, total: Number(n.grand_total), cancelled: n.status === 'CANCELLED', items: itemsOf(n) });
  const docOfSel = () => { const ym = today().slice(0, 4) + today().slice(5, 7), items = selList().map(j => ({ open_date: j.open_date, job_no: j.job_no, consignee: j.consignee, bl_no: j.bl_no, detail: j.detail, mode: j.mode, amount: r2(j.grand_total) }));
    return { no: 'DSV-' + ym + '-____', bill: 'DSVBN-' + ym + '-____', date: today(), customer: N.cust.trim(), remark: N.remark, total: selTotal(), items }; };
  const bothDocs = d => docPages(d, 'bill').concat(docPages(d, 'note'));

  /* ── หน้าต่าง ── */
  function openMo(html, wide){ const m = $('dsvn_mo'); m.className = 'dsvn-mo' + (wide ? ' wide' : ''); m.innerHTML = html; $('dsvn_ov').classList.add('show'); }
  function closeMo(){ $('dsvn_ov').classList.remove('show'); $('dsvn_mo').innerHTML = ''; }
  const moErr = t => { const e = $('dsvn_er'); if (e) e.textContent = t || ''; };
  function preview(){
    if (!N.sel.size) return; if (autoShort()){ say('ยอด JOB ที่เลือกต่ำกว่ายอดเงินที่ต้องการ — ออกใบวางบิลไม่ได้', 'err'); return; } if (!N.cust.trim()){ say('กรุณาระบุชื่อลูกค้าผู้รับเอกสาร', 'err'); const c = $('dsvn_cust'); if (c) c.focus(); return; }
    const noDate = selList().filter(j => !j.open_date).length;
    const render = () => { $('dsvn_pv').innerHTML = bothDocs(docOfSel()).join(''); };
    openMo('<h3><span>🔎 PREVIEW ใบวางบิล + ใบส่ง — ตรวจสอบก่อนยืนยัน (ยังไม่บันทึก · ยังไม่ออกเลข)</span><button type="button" id="dsvn_x">✕</button></h3><div class="bd" style="padding:10px 18px"><div id="dsvn_pvsum" style="display:flex;gap:16px;flex-wrap:wrap;font-weight:700"><span>บริษัทลูกค้า: <b style="color:#1E3A8A">' + esc(N.cust.trim()) + '</b></span><span>วิธีเลือกรายการ: <b>' + METHOD[N.method] + '</b></span><span>วันที่ออกเอกสาร: <b>' + dmy(today()) + '</b></span><span>จำนวน JOB: <b>' + N.sel.size + '</b></span><span>ยอดรวม (ยอดใช้เงินจริง): <b style="color:#1E3A8A">' + money(selTotal()) + ' บาท</b></span>' + (N.method === 'AUTO' && N.auto ? '<span>ยอดที่ต้องการ: <b>' + money(N.auto.target / 100) + '</b> · ผลต่าง: <b>+' + money((toSt(selTotal()) - N.auto.target) / 100) + '</b> <small>(ไม่แสดงในเอกสาร)</small></span>' : '') + '</div>' + (noDate ? '<div class="er">⚠ มี ' + noDate + ' JOB ที่ไม่มีวันที่เปิดงาน — แสดงไว้ท้ายสุด</div>' : '') + '<label for="dsvn_rm">หมายเหตุในเอกสาร (ถ้ามี)</label><input type="text" id="dsvn_rm" maxlength="300" value="' + esc(N.remark) + '"/><div class="er" id="dsvn_er"></div></div><div class="dsvn-pvwrap" id="dsvn_pv"></div>'
      + '<div class="ft"><button type="button" class="dsvn-b" id="dsvn_back">กลับไปแก้ไข</button><button type="button" class="dsvn-b ok" id="dsvn_ok">ยืนยันออกใบวางบิลและใบส่ง</button></div>', true);
    render(); $('dsvn_x').onclick = $('dsvn_back').onclick = () => { if (!N.busy) closeMo(); };
    $('dsvn_rm').oninput = e => { N.remark = e.target.value; render(); };
    $('dsvn_ok').onclick = issue;
  }
  async function issue(){
    if (N.busy) return; if (autoShort()) return moErr('🔴 ยอด JOB ที่เลือกต่ำกว่ายอดเงินที่ต้องการ — ออกใบวางบิลไม่ได้'); const b = B(), btn = $('dsvn_ok'); N.busy = true; btn.disabled = true; $('dsvn_back').disabled = true; btn.textContent = '⏳ กำลังบันทึก...'; moErr('');
    try {
      const ids = [...N.sel.values()].map(j => Number(j.id));
      const { data, error } = await b.sb.rpc('dsv_note_issue2', { p_job_ids: ids, p_customer: N.cust.trim(), p_remark: N.remark.trim(), p_actor: b.actor(), p_actor_name: b.actorName(), p_method: N.method, p_expect_total: selTotal() });
      if (error || !data || data.ok !== true){
        let m = error ? (error.message || 'บันทึกไม่สำเร็จ') : (data && data.message) || 'บันทึกไม่สำเร็จ';
        if (data && Array.isArray(data.dups) && data.dups.length) m = data.dups.map(d => 'JOB ' + d.job_no + ' ออกใบส่งแล้ว\nเลขที่ใบส่ง ' + d.note_no + (d.bill_no ? ' · เลขที่ใบวางบิล ' + d.bill_no : '')).join('\n');
        if (error && /dsv_note_issue2|schema cache|does not exist/i.test(String(error.message || ''))) m = 'ยังไม่ได้ติดตั้งฐานข้อมูลใบวางบิล — ต้องรัน RUN-315-dsv-billing.sql ที่ Supabase ก่อน';
        moErr('🔴 ' + m + '\n(ไม่มีการบันทึกใบส่ง — กรุณาตรวจสอบรายการที่เลือก)'); await fetchNotes(); counts(); return; }
      N.sel.clear(); N.remark = ''; N.method = 'MANUAL'; N.auto = null; N.onlySel = false; closeMo(); say('ออกใบวางบิล ' + data.bill_no + ' และใบส่ง ' + data.note_no + ' แล้ว ✓ (' + data.job_count + ' JOB · ' + money(data.grand_total) + ' บาท)');
      await fetchNotes(); N.rp = 1; setView('reg'); if (b.redraw) b.redraw();
    } catch (e){ moErr('🔴 ' + String(e && e.message || e)); }
    finally { N.busy = false; const k = $('dsvn_ok'); if (k){ k.disabled = false; k.textContent = 'ยืนยันออกใบวางบิลและใบส่ง'; } const bk = $('dsvn_back'); if (bk) bk.disabled = false; }
  }
  function viewNote(n){ const it = itemsOf(n), s = ST_NOTE[n.status], fl = filesOf(n);
    openMo('<h3><span>📄 ใบส่ง ' + esc(n.note_no) + ' · ใบวางบิล ' + esc(n.bill_no || '—') + '</span><button type="button" id="dsvn_x">✕</button></h3><div class="bd"><div style="display:flex;gap:14px;flex-wrap:wrap;margin-bottom:8px"><span>ลูกค้า: <b>' + esc(n.customer_name) + '</b></span><span>วันที่ออกเอกสาร: <b>' + dmy(n.issue_date) + '</b></span><span>วิธีเลือกรายการ: <b>' + esc(METHOD[n.select_method] || METHOD.MANUAL) + '</b></span><span>ผู้จัดทำ: <b>' + esc(n.created_by_name || n.created_by) + '</b></span><span class="dsvn-st ' + s[1] + '">' + s[0] + '</span></div>'
      + (n.status === 'DELIVERED' ? '<div>ส่งลูกค้าวันที่ <b>' + dmy(n.delivered_date) + '</b> โดย ' + esc(n.delivered_by) + '</div>' : '') + (n.status === 'CANCELLED' ? '<div style="color:#B91C1C;font-weight:700">ยกเลิกโดย ' + esc(n.cancelled_by) + ' — เหตุผล: ' + esc(n.cancel_reason) + '</div>' : '')
      + '<div class="dsvn-scope" style="margin-top:8px"><div class="dsvn-tw" style="max-height:46vh"><table class="dsvn-t"><thead><tr><th>NO.</th><th>วันที่เปิดงาน</th><th>JOB NO.</th><th>CONSIGNEE</th><th>B/L</th><th>DETAIL</th><th>MODE</th><th>AMOUNT (THB)</th></tr></thead><tbody>'
      + it.map((x, i) => '<tr><td class="c">' + (i + 1) + '</td><td class="c">' + dmy(x.open_date) + '</td><td><b>' + esc(x.job_no) + '</b></td><td>' + esc(x.consignee) + '</td><td>' + esc(x.bl_no) + '</td><td>' + esc(x.detail) + '</td><td class="c">' + esc(x.mode) + '</td><td class="n">' + money(x.amount) + '</td></tr>').join('')
      + '<tr><td colspan="7" style="text-align:right;font-weight:800">รวม ' + it.length + ' JOB · GRAND TOTAL</td><td class="n" style="font-size:14px;color:#1E3A8A">' + money(n.grand_total) + '</td></tr></tbody></table></div></div>'
      + (n.remark ? '<div style="margin-top:8px">หมายเหตุ: ' + esc(n.remark) + '</div>' : '') + '<div style="margin-top:8px">หลักฐานรับเอกสาร: ' + (fl.length ? fl.map(f => '<a href="#" data-f="' + f.id + '" style="margin-right:10px;font-weight:700">📎 ' + esc(f.file_name) + '</a>').join('') : '—') + '</div></div><div class="ft"><button type="button" class="dsvn-b" id="dsvn_cl">ปิด</button></div>', true);
    $('dsvn_x').onclick = $('dsvn_cl').onclick = closeMo; $('dsvn_mo').querySelectorAll('a[data-f]').forEach(a => a.onclick = e => { e.preventDefault(); const f = N.files.find(x => String(x.id) === a.dataset.f); if (f) dlFile(f); });
  }
  function deliverMo(n){
    openMo('<h3><span>✅ ยืนยันส่งลูกค้าแล้ว — ' + esc(n.note_no) + '</span><button type="button" id="dsvn_x">✕</button></h3><div class="bd">ลูกค้า <b>' + esc(n.customer_name) + '</b> · ' + n.job_count + ' JOB · ' + money(n.grand_total) + ' บาท<label for="dsvn_dd">วันที่ส่งลูกค้า</label><input type="date" id="dsvn_dd" value="' + today() + '"/>'
      + '<label>แนบหลักฐานรับเอกสาร (ถ้ามี · JPG / PNG / PDF ไม่เกิน 10 MB)</label><input type="file" id="dsvn_df" accept=".jpg,.jpeg,.png,.pdf" multiple/><div style="margin-top:8px;color:#475569">การยืนยันเป็นการบันทึกสถานะเอกสารเท่านั้น — ไม่มีผลต่อยอดเงิน</div><div class="er" id="dsvn_er"></div></div>'
      + '<div class="ft"><button type="button" class="dsvn-b" id="dsvn_cl">ยกเลิก</button><button type="button" class="dsvn-b ok" id="dsvn_ok">ยืนยันส่งลูกค้าแล้ว</button></div>');
    $('dsvn_x').onclick = $('dsvn_cl').onclick = () => { if (!N.busy) closeMo(); };
    $('dsvn_ok').onclick = async () => { if (N.busy) return; const d = $('dsvn_dd').value, fs = [...$('dsvn_df').files]; if (!d) return moErr('กรุณาระบุวันที่ส่งลูกค้า'); const b = B(); N.busy = true; $('dsvn_ok').disabled = true; moErr('');
      try { const { data, error } = await b.sb.rpc('dsv_note_deliver', { p_note_id: Number(n.id), p_date: d, p_actor: b.actor() });
        if (error || !data || data.ok !== true){ moErr('🔴 ' + (error ? error.message : (data && data.message) || 'บันทึกไม่สำเร็จ')); return; }
        N.busy = false; if (fs.length) await upload(n, fs, true); closeMo(); say('ยืนยันส่งลูกค้าแล้ว ' + n.note_no + ' ✓'); await fetchNotes(); draw(); if (b.redraw) b.redraw();
      } catch (e){ moErr('🔴 ' + String(e && e.message || e)); } finally { N.busy = false; const k = $('dsvn_ok'); if (k) k.disabled = false; } };
  }
  function cancelMo(n){
    openMo('<h3 style="background:#B91C1C"><span>🚫 ยกเลิกใบส่ง — ' + esc(n.note_no) + '</span><button type="button" id="dsvn_x">✕</button></h3><div class="bd">ลูกค้า <b>' + esc(n.customer_name) + '</b> · ' + n.job_count + ' JOB · ' + money(n.grand_total) + ' บาท'
      + '<ul style="margin:8px 0 0 18px;padding:0;color:#475569"><li>ใบส่งเดิมยังเก็บอยู่ในทะเบียน (สถานะ ยกเลิก) · เลขที่นี้ไม่นำกลับมาใช้</li><li>JOB ทั้งหมดกลับไปหน้ารอออกใบส่ง</li><li>ไม่มีผลต่อยอดเงิน (ไม่คืนเงิน ไม่หักเงิน)</li></ul><label for="dsvn_cr">เหตุผลการยกเลิก (บังคับ)</label><textarea id="dsvn_cr" rows="3" maxlength="300"></textarea><div class="er" id="dsvn_er"></div></div>'
      + '<div class="ft"><button type="button" class="dsvn-b" id="dsvn_cl">ไม่ยกเลิก</button><button type="button" class="dsvn-b red" id="dsvn_ok">ยืนยันยกเลิกใบส่ง</button></div>');
    $('dsvn_x').onclick = $('dsvn_cl').onclick = () => { if (!N.busy) closeMo(); };
    $('dsvn_ok').onclick = async () => { if (N.busy) return; const r = $('dsvn_cr').value.trim(); if (!r) return moErr('กรุณาระบุเหตุผลการยกเลิก'); const b = B(); N.busy = true; $('dsvn_ok').disabled = true; moErr('');
      try { const { data, error } = await b.sb.rpc('dsv_note_cancel', { p_note_id: Number(n.id), p_actor: b.actor(), p_reason: r });
        if (error || !data || data.ok !== true){ moErr('🔴 ' + (error ? error.message : (data && data.message) || 'ยกเลิกไม่สำเร็จ')); return; }
        closeMo(); say('ยกเลิกใบส่ง ' + n.note_no + ' แล้ว — JOB กลับไปรอออกใบส่ง'); await fetchNotes(); draw(); if (b.redraw) b.redraw();
      } catch (e){ moErr('🔴 ' + String(e && e.message || e)); } finally { N.busy = false; const k = $('dsvn_ok'); if (k) k.disabled = false; } };
  }
  /* ── หลักฐานรับเอกสาร (Bucket ส่วนตัว dsv-slips โฟลเดอร์ note/) ── */
  async function upload(n, files, quiet){ const b = B(); let done = 0; const fail = [];
    for (const f of files){ const ext = String(f.name || '').split('.').pop().toLowerCase(), mime = MIME[ext];
      if (!mime){ fail.push(f.name + ' (รองรับเฉพาะ JPG / PNG / PDF)'); continue; } if (f.size > MAXF){ fail.push(f.name + ' (เกิน 10 MB)'); continue; } if (!f.size){ fail.push(f.name + ' (ไฟล์ว่าง)'); continue; }
      const path = 'note/' + n.id + '/' + Date.now() + '_' + Math.random().toString(36).slice(2, 10) + '.' + ext;
      try { const up = await b.sb.storage.from(BUCKET).upload(path, f, { contentType: mime, upsert: false, cacheControl: '3600' }); if (up.error) throw up.error;
        const { data, error } = await b.sb.rpc('dsv_note_file_add', { p_note_id: Number(n.id), p_path: path, p_file_name: String(f.name).slice(0, 200), p_mime: mime, p_size: f.size, p_actor: b.actor() });
        if (error) throw error; if (!data || data.ok !== true) throw new Error((data && data.message) || 'บันทึกไม่สำเร็จ'); done++;
      } catch (e){ fail.push(f.name + ' (' + String(e && e.message || e) + ')'); } }
    if (fail.length) say((done ? 'แนบสำเร็จ ' + done + ' ไฟล์ · ' : '') + 'แนบไม่สำเร็จ: ' + fail.join(', '), done ? 'warn' : 'err'); else if (!quiet) say('แนบหลักฐาน ' + done + ' ไฟล์ ✓');
    if (!quiet){ await fetchNotes(); draw(); } return done; }
  async function dlFile(f){ try { const r = await B().sb.storage.from(f.bucket || BUCKET).download(f.path); if (r.error) throw r.error; saveBlob(r.data, f.file_name || 'file'); } catch (e){ say('ดาวน์โหลดไม่สำเร็จ: ' + String(e && e.message || e), 'err'); } }
  function saveBlob(blob, name){ const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); }

  /* ── พิมพ์ / PDF / Excel (อ่านจากใบส่งเดิม — ไม่สร้างใบส่งใหม่ ไม่กระทบยอดเงิน) ── */
  function printNote(n){ const dd = docOfNote(n), pages = n.bill_no ? bothDocs(dd) : docPages(dd, 'note'), fr = document.createElement('iframe'); fr.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0'; document.body.appendChild(fr);
    const d = fr.contentWindow.document; d.open(); d.write('<!doctype html><html><head><meta charset="utf-8"><title>' + esc(n.note_no) + '</title><style>' + CSS + '@page{size:A4 portrait;margin:0}html,body{margin:0;padding:0;background:#fff}.dsvn-page{box-shadow:none;margin:0;display:block;page-break-after:always;break-after:page}.dsvn-page:last-child{page-break-after:auto}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}</style></head><body>' + pages.join('') + '</body></html>'); d.close();
    setTimeout(() => { try { fr.contentWindow.focus(); fr.contentWindow.print(); } catch (_) {} setTimeout(() => fr.remove(), 60000); }, 350); }
  const H2C = 'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js', JSPDF = 'https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js';
  const loadJs = (src, test) => new Promise((ok, ng) => { if (test()) return ok(); const s = document.createElement('script'); s.src = src; s.onload = () => test() ? ok() : ng(new Error('load')); s.onerror = () => ng(new Error('โหลดตัวสร้าง PDF ไม่ได้ — ตรวจการเชื่อมต่ออินเทอร์เน็ต')); document.head.appendChild(s); });
  async function pdfNote(n, k){ k = k || 'note'; const fn = k === 'bill' ? n.bill_no : n.note_no; say('กำลังสร้าง PDF ' + fn + ' ...');
    const host = document.createElement('div'); host.style.cssText = 'position:fixed;left:-10000px;top:0;background:#fff';
    try { await loadJs(H2C, () => !!window.html2canvas); await loadJs(JSPDF, () => !!(window.jspdf && window.jspdf.jsPDF)); try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch (_) {}
      host.innerHTML = docPages(docOfNote(n), k).map(p => p.replace('class="dsvn-page"', 'class="dsvn-page" style="box-shadow:none;margin:0;display:block" ')).join(''); document.body.appendChild(host);
      const pdf = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait', compress: true }), pgs = [...host.querySelectorAll('.dsvn-page')];
      for (let i = 0; i < pgs.length; i++){ const cv = await window.html2canvas(pgs[i], { scale: 2, backgroundColor: '#ffffff', useCORS: true, logging: false }); if (i) pdf.addPage(); pdf.addImage(cv.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, 210, 297); }
      pdf.save(fn + '.pdf'); say('ดาวน์โหลด ' + fn + '.pdf ✓');
    } catch (e){ say('สร้าง PDF ไม่สำเร็จ: ' + String(e && e.message || e), 'err'); } finally { host.remove(); } }
  function xlsNote(n){ if (typeof XLSX === 'undefined') return say('โหลดตัวสร้าง Excel ไม่ได้', 'err'); const it = itemsOf(n), s = ST_NOTE[n.status][0].replace(/^\S+\s/, ''), wb = XLSX.utils.book_new();
    const bd = { style: 'thin', color: { rgb: 'B8C6D9' } }, box = { top: bd, bottom: bd, left: bd, right: bd };
    const sheet = (name, title, noLb, no, refLb, ref, heads, rowOf, widths) => { const C = heads.length;
      const aoa = [['N.J. LOGISTICS & FRUITS CO., LTD.'], [title], [noLb, no, '', 'วันที่ออกเอกสาร', dmy(n.issue_date), '', 'สถานะ', s].slice(0, Math.max(C, 6)), ['บริษัทลูกค้า', n.customer_name, '', refLb, ref], [], heads, ...it.map(rowOf), [...new Array(C - 2).fill(''), 'รวม ' + it.length + ' JOB · GRAND TOTAL', Number(n.grand_total)], [], ['หมายเหตุ', n.remark || '']];
      const ws = XLSX.utils.aoa_to_sheet(aoa); ws['!cols'] = widths.map(w => ({ wch: w })); ws['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: C - 1 } }, { s: { r: 1, c: 0 }, e: { r: 1, c: C - 1 } }];
      for (let r = 5; r <= 6 + it.length; r++) for (let c = 0; c < C; c++){ const a = XLSX.utils.encode_cell({ r, c }); if (!ws[a]) ws[a] = { t: 's', v: '' }; const head = r === 5, tot = r === 6 + it.length;
        ws[a].s = { border: box, font: { bold: head || tot, color: { rgb: head ? 'FFFFFF' : '0F172A' } }, fill: head ? { fgColor: { rgb: '1E3A8A' } } : tot ? { fgColor: { rgb: 'EEF2FF' } } : undefined, alignment: { horizontal: head ? 'center' : c === C - 1 ? 'right' : c < 2 && !tot ? 'center' : 'left', vertical: 'center', wrapText: true } }; if (c === C - 1 && !head){ ws[a].t = 'n'; ws[a].z = '#,##0.00'; } }
      ['A1', 'A2'].forEach(a => { if (ws[a]) ws[a].s = { font: { bold: true, sz: a === 'A1' ? 14 : 12, color: { rgb: '1E3A8A' } }, alignment: { horizontal: 'center' } }; });
      XLSX.utils.book_append_sheet(wb, ws, name); };
    if (n.bill_no) sheet('ใบวางบิล', 'ใบวางบิล / BILLING NOTE', 'เลขที่ใบวางบิล', n.bill_no, 'เลขที่ใบส่งอ้างอิง', n.note_no, ['NO.', 'วันที่เปิดงาน', 'JOB NO.', 'CONSIGNEE', 'B/L', 'AMOUNT (THB)'], (x, i) => [i + 1, dmy(x.open_date), x.job_no, x.consignee, x.bl_no, Number(x.amount)], [14, 16, 26, 30, 30, 18]);
    sheet('ใบส่ง', 'ใบส่งมอบเอกสารและสรุปค่าใช้จ่าย / DOCUMENT DELIVERY NOTE', 'เลขที่ใบส่ง', n.note_no, 'เลขที่ใบวางบิลอ้างอิง', n.bill_no || '—', ['NO.', 'วันที่เปิดงาน', 'JOB NO.', 'CONSIGNEE', 'B/L', 'DETAIL', 'MODE', 'AMOUNT (THB)'], (x, i) => [i + 1, dmy(x.open_date), x.job_no, x.consignee, x.bl_no, x.detail, x.mode, Number(x.amount)], [12, 16, 24, 28, 22, 36, 26, 16]);
    XLSX.writeFile(wb, n.note_no + '.xlsx', { bookType: 'xlsx', cellStyles: true }); say('EXPORT ' + n.note_no + '.xlsx ✓'); }

  /* ── 🟣 PASTE JOB NO. : จับคู่ตรงทั้งเลขเท่านั้น (ตัดช่องว่างหัวท้าย · ไม่สนตัวพิมพ์) ค้นจาก JOB ทั้งหมดทุกหน้า · ไม่จับคู่บางส่วน ไม่เดาเลขใกล้เคียง ── */
  function pasteParse(text){ return String(text || '').split(/[\r\n\t,;]+|\s{1,}/).map(x => x.replace(/\u00a0/g, ' ').trim()).filter(Boolean); }
  function pasteCheck(text){
    const tok = pasteParse(text), seen = new Set(), by = new Map(); jobs().forEach(j => { const k = normJob(j.job_no); if (!by.has(k)) by.set(k, []); by.get(k).push(j); });
    const R = { total: tok.length, ok: [], had: [], dup: [], nf: [], issued: [], amb: [] };
    for (const t of tok){ const k = normJob(t); if (seen.has(k)){ R.dup.push(t); continue; } seen.add(k);
      const hit = by.get(k) || []; if (!hit.length){ R.nf.push(t); continue; } if (hit.length > 1){ R.amb.push(t); continue; }
      const j = hit[0], x = N.byJob.get(String(j.id)); if (x){ R.issued.push({ job: j.job_no, note: x.note.note_no, bill: x.note.bill_no || '' }); continue; }
      if (N.sel.has(String(j.id))) R.had.push(j.job_no); else R.ok.push(j); }
    return R;
  }
  function pasteMo(){
    openMo('<h3 style="background:#6D28D9"><span>🟣 PASTE JOB NO. — วางเลข JOB หลายรายการ</span><button type="button" id="dsvn_x">✕</button></h3><div class="bd">วางเลข JOB NO. ที่ COPY จาก Excel / Google Sheets / Notepad / Email (Ctrl + V) — คั่นด้วย ขึ้นบรรทัดใหม่ / Tab / Comma / Semicolon / ช่องว่าง'
      + '<textarea id="dsvn_ptxt" rows="10" style="margin-top:8px;font-family:Consolas,Menlo,monospace" placeholder="CAT26052436-002&#10;CAT26052518-001&#10;CAT26052492-002" spellcheck="false"></textarea><div id="dsvn_pcnt" style="margin-top:4px;color:#475569;font-weight:700">0 รายการ</div><div class="er" id="dsvn_er"></div><div id="dsvn_pres"></div></div>'
      + '<div class="ft"><button type="button" class="dsvn-b" id="dsvn_pclr">ล้างข้อมูล</button><button type="button" class="dsvn-b" id="dsvn_cl">ปิด</button><button type="button" class="dsvn-b pur" id="dsvn_pgo">ตรวจสอบและเลือก JOB</button></div>', true);
    const ta = $('dsvn_ptxt'); ta.focus(); ta.oninput = () => { $('dsvn_pcnt').textContent = pasteParse(ta.value).length + ' รายการ'; };
    $('dsvn_x').onclick = $('dsvn_cl').onclick = () => { closeMo(); draw(); }; $('dsvn_pclr').onclick = () => { ta.value = ''; ta.oninput(); $('dsvn_pres').innerHTML = ''; moErr(''); ta.focus(); };
    $('dsvn_pgo').onclick = () => { if (!pasteParse(ta.value).length) return moErr('กรุณาวางเลข JOB NO. อย่างน้อย 1 รายการ');
      if (N.method !== 'PASTE' && N.sel.size && !window.confirm('มีรายการที่เลือกไว้ด้วยวิธี "' + METHOD[N.method] + '" ' + N.sel.size + ' JOB\n\nกด ตกลง = ล้างรายการเดิมแล้วใช้ PASTE JOB NO.\nกด ยกเลิก = คงรายการเดิม และเพิ่ม JOB ที่วางเข้าไป')) { /* คงรายการเดิม + เพิ่ม */ } else if (N.method !== 'PASTE') N.sel.clear();
      N.auto = null;
      moErr(''); const R = pasteCheck(ta.value); R.ok.forEach(j => N.sel.set(String(j.id), j)); if (R.ok.length || N.sel.size) N.method = 'PASTE';
      const bad = [].concat(R.nf.map(x => [x, 'ไม่พบข้อมูล']), R.amb.map(x => [x, 'พบเลข JOB นี้มากกว่า 1 รายการในระบบ — ไม่เลือก (ไม่เดา)']), R.issued.map(x => [x.job, 'ออกใบส่งแล้ว · เลขที่ใบส่ง ' + x.note + (x.bill ? ' · เลขที่ใบวางบิล ' + x.bill : '')]), R.dup.map(x => [x, 'เลข JOB ซ้ำในรายการที่วาง (เลือกครั้งเดียว)']));
      N.pasteBad = bad.map(b => b[0]);
      $('dsvn_pres').innerHTML = '<div class="dsvn-pres"><div>จำนวน JOB ที่วางทั้งหมด <b id="dsvn_r_total">' + R.total + '</b> JOB</div><div>🟢 เลือกสำเร็จ <b id="dsvn_r_ok">' + R.ok.length + '</b> JOB' + (R.had.length ? ' <small>(เลือกไว้ก่อนแล้ว ' + R.had.length + ' JOB)</small>' : '') + '</div><div>🔴 ไม่พบข้อมูล <b id="dsvn_r_nf">' + (R.nf.length + R.amb.length) + '</b> JOB</div><div>🟠 ออกใบส่งแล้ว <b id="dsvn_r_iss">' + R.issued.length + '</b> JOB</div><div>🟡 เลข JOB ซ้ำ <b id="dsvn_r_dup">' + R.dup.length + '</b> JOB</div></div>'
        + (bad.length ? '<div class="dsvn-tw dsvn-scope" style="max-height:170px;margin-top:8px"><table class="dsvn-t"><thead><tr><th>JOB NO. ที่มีปัญหา</th><th>เหตุผล</th></tr></thead><tbody>' + bad.map(b => '<tr><td><b>' + esc(b[0]) + '</b></td><td style="max-width:none">' + esc(b[1]) + '</td></tr>').join('') + '</tbody></table></div>' : '')
        + '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" class="dsvn-b" id="dsvn_pcopy"' + (bad.length ? '' : ' disabled') + '>คัดลอกเลข JOB ที่มีปัญหา</button><button type="button" class="dsvn-b pri" id="dsvn_pview">ดูรายการที่เลือก (' + N.sel.size + ' JOB · ' + money(selTotal()) + ' บาท)</button></div>';
      $('dsvn_pcopy').onclick = () => { const t = N.pasteBad.join('\n'); const done = () => say('คัดลอกเลข JOB ที่มีปัญหา ' + N.pasteBad.length + ' รายการแล้ว'); try { navigator.clipboard.writeText(t).then(done, () => { fallbackCopy(t); done(); }); } catch (_) { fallbackCopy(t); done(); } };
      $('dsvn_pview').onclick = () => { N.onlySel = true; N.pp = 1; closeMo(); draw(); };
      counts(); };
  }
  function fallbackCopy(t){ const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); } catch (_) {} a.remove(); }
  /* ── 🔵 AUTO MATCH JOB NO. : เลขอ้างอิง = JOB NO. · ยอดเงิน = ยอดใช้เงินจริง · วันที่ = วันที่เปิดงาน (ไม่ใช้ข้อมูล INVOICE / โหมดอื่น)
        หาชุด JOB ที่ยอดรวม ≥ ยอดที่ต้องการ และเกินน้อยที่สุด "จริง" (คำนวณทุกผลรวมที่เป็นไปได้ด้วยหน่วยสตางค์จำนวนเต็ม — ไม่ใช่บวกทีละรายการแล้วหยุด)
        ยอดรวมเท่ากันหลายชุด → เลือกชุดที่วันที่เปิดงานล่าสุดก่อน (ไล่เทียบจาก JOB ล่าสุดไปเก่าสุด) · คำนวณใน Web Worker หน้าจอไม่ค้าง ยกเลิกได้ ── */
  function dsvSolve(vals, T, prog){   /* vals: สตางค์ เรียง เก่า → ใหม่ · คืน { ok, picks:[ลำดับใน vals], sum } */
    var n = vals.length, S = 0, i, k; for (i = 0; i < n; i++) S += vals[i];
    if (S < T) return { ok: false, short: true, total: S };
    var g = 0, a, b, t; for (i = 0; i < n; i++){ a = g; b = vals[i]; while (b){ t = a % b; a = b; b = t; } g = a; }
    var v = new Array(n), mx = 0; for (i = 0; i < n; i++){ v[i] = vals[i] / g; if (v[i] > mx) mx = v[i]; }
    var Tg = Math.ceil(T / g), Sg = S / g, direct = (Tg + mx) <= (Sg - Tg + 1), size = (direct ? Tg + mx : Sg - Tg) + 1;
    if (size > 140e6) return { ok: false, tooBig: true };
    var idx, NONE = n < 255 ? 255 : 65535; try { idx = n < 255 ? new Uint8Array(size) : new Uint16Array(size); } catch (e){ return { ok: false, tooBig: true }; }
    idx.fill(NONE); idx[0] = 0;   /* idx[s] = ใช้ JOB เก่าสุดกี่รายการแรกจึงเริ่มทำยอด s ได้ */
    var W = (size + 31) >>> 5, B = new Uint32Array(W + 1), hi = 0; B[0] = 1;
    for (k = 1; k <= n; k++){ var x = v[k - 1], ws = x >>> 5, bs = x & 31, top = Math.min(size - 1, hi + x);
      for (var w = top >>> 5; w >= ws; w--){ var val = B[w - ws] << bs; if (bs && w - ws - 1 >= 0) val |= B[w - ws - 1] >>> (32 - bs);
        var nw = val & ~B[w]; if (nw){ B[w] |= nw; var base = w * 32; while (nw){ var low = nw & -nw, pos = base + 31 - Math.clz32(low); nw ^= low; if (pos < size) idx[pos] = k; } } }
      hi = top; if (prog && (k & 7) === 0) prog(k / n); }
    var picks = [], r, e, sum;
    if (direct){ r = Tg; while (idx[r] === NONE) r++; sum = r * g;   /* ยอดรวมน้อยที่สุดที่ ≥ ยอดที่ต้องการ */
      for (i = n; i >= 1; i--){ if (r >= v[i - 1] && idx[r - v[i - 1]] <= i - 1){ picks.push(i - 1); r -= v[i - 1]; } } }   /* ไล่จาก JOB ล่าสุด: เลือกได้ให้เลือกก่อน */
    else { e = Sg - Tg; while (idx[e] === NONE) e--; sum = S - e * g;   /* ยอดที่ "ไม่เลือก" มากที่สุดที่ทำให้ยอดรวมยัง ≥ ยอดที่ต้องการ */
      for (i = n; i >= 1; i--){ if (idx[e] <= i - 1) picks.push(i - 1); else e -= v[i - 1]; } }   /* ไล่จาก JOB ล่าสุด: คงไว้ได้ให้คงไว้ก่อน */
    return { ok: true, picks: picks, sum: sum };
  }
  const parseAmt = t => { const x = String(t || '').replace(/[,\s]/g, ''); return /^\d+(\.\d{1,2})?$/.test(x) ? Math.round(Number(x) * 100) : NaN; };
  function autoPool(f){ const c = String(f.cons || ''); return pending().filter(j => toSt(j.grand_total) > 0 && (!c || String(j.consignee || '') === c) && (!f.from || String(j.open_date || '') >= f.from) && (!f.to || String(j.open_date || '') <= f.to)).sort(byOpenDesc); }
  function autoMo(){
    const cons = [...new Set(pending().map(j => String(j.consignee || '')).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'th'));
    openMo('<h3><span>🔵 AUTO MATCH JOB NO. — จับคู่ JOB ตามยอดเงินที่ต้องการ</span><button type="button" id="dsvn_x">✕</button></h3><div class="bd">ระบบค้นหา JOB ที่รอออกใบส่งทุกหน้า แล้วรวม “ยอดใช้เงินจริง (บาท)” ให้ <b>ไม่ต่ำกว่า</b> ยอดที่กรอก และเกินน้อยที่สุด (ไม่แบ่งยอด JOB · ไม่เลือกซ้ำ · ไม่รวมรายการรับเงิน)'
      + '<label for="dsvn_at">ยอดเงินที่ต้องการวางบิล (บาท)</label><input type="text" id="dsvn_at" inputmode="decimal" autocomplete="off" placeholder="เช่น 530,000.00" style="font-size:18px;font-weight:800;text-align:right" value="' + (N.auto ? money(N.auto.target / 100) : '') + '"/>'
      + '<div style="display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:8px"><div><label for="dsvn_ac">CONSIGNEE (เลือกได้)</label><select id="dsvn_ac" style="width:100%;height:34px;border:1px solid #CBD5E1;border-radius:8px;font:inherit"><option value="">ทั้งหมด</option>' + cons.map(c => '<option>' + esc(c) + '</option>').join('') + '</select></div>'
      + '<div><label for="dsvn_af">วันที่เปิดงาน ตั้งแต่</label><input type="date" id="dsvn_af" value="' + N.pf.from + '"/></div><div><label for="dsvn_ato">ถึง</label><input type="date" id="dsvn_ato" value="' + N.pf.to + '"/></div></div>'
      + '<div id="dsvn_ainfo" style="margin-top:8px;color:#475569;font-weight:700"></div><div class="er" id="dsvn_er"></div><div id="dsvn_aprog" style="display:none;margin-top:6px"><div style="height:10px;border-radius:6px;background:#E2E8F0;overflow:hidden"><i id="dsvn_abar" style="display:block;height:100%;width:0;background:#1D4ED8"></i></div><div style="margin-top:4px;font-weight:700;color:#1D4ED8">⏳ กำลังค้นหาชุดผลรวมที่ดีที่สุด... <button type="button" class="dsvn-b" id="dsvn_acancel" style="height:28px;margin-left:8px">ยกเลิกการประมวลผล</button></div></div></div>'
      + '<div class="ft"><button type="button" class="dsvn-b" id="dsvn_aclr">ล้างข้อมูล</button><button type="button" class="dsvn-b" id="dsvn_cl">ปิด</button><button type="button" class="dsvn-b pri" id="dsvn_ago">จับคู่ JOB อัตโนมัติ</button></div>');
    const at = $('dsvn_at'), F = () => ({ cons: $('dsvn_ac').value, from: $('dsvn_af').value, to: $('dsvn_ato').value }); let wk = null;
    const info = () => { const p = autoPool(F()); $('dsvn_ainfo').textContent = 'JOB ที่เข้าเงื่อนไข ' + p.length + ' JOB · ยอดใช้เงินจริงรวม ' + money(p.reduce((s, j) => s + toSt(j.grand_total), 0) / 100) + ' บาท'; };
    const stop = () => { if (wk){ try { wk.terminate(); } catch (_) {} wk = null; } $('dsvn_aprog').style.display = 'none'; $('dsvn_ago').disabled = false; };
    info(); at.focus(); ['dsvn_ac', 'dsvn_af', 'dsvn_ato'].forEach(i => $(i).onchange = info);
    at.onblur = () => { const c = parseAmt(at.value); if (!isNaN(c)) at.value = money(c / 100); };
    $('dsvn_x').onclick = $('dsvn_cl').onclick = () => { stop(); closeMo(); }; $('dsvn_acancel').onclick = () => { stop(); moErr('ยกเลิกการประมวลผลแล้ว — ยังไม่มีการเลือก JOB'); };
    $('dsvn_aclr').onclick = () => { stop(); at.value = ''; $('dsvn_ac').value = ''; $('dsvn_af').value = ''; $('dsvn_ato').value = ''; moErr(''); info(); at.focus(); };
    const done = (res, pool, T) => { stop();
      if (!res || !res.ok){ if (res && res.short) return moErr('🔴 ยอด JOB คงเหลือไม่เพียงพอสำหรับวางบิล\nยอดที่ต้องการ ' + money(T / 100) + ' บาท\nยอด JOB ที่มีอยู่ ' + money(res.total / 100) + ' บาท\nยอดเงินที่ขาด ' + money((T - res.total) / 100) + ' บาท'); return moErr('🔴 คำนวณไม่สำเร็จ — ข้อมูลมากเกินกว่าเครื่องนี้จะค้นหาชุดที่ดีที่สุดได้ (ยังไม่มีการเลือก JOB) · ลองกำหนดช่วงวันที่เปิดงานหรือ CONSIGNEE ให้แคบลง'); }
      const asc = pool.slice().reverse(), pick = res.picks.map(i => asc[i]), sum = pick.reduce((s, j) => s + toSt(j.grand_total), 0);
      if (sum !== res.sum || sum < T) return moErr('🔴 ผลตรวจสอบยอดไม่ตรง — ยกเลิกการเลือก (ไม่มีการเลือก JOB)');   /* ตรวจยอดซ้ำก่อนใช้ผล */
      N.sel.clear(); pick.forEach(j => N.sel.set(String(j.id), j)); N.method = 'AUTO'; N.auto = { target: T }; N.onlySel = true; N.pp = 1; closeMo(); draw();
      say('AUTO MATCH: ' + pick.length + ' JOB · ' + money(sum / 100) + ' บาท (ผลต่าง +' + money((sum - T) / 100) + ')'); };
    $('dsvn_ago').onclick = () => { moErr(''); const T = parseAmt(at.value); if (isNaN(T) || T <= 0) return moErr('กรุณากรอกยอดเงินที่ต้องการ (เช่น 530000 หรือ 530,000.00)');
      at.value = money(T / 100); const pool = autoPool(F()); if (!pool.length) return moErr('ไม่มี JOB ที่รอออกใบส่งตามเงื่อนไขที่เลือก');
      if (N.sel.size && !window.confirm('มีรายการที่เลือกไว้ ' + N.sel.size + ' JOB (วิธี "' + METHOD[N.method] + '")\n\nAUTO MATCH จะล้างรายการเดิมแล้วเลือกชุดใหม่ — ดำเนินการต่อ ?')) return;
      const vals = pool.slice().reverse().map(j => toSt(j.grand_total)); $('dsvn_ago').disabled = true; $('dsvn_aprog').style.display = ''; $('dsvn_abar').style.width = '0';
      try { const src = dsvSolve.toString() + ';self.onmessage=function(e){postMessage({res:dsvSolve(e.data.vals,e.data.T,function(p){postMessage({p:p})})})};';
        wk = new Worker(URL.createObjectURL(new Blob([src], { type: 'application/javascript' })));
        wk.onmessage = e => { if (e.data.p != null){ const b = $('dsvn_abar'); if (b) b.style.width = Math.round(e.data.p * 100) + '%'; } else done(e.data.res, pool, T); };
        wk.onerror = () => { stop(); moErr('🔴 คำนวณไม่สำเร็จ (ยังไม่มีการเลือก JOB)'); }; wk.postMessage({ vals, T });
      } catch (_) { setTimeout(() => done(dsvSolve(vals, T), pool, T), 30); } };
  }

  /* ── Event ── */
  function onClick(e){ const t = e.target;
    const pg = t.closest('button[data-pg]'); if (pg){ const [k, v] = pg.dataset.pg.split(':'); if (k === 'p') N.pp = +v; else N.rp = +v; return draw(); }
    const un = t.closest('button[data-un]'); if (un){ N.sel.delete(String(un.dataset.un)); return refreshSum(); }
    if (t.id === 'dsvn_clr' || t.id === 'dsvn_clr2'){ N.sel.clear(); N.method = 'MANUAL'; N.auto = null; N.onlySel = false; return draw(); }
    if (t.id === 'dsvn_go' || t.id === 'dsvn_go2') return preview();
    if (t.id === 'dsvn_paste') return pasteMo(); if (t.id === 'dsvn_auto') return autoMo();
    if (t.id === 'dsvn_selall'){ pendFiltered().forEach(j => N.sel.set(String(j.id), j)); return draw(); }
    if (t.id === 'dsvn_only'){ N.onlySel = !N.onlySel; N.pp = 1; return draw(); }
    if (t.id === 'dsvn_pc'){ N.pf = { q: '', mode: '', from: '', to: '' }; N.pp = 1; return draw(); }
    if (t.id === 'dsvn_rc'){ N.rf = { q: '', from: '', to: '', st: '' }; N.rp = 1; return draw(); }
    const ab = t.closest('.dsvn-act button[data-a]'); if (ab){ const n = N.notes.find(x => String(x.id) === ab.parentElement.dataset.n); if (!n) return; const a = ab.dataset.a;
      if (a === 'view') viewNote(n); else if (a === 'print') printNote(n); else if (a === 'pdf') pdfNote(n, 'note'); else if (a === 'pdfb') pdfNote(n, 'bill'); else if (a === 'xls') xlsNote(n);
      else if (a === 'att'){ N.fileNote = n; $('dsvn_file').click(); } else if (a === 'dlf'){ const fl = filesOf(n); if (fl.length === 1) dlFile(fl[0]); else viewNote(n); }
      else if (a === 'deliver') deliverMo(n); else if (a === 'cancel'){ if (B().isSuper()) cancelMo(n); else say('ยกเลิกใบส่งได้เฉพาะ SUPER_ADMIN เท่านั้น', 'err'); } } }
  function onChange(e){ const t = e.target;
    if (t.dataset && t.dataset.sel){ const id = String(t.dataset.sel), j = jobs().find(x => String(x.id) === id); if (!j) return; if (t.checked){ if (!N.byJob.has(id)) N.sel.set(id, j); } else N.sel.delete(id); return refreshSum(); }
    if (t.id === 'dsvn_all'){ const all = pendFiltered(); all.forEach(j => { if (t.checked) N.sel.set(String(j.id), j); else N.sel.delete(String(j.id)); }); return refreshSum(); }
    if (t.id === 'dsvn_pm'){ N.pf.mode = t.value; N.pp = 1; return draw(); } if (t.id === 'dsvn_pf'){ N.pf.from = t.value; N.pp = 1; return draw(); } if (t.id === 'dsvn_pt'){ N.pf.to = t.value; N.pp = 1; return draw(); }
    if (t.id === 'dsvn_rf'){ N.rf.from = t.value; N.rp = 1; return draw(); } if (t.id === 'dsvn_rt'){ N.rf.to = t.value; N.rp = 1; return draw(); } if (t.id === 'dsvn_rs'){ N.rf.st = t.value; N.rp = 1; return draw(); } }
  function onInput(e){ const t = e.target;
    if (t.id === 'dsvn_cust'){ N.cust = t.value; N.custTouched = true; return; }
    if (t.id === 'dsvn_pq' || t.id === 'dsvn_rq'){ const isP = t.id === 'dsvn_pq'; if (isP){ N.pf.q = t.value; N.pp = 1; } else { N.rf.q = t.value; N.rp = 1; } const pos = t.selectionStart; draw(); const n = $(t.id); if (n){ n.focus(); try { n.setSelectionRange(pos, pos); } catch (_) {} } } }

  /* เรียกจาก DSV LOAD ทุกครั้งที่โหลด/แสดงข้อมูล JOB เสร็จ (อ่านอย่างเดียว) */
  window.dsvNoteOnData = function(){
    if (!B() || !build()) return; counts();
    if (N.loading || (N.ok !== null && Date.now() - (N.at || 0) < 1500)) return draw();   /* กันโหลดซ้ำถี่ ๆ ขณะพิมพ์ค้นหา */
    N.at = Date.now(); N.loading = fetchNotes().then(() => { N.loading = null; counts(); draw(); const b = B(); if (b && b.redraw && N.view === 'all') b.redraw(); });
  };
  window.__dsvNoteTest = { N, docPages, docOfNote, fetchNotes, setView, pasteParse, pasteCheck, byOpenDesc, dsvSolve, parseAmt };
})();
