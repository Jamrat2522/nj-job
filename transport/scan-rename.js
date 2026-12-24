/* ═══ ★ [local319] TRANSPORT — โหมด SCAN & RENAME PDF — Module อิสระ (ไฟล์แยก scan-rename.js · IIFE · id sr-* · ไม่ใช้ State / Function ของ DSV LOAD หรือโหมดอื่น)
   READ MODE: OCR + AI SONNET AUTO
   (1) OCR AUTO READ ในเครื่องผู้ใช้ (PDF TEXT → Tesseract.js ใน Web Worker) อ่านเฉพาะหน้าแรก · ไม่ส่งเอกสารออกนอกเครื่อง · ไม่ใช้ Token AI · ไม่รอการเชื่อมต่อ AI
   (2) AI SONNET AUTO FALLBACK เฉพาะไฟล์ที่ OCR ไม่ผ่านเงื่อนไข ผ่าน Edge Function nj-invoice-ai-scan-rename เดิม (API Key ที่ Server · COST GUARD · Cache 72 ชม. · สำเนาหน้าแรก 1 หน้า · พร้อมกันสูงสุด 2 ไฟล์)
   ชื่อไฟล์ 8 ช่อง (local318): INVOICE NJL,JOB NO.,บนซ้าย,บนขวา,ล่างซ้าย,ล่างขวา,CUSTOMER NAME,COMPANY INVOICE.pdf · AUTO DETECT TEMPLATE จากหัวข้อ + ตำแหน่งจริงของตาราง 4 ช่อง · MASTER CUSTOMER NAME (RUN-318)
   AUTO SHORT NAME + AUTO SAVE MASTER (local317): พบใน MASTER → ใช้ชื่อย่อเดิมเสมอ · ไม่พบ → ชื่อย่อ 8 ตัวอักษรแรกของ Company Invoice แล้วบันทึกเข้า MASTER เอง (เพิ่มเฉพาะบริษัทใหม่ · Server ไม่เขียนทับชื่อย่อเดิม)
   PDF ต้นฉบับเก็บใน RAM ของหน้าเว็บเท่านั้น (ไม่อัปโหลดเก็บถาวร) · ดาวน์โหลดด้วย Binary เดิม เปลี่ยนเฉพาะชื่อไฟล์ ═══ */
(function(){
  'use strict';
  const FN_NAME = 'nj-invoice-ai-scan-rename';
  const MAX_FILES = 20, POOL = 2, MAX_FIRST = 8 * 1024 * 1024, POLL_MAX_MS = 4 * 60 * 1000;
  const OLD_BE_MSG = 'Backend (Edge Function nj-invoice-ai-scan-rename) ยังเป็นรุ่นเก่า — ยังไม่รองรับข้อมูล 8 ช่อง · พักคิวไว้ (ไม่ส่งเอกสาร · ไม่ใช้ Token) และจะอ่านต่ออัตโนมัติเมื่อ Backend พร้อม';
  const LIMIT_MSG = 'รองรับสูงสุด 20 ไฟล์ต่อรอบ';
  const RETRY_WAIT = [2500];
  const CONN_WAIT = [2000, 5000, 10000];   /* เชื่อมต่อ AI ใหม่อัตโนมัติสูงสุด 3 ครั้ง (2 / 5 / 10 วินาที) เฉพาะปัญหาชั่วคราว */
  const TEMP_RE = /^(network|timeout|rate_limit|overloaded|api_error|auth_off|jobs_off|http_(0|408|425|429|5\d\d))$/;   /* กติกาเดียวกับ ELE NON: ลองซ้ำเฉพาะข้อผิดพลาดชั่วคราว (งานเดิมบน Server ใช้ job เดิม ไม่เรียก AI ซ้ำ) */
  const RETRY_RE = /^(network|timeout|rate_limit|overloaded|api_error|stale_job|jobs_off|auth_off|job_not_found|cache_bad|error|http_(0|408|425|429|5\d\d))$/;
  const HOLD_RE = /^(provider_block|api_spend_limit|cost_stop|http_402)$/;
  const HALT_RE = /^(forbidden|provider_block|api_spend_limit|http_402|unauthorized|cost_stop|budget_off|no_api_key|origin|bad_model|api_key|model_unavailable|http_401|http_403|http_404|ai_off)$/;
  const PDFLIB_SRC = 'https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js';
  const PDFJS_SRC = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/legacy/build/pdf.min.js';
  const PDFJS_WRK = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/legacy/build/pdf.worker.min.js';
  /* ★ [local318] ชื่อไฟล์ 8 ช่อง: INVOICE NJL,JOB NO.,บนซ้าย,บนขวา,ล่างซ้าย,ล่างขวา,CUSTOMER NAME,COMPANY INVOICE.pdf */
  const FIELDS = [['inv', 'INVOICE NJL'], ['job', 'JOB NO.'], ['tl', 'บนซ้าย'], ['tr', 'บนขวา'], ['bl', 'ล่างซ้าย'], ['br', 'ล่างขวา'], ['cust', 'Customer Name'], ['comp', 'Company Invoice']];
  const SLOTS = ['tl', 'tr', 'bl', 'br'], SLOT_TH = { tl: 'บนซ้าย', tr: 'บนขวา', bl: 'ล่างซ้าย', br: 'ล่างขวา' }, SLOT_AI = { tl: 'top_left', tr: 'top_right', bl: 'bottom_left', br: 'bottom_right' };
  const AIKEY = { inv: 'invoice_no', job: 'job_no', cust: 'customer_name', comp: 'company_invoice' };
  const ST = { wait: '⚪ รอประมวลผล', read: '🔵 กำลังอ่าน', ok: '🟢 สำเร็จ', aiwait: '🟠 รอ AI', err: '🔴 อ่านไม่สำเร็จ' };
  const FAIL_DIR = 'อ่านไม่สำเร็จ';
  const BAD_CH = /[\\/:*?"<>|\u0000-\u001f]/;
  const BAD_V = /[:*?"<>|\u0000-\u001f]/;   /* ค่าในช่อง: / และ \\ แทนด้วย - เฉพาะในชื่อไฟล์ · อักขระต้องห้ามอื่นของ Windows → รอตรวจสอบ */

  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* สะพานเชื่อมกับแอป TRANSPORT (index.html กำหนด window.__tpScanRename = { sb, url, key, user }) — ใช้ระบบ Login / สิทธิ์เดิมของ TRANSPORT */
  const BR = () => window.__tpScanRename || {};
  const cu = () => { try { return typeof BR().user === 'function' ? BR().user() : null; } catch (_) { return null; } };
  const creds = () => { const u = cu(); return u && u.username && u.password ? { username: String(u.username), password: String(u.password) } : null; };   /* MASTER COMPANY NAME: ใช้ข้อมูล Login ที่ TRANSPORT ถืออยู่ในหน่วยความจำเดิม (โหมดนี้ไม่เก็บรหัสผ่านเพิ่มที่ใด) */

  /* ── สิทธิ์ AI (โครงสร้างเดียวกับ PROJECT DECATHLON: NJ_AI_FNS / njAiMintTokens / njAiClearTokens) ──
     Login สำเร็จ → ขอ Token จาก Edge Function (action "login") ครั้งเดียว → เก็บเฉพาะ Token + วันหมดอายุใน sessionStorage (ไม่เก็บรหัสผ่าน)
     ทุกคำขอ AI ส่ง Token ให้ Server ตรวจลายเซ็น + วันหมดอายุ + สถานะผู้ใช้จาก DB ซ้ำทุกครั้ง · Logout → ล้าง Token */
  const TOK_KEY = 'transport_scanrename_ai_token_v1';
  const FNS = (Array.isArray(window.NJ_AI_FNS) ? window.NJ_AI_FNS : (window.NJ_AI_FNS = []));
  if (!FNS.some(f => f.fn === FN_NAME)) FNS.push({ key: TOK_KEY, fn: FN_NAME, th: 'SCAN & RENAME PDF' });
  let MINT_P = null, loginSeq = 0, reconnectTimer = 0;
  const clearScanToken = () => {
    ++loginSeq;
    try { sessionStorage.removeItem(TOK_KEY); sessionStorage.removeItem(TOK_KEY + '_e'); } catch (_) {}
  };
  window.njAiClearTokens = function(){
    clearScanToken();
    clearTimeout(reconnectTimer);
    S.authEpoch++; S.gen++; S.lastProbe = 0; S.connP = null; S.halt = null; S.probed = false;
    S.queue = []; S.ocrQ = []; S.rows = []; S.tok = { in: 0, out: 0, calls: 0, cache: 0 };
    S.conn = 'off'; S.connMsg = ''; S.connCode = '';
    if (S.pv) pvClose();
    if (init.done) { msg('', ''); render(); }
  };
  window.njAiMintTokens = function(username, password){
    const un = String(username || '').trim().toLowerCase(), pw = String(password || '');
    clearScanToken(); const seq = loginSeq;
    if (!un || !pw || !BR().url) return Promise.resolve(0);
    const base = String(BR().url).replace(/\/+$/, '') + '/functions/v1/'; let done = 0;
    const p = Promise.all([{fn: FN_NAME, key: TOK_KEY}].map(async function(f){
      const ac = new AbortController(), tm = setTimeout(function(){ ac.abort(); }, 12000);
      try {
        const res = await fetch(base + f.fn, { method: 'POST', signal: ac.signal, headers: { 'Content-Type': 'application/json', apikey: BR().key }, body: JSON.stringify({ action: 'login', username: un, password: pw }) });
        let j = null; try { j = await res.json(); } catch (e){}
        if (seq !== loginSeq) return;
        if (res.ok && j && j.success && j.token && j.expires_at){ try { sessionStorage.setItem(f.key, JSON.stringify({ token: j.token, exp: j.expires_at, user: un })); done++; } catch (e){} }
        else { const m = res.status === 404 ? 'Edge Function ยังไม่ได้ Deploy (' + f.fn + ' · 404)' : res.status === 401 ? 'Session หมดอายุ — กรุณาเข้าสู่ระบบใหม่' : (j && j.msg) ? j.msg + ' (' + res.status + ')' : 'Server Error (' + res.status + ')';
          try { sessionStorage.setItem(f.key + '_e', JSON.stringify({ msg: m })); } catch (e){} }
      } catch (e){ if (seq !== loginSeq) return; const n = (e && e.name === 'AbortError') ? 'Network Error (หมดเวลารอ)' : 'Network Error / CORS Error (ติดต่อ Edge Function ไม่ได้)';
        try { sessionStorage.setItem(f.key + '_e', JSON.stringify({ msg: n })); } catch (e2){} }
      finally { clearTimeout(tm); }
    })).then(() => done, () => done);
    MINT_P = p; p.then(() => { if (MINT_P === p) MINT_P = null; });
    return p;
  };
  const aiTok = () => { try { const o = JSON.parse(sessionStorage.getItem(TOK_KEY) || 'null'), u = cu(); if (!o || !o.token || !u) return null; if (String(o.user) !== String(u.username).trim().toLowerCase()) return null; if (!(new Date(o.exp).getTime() > Date.now() + 60000)) return null; return o.token; } catch (_) { return null; } };
  const aiErr = () => { try { const o = JSON.parse(sessionStorage.getItem(TOK_KEY + '_e') || 'null'); return o && o.msg ? String(o.msg) : ''; } catch (_) { return ''; } };
  const sb = () => BR().sb || null;
  const tst = (m, t) => { try { if (typeof toast === 'function') toast(m, t); } catch (_) {} };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const cErr = (msg, code) => Object.assign(new Error(msg), { code });
  const clean = s => String(s == null ? '' : s).replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
  const norm = s => clean(s).toUpperCase();   /* ตรงกับ SQL scan_rename_company_norm: ไม่สนตัวพิมพ์ · ตัดช่องว่างหัวท้าย · ช่องว่างซ้อน = 1 (ไม่เดา ไม่จับคู่ชื่อคล้าย) */
  const pad = n => String(n).padStart(2, '0');
  /* เวลาประเทศไทย (Asia/Bangkok) เสมอ ไม่ขึ้นกับเขตเวลาของเครื่อง */
  const stamp = (d = new Date()) => { const t = new Date(d.getTime() + 7 * 3600 * 1000); return t.getUTCFullYear() + pad(t.getUTCMonth() + 1) + pad(t.getUTCDate()) + '_' + pad(t.getUTCHours()) + pad(t.getUTCMinutes()) + pad(t.getUTCSeconds()); };

  const S = { rows: [], seq: 0, gen: 0, queue: [], active: 0, ocrQ: [], ocrActive: 0, master2: new Map(), autoSt: new Map(), autoNew: new Set(), autoErr: '', halt: null, filter: '', q: '', master: new Map(), masterRows: [], masterOk: null, masterErr: '', role: '',
              tok: { in: 0, out: 0, calls: 0, cache: 0 }, domKey: null, probed: false, lastProbe: 0, authEpoch: 0, connCode: '', conn: 'off', connMsg: '', connP: null, connTry: 0, t0: 0, batchN: 0, lastMs: 0, lastN: 0, adding: Promise.resolve(), pv: null };
  /* MASTER 2 ประเภท (แยกตาราง): comp = MASTER COMPANY NAME (เดิม) · cust = MASTER CUSTOMER NAME (ใหม่ · RUN-318) */
  const mkM = (tbl, nk, label, title, shortLb, sql, sql2) => ({ tbl, nk, label, title, shortLb, sql, sql2, map: new Map(), map2: new Map(), rows: [], ok: null, err: '', autoSt: new Map(), autoNew: new Set(), autoErr: '', autoAt: 0 });
  const M = { comp: mkM('scan_rename_company', 'company_name', 'Company Invoice', 'MASTER COMPANY NAME', 'ชื่อย่อบริษัท', 'RUN-310-scan-rename.sql', 'RUN-317-scan-rename-autosave.sql'),
              cust: mkM('scan_rename_customer', 'customer_name', 'Customer Name', 'MASTER CUSTOMER NAME', 'ชื่อย่อลูกค้า', 'RUN-318-scan-rename-customer.sql', 'RUN-318-scan-rename-customer.sql') };
  for (const [a, b] of [['master', 'map'], ['master2', 'map2'], ['masterRows', 'rows'], ['masterOk', 'ok'], ['masterErr', 'err'], ['autoSt', 'autoSt'], ['autoNew', 'autoNew'], ['autoErr', 'autoErr'], ['autoAt', 'autoAt']]) Object.defineProperty(S, a, { get: () => M.comp[b], set: v => { M.comp[b] = v; }, enumerable: true, configurable: true });

  /* ── Library ── */
  let PDFLIB_P = null, PDFJS_P = null;
  function loadJs(src, test){ return new Promise((ok, ng) => { if (test()) return ok(); const s = document.createElement('script'); s.src = src; s.onload = () => test() ? ok() : ng(new Error('load')); s.onerror = () => ng(new Error('load')); document.head.appendChild(s); }); }
  function pdfLib(){ if (window.PDFLib) return Promise.resolve(window.PDFLib); if (!PDFLIB_P) PDFLIB_P = loadJs(PDFLIB_SRC, () => !!window.PDFLib).then(() => window.PDFLib).catch(() => { PDFLIB_P = null; throw cErr('โหลดตัวอ่าน PDF ไม่ได้ (pdf-lib) — ตรวจการเชื่อมต่ออินเทอร์เน็ต', 'lib'); }); return PDFLIB_P; }
  function pdfJs(){ const ok = () => !!(window.pdfjsLib && window.pdfjsLib.getDocument);
    if (!PDFJS_P) PDFJS_P = loadJs(PDFJS_SRC, ok).then(() => { try { if (!window.pdfjsLib.GlobalWorkerOptions.workerSrc) window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WRK; } catch (_) {} return window.pdfjsLib; }).catch(() => { PDFJS_P = null; throw cErr('โหลดตัวแสดง PDF ไม่ได้ (pdf.js)', 'lib'); });
    return PDFJS_P; }
  async function sha(u8){ const d = await crypto.subtle.digest('SHA-256', u8); return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join(''); }
  function b64(u8){ let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); }

  /* ═══ ★ [local318] OCR AUTO READ — อ่านหน้าแรกในเครื่องผู้ใช้ (pdf.js + Tesseract.js ใน Web Worker) · ไม่ส่งเอกสารออกนอกเครื่อง · ไม่ใช้ Token AI ═══
     ลำดับ: (1) PDF มีข้อความจริง → ใช้ข้อความโดยตรง (PDF TEXT) · (2) เอกสารสแกน → OCR
     หาตำแหน่งจาก "หัวข้อ" บนหน้ากระดาษจริง (Invoice No. / Decl No. / Customer PO / Company Invoice) ไม่ใช้พิกัดตายตัว · รองรับเอกสารเอียง / กลับหัว
     OCR ผ่านเมื่อ: อ่าน 2 รอบ (ความละเอียดต่างกัน) ได้ค่าเดียวกันทุกตัวอักษร + ความมั่นใจผ่านเกณฑ์ + รูปแบบเลขถูกต้อง — ไม่ผ่าน = ส่ง AI (ไม่แก้ตัวอักษรเอง ไม่เดา) */
  const TESS_SRC = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
  const TESS_WRK = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/worker.min.js';
  const TESS_CORE = 'https://cdn.jsdelivr.net/npm/tesseract.js-core@5.1.1';
  const TESS_LANG = 'https://cdn.jsdelivr.net/npm/@tesseract.js-data/eng@1.0.0/4.0.0_best_int';
  const OCR_MIN_CONF = 97;                                         /* เกณฑ์ความมั่นใจของตัวอักษร/ตัวเลขที่สับสนกันได้ ในค่าข้อความอิสระของตาราง 4 ช่อง */
  const OCR_MIN_SYM = 80;                                          /* เกณฑ์ความมั่นใจต่ำสุดรายตัวอักษร (ทดสอบกับเอกสารจริง + เอกสารเอียง / ไม่ชัด) */
  const OCR_VIEWS = [[1, 0], [1.3, 0], [1.15, 0.12], [0.9, 0.2], [1.45, 0.3]];   /* มุมมองที่ใช้อ่านค่า: [อัตราขยาย, ระยะขอบเพิ่ม] */
  const INV_RE = /^NJ[A-Z]{1,3}\d{4}-\d{5}$/, DECL_RE = /^A\d{3}[0-9A-Z]\d{9}$/, PO_RE = /^[A-Za-z0-9][A-Za-z0-9._\/#()+-]*$/, JOB_RE = /^[A-Z]{2,5}\d{4}-\d{5}$/;
  const OCR = { st: 'off', msg: '', workers: [], idle: [], wait: [], max: 2, initP: null, T: null, cfg: { HI: 3600, WA: 1240 } };
  OCR.max = Math.max(2, Math.min(4, (navigator.hardwareConcurrency || 2) - 1, navigator.deviceMemory && navigator.deviceMemory < 4 ? 2 : 4));
  function ocrMk(){
    return OCR.T.createWorker('eng', 1, { workerPath: TESS_WRK, corePath: TESS_CORE, langPath: TESS_LANG, gzip: true, logger: () => {}, errorHandler: () => {} })
      .then(async w => { await w.setParameters({ preserve_interword_spaces: '1', user_defined_dpi: '300' }); return w; });
  }
  /* โหลด OCR Engine ครั้งเดียว แล้วใช้ซ้ำทุกไฟล์ */
  function ocrInit(){
    if (OCR.initP) return OCR.initP;
    OCR.st = 'load'; OCR.msg = '';
    OCR.initP = loadJs(TESS_SRC, () => !!(window.Tesseract && window.Tesseract.createWorker)).then(async () => {
      OCR.T = window.Tesseract; const w = await ocrMk(); OCR.workers.push(w); OCR.idle.push(w); OCR.st = 'ready'; return true;
    }).catch(e => { OCR.st = 'fail'; OCR.msg = 'โหลด OCR Engine ไม่ได้'; OCR.initP = null; return false; });
    return OCR.initP;
  }
  async function ocrTake(){
    if (!(await ocrInit())) throw cErr(OCR.msg || 'OCR ไม่พร้อม', 'ocr_off');
    if (OCR.idle.length) return OCR.idle.pop();
    if (OCR.workers.length + (OCR.making || 0) < OCR.max){ OCR.making = (OCR.making || 0) + 1;
      try { const w = await ocrMk(); OCR.workers.push(w); return w; } catch (_) {} finally { OCR.making--; } }
    return new Promise(ok => OCR.wait.push(ok));
  }
  function ocrGive(w){ const n = OCR.wait.shift(); if (n) n(w); else OCR.idle.push(w); }
  async function ocrRec(cv, psm){
    const w = await ocrTake();
    try { await w.setParameters({ tessedit_pageseg_mode: String(psm) }); const r = await w.recognize(cv); return r.data; } finally { ocrGive(w); }
  }
  const mkCv = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
  function cvRot(src, deg){   /* หมุนภาพ (0 / 90 / 180 / 270 หรือมุมเอียงเล็กน้อย) พื้นหลังขาว */
    const q = ((Math.round(deg / 90) % 4) + 4) % 4, fine = deg - Math.round(deg / 90) * 90, sw = src.width, sh = src.height;
    const c = mkCv(q % 2 ? sh : sw, q % 2 ? sw : sh), x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
    x.translate(c.width / 2, c.height / 2); x.rotate((q * 90 + fine) * Math.PI / 180); x.imageSmoothingQuality = 'high'; x.drawImage(src, -sw / 2, -sh / 2); return c;
  }
  function cvCrop(src, b, scale){ const w = Math.max(4, b.x1 - b.x0), h = Math.max(4, b.y1 - b.y0), pad = 12, c = mkCv(w * scale + pad * 2, h * scale + pad * 2), x = c.getContext('2d');
    x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingQuality = 'high'; x.drawImage(src, b.x0, b.y0, w, h, pad, pad, w * scale, h * scale); return c; }
  const labOf = s => String(s || '').toLowerCase().replace(/0/g, 'o').replace(/[^a-z]/g, '');
  const isPunct = t => /^[\s:;.,|_\-—–'"`~]*$/.test(t);
  /* ★ [local318] AUTO DETECT TEMPLATE — หัวข้อของตาราง 4 ช่อง (หาจากชื่อหัวข้อจริง + ตำแหน่งจริงบนหน้ากระดาษ · ไม่ใช้พิกัดตายตัว · ไม่ต้องเลือกแบบฟอร์ม) */
  const GRID_LAB = { decl: 1, thdecl: 1, cpo: 1, cjob: 1, invl: 1, book: 1, master: 1, house: 1 };
  function findLabels(W){
    const used = new Set(), out = [];
    const side = w => { const h = w.y1 - w.y0, cy = (w.y0 + w.y1) / 2; return W.filter(v => v !== w && !used.has(v) && Math.abs((v.y0 + v.y1) / 2 - cy) < 0.6 * h && v.x0 >= w.x1 - 2 && v.x0 - w.x1 < 2.5 * h).sort((p, q) => p.x0 - q.x0)[0]; };
    const mk = (k, ws, disp) => { ws.forEach(x => used.add(x)); const hs = ws.map(x => x.y1 - x.y0); out.push({ k, disp, x0: ws[0].x0, x1: ws[ws.length - 1].x1, y0: Math.min(...ws.map(x => x.y0)), y1: Math.max(...ws.map(x => x.y1)), h: Math.min(Math.max(...hs), 1.3 * Math.min(...hs)), cy: (ws[0].y0 + ws[0].y1) / 2 }); };
    const withNo = (k, w, disp) => { used.add(w); const n = side(w); mk(k, n && labOf(n.t) === 'no' ? [w, n] : [w], disp); };
    for (const w of W){ if (used.has(w)) continue; const a = labOf(w.t);
      if (/[\u0E00-\u0E7F]/.test(w.t)){   /* หัวข้อภาษาไทย (PDF อาจแยกคำเป็นหลายชิ้น): รวมชิ้นภาษาไทยที่ติดกันบนบรรทัดเดียว แล้วดูว่าเป็น "เลขใบขนสินค้า" */
        const ws = [w]; used.add(w); let n = side(w); while (n && /[\u0E00-\u0E7F]/.test(n.t)){ ws.push(n); used.add(n); n = side(n); }
        if (/ใบขน/.test(ws.map(x => x.t).join('').replace(/\s+/g, ''))) mk('thdecl', ws, 'เลขใบขนสินค้า'); else ws.forEach(x => used.delete(x)); }
      else if (a === 'company'){ used.add(w); const n = side(w); if (n && labOf(n.t) === 'invoice') mk('comp', [w, n], 'Company Invoice'); else used.delete(w); }
      else if (a === 'companyinvoice') mk('comp', [w], 'Company Invoice');
      else if (a === 'customer'){ used.add(w); const n = side(w), b = n && labOf(n.t);
        if (b === 'name') mk('cname', [w, n], 'Customer Name'); else if (b === 'po') mk('cpo', [w, n], 'Customer PO');
        else if (b === 'job'){ used.add(n); const n2 = side(n); mk('cjob', n2 && labOf(n2.t) === 'no' ? [w, n, n2] : [w, n], 'Customer Job No.'); } else if (b === 'jobno') mk('cjob', [w, n], 'Customer Job No.'); else used.delete(w); }
      else if (a === 'decl') withNo('decl', w, 'Decl No.'); else if (a === 'declno') mk('decl', [w], 'Decl No.');
      else if (a === 'booking') withNo('book', w, 'Booking No.'); else if (a === 'bookingno') mk('book', [w], 'Booking No.');
      else if ((a === 'master' || a === 'house') && /^(Master|House)/.test(w.t)){ used.add(w); const ws = [w]; let colon = /:\s*$/.test(w.t), n = side(w), bl = false;
        for (let i = 0; i < 3 && n && !colon; i++){ if (isPunct(n.t)){ colon = /:/.test(n.t); break; } const t = labOf(n.t); if (/^b.?l/i.test(n.t) || ['bl', 'no', 'bil', 'bll', 'byl'].includes(t)){ ws.push(n); used.add(n); bl = true; colon = /:\s*$/.test(n.t); n = side(n); } else break; }
        const nm = a === 'master' ? 'Master' : 'House'; if (colon || bl) mk(a, ws, bl ? nm + ' B/L No.' : nm); else ws.forEach(x => used.delete(x)); } }
    for (const w of W){ if (used.has(w)) continue; const a = labOf(w.t); if (a === 'jobno'){ mk('jobno', [w], 'Job No.'); continue; } if (a !== 'job') continue; used.add(w); const n = side(w); if (n && labOf(n.t) === 'no') mk('jobno', [w, n], 'Job No.'); else used.delete(w); }
    for (const w of W){ if (used.has(w)) continue; const a = labOf(w.t); if (a === 'invoiceno'){ mk('invl', [w], 'Invoice No.'); continue; } if (a !== 'invoice') continue; used.add(w); const n = side(w); if (n && labOf(n.t) === 'no') mk('invl', [w, n], 'Invoice No.'); else used.delete(w); }
    return out;
  }
  const one = a => a.length === 1 ? a[0] : null;
  /* A.inv / A.job = หัวข้อ Invoice No. + Job No. ในกรอบ INVOICE DETAILS (Invoice No. ที่มี Job No. อยู่ใต้ในแนวเดียวกัน) — ไม่ใช่ Invoice No. ในตาราง และไม่ใช่ Customer Job No.
     A.slot = { tl, tr, bl, br } หัวข้อของตาราง 4 ช่อง ตามตำแหน่งจริง (แถวบน/ล่าง · ซ้าย/ขวา) */
  function anchors(W, PW){
    const L = findLabels(W), by = k => L.filter(x => x.k === k), A = { all: L, slot: {}, grid: [], bad: '' };
    const invl = by('invl'), job = by('jobno');
    const det = invl.map(a => [a, job.filter(j => j.cy > a.cy && j.cy - a.cy < 14 * a.h && Math.abs(j.x0 - a.x0) < 3 * a.h)[0]]).filter(p => p[1]);
    if (det.length === 1){ A.inv = det[0][0]; A.job = det[0][1]; }
    A.cust = one(by('cname')); A.comp = one(by('comp'));
    const top = A.job ? A.job.cy : -1e9, bot = A.comp ? A.comp.cy : 1e9;
    let G = L.filter(x => GRID_LAB[x.k] && x !== A.inv && x.cy > top + 0.5 * x.h && x.cy < bot - 0.5 * x.h).sort((p, q) => p.cy - q.cy);
    if (G.length){ const t = G[0]; G = G.filter(x => x.cy - t.cy < 6 * t.h); }
    A.grid = G; if (!G.length) return A;
    const r1 = G.filter(x => x.cy - G[0].cy < 0.9 * G[0].h), r2 = G.filter(x => !r1.includes(x));
    if (r2.length && r2[r2.length - 1].cy - r2[0].cy >= 0.9 * r2[0].h) A.bad = 'พบหัวข้อเกิน 2 แถว';
    const xref = Math.min(...G.map(x => x.x0), A.cust ? A.cust.x0 : 1e9, A.comp ? A.comp.x0 : 1e9);
    const put = (row, rk) => { for (const x of row){ const k = rk + (x.x0 - xref < 0.2 * PW ? 'l' : 'r'); if (A.slot[k]) A.bad = 'พบหัวข้อซ้ำตำแหน่งเดียวกัน'; A.slot[k] = x; } };
    put(r1, 't'); put(r2, 'b');
    return A;
  }
  const slotN = A => SLOTS.filter(k => A.slot[k]).length;
  const anchorN = A => (A.inv ? 1 : 0) + (A.job ? 1 : 0) + (A.cust ? 1 : 0) + (A.comp ? 1 : 0) + A.grid.length;
  const anchorsDone = A => !!(A.inv && A.job && A.cust && A.comp && !A.bad && slotN(A) >= 3);
  /* ขอบขวาของช่องซ้าย = จุดเริ่มหัวข้อของช่องขวา (ไม่ปนข้อมูลคนละช่อง) */
  const slotMax = (A, k, PW) => { if (k[1] === 'r') return PW; const r = [A.slot.tr, A.slot.br].filter(Boolean); return r.length ? Math.min(...r.map(x => x.x0)) - 0.3 * r[0].h : PW; };
  /* กรอบของ "ค่า" ทางขวาของหัวข้อ — สิ้นสุดที่หัวข้อถัดไปบนบรรทัดเดียวกัน */
  function rowZone(W, A, L, xmax){
    const nx = A.all.filter(x => x !== L && x.x0 > L.x1 && Math.abs(x.cy - L.cy) < 0.8 * L.h).sort((p, q) => p.x0 - q.x0)[0], xr = Math.min(xmax, nx ? nx.x0 - 0.3 * L.h : 1e9);
    let band = W.filter(v => v.x0 > L.x1 + 0.2 * L.h && v.x1 <= xr && Math.abs((v.y0 + v.y1) / 2 - L.cy) < 0.7 * L.h && !isPunct(v.t)).sort((p, q) => p.x0 - q.x0);
    if (!band.length) return null; const keep = [band[0]]; for (let i = 1; i < band.length; i++){ if (band[i].x0 - keep[keep.length - 1].x1 > 2.5 * L.h) break; keep.push(band[i]); } band = keep;
    const p = 0.9 * L.h;
    return { x0: Math.max(L.x1 + 0.15 * L.h, Math.min(...band.map(v => v.x0)) - p), x1: Math.min(xr, Math.max(...band.map(v => v.x1)) + p), y0: Math.min(L.y0, ...band.map(v => v.y0)) - 0.5 * L.h, y1: Math.max(L.y1, ...band.map(v => v.y1)) + 0.5 * L.h, words: band };
  }
  /* Company Invoice (REMARKS): ค่าอยู่บรรทัดเดียวกับหัวข้อ + บรรทัดต่อที่ชิดซ้ายตรงกับหัวข้อ */
  function compZone(W, L, PW){ const lh = L.h;
    let line = W.filter(v => v.x0 >= L.x1 - 2 && Math.abs((v.y0 + v.y1) / 2 - L.cy) < 0.7 * lh).sort((p, q) => p.x0 - q.x0), keep = [], px = L.x1;
    for (const v of line){ if (v.x0 - px > 3.5 * lh) break; keep.push(v); px = v.x1; }
    let xr = Math.max(L.x1, ...keep.map(v => v.x1)), yb = Math.max(L.y1, ...keep.map(v => v.y1)), all = keep.slice();
    for (let n = 0; n < 3; n++){
      const nx = W.filter(v => v.y0 > yb - 0.35 * lh && v.y0 - yb < 1.3 * lh && v.x0 >= L.x0 - 1.2 * lh && v.x1 <= xr + 6 * lh && !isPunct(v.t));
      if (!nx.length || Math.min(...nx.map(v => v.x0)) > L.x0 + 2.5 * lh) break;
      const top = Math.min(...nx.map(v => v.y0)), ln = nx.filter(v => v.y0 - top < 0.7 * lh); all.push(...ln); yb = Math.max(...ln.map(v => v.y1)); xr = Math.max(xr, ...ln.map(v => v.x1)); }
    return all.some(v => !isPunct(v.t)) ? { x0: L.x0 - 0.6 * lh, x1: Math.min(PW, xr + 1.0 * lh), y0: L.y0 - 0.5 * lh, y1: yb + 0.5 * lh, words: all } : null;
  }
  /* Customer Name (กรอบ CUSTOMER): ค่าอยู่บรรทัดเดียวกับหัวข้อ หรือบรรทัดใต้หัวข้อ จนถึงหัวข้อถัดไป (Tax ID : …) · อยู่ทางซ้ายของกรอบ INVOICE DETAILS เท่านั้น */
  function custZone(W, A, PW){ const L = A.cust, lh = L.h, xr = A.inv ? A.inv.x0 - 4 * lh : 0.55 * PW;
    const isLab = ln => ln.slice().sort((p, q) => p.x0 - q.x0).slice(0, 5).some(v => /:\s*$/.test(v.t));
    const all = []; { let px = L.x1; for (const v of W.filter(v => v.x0 >= L.x1 - 2 && v.x1 <= xr && Math.abs((v.y0 + v.y1) / 2 - L.cy) < 0.7 * lh).sort((p, q) => p.x0 - q.x0)){ if (v.x0 - px > 3.5 * lh) break; px = v.x1; if (!isPunct(v.t)) all.push(v); } }   /* ค่าบนบรรทัดเดียวกับหัวข้อ: ต้องต่อเนื่องจากหัวข้อ (ไม่ข้ามไปกรอบอื่น) */
    let yb = L.y1;
    for (let n = 0; n < 3; n++){
      const nx = W.filter(v => v.y0 > yb - 0.35 * lh && v.y0 - yb < 1.6 * lh && v.x0 >= L.x0 - 1.2 * lh && v.x1 <= xr);
      if (!nx.length) break; const top = Math.min(...nx.map(v => v.y0)), ln = nx.filter(v => v.y0 - top < 0.7 * lh);
      if (isLab(ln) || Math.min(...ln.map(v => v.x0)) > L.x0 + 2.5 * lh) break;
      all.push(...ln.filter(v => !isPunct(v.t))); yb = Math.max(...ln.map(v => v.y1)); }
    if (!all.length) return null;
    return { x0: Math.max(0, Math.min(...all.map(v => v.x0)) - 0.3 * lh), x1: Math.min(xr, Math.max(...all.map(v => v.x1)) + 1.0 * lh), y0: Math.min(...all.map(v => v.y0)) - 0.2 * lh, y1: Math.max(...all.map(v => v.y1)) + 0.5 * lh, words: all };
  }
  const symList = d => { const o = []; for (const w of (d.words || [])) for (const s of (w.symbols || [])) o.push({ t: s.text, c: s.confidence }); return o; };
  const lineText = d => (d.lines && d.lines.length ? d.lines.map(l => (l.words || []).map(w => w.text).join(' ')) : String(d.text || '').split('\n')).map(clean).filter(Boolean);
  /* ค่า 1 ช่องจากผล OCR 1 รอบ (ไม่แก้ตัวอักษร: ตัดเฉพาะเครื่องหมาย ":" ของหัวข้อ / ช่องว่างหัวท้าย) */
  function valOf(k, d){
    const lines = lineText(d); let v;
    if (k === 'comp'){ const t = lines.join(' '), m = /^\s*Company\s+Invoice\s*[:;.]?\s*(.*)$/i.exec(t); if (!m) return { v: '', bad: 'ไม่พบหัวข้อ Company Invoice' }; v = clean(m[1]); }
    else if (k === 'cust'){ v = clean(lines.join(' ')); if (!v) return { v: '', bad: 'อ่านไม่ได้' }; }
    else { if (lines.length !== 1) return { v: '', bad: 'อ่านได้หลายบรรทัด' }; v = clean(lines[0].replace(/^[\s:]+/, '')); }
    let minAll = 100, minC = 100; for (const s of symList(d)){ if (!isPunct(s.t)) minAll = Math.min(minAll, s.c); if (/[0OQD1Il5S8B2Z6G]/.test(s.t)) minC = Math.min(minC, s.c); }
    return { v, minAll, minC };
  }
  /* ข้อความจาก PDF โดยตรง (เฉพาะ PDF ที่ไม่ใช่ภาพสแกนเต็มหน้า — ชั้นข้อความที่เครื่องสแกนแปะมาเองไม่ใช้ เพราะตรวจความถูกต้องไม่ได้) */
  async function pdfTextWords(page, J){
    const vp = page.getViewport({ scale: 1 }), tc = await page.getTextContent(), W = [];
    for (const it of tc.items){ const s = String(it.str || ''); if (!s.trim()) continue;
      const m = J.Util.transform(vp.transform, it.transform), h = Math.hypot(m[2], m[3]) || 10, x = m[4], y = m[5] - h, wd = (it.width || 0) * vp.scale;
      if (Math.abs(m[1]) > 0.2 * Math.abs(m[0])) continue;   /* ข้อความแนวตั้ง/เอียงมาก ไม่ใช้ */
      const parts = s.split(/(\s+)/); let pos = 0; const per = wd / Math.max(1, s.length);
      for (const p of parts){ if (p.trim()) W.push({ t: p, c: 100, x0: x + pos * per, x1: x + (pos + p.length) * per, y0: y, y1: y + h }); pos += p.length; } }
    return { W, PW: vp.width };
  }
  async function hasPageImage(page, J){
    try { const ops = await page.getOperatorList(), O = J.OPS, vp = page.getViewport({ scale: 1 }), area = vp.width * vp.height; let ctm = [1, 0, 0, 1, 0, 0]; const st = [];
      const mul = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
      for (let i = 0; i < ops.fnArray.length; i++){ const f = ops.fnArray[i], a = ops.argsArray[i];
        if (f === O.save) st.push(ctm); else if (f === O.restore) ctm = st.pop() || ctm; else if (f === O.transform) ctm = mul(ctm, a);
        else if (f === O.paintImageXObject || f === O.paintJpegXObject || f === O.paintImageMaskXObject || f === O.paintImageXObjectRepeat){ if (Math.abs(ctm[0] * ctm[3] - ctm[1] * ctm[2]) > 0.25 * area) return true; } }
      return false; } catch (_){ return true; }
  }
  const isNA = v => /^(n\s*\/\s*a|n\.a\.?)$/i.test(clean(v));
  const zoneText = Z => { const ws = Z.words.slice().sort((p, q) => p.y0 - q.y0), lines = []; for (const w of ws){ const l = lines[lines.length - 1]; if (l && w.y0 - l[0].y0 < 0.6 * (w.y1 - w.y0)) l.push(w); else lines.push([w]); }
    return clean(lines.map(l => l.sort((p, q) => p.x0 - q.x0).map(v => v.t).join(' ')).join(' ').replace(/^[\s:]+/, '')); };
  /* PDF TEXT: ข้อความจริงจากไฟล์ (ไม่ต้อง OCR) → { f, lab } หรือ null (ข้อมูลบังคับไม่ครบ → ไป OCR) */
  function textRead(W, PW){
    const A = anchors(W, PW); if (!A.inv || !A.job || !A.cust || !A.comp || A.bad || !A.grid.length) return null;
    const f = {}, lab = {}, zi = rowZone(W, A, A.inv, PW), zj = rowZone(W, A, A.job, PW), zc = custZone(W, A, PW), zp = compZone(W, A.comp, PW);
    if (!zi || !zj || !zc || !zp) return null;
    f.inv = zoneText(zi); f.job = zoneText(zj); f.cust = zoneText(zc); f.comp = zoneText(zp);
    if (fmtBad('inv', f.inv, true) || fmtBad('job', f.job, true) || !f.cust || !f.comp) return null;
    /* ตาราง 4 ช่อง: ต้องพบหัวข้ออย่างน้อย 3 ช่อง · ช่องที่ไม่พบหัวข้อต้องไม่มีข้อความอยู่จริง (มีข้อความแต่อ่านหัวข้อไม่ได้ = ไม่ถือเป็นช่องว่าง → ไป OCR / AI) */
    const have = SLOTS.filter(k => A.slot[k]); if (have.length < 3) return null;
    if (have.length === 3){ const k = SLOTS.find(x => !A.slot[x]), rowL = A.slot[k[0] + (k[1] === 'l' ? 'r' : 'l')], colL = A.slot[(k[0] === 't' ? 'b' : 't') + k[1]], xmax = k[1] === 'l' ? rowL.x0 - 0.3 * rowL.h : PW;
      if (W.some(w => Math.abs((w.y0 + w.y1) / 2 - rowL.cy) < 0.7 * rowL.h && w.x1 > colL.x0 - rowL.h && w.x0 < xmax && !isPunct(w.t))) return null; }
    for (const k of SLOTS){ const L = A.slot[k]; lab[k] = L ? L.disp : ''; const Z = L && rowZone(W, A, L, slotMax(A, k, PW)), v = Z ? zoneText(Z) : ''; f[k] = isNA(v) ? 'N/A' : v; }
    return { f, lab };
  }
  /* ตรวจรูปแบบ (ไม่แก้ค่า) · free = ค่าของช่องที่ไม่ใช่เลขใบขนสินค้า (ข้อความอิสระ) */
  function fmtBad(k, v, formatOnly){
    if (!v) return 'อ่านไม่ได้';
    if (k === 'inv') return INV_RE.test(v) ? '' : 'รูปแบบ Invoice No. ผิดปกติ';
    if (k === 'job') return !JOB_RE.test(v) ? 'รูปแบบ Job No. ผิดปกติ' : !formatOnly && !/^JOB/.test(v) ? 'Job No. ไม่ได้ขึ้นต้นด้วย JOB' : '';
    if (k === 'decl') return !DECL_RE.test(v) ? 'รูปแบบเลขใบขนสินค้าผิดปกติ' : !formatOnly && /[OISBZGQ]/.test(v[4]) ? 'เลขใบขนสินค้ามีตัวอักษรเสี่ยงอ่านผิด' : '';
    if (k === 'free') return !PO_RE.test(v) || /[.\-_/]$/.test(v) ? 'รูปแบบข้อมูลผิดปกติ' : '';
    return '';
  }
  const masterKey = s => clean(s).toUpperCase().replace(/[\s.]+$/, '');   /* เทียบ MASTER: ไม่สนตัวพิมพ์ / ช่องว่างเกิน / หลายบรรทัด / จุดท้ายชื่อ */
  /* อ่าน 1 ไฟล์ → { by:'text'|'ocr'|'', pages, f:{inv,job,tl,tr,bl,br,cust,comp}, lab:{tl,tr,bl,br}, why:[…], ms } · why ว่าง = ผ่านการตรวจฝั่ง OCR
     mt = { cust: fn, comp: fn } ฟังก์ชันหาชื่อย่อจาก MASTER · onOcr = แจ้งเมื่อ PDF TEXT ใช้ไม่ได้และเริ่ม OCR */
  async function ocrRead(bytes, mt, onOcr){
    if (typeof mt === 'function') mt = { comp: mt }; mt = mt || {};
    const t0 = performance.now(), J = await pdfJs(); let doc;
    try { doc = await J.getDocument({ data: bytes.slice(), stopAtErrors: false }).promise; } catch (e){ throw cErr('PDF เสียหายหรือมีรหัสผ่าน', 'bad_file'); }
    const out = { by: '', pages: doc.numPages, f: { inv: '', job: '', tl: '', tr: '', bl: '', br: '', cust: '', comp: '' }, lab: { tl: '', tr: '', bl: '', br: '' }, why: [], ms: 0, q: {} };
    try {
      const page = await doc.getPage(1);
      /* (1) PDF TEXT */
      try { const { W, PW } = await pdfTextWords(page, J);
        if (W.length >= 12 && !(await hasPageImage(page, J))){ const m = textRead(W, PW);
          if (m){ out.by = 'text'; Object.assign(out.f, m.f); out.lab = m.lab; out.ms = performance.now() - t0; return out; } } } catch (_){}
      /* (2) OCR */
      if (onOcr) try { onOcr(); } catch (_){}
      const v1 = page.getViewport({ scale: 1 }), sc = OCR.cfg.HI / Math.max(v1.width, v1.height * 0.707, 1), vp = page.getViewport({ scale: Math.min(sc, 5) });
      let hi = mkCv(vp.width, vp.height); { const x = hi.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, hi.width, hi.height); await page.render({ canvasContext: x, viewport: vp }).promise; }
      out.q.tRender = Math.round(performance.now() - t0);
      let W = [], A = { all: [], slot: {}, grid: [] };
      /* อ่านหาหัวข้อเฉพาะบริเวณ (ภาพย่อ) แล้วแปลงพิกัดกลับเป็นของภาพใหญ่ */
      const scan = async (fx0, fy0, fx1, fy1) => { const b = { x0: hi.width * fx0, y0: hi.height * fy0, x1: hi.width * fx1, y1: hi.height * fy1 }, k = OCR.cfg.WA / hi.width, lo = mkCv((b.x1 - b.x0) * k, (b.y1 - b.y0) * k), x = lo.getContext('2d');
        x.fillStyle = '#fff'; x.fillRect(0, 0, lo.width, lo.height); x.imageSmoothingQuality = 'high'; x.drawImage(hi, b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0, 0, 0, lo.width, lo.height);
        const d = await ocrRec(lo, 11); return (d.words || []).filter(w => clean(w.text)).map(w => ({ t: w.text, c: w.confidence, x0: b.x0 + w.bbox.x0 / k, y0: b.y0 + w.bbox.y0 / k, x1: b.x0 + w.bbox.x1 / k, y1: b.y0 + w.bbox.y1 / k })); };
      /* บริเวณที่หัวข้ออยู่ตามแบบฟอร์มปกติ (CUSTOMER · INVOICE DETAILS · ตาราง 4 ช่อง · REMARKS) — ไม่พบครบ = อ่านทั้งหน้า */
      const bands = async () => { const r = await Promise.all([scan(0.5, 0.06, 1, 0.26), scan(0, 0.06, 0.56, 0.26), scan(0, 0.2, 1, 0.42), scan(0, 0.58, 0.64, 0.90)]); W = [].concat(...r); A = anchors(W, hi.width); };
      const full = async () => { W = await scan(0, 0, 1, 1); A = anchors(W, hi.width); };
      const land = hi.width > hi.height * 1.15; let found = false, turned = 0;
      for (const deg of (land ? [90, 180, 90, 180] : [0, 180, 90, 180])){   /* กลับหัว / ตะแคง: หมุนจนพบหัวข้อ */
        if (deg){ hi = cvRot(hi, deg); turned = (turned + deg) % 360; } await bands(); if (anchorN(A) >= 2){ found = true; break; } }
      if (!found){ if (turned){ hi = cvRot(hi, 360 - turned); turned = 0; } await full(); }
      if (turned) out.q.rot = turned;
      { /* เอกสารเอียง: วัดมุมจากหัวข้อของตาราง 4 ช่อง — คู่ที่อยู่ใกล้กันที่สุด = คอลัมน์เดียวกัน (บอกมุมคร่าว ๆ) → เลือกคู่ซ้าย-ขวาที่มุมตรงกัน (วัดละเอียด) แล้วหมุนกลับให้ตรง */
        const G = A.grid, deg = (dy, dx) => Math.atan2(dy, dx) * 180 / Math.PI; let ang = null;
        if (G.length >= 3){ let col = null, cd = 1e18; for (const a of G) for (const b of G){ if (a === b || b.cy <= a.cy) continue; const d = Math.hypot(b.x0 - a.x0, b.cy - a.cy); if (d < cd){ cd = d; col = [a, b]; } }
          if (col){ const rough = deg(col[1].cy - col[0].cy, col[1].x0 - col[0].x0) - 90; let bd = 1e9;
            for (const a of G) for (const b of G){ if (b.x0 - a.x0 < 0.2 * hi.width) continue; const g = deg(b.cy - a.cy, b.x0 - a.x0); if (Math.abs(g - rough) < bd){ bd = Math.abs(g - rough); ang = g; } } } }
        else if (G.length === 2 && Math.abs(G[1].x0 - G[0].x0) > 0.2 * hi.width && Math.abs(G[1].cy - G[0].cy) < 0.5 * G[0].h){ const [a, b] = G[0].x0 < G[1].x0 ? G : [G[1], G[0]]; ang = deg(b.cy - a.cy, b.x0 - a.x0); }
        if (ang != null && Math.abs(ang) > 0.3 && Math.abs(ang) < 20){ hi = cvRot(hi, -ang); out.q.deskew = +ang.toFixed(2); await bands(); } }
      if (!anchorsDone(A)) await full();
      out.q.tAnchor = Math.round(performance.now() - t0); out.q.labels = A.all.map(x => x.k).join(',');
      /* อ่านค่า 1 ช่องหลายมุมมอง → ต้องได้ค่าเดียวกัน */
      const readZone = async (kind, b0, lh, label) => {
        const isName = kind === 'comp' || kind === 'cust', match = isName ? mt[kind] : null, psm = isName ? 6 : 7, rs = [];
        const box = g => ({ x0: Math.max(0, b0.x0 - (isName ? 0 : g * lh)), y0: Math.max(0, b0.y0 - (kind === 'cust' ? 0 : g * lh)), x1: Math.min(hi.width, b0.x1 + g * lh), y1: Math.min(hi.height, b0.y1 + g * lh) });
        const add = async vs => { rs.push(...(await Promise.all(vs.map(([s, g]) => ocrRec(cvCrop(hi, box(g), s), psm)))).map(d => valOf(kind, d))); };
        const slot = kind === 'decl' || kind === 'free'; let nameAll = false;
        const okF = v => isName ? nameAll || !match || !!match(v) : (slot && isNA(v)) || !fmtBad(kind, v, true), keyOf = v => isName ? masterKey(v) : isNA(v) ? 'N/A' : v;
        const judge = n => { const valid = rs.filter(r => r.v && !r.bad && okF(r.v)), keys = new Set(valid.map(r => keyOf(r.v))); return { valid, ok: valid.length >= n && keys.size === 1 }; };
        await add(OCR_VIEWS.slice(0, 3)); let j = judge(3);                       /* อ่าน 3 มุมมอง ต้องได้ค่าเดียวกันทั้งหมด */
        if (!j.ok){ await add(OCR_VIEWS.slice(3)); j = judge(4); }                /* ไม่ตรงกัน → อ่านเพิ่มอีก 2 มุมมอง ต้องตรงกันอย่างน้อย 4 และไม่มีค่าที่ถูกรูปแบบค่าอื่นขัดแย้ง */
        if (!j.ok && isName && match && !j.valid.length && rs.some(r => r.v)){ nameAll = true; j = judge(4); }   /* ไม่มีมุมมองใดตรง MASTER = อาจเป็นชื่อใหม่ → ต้องอ่านตรงกันอย่างน้อย 4 มุมมอง */
        /* ค่าข้อความอิสระ (เลขอ้างอิงของลูกค้า — ไม่มีรูปแบบตายตัวให้ตรวจ): ต้องอ่านตรงกันครบทุกมุมมอง และตัวอักษร/ตัวเลขที่สับสนกันได้ (0/O 1/I 5/S 8/B 2/Z 6/G) ต้องมั่นใจสูงทุกมุมมอง — ไม่ผ่าน = ส่ง AI */
        let weak = false; if (j.ok && kind === 'free' && !isNA(j.valid[0].v)){ if (rs.length < OCR_VIEWS.length) await add(OCR_VIEWS.slice(3)); j = judge(OCR_VIEWS.length); weak = j.ok && Math.min(...j.valid.map(r => r.minC)) < OCR_MIN_CONF; }
        out.q[label] = { v: rs.map(r => r.v || ('!' + (r.bad || ''))), n: rs.length, valid: j.valid.length, minAll: Math.round(Math.min(100, ...j.valid.map(r => r.minAll))) };
        if (!j.ok) return { st: 'bad', v: isName && !j.valid.length ? ((rs.find(r => r.v) || {}).v || '') : '', why: !j.valid.length ? (rs.some(r => r.v) ? (isName ? 'อ่านชื่อได้ไม่ตรงกัน' : 'รูปแบบผิดปกติ') : 'อ่านไม่ได้') : 'ผลการอ่านหลายรอบไม่ตรงกัน' };
        const cnt = new Map(); for (const r of j.valid) cnt.set(r.v, (cnt.get(r.v) || 0) + 1); const v = [...cnt.entries()].sort((p, q) => q[1] - p[1])[0][0];
        if (out.q[label].minAll < OCR_MIN_SYM) return { st: 'bad', v: '', why: 'ความมั่นใจ OCR ต่ำ' };
        if (weak) return { st: 'bad', v: '', why: 'มีตัวอักษร/ตัวเลขที่อาจอ่านสับสน (ความมั่นใจไม่ถึงเกณฑ์)' };
        if (slot && isNA(v)) return { st: 'ok', v: 'N/A' };
        const fb = fmtBad(kind, v); if (fb) return { st: 'bad', v: '', why: fb };
        return { st: 'ok', v };
      };
      /* ช่องที่มีหัวข้อแต่ไม่พบค่า: ตรวจซ้ำด้วยภาพความละเอียดเต็ม — พบตัวอักษร = อ่านไม่ชัด (ไม่ถือเป็นช่องว่างจริง) */
      const emptySure = async (L, xmax) => { const b = { x0: L.x1 + 0.3 * L.h, x1: Math.min(hi.width, xmax, L.x1 + 26 * L.h), y0: Math.max(0, L.y0 - 0.4 * L.h), y1: Math.min(hi.height, L.y1 + 0.4 * L.h) }; if (b.x1 - b.x0 < 2 * L.h) return true;
        const d = await ocrRec(cvCrop(hi, b, 1), 7); return lineText(d).join('').replace(/[^A-Za-z0-9]/g, '').length < 2; };
      const jobs = [], put = (k, name, p) => jobs.push(p.then(r => { if (r.st === 'ok') out.f[k] = r.v; else { out.why.push(name + ': ' + (r.why || 'อ่านไม่ได้')); if (r.v) out.f[k] = r.v; } }));
      const req = (k, name, L, kind) => { if (!L){ out.why.push('ไม่พบหัวข้อ ' + name); return; } const Z = rowZone(W, A, L, hi.width); if (!Z){ out.why.push('ไม่พบค่า ' + name); return; } put(k, name, readZone(kind, Z, L.h, k)); };
      req('inv', 'Invoice No. (INVOICE DETAILS)', A.inv, 'inv'); req('job', 'Job No.', A.job, 'job');
      if (!A.cust) out.why.push('ไม่พบหัวข้อ Customer Name'); else { const Z = custZone(W, A, hi.width); if (!Z) out.why.push('ไม่พบค่า Customer Name'); else put('cust', 'Customer Name', readZone('cust', Z, A.cust.h, 'cust')); }
      if (!A.comp) out.why.push('ไม่พบหัวข้อ Company Invoice'); else { const Z = compZone(W, A.comp, hi.width); if (!Z) out.why.push('ไม่พบค่า Company Invoice'); else put('comp', 'Company Invoice', readZone('comp', Z, A.comp.h, 'comp')); }
      /* ตาราง 4 ช่อง */
      if (A.bad) out.why.push('ตาราง 4 ช่อง: ' + A.bad);
      else {
        const have = SLOTS.filter(k => A.slot[k]); let inf = null;
        if (have.length === 3){   /* หัวข้อที่ OCR อ่านไม่ได้ 1 ช่อง = หัวข้อภาษาไทย "เลขใบขนสินค้า": ยืนยันด้วยค่าที่มีรูปแบบเลขใบขนสินค้าในช่องนั้น (ตำแหน่งจากหัวข้อแถวเดียวกัน + คอลัมน์เดียวกัน) */
          const k = SLOTS.find(x => !A.slot[x]), rowL = A.slot[k[0] + (k[1] === 'l' ? 'r' : 'l')], colL = A.slot[(k[0] === 't' ? 'b' : 't') + k[1]];
          const xmax = k[1] === 'l' ? rowL.x0 - 0.3 * rowL.h : hi.width, c = W.filter(w => Math.abs((w.y0 + w.y1) / 2 - rowL.cy) < 0.7 * rowL.h && w.x0 >= colL.x0 - rowL.h && w.x1 <= xmax && /^A[0-9A-Z]{11,15}$/.test(w.t.replace(/[^0-9A-Za-z]/g, '').toUpperCase()));
          if (c.length === 1){ const w = c[0], h = w.y1 - w.y0; inf = { k, Z: { x0: w.x0 - 0.9 * h, x1: w.x1 + 0.9 * h, y0: w.y0 - 0.5 * h, y1: w.y1 + 0.5 * h }, h }; } }
        if (have.length + (inf ? 1 : 0) < 4) out.why.push('ตาราง 4 ช่อง: OCR พบหัวข้อ ' + have.length + ' จาก 4 ช่อง (หัวข้อภาษาไทย / หัวข้อไม่ชัด) — ให้ AI ตรวจ');
        else for (const k of SLOTS){ const L = A.slot[k], name = SLOT_TH[k] + ' (' + (L ? L.disp : 'เลขใบขนสินค้า') + ')';
          if (!L){ out.lab[k] = 'เลขใบขนสินค้า'; put(k, name, readZone('decl', inf.Z, inf.h, k)); continue; }
          out.lab[k] = L.disp; const xmax = slotMax(A, k, hi.width), Z = rowZone(W, A, L, xmax), kind = L.k === 'decl' ? 'decl' : 'free';
          if (Z) put(k, name, readZone(kind, Z, L.h, k)); else jobs.push(emptySure(L, xmax).then(ok => { if (!ok) out.why.push(name + ': อ่านไม่ชัดเจน'); })); }
      }
      await Promise.all(jobs);
      out.by = 'ocr'; out.ms = performance.now() - t0; return out;
    } finally { try { doc.destroy(); } catch (_){} }
  }
  /* ── ZIP: อ่าน (Stored / Deflate) ── */
  async function inflateRaw(u8){ const ds = new DecompressionStream('deflate-raw'); return new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(ds)).arrayBuffer()); }
  async function unzipPdfs(u8, zipName){
    const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength); let e = -1;
    for (let i = u8.length - 22; i >= Math.max(0, u8.length - 22 - 65535); i--) if (dv.getUint32(i, true) === 0x06054b50){ e = i; break; }
    if (e < 0) throw cErr(zipName + ': ไม่ใช่ไฟล์ ZIP ที่ถูกต้อง', 'bad_zip');
    const n = dv.getUint16(e + 10, true); let p = dv.getUint32(e + 16, true); const out = [], skipped = [], failed = [];
    if (n === 0xffff || p === 0xffffffff) throw cErr(zipName + ': ไม่รองรับ ZIP64', 'bad_zip');
    for (let k = 0; k < n; k++){
      if (p + 46 > u8.length || dv.getUint32(p, true) !== 0x02014b50) throw cErr(zipName + ': โครงสร้าง ZIP เสียหาย', 'bad_zip');
      const flag = dv.getUint16(p + 8, true), meth = dv.getUint16(p + 10, true), csz = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), lo = dv.getUint32(p + 42, true);
      const path = new TextDecoder('utf-8').decode(u8.subarray(p + 46, p + 46 + nl)); p += 46 + nl + xl + cl;
      if (path.endsWith('/') || /(^|\/)(__MACOSX\/|\._)/.test(path)) continue;
      const base = path.split('/').pop();
      if (!/\.pdf$/i.test(base)){ skipped.push(base); continue; }
      if (flag & 1){ failed.push(base + ' (มีรหัสผ่าน)'); continue; }
      const lnl = dv.getUint16(lo + 26, true), lxl = dv.getUint16(lo + 28, true), raw = u8.subarray(lo + 30 + lnl + lxl, lo + 30 + lnl + lxl + csz);
      let data = null; try { data = meth === 0 ? raw.slice() : meth === 8 ? await inflateRaw(raw) : null; } catch (_) { data = null; }
      if (!data){ failed.push(base + ' (แตกไฟล์ไม่ได้)'); continue; }
      out.push({ name: base, bytes: data, src: zipName });
    }
    return { out, skipped, failed };
  }
  /* ── ZIP: เขียน (Stored · ไม่บีบอัด → Binary ของ PDF ในไฟล์ ZIP เหมือนต้นฉบับทุก Byte) ── */
  const CRC_T = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++){ let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(u8){ let c = 0xFFFFFFFF; for (let i = 0; i < u8.length; i++) c = CRC_T[(c ^ u8[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function zipStore(files){
    const enc = new TextEncoder(), parts = [], cen = []; let off = 0; const d = new Date();
    const dt = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate(), tm = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
    for (const f of files){
      const nm = enc.encode(f.name), crc = crc32(f.bytes), sz = f.bytes.length;
      const lh = new DataView(new ArrayBuffer(30)); lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(8, 0, true); lh.setUint16(10, tm, true); lh.setUint16(12, dt, true);
      lh.setUint32(14, crc, true); lh.setUint32(18, sz, true); lh.setUint32(22, sz, true); lh.setUint16(26, nm.length, true); lh.setUint16(28, 0, true);
      parts.push(new Uint8Array(lh.buffer), nm, f.bytes);
      const ch = new DataView(new ArrayBuffer(46)); ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint16(10, 0, true); ch.setUint16(12, tm, true); ch.setUint16(14, dt, true);
      ch.setUint32(16, crc, true); ch.setUint32(20, sz, true); ch.setUint32(24, sz, true); ch.setUint16(28, nm.length, true); ch.setUint32(42, off, true);
      cen.push(new Uint8Array(ch.buffer), nm); off += 30 + nm.length + sz;
    }
    const csz = cen.reduce((a, b) => a + b.length, 0), eo = new DataView(new ArrayBuffer(22));
    eo.setUint32(0, 0x06054b50, true); eo.setUint16(8, files.length, true); eo.setUint16(10, files.length, true); eo.setUint32(12, csz, true); eo.setUint32(16, off, true);
    return new Blob([...parts, ...cen, new Uint8Array(eo.buffer)], { type: 'application/zip' });
  }
  function saveBlob(blob, name){ const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); }

  /* ── ข้อความ / สถานะ ── */
  function msg(t, kind){ const el = $('sr-msg'); if (!el) return; el.textContent = t || ''; el.style.color = kind === 'err' ? '#b91c1c' : kind === 'warn' ? '#b45309' : kind === 'ok' ? '#15803d' : '#334155'; }
  function aiSt(t, cls){ const el = $('sr-ai-st'); if (el){ el.textContent = t; el.className = cls || ''; } }

  /* ── MASTER COMPANY NAME ── */
  async function rpc(name, args){ const c = sb(); if (!c) return { success: false, error: 'no_client' };
    const t = creds(); if (!t) return { success: false, error: 'forbidden' };
    try { const { data, error } = await c.rpc(name, Object.assign({ p_username: t.username, p_password: t.password }, args || {}));
      if (error) return { success: false, error: /PGRST202|42883|not find the function|does not exist/i.test((error.code || '') + ' ' + (error.message || '')) ? 'not_installed' : 'rpc', msg: error.message };
      return data && typeof data === 'object' ? data : { success: false, error: 'rpc' }; } catch (e){ return { success: false, error: 'network' }; } }
  const M_ERR = { not_installed: 'ยังไม่ได้ติดตั้งฐานข้อมูล MASTER COMPANY NAME (ต้องรัน RUN-310-scan-rename.sql)', forbidden: 'ไม่มีสิทธิ์ — กรุณาเข้าสู่ระบบใหม่', network: 'เชื่อมต่อฐานข้อมูลไม่ได้', duplicate_key: 'ชื่อนี้มีอยู่แล้วใน MASTER', invalid: 'ข้อมูลไม่ถูกต้อง (ชื่อย่อห้ามว่าง / ห้ามมี , \\ / : * ? " < > |)', not_found: 'ไม่พบรายการ (อาจถูกลบไปแล้ว)', bad_data: 'ไม่มีข้อมูลให้บันทึก', no_client: 'ยังไม่ได้เชื่อมต่อฐานข้อมูล' };
  const mErr = (j, K) => (K === 'cust' && j && j.error === 'not_installed') ? 'ยังไม่ได้ติดตั้งฐานข้อมูล MASTER CUSTOMER NAME (ต้องรัน RUN-318-scan-rename-customer.sql)' : M_ERR[j && j.error] || ('บันทึกไม่สำเร็จ' + (j && j.error ? ' (' + j.error + ')' : ''));
  async function masterLoad1(K){
    const m = M[K], owner = S.authEpoch, j = await rpc(m.tbl + '_list');
    if (owner !== S.authEpoch) return false;
    if (!j.success){ m.ok = false; m.err = mErr(j, K); m.map = new Map(); m.map2 = new Map(); m.rows = []; return false; }
    m.ok = true; m.err = ''; if (K === 'comp' || !S.role) S.role = String(j.role || '');
    m.rows = (Array.isArray(j.rows) ? j.rows : []).map(r => K === 'cust' ? Object.assign({}, r, { company_name: r.customer_name }) : r);
    m.map = new Map(m.rows.map(r => [norm(r.company_name), String(r.short_name || '')]));
    m.map2 = new Map(); for (const r of m.rows){ const k = masterKey(r.company_name), sh = String(r.short_name || ''); if (!k || !sh) continue; if (!m.map2.has(k)) m.map2.set(k, new Set()); m.map2.get(k).add(sh); }
    return true;
  }
  /* โหลด MASTER COMPANY NAME + MASTER CUSTOMER NAME (แยกตาราง · แยกสถานะ — ตารางใดโหลดไม่ได้ แจ้งตามจริงเฉพาะตารางนั้น) */
  async function masterLoad(){ const r = await Promise.all([masterLoad1('comp'), masterLoad1('cust')]); return r[0]; }
  /* ชื่อย่อจาก MASTER: (1) ตรงกันทั้งชื่อ (ไม่สนตัวพิมพ์ / ช่องว่างเกิน / หลายบรรทัด) → (2) ต่างกันเฉพาะจุดท้ายชื่อ และจับคู่ได้ชื่อเดียวเท่านั้น · ไม่จับคู่ชื่อคล้าย ไม่แก้ MASTER */
  function shortOf(name, K = 'comp'){ const m = M[K] || M.comp; if (!name) return ''; const a = m.map.get(norm(name)); if (a) return a; const b = m.map2.get(masterKey(name)); return b && b.size === 1 ? [...b][0] : ''; }
  /* AUTO SHORT NAME: ตัดช่องว่าง/อักขระพิเศษ → ตัวพิมพ์ใหญ่ → 8 ตัวอักษรแรก (น้อยกว่า 8 ใช้เท่าที่มี) — ใช้เฉพาะเมื่อไม่พบใน MASTER */
  const alnumKey = s => clean(s).normalize('NFKC').toUpperCase().replace(/[^\p{L}\p{M}\p{N}]/gu, '');
  const autoShort = comp => Array.from(alnumKey(comp)).slice(0, 8).join('');
  function lev2(a, b){ if (Math.abs(a.length - b.length) > 2) return false; let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++){ const cur = [i]; let mn = i; for (let j = 1; j <= b.length; j++){ cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (cur[j] < mn) mn = cur[j]; } if (mn > 2) return false; prev = cur; }
    return prev[b.length] <= 2; }
  /* ชื่อที่ "ใกล้เคียงแต่ไม่ตรง" กับ MASTER (ต่างไม่เกิน 2 ตัวอักษร) = อาจเป็น OCR อ่านเพี้ยน → ไม่ถือเป็นบริษัทใหม่จนกว่า AI ยืนยัน */
  function nearMaster(comp, K = 'comp'){ const a = alnumKey(comp); if (!a) return ''; for (const r of (M[K] || M.comp).rows){ const b = alnumKey(r.company_name); if (b && (a === b || lev2(a, b))) return String(r.company_name); } return ''; }
  const shortBad = s => !s ? 'กรุณากรอก Short Name' : (BAD_CH.test(s) || s.includes(',')) ? 'Short Name ห้ามมี , \\ / : * ? " < > |' : /[. ]$/.test(s) ? 'Short Name ห้ามลงท้ายด้วยจุดหรือช่องว่าง' : '';

  /* Short Name ที่แสดง: ค่าที่พิมพ์ค้างไว้ (ยังไม่ SAVE) หรือค่าจาก MASTER / ชื่อย่ออัตโนมัติ · K = 'comp' (Company Invoice) | 'cust' (Customer Name) */
  const SF = { comp: 'short', cust: 'cshort' }, DF = { comp: 'draft', cust: 'cdraft' };
  const shown = (r, K = 'comp') => clean(r[DF[K]] != null ? r[DF[K]] : r[SF[K]]);
  const fnPart = v => String(v || '').replace(/[\/\\]/g, '-');                                   /* เฉพาะชื่อไฟล์: / → - (N/A → N-A) · หน้าจอแสดงตามต้นฉบับ */
  const cut8 = s => Array.from(String(s || '')).slice(0, 8).join('').replace(/[. ]+$/, '');      /* ชื่อย่อในชื่อไฟล์ไม่เกิน 8 ตัวอักษร (MASTER ไม่ถูกแก้) */
  const realVal = v => !!v && !isNA(v);
  const fileName = (o) => [fnPart(o.inv), fnPart(o.job), ...SLOTS.map(k => fnPart(o[k])), cut8(o.cshort), cut8(o.short)].join(',') + '.pdf';
  /* ── คำนวณชื่อไฟล์ 8 ช่อง / สถานะ (ไม่เรียก AI) ──
     INVOICE NJL,JOB NO.,บนซ้าย,บนขวา,ล่างซ้าย,ล่างขวา,CUSTOMER NAME,COMPANY INVOICE.pdf
     🟢 สำเร็จ · 🟠 รอตรวจสอบ (ข้อมูลไม่ชัดเจน / รอ SAVE) · 🔴 อ่านไม่สำเร็จ (ข้อมูลบังคับไม่ครบ / ชื่อไฟล์ซ้ำ) */
  function evalAll(){
    for (const r of S.rows){
      const v = r.v = { st: r.st, why: [], cell: {}, nameOK: false, src: {} }; r.short = ''; r.cshort = ''; r.newName = '';
      const ow = r.ocrWhy && r.ocrWhy.length ? 'OCR ไม่ผ่าน: ' + r.ocrWhy.join(' · ') : '';
      if (r.st === 'wait' && r.stage === 'ai'){ v.st = 'aiwait'; if (ow) v.why.push(ow);
        if (S.conn !== 'ready') v.why.push(HOLD_RE.test(S.connCode) ? 'รอวงเงิน AI กลาง — อ่านต่ออัตโนมัติเมื่อ AI พร้อม' : S.connMsg ? 'AI: ' + S.connMsg : 'รอเชื่อมต่อ AI'); }
      if (r.st === 'wait' || r.st === 'read') continue;
      if (r.st === 'bad'){ v.st = 'err'; v.doc = true; v.why.push(r.err || 'อ่านไม่ได้'); if (ow) v.why.push(ow); v.why.push('เก็บชื่อไฟล์เดิม'); continue; }
      const sh = {};
      for (const K of ['cust', 'comp']){ const m = M[K], nm = r[K], sf = SF[K];
        r[sf] = shortOf(nm, K); v.src[K] = r[sf] ? (m.autoNew.has(masterKey(nm)) ? 'new' : 'master') : '';
        /* ไม่พบใน MASTER (โหลด MASTER สำเร็จ + ชื่ออ่านได้ชัดเจน) → AUTO SHORT NAME 8 ตัวอักษรทันที ไม่ต้องกด SAVE */
        if (!r[sf] && nm && m.ok === true && r[K + 'Sure'] && !(r.unc && r.unc.includes(K))){ const a = autoShort(nm); if (a && !shortBad(a)){ r[sf] = a; v.src[K] = 'auto'; } }
        sh[K] = shown(r, K); }
      let complete = true, red = false, org = false;
      for (const [k, lb0] of FIELDS){ const val = r[k], slot = SLOTS.includes(k), lb = slot ? SLOT_TH[k] + (r.lab && r.lab[k] ? ' (' + r.lab[k] + ')' : '') : lb0;
        if (r.unc && r.unc.includes(k)){ v.cell[k] = 'warn'; v.why.push('อ่านไม่ชัดเจน: ' + lb + ' (ตรวจแล้วกด 💾 เพื่อยืนยัน)'); org = true; }   /* อ่านไม่ชัด ≠ ช่องว่างจริง */
        if (!val){ if (slot) continue; v.cell[k] = 'bad'; v.why.push('ไม่พบ ' + lb); red = true; complete = false; continue; }
        if (k !== 'comp' && k !== 'cust' && (BAD_V.test(val) || val.includes(','))){ v.cell[k] = 'warn'; v.why.push(lb + ' มีอักขระที่ใช้ตั้งชื่อไฟล์ไม่ได้ (, : * ? " < > |) — กรุณาแก้ไข'); org = true; complete = false; }
      }
      if (!SLOTS.some(k => realVal(r[k]))){ red = true; complete = false; v.why.push('ไม่มีข้อมูลจริงในตาราง 4 ช่อง (ต้องมีอย่างน้อย 1 ช่อง)'); }
      for (const K of ['cust', 'comp']){ const m = M[K], sf = SF[K], s = sh[K];
        if (s && shortBad(s)){ v.cell[sf] = 'bad'; v.why.push(m.shortLb + ': ' + shortBad(s)); red = true; complete = false; }
        else if (!r[sf]){ complete = false; if (r[K]){ org = true; v.cell[sf] = 'warn'; v.why.push(m.ok !== true ? 'โหลด ' + m.title + ' ไม่ได้ — ยังไม่ถือเป็นชื่อใหม่ (' + (m.err || 'กำลังโหลด') + ')' : s ? 'ไม่พบ' + m.shortLb + ' — กด SAVE เพื่อบันทึก "' + s + '" เข้า MASTER' : m.label + ' ยังไม่ชัดเจน — ไม่สร้างชื่อย่ออัตโนมัติ (กรอก' + m.shortLb + 'แล้วกด SAVE)'); } }
        else if (s !== r[sf]){ complete = false; org = true; v.cell[sf] = 'warn'; v.why.push(m.shortLb + 'ถูกแก้ไข — กด SAVE เพื่อบันทึกเข้า MASTER'); } }
      if (r.inv || r.job || sh.cust || sh.comp || SLOTS.some(k => r[k])) r.newName = fileName({ inv: r.inv, job: r.job, tl: r.tl, tr: r.tr, bl: r.bl, br: r.br, cshort: sh.cust, short: sh.comp });
      if (complete && r.newName.length > 200){ complete = false; red = true; v.why.push('ชื่อไฟล์ใหม่ยาวเกิน 200 ตัวอักษร'); }
      v.nameOK = complete; if (!complete) v.cell.new = red ? 'bad' : 'warn';
      v.st = (red || org) ? 'err' : 'ok'; v.rev = !red && org;   /* ข้อมูลไม่ครบ / ไม่แน่นอน → เก็บชื่อไฟล์เดิม (ไม่เดา ไม่สร้างชื่อไฟล์ผิด) */
      v.part = SLOTS.some(k => !realVal(r[k]));
      if (v.st === 'err'){ if (ow && !r.aiDone) v.why.push(ow); v.why.push('เก็บชื่อไฟล์เดิม'); }
      else for (const K of ['cust', 'comp']){ const m = M[K], s = sh[K];
        if (Array.from(s).length > 8) v.why.push(m.shortLb + ' "' + s + '" ยาวเกิน 8 ตัว — ชื่อไฟล์ใช้ 8 ตัวแรก (MASTER ไม่เปลี่ยน)');
        if (v.src[K] === 'auto' && s === r[SF[K]]){ const st = m.autoSt.get(masterKey(r[K])); v.pend = true; v.why.push(st === 'fail' ? m.shortLb + 'อัตโนมัติ "' + s + '" — บันทึก MASTER ไม่สำเร็จ: ' + (m.autoErr || '') + ' (ระบบจะลองใหม่ หรือกด SAVE)' : m.shortLb + 'อัตโนมัติ "' + s + '" — กำลังบันทึกเข้า MASTER'); } }
    }
    /* ซ้ำ = ชื่อไฟล์ใหม่เหมือนกันทั้งชื่อเท่านั้น — ไม่เขียนทับ · ไม่เติม (1) (2) */
    const g = new Map(); S.rows.forEach((r, i) => { if (r.v.nameOK){ const k = r.newName.toLowerCase(); if (!g.has(k)) g.set(k, []); g.get(k).push(i); } });
    for (const idx of g.values()) if (idx.length > 1) for (const i of idx){ const r = S.rows[i];
      r.v.dup = true; r.v.rev = false; r.v.cell.new = 'bad'; r.v.st = 'err'; r.v.why.push('ชื่อไฟล์ซ้ำ กับ ' + idx.filter(x => x !== i).map(x => 'ลำดับ ' + (x + 1) + ' (' + S.rows[x].name + ')').join(', ')); }
  }
  const canDl = r => r && r.v && r.v.st === 'ok';
  const fin = r => r.st !== 'wait' && r.st !== 'read';
  const aiHeld = r => r.st === 'wait' && r.stage === 'ai';   /* รอ AI (OCR ไม่ผ่าน · AI ยังไม่ได้อ่าน) */

  /* ── แสดงผล ── */
  const stKey = r => r.v.st === 'ok' ? (r.by === 'ai' ? 'okai' : 'okocr') : r.v.st;
  function visible(){ const q = S.q.trim().toLowerCase(); return S.rows.filter(r => (!S.filter || stKey(r) === S.filter) && (!q || [r.name, r.inv, r.job, r.tl, r.tr, r.bl, r.br, r.cust, r.comp, shown(r, 'cust'), shown(r, 'comp'), r.newName].some(x => String(x || '').toLowerCase().includes(q)))); }
  const COLS = [['inv', 'mono'], ['job', 'mono'], ['tl', 'mono'], ['tr', 'mono'], ['bl', 'mono'], ['br', 'mono'], ['cust', ''], ['comp', ''], ['cshort', 'mono'], ['short', 'mono']];
  const aiLabel = t => { t = clean(typeof t === 'string' ? t : '').replace(/\s*:\s*$/, ''); const a = labOf(t); return /ใบขน/.test(t) ? 'เลขใบขนสินค้า' : a === 'declno' ? 'Decl No.' : a === 'customerpo' ? 'Customer PO' : a === 'customerjobno' ? 'Customer Job No.' : a === 'invoiceno' ? 'Invoice No.' : a === 'bookingno' ? 'Booking No.' : a === 'masterblno' ? 'Master B/L No.' : a === 'houseblno' ? 'House B/L No.' : a === 'master' ? 'Master' : a === 'house' ? 'House' : t; };
  const stText = r => { const s = r.v.st, v = r.v; return s === 'ok' ? (v.pend ? '🟠 เปลี่ยนชื่อสำเร็จ — รอบันทึก MASTER' : (v.src.cust === 'new' || v.src.comp === 'new') ? '🟢 สำเร็จ — จดจำชื่อย่อใหม่แล้ว' : v.part ? '🟢 สำเร็จ — ใช้ข้อมูลที่มี' : '🟢 สำเร็จ — อ่านข้อมูลครบ')
    : s === 'read' ? (r.stage === 'ai' ? '🔵 กำลังอ่าน AI SONNET' : r.phase === 'ocr' ? '🔵 กำลังอ่าน OCR' : '🔵 กำลังอ่าน PDF') : s === 'aiwait' ? (S.conn === 'ready' ? '🟠 รอ AI' : '🟠 รอเชื่อมต่อ AI')
    : s === 'err' ? (v.rev ? '🟠 รอตรวจสอบ — ข้อมูลไม่ชัดเจน' : v.doc ? '🔴 อ่านไม่สำเร็จ — เอกสารไม่ถูกต้อง' : '🔴 อ่านไม่สำเร็จ') : ST[s]; };
  const byText = r => { const s = r.v.st; return s === 'wait' ? '⚪ รอ OCR' : s === 'read' ? (r.stage === 'ai' ? '🔵 AI กำลังอ่าน' : '🔵 OCR กำลังอ่าน') : s === 'aiwait' ? '🟠 รอ AI' : s === 'err' ? '🔴 อ่านไม่สำเร็จ' : r.by === 'text' ? '🟢 PDF TEXT' : r.by === 'ocr' ? '🟢 OCR' : r.by === 'ai' ? '🟢 AI SONNET' : '✏️ แก้ไขเอง'; };
  const OCR_TXT = { off: ['🟡 กำลังเตรียม OCR', 'y'], load: ['🟡 กำลังโหลด OCR Engine', 'y'], ready: ['🟢 พร้อมใช้งาน', 'g'], fail: ['🔴 OCR ไม่พร้อม', 'r'] };
  function showOcr(){ const el = $('sr-ocr-st'); if (!el) return; const c = OCR_TXT[OCR.st] || OCR_TXT.off;
    el.textContent = OCR.st === 'ready' && S.ocrActive ? '🔵 OCR กำลังอ่าน (' + S.ocrActive + ' ไฟล์ · รอคิว ' + S.ocrQ.length + ')' : c[0] + (OCR.st === 'fail' ? ' — ' + (OCR.msg || 'โหลด OCR Engine ไม่ได้') + ' (ใช้ AI SONNET อ่านแทน)' : ''); el.className = OCR.st === 'ready' && S.ocrActive ? 'b' : c[1]; }
  function render(){
    evalAll();
    const c = { all: S.rows.length, wait: 0, read: 0, okocr: 0, okai: 0, aiwait: 0, err: 0 }; S.rows.forEach(r => c[stKey(r)]++);
    const tk = (S.tok.in + S.tok.out).toLocaleString('en-US');
    $('sr-sum').innerHTML = [['', 'all', 'ไฟล์ทั้งหมด', c.all], ['wait', 'wait', 'รอประมวลผล', c.wait], ['read', 'read', 'กำลังอ่าน', c.read], ['okocr', 'ok', 'OCR สำเร็จ', c.okocr], ['okai', 'okai', 'AI สำเร็จ', c.okai], ['aiwait', 'rev', 'รอ AI', c.aiwait], ['err', 'bad', 'อ่านไม่สำเร็จ', c.err]]
      .map(([f, k, lb, n]) => '<div class="sr-box k-' + k + (S.filter === f && (f || S.rows.length) ? ' on' : '') + '" data-f="' + f + '" id="sr-n-' + k + '"><b>' + n + '</b><span>' + lb + '</span></div>').join('')
      + '<div class="sr-box k-tok" id="sr-n-tok" title="Input ' + S.tok.in.toLocaleString('en-US') + ' · Output ' + S.tok.out.toLocaleString('en-US') + ' · OCR ไม่ใช้ Token"><b>' + tk + '</b><span>จำนวน Token AI</span></div>'
      + '<div class="sr-box k-tok" id="sr-n-time"><b>' + (S.lastMs ? (S.lastMs / 1000).toFixed(1) : '0') + '</b><span>เวลาอ่านรวม (วินาที)</span></div>';
    const ok = c.okocr + c.okai, done = ok + c.err, pct = c.all ? Math.round(done * 100 / c.all) : 0;
    $('sr-bar').style.width = pct + '%'; $('sr-prog-p').textContent = pct + '%';
    $('sr-prog-t').textContent = !c.all ? 'ยังไม่มีไฟล์' : (c.wait + c.read + c.aiwait) ? 'กำลังประมวลผล ' + done + ' / ' + c.all + ' ไฟล์ (กำลังอ่าน ' + c.read + ' · รอคิว OCR ' + c.wait + ' · รอ AI ' + c.aiwait + ')' + (ok ? ' — ไฟล์ที่สำเร็จดาวน์โหลดได้ทันที' : '') : 'ประมวลผลครบ ' + done + ' / ' + c.all + ' ไฟล์';
    $('sr-ai-tok2').textContent = 'Token AI: Input ' + S.tok.in.toLocaleString('en-US') + ' · Output ' + S.tok.out.toLocaleString('en-US') + ' · เรียก AI จริง ' + S.tok.calls + ' ครั้ง · ใช้ Cache ' + S.tok.cache + ' ครั้ง';
    $('sr-ai-time').textContent = S.lastMs ? 'เวลาอ่านรวม ' + (S.lastMs / 1000).toFixed(1) + ' วินาที' : '';
    showConn(); showOcr();
    const sel = S.rows.filter(r => r.sel);
    $('sr-btn-clear').disabled = !c.all; $('sr-btn-dlall').disabled = !done; $('sr-btn-dlsel').disabled = !sel.some(fin);
    $('sr-sel-info').textContent = sel.length ? 'เลือก ' + sel.length + ' รายการ' : '';
    const vis = visible(), tb = $('sr-tb'); $('sr-all').checked = !!vis.length && vis.every(r => r.sel);
    const key = vis.map(r => r.id + (fin(r) ? 'f' : aiHeld(r) ? 'a' : 'p')).join(',') + '|' + S.rows.length;
    if (key !== S.domKey){ S.domKey = key;
      tb.innerHTML = !vis.length ? '<tr><td colspan="17"><div class="sr-empty">' + (S.rows.length ? 'ไม่พบรายการตามเงื่อนไขที่ค้นหา' : 'ยังไม่มีไฟล์ — ลาก PDF หรือ ZIP มาวาง หรือกด UPLOAD PDF / ZIP') + '</div></td></tr>'
        : vis.map(r => { const f = fin(r), id = r.id;
          return '<tr data-id="' + id + '"><td class="c"><input type="checkbox" data-a="sel" data-id="' + id + '"/></td><td class="c" data-c="no"></td>'
            + '<td>' + esc(r.name) + (r.src ? '<small style="display:block;color:#64748b">จาก ' + esc(r.src) + '</small>' : '') + '</td><td class="c" data-c="pages"></td>'
            + COLS.map(([k, cls]) => '<td data-c="' + k + '" data-cls="' + cls + '">' + (f ? ((k === 'short' || k === 'cshort')
                ? '<div class="sr-short"><input class="sr-in" data-k="' + k + '" data-id="' + id + '" maxlength="40" autocomplete="off" spellcheck="false"/><button type="button" data-a="msave" data-k="' + k + '" data-id="' + id + '" title="SAVE เข้า MASTER">SAVE</button></div>'
                : (k === 'comp' || k === 'cust') ? '<textarea class="sr-in" data-k="' + k + '" data-id="' + id + '" rows="2" maxlength="200" autocomplete="off" spellcheck="false"></textarea>'
                : (SLOTS.includes(k) ? '<small class="sr-lab"></small>' : '') + '<input class="sr-in' + (cls ? ' ' + cls : '') + '" data-k="' + k + '" data-id="' + id + '" maxlength="200" autocomplete="off" spellcheck="false"/>') : '') + '</td>').join('')
            + '<td class="new" data-c="new"></td><td data-c="st"></td>'
            + '<td><div class="sr-act"><button type="button" data-a="view" data-id="' + id + '" title="PREVIEW PDF">👁</button><button type="button" data-a="edit" data-id="' + id + '" title="แก้ไขข้อมูล"' + (f ? '' : ' disabled') + '>✏️</button>'
            + '<button type="button" data-a="rsave" data-id="' + id + '" title="SAVE (ยืนยันข้อมูลที่ตรวจแล้ว)"' + (f ? '' : ' disabled') + '>💾</button><button type="button" data-a="re" data-id="' + id + '" title="ให้ AI SONNET อ่านใหม่ (เฉพาะรายการนี้ · ใช้ Token)"' + (f ? '' : ' disabled') + '>🔄</button>'
            + '<button type="button" data-a="dl" data-id="' + id + '" title="DOWNLOAD PDF">📥</button><button type="button" data-a="rm" data-id="' + id + '" title="นำออกจากรายการชั่วคราว"' + (f || aiHeld(r) ? '' : ' disabled') + '>✖</button></div></td></tr>'; }).join(''); }
    /* อัปเดตค่าในแถวเดิม (ไม่สร้างช่องกรอกใหม่ → พิมพ์แก้ไขได้ต่อเนื่อง ชื่อไฟล์ใหม่เปลี่ยนแบบ Real-time) */
    const ae = document.activeElement;
    for (const r of vis){ const tr = tb.querySelector('tr[data-id="' + r.id + '"]'); if (!tr) continue; const v = r.v, q = c2 => tr.querySelector('[data-c="' + c2 + '"]');
      tr.querySelector('input[data-a="sel"]').checked = !!r.sel; q('no').textContent = S.rows.indexOf(r) + 1; q('pages').textContent = r.pages || '';
      for (const [k, cls] of COLS){ const td = q(k); td.className = (cls + ' ' + (v.cell[k] || '')).trim(); const inp = td.querySelector('.sr-in'), lb = td.querySelector('.sr-lab'); if (lb) lb.textContent = (r.lab && r.lab[k]) || '—';   /* ชื่อหัวข้อจริงของช่อง ตามแบบฟอร์มที่ตรวจพบ */
        if (inp){ if (inp !== ae){ const val = k === 'short' ? shown(r, 'comp') : k === 'cshort' ? shown(r, 'cust') : (r[k] || ''); if (inp.value !== val) inp.value = val; }
          if (k !== 'comp' && k !== 'cust') inp.style.width = Math.max(8, Math.ceil((inp.value.length + 2) * 1.04)) + 'ch'; } }   /* ช่องกว้างตามข้อมูล → เห็นครบทุกตัวอักษร (ตารางเลื่อนแนวนอนได้) */
      tr.querySelectorAll('button[data-a="msave"]').forEach(sb => { const K = sb.dataset.k === 'cshort' ? 'cust' : 'comp'; sb.style.display = (r[K] && shown(r, K) && shown(r, K) !== r[SF[K]] && M[K].ok !== false) ? '' : 'none'; });
      const nn = q('new'); nn.className = 'new ' + (v.cell.new || ''); nn.textContent = v.st === 'ok' ? r.newName : (v.st === 'err' ? r.name : '');
      if (v.st === 'err' && r.newName && !v.nameOK) nn.title = 'ข้อมูลที่อ่านได้ (ยังไม่ใช้เป็นชื่อไฟล์): ' + r.newName; else nn.removeAttribute('title');
      q('st').innerHTML = '<span class="sr-st ' + ((v.st === 'ok' && v.pend) || v.rev ? 'aiwait' : v.st) + '">' + stText(r) + '</span>' + (r.edited && fin(r) ? ' <small title="แก้ไขด้วยมือ">✏️</small>' : '') + (v.st === 'ok' ? '<small class="sr-by" style="display:block;margin-top:2px">' + byText(r) + '</small>' : '') + (v.why.length ? '<span class="sr-why">' + v.why.map(esc).join('<br>') + '</span>' : '');
      tr.querySelector('button[data-a="dl"]').disabled = !fin(r); }
  }
  const rowById = id => S.rows.find(r => r.id === +id);
  /* แก้ไขข้อมูลด้วยมือ (ตาราง / หน้าต่าง Preview) — คำนวณชื่อใหม่ทันที ไม่เรียก AI */
  function setField(r, k, val){ val = clean(val); if (k === 'short') r.draft = val; else if (k === 'cshort') r.cdraft = val; else { r[k] = val; if (k === 'comp'){ r.draft = null; r.compSure = false; } if (k === 'cust'){ r.cdraft = null; r.custSure = false; } }   /* ชื่อบริษัทที่พิมพ์เอง: ไม่บันทึก MASTER อัตโนมัติ (ใช้ปุ่ม SAVE ตามสิทธิ์เดิม) */
    r.unc = (r.unc || []).filter(x => x !== k); r.edited = true; if (r.st === 'bad'){ r.st = 'done'; r.err = ''; } }

  /* ── เพิ่มไฟล์ (PDF / ZIP / ลากวาง) — เกิน 20 ไฟล์ = แจ้งเตือน ไม่เพิ่มรอบนั้น · ไม่ล้างรายการเดิม · ไม่ข้ามไฟล์แบบเงียบ ── */
  function addFiles(fileList){ const files = [...(fileList || [])]; if (!files.length) return S.adding; const gen = S.gen; S.adding = S.adding.then(() => gen === S.gen && addFiles1(files, gen)).catch(e => msg(String(e && e.message || e), 'err')); return S.adding; }
  async function addFiles1(files, gen){
    const cand = [], notes = [];
    for (const f of files){
      const nm = f.name || 'file', u8 = new Uint8Array(await f.arrayBuffer());
      if (/\.zip$/i.test(nm)){ let z; try { z = await unzipPdfs(u8, nm); } catch (e){ notes.push(String(e.message || e)); continue; }
        if (!z.out.length) notes.push(nm + ': ไม่พบไฟล์ PDF ใน ZIP');
        if (z.skipped.length) notes.push(nm + ': ข้ามไฟล์ที่ไม่ใช่ PDF ' + z.skipped.length + ' ไฟล์ (' + z.skipped.slice(0, 5).join(', ') + (z.skipped.length > 5 ? ' …' : '') + ')');
        if (z.failed.length) notes.push(nm + ': เปิดไม่ได้ ' + z.failed.join(', '));
        cand.push(...z.out);
      } else if (/\.pdf$/i.test(nm) || f.type === 'application/pdf') cand.push({ name: nm, bytes: u8, src: '' });
      else notes.push('ไม่รองรับไฟล์ ' + nm + ' (รับเฉพาะ PDF / ZIP)');
    }
    const have = new Set(S.rows.map(r => r.sha)), fresh = [], dups = [];
    for (const c of cand){ c.sha = await sha(c.bytes); if (have.has(c.sha)){ dups.push(c.name); continue; } have.add(c.sha); fresh.push(c); }
    if (dups.length) notes.push('ไฟล์ซ้ำ (เนื้อหาเดียวกับไฟล์ที่อยู่ในรายการแล้ว) ไม่เพิ่มซ้ำ ' + dups.length + ' ไฟล์: ' + dups.join(', '));
    if (S.rows.length + fresh.length > MAX_FILES){
      const t = LIMIT_MSG + ' — ในรายการมี ' + S.rows.length + ' ไฟล์ · เลือกเพิ่ม ' + fresh.length + ' ไฟล์ (รวม ' + (S.rows.length + fresh.length) + ') จึงยังไม่เพิ่มไฟล์ชุดนี้ · รายการเดิมไม่ถูกเปลี่ยนแปลง';
      msg(t, 'err'); tst(LIMIT_MSG, 'error'); try { window.alert(LIMIT_MSG); } catch (_) {} return;
    }
    if (!fresh.length){ msg(notes.join(' | ') || 'ไม่มีไฟล์ PDF ให้เพิ่ม', 'warn'); return; }
    if (gen !== S.gen) return;
    if (!cu()){ msg('กรุณาเข้าสู่ระบบก่อนใช้งาน', 'err'); return; }
    const freshBatch = !S.active && !S.ocrActive && !S.ocrQ.length;
    if (freshBatch){ await masterLoad(); if (gen !== S.gen) return; S.t0 = performance.now(); S.batchN = 0; S.lastMs = 0; }   /* โหลด MASTER ล่าสุดก่อนเริ่มรอบใหม่ (ผู้ใช้อื่นอาจเพิ่มชื่อย่อไว้) */
    for (const c of fresh){ const r = { id: ++S.seq, name: c.name, src: c.src, bytes: c.bytes, sha: c.sha, size: c.bytes.length, pages: 0, st: 'wait', inv: '', job: '', tl: '', tr: '', bl: '', br: '', lab: { tl: '', tr: '', bl: '', br: '' }, cust: '', comp: '', draft: null, cdraft: null, unc: [], err: '', edited: false, aiDone: false, sel: false, gen: S.gen, stage: 'ocr', by: '', ocrWhy: [] };
      S.rows.push(r); S.ocrQ.push(r); S.batchN++; }
    msg('เพิ่ม ' + fresh.length + ' ไฟล์ (รวม ' + S.rows.length + ' / ' + MAX_FILES + ') — OCR เริ่มอ่านหน้าแรกอัตโนมัติ' + (notes.length ? ' | ' + notes.join(' | ') : ''), notes.length ? 'warn' : 'ok');
    render();
    /* OCR เริ่มทันทีในเครื่อง — ไม่รอการเชื่อมต่อ AI (AI ตรวจความพร้อมคู่ขนาน ใช้เฉพาะไฟล์ที่ OCR ไม่ผ่าน) */
    if (freshBatch || S.conn !== 'ready') connect();
    ocrPump();
  }

  /* ── คิว OCR (แยกจากคิว AI): อ่านพร้อมกันตามจำนวน Worker (2–4 ตามประสิทธิภาพเครื่อง) · ผ่านเงื่อนไข = เปลี่ยนชื่อทันที ไม่ส่ง AI · ไม่ผ่าน = เข้าคิว AI ทันที (ไม่รอ OCR ครบทุกไฟล์) ── */
  const rowTick = () => { if (S.t0) S.lastMs = performance.now() - S.t0; };
  function ocrPump(){
    while (S.ocrActive < OCR.max && S.ocrQ.length){
      const r = S.ocrQ.shift(); if (r.gen !== S.gen || !S.rows.includes(r) || r.st !== 'wait') continue;
      S.ocrActive++; r.st = 'read'; render();
      ocrRow(r).catch(e => { if (r.gen === S.gen && S.rows.includes(r) && r.st === 'read' && r.stage === 'ocr'){ r.st = 'bad'; r.code = 'error'; r.err = String(e && e.message || e); } })
        .finally(() => { S.ocrActive--; if (r.gen !== S.gen) return; rowTick(); render(); if (S.pv && S.pv.r === r) pvFill(); ocrPump(); pump(); autoSaveSoon(); });
    }
  }
  async function ocrRow(r){
    let o;
    r.phase = 'pdf';
    try { o = await ocrRead(r.bytes, { cust: n => shortOf(n, 'cust'), comp: n => shortOf(n, 'comp') }, () => { r.phase = 'ocr'; if (r.gen === S.gen && S.rows.includes(r)) render(); }); }
    catch (e){ if (r.gen !== S.gen || !S.rows.includes(r)) return;
      if (e && e.code === 'bad_file'){ r.st = 'bad'; r.code = 'bad_file'; r.err = e.message; return; }
      o = { by: '', pages: 0, f: {}, why: [e && e.code === 'ocr_off' ? (OCR.msg || 'OCR ไม่พร้อมใช้งาน') : 'OCR ขัดข้อง'] }; }
    if (r.gen !== S.gen || !S.rows.includes(r)) return;
    if (o.pages) r.pages = o.pages; const f = o.f || {}, why = (o.why || []).slice();
    if (!why.length && !(f.inv && f.job && f.cust && f.comp)) why.push('อ่านข้อมูลบังคับไม่ครบ (INVOICE NJL / JOB NO. / Customer Name / Company Invoice)');
    /* ไม่พบใน MASTER: โหลด MASTER ไม่ได้ = ไม่ถือเป็นชื่อใหม่ · ชื่อใกล้เคียง MASTER แต่ไม่ตรง (OCR) = ให้ AI ยืนยัน · นอกนั้น = ชื่อใหม่ (ชื่อย่ออัตโนมัติ ไม่ส่ง AI) */
    for (const K of ['cust', 'comp']) if (!why.length && !shortOf(f[K], K) && M[K].ok === true && o.by !== 'text' && nearMaster(f[K], K)) why.push(M[K].label + ' ใกล้เคียงกับ MASTER แต่ไม่ตรงกัน (' + nearMaster(f[K], K) + ') — ให้ AI ยืนยัน');
    if (!why.length){   /* อ่านครบและมั่นใจ → เปลี่ยนชื่อไฟล์ทันที · ไม่ส่ง AI · ไม่ใช้ Token */
      for (const k of ['inv', 'job', 'cust', 'comp'].concat(SLOTS)) r[k] = f[k] || ''; r.lab = Object.assign({ tl: '', tr: '', bl: '', br: '' }, o.lab);
      r.compSure = r.custSure = true; r.unc = []; r.draft = r.cdraft = null; r.edited = false; r.err = ''; r.code = ''; r.by = o.by; r.ocrWhy = []; r.st = 'done'; return; }
    /* OCR ไม่ผ่าน → AI SONNET AUTO FALLBACK (ส่งเฉพาะสำเนาหน้าแรก 1 หน้าของไฟล์นี้) */
    r.ocrWhy = why; r.stage = 'ai'; r.st = 'wait'; S.queue.push(r); render();
    try { await firstPage(r); }
    catch (e){ if (r.gen !== S.gen) return; S.queue = S.queue.filter(x => x !== r); r.st = 'bad'; r.code = e.code || 'bad_file'; r.err = e.message || 'เปิด PDF ไม่ได้'; return; }
    if (r.gen !== S.gen) return;
    if (S.conn !== 'ready' && !S.connP && (S.conn === 'off' || Date.now() - S.lastProbe > 2500)) connect(); else pump();
  }

  /* ── คิวงาน AI: พร้อมกันสูงสุด 2 ไฟล์ · ไฟล์ใดเสร็จ เริ่มไฟล์ถัดไปทันที ── */
  /* เชื่อมต่อ AI ไม่ได้ → เก็บไฟล์ไว้ในคิว (สถานะรอเชื่อมต่อ AI) ไม่เปลี่ยนเป็นผิดพลาด ไม่นำออกจากรายการ */
  // Keep paused rows in the current tab. A status check sends no document.
  const canResume = () => !!(cu() && S.queue.length && S.conn === 'fail' && !S.connP && $('tab-scanrename')?.classList.contains('active'));
  const retryStatus = () => HOLD_RE.test(S.connCode) || TEMP_RE.test(S.connCode) || S.connCode === 'budget_off' || S.connCode === 'old_backend';
  function resumeVisible(){
    if (document.hidden || !canResume() || !retryStatus() || Date.now()-S.lastProbe < 2500) return;
    connect();
  }
  function holdQueued(){
    render(); clearTimeout(reconnectTimer);
    if (!S.queue.length || !retryStatus() || !cu()) return;
    reconnectTimer = setTimeout(function watch(){
      if (!canResume() || !retryStatus()) return;
      // Browsers can throttle background timers. Recheck on visibility/focus as well.
      connect();
    }, 60000);
  }
  function pump(){
    if (S.conn !== 'ready' || S.halt || S.connP) return;
    while (S.active < POOL && S.queue.length){
      const i = S.queue.findIndex(r => r.firstSha || r.manualRetry);
      if (i < 0) break;
      const r = S.queue.splice(i, 1)[0];
      if (r.gen !== S.gen || !S.rows.includes(r) || r.st !== 'wait') continue;
      S.active++; r.st = 'read'; render();
      runRow(r).catch(e => {
        if (r.gen !== S.gen || !S.rows.includes(r)) return;
        r.code = e.code || 'error'; r.err = String(e.message || e);
        if (HALT_RE.test(r.code) || NET_RE.test(r.code) || r.code === 'paused'){
          r.st = 'wait';
          if (!S.queue.includes(r)) S.queue.unshift(r);
          if (!S.halt || HOLD_RE.test(r.code)){
            S.halt = { code: r.code, msg: r.err };
            S.conn = 'fail'; S.connCode = r.code; S.connMsg = causeOf(r.code,r.err);
          }
        } else r.st = 'bad';
      }).finally(() => {
        S.active--;
        if (r.st !== 'wait') { r.reread = false; r.manualRetry = false; if (r.gen === S.gen){ rowTick(); autoSaveSoon(); } }
        if (r.gen === S.gen && !S.active && !S.queue.length){
          S.lastN = S.batchN;
          masterLoad().then(() => render());
        }
        if (S.pv && S.pv.r === r) pvFill();
        if (S.halt) holdQueued(); else { render(); pump(); }
      });
    }
  }
  async function firstPage(r){
    if (r.first) return;
    const L = await pdfLib(); let doc;
    const BAD = 'PDF เสียหายหรือมีรหัสผ่าน';
    try { doc = await L.PDFDocument.load(r.bytes, { ignoreEncryption: true, updateMetadata: false }); if (doc.isEncrypted) throw 0; r.pages = doc.getPageCount(); } catch (_){ throw cErr(BAD, 'bad_file'); }
    if (!r.pages) throw cErr(BAD, 'bad_file');
    let bytes; try { const d = await L.PDFDocument.create({ updateMetadata: false }); const ps = await d.copyPages(doc, [0]); d.addPage(ps[0]);
      const D0 = new Date(0); d.setCreationDate(D0); d.setModificationDate(D0); d.setProducer('njl-scan-rename'); d.setCreator('njl-scan-rename'); bytes = await d.save({ useObjectStreams: false }); }
    catch (_){ throw cErr(BAD, 'bad_file'); }
    if (bytes.length > MAX_FIRST) throw cErr('หน้าแรกมีขนาดใหญ่เกิน 8 MB — ส่งให้ AI ไม่ได้', 'too_large');
    const digest = await sha(bytes); r.first = bytes; r.firstSha = digest;
  }
  async function post(body, ms){   /* ทุก Request มี Timeout */
    const ac = new AbortController(), tm = setTimeout(() => ac.abort(), ms || 30000);
    let res; try { res = await fetch(String(BR().url).replace(/\/+$/, '') + '/functions/v1/' + FN_NAME, { method: 'POST', signal: ac.signal, headers: { 'Content-Type': 'application/json', apikey: BR().key }, body: JSON.stringify(body) }); }
    catch (e){ clearTimeout(tm); return (e && e.name === 'AbortError') ? { status: 0, j: { success: false, error: 'timeout', msg: 'Network Error (หมดเวลารอ)' } } : { status: 0, j: { success: false, error: 'network', msg: 'Network Error / CORS Error (ติดต่อ Edge Function ไม่ได้)' } }; }
    let j = null; try { j = await res.json(); } catch (_){ j = null; } clearTimeout(tm);
    const ra = +(res.headers && res.headers.get('retry-after')) || 0;
    if (!j || typeof j !== 'object' || !('success' in j)) j = { success: false, error: 'http_' + res.status, msg: res.status === 404 ? 'Edge Function ยังไม่ได้ Deploy (' + FN_NAME + ' · 404)' : 'Server Error (' + res.status + ')' };
    if (ra) j.retry_after = ra; return { status: res.status, j };
  }
  /* สาเหตุจริงที่แสดงบนหน้าจอ */
  function causeOf(code, m){ code = String(code || '');
    if (code === 'provider_block' || code === 'api_spend_limit') return 'เชื่อมต่อแล้ว · ระบบกลางพักการเรียก Claude ตามสถานะวงเงินผู้ให้บริการ';
    if (code === 'budget_off') return 'ตรวจสอบวงเงินกลางไม่ได้ · พักการอ่านชั่วคราว';
    if (code === 'cost_stop' || code === 'http_402') return 'ระบบกลางพักการอ่านตามวงเงิน AI';
    if (code === 'forbidden' || code === 'http_403') return m || 'ไม่มีสิทธิ์ใช้งาน';
    return code === 'http_404' ? 'Edge Function ยังไม่ได้ Deploy' : /^(unauthorized|http_401|bad_login)$/.test(code) ? 'Session หมดอายุ — กรุณาเข้าสู่ระบบใหม่' : /^(no_api_key|api_key)$/.test(code) ? 'API KEY ไม่พร้อม'
      : /^(bad_model|model|model_unavailable)$/.test(code) ? 'SONNET ไม่พร้อม' : code === 'timeout' ? 'Network Error (หมดเวลารอ)' : code === 'network' ? 'Network Error / CORS Error'
      : code === 'origin' ? 'CORS Error (โดเมนนี้ไม่ได้รับอนุญาต)' : /^(http_5\d\d|auth_off|jobs_off|error)$/.test(code) ? 'Server Error' + (m ? ' — ' + m : '') : (m || 'Server Error'); }
  const CONN_TXT = { off: ['🟡 กำลังเชื่อมต่อ AI', 'y'], connecting: ['🟡 กำลังเชื่อมต่อ AI', 'y'], reconnect: ['🟠 กำลังเชื่อมต่อใหม่', 'o'], ready: ['🟢 พร้อมใช้งาน', 'g'], fail: ['🔴 AI ไม่พร้อมใช้งาน', 'r'] };
  function showConn(){
    const rb = $('sr-ai-retry'); if (rb) rb.style.display = S.conn === 'fail' ? '' : 'none';
    if (S.conn === 'fail' && HOLD_RE.test(S.connCode)){
      const last = S.lastProbe ? ' · ตรวจล่าสุด ' + new Date(S.lastProbe).toLocaleTimeString('en-GB',{timeZone:'Asia/Bangkok'}) : '';
      return aiSt('🟠 ' + S.connMsg + (S.queue.length ? ' · รออ่าน ' + S.queue.length + ' ไฟล์' : '') + last, 'o');
    } if (S.conn === 'ready' && S.active) return aiSt('🔵 AI กำลังอ่าน (' + S.active + ' ไฟล์ · รอคิว ' + S.queue.length + ')', 'b');
    const c = CONN_TXT[S.conn] || CONN_TXT.off; aiSt(c[0] + (S.conn === 'reconnect' && S.connTry ? ' (ครั้งที่ ' + S.connTry + ' / ' + CONN_WAIT.length + ')' + (S.connMsg ? ' — ' + S.connMsg : '') : '') + (S.conn === 'fail' && S.connMsg ? ' — ' + S.connMsg : ''), c[1]);
  }
  /* เชื่อมต่อ AI อัตโนมัติ: รอ Token จากตอน Login → (ไม่มี/หมดอายุ → ขอใหม่ด้วยข้อมูล Login เดิมของ TRANSPORT) → probe ที่ Backend จริง → พร้อมใช้งานเมื่อ Backend ยืนยันเท่านั้น */
  function connect(manual){
    if (S.connP) return S.connP;
    clearTimeout(reconnectTimer);
    const epoch = S.authEpoch;
    const valid = () => epoch === S.authEpoch && !!cu();
    const again = S.conn === 'fail' || S.conn === 'reconnect';
    S.conn = again ? 'reconnect' : 'connecting'; S.connMsg = ''; S.connTry = 0; showConn();
    let temp = false;
    const fail = (m, t, code = '') => { if (epoch !== S.authEpoch) return false; S.connCode = code || (t ? 'network' : ''); S.conn = 'fail'; S.connMsg = m; temp = !!t; return false; };
    const once = async () => {
      if (!cu()) return fail('Session หมดอายุ — กรุณาเข้าสู่ระบบใหม่');
      if (MINT_P){ try { await MINT_P; } catch (_){} }
      for (let round = 0; round < 2; round++){
        if (!valid()) return false;
        let tok = aiTok();
        if (!tok){ const c = creds(); if (!c) return fail('Session หมดอายุ — กรุณาเข้าสู่ระบบใหม่');
          await window.njAiMintTokens(c.username, c.password); if (!valid()) return false; S.conn = 'reconnect'; tok = aiTok(); if (!tok){ const m = aiErr(); return fail(m || 'Session หมดอายุ — กรุณาเข้าสู่ระบบใหม่', /Network Error|Server Error/.test(m)); } }
        const { status, j } = await post({ token: tok, action: 'probe' }, 20000);
        if (!valid()) return false;
        if (status > 0) S.lastProbe = Date.now();
        if (j?.auth === true && j.cost_guard?.blocked === true){
          const code = j.cost_guard.reason === 'provider_block' || j.error === 'provider_block' ? 'provider_block' : 'cost_stop';
          return fail(causeOf(code,j.msg), false, code);
        }
        if (status === 401 && round === 0){ try { sessionStorage.removeItem(TOK_KEY); } catch (_){} continue; }   /* Token หมดอายุ → ยืนยันตัวตนใหม่ 1 ครั้งตามระบบเดิม */
        if (!j || !j.success){ const code = j && j.error || ('http_' + status); return fail(causeOf(code, j && j.msg), TEMP_RE.test(code), code); }
        /* ★ [local319] Backend ต้องยืนยันว่ารองรับข้อมูล 8 ช่อง (supports_8_fields) ก่อนส่งเอกสาร — รุ่นเก่า = พักคิว ไม่ส่ง PDF ไม่ใช้ Token แล้วตรวจซ้ำอัตโนมัติ */
        S.backend = { prompt_ver: j.prompt_ver || '', schema_ver: j.schema_ver || '', model: j.model || (j.models && j.models.sonnet && j.models.sonnet.id) || '', ok8: j.supports_8_fields === true };
        if (j.supports_8_fields !== true) return fail(OLD_BE_MSG, false, 'old_backend');
        if (j.ready === true && j.auth === true && j.cost_guard?.blocked === false && j.models?.sonnet?.ok === true && j.jobs === true && j.cache === true){
          S.halt = null; S.connCode = ''; S.conn = 'ready'; S.connMsg = ''; S.probed = true; return true; }
        const ms = j.models && j.models.sonnet ? (j.models.sonnet.status || (j.models.sonnet.ok ? 'ok' : 'unknown')) : 'unknown';
        if (!j.api_key) return fail('API KEY ไม่พร้อม');
        if (j.cost_guard && j.cost_guard.blocked) return fail(causeOf('cost_stop'), false, 'cost_stop');
        if (ms !== 'ok') return fail(ms === 'auth' ? 'API KEY ไม่พร้อม (ผู้ให้บริการ AI ตอบ 401)' : ms === 'forbidden' ? 'SONNET ไม่พร้อม — ไม่มีสิทธิ์ใช้งาน Model (403)' : ms === 'missing' ? 'SONNET ไม่พร้อม — ไม่พบ Model (404)' : ms === 'rate' ? 'SONNET ไม่พร้อม — ถูกจำกัดการเรียกใช้งาน (429)' : ms === 'server' ? 'Server Error — ผู้ให้บริการ AI ไม่พร้อม (500/503)' : ms === 'timeout' ? 'Network Error — เชื่อมต่อผู้ให้บริการ AI ไม่สำเร็จ (Timeout)' : 'SONNET ไม่พร้อม — ยังตรวจสอบ Model ไม่ผ่าน', /^(rate|server|timeout|unknown)$/.test(ms));
        return fail((j.cost_guard && j.cost_guard.ok === false) ? 'Server Error — ระบบควบคุมวงเงินไม่พร้อม' : 'Server Error — ระบบงานเบื้องหลังไม่พร้อม', true);
      }
      return fail('Session หมดอายุ — กรุณาเข้าสู่ระบบใหม่');
    };
    S.connP = (async () => {
      for (let a = 0; ; a++){
        let ok = false; try { ok = await once(); } catch (_){ fail('Server Error', true); }
        if (!valid()) return false;
        if (ok) return true;
        if (!temp || a >= CONN_WAIT.length || !cu()) return false;   /* 404 / 401 / 403 / วงเงิน = ไม่วนซ้ำ · ปัญหาชั่วคราว = ลองใหม่สูงสุด 3 ครั้ง */
        S.conn = 'reconnect'; S.connTry = a + 1; showConn(); render(); await sleep(CONN_WAIT[a]);
      }
    })().then(ok => {
      if (epoch !== S.authEpoch) return false;
      S.connP = null; S.connTry = 0;
      if (ok){ render(); pump(); } else holdQueued();
      return ok;
    });
    return S.connP;
  }
  /* ป้องกันอ่านซ้ำ / เสีย Token ซ้ำ: มี Job ID แล้ว → ตรวจงานเดิมก่อนเสมอ · เครือข่ายขัดข้องระหว่างตรวจ = เก็บ Job ID ไว้แล้วตรวจซ้ำ (ไม่ส่งอ่านใหม่) */
  const NET_RE = /^(network|timeout|jobs_off|auth_off|http_(0|408|425|429|5\d\d))$/;
  async function aiOnce(r, tok){
    let status = 0, j = null;
    const chk = () => { const code = (j && j.error) || ('http_' + status);
      if (status === 401 || code === 'unauthorized') throw cErr('Session หมดอายุ', 'unauthorized');
      if (r.gen !== S.gen) throw cErr('ยกเลิก','cancel');
      if (!j || (!j.success && NET_RE.test(code))){ const e = cErr((j && j.msg) || 'Network Error', NET_RE.test(code) ? code : 'network'); e.retryAfter = j && j.retry_after; throw e; } };   /* คง r.jobId ไว้ */
    if (r.jobId){ ({ status, j } = await post({ token: tok, action: 'job_status', job_id: r.jobId }, 30000)); chk();
      if (j.error === 'job_not_found'){ r.jobId = null; j = null; }   /* ไม่พบงานเดิมจริง → จึงสร้างงานใหม่ (Server ยังกันงานซ้ำด้วย Hash อีกชั้น) */
      else if (!(j.pending || (j.success && j.result))){ r.jobId = null; throw Object.assign(cErr(j.msg || 'AI อ่านไม่สำเร็จ', j.error || 'error'), { retryAfter: j.retry_after }); } }
    if (!j){
      if (r.gen !== S.gen || !S.rows.includes(r)) throw cErr('ยกเลิก','cancel');
      if (S.halt) throw cErr(S.halt.msg, S.halt.code);
      if (r.deadline && Date.now() >= r.deadline) throw cErr('หมดเวลารอผล', 'timeout');
      ({ status, j } = await post({ token: tok, action: 'read', model: 'sonnet', pages: 1, name: r.name.slice(0, 180), mime: 'application/pdf', pdf: b64(r.first), idempotency_key: r.firstSha, reread: r.reread === true ? true : undefined }, 90000));
      if (j && j.job_id && j.pending) r.jobId = j.job_id; }
    while (j && j.success && j.pending){
      if (!r.jobId) throw cErr('ไม่ได้รับรหัสงานจากระบบ', 'bad_job');
      if (r.gen !== S.gen) throw cErr('ยกเลิก', 'cancel');
      if (Date.now() >= r.deadline) throw cErr('AI ใช้เวลานานเกินกำหนด', 'timeout');
      await sleep(Math.max(2000, Math.min(3000, +j.poll_after_ms || 2500)));
      if (r.gen !== S.gen) throw cErr('ยกเลิก','cancel');
      if (Date.now() >= r.deadline) throw cErr('AI ใช้เวลานานเกินกำหนด', 'timeout');
      ({ status, j } = await post({ token: tok, action: 'job_status', job_id: r.jobId }, 30000)); if (r.jobId) chk();
    }
    if (!j || !j.success || !j.result){ const code = (j && j.error) || ('http_' + status); const e = cErr((j && j.msg) || 'AI อ่านไม่สำเร็จ', code); e.retryAfter = j && j.retry_after; if (!NET_RE.test(code) && code !== 'unauthorized') r.jobId = null; throw e; }
    r.jobId = null; return j;
  }
  async function runRow(r){
    await firstPage(r);
    r.deadline = Date.now() + POLL_MAX_MS;
    let j, reauth = false;
    for (let a = 0; ; a++){
      if (r.gen !== S.gen || !S.rows.includes(r)) return;
      if (S.halt && !r.jobId) throw cErr(S.halt.msg, S.halt.code);
      const tok = aiTok();
      try {
        if (!tok) throw cErr('Session หมดอายุ', 'unauthorized');
        j = await aiOnce(r, tok); break;
      }
      catch (e){ const c = e && e.code || '';
        if (c === 'unauthorized' && !reauth && r.gen === S.gen && !S.halt){
          reauth = true;
          if (tok && aiTok() && aiTok() !== tok) { a--; continue; }
          if (!S.connP) clearScanToken();
          if (await connect()) { a--; continue; }
          throw cErr(S.connMsg || 'กรุณาเข้าสู่ระบบใหม่', S.connCode || 'unauthorized');
        }
        if (Date.now() >= r.deadline || (r.jobId && !NET_RE.test(c))) throw e;
        if (a >= RETRY_WAIT.length || !RETRY_RE.test(c) || r.gen !== S.gen) throw e;
        await sleep(Math.max(RETRY_WAIT[a] + Math.floor(Math.random() * 500), Math.min(30000, (+e.retryAfter || 0) * 1000))); }
    }
    if (r.gen !== S.gen || !S.rows.includes(r)) return;
    const u = j.usage || {}; if (j.cached) S.tok.cache++; else { S.tok.calls++; S.tok.in += +u.input_tokens || 0; S.tok.out += +u.output_tokens || 0; }
    const x = j.result || {}; r.aiDone = true; r.compSure = r.custSure = true; r.by = 'ai'; r.edited = false; r.draft = r.cdraft = null; r.code = '';
    const blank = () => { for (const k of ['inv', 'job', 'cust', 'comp'].concat(SLOTS)) r[k] = ''; r.lab = { tl: '', tr: '', bl: '', br: '' }; r.unc = []; };
    if (x.is_invoice === false){ r.st = 'bad'; r.err = 'หน้าแรกไม่ใช่ INVOICE'; blank(); return; }
    if (!('job_no' in x) || !('top_left_value' in x)){ blank(); r.aiDone = false; r.by = ''; r.stage = 'ai'; r.st = 'wait'; r.jobId = null; r.reread = false; if (!S.queue.includes(r)) S.queue.push(r);
      S.conn = 'fail'; S.connCode = 'old_backend'; S.connMsg = OLD_BE_MSG; S.lastProbe = Date.now(); holdQueued(); return; }
    /* AI ส่งค่าตามต้นฉบับ (หัวข้อ + ค่า ของทั้ง 4 ตำแหน่ง) — ชื่อย่อและชื่อไฟล์สร้างที่หน้าเว็บภายหลัง */
    const sv = t => { t = typeof t === 'string' ? clean(t) : ''; return isNA(t) ? 'N/A' : t; }, U = Array.isArray(x.uncertain) ? x.uncertain : []; r.unc = []; r.lab = {};
    for (const k of Object.keys(AIKEY)){ r[k] = typeof x[AIKEY[k]] === 'string' ? clean(x[AIKEY[k]]) : ''; if (U.includes(AIKEY[k])) r.unc.push(k); }
    for (const k of SLOTS){ r[k] = sv(x[SLOT_AI[k] + '_value']); r.lab[k] = aiLabel(x[SLOT_AI[k] + '_label']); if (U.includes(SLOT_AI[k] + '_value') || U.includes(SLOT_AI[k] + '_label')) r.unc.push(k); }
    r.ocrWhy = []; r.st = 'done'; r.err = '';   /* AI อ่านสำเร็จ → ล้างข้อความ OCR ไม่ผ่านเดิม */
  }
  function reread(list){
    list = list.filter(fin); if (!list.length) return;
    if (!window.confirm('ให้ AI (Sonnet) อ่านหน้าแรกใหม่ ' + list.length + ' รายการ ?\n\n• ใช้ Token ใหม่ตามจำนวนรายการ\n• ข้อมูลที่แก้ไขด้วยมือในรายการเหล่านี้จะถูกแทนที่ด้วยผลที่ AI อ่านใหม่')) return;
    if (!S.active && !S.ocrActive && !S.ocrQ.length){ S.t0 = performance.now(); S.batchN = 0; } S.halt = null;
    for (const r of list){ r.reread = !!r.aiDone; r.manualRetry = true; r.stage = 'ai'; r.draft = r.cdraft = null; r.st = 'wait'; r.err = ''; r.jobId = null; S.queue.push(r); S.batchN++; }
    msg('เข้าคิวอ่านใหม่ ' + list.length + ' รายการ', 'ok'); render(); connect();
  }

  /* ── ดาวน์โหลด: ใช้ Binary เดิมของ PDF (ตรวจ SHA-256 ก่อนส่งออกทุกไฟล์) เปลี่ยนเฉพาะชื่อไฟล์ — ไม่ Merge / Split / บีบอัด / สร้าง PDF ใหม่ ── */
  async function intact(r){ return (await sha(r.bytes)) === r.sha; }
  /* ไฟล์ที่อ่านสำเร็จ = ชื่อไฟล์ใหม่ · ไฟล์ที่อ่านไม่สำเร็จ = ชื่อไฟล์เดิม (ไม่เดา ไม่สร้างชื่อผิด) */
  async function dlOne(r){ if (!fin(r)) return msg('ยังดาวน์โหลดไม่ได้ — ' + r.name + ': ' + ST[r.v.st], 'warn');
    if (!(await intact(r))) return msg('ตรวจพบข้อมูลไฟล์เปลี่ยนไปจากต้นฉบับ — ยกเลิกการดาวน์โหลด ' + r.name, 'err');
    const ok = canDl(r), nm = ok ? r.newName : r.name;
    saveBlob(new Blob([r.bytes], { type: 'application/pdf' }), nm); msg('ดาวน์โหลด ' + nm + (ok ? '' : ' (อ่านไม่สำเร็จ — ใช้ชื่อไฟล์เดิม)') + ' · PDF ต้นฉบับ ' + r.pages + ' หน้า · SHA-256 ตรงกับต้นฉบับ', ok ? 'ok' : 'warn'); }
  async function dlZip(onlySel){
    const pool = onlySel ? S.rows.filter(r => r.sel) : S.rows, list = pool.filter(canDl), bad = pool.filter(r => fin(r) && !canDl(r)), pend = pool.filter(r => !fin(r));
    if (!list.length && !bad.length) return msg(onlySel ? 'รายการที่เลือกยังประมวลผลไม่เสร็จ' : 'ยังไม่มีรายการที่ประมวลผลเสร็จ ให้ดาวน์โหลด', 'warn');
    for (const r of list.concat(bad)) if (!(await intact(r))) return msg('ตรวจพบข้อมูลไฟล์เปลี่ยนไปจากต้นฉบับ — ยกเลิกการสร้าง ZIP (' + r.name + ')', 'err');
    const files = list.map(r => ({ name: r.newName, bytes: r.bytes })), used = new Set();
    for (const r of bad){ let nm = String(r.name || 'file.pdf').replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_'), n = 1; const m = /^(.*?)(\.[^.]*)?$/.exec(nm), base = m[1], ext = m[2] || '';
      while (used.has(nm.toLowerCase())) nm = base + ' (' + (++n) + ')' + ext;   /* ชื่อเดิมซ้ำกันในโฟลเดอร์ → ไม่เขียนทับ ไม่ทำไฟล์หาย */
      used.add(nm.toLowerCase()); files.push({ name: FAIL_DIR + '/' + nm, bytes: r.bytes }); }
    const name = 'SCAN_RENAME_' + stamp() + '.zip'; saveBlob(zipStore(files), name);
    msg('ดาวน์โหลด ' + name + ' — สำเร็จ ' + list.length + ' ไฟล์' + (bad.length ? ' · อ่านไม่สำเร็จ ' + bad.length + ' ไฟล์ (โฟลเดอร์ “' + FAIL_DIR + '” ชื่อไฟล์เดิม)' : '') + ' · รวม ' + list.concat(bad).reduce((a, r) => a + (r.pages || 0), 0) + ' หน้า' + (onlySel ? ' เฉพาะที่เลือก' : '')
      + (pend.length ? ' · ยังไม่เสร็จ ' + pend.length + ' ไฟล์ (ยังอยู่ในรายการ ไม่รวมใน ZIP นี้): ' + pend.map(r => r.name).join(', ') : ''), (bad.length || pend.length) ? 'warn' : 'ok');
  }

  /* ── PREVIEW PDF (แสดงผลในเครื่องด้วย pdf.js · ไม่เรียก AI) ── */
  async function pvOpen(r, focusEdit){
    S.pv = { r, page: 1, zoom: 1, doc: null, task: null, n: 0 }; $('sr-p-title').textContent = 'PREVIEW PDF — ' + r.name; $('sr-p-ov').classList.add('show'); pvFill();
    if (focusEdit) setTimeout(() => { try { $('sr-p-inv').focus(); } catch (_) {} }, 50);
    try { const J = await pdfJs(); const doc = await J.getDocument({ data: r.bytes.slice() }).promise;   /* ส่งสำเนาให้ pdf.js — Binary ต้นฉบับใน r.bytes ไม่ถูกแตะ */
      if (!S.pv || S.pv.r !== r){ try { doc.destroy(); } catch (_) {} return; } S.pv.doc = doc; if (!r.pages) r.pages = doc.numPages; await pvDraw(); }
    catch (e){ if (S.pv && S.pv.r === r) $('sr-p-note').textContent = 'แสดง PDF ไม่ได้: ' + String(e && e.message || e); }
  }
  async function pvDraw(){
    const P = S.pv; if (!P || !P.doc) return; const n = ++P.n;
    P.page = Math.max(1, Math.min(P.doc.numPages, P.page)); $('sr-p-pg').textContent = 'หน้า ' + P.page + ' / ' + P.doc.numPages; $('sr-p-zm').textContent = Math.round(P.zoom * 100) + '%';
    $('sr-p-prev').disabled = P.page <= 1; $('sr-p-next').disabled = P.page >= P.doc.numPages;
    const pg = await P.doc.getPage(P.page); if (!S.pv || S.pv !== P || n !== P.n) return;
    const wrap = $('sr-p-wrap'), base = pg.getViewport({ scale: 1 }), fit = Math.max(0.3, (wrap.clientWidth - 24) / base.width), vp = pg.getViewport({ scale: fit * P.zoom * Math.min(2, window.devicePixelRatio || 1) });
    const cv = $('sr-p-cv'); if (P.task){ try { P.task.cancel(); } catch (_) {} }
    cv.width = Math.round(vp.width); cv.height = Math.round(vp.height); cv.style.width = Math.round(base.width * fit * P.zoom) + 'px'; cv.style.height = Math.round(base.height * fit * P.zoom) + 'px';
    P.task = pg.render({ canvasContext: cv.getContext('2d'), viewport: vp }); try { await P.task.promise; } catch (_) {} cv.dataset.page = String(P.page);
  }
  const PV_IN = { inv: 'sr-p-inv', job: 'sr-p-job', tl: 'sr-p-tl', tr: 'sr-p-tr', bl: 'sr-p-bl', br: 'sr-p-br', cust: 'sr-p-cust', comp: 'sr-p-comp', cshort: 'sr-p-cshort', short: 'sr-p-short' };
  function pvFill(){ const P = S.pv; if (!P) return; const r = P.r; evalAll();
    for (const k of Object.keys(PV_IN)){ const el = $(PV_IN[k]); el.value = k === 'short' ? shown(r, 'comp') : k === 'cshort' ? shown(r, 'cust') : (r[k] || ''); el.className = r.v.cell[k] === 'bad' ? 'bad' : r.v.cell[k] === 'warn' ? 'warn' : ''; }
    for (const k of SLOTS) $('sr-p-l-' + k).textContent = SLOT_TH[k] + (r.lab && r.lab[k] ? ' — ' + r.lab[k] : '');
    const busy = !fin(r); ['sr-p-save', 'sr-p-reread'].forEach(i => $(i).disabled = busy); pvName();
    $('sr-p-note').textContent = busy ? ST[r.st] + ' …' : r.v.why.join(' · '); }
  function pvVals(){ const o = {}; for (const k of Object.keys(PV_IN)) o[k] = clean($(PV_IN[k]).value); return o; }
  function pvName(){ const o = pvVals(), P = S.pv; if (!P) return; $('sr-p-new').textContent = Object.values(o).some(Boolean) ? fileName(o) : '—'; }
  async function pvSave(){ const P = S.pv; if (!P) return false; const r = P.r; if (!fin(r)) return false; const o = pvVals();
    for (const k of ['inv', 'job', 'tl', 'tr', 'bl', 'br', 'cust', 'comp']) if (o[k] !== (r[k] || '')) setField(r, k, o[k]);
    for (const K of ['cust', 'comp']){ const ms = shortOf(o[K], K); r[DF[K]] = o[SF[K]] !== ms ? o[SF[K]] : null; }
    r.unc = []; r.edited = true; if (r.st === 'bad'){ r.st = 'done'; r.err = ''; }
    render(); msg('บันทึกการแก้ไข ' + r.name + ' แล้ว (ไม่เรียก AI)', 'ok');
    for (const K of ['cust', 'comp']) if (r[K] && r[DF[K]] && r[DF[K]] !== r[SF[K]]) await inlineSave(r, K);   /* ชื่อย่อที่แก้ไข → SAVE เข้า MASTER (ไม่เรียก AI) */
    if (S.pv === P) pvFill(); return true; }
  function pvClose(){ const P = S.pv; S.pv = null; $('sr-p-ov').classList.remove('show'); if (P){ try { if (P.task) P.task.cancel(); } catch (_) {} try { if (P.doc) P.doc.destroy(); } catch (_) {} } const cv = $('sr-p-cv'); cv.width = cv.height = 1; }

  /* ── MASTER COMPANY NAME: หน้าต่าง ── */
  const MM = { edit: 0, q: '', kind: 'comp' }; const MC = () => M[MM.kind];
  function mSt(t, kind){ const el = $('sr-m-st'); el.textContent = t || ''; el.style.color = kind === 'err' ? '#b91c1c' : kind === 'ok' ? '#15803d' : '#334155'; }
  function mRender(){ const q = MM.q.trim().toLowerCase(), isSA = S.role === 'SUPER_ADMIN';
    const list = MC().rows.filter(m => !q || String(m.company_name).toLowerCase().includes(q) || String(m.short_name).toLowerCase().includes(q));
    $('sr-m-count').textContent = 'ทั้งหมด ' + MC().rows.length + ' รายการ' + (q ? ' · พบ ' + list.length : '');
    $('sr-m-tb').innerHTML = list.length ? list.map((m, i) => MM.edit === m.id
      ? '<tr data-id="' + m.id + '"><td style="text-align:center">' + (i + 1) + '</td><td><input id="sr-m-e-name" value="' + esc(m.company_name) + '"/></td><td><input id="sr-m-e-short" value="' + esc(m.short_name) + '"/></td><td style="text-align:center;white-space:nowrap"><button class="sr-mb ok" type="button" data-a="esave" data-id="' + m.id + '">💾 SAVE</button> <button class="sr-mb" type="button" data-a="ecancel">ยกเลิก</button></td></tr>'
      : '<tr data-id="' + m.id + '"><td style="text-align:center">' + (i + 1) + '</td><td>' + esc(m.company_name) + '</td><td style="font-weight:700">' + esc(m.short_name) + '</td><td style="text-align:center;white-space:nowrap"><button class="sr-mb" type="button" data-a="edit" data-id="' + m.id + '">✏️ แก้ไข</button>' + (isSA ? ' <button class="sr-mb red" type="button" data-a="del" data-id="' + m.id + '">🗑 ลบ</button>' : '') + '</td></tr>').join('')
      : '<tr><td colspan="4" style="text-align:center;color:#64748b;padding:18px">' + (MC().ok === false ? esc(MC().err) : q ? 'ไม่พบรายการที่ค้นหา' : 'ยังไม่มีข้อมูล — เพิ่มรายการแรกด้านบน หรือ IMPORT EXCEL') + '</td></tr>'; }
  async function mOpen(kind){ MM.kind = kind === 'cust' ? 'cust' : 'comp'; MM.q = ''; $('sr-m-q').value = ''; const m = MC();
    $('sr-m-title').textContent = (MM.kind === 'cust' ? '👤 ' : '🏢 ') + m.title; $('sr-m-th').textContent = m.label; $('sr-m-name').placeholder = m.label + ' (ชื่อเต็ม)'; $('sr-m-q').placeholder = '🔍 ค้นหา ' + m.label + ' / Short Name';
    $('sr-m-ov').classList.add('show'); MM.edit = 0; mSt('กำลังโหลด…'); await masterLoad(); mSt(MC().ok ? '' : MC().err, MC().ok ? '' : 'err'); mRender(); render(); }
  async function mAfter(j, okText){ if (!j.success){ mSt(mErr(j, MM.kind), 'err'); return false; } await masterLoad(); MM.edit = 0; mRender(); render(); if (S.pv) pvFill(); mSt(okText, 'ok'); return true; }   /* MASTER เปลี่ยน → อัปเดตทุกรายการที่ใช้บริษัทเดียวกันทันที ไม่เรียก AI */
  const saveText = j => 'บันทึกแล้ว — เพิ่มใหม่ ' + (j.inserted || 0) + ' · อัปเดต ' + (j.updated || 0) + ' · ซ้ำ (ไม่เปลี่ยน) ' + (j.unchanged || 0) + ' · ไม่ถูกต้อง ' + (j.invalid || 0);
  async function mAdd(){ const name = clean($('sr-m-name').value), sh = clean($('sr-m-short').value);
    if (!name) return mSt('กรุณากรอก ' + MC().label, 'err'); if (shortBad(sh)) return mSt(shortBad(sh), 'err');
    const j = await rpc(MC().tbl + '_save', { p_rows: [{ [MC().nk]: name, short_name: sh }] }); if (await mAfter(j, saveText(j))){ $('sr-m-name').value = ''; $('sr-m-short').value = ''; } }
  async function mImport(file){
    try { if (typeof XLSX === 'undefined') return mSt('โหลดตัวอ่าน Excel ไม่ได้', 'err');
      const wb = XLSX.read(new Uint8Array(await file.arrayBuffer()), { type: 'array' }), ws = wb.Sheets[wb.SheetNames[0]], aoa = XLSX.utils.sheet_to_json(ws, { header: 1, raw: false, defval: '' });
      let ci = -1, si = -1, start = 0;
      for (let i = 0; i < Math.min(10, aoa.length) && ci < 0; i++){ const row = aoa[i].map(c => norm(c)); const a = row.findIndex(c => (MM.kind === 'cust' ? /CUSTOMER|COMPANY/ : /COMPANY/).test(c)), b = row.findIndex(c => /SHORT/.test(c)); if (a >= 0 && b >= 0 && a !== b){ ci = a; si = b; start = i + 1; } }
      if (ci < 0) return mSt('ไม่พบหัวคอลัมน์ "' + MC().label + '" และ "Short Name" ในไฟล์ — ไม่นำเข้า (ใช้ไฟล์จาก EXPORT EXCEL เป็นต้นแบบได้)', 'err');
      const rows = []; for (let i = start; i < aoa.length; i++){ const n = clean(aoa[i][ci]), s = clean(aoa[i][si]); if (n || s) rows.push({ [MC().nk]: n, short_name: s }); }
      if (!rows.length) return mSt('ไม่พบข้อมูลในไฟล์', 'err');
      mSt('กำลังนำเข้า ' + rows.length + ' แถว…'); const j = await rpc(MC().tbl + '_save', { p_rows: rows }); await mAfter(j, 'IMPORT ' + rows.length + ' แถว: ' + saveText(j));
    } catch (e){ mSt('อ่านไฟล์ Excel ไม่ได้: ' + String(e && e.message || e), 'err'); } }
  function mExport(){ if (typeof XLSX === 'undefined') return mSt('โหลดตัวสร้าง Excel ไม่ได้', 'err');
    const ws = XLSX.utils.aoa_to_sheet([['ลำดับ', MC().label, 'Short Name'], ...MC().rows.map((m, i) => [i + 1, m.company_name, m.short_name])]); ws['!cols'] = [{ wch: 8 }, { wch: 60 }, { wch: 20 }];
    const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, MC().title); XLSX.writeFile(wb, MC().title.replace(/ /g, '_') + '_' + stamp().slice(0, 8) + '.xlsx'); mSt('EXPORT ' + MC().rows.length + ' รายการ', 'ok'); }
  /* ── AUTO SAVE MASTER: บันทึกเฉพาะบริษัทใหม่ (RPC scan_rename_company_autosave — Server ไม่เขียนทับชื่อย่อเดิม) · บริษัทเดียวกันหลายไฟล์ = บันทึกครั้งเดียว ── */
  let autoTimer = null;
  const autoSaveSoon = () => { clearTimeout(autoTimer); autoTimer = setTimeout(() => { autoSave().catch(() => {}); }, 200); };
  async function autoSave(){
    if (!cu()) return; evalAll(); const owner = S.authEpoch, now = Date.now(); let any = false;
    for (const K of ['cust', 'comp']){ const m = M[K], sf = SF[K], todo = new Map(); if (m.ok !== true) continue;
      for (const r of S.rows){ if (!r.v || r.v.st !== 'ok' || !r.v.src || r.v.src[K] !== 'auto' || shown(r, K) !== r[sf]) continue; const k = masterKey(r[K]), st = m.autoSt.get(k);
        if (st === 'busy' || (st === 'fail' && now - (m.autoAt || 0) < 20000) || todo.has(k)) continue; todo.set(k, { name: r[K], short: r[sf] }); }
      for (const k of todo.keys()) m.autoSt.set(k, 'busy');
      for (const [k, o] of todo){ const j = await rpc(m.tbl + '_autosave', { ['p_' + m.nk]: o.name, p_short_name: o.short }); if (owner !== S.authEpoch) return;   /* Server เพิ่มเฉพาะชื่อใหม่ ไม่เขียนทับชื่อย่อเดิม */
        if (j && j.success){ m.autoSt.set(k, 'saved'); if (j.inserted) m.autoNew.add(k); any = true; }
        else { m.autoSt.set(k, 'fail'); m.autoAt = Date.now(); m.autoErr = j && j.error === 'not_installed' ? 'ยังไม่ได้รัน ' + m.sql2 : mErr(j, K); } } }
    if (any) await masterLoad(); if (owner !== S.authEpoch) return; render(); if (S.pv) pvFill();
  }
  async function inlineSave(r, K = 'comp'){ const m = M[K] || M.comp, sh = shown(r, K); if (shortBad(sh)) return msg(shortBad(sh), 'err'); if (!r[K]) return msg('ไม่พบ ' + m.label + ' — กรอก ' + m.label + ' ก่อน SAVE เข้า MASTER', 'err');
    const j = await rpc(m.tbl + '_save', { p_rows: [{ [m.nk]: r[K], short_name: sh }] }); if (!j.success) return msg(mErr(j, K), 'err');
    await masterLoad(); const n = S.rows.filter(x => norm(x[K]) === norm(r[K])); n.forEach(x => { x[DF[K]] = null; }); render(); if (S.pv) pvFill();
    msg('SAVE เข้า ' + m.title + ': ' + r[K] + ' = ' + sh + ' — เปลี่ยนชื่อ ' + n.length + ' ไฟล์ทันที (ไม่เรียก AI)', 'ok'); }

  /* ── AI STATUS (probe: ไม่ส่งเอกสาร · ไม่ใช้ Token) ── */
  /* ── Event ── */
  const VIEW_HTML = "  <style>\n    #appScreen > .main:has(> #tab-scanrename.active){max-width:none;padding:14px 16px}\n    #scanrename-view{min-width:0;font-family:inherit}\n    #scanrename-view .doa-panel{background:#fff;border:1px solid #e5e7eb;border-radius:14px;padding:14px 16px;box-shadow:0 1px 2px rgba(16,24,40,.04)}\n    .sr-ov{position:fixed;inset:0;z-index:1200;display:none;align-items:center;justify-content:center;padding:20px;background:rgba(15,23,42,.55)}\n    .sr-ov.show{display:flex}\n    .sr-ov .mm-modal{width:100%;background:#fff;border-radius:14px;box-shadow:0 20px 50px rgba(0,0,0,.3);overflow:hidden;color:#0f172a}\n    .sr-ov .mm-head{display:flex;align-items:center;gap:10px;padding:12px 18px;border-bottom:1px solid #e5e7eb;background:#f8fafc}\n    .sr-ov .mm-head h3{margin:0;flex:1;font-size:15px;font-weight:800;color:#0f172a;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n    .sr-ov .mm-head-ic{width:32px;height:32px;border-radius:8px;background:#dbeafe;display:flex;align-items:center;justify-content:center;flex:none}\n    .sr-ov .mm-head-close{border:none;background:transparent;font-size:16px;color:#64748b;cursor:pointer;width:30px;height:30px;border-radius:6px} .sr-ov .mm-head-close:hover{background:#e2e8f0}\n    #scanrename-view .sr-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n    #scanrename-view .sr-top h2{margin:0;font-size:17px;font-weight:800;color:#0f172a;flex:1;min-width:220px}\n    #scanrename-view .sr-btns{display:flex;gap:6px;flex-wrap:wrap}\n    #scanrename-view .sr-b{height:34px;padding:0 12px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;font:inherit;font-size:12.5px;font-weight:700;cursor:pointer;white-space:nowrap;display:inline-flex;align-items:center;gap:5px}\n    #scanrename-view .sr-b:hover:not(:disabled){background:#eff6ff;border-color:#93c5fd}\n    #scanrename-view .sr-b:disabled{opacity:.45;cursor:not-allowed}\n    #scanrename-view .sr-b.pri{background:#1d4ed8;border-color:#1d4ed8;color:#fff} #scanrename-view .sr-b.pri:hover:not(:disabled){background:#1e40af}\n    #scanrename-view .sr-b.ok{background:#059669;border-color:#059669;color:#fff} #scanrename-view .sr-b.ok:hover:not(:disabled){background:#047857}\n    #scanrename-view .sr-b.ok2{background:#ecfdf5;border-color:#6ee7b7;color:#047857}\n    #scanrename-view .sr-b.red{background:#fef2f2;border-color:#fca5a5;color:#b91c1c}\n    #scanrename-view .sr-ai{display:flex;gap:14px;flex-wrap:wrap;align-items:center;margin-top:8px;padding:7px 10px;border:1px solid #dbe3ee;border-radius:8px;background:#f8fafc;font-size:12px;color:#334155}\n    #scanrename-view .sr-ai b{color:#0f172a} #scanrename-view .sr-ai .g{color:#15803d} #scanrename-view .sr-ai .b{color:#1d4ed8} #scanrename-view .sr-ai .o{color:#c2410c} #scanrename-view .sr-ai .r{color:#b91c1c} #scanrename-view .sr-ai .y{color:#b45309}\n    #scanrename-view .sr-dz{margin-top:8px;border:2px dashed #93c5fd;border-radius:12px;background:#f0f7ff;padding:18px 12px;text-align:center;cursor:pointer;transition:.15s;outline:none}\n    #scanrename-view .sr-dz.on{background:#dbeafe;border-color:#1d4ed8}\n    #scanrename-view .sr-dz .t1{font-size:15px;font-weight:800;color:#1e3a8a} #scanrename-view .sr-dz .t2{font-size:12.5px;color:#334155;margin-top:3px}\n    #scanrename-view .sr-msg{margin-top:6px;font-size:12.5px;font-weight:700;min-height:18px}\n    #scanrename-view .sr-sum{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:6px;margin-top:8px}\n    #scanrename-view .sr-box{border:1px solid #dbe3ee;border-radius:9px;padding:6px 8px;background:#fff;text-align:center;cursor:pointer}\n    #scanrename-view .sr-box b{display:block;font-size:20px;line-height:1.1;color:#0f172a} #scanrename-view .sr-box span{font-size:11.5px;color:#475569;font-weight:700}\n    #scanrename-view .sr-box.on{outline:2px solid #1d4ed8}\n    #scanrename-view .sr-box.k-ok b,#scanrename-view .sr-box.k-okai b{color:#15803d} #scanrename-view .sr-box.k-rev b{color:#c2410c} #scanrename-view .sr-box.k-bad b{color:#b91c1c} #scanrename-view .sr-box.k-read b{color:#1d4ed8} #scanrename-view .sr-box.k-wait b{color:#64748b}\n    #scanrename-view .sr-box.k-tok{cursor:default;background:#f8fafc} #scanrename-view .sr-box.k-tok b{color:#0f172a}\n    #scanrename-view .sr-prog{margin-top:8px;display:flex;align-items:center;gap:10px;font-size:12.5px;font-weight:700;color:#1e293b}\n    #scanrename-view .sr-bar{flex:1;height:10px;border-radius:6px;background:#e2e8f0;overflow:hidden} #scanrename-view .sr-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#3b82f6,#10b981);transition:width .25s}\n    #scanrename-view .sr-tools{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:8px}\n    #scanrename-view .sr-tools input[type=search],#scanrename-view .sr-tools select{height:32px;padding:0 9px;border:1px solid #cbd5e1;border-radius:8px;font:inherit;font-size:12.5px;background:#fff;color:#0f172a}\n    #scanrename-view .sr-tools input[type=search]{flex:1;min-width:220px;max-width:420px}\n    #scanrename-view .sr-tw{margin-top:6px;border:1px solid #b8c6d9;border-radius:9px;overflow:auto;max-height:calc(100vh - 430px);min-height:160px;background:#fff}\n    #scanrename-view table.sr-t{border-collapse:separate;border-spacing:0;width:100%;font-size:12.5px}\n    #scanrename-view table.sr-t th{position:sticky;top:0;z-index:2;background:#1e3a8a;color:#fff;font-weight:700;padding:7px 6px;text-align:center;border-right:1px solid #b8c6d9;border-bottom:1px solid #b8c6d9;white-space:nowrap}\n    #scanrename-view table.sr-t td{padding:5px 6px;border-right:1px solid #b8c6d9;border-bottom:1px solid #b8c6d9;vertical-align:middle;color:#0f172a;overflow-wrap:anywhere}\n    #scanrename-view table.sr-t th:last-child,#scanrename-view table.sr-t td:last-child{border-right:none}\n    #scanrename-view table.sr-t tbody tr:nth-child(even) td{background:#f1f6fd}\n    #scanrename-view table.sr-t td.c{text-align:center} #scanrename-view table.sr-t td.mono{font-family:Consolas,Menlo,monospace;font-size:12px}\n    #scanrename-view table.sr-t td.new{font-family:Consolas,Menlo,monospace;font-size:12px;font-weight:700;min-width:250px;white-space:normal}\n    #scanrename-view table.sr-t td.bad,#scanrename-view table.sr-t tbody tr:nth-child(even) td.bad{background:#fee2e2}\n    #scanrename-view table.sr-t td.warn,#scanrename-view table.sr-t tbody tr:nth-child(even) td.warn{background:#ffedd5}\n    #scanrename-view table.sr-t textarea.sr-in{width:236px;height:38px;line-height:1.35;padding:2px 5px;border:1px solid transparent;border-radius:5px;background:transparent;font:inherit;font-size:12.5px;color:#0f172a;box-sizing:border-box;resize:none;overflow:hidden;display:block;white-space:normal}\n    #scanrename-view table.sr-t textarea.sr-in:hover{border-color:#cbd5e1;background:#fff} #scanrename-view table.sr-t textarea.sr-in:focus{border-color:#2563eb;background:#fff;outline:none}\n    #scanrename-view table.sr-t input.sr-in{min-width:74px;height:26px;padding:0 5px;border:1px solid transparent;border-radius:5px;background:transparent;font:inherit;font-size:12.5px;color:#0f172a;box-sizing:border-box}\n    #scanrename-view table.sr-t input.sr-in.mono,#scanrename-view table.sr-t td.mono input.sr-in{font-family:Consolas,Menlo,monospace;font-size:12px}\n    #scanrename-view table.sr-t input.sr-in:hover{border-color:#cbd5e1;background:#fff} #scanrename-view table.sr-t input.sr-in:focus{border-color:#2563eb;background:#fff;outline:none}\n    #scanrename-view table.sr-t td[data-c]:not(.new):not([data-c=\"st\"]){white-space:nowrap} #scanrename-view table.sr-t td[data-c=\"st\"]{min-width:118px}\n    #scanrename-view table.sr-t th:last-child,#scanrename-view table.sr-t td:last-child{position:sticky;right:0;box-shadow:-1px 0 0 #b8c6d9} #scanrename-view table.sr-t td:last-child{background:#fff} #scanrename-view table.sr-t tbody tr:nth-child(even) td:last-child{background:#f1f6fd} #scanrename-view table.sr-t th:last-child{z-index:3} #scanrename-view table.sr-t td:nth-child(3){max-width:170px;min-width:120px}\n    #scanrename-view .sr-st{display:inline-block;padding:2px 8px;border-radius:10px;font-weight:800;font-size:11.5px;white-space:nowrap}\n    #scanrename-view .sr-st.wait{background:#f1f5f9;color:#475569} #scanrename-view .sr-st.read{background:#dbeafe;color:#1d4ed8} #scanrename-view .sr-st.ok{background:#dcfce7;color:#15803d}\n    #scanrename-view .sr-st.aiwait{background:#ffedd5;color:#c2410c} #scanrename-view .sr-by{font-size:11.5px;font-weight:800;white-space:nowrap} #scanrename-view .sr-st.err{background:#fee2e2;color:#b91c1c}\n    #scanrename-view .sr-why{display:block;font-size:11.5px;color:#7c2d12;margin-top:3px;font-weight:600}\n    #scanrename-view .sr-act{display:flex;gap:3px;justify-content:center;flex-wrap:nowrap}\n    #scanrename-view .sr-act button{height:26px;min-width:27px;padding:0 5px;border-radius:6px;border:1px solid #cbd5e1;background:#fff;font:inherit;font-size:12px;cursor:pointer}\n    #scanrename-view .sr-act button:hover:not(:disabled){background:#eff6ff;border-color:#93c5fd} #scanrename-view .sr-act button:disabled{opacity:.4;cursor:not-allowed}\n    #scanrename-view .sr-short{display:flex;gap:4px;align-items:center} #scanrename-view .sr-short{flex-wrap:nowrap}\n    #scanrename-view .sr-short button{flex:none;white-space:nowrap;height:26px;padding:0 8px;border-radius:6px;border:1px solid #059669;background:#059669;color:#fff;font:inherit;font-size:11.5px;font-weight:800;cursor:pointer}\n    #scanrename-view .sr-empty{padding:26px;text-align:center;color:#64748b;font-size:13px}\n    .sr-ov .sr-mt{border-collapse:separate;border-spacing:0;width:100%;font-size:13px}\n    .sr-ov .sr-mt th{position:sticky;top:0;background:#1e3a8a;color:#fff;padding:7px 8px;border-right:1px solid #b8c6d9;border-bottom:1px solid #b8c6d9;text-align:center;z-index:1}\n    .sr-ov .sr-mt td{padding:6px 8px;border-right:1px solid #b8c6d9;border-bottom:1px solid #b8c6d9;color:#0f172a}\n    .sr-ov .sr-mt tbody tr:nth-child(even) td{background:#f1f6fd}\n    .sr-ov .sr-mt input{width:100%;height:28px;padding:0 7px;border:1px solid #cbd5e1;border-radius:6px;font:inherit;font-size:13px;box-sizing:border-box}\n    .sr-ov .sr-mb{height:30px;padding:0 11px;border-radius:7px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;font:inherit;font-size:12.5px;font-weight:700;cursor:pointer;white-space:nowrap}\n    .sr-ov .sr-mb.pri{background:#1d4ed8;border-color:#1d4ed8;color:#fff} .sr-ov .sr-mb.ok{background:#059669;border-color:#059669;color:#fff} .sr-ov .sr-mb.red{background:#fef2f2;border-color:#fca5a5;color:#b91c1c}\n    .sr-ov .sr-mb:disabled{opacity:.45;cursor:not-allowed}\n    .sr-ov .sr-pv{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:12px;padding:12px 18px;min-height:0;flex:1}\n    .sr-ov .sr-pv-l{border:1px solid #cbd5e1;border-radius:9px;background:#475569;overflow:auto;min-height:420px;max-height:calc(100vh - 230px);text-align:center;padding:8px}\n    .sr-ov .sr-pv-l canvas{background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.35);max-width:none}\n    .sr-ov .sr-pv-r label{display:block;font-size:12px;font-weight:800;color:#334155;margin:8px 0 3px}\n    .sr-ov .sr-pv-r input{width:100%;height:32px;padding:0 9px;border:1px solid #cbd5e1;border-radius:7px;font:inherit;font-size:13px;box-sizing:border-box;font-family:Consolas,Menlo,monospace}\n    .sr-ov .sr-pv-r input.warn{border-color:#f97316;background:#fff7ed} .sr-ov .sr-pv-r input.bad{border-color:#ef4444;background:#fef2f2}\n    .sr-ov .sr-pv-name{margin-top:6px;padding:8px 9px;border:1px dashed #94a3b8;border-radius:7px;background:#f8fafc;font-family:Consolas,Menlo,monospace;font-size:12.5px;font-weight:700;overflow-wrap:anywhere;color:#0f172a}\n    .sr-ov .sr-pv-note{font-size:12px;color:#b45309;font-weight:700;margin-top:6px;min-height:16px}\n    .sr-ov .sr-pv-bar{display:flex;gap:6px;align-items:center;flex-wrap:wrap;padding:0 18px;font-size:12.5px;color:#334155}\n    @media (max-width:1100px){ #scanrename-view .sr-sum{grid-template-columns:repeat(5,minmax(0,1fr))} .sr-ov .sr-pv{grid-template-columns:1fr} }\n    #scanrename-view table.sr-t .sr-lab{display:block;font-size:10.5px;font-weight:800;color:#64748b;padding:0 5px;white-space:nowrap;font-family:inherit}\n    #scanrename-view table.sr-t textarea.sr-in{width:190px}\n  </style>\n  <div class=\"doa-panel\">\n    <div class=\"sr-top\">\n      <h2>🗂 SCAN &amp; RENAME PDF</h2>\n      <div class=\"sr-btns\">\n        <button class=\"sr-b pri\" type=\"button\" id=\"sr-btn-up\">📂 UPLOAD PDF / ZIP</button>\n        <button class=\"sr-b\" type=\"button\" id=\"sr-btn-master\">🏢 MASTER COMPANY NAME</button>\n        <button class=\"sr-b\" type=\"button\" id=\"sr-btn-master2\">👤 MASTER CUSTOMER NAME</button>\n        <button class=\"sr-b ok\" type=\"button\" id=\"sr-btn-dlall\" disabled>📥 DOWNLOAD ZIP ทั้งหมด</button>\n        <button class=\"sr-b ok2\" type=\"button\" id=\"sr-btn-dlsel\" disabled>📥 DOWNLOAD ZIP ที่เลือก</button>\n        <button class=\"sr-b red\" type=\"button\" id=\"sr-btn-clear\" disabled>🧹 ล้างรายการ</button>\n      </div>\n      <input type=\"file\" id=\"sr-in\" accept=\".pdf,.zip,application/pdf,application/zip,application/x-zip-compressed\" multiple hidden/>\n    </div>\n    <div class=\"sr-ai\" id=\"sr-ai\">\n      <span>READ MODE <b>OCR + AI SONNET AUTO</b></span>\n      <span>OCR STATUS <b id=\"sr-ocr-st\">🟡 กำลังเตรียม OCR</b></span>\n      <span>AI STATUS <b id=\"sr-ai-st\">🟡 กำลังเชื่อมต่อ AI</b></span>\n      <button class=\"sr-b\" type=\"button\" id=\"sr-ai-retry\" style=\"height:26px;padding:0 9px;font-size:12px;display:none\">🔄 ลองเชื่อมต่อใหม่</button>\n      <span id=\"sr-ai-tok2\"></span>\n      <span id=\"sr-ai-time\"></span>\n    </div>\n    <div class=\"sr-dz\" id=\"sr-dz\" tabindex=\"0\" role=\"button\" aria-label=\"ลากไฟล์ PDF หรือ ZIP มาวางที่นี่\">\n      <div class=\"t1\">⬇ ลากไฟล์ PDF หรือ ZIP มาวางที่นี่</div>\n      <div class=\"t2\">รองรับสูงสุด 20 ไฟล์ต่อรอบ</div>\n      <div class=\"t2\">OCR อ่านหน้าแรกและเปลี่ยนชื่อไฟล์อัตโนมัติ (ไม่ใช้ Token) · AI SONNET อ่านเฉพาะไฟล์ที่ OCR ไม่มั่นใจ</div>\n    </div>\n    <div class=\"sr-msg\" id=\"sr-msg\" aria-live=\"polite\"></div>\n    <div class=\"sr-sum\" id=\"sr-sum\"></div>\n    <div class=\"sr-prog\"><span id=\"sr-prog-t\">ยังไม่มีไฟล์</span><div class=\"sr-bar\"><i id=\"sr-bar\"></i></div><span id=\"sr-prog-p\">0%</span></div>\n    <div class=\"sr-tools\">\n      <input type=\"search\" id=\"sr-q\" placeholder=\"🔍 ค้นหา ชื่อไฟล์ / INVOICE NJL / JOB NO. / ข้อมูล 4 ช่อง / ลูกค้า / บริษัท\"/>\n      <select id=\"sr-f\"><option value=\"\">ทุกสถานะ</option><option value=\"wait\">⚪ รอประมวลผล</option><option value=\"read\">🔵 กำลังอ่าน</option><option value=\"okocr\">🟢 OCR สำเร็จ</option><option value=\"okai\">🟢 AI สำเร็จ</option><option value=\"aiwait\">🟠 รอ AI</option><option value=\"err\">🔴 อ่านไม่สำเร็จ</option></select>\n      <span id=\"sr-sel-info\" style=\"font-size:12px;color:#475569;font-weight:700\"></span>\n    </div>\n    <div class=\"sr-tw\"><table class=\"sr-t\"><thead><tr>\n      <th style=\"width:34px\"><input type=\"checkbox\" id=\"sr-all\" title=\"เลือกทั้งหมด\"/></th><th style=\"width:44px\">ลำดับ</th><th>ชื่อไฟล์เดิม</th><th style=\"width:58px\">จำนวนหน้า</th><th>INVOICE NJL</th><th>JOB NO.</th><th>บนซ้าย</th><th>บนขวา</th><th>ล่างซ้าย</th><th>ล่างขวา</th><th>CUSTOMER NAME</th><th>COMPANY INVOICE</th><th>ชื่อย่อลูกค้า</th><th>ชื่อย่อบริษัท</th><th>ชื่อไฟล์ใหม่</th><th>สถานะ</th><th style=\"width:196px\">จัดการ</th>\n    </tr></thead><tbody id=\"sr-tb\"><tr><td colspan=\"17\"><div class=\"sr-empty\">ยังไม่มีไฟล์ — ลาก PDF หรือ ZIP มาวาง หรือกด UPLOAD PDF / ZIP</div></td></tr></tbody></table></div>\n  </div>\n";
  const MODAL_HTML = "<!-- ★ [local318] SCAN & RENAME PDF — MASTER COMPANY NAME (Supabase public.scan_rename_company · RPC scan_rename_company_* · RUN-310-scan-rename.sql) -->\n<div class=\"mm-overlay sr-ov\" id=\"sr-m-ov\">\n  <div class=\"mm-modal\" style=\"max-width:980px;display:flex;flex-direction:column;max-height:calc(100vh - 80px);min-width:0\">\n    <div class=\"mm-head\" style=\"flex:none\"><div class=\"mm-head-ic\" style=\"font-size:18px\">🏢</div><h3 id=\"sr-m-title\">🏢 MASTER COMPANY NAME</h3><button class=\"mm-head-close\" type=\"button\" id=\"sr-m-x\" title=\"ปิด\">✕</button></div>\n    <div style=\"padding:12px 18px 0;flex:none\">\n      <div style=\"display:grid;grid-template-columns:minmax(0,1fr) 180px auto;gap:8px;align-items:center\">\n        <input id=\"sr-m-name\" placeholder=\"Company Invoice (ชื่อเต็มบริษัท)\" style=\"height:32px;padding:0 9px;border:1px solid #cbd5e1;border-radius:8px;font:inherit;font-size:13px\"/>\n        <input id=\"sr-m-short\" placeholder=\"Short Name\" style=\"height:32px;padding:0 9px;border:1px solid #cbd5e1;border-radius:8px;font:inherit;font-size:13px\"/>\n        <button class=\"sr-mb ok\" type=\"button\" id=\"sr-m-save\">💾 SAVE</button>\n      </div>\n      <div style=\"display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px\">\n        <input id=\"sr-m-q\" type=\"search\" placeholder=\"🔍 ค้นหา Company Invoice / Short Name\" style=\"flex:1;min-width:200px;max-width:380px;height:32px;padding:0 9px;border:1px solid #cbd5e1;border-radius:8px;font:inherit;font-size:13px\"/>\n        <button class=\"sr-mb\" type=\"button\" id=\"sr-m-imp\">⬆️ IMPORT EXCEL</button>\n        <button class=\"sr-mb\" type=\"button\" id=\"sr-m-exp\">📥 EXPORT EXCEL</button>\n        <input type=\"file\" id=\"sr-m-file\" accept=\".xlsx,.xls,.csv\" hidden/>\n        <span id=\"sr-m-count\" style=\"font-size:12px;font-weight:700\"></span>\n      </div>\n      <div id=\"sr-m-st\" style=\"font-size:12.5px;font-weight:700;margin:8px 0;min-height:18px\"></div>\n    </div>\n    <div style=\"flex:1;overflow:auto;min-height:200px;margin:0 18px 16px;border:1px solid #b8c6d9;border-radius:8px\">\n      <table class=\"sr-mt\"><thead><tr><th style=\"width:60px\">ลำดับ</th><th id=\"sr-m-th\">Company Invoice</th><th style=\"width:190px\">Short Name</th><th style=\"width:170px\">จัดการ</th></tr></thead><tbody id=\"sr-m-tb\"></tbody></table>\n    </div>\n  </div>\n</div>\n<!-- ★ [local318] SCAN & RENAME PDF — PREVIEW PDF (แสดง PDF ต้นฉบับในเครื่อง · การเปิดดูหน้าใด ๆ ไม่เรียก AI) -->\n<div class=\"mm-overlay sr-ov\" id=\"sr-p-ov\">\n  <div class=\"mm-modal\" style=\"max-width:1320px;display:flex;flex-direction:column;max-height:calc(100vh - 60px);min-width:0\">\n    <div class=\"mm-head\" style=\"flex:none\"><div class=\"mm-head-ic\" style=\"font-size:18px\">📄</div><h3 id=\"sr-p-title\">PREVIEW PDF</h3><button class=\"mm-head-close\" type=\"button\" id=\"sr-p-x\" title=\"ปิด\">✕</button></div>\n    <div class=\"sr-pv-bar\" style=\"margin-top:10px\">\n      <button class=\"sr-mb\" type=\"button\" id=\"sr-p-prev\">◀ หน้าก่อน</button><span id=\"sr-p-pg\" style=\"font-weight:800;min-width:90px;text-align:center\">หน้า 1 / 1</span><button class=\"sr-mb\" type=\"button\" id=\"sr-p-next\">หน้าถัดไป ▶</button>\n      <button class=\"sr-mb\" type=\"button\" id=\"sr-p-zo\">➖ ซูมออก</button><span id=\"sr-p-zm\" style=\"font-weight:800;min-width:48px;text-align:center\">100%</span><button class=\"sr-mb\" type=\"button\" id=\"sr-p-zi\">➕ ซูมเข้า</button>\n      <span style=\"color:#64748b\">OCR / AI อ่านเฉพาะหน้าแรก — การเปิดดูหน้าถัดไปไม่ส่งข้อมูลให้ AI</span>\n    </div>\n    <div class=\"sr-pv\">\n      <div class=\"sr-pv-l\" id=\"sr-p-wrap\"><canvas id=\"sr-p-cv\"></canvas></div>\n      <div class=\"sr-pv-r\" style=\"overflow:auto;max-height:calc(100vh - 230px);padding-right:4px\">\n        <label for=\"sr-p-inv\">INVOICE NJL</label><input id=\"sr-p-inv\" autocomplete=\"off\"/>\n        <label for=\"sr-p-job\">JOB NO.</label><input id=\"sr-p-job\" autocomplete=\"off\"/>\n        <label for=\"sr-p-tl\" id=\"sr-p-l-tl\">บนซ้าย</label><input id=\"sr-p-tl\" autocomplete=\"off\"/>\n        <label for=\"sr-p-tr\" id=\"sr-p-l-tr\">บนขวา</label><input id=\"sr-p-tr\" autocomplete=\"off\"/>\n        <label for=\"sr-p-bl\" id=\"sr-p-l-bl\">ล่างซ้าย</label><input id=\"sr-p-bl\" autocomplete=\"off\"/>\n        <label for=\"sr-p-br\" id=\"sr-p-l-br\">ล่างขวา</label><input id=\"sr-p-br\" autocomplete=\"off\"/>\n        <label for=\"sr-p-cust\">Customer Name</label><input id=\"sr-p-cust\" autocomplete=\"off\" style=\"font-family:inherit\"/>\n        <label for=\"sr-p-comp\">Company Invoice</label><input id=\"sr-p-comp\" autocomplete=\"off\" style=\"font-family:inherit\"/>\n        <label for=\"sr-p-cshort\">ชื่อย่อลูกค้า (ชื่อไฟล์ใช้ไม่เกิน 8 ตัว)</label><input id=\"sr-p-cshort\" autocomplete=\"off\"/>\n        <label for=\"sr-p-short\">ชื่อย่อบริษัท (ชื่อไฟล์ใช้ไม่เกิน 8 ตัว)</label><input id=\"sr-p-short\" autocomplete=\"off\"/>\n        <label>ชื่อไฟล์ใหม่</label><div class=\"sr-pv-name\" id=\"sr-p-new\"></div>\n        <div class=\"sr-pv-note\" id=\"sr-p-note\"></div>\n        <div style=\"display:flex;gap:6px;flex-wrap:wrap;margin-top:12px\">\n          <button class=\"sr-mb ok\" type=\"button\" id=\"sr-p-save\">💾 SAVE</button>\n          <button class=\"sr-mb\" type=\"button\" id=\"sr-p-reread\">🔄 AI อ่านใหม่</button>\n          <button class=\"sr-mb pri\" type=\"button\" id=\"sr-p-dl\">📥 DOWNLOAD PDF</button>\n          <button class=\"sr-mb\" type=\"button\" id=\"sr-p-close\">ปิด</button>\n        </div>\n      </div>\n    </div>\n  </div>\n</div>\n";
  function init(){
    const host = $('scanrename-view'); if (!host || init.done) return; init.done = true;
    host.innerHTML = VIEW_HTML; document.body.insertAdjacentHTML('beforeend', MODAL_HTML);   /* ใส่หน้าจอของโหมดนี้ลงในที่วาง #scanrename-view */
    $('sr-btn-up').onclick = () => $('sr-in').click();
    $('sr-in').onchange = e => { const f = [...e.target.files]; e.target.value = ''; addFiles(f); };
    const dz = $('sr-dz'); dz.onclick = () => $('sr-in').click(); dz.onkeydown = e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); $('sr-in').click(); } };
    const view = $('scanrename-view'); let dn = 0;
    view.addEventListener('dragenter', e => { e.preventDefault(); dn++; dz.classList.add('on'); }); view.addEventListener('dragover', e => { e.preventDefault(); });
    view.addEventListener('dragleave', () => { dn = Math.max(0, dn - 1); if (!dn) dz.classList.remove('on'); });
    view.addEventListener('drop', e => { e.preventDefault(); dn = 0; dz.classList.remove('on'); addFiles(e.dataTransfer && e.dataTransfer.files); });
    document.addEventListener('visibilitychange', resumeVisible);
    window.addEventListener('focus', resumeVisible);
    window.addEventListener('pageshow', resumeVisible);
    window.addEventListener('online', () => { if (canResume() && retryStatus()) connect(); });
    { const rb = $('sr-ai-retry'); if (rb) rb.onclick = () => { connect(true); }; }
    $('sr-btn-master').onclick = () => mOpen('comp'); $('sr-btn-master2').onclick = () => mOpen('cust'); $('sr-btn-dlall').onclick = () => dlZip(false); $('sr-btn-dlsel').onclick = () => dlZip(true);
    $('sr-btn-clear').onclick = () => { if (!S.rows.length || !window.confirm('ล้างรายการทั้งหมด ' + S.rows.length + ' ไฟล์ ?\n(ไฟล์ต้นฉบับในเครื่องของคุณไม่ถูกลบ)')) return; clearTimeout(reconnectTimer); S.gen++; S.halt = null; S.rows = []; S.queue = []; S.ocrQ = []; S.lastMs = 0; S.filter = ''; $('sr-f').value = ''; msg('ล้างรายการชั่วคราวของโหมดนี้แล้ว (ไฟล์ต้นฉบับและ MASTER ไม่ถูกลบ)', 'ok'); render(); };
    $('sr-q').oninput = e => { S.q = e.target.value; render(); }; $('sr-f').onchange = e => { S.filter = e.target.value; render(); };
    $('sr-sum').onclick = e => { const b = e.target.closest('.sr-box'); if (!b) return; S.filter = b.dataset.f; $('sr-f').value = S.filter; render(); };
    $('sr-all').onchange = e => { visible().forEach(r => r.sel = e.target.checked); render(); };
    const tb = $('sr-tb');
    tb.addEventListener('input', e => { const t = e.target; if (!t.classList || !t.classList.contains('sr-in')) return; const r = rowById(t.dataset.id); if (!r) return; setField(r, t.dataset.k, t.value); render(); if (S.pv && S.pv.r === r) pvFill(); });
    tb.addEventListener('focusout', e => { if (e.target.classList && e.target.classList.contains('sr-in')) setTimeout(render, 0); });
    tb.addEventListener('keydown', e => { const t = e.target; if (t.classList && t.classList.contains('sr-in') && e.key === 'Enter'){ e.preventDefault(); const r = rowById(t.dataset.id); const K = t.dataset.k === 'short' ? 'comp' : t.dataset.k === 'cshort' ? 'cust' : ''; if (r && K && r[K] && shown(r, K) && shown(r, K) !== r[SF[K]]) inlineSave(r, K); else t.blur(); } });
    tb.addEventListener('change', e => { if (e.target.dataset.a === 'sel'){ const r = rowById(e.target.dataset.id); if (r){ r.sel = e.target.checked; render(); } } });
    tb.addEventListener('click', e => { const b = e.target.closest('button[data-a]'); if (!b) return; const r = rowById(b.dataset.id); if (!r) return; const a = b.dataset.a;
      if (a === 'view') pvOpen(r, false); else if (a === 'edit') pvOpen(r, true); else if (a === 're') reread([r]); else if (a === 'dl') dlOne(r); else if (a === 'msave') inlineSave(r, b.dataset.k === 'cshort' ? 'cust' : 'comp');
      else if (a === 'rsave'){ r.unc = []; r.edited = true; render(); msg('SAVE ' + r.name + ' — ยืนยันข้อมูลที่ตรวจแล้ว (ไม่เรียก AI)', 'ok'); (async () => { for (const K of ['cust', 'comp']) if (r[K] && shown(r, K) && shown(r, K) !== r[SF[K]]) await inlineSave(r, K); })(); }
      else if (a === 'rm'){ if (!fin(r) && !aiHeld(r)) return; S.rows = S.rows.filter(x => x !== r); S.queue = S.queue.filter(x => x !== r); msg('นำ ' + r.name + ' ออกจากรายการชั่วคราวแล้ว (ไฟล์ต้นฉบับไม่ถูกลบ)', 'ok'); render(); } });
    /* Preview */
    $('sr-p-x').onclick = $('sr-p-close').onclick = pvClose; $('sr-p-ov').addEventListener('mousedown', e => { if (e.target === $('sr-p-ov')) pvClose(); });
    $('sr-p-prev').onclick = () => { if (S.pv){ S.pv.page--; pvDraw(); } }; $('sr-p-next').onclick = () => { if (S.pv){ S.pv.page++; pvDraw(); } };
    $('sr-p-zi').onclick = () => { if (S.pv){ S.pv.zoom = Math.min(3, +(S.pv.zoom + 0.25).toFixed(2)); pvDraw(); } }; $('sr-p-zo').onclick = () => { if (S.pv){ S.pv.zoom = Math.max(0.5, +(S.pv.zoom - 0.25).toFixed(2)); pvDraw(); } };
    Object.values(PV_IN).forEach(i => $(i).addEventListener('input', pvName));
    $('sr-p-save').onclick = () => { pvSave(); }; $('sr-p-reread').onclick = () => { if (S.pv) reread([S.pv.r]); if (S.pv) pvFill(); };
    $('sr-p-dl').onclick = async () => { if (!S.pv) return; const r = S.pv.r; if (fin(r)){ await pvSave(); await dlOne(r); } else $('sr-p-note').textContent = 'ยังดาวน์โหลดไม่ได้: ' + ST[r.v.st]; };
    /* Master */
    $('sr-m-x').onclick = () => $('sr-m-ov').classList.remove('show'); $('sr-m-ov').addEventListener('mousedown', e => { if (e.target === $('sr-m-ov')) $('sr-m-ov').classList.remove('show'); });
    $('sr-m-save').onclick = mAdd; $('sr-m-short').addEventListener('keydown', e => { if (e.key === 'Enter') mAdd(); });
    $('sr-m-q').oninput = e => { MM.q = e.target.value; mRender(); }; $('sr-m-imp').onclick = () => $('sr-m-file').click(); $('sr-m-exp').onclick = mExport;
    $('sr-m-file').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) mImport(f); };
    $('sr-m-tb').addEventListener('click', async e => { const b = e.target.closest('button[data-a]'); if (!b) return; const a = b.dataset.a, id = +b.dataset.id;
      if (a === 'edit'){ MM.edit = id; mRender(); } else if (a === 'ecancel'){ MM.edit = 0; mRender(); }
      else if (a === 'esave'){ const name = clean($('sr-m-e-name').value), sh = clean($('sr-m-e-short').value); if (!name) return mSt('กรุณากรอก ' + MC().label, 'err'); if (shortBad(sh)) return mSt(shortBad(sh), 'err');
        await mAfter(await rpc(MC().tbl + '_update', { p_id: id, p_row: { [MC().nk]: name, short_name: sh } }), 'แก้ไขแล้ว'); }
      else if (a === 'del'){ const m = MC().rows.find(x => x.id === id); if (S.role !== 'SUPER_ADMIN' || !m) return; if (!window.confirm('ลบ MASTER รายการนี้ ?\n\n' + m.company_name + ' = ' + m.short_name)) return;
        await mAfter(await rpc(MC().tbl + '_delete', { p_id: id }), 'ลบแล้ว'); } });
    render();
  }
  window.scanrenameOnShow = function(){ init(); { const u = cu(), un = u ? String(u.username) : ''; if (S.user != null && S.user !== un){ S.gen++; S.rows = []; S.queue = []; S.ocrQ = []; S.tok = { in: 0, out: 0, calls: 0, cache: 0 }; S.probed = false; S.lastMs = 0; if (S.conn !== 'connecting' && S.conn !== 'reconnect') S.conn = 'off'; msg('', ''); } S.user = un; render(); }
    if (!S.active || !aiTok()) connect(); else showConn();   /* เปิดโหมด → ตรวจความพร้อม AI อัตโนมัติทันที (ไม่ต้องกด CONNECT / ไม่ต้องรอ UPLOAD) */
    masterLoad().then(() => render());
    ocrInit().then(() => showOcr()); showOcr(); };   /* เตรียม OCR Engine ครั้งเดียวตั้งแต่เปิดโหมด (ไม่รอ AI) */
  window.__srTest = { S, M, norm, zipStore, crc32, evalAll, connect, TOK_KEY, OCR, ocrRead, shortOf, masterKey, autoShort, nearMaster, autoSave, fileName, findLabels, anchors };   /* ใช้ตรวจสอบ/ทดสอบเท่านั้น (อ่านสถานะของโหมดนี้) */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
