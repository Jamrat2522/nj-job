/* TRANSPORT NJ — OFFICE (desktop + responsive) */
(function () {
  'use strict';
  if (!window.TNJ) return; // core.js stopped (file:// or libraries failed) — fatal screen already shown
  const T = window.TNJ, h = T.h, $ = T.$, $$ = T.$$;
  const M = { customers: [], drivers: [], vehicles: [], locations: [], at: 0 };
  const isMobile = () => window.innerWidth <= 640;

  let mP = null; // โหลดซ้อน (หลายหน้า/หลายส่วนพร้อมกัน) = ใช้ Request เดียวกัน
  async function loadMasters(force) {
    if (!force && Date.now() - M.at < 60000) return M;
    if (!force && mP) return mP;
    const p = (async () => { const [c, d, v, l] = await Promise.all(['customers', 'drivers', 'vehicles', 'locations'].map((k) => T.auth('tnj_master_list', { p_kind: k }, { silent: true })));
      Object.assign(M, { customers: c, drivers: d, vehicles: v, locations: l, at: Date.now() }); return M; })();
    mP = p; try { return await p; } finally { if (mP === p) mP = null; }
  }
  const opts = (arr, val, label, sel, empty = '— เลือก —') => `<option value="">${empty}</option>` + arr.map((x) => `<option value="${h(x[val])}" ${String(x[val]) === String(sel || '') ? 'selected' : ''}>${h(typeof label === 'function' ? label(x) : x[label])}</option>`).join('');
  const stOpts = (sel, list) => (list || T.STATUS).map((s) => `<option value="${s}" ${s === sel ? 'selected' : ''}>${h(T.ST_TH[s])}</option>`).join('');

  const NAV = [
    ['jobs', '🚚', 'งานขนส่ง'], ['reports', '📈', 'รายงานงานขนส่ง'], ['mileage', '📋', 'รายงานไมล์ / น้ำมัน'], ['driverpay', '👨‍✈️', 'ประวัติคนขับ', 'admin'], ['billing', '📊', 'รายงานการวางบิล', 'admin'], ['receipts', '🧾', 'ใบเสร็จรับเงิน', 'admin'], ['wht', '📄', 'ใบหัก ณ ที่จ่าย', 'admin'], ['settings', '⚙️', 'ตั้งค่า', 'admin'], ['users', '👥', 'จัดการผู้ใช้งาน', 'sa'], ['map', '📍', 'GPS'], // 'admin' = แสดงเฉพาะ SUPER_ADMIN / ADMIN (ข้อมูลรายได้)
  ];
  const CARDS = [
    ['total', 'งานทั้งหมดวันนี้', '📋', null], ['waiting', 'รอรับ', '🕒', ['NEW', 'ASSIGNED']], ['going_pickup', 'กำลังไปรับตู้', '🚚', ['ACCEPTED', 'GOING_TO_PICKUP', 'ARRIVED_PICKUP']],
    ['picked', 'รับตู้แล้ว', '📦', ['CONTAINER_PICKED_UP']], ['going_factory', 'กำลังไปโรงงาน', '🏭', ['GOING_TO_FACTORY']], ['arrived_factory', 'ถึงโรงงานแล้ว', '🏢', ['ARRIVED_FACTORY', 'LEAVING_FACTORY']],
    ['returning', 'กำลังคืนตู้', '↩️', ['GOING_TO_RETURN', 'ARRIVED_RETURN']], ['returned', 'คืนตู้แล้ว', '✅', ['CONTAINER_RETURNED']], ['completed', 'เสร็จแล้ว', '🏁', ['COMPLETED']], ['problem', 'มีปัญหา', '⚠️', ['PROBLEM']],
  ];
  const MAP_GROUPS = [['all', 'รถทั้งหมด', '#1E6FE8'], ['running', 'กำลังวิ่ง', '#1E9E5A'], ['pickup', 'รอรับตู้', '#F08A1E'], ['factory', 'ไปโรงงาน', '#1E6FE8'], ['return', 'กำลังคืนตู้', '#0F9D9A'], ['problem', 'มีปัญหา', '#D93B3B']];

  /* ---------- shell ---------- */
  function shell(app, r) {
    if (!$('#officeShell')) {
      app.innerHTML = `<div class="shell" id="officeShell"><aside class="sidebar" id="sb"><div class="logo"><span class="lg">NJ</span><div><div class="t1">TRANSPORT NJ</div><div class="t2 sb-user" id="sbUser">👤 ${h(T.session.username || T.session.full_name || '-')}</div><div class="t2 sb-role" id="sbRole">${h(T.session.role)}</div></div></div>
        <nav class="nav" id="nav"><div class="nav-main">${NAV.filter((x) => (x[3] !== 'admin' || T.isAdmin()) && (x[3] !== 'sa' || T.session.role === 'SUPER_ADMIN')).map(([p, ic, l]) => `<a href="#/${p}" data-nav="${p}"><span class="ic">${ic}</span>${l}</a>`).join('')}</div>
        <div class="foot">เวอร์ชัน ${h(T.C.APP_VERSION)}<br><span id="rtState">●</span> Realtime</div>
        <div class="nav-bottom"><button type="button" class="bell" id="bell" title="งานมีปัญหา"><span class="ic">🔔</span>แจ้งเตือน<span class="n hidden" id="bellN"></span></button><button type="button" id="logoutBtn"><span class="ic">🚪</span>ออกจากระบบ</button></div></nav></aside>
        <nav class="m-nav" id="mNav"><a href="#/jobs/new" data-m="new"><span>🚚</span>เปิดงาน</a><a href="#/m-tl" data-m="tl"><span>🕒</span>Timeline</a><a href="#/m-gps" data-m="gps"><span>📍</span>GPS</a><a href="#/m-acc" data-m="acc"><span>📋</span>ข้อมูล</a></nav>
        <div class="main"><div class="m-head"><span class="m-logo">🚚</span><div><div class="m-ht">NJ TRANSPORT</div><div class="m-hs" id="mTitle"></div></div></div><header class="topbar"><button class="btn btn-icon" id="sbToggle">☰</button><div class="search"><span class="ic">🔍</span><input class="inp" id="gSearch" placeholder="ค้นหา JOB / B/L, BOOKING / ลูกค้า / เบอร์ตู้ / ทะเบียนรถ / คนขับ ..."></div></header>
        <main class="content" id="page"></main></div></div>`;
      $('#logoutBtn').onclick = () => T.logout();
      $('#sbToggle').onclick = () => { $('#sb').classList.toggle('open'); let m = $('.sb-mask'); if ($('#sb').classList.contains('open') && !m) { m = document.createElement('div'); m.className = 'sb-mask'; m.onclick = () => { $('#sb').classList.remove('open'); m.remove(); }; document.body.appendChild(m); } else if (m) m.remove(); };
      $('#nav').onclick = () => { $('#sb').classList.remove('open'); const m = $('.sb-mask'); if (m) m.remove(); };
      $('#gSearch').onkeydown = (e) => { if (e.key === 'Enter') T.go('jobs?q=' + encodeURIComponent(e.target.value.trim())); };
      $('#bell').onclick = () => T.go('jobs?status=PROBLEM');
      refreshBell();
      let wasNarrow = isNarrow(); window.addEventListener('resize', T.debounce(() => { if (isNarrow() !== wasNarrow && $('#officeShell')) { wasNarrow = isNarrow(); T.render(); } }, 250)); // หมุนจอ / ข้ามขนาด Mobile ↔ Desktop
      T.subscribe('tnj:office', (p, ev) => { if (ev === 'problem') { T.toast(`⚠ แจ้งปัญหา: ${p.type || ''}`, 'err', 8000); refreshBell(); } if (ev === 'version') T.checkVersion(true); });
    }
    $$('#nav a').forEach((a) => a.classList.toggle('active', r.path === a.dataset.nav || r.path.startsWith(a.dataset.nav + '/')));
    const mk = r.path === 'jobs/new' ? 'new' : r.path.startsWith('m-tl') ? 'tl' : r.path === 'm-gps' ? 'gps' : r.path === 'm-acc' ? 'acc' : '';
    $$('#mNav a').forEach((a) => a.classList.toggle('active', a.dataset.m === mk)); const mt = $('#mTitle'); if (mt) mt.textContent = { new: 'เปิดงานใหม่', tl: 'Timeline', gps: 'สถานะ GPS', acc: 'ข้อมูล' }[mk] || '';
    const rt = T._rt['tnj:office']; const rs = $('#rtState'); if (rs) rs.style.color = rt && rt.state === 'SUBSCRIBED' ? '#4ADE80' : '#F59E0B';
    return $('#page');
  }
  async function refreshBell() { try { const d = await T.auth('tnj_dashboard_counts', {}, { silent: true }); const n = $('#bellN'); if (!n) return; n.textContent = d.problem_open; n.classList.toggle('hidden', !d.problem_open); } catch (_) { } }

  T.pages.office = async (app, r) => {
    const page = shell(app, r); const p = r.seg[0] || 'dashboard';
    // keep office channel alive across pages (stopRealtime removed it) — resubscribe
    if (!T._rt['tnj:office']) T.subscribe('tnj:office', (p2, ev) => { if (ev === 'problem') { T.toast(`⚠ แจ้งปัญหา: ${p2.type || ''}`, 'err', 8000); refreshBell(); } if (ev === 'version') T.checkVersion(true); });
    if (isNarrow() && (r.path === '' || r.path === 'dashboard' || (r.path === 'jobs' && !Object.keys(r.q).length))) { location.replace('#/jobs/new'); return; } // Mobile: เริ่มที่ 🚚 เปิดงาน
    if (p.startsWith('m-') && !isNarrow()) { location.replace(p === 'm-tl' && r.seg[1] ? `#/jobs/${r.seg[1]}?tab=timeline` : p === 'm-gps' ? '#/map' : '#/jobs'); return; } // Desktop ไม่ใช้หน้า Mobile
    if (p === 'm-tl') return pageMTimeline(page, r.seg[1]);
    if (p === 'm-gps') return pageMGps(page);
    if (p === 'm-acc') return pageMAcc(page);
    if (p === 'dashboard') return pageDashboard(page, r);
    if (p === 'jobs' && r.seg[1] === 'new') return pageJobForm(page, null);
    if (p === 'jobs' && r.seg[1]) return pageJobDetail(page, r.seg[1], r.q.tab);
    if (p === 'jobs') return pageJobs(page, r);
    if (p === 'map') return pageMap(page);
    if (p === 'schedule') return pageSchedule(page, r);
    if (p === 'mileage') return pageFuel(page, r);
    if (p === 'driverpay') return pageDriverPay(page); // 👨‍✈️ ประวัติคนขับ (RUN-28 · SUPER_ADMIN / ADMIN)
    $$('.overlay').forEach((o) => { if (o.querySelector('.bl-repm')) o.remove(); }); // เปลี่ยนเมนู = ปิด Popup รายงานวางบิล / ใบเสร็จ
    if (p === 'receipts') return pageReceipts(page); // 🧾 ใบเสร็จรับเงิน (RUN-34)
    if (p === 'billing') return pageBilling(page, r); // 💰 วางบิลลูกค้า (RUN-31 · SUPER_ADMIN / ADMIN)
    if (p === 'users') return pageUsers(page); // 👥 จัดการผู้ใช้งาน (ย้ายจาก ⚙️ ตั้งค่า · RPC เดิม tnj_users_list / tnj_users_save)
    if (p === 'wht') return pageWht(page); // 📄 ใบหัก ณ ที่จ่าย (RUN-32 · CLONE โหมด NJ TRANS · แยกฐานข้อมูล)
    if (p === 'reports') return pageJobReport(page, r); // 📈 รายงานงานขนส่ง (เฉพาะ JOB ที่ปิดงานแล้ว · ค้นหาใต้หัวตาราง)
    if (p === 'documents') return pageDocuments(page, r);
    if (p === 'masters') return pageMasters(page, r.seg[1] || 'customers');
    if (p === 'settings') return pageSettings(page);
    page.innerHTML = '<div class="empty">ไม่พบหน้า</div>';
  };

  /* ---------- Leaflet helpers ---------- */
  function mkMap(el, center) { const map = L.map(el, { zoomControl: true }).setView(center || [13.1, 100.9], 9); L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(map); return map; }
  const truckIcon = (grp, stale) => L.divIcon({ className: 'truck-marker', html: `<div class="tm ${stale ? 'stale' : grp}">🚚</div>`, iconSize: [34, 34], iconAnchor: [17, 17], popupAnchor: [0, -16] });
  const pinIcon = (color, emo) => L.divIcon({ className: 'truck-marker', html: `<div class="pin" style="background:${color}"><span>${emo}</span></div>`, iconSize: [28, 28], iconAnchor: [14, 28], popupAnchor: [0, -26] });
  function vehPopup(v) { return `<b>${h(v.license_plate || '-')}</b> ${h(v.vehicle_name || '')}<br>👤 ${h(v.driver_name || '-')}<br>📋 <a href="#/jobs/${v.job_id}">ดูงาน</a><br>🏢 ${h(v.customer_name)}<br>📦 ${h(v.container_no || '-')}<br>${T.badge(v.status)}<br><span class="${v.gps_stale ? 'gps-stale' : 'gps-ok'}">${h(v.last_gps_at ? T.ago(v.last_gps_at) : 'ไม่มี GPS')}</span>${v.speed != null && !v.gps_stale ? ` · ${Math.round(v.speed * 3.6)} กม./ชม.` : ''}<br><a href="#/jobs/${v.job_id}" class="btn btn-sm btn-p" style="margin-top:6px;color:#fff">เปิด Job Detail</a>`; }
  // live map component (dashboard + full map)
  function liveMap(container, opt = {}) {
    container.innerHTML = `<div class="card"><div class="card-h"><div class="flex"><h3>แผนที่ GPS</h3><span class="muted small" id="lmCount"></span></div><div class="flex flex-wrap" id="lmChips">${MAP_GROUPS.map(([k, l, c]) => `<button class="chip ${k === 'all' ? 'active' : ''}" data-g="${k}"><span class="dot" style="background:${c}"></span>${l}</button>`).join('')}</div></div><div class="map ${opt.tall ? 'tall' : ''}" id="lmMap"></div></div>`;
    const map = mkMap($('#lmMap', container)); const layer = L.layerGroup().addTo(map); let grp = 'all', data = [], fitted = false;
    const draw = () => {
      layer.clearLayers(); const rows = data.filter((v) => v.lat != null && (grp === 'all' || (grp === 'running' ? !v.gps_stale && v.status !== 'PROBLEM' : v.map_group === grp)));
      rows.forEach((v) => L.marker([v.lat, v.lng], { icon: truckIcon(v.map_group, v.gps_stale) }).bindPopup(vehPopup(v)).addTo(layer));
      $('#lmCount', container).textContent = `(รถที่มีงาน ${data.length} คัน · มีตำแหน่ง ${rows.length})`;
      if (!fitted && rows.length) { fitted = true; map.fitBounds(rows.map((v) => [v.lat, v.lng]), { padding: [30, 30], maxZoom: 13 }); }
    };
    $$('#lmChips .chip', container).forEach((b) => b.onclick = () => { grp = b.dataset.g; $$('#lmChips .chip', container).forEach((x) => x.classList.toggle('active', x === b)); draw(); });
    const load = async () => { try { const d = await T.auth('tnj_live_vehicles', {}, { silent: true }); data = d.vehicles; T.server.offsetMs = new Date(d.server_time).getTime() - Date.now(); draw(); } catch (e) { console.warn(e); } };
    load(); T.subscribe('tnj:gps', T.debounce(load, 1500)); T.subscribe('tnj:office', T.debounce(load, 1500)); T.every('livemap', 60000, load);
    return { map, reload: load };
  }

  /* ---------- jobs table (งานหัวลาก) ---------- */
  const isNarrow = () => window.innerWidth <= 768;
  const schedTxt = (j) => j.factory_date ? `${hlDMY(j.factory_date)}${j.factory_time ? ' ' + T.fmtT(j.factory_time) : ''}` : '-';
  const lastSt = (j) => j.tl_status ? `<span class="hl-st-tag">${h(j.tl_status)}</span>` : T.badge(j.status);
  const jbtn = (j) => `<button type="button" class="btn btn-sm btn-p" data-tlu="${j.id}">อัปเดต Timeline</button>${T.isAdmin() ? ` <button type="button" class="btn btn-sm btn-r" data-jdel="${j.id}">ลบ</button>` : ''}`;
  const jobCardHtml = (j) => `<div class="jobcard click" data-job="${j.id}"><div class="flex between"><span class="jn" style="font-size:17px">${h(T.jobRef(j))}</span><span class="xs muted">${hlDMY(j.job_date)}</span></div>
      <div class="jc-kv"><span>ลูกค้า</span><b>${h(j.customer_name)}</b><span>B/L</span><b>${h(j.bl_no)}</b><span>เบอร์ตู้</span><b>${h(j.container_no || '-')}</b><span>กำหนดส่ง</span><b>${schedTxt(j)}</b><span>คนขับ</span><b>${h(j.driver_name || '-')}</b><span>สถานะล่าสุด</span><b>${lastSt(j)}</b></div>
      <div class="jc-act">${jbtn(j)}</div></div>`;
  const jobRowHtml = (j) => `<tr class="click" data-job="${j.id}"><td class="nowrap">${hlDMY(j.job_date)}</td><td class="ell" style="max-width:200px">${h(j.customer_name)}</td><td class="ell" style="max-width:150px">${h(j.bl_no)}</td><td class="nowrap">${h(j.container_no || '-')}</td><td class="nowrap">${schedTxt(j)}</td><td class="ell" style="max-width:150px">${h(j.driver_name || '-')}</td><td class="ell" style="max-width:240px">${lastSt(j)}</td><td class="nowrap">${jbtn(j)}</td></tr>`;
  function jobsTable(rows, opt = {}) {
    if (!rows.length) return '<div class="empty">ไม่พบงาน</div>';
    if (isNarrow()) return `<div class="jc-list">${rows.map(jobCardHtml).join('')}</div>`;
    return `<div class="tbl-wrap"><table class="tbl jobs-tbl"><thead><tr><th>วันที่งาน</th><th>ลูกค้า</th><th>B/L</th><th>เบอร์ตู้</th><th>กำหนดส่ง</th><th>คนขับ</th><th>สถานะล่าสุด</th><th>จัดการ</th></tr></thead><tbody>
      ${rows.map(jobRowHtml).join('')}</tbody></table></div>`;
  }
  function bindJobRows(root, onDone) {
    $$('[data-tlu]', root).forEach((b) => b.onclick = (e) => { e.stopPropagation(); hualakDialog(b.dataset.tlu, onDone); });
    $$('[data-jdel]', root).forEach((b) => b.onclick = async (e) => { e.stopPropagation(); let job; try { T.loading(true); job = await T.auth('tnj_job_get', { p_job_id: b.dataset.jdel }, { silent: true }); } catch (er) { return T.err(er); } finally { T.loading(false); } await jobDelete(job, onDone); });
    // คลิกแถว (คอม) / แตะรายการ (มือถือ/แท็บเล็ต) → หน้าต่างแก้ไข JOB ของรายการนั้น · ปุ่ม อัปเดต Timeline หยุด propagation ด้านบน · ผู้ไม่มีสิทธิ์แก้ไข → รายละเอียดเหมือนเดิม
    $$('[data-job]', root).forEach((el) => el.onclick = (e) => { if (e.target.closest('a,button,input,select,textarea,label')) return; if (!T.canEdit()) { T.go('jobs/' + el.dataset.job); return; } jobEditDialog(el.dataset.job, onDone); });
  }
  // หน้าต่างแก้ไข JOB — Reuse ฟอร์ม + เปิดงาน (pageJobForm) · UPDATE JOB เดิมเท่านั้น · 🗑️ ลบ = tnj_job_cancel เดิม (Soft: ยกเลิกงาน · ข้อมูลลูกอยู่ครบ)
  let jfmOpen = false;
  async function jobEditDialog(jobId, onDone, eo = {}) { // eo.mobile = เปิดจากหน้า Mobile Timeline (Desktop เรียกแบบเดิม ไม่ส่ง eo)
    if (jfmOpen) return; jfmOpen = true;
    let job; try { T.loading(true); job = await T.auth('tnj_job_get', { p_job_id: jobId }, { silent: true }); } catch (e) { jfmOpen = false; return T.err(e); } finally { T.loading(false); }
    // eo.view = 📈 รายงาน → ดู JOB (READ ONLY 100%: ทุกช่อง disabled · ไม่มี บันทึก / เพิ่มตู้ / ลบ · Submit ถูกบล็อก)
    const view = !!eo.view; const closed = view || ['COMPLETED', 'CANCELLED'].includes(job.status); let vvOff = () => { };
    const m = T.modal({ title: view ? `รายละเอียด JOB ${job.job_no || T.jobRef(job)}` : `แก้ไขงาน — ${T.jobRef(job)}`, size: 'w jf-modal' + (view ? ' jf-view' : ''), noMask: true,
      body: `<div class="jfm-top" ${eo.mobile || view ? 'hidden' : ''}><a href="#/jobs/${h(job.id)}" id="jfmDet" class="small">📋 เปิดรายละเอียด JOB (Timeline / เอกสาร / ไมล์ / GPS) ›</a></div>${closed && !view ? `<div class="alert info">งาน${job.status === 'CANCELLED' ? 'ยกเลิก' : 'ปิด'}แล้ว — แก้ไข/ลบไม่ได้</div>` : ''}<div id="jfmRoot"><div class="empty">กำลังโหลด...</div></div>`,
      foot: view ? '<button type="button" class="btn btn-lg" id="jfmTl">🕒 ดู Timeline</button><button type="button" class="btn btn-lg" data-close id="jfmCancel">ปิด</button>' : `<button type="button" class="btn btn-lg" data-close id="jfmCancel">ยกเลิก</button>${closed ? '' : '<button type="submit" form="jobForm" class="btn btn-p btn-lg" id="jfSave">💾 บันทึกการแก้ไข</button>'}${T.isAdmin() && !eo.mobile ? '<button type="button" class="btn btn-r btn-lg" id="jfDel">🗑️ ลบ JOB</button>' : ''}`,
      onClose: () => { jfmOpen = false; vvOff(); } });
    $('#jfmDet', m.el).onclick = () => m.close();
    // มือถือ: Keyboard ไม่บังช่องที่กำลังกรอก / ปุ่มบันทึก (ปรับความสูงตาม visualViewport + เลื่อนช่องมากลางจอ)
    const vv = window.visualViewport; const fit = () => { if (!vv) return; if (isNarrow()) Object.assign(m.el.style, { top: vv.offsetTop + 'px', height: vv.height + 'px', bottom: 'auto' }); else Object.assign(m.el.style, { top: '', height: '', bottom: '' }); };
    if (vv) { vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); fit(); vvOff = () => { vv.removeEventListener('resize', fit); vv.removeEventListener('scroll', fit); }; }
    m.el.addEventListener('focusin', (e) => { if (isNarrow() && e.target.matches('input,select,textarea')) setTimeout(() => { if (e.target.isConnected) e.target.scrollIntoView({ block: 'center' }); }, 300); });
    const tlb = $('#jfmTl', m.el); if (tlb) tlb.onclick = () => { m.close(); hualakDialog(job.id, onDone); }; // ดู Timeline = Flow เดิม
    await pageJobForm($('#jfmRoot', m.el), job, { el: m.el, closed, view, mobile: !!eo.mobile, saved: () => { m.close(); T.toast('บันทึกการแก้ไขแล้ว', 'ok'); onDone && onDone(); } });
    const del = $('#jfDel', m.el); if (del) del.onclick = () => jobDelete(job, onDone, () => m.close());
    // Mobile: เลื่อนไปที่ตู้ที่เลือกอยู่ในหน้า Timeline (ตู้ 2+) — แก้เฉพาะแถวของตู้นั้น ไม่กระทบตู้อื่น
    if (eo.mobile && eo.ct && eo.ct.id) { const row = $(`#jfCts [data-ct-id="${eo.ct.id}"]`, m.el); if (row) { row.classList.add('jf-ct-focus'); setTimeout(() => { if (row.isConnected) row.scrollIntoView({ block: 'center' }); }, 50); } }
  }
  // ลบงานจริงออกจากระบบ (SUPER_ADMIN / ADMIN) — Confirm → ลบไฟล์แนบใน Storage ผ่าน Edge Function เดิม → tnj_job_delete (ลบ JOB + ข้อมูลลูก ด้วย job.id ใน Transaction เดียว)
  async function jobDelete(job, onDone, closeFn) {
    const files = (job.files || []); const cts = (job.containers || []).length; const tl = (job.timeline || []).filter((t) => t.event_type === 'STATUS').length;
    if (!(await T.confirm('🗑️ ลบงาน', `<b>ยืนยันลบงานนี้?</b><br><br>ลูกค้า: ${h(job.customer_name || '-')}<br>B/L, BOOKING: ${h(job.bl_no || '-')}<br>เบอร์ตู้: ${h(job.container_no || '-')}<br><br><span class="small muted">ลบออกจากระบบจริง พร้อมข้อมูลที่ผูกกับงานนี้ (ตู้ / Timeline${tl ? ' ' + tl + ' รายการ' : ''} / ไฟล์แนบ${files.length ? ' ' + files.length + ' ไฟล์' : ''} / GPS / ไมล์ / น้ำมัน / เบิกเงิน) — กู้คืนไม่ได้</span>`, 'ยืนยันลบ', 'btn-r'))) return false;
    try { T.loading(true);
      for (const f of files) await T.files.del(f.id);
      await T.auth('tnj_job_delete', { p_job_id: job.id }, { silent: true });
    } catch (e) { T.err(e); return false; } finally { T.loading(false); }
    if (closeFn) closeFn(); $$(`#jBody [data-job="${job.id}"]`).forEach((el) => el.remove()); T.toast('ลบงานแล้ว', 'ok'); onDone && onDone({ deleted: job.id }); return true;
  }

  /* ---------- Timeline งานหัวลาก (12 สถานะ OFFICE) + Free Time ---------- */
  const HL_STATUS = ['รถถึงโรงงานเรียบร้อย รอคิวลงสินค้า', 'รถถึงโรงงานเรียบร้อย รอคิวบรรจุ', 'รอคิวลงสินค้า', 'ลงสินค้าได้ครึ่งตู้', 'ลงสินค้าเรียบร้อย ออกจากโรงงาน', 'รอรับตู้เปล่า', 'รถรับตู้หนาแน่น', 'รถติดในท่าเรือ', 'รถติดในลานตู้', 'บรรจุตู้เรียบร้อย ออกจากโรงงาน', 'คืนตู้เรียบร้อย', 'ลูกค้าแจ้งตัดหาง', 'ค้างคืน', '⏱️ เกิน Free Time เริ่มคิดค่าเสียเวลา', '✅ ปิดงาน'];
  const HL_CLOSE = '✅ ปิดงาน';
  const HL_OTHER = '__other'; // “อื่นๆ / กรอกสถานะเอง” (OFFICE) → ส่ง p_status = 'CUSTOM:<ข้อความ>' (RUN-14)
  const FT_END = ['ลงสินค้าเรียบร้อย ออกจากโรงงาน', 'บรรจุตู้เรียบร้อย ออกจากโรงงาน'];
  const FT_HOURS = 4;
  // Asia/Bangkok (+07:00, no DST) — independent of the browser time zone
  const bkk = (v) => { const s = new Date(new Date(v).getTime() + 7 * 3600e3).toISOString(); return { date: s.slice(0, 10), time: s.slice(11, 16) }; };
  function hlDMY(v) { if (!v) return '-'; const [y, m, d] = String(v).slice(0, 10).split('-'); return (y && m && d) ? `${d}/${m}/${y}` : String(v); }
  // ---- 1 JOB หลายตู้: ตู้ 🔴 1 = ข้อมูลตู้ในตัว JOB เดิม (Timeline container_id ว่าง) · ตู้ 2+ = transport_job_containers (seq คงที่) ----
  const CT_COLORS = ['🔴', '🟠', '🟡', '🟢', '🔵', '🟣', '🟤', '⚫'];
  const ctBadge = (no) => `${CT_COLORS[(Number(no) - 1) % CT_COLORS.length]} ${no}`; // Display เท่านั้น — อ้างอิงตู้ด้วย Container ID จริง
  function hlContainers(job) {
    const c1 = { key: 'c1', id: null, no: 1, container_no: job.container_no, seal_no: job.seal_no, pickup_location_text: job.pickup_location_text, factory_date: job.factory_date, factory_time: job.factory_time, driver_name: job.driver_name, license_plate: job.license_plate, trailer_plate: job.trailer_plate, driver_phone: job.driver_phone };
    return [c1].concat((job.containers || []).map((k) => ({ key: k.id, id: k.id, no: k.seq, container_no: k.container_no, seal_no: k.seal_no, pickup_location_text: k.pickup_location_text || job.pickup_location_text, factory_date: k.factory_date, factory_time: k.factory_time, driver_name: k.driver_name, license_plate: k.license_plate, trailer_plate: k.trailer_plate, driver_phone: k.driver_phone })));
  }
  const ctOf = (job, key) => { const cs = hlContainers(job); return cs.find((c) => c.key === key) || cs[0]; };
  // Timeline ของตู้ (ห้ามปนข้ามตู้) — ไม่ระบุตู้ = ตู้ 🔴 1
  const hlItems = (job, ct) => (job.timeline || []).filter((t) => t.event_type === 'STATUS' && (HL_STATUS.includes(t.title) || t.is_custom_status) && (t.container_id || null) === ((ct && ct.id) || null))
    .sort((a, b) => (new Date(a.event_at) - new Date(b.event_at)) || ((a.seq || 0) - (b.seq || 0)));
  const ctClosed = (job, ct) => hlItems(job, ct).some((t) => t.title === HL_CLOSE);
  // แนบข้อมูลตู้ 2+ เข้ากับ JOB (tnj_job_containers_get · Server ยังไม่มี RUN-12 = ตู้เดียวเหมือนเดิม)
  async function hlLoadContainers(job) {
    try { const d = await T.auth('tnj_job_containers_get', { p_job_id: job.id }, { silent: true }); job.containers = d.containers || []; const m = d.timeline_container || {}; const cu = new Set(d.timeline_custom || []); const bl = d.timeline_billable || {}; (job.timeline || []).forEach((t) => { t.container_id = m[t.id] || null; t.is_custom_status = cu.has(t.id); t.customer_billable = typeof bl[t.id] === 'boolean' ? bl[t.id] : null; }); }
    catch (e) { if (!/PGRST202|Could not find the function/.test(String((e && e.message) || e))) throw e; job.containers = []; }
    return job;
  }
  T.hlLoadContainers = hlLoadContainers;
  // ---- FREE TIME ลูกค้า + ค่าค้างคืน + ค่าคนขับ — คำนวณใหม่ทุกครั้งจาก Timeline ของ "ตู้ที่เลือก" (ไม่เก็บยอดใน DB) ----
  // START = MAX(เวลานัดลูกค้า = กำหนดส่งของตู้, เวลารถถึงจริง: สถานะ 1 / 2) · END = สถานะ 5 / 10 (ไม่ใช่ปิดงาน / created_at / รายการสุดท้าย)
  // 🌙 ค้างคืน → หยุดรอบปัจจุบัน ณ เวลาค้างคืน · ค่าค้างคืนถึง 08:00 น. ถัดไป · 08:00 เริ่ม Free Time รอบใหม่ (ไม่นำชั่วโมงเกินรอบก่อนมาต่อ)
  // เศษ 0–30 นาทีปัดลง / 31–59 ปัดขึ้น (คิดแยกรายรอบ)
  // Source ไม่มี Status ID/Code — สถานะเก็บเป็นข้อความตรงตัว (tnj_tl_statuses) จึงเทียบข้อความแบบตรงทั้งคำ ไม่ Match บางส่วน
  // รถถึงโรงงาน → สถานะออกที่คู่กัน: สถานะ 1 → 5 · สถานะ 2 → 10 · Source ไม่มี Status ID/Code จึงใช้ Explicit Text Map (ตรงทั้งข้อความ ไม่ใช้ contains)
  // Legacy Alias: Timeline เก่าที่บันทึกเป็น "อื่นๆ / กรอกสถานะเอง" (is_custom_status) ด้วยข้อความที่ความหมายเดียวกับสถานะ 2
  const FT_ARRIVE = {
    'รถถึงโรงงานเรียบร้อย รอคิวลงสินค้า': 'ลงสินค้าเรียบร้อย ออกจากโรงงาน', // สถานะ 1 (งานลงสินค้า)
    'รถถึงโรงงานเรียบร้อย รอคิวบรรจุ': 'บรรจุตู้เรียบร้อย ออกจากโรงงาน', // สถานะ 2 (งานบรรจุ)
    'รถถึงโรงงานเรียบร้อย รอบรรจุสินค้า': 'บรรจุตู้เรียบร้อย ออกจากโรงงาน', // Legacy Alias → สถานะ 2
  };
  const FT_NIGHT_ST = 'ค้างคืน';
  const FT_CUT_ST = ['ลูกค้าแจ้งตัดหาง', FT_NIGHT_ST]; // จุดตัด Free Time → ค้างคืน (ข้อความตรงทั้งคำ · Source ไม่มี Status ID)
  const FT_RATE = 500, FT_NIGHT = 1500, DRV_TRIP = 500, DRV_HOURS = 5, DRV_RATE = 100, DRV_NIGHT = 500;
  const ftBillH = (m) => Math.floor(m / 60) + (m % 60 > 30 ? 1 : 0);
  const ftHM = (m) => `${Math.floor(m / 60)} ชม.${m % 60 ? ` ${m % 60} นาที` : ''}`;
  const ftB = (n) => Number(n).toLocaleString('en-US');
  const ftNext8 = (t) => { let d = Date.parse(`${bkk(t).date}T08:00:00+07:00`); if (d <= t) d += 864e5; return d; };
  // local209: Free Time ลูกค้าตาม "ชื่อสถานที่วางบิล" (job.billing_place เท่านั้น — ไม่ใช้ชื่อลูกค้า) · สถานที่อื่น = สูตรเดิม (FT_HOURS / FT_RATE)
  //   SAFROUND LOGISTICS (THAILAND) CO., LTD. (HEAD OFFICE) = Free Time 5 ชม. · เกินคิด 100 บาท/ชม. (คำนวณแยกรายตู้ · จุดเริ่ม / สิ้นสุด / ปัดเศษ / ค้างคืน ตามระบบเดิม · ค่าค้างคืนตามเดิม)
  const FT_PLACE = [{ place: 'SAFROUND LOGISTICS (THAILAND) CO., LTD. (HEAD OFFICE)', hours: 5, rate: 100 }];
  const ftPlaceNorm = (v) => String(v || '').trim().replace(/\s+/g, ' ').toUpperCase();
  const ftRule = (job) => { const p = ftPlaceNorm(job && job.billing_place); const r = p ? FT_PLACE.find((x) => ftPlaceNorm(x.place) === p) : null; return r ? { hours: r.hours, rate: r.rate, place: r.place } : { hours: FT_HOURS, rate: FT_RATE, place: '' }; };
  T._ftRule = ftRule; // ใช้ทดสอบ
  function freeTime(job, ct) {
    ct = ct || ctOf(job, 'c1'); const FR = ftRule(job), FH = FR.hours, FRATE = FR.rate;
    const base = { hours: FH, over_min: 0, end_id: null, charge: 0, bill_hours: 0, nights: 0, night_fee: 0, total: 0, rounds: [], driver_text: '' };
    if (!ct.factory_date || !ct.factory_time) return Object.assign(base, { state: 'nosched', text: `🆓 Free Time ${FH} ชม. | ยังไม่ระบุกำหนดส่ง — ยังคำนวณไม่ได้` });
    const items = hlItems(job, ct);
    const arr = items.find((t) => FT_ARRIVE[t.title]); // รถถึงครั้งแรกของตู้นี้ (สถานะ 1 / 2)
    if (!arr) return Object.assign(base, { state: 'noarr', text: `🆓 Free Time ${FH} ชม. | ไม่มีสถานะรถถึงโรงงาน (1 / 2) — คำนวณไม่ได้` });
    const pair = items.filter((t) => t.title === FT_ARRIVE[arr.title]); const ends = pair.length ? pair : items.filter((t) => FT_END.includes(t.title)); // 1 → 5 · 2 → 10 (ไม่มีคู่ = ใช้ 5 / 10 ที่มี)
    if (!ends.length) return Object.assign(base, { state: 'wait', text: `🆓 Free Time ${FH} ชม. | ไม่มีสถานะออกจากโรงงาน — คำนวณไม่ได้` });
    const end = ends[ends.length - 1]; const endAt = new Date(end.event_at).getTime(); // ออกโรงงานล่าสุดตามวันเวลาจริง
    const sched = Date.parse(`${String(ct.factory_date).slice(0, 10)}T${String(ct.factory_time).slice(0, 5)}:00+07:00`); const arrAt = new Date(arr.event_at).getTime();
    const start = Math.max(sched, arrAt);
    // รอบนับเวลา: [START → ค้างคืน] → 08:00 → [08:00 → ค้างคืนถัดไป / ออกโรงงาน] … · ค้างคืนซ้ำในคืนเดียวกัน = 1 คืน
    const nightAt = items.filter((t) => FT_CUT_ST.includes(t.title)).map((t) => new Date(t.event_at).getTime()).filter((x) => x < endAt).sort((a, b) => a - b);
    const rounds = []; let s0 = start; const nights = [];
    for (const c of nightAt) { if (nights.length && c < s0) continue; rounds.push({ from: s0, to: Math.max(s0, c), night: true }); nights.push(Math.max(s0, c)); s0 = ftNext8(Math.max(s0, c)); if (s0 >= endAt) break; }
    if (s0 < endAt) rounds.push({ from: s0, to: endAt, night: false });
    const calc = (freeH) => rounds.map((r) => { const m = Math.max(0, Math.floor((r.to - (r.from + freeH * 3600e3)) / 60000)); return { over: m, bill: ftBillH(m), free_to: r.from + freeH * 3600e3 }; });
    const cu = calc(FH), dr = calc(DRV_HOURS);
    const overMin = cu.reduce((a, x) => a + x.over, 0), billH = cu.reduce((a, x) => a + x.bill, 0), charge = billH * FRATE, nightFee = nights.length * FT_NIGHT, total = charge + nightFee;
    Object.assign(base, { end_id: end.id, end_title: end.title, end_at: end.event_at, arrive_at: arr.event_at, start_at: new Date(start).toISOString(), start_src: arrAt > sched ? 'arrival' : 'schedule',
      free_end: new Date(start + FH * 3600e3).toISOString(), over_min: overMin, bill_hours: billH, charge, nights: nights.length, night_fee: nightFee, total,
      rounds: rounds.map((r, i) => ({ from: new Date(r.from).toISOString(), to: new Date(r.to).toISOString(), free_to: new Date(cu[i].free_to).toISOString(), over_min: cu[i].over, bill_hours: cu[i].bill, charge: cu[i].bill * FRATE })) });
    // ข้อความ: 1 รอบ = 1 บรรทัด · ค้างคืน = บรรทัด 🌙 · มีค้างคืน → 💰 รวม
    const L = []; let ni = 0;
    rounds.forEach((r, i) => {
      if (i > 0 && rounds[i - 1].night) { L.push(`🌙 ค้างคืน 1 คืน = ${ftB(FT_NIGHT)} บาท`); ni++; }
      const head = i === 0 ? `🆓 Free Time ${FH} ชม. ถึง ${bkk(cu[i].free_to).time} น.` : `🆓 Free Time รอบใหม่ ${FH} ชม. ถึง ${bkk(cu[i].free_to).time} น.`;
      L.push(cu[i].over > 0 ? `${head} | เกิน ${ftHM(cu[i].over)} | คิด ${cu[i].bill} ชม. = ${ftB(cu[i].bill * FRATE)} บาท` : `${head} | ${total > 0 ? 'ไม่เกินเวลา' : 'ไม่เกินเวลา — ไม่มีค่าใช้จ่าย'}`);
    });
    for (; ni < nights.length; ni++) L.push(`🌙 ค้างคืน 1 คืน = ${ftB(FT_NIGHT)} บาท`); // ค้างคืนแล้วออกก่อน 08:00
    // คนขับ (ข้อมูลภายใน): ค่าเที่ยว 500/เที่ยว เสมอ · ค่ารอ (ฟรี 5 ชม. · 100/ชม.) + ค้างคืน 500/คืน จ่ายเฉพาะเมื่อสำนักงานเลือก "เรียกเก็บลูกค้าได้"
    // (เลือกตอนปิดงาน · เก็บที่แถว ✅ ปิดงาน ของตู้ = customer_billable · RUN-19) — ไม่ใช้ยอดลูกค้า > 0 เป็นเงื่อนไข
    const closeRow = items.filter((t) => t.title === HL_CLOSE).pop(); const billable = closeRow && typeof closeRow.customer_billable === 'boolean' ? closeRow.customer_billable : null;
    const dOver = dr.reduce((a, x) => a + x.over, 0), dBill = dr.reduce((a, x) => a + x.bill, 0);
    const dWait = billable === true ? dBill * DRV_RATE : 0, dNight = billable === true ? nights.length * DRV_NIGHT : 0, dTotal = DRV_TRIP + dWait + dNight;
    const D = [`💰 เรียกเก็บลูกค้า: ${billable === true ? 'ได้' : billable === false ? 'ไม่ได้' : 'ยังไม่ระบุ'}`, `🚚 ค่าเที่ยว 1 เที่ยว = ${ftB(DRV_TRIP)} บาท`];
    if (billable === null) D.push('⏱️ ค่ารอ / 🌙 ค่าค้างคืน — รอเลือก “เรียกเก็บลูกค้าได้ / ไม่ได้”', `💵 รวมคนขับ (เฉพาะค่าเที่ยว) = ${ftB(DRV_TRIP)} บาท`);
    else if (billable === false) D.push('⏱️ ค่ารอ = 0 บาท', '🌙 ค่าค้างคืน = 0 บาท', `💵 รวมคนขับ = ${ftB(DRV_TRIP)} บาท`);
    else { rounds.forEach((r, i) => { if (i > 0 && rounds[i - 1].night) D.push(`🌙 ค่าค้างคืน 1 คืน = ${ftB(DRV_NIGHT)} บาท`); D.push(`⏱️ ค่ารอ${i === 0 ? 'รอบแรก' : 'รอบใหม่'} ${dr[i].bill} ชม. = ${ftB(dr[i].bill * DRV_RATE)} บาท`); });
      for (let k = rounds.filter((r) => r.night).length - (rounds.length - 1); k > 0; k--) D.push(`🌙 ค่าค้างคืน 1 คืน = ${ftB(DRV_NIGHT)} บาท`); // ค้างคืนแล้วออกก่อน 08:00
      D.push(`💵 รวมคนขับ = ${ftB(dTotal)} บาท`); }
    return Object.assign(base, { state: total > 0 ? 'over' : 'ok', text: L.join('\n'), driver: { trip: DRV_TRIP, over_min: dOver, bill_hours: dBill, wait: dWait, night: dNight, total: dTotal, billable, pot_wait: dBill * DRV_RATE, pot_night: nights.length * DRV_NIGHT }, close_id: closeRow ? closeRow.id : null, driver_text: D.join('\n') });
  }
  T.freeTime = freeTime;
  // ---- ข้อมูลตู้ (ระดับ JOB: ลูกค้า / B/L / ท่านำเข้า / คืนตู้เปล่า · รายตู้: ตู้ / ซีล / กำหนดส่ง / คนขับ / หัว-หาง / เบอร์โทร) ----
  const hlLines = (job, ct) => { ct = ct || ctOf(job, 'c1'); return [
    `ลูกค้า: ${job.customer_name || '-'}`, `B/L: ${job.bl_no || '-'}`, `ท่านำเข้า: ${ct.pickup_location_text || '-'} | คืนตู้เปล่า: ${job.return_location_text || '-'}`,
    `เบอร์ตู้: ${ct.container_no || '-'} | เบอร์ซีล: ${ct.seal_no || '-'}`, `กำหนดส่ง: ${hlDMY(ct.factory_date)} | ${ct.factory_time ? T.fmtT(ct.factory_time) + ' น.' : '-'}`, '',
    `👤 คนขับ: ${ct.driver_name || '-'}`, `🚛 หัว/หาง: ${ct.license_plate || '-'} / ${ct.trailer_plate || '-'}`, `📞 เบอร์โทร: ${ct.driver_phone || '-'}`]; };
  function hlHeader(job, ct) { return `<div class="hl-hd">${hlLines(job, ct).map((l) => l ? `<div>${h(l)}</div>` : '<div class="hl-gap"></div>').join('')}</div>`; }
  const hlItemText = (t) => `• ⏰ ${bkk(t.event_at).time} น. ${t.title}`;
  const fIcon = (f) => /image/.test(f.mime_type || '') || /\.(jpe?g|png)$/i.test(f.file_name || '') ? '🖼' : '📄';
  // Timeline ของตู้ในระบบ (ครบทุกรายการ): เลข/สีตู้ → หัวข้องาน → ข้อมูล → Timeline (แยกวันที่) → Free Time (เฉพาะตู้ที่ปิดงานแล้ว)
  function hualakTimelineHtml(job, opt = {}) {
    if (!opt.ct && hlContainers(job).length > 1) return hlContainers(job).map((c) => hualakTimelineHtml(job, Object.assign({}, opt, { ct: c }))).join('');
    const ct = opt.ct || ctOf(job, 'c1'); const items = hlItems(job, ct); let out = '', lastDate = null;
    if (opt.header) out += `<div class="hl-ct" data-ctno="${ct.no}">${ctBadge(ct.no)}</div><div class="hl-title">🚛 อัปเดตสถานะงานหัวลาก</div>${hlHeader(job, ct)}`;
    items.forEach((t) => {
      const b = bkk(t.event_at);
      if (b.date !== lastDate) { out += `<div class="hl-date">📅 วันที่ ${hlDMY(b.date)}</div>`; lastDate = b.date; }
      const files = t.files || [];
      out += `<div class="hl-entry" data-hl="${t.id}"><div class="hl-it${opt.actions ? ' hl-ie' : ''}"${opt.actions ? ` data-hie="${t.id}" title="คลิกเพื่อแก้เวลา / ข้อความ"` : ''}>${h(hlItemText(t))}</div>${t.note ? `<div class="hl-note">หมายเหตุ: ${h(t.note)}</div>` : ''}
        ${files.length ? `<div class="hl-files"><div class="hl-fh">📎 ไฟล์แนบ</div>${files.map((f) => `<div class="hl-file" data-fid="${f.id}"><span class="hl-fn">${fIcon(f)} ${h(f.file_name)}</span><button type="button" class="btn btn-sm" data-hdl="${f.id}">⬇ ดาวน์โหลด</button></div>`).join('')}</div>` : ''}
        ${opt.actions ? `<div class="hl-acts"><button type="button" class="btn btn-sm btn-r" data-hdel="${t.id}">ลบ</button><button type="button" class="btn btn-sm" data-hat="${t.id}">📎 แนบไฟล์</button></div>` : ''}</div>`;
    });
    if (!items.length) out += '<div class="empty small">ยังไม่มีการอัปเดตสถานะ</div>';
    if (ctClosed(job, ct)) { const ft = freeTime(job, ct); const internal = opt.internal != null ? opt.internal : (T.canEdit() && !isNarrow());
      out += `<div class="hl-ftbox"><div class="hl-ft-h">📋 ลูกค้า — ใช้ UPDATE / COPY ลูกค้า</div><div class="hl-ft ${ft.state}" data-ft="${ft.state}">${h(ft.text)}</div>${opt.copy ? `<div class="hl-copy"><button type="button" class="btn btn-sm" data-hcopyft="${h(ct.key)}">📋 COPY UPDATE ลูกค้า</button></div>` : ''}</div>`;
      if (internal && ft.driver_text) out += `<div class="hl-drvbox"><div class="hl-ft-h">🚛 คนขับรถ — ข้อมูลภายในบริษัท</div><div class="hl-ft-drv" data-bill="${ft.driver.billable === null ? '' : ft.driver.billable ? '1' : '0'}">${h(ft.driver_text)}</div>${opt.actions && ft.close_id ? `<div class="hl-bill"><span class="small">💰 การเรียกเก็บค่าใช้จ่ายลูกค้า:</span><button type="button" class="btn btn-sm${ft.driver.billable === true ? ' btn-p' : ''}" data-hbill="1" data-tl="${ft.close_id}">เรียกเก็บลูกค้าได้</button><button type="button" class="btn btn-sm${ft.driver.billable === false ? ' btn-p' : ''}" data-hbill="0" data-tl="${ft.close_id}">เรียกเก็บลูกค้าไม่ได้</button></div>` : ''}</div>`; } // ก่อนปิดงาน: ไม่แสดง Free Time / ไม่เว้นพื้นที่
    if (opt.copy) out += hlContainers(job).length > 1 ? '<div class="hl-copy"><button type="button" class="btn btn-navy" data-hcopy>📋 COPY ตู้นี้</button><button type="button" class="btn btn-navy" data-hcopyall>📋 COPY รวมทุกตู้</button></div>' : '<div class="hl-copy"><button type="button" class="btn btn-navy" data-hcopy>📋 COPY TIMELINE</button></div>';
    return `<div class="hl-tl" data-ct="${ct.key}">${out}</div>`;
  }
  // ข้อความ COPY ลง LINE (ต่อตู้): เลข/สีตู้ → หัวข้อ → ข้อมูลตู้ + คนขับ → Timeline ทุกสถานะ (local186: ไม่จำกัดจำนวน · เก่า → ใหม่ · แยกวันที่จริง)
  const hlCopyBlock = (job, ct) => { const L = [ctBadge(ct.no), '', '🚛 อัปเดตสถานะงานหัวลาก', '', ...hlLines(job, ct)]; let lastDate = null;
    hlItems(job, ct).forEach((t) => { const b = bkk(t.event_at);
      if (b.date !== lastDate) { L.push(''); L.push(`📅 วันที่ ${hlDMY(b.date)}`); lastDate = b.date; }
      L.push(hlItemText(t)); if (t.note) L.push(`   หมายเหตุ: ${t.note}`); });
    return L; };
  // COPY ตู้นี้: + Free Time เฉพาะตู้ที่ปิดงานแล้ว (เดิม)
  function hualakCopyText(job, ct) {
    ct = ct || ctOf(job, 'c1'); const L = hlCopyBlock(job, ct);
    if (ctClosed(job, ct)) L.push('', freeTime(job, ct).text);
    return L.join('\n');
  }
  // COPY รวมทุกตู้: ทุกตู้เรียงตาม Container Sequence 1 → N · Timeline ทุกสถานะของแต่ละตู้ (ไม่มี = จบที่ข้อมูลตู้ ไม่สร้างสถานะปลอม)
  function hualakCopyAll(job) {
    const cs = hlContainers(job).slice().sort((a, b) => a.no - b.no);
    // local186: ทุกตู้ = รูปแบบเดียวกับ COPY ตู้นี้ (หัวข้อ + ข้อมูลครบ + Timeline ทุกสถานะ) · แยกตู้ด้วยบรรทัดว่าง · ไม่ปนข้อมูลตู้อื่น
    return cs.map((ct) => hlCopyBlock(job, ct).join('\n')).join('\n\n\n');
  }
  T.hualakCopyAll = hualakCopyAll;
  T.hualakCopyText = hualakCopyText;
  async function copyText(txt) {
    try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(txt); return true; } } catch (_) { }
    const ta = document.createElement('textarea'); ta.value = txt; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0'; document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (_) { ok = false; } ta.remove(); return ok;
  }
  const HL_ACCEPT = '.pdf,.jpg,.jpeg,.png,.xls,.xlsx,.doc,.docx';
  // ปิดงานได้เมื่อมีสถานะออกจากโรงงานของ "ตู้นั้น": ลงสินค้า (1) → 5 · บรรจุ (2) → 10 · ไม่มีสถานะรถถึง → ต้องมี 5 หรือ 10
  // ===== Guard กลางการปิดงาน — ทุกทางที่ทำให้ตู้ / JOB ปิด (บันทึก ✅ ปิดงาน · แก้ Timeline เป็น ✅ ปิดงาน · ปุ่ม 🏁 ปิดงาน หน้า JOB) เรียกฟังก์ชันนี้ =====
  // ต้องมีสถานะออกจากโรงงานของ "ตู้นั้น": ลงสินค้า (1) → 5 · บรรจุ (2) → 10 · ไม่มีสถานะรถถึง → ต้องมี 5 หรือ 10
  // opt.excludeId = รายการที่กำลังถูกแก้ (ไม่นับเป็นสถานะเดิม) · opt.requireBill = Desktop ต้องเลือก customer_billable (true / false) ก่อน
  function canCloseTransportJob(job, ct, opt = {}) {
    const items = hlItems(job, ct).filter((t) => t.id !== opt.excludeId); const arr = items.find((t) => FT_ARRIVE[t.title]);
    const exitOk = arr ? items.some((t) => t.title === FT_ARRIVE[arr.title]) : items.some((t) => FT_END.includes(t.title));
    if (!exitOk) return { ok: false, msg: HL_NOEXIT };
    if (opt.requireBill && typeof opt.billable !== 'boolean') return { ok: false, msg: HL_NOBILL };
    return { ok: true };
  }
  const hlExitOk = (job, ct) => canCloseTransportJob(job, ct).ok;
  const HL_NOEXIT = '⚠️ ยังปิดงานไม่ได้ — กรุณาอัปเดตสถานะ “ออกจากโรงงาน” ให้เรียบร้อยก่อนปิดงาน';
  const HL_NOBILL = '⚠️ ยังปิดงานไม่ได้ — กรุณาเลือก “เรียกเก็บลูกค้าได้ / ไม่ได้” ก่อนปิดงาน';
  // หน้าต่างยืนยันปิดงาน: สรุป Free Time (คำนวณใหม่จาก Timeline จริง) · Desktop สำนักงาน: เลือก "เรียกเก็บลูกค้าได้ / ไม่ได้" ก่อน (บังคับ)
  // คืนค่า: undefined = ยกเลิก · null = ปิดงานโดยไม่เลือก (มือถือ) · true / false = เรียกเก็บได้ / ไม่ได้
  const hlCloseDialog = (job, ct, label, askBill, extra = '') => new Promise((res) => {
    const cts = Array.isArray(ct) ? ct : [ct]; let done = false;
    const sum = cts.map((c) => { const ft = freeTime(job, c); return ft.end_id ? `<div class="hl-ft-h">📋 ลูกค้า${cts.length > 1 || hlContainers(job).length > 1 ? ` — ตู้ ${ctBadge(c.no)}` : ''}</div><div class="hl-ft hl-ft-pre ${ft.state}">${h(ft.text)}</div>` : ''; }).join('');
    const m = T.modal({ title: '✅ ปิดงาน', size: 's hl-close-m', body: `${extra}${sum}${askBill ? `<div class="hl-billq"><div class="b">💰 การเรียกเก็บค่าใช้จ่ายลูกค้า <span class="req">*</span></div><label class="hl-rb"><input type="radio" name="hlBill" value="1"> เรียกเก็บลูกค้าได้</label><label class="hl-rb"><input type="radio" name="hlBill" value="0"> เรียกเก็บลูกค้าไม่ได้</label><div class="xs muted">ใช้คำนวณค่ารอ / ค่าค้างคืนคนขับ (ข้อมูลภายใน · ไม่อยู่ใน COPY ลูกค้า)</div></div>` : ''}<div class="mt1">ยืนยัน <b>✅ ปิดงาน</b> ${label} ?</div><div class="small muted">ระบบจะบันทึกผู้ปิดงานและวันเวลาใน Audit</div>`,
      foot: '<button type="button" class="btn" data-close>ยกเลิก</button><button type="button" class="btn btn-navy" data-ok>ปิดงาน</button>', onClose: () => { if (!done) res(undefined); } });
    $('[data-ok]', m.el).onclick = () => { let v = null; if (askBill) { const r = $('input[name=hlBill]:checked', m.el); v = r ? r.value === '1' : null; }
      const bad = cts.map((c) => canCloseTransportJob(job, c, { requireBill: askBill, billable: v })).find((g) => !g.ok);
      if (bad) { T.toast(bad.msg, 'warn'); const q = $('.hl-billq', m.el); if (q && bad.msg === HL_NOBILL) q.classList.add('hl-need'); return; }
      done = true; m.close(); res(v); };
  });
  // ปิดตู้ผ่าน Flow Timeline เดียว (✅ ปิดงาน รายตู้ → Server ปิด JOB เมื่อครบทุกตู้) + บันทึก customer_billable ของแถวปิดงาน (RUN-19)
  const hlSaveBill = async (tlId, bill) => { if (typeof bill !== 'boolean' || !tlId) return; try { await T.auth('tnj_tl_billable_set', { p_timeline_id: tlId, p_billable: bill }, { silent: true }); } catch (eb) { T.toast('ปิดงานแล้ว แต่บันทึก “เรียกเก็บลูกค้า” ไม่สำเร็จ (ต้องรัน RUN-19) — เลือกใหม่ได้ในส่วนคนขับ', 'warn'); } };
  const stSel = (id, sel, excl = [], other = false) => `<select class="inp" id="${id}"><option value="">— เลือกสถานะ —</option>${HL_STATUS.map((s, i) => excl.includes(s) ? '' : `<option value="${h(s)}" ${s === sel ? 'selected' : ''}>${i + 1}. ${s === FT_NIGHT_ST ? '🌙 ' : ''}${h(s)}</option>`).join('')}${other ? `<option value="${HL_OTHER}" ${sel && !HL_STATUS.includes(sel) ? 'selected' : ''}>✏️ อื่นๆ / กรอกสถานะเอง</option>` : ''}</select>`;
  // ช่อง “กรอกสถานะเอง” แสดงเฉพาะเมื่อเลือก อื่นๆ · คืนค่าสถานะที่จะส่ง Server (null = ยังไม่กรอก)
  const stOther = (box, selId, inId) => { const s = $('#' + selId, box), f = $('#' + inId, box); if (!s || !f) return; const on = () => { const o = s.value === HL_OTHER; f.closest('.field').hidden = !o; const fm = s.closest('.hl-form'); if (fm) fm.classList.toggle('hl-other', o); }; s.addEventListener('change', on); on(); };
  // ===== สถานะกรอกเอง: รายการแนะนำ (สถานะมาตรฐาน + สถานะที่เคยเพิ่ม) · เก็บถาวรใน Supabase = Timeline จริง (is_custom_status · RUN-14) =====
  // รายการ "เคยเพิ่ม" อ่านจาก RPC tnj_tl_custom_statuses (RUN-21 · อ่านอย่างเดียว) — ยังไม่รัน RUN-21 = ใช้สถานะกรอกเองของ JOB ที่เปิดอยู่ + ที่เพิ่งบันทึก
  // กันซ้ำ: ตัดช่องว่างหัวท้าย + ช่องว่างซ้อน · ชื่อตรงกับสถานะมาตรฐาน → ใช้สถานะมาตรฐานเดิม (Logic Free Time / ปิดงาน เดิม) · ตรงกับที่เคยเพิ่ม → ใช้ชื่อเดิม
  const hlNorm = (v) => String(v == null ? '' : v).replace(/\s+/g, ' ').trim();
  const hlKey = (v) => hlNorm(v).toLowerCase();
  const HL_CUSTOM = []; let hlCustomRpc = true;
  const hlCustomAdd = (arr, front) => { const std = new Set(HL_STATUS.map(hlKey)); const seen = new Set(HL_CUSTOM.map(hlKey)); const add = [];
    (arr || []).forEach((x) => { const v = hlNorm(x).slice(0, 100); const k = hlKey(v); if (v && !std.has(k) && !seen.has(k)) { seen.add(k); add.push(v); } }); if (front) HL_CUSTOM.unshift(...add); else HL_CUSTOM.push(...add); };
  // รายการ ⭐ จาก Supabase = ข้อมูลหลัก (แทนที่ทั้งชุด) · ยังไม่ติดตั้ง RPC → ใช้สถานะกรอกเองของ JOB ที่เปิดอยู่แทน
  const hlCustomLoad = async (job) => {
    if (hlCustomRpc && T.canEdit()) { try { const d = await T.auth('tnj_tl_custom_statuses', {}, { silent: true }); HL_CUSTOM.length = 0; hlCustomAdd(Array.isArray(d) ? d : []); return; } catch (e) { if (T.isNotInstalled(e)) hlCustomRpc = false; } }
    if (job && !hlCustomRpc) hlCustomAdd((job.timeline || []).filter((t) => t.event_type === 'STATUS' && t.is_custom_status).map((t) => t.title));
  };
  let hlLibRpc = true; // RUN-24: tnj_tl_library_add / rename / remove
  const hlResolve = (txt) => { const v = hlNorm(txt); if (!v) return null; const k = hlKey(v); const std = HL_STATUS.find((x) => hlKey(x) === k); if (std) return std; const cu = HL_CUSTOM.find((x) => hlKey(x) === k); return 'CUSTOM:' + (cu || v); };
  const stValue = (box, selId, inId) => { const v = $('#' + selId, box).value; if (v !== HL_OTHER) return v; return hlResolve($('#' + inId, box).value); };
  // ➕ เพิ่มสถานะใหม่ / ✏️ แก้ไขสถานะ — บันทึกลงคลังถาวรทันที (ไม่ต้องบันทึก Timeline) · onDone(ชื่อใหม่ | null เมื่อลบ, ชื่อเดิม)
  const hlStModal = (mode, name, onDone) => {
    const edit = mode === 'edit';
    T.modal({ title: edit ? 'แก้ไขสถานะ' : 'เพิ่มสถานะใหม่', size: 's hl-st-m', body: `<div class="field"><label>ชื่อสถานะ <span class="req">*</span></label><input class="inp" id="hlStN" maxlength="100" value="${h(name || '')}" placeholder="พิมพ์ชื่อสถานะ" autocomplete="off"></div><div class="alert err hidden" id="hlStE"></div>`,
      foot: `<button class="btn btn-p" id="hlStOk">💾 ${edit ? 'บันทึกการแก้ไข' : 'บันทึกสถานะ'}</button><button class="btn" data-close>ยกเลิก</button>`,
      onOpen: (el, close) => {
        const inp = $('#hlStN', el), er = $('#hlStE', el); let busy = false;
        const err = (m) => { er.textContent = m || ''; er.classList.toggle('hidden', !m); };
        inp.addEventListener('input', () => err('')); inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); $('#hlStOk', el).click(); } }); setTimeout(() => { inp.focus(); inp.select(); }, 30);
        $('#hlStOk', el).onclick = async () => {
          if (busy) return; const v = hlNorm(inp.value); const k = hlKey(v);
          if (!v) return err('กรุณากรอกชื่อสถานะ'); if (HL_STATUS.some((x) => hlKey(x) === k)) return err('ชื่อนี้เป็นสถานะมาตรฐาน — เลือกจากรายการได้เลย');
          const dup = HL_CUSTOM.find((x) => hlKey(x) === k && (!edit || hlKey(x) !== hlKey(name)));
          if (dup && !edit) { close(); T.toast(`มีสถานะ “${dup}” อยู่แล้ว — เลือกให้แล้ว`, 'ok'); return onDone(dup); }
          if (dup) return err('ชื่อนี้มีอยู่แล้ว');
          busy = true;
          try {
            if (edit) { if (!hlLibRpc) throw new Error('TNJ_VALIDATION:ยังแก้ไขไม่ได้ (ต้องรัน RUN-24)'); await T.auth('tnj_tl_library_rename', { p_old: name, p_new: v }, { silent: true }); const i = HL_CUSTOM.findIndex((x) => hlKey(x) === hlKey(name)); if (i >= 0) HL_CUSTOM[i] = v; else HL_CUSTOM.unshift(v); close(); T.toast(`บันทึกการแก้ไขแล้ว · “${name}” → “${v}”`, 'ok'); }
            else { let saved = v, perm = true; if (hlLibRpc) { try { const r = await T.auth('tnj_tl_library_add', { p_name: v }, { silent: true }); saved = (r && r.name) || v; } catch (e) { if (!T.isNotInstalled(e)) throw e; hlLibRpc = false; perm = false; } } else perm = false;
              hlCustomAdd([saved], true); close(); T.toast(perm ? `บันทึกสถานะสำเร็จ · เพิ่มสถานะใหม่ “${saved}” แล้ว` : `เพิ่ม “${saved}” แล้ว — จะบันทึกถาวรเมื่อกด 💾 บันทึก Timeline (ยังไม่ได้รัน RUN-24)`, perm ? 'ok' : 'warn'); return onDone(saved); }
            onDone(v, name);
          } catch (e) { err(T.parseErr(e).text); } finally { busy = false; }
        };
      } });
  };
  // 🗑️ ยืนยันการลบสถานะ (ลบออกจากคลังเท่านั้น — ประวัติ Timeline เดิมยังคงอยู่)
  const hlStRemove = (name, onDone) => new Promise((res) => {
    const m = T.modal({ title: 'ยืนยันการลบสถานะ', size: 's hl-st-del', body: `<div class="hl-del"><div class="hl-del-ic">🗑️</div><div>ต้องการลบ “<b>${h(name)}</b>” ใช่หรือไม่?<div class="xs muted mt1">(สถานะจะไม่แสดงในรายการใหม่ แต่ประวัติ Timeline เดิมยังคงอยู่)</div></div></div>`,
      foot: '<button class="btn btn-r" data-ok>🗑️ ลบ</button><button class="btn" data-close>ยกเลิก</button>', onClose: () => res(false) });
    m.el.querySelector('[data-ok]').onclick = async () => {
      try { if (!hlLibRpc) throw new Error('TNJ_VALIDATION:ยังลบไม่ได้ (ต้องรัน RUN-24)'); await T.auth('tnj_tl_library_remove', { p_name: name }, { silent: true }); const i = HL_CUSTOM.findIndex((x) => hlKey(x) === hlKey(name)); if (i >= 0) HL_CUSTOM.splice(i, 1); m.el.remove(); T.toast(`ลบ “${name}” ออกจากรายการแล้ว`, 'ok'); onDone(null, name); res(true); }
      catch (e) { T.toast('ลบไม่สำเร็จ: ' + T.parseErr(e).text, 'err'); }
    };
  });
  // ช่อง “สถานะ” (OFFICE) = Dropdown ค้นหา/เลือก ช่องเดียว (Radio เลือกได้ 1 รายการ) · ➕ เพิ่มสถานะใหม่ (ติดบนสุด) · สถานะที่สร้างเองมี ✏️ / 🗑️
  // อัปเดตเฉพาะกล่องรายการ (ช่องพิมพ์ไม่ถูกสร้างใหม่ → ไม่เด้ง ไม่เสีย Focus ไม่ล้างข้อความ) · ค่าที่ส่ง Server = hlResolve(ข้อความในช่อง)
  const hlComboHtml = () => `<div class="hl-cb"><input class="inp" id="hlSQ" maxlength="100" placeholder="ค้นหา/เลือกสถานะ..." autocomplete="off" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="hlSug"><button type="button" class="hl-cb-x" id="hlSQx" title="ล้าง" aria-label="ล้าง" hidden>✕</button><button type="button" class="hl-cb-a" id="hlSQa" tabindex="-1" aria-label="แสดงรายการสถานะ">⌄</button><div class="hl-sug hidden" id="hlSug" role="listbox"><div class="hl-sug-s"><input class="inp" id="hlSQs" placeholder="🔍 ค้นหา/เลือกสถานะ..." autocomplete="off" aria-label="ค้นหาสถานะ"></div><div id="hlSugL"></div></div></div>`;
  function hlCombo(root) {
    const f = $('#hlSQ', root), box = $('#hlSug', root), list = $('#hlSugL', root), sq = $('#hlSQs', root), ar = $('#hlSQa', root), cl = $('#hlSQx', root); if (!f || !box || !list) return;
    let items = [], idx = -1, all = false, quiet = false; // quiet = กลับจากหน้าต่างเพิ่ม/แก้ไข → Focus ช่องโดยไม่เปิดรายการซ้ำ
    const sync = () => { if (cl) cl.hidden = !f.value; };
    const refocus = () => { if (f.isConnected) { quiet = true; f.focus(); quiet = false; } };
    const isOpen = () => !box.classList.contains('hidden');
    const close = () => { box.classList.add('hidden'); f.setAttribute('aria-expanded', 'false'); idx = -1; all = false; if (sq) sq.value = ''; };
    const inBox = (el) => el && (el === f || box.contains(el));
    const draw = () => {
      const sel = hlKey(f.value); const typedF = hlNorm(f.value); const qs = sq ? hlNorm(sq.value) : '';
      const typed = qs || typedF, q = hlKey(typed); const exactAny = q && (HL_STATUS.some((x) => hlKey(x) === q) || HL_CUSTOM.some((x) => hlKey(x) === q));
      const m = (x) => all || !q || (!qs && exactAny) || hlKey(x).includes(q); // เลือกไว้แล้ว / กดลูกศร → แสดงทั้งหมด
      const std = HL_STATUS.filter(m), cu = HL_CUSTOM.filter(m);
      const addTxt = q && !exactAny ? typed : '';
      items = [{ add: true, v: addTxt }].concat(std.map((v) => ({ v, std: true })), cu.map((v) => ({ v, cu: true })));
      if (idx >= items.length) idx = -1;
      const row = (x, k) => `<div class="hl-sug-it${x.cu ? ' hl-sug-cu' : ''}${k === idx ? ' on' : ''}${hlKey(x.v) === sel ? ' cur' : ''}" role="option" aria-selected="${hlKey(x.v) === sel}" data-i="${k}" data-v="${h(x.v)}"${x.std ? ' data-std' : ''}><span class="hl-rd" aria-hidden="true"></span><span class="hl-sug-t">${h(x.v)}</span>${x.cu ? `<span class="hl-sug-act"><button type="button" class="hl-sug-b" data-ed title="แก้ไข" aria-label="แก้ไข ${h(x.v)}">✏️</button><button type="button" class="hl-sug-b" data-del title="ลบ" aria-label="ลบ ${h(x.v)}">🗑️</button></span>` : ''}</div>`;
      list.innerHTML = `<div class="hl-sug-it hl-sug-add${idx === 0 ? ' on' : ''}" role="option" data-i="0" data-add="1">＋ เพิ่มสถานะใหม่${addTxt ? ` “${h(addTxt)}”` : ''}</div>` + items.slice(1).map((x, n) => row(x, n + 1)).join('') + (items.length === 1 ? '<div class="hl-sug-empty">ไม่พบสถานะ — กด ＋ เพิ่มสถานะใหม่</div>' : '');
      const was = isOpen(); box.classList.remove('hidden'); f.setAttribute('aria-expanded', 'true'); if (!was) list.scrollTop = 0; // เปิดใหม่ → เริ่มบนสุด (ขณะพิมพ์ไม่เลื่อนเอง)
    };
    const after = (nv, old) => { if (nv != null) { if (old == null || hlKey(f.value) === hlKey(old) || !f.value) f.value = nv; } else if (old != null && hlKey(f.value) === hlKey(old)) f.value = ''; sync(); refocus(); };
    const pick = (x) => { if (!x) return; if (x.add) { const t = x.v; close(); return hlStModal('add', t, (nv) => { if (nv) { f.value = nv; sync(); } refocus(); }); } const fromS = document.activeElement === sq; f.value = x.v; sync(); close(); if (fromS) refocus(); };
    list.addEventListener('mousedown', (e) => { e.preventDefault(); const it = e.target.closest('[data-i]'); if (!it) return; const x = items[Number(it.dataset.i)];
      if (e.target.closest('[data-ed]')) { close(); return hlStModal('edit', x.v, after); } if (e.target.closest('[data-del]')) { close(); return hlStRemove(x.v, after); } pick(x); });
    f.addEventListener('input', () => { idx = -1; all = false; if (sq) sq.value = ''; sync(); draw(); }); f.addEventListener('focus', () => { if (!quiet) draw(); }); f.addEventListener('click', () => { if (!isOpen()) draw(); });
    const blurClose = () => setTimeout(() => { if (!inBox(document.activeElement)) close(); }, 150);
    f.addEventListener('blur', blurClose);
    if (sq) { sq.addEventListener('input', () => { idx = -1; all = false; draw(); }); sq.addEventListener('blur', blurClose); sq.addEventListener('keydown', (e) => onKey(e)); }
    if (ar) { ar.addEventListener('mousedown', (e) => e.preventDefault()); ar.onclick = () => { if (isOpen()) close(); else { all = true; draw(); f.focus(); } }; }
    if (cl) { cl.addEventListener('mousedown', (e) => e.preventDefault()); cl.onclick = () => { f.value = ''; sync(); idx = -1; f.focus(); draw(); }; }
    const onKey = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!isOpen()) draw(); if (!items.length) return; idx = e.key === 'ArrowDown' ? (idx + 1) % items.length : (idx <= 0 ? items.length - 1 : idx - 1); draw(); const on = $('.hl-sug-it.on', list); if (on) on.scrollIntoView({ block: 'nearest' }); }
      else if (e.key === 'Enter') { e.preventDefault(); if (isOpen() && idx >= 0) pick(items[idx]); else close(); }
      else if (e.key === 'Escape' && isOpen()) { e.stopPropagation(); close(); } };
    f.addEventListener('keydown', onKey);
    sync();
  }
  async function hualakDialog(jobId, onDone) {
    let job; try { job = await hlLoadContainers(await T.auth('tnj_job_get', { p_job_id: jobId }, { silent: true })); } catch (e) { return T.err(e); }
    T.modal({ title: `อัปเดต Timeline — ${T.jobRef(job)}`, size: 'w hl-modal', noMask: true, body: '<div id="hlRoot"></div>', foot: '<div id="hlFoot" class="hl-foot"></div><button class="btn btn-lg" data-close>ปิด</button>',
      onOpen: (el) => hualakMount($('#hlRoot', el), job, onDone, { foot: $('#hlFoot', el) }) });
  }
  // Timeline งานหัวลาก — ใช้ร่วม Desktop (Modal) / Mobile Office / Mobile DRIVER: mo.mobile = หัว JOB แบบ Card + แนบไฟล์ตอนบันทึก · mo.driver = คนขับ (เพิ่มสถานะ JOB ตัวเอง, ไม่แก้/ลบ, ไม่ปิดงาน)
  function hualakMount(root, job, onDone, mo = {}) {
    const office = T.canEdit(); let pending = []; let sel = null; // sel = ตู้ที่เลือก (Container key: 'c1' = ตู้ 🔴 1 / Container ID)
    if (office && !mo.driver) hlCustomLoad(); // รายการสถานะที่เคยเพิ่ม (ทุก JOB · Supabase)
    {
      {
        const refresh = async (j2) => { job = await hlLoadContainers(j2 || await T.auth('tnj_job_get', { p_job_id: job.id }, { silent: true })); render(); onDone && onDone(); };
        const render = () => {
          const keep = {}; ['hlD', 'hlT', 'hlS', 'hlSQ', 'hlN'].forEach((k) => { const i = $('#' + k, root); if (i) keep[k] = i.value; });
          if (office && !mo.driver && !hlCustomRpc) hlCustomAdd((job.timeline || []).filter((t) => t.event_type === 'STATUS' && t.is_custom_status).map((t) => t.title)); // ยังไม่ติดตั้ง RUN-21/22 เท่านั้น
          const cs = hlContainers(job); if (!sel || !cs.some((c) => c.key === sel)) sel = (cs.find((c) => !ctClosed(job, c)) || cs[0]).key; const ct = ctOf(job, sel); const isClosed = ctClosed(job, ct);
          const canAdd = !isClosed && (mo.driver ? !['NEW', 'ASSIGNED', 'COMPLETED', 'CANCELLED'].includes(job.status) : office && !['COMPLETED', 'CANCELLED'].includes(job.status)); const canRow = !mo.driver && office && job.status !== 'CANCELLED'; const now = bkk(Date.now() + (T.server.offsetMs || 0));
          const ctSel = `<div class="hl-csel"><div class="field"><label>เลือกตู้</label><select class="inp" id="hlC">${cs.map((c) => `<option value="${h(c.key)}" ${c.key === sel ? 'selected' : ''}>${ctBadge(c.no)} | ${h(c.container_no || '-')}${ctClosed(job, c) ? ' (ปิดงานแล้ว)' : ''}</option>`).join('')}</select></div></div>`;
          root.innerHTML = `${ctSel}${mo.mobile ? hlMobileCard(job, ct) : ''}${canAdd ? `<div class="hl-form"><div class="field"><label>วันที่ <span class="req">*</span></label><input type="date" class="inp" id="hlD" value="${now.date}"></div><div class="field"><label>เวลา <span class="req">*</span></label><input type="time" class="inp" id="hlT" value="${now.time}"></div>
              <div class="field hl-fs"><label>สถานะ <span class="req">*</span></label>${mo.driver ? stSel('hlS', '', [HL_CLOSE], false) : hlComboHtml()}</div>
              ${mo.mobile ? '<div class="field hl-fn"><label>หมายเหตุ (ไม่บังคับ)</label><textarea class="inp" id="hlN" maxlength="500" rows="2"></textarea></div>' : ''}${mo.mobile ? `<div class="field hl-fn"><label>📎 แนบไฟล์ / รูปภาพ (เลือกได้หลายไฟล์)</label><div class="m-att"><label class="btn">📷 ถ่ายรูป<input type="file" id="hlCam" accept="image/*" capture="environment" hidden></label><label class="btn">📎 เลือกไฟล์<input type="file" id="hlFiles" multiple accept="${HL_ACCEPT}" hidden></label></div><div class="m-pick" id="hlPick">${pending.map((f) => `<span>📎 ${h(f.name)}</span>`).join('')}</div></div>` : ''}${mo.foot ? '' : `<div class="hl-fb"><button type="button" class="btn btn-p btn-lg" id="hlGo">${mo.mobile ? '💾 บันทึก TIMELINE' : 'บันทึก Timeline'}</button></div>`}</div>`
            : `<div class="alert info" id="hlInfo">${isClosed && job.status !== 'COMPLETED' && job.status !== 'CANCELLED' ? `ตู้ ${ctBadge(ct.no)} ปิดงานแล้ว — ดู Timeline / แก้ไข / ลบ / แนบไฟล์ ได้ · ตู้อื่นยังอัปเดตต่อได้` : mo.driver && ['NEW', 'ASSIGNED'].includes(job.status) ? 'กด ✅ รับทราบงาน ก่อน จึงอัปเดตสถานะได้' : job.status === 'CANCELLED' ? 'งานถูกยกเลิกแล้ว — ดูได้อย่างเดียว' : job.status === 'COMPLETED' ? 'งานปิดแล้ว — เพิ่มสถานะใหม่ไม่ได้ (แก้ไข / ลบ / แนบไฟล์ ของรายการเดิมได้)' : 'สิทธิ์ดูอย่างเดียว'}</div>`}
            <div id="hlTl">${hualakTimelineHtml(job, { ct, header: !mo.mobile, actions: canRow, copy: true, internal: !mo.mobile && !mo.driver && office })}</div>`;
          Object.keys(keep).forEach((k) => { const i = $('#' + k, root); if (i && keep[k] !== undefined) i.value = keep[k]; });
          // Desktop Modal: ปุ่ม บันทึก Timeline อยู่ Footer ซ้ายสุด (ปิด ขวาสุด) — แสดงเฉพาะเมื่อเพิ่มสถานะได้
          if (mo.foot) mo.foot.innerHTML = canAdd ? '<button type="button" class="btn btn-p btn-lg" id="hlGo">💾 บันทึก Timeline</button>' : '';
          if (!mo.driver) hlCombo(root);
          if (mo.mobile) $$('#hlTl .hl-ft, #hlTl .hl-ft-drv', root).forEach((ft) => { ft.innerHTML = h(ft.textContent).split(' | ').join('<br>'); });
          bind();
        };
        const bind = () => {
          const go = $('#hlGo', mo.foot || root); const ct = ctOf(job, sel);
          const cSel = $('#hlC', root); if (cSel) cSel.onchange = () => { sel = cSel.value; render(); };
          // Mobile: ✏️ แก้ไขข้อมูลงาน → ฟอร์มแก้ไข JOB เดิม (jobEditDialog) · บันทึกแล้วโหลด JOB + ตู้ใหม่ทันที (ตู้ที่เลือกคงเดิม)
          const je = mo.mobile && $('#mJobEdit', root); if (je) je.onclick = () => jobEditDialog(job.id, () => refresh(), { mobile: true, ct });
          if (mo.mobile) ['hlCam', 'hlFiles'].forEach((id) => { const inp = $('#' + id, root); if (!inp) return; inp.onchange = () => { const got = Array.from(inp.files || []); const bad = got.filter((f) => !/\.(pdf|jpe?g|png|xlsx?|docx?)$/i.test(f.name)); if (bad.length) T.toast('รองรับเฉพาะ PDF JPG JPEG PNG XLS XLSX DOC DOCX', 'warn'); pending = pending.concat(got.filter((f) => !bad.includes(f))); inp.value = ''; $('#hlPick', root).innerHTML = pending.map((f) => `<span>📎 ${h(f.name)}</span>`).join(''); }; });
          if (go) go.onclick = async () => {
            const d = $('#hlD', root).value, t = $('#hlT', root).value, s = mo.driver ? ($('#hlS', root) || {}).value : hlResolve(($('#hlSQ', root) || {}).value), nEl = $('#hlN', root), n = nEl ? nEl.value.trim() : '';
            if (!d || !t) return T.toast('กรุณาระบุวันที่และเวลา', 'warn'); if (!s) { const f = $('#hlSQ', root); if (f) f.focus(); return T.toast('กรุณาเลือกสถานะ', 'warn'); }
            const multi = hlContainers(job).length > 1;
            let bill = null; // ปิดงาน: ต้องมีสถานะออกจากโรงงาน (5 / 10) ของตู้นี้ · คำนวณใหม่จาก Timeline จริง แล้วแสดงสรุปก่อนยืนยัน
            if (s === HL_CLOSE) { const g = canCloseTransportJob(job, ct); if (!g.ok) { T.toast(g.msg, 'err'); return; } bill = await hlCloseDialog(job, ct, multi ? `เฉพาะตู้ <b>${ctBadge(ct.no)} | ${h(ct.container_no || '-')}</b> (${h(T.jobRef(job))})` : h(T.jobRef(job)), !mo.mobile && office); if (bill === undefined) return; }
            go.disabled = true;
            try { T.loading(true); const at = `${d}T${t}:00+07:00`;
              const r = ct.id ? await T.auth('tnj_container_status', { p_job_id: job.id, p_container_id: ct.id, p_event_at: at, p_status: s, p_note: n || null }, { silent: true }) : await T.auth('tnj_timeline_status', { p_job_id: job.id, p_event_at: at, p_status: s, p_note: n || null }, { silent: true });
              if (mo.mobile && pending.length) { const files = pending; pending = []; for (const f of files) await T.files.upload(job.id, await T.files.shrink(f), 'อื่น ๆ', r.timeline_id, null); }
              if (s === HL_CLOSE) await hlSaveBill(r.timeline_id, bill); // RUN-19
              const isNewSt = String(s).startsWith('CUSTOM:') && !HL_CUSTOM.some((x) => hlKey(x) === hlKey(s.slice(7)));
              if (String(s).startsWith('CUSTOM:')) { hlCustomAdd([s.slice(7)], true); hlCustomLoad(); } // สถานะใหม่ → อยู่ในรายการแนะนำทันที (ทุก JOB / ทุกตู้)
              T.toast(s === HL_CLOSE ? (multi ? `ปิดงานตู้ ${ctBadge(ct.no)} แล้ว${r.job && r.job.status === 'COMPLETED' ? ' · ทุกตู้ปิดครบ — ปิด JOB แล้ว' : ''}` : 'ปิดงานแล้ว') : (isNewSt ? `บันทึก Timeline แล้ว · เพิ่มสถานะใหม่ “${s.slice(7)}” เรียบร้อยแล้ว` : 'บันทึก Timeline แล้ว'), 'ok'); ['hlS', 'hlSQ'].forEach((k) => { const i = $('#' + k, root); if (i) i.value = ''; }); if (nEl) nEl.value = ''; await refresh(mo.mobile ? null : r.job);
            } catch (e) { T.err(e); } finally { T.loading(false); if (go.isConnected) go.disabled = false; }
          };
          $$('[data-hdl]', root).forEach((b) => b.onclick = () => { const f = job.files.find((x) => x.id === b.dataset.hdl); if (f) T.files.download(f); });
          const cp = $('[data-hcopy]', root); if (cp) cp.onclick = async () => { if (await copyText(hualakCopyText(job, ctOf(job, sel)))) T.toast('คัดลอก Timeline แล้ว ✓', 'ok'); else T.toast('คัดลอกไม่สำเร็จ', 'err'); };
          // 📋 COPY UPDATE ลูกค้า: เฉพาะสรุป Free Time / ค้างคืน ของตู้นี้ (ไม่มีข้อมูลคนขับ)
          $$('[data-hcopyft]', root).forEach((b) => b.onclick = async () => { const c = ctOf(job, b.dataset.hcopyft); if (await copyText(freeTime(job, c).text)) T.toast('คัดลอก UPDATE ลูกค้าแล้ว ✓', 'ok'); else T.toast('คัดลอกไม่สำเร็จ', 'err'); });
          // 💰 เรียกเก็บลูกค้าได้ / ไม่ได้ (หลังปิดงาน · เปลี่ยนได้) — บันทึกที่แถว ✅ ปิดงาน ของตู้ (RUN-19)
          $$('[data-hbill]', root).forEach((b) => b.onclick = async () => { try { T.loading(true); await T.auth('tnj_tl_billable_set', { p_timeline_id: b.dataset.tl, p_billable: b.dataset.hbill === '1' }, { silent: true }); T.toast('บันทึกการเรียกเก็บแล้ว', 'ok'); await refresh(); } catch (e) { T.err(e); } finally { T.loading(false); } });
          const ca = $('[data-hcopyall]', root); if (ca) ca.onclick = async () => { if (await copyText(hualakCopyAll(job))) T.toast(`คัดลอกรวม ${hlContainers(job).length} ตู้แล้ว ✓`, 'ok'); else T.toast('คัดลอกไม่สำเร็จ', 'err'); };
          // แก้ไข Timeline แบบ Inline: คลิกเวลา / ข้อความ → [เวลา] [ข้อความ] [บันทึก] [ยกเลิก] · Enter = บันทึก · Esc = ยกเลิก · ใช้ tnj_timeline_status_edit เดิม (วันที่ / หมายเหตุเดิมคงไว้)
          $$('[data-hie]', root).forEach((el) => el.onclick = () => {
            if (el.querySelector('input')) return; const t = job.timeline.find((x) => x.id === el.dataset.hie); if (!t) return; const bt = bkk(t.event_at);
            el.innerHTML = `<div class="hl-ied"><input type="time" class="inp hl-iet" aria-label="เวลา" value="${bt.time}"><input class="inp hl-iex" maxlength="100" aria-label="ข้อความสถานะ" value="${h(t.title)}"><button type="button" class="btn btn-sm btn-p" data-ies>บันทึก</button><button type="button" class="btn btn-sm" data-iec>ยกเลิก</button></div>`;
            const ti = $('.hl-iet', el), tx = $('.hl-iex', el); tx.focus();
            const cancel = () => render();
            const save = async () => { const tm = ti.value.trim(), s0 = tx.value.trim();
              if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(tm)) { T.toast('กรุณาระบุเวลา HH:mm ให้ถูกต้อง', 'warn'); return ti.focus(); }
              if (!s0) { T.toast('กรุณากรอกข้อความสถานะ', 'warn'); return tx.focus(); }
              if (tm === bt.time && s0 === t.title) return cancel();
              let bill = null; const toClose = s0 === HL_CLOSE && t.title !== HL_CLOSE;
              if (toClose) { const g = canCloseTransportJob(job, ct, { excludeId: t.id }); if (!g.ok) { T.toast(g.msg, 'err'); return; }
                bill = await hlCloseDialog(job, ct, h(T.jobRef(job)), !mo.mobile && office); if (bill === undefined) return; }
              // ตู้ที่ปิดแล้ว: ห้ามแก้สถานะออกจากโรงงานตัวสุดท้ายเป็นอย่างอื่น (กันปิดงานโดยไม่มี 5 / 10)
              if (!toClose && ctClosed(job, ct) && FT_END.includes(t.title) && !FT_END.includes(s0) && !canCloseTransportJob(job, ct, { excludeId: t.id }).ok) { T.toast('⚠️ ตู้นี้ปิดงานแล้ว — ต้องมีสถานะ “ออกจากโรงงาน” · ลบ ✅ ปิดงาน ก่อนจึงแก้ได้', 'err'); return; }
              try { T.loading(true); const r = await T.auth('tnj_timeline_status_edit', { p_timeline_id: t.id, p_event_at: `${bt.date}T${tm}:00+07:00`, p_status: HL_STATUS.includes(s0) ? s0 : 'CUSTOM:' + s0, p_note: t.note || null }, { silent: true }); if (toClose) await hlSaveBill(t.id, bill); T.toast('แก้ไข Timeline แล้ว', 'ok'); await refresh(toClose ? null : r.job); } catch (e) { T.err(e); } finally { T.loading(false); } };
            $('[data-ies]', el).onclick = (e) => { e.stopPropagation(); save(); }; $('[data-iec]', el).onclick = (e) => { e.stopPropagation(); cancel(); };
            el.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); save(); } else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); cancel(); } });
          });
          $$('[data-hdel]', root).forEach((b) => b.onclick = async () => {
            { const t0 = (job.timeline || []).find((x) => x.id === b.dataset.hdel); // ตู้ที่ปิดแล้ว: ห้ามลบสถานะออกจากโรงงานตัวสุดท้าย (ลบ ✅ ปิดงาน ก่อน)
              if (t0 && FT_END.includes(t0.title) && ctClosed(job, ct) && !canCloseTransportJob(job, ct, { excludeId: t0.id }).ok) { T.toast('⚠️ ตู้นี้ปิดงานแล้ว — ต้องมีสถานะ “ออกจากโรงงาน” · ลบ ✅ ปิดงาน ก่อนจึงลบได้', 'err'); return; } }
            if (!(await T.confirm('ลบ Timeline', 'ยืนยันลบ Timeline รายการนี้?', 'ยืนยันลบ', 'btn-r'))) return;
            try { T.loading(true); const r = await T.auth('tnj_timeline_status_delete', { p_timeline_id: b.dataset.hdel }, { silent: true }); T.toast('ลบ Timeline แล้ว', 'ok'); await refresh(r.job); } catch (e) { T.err(e); } finally { T.loading(false); }
          });
          $$('[data-hat]', root).forEach((b) => b.onclick = () => {
            const tid = b.dataset.hat;
            T.modal({ title: '📎 แนบไฟล์ (เลือกได้หลายไฟล์)', size: 's', body: `<div class="field"><label>ไฟล์ (PDF / JPG / JPEG / PNG / Excel / Word)</label><input type="file" class="inp" id="haF" multiple accept="${HL_ACCEPT}"></div><div class="field"><label>ประเภทเอกสาร</label><select class="inp" id="haT">${T.FILE_TYPES.map((x) => `<option ${x === 'อื่น ๆ' ? 'selected' : ''}>${h(x)}</option>`).join('')}</select></div>`,
              foot: '<button class="btn" data-close>ยกเลิก</button><button class="btn btn-p" id="haGo">อัปโหลด</button>',
              onOpen: (m, close) => { $('#haGo', m).onclick = async () => {
                const files = Array.from($('#haF', m).files || []); if (!files.length) return T.toast('กรุณาเลือกไฟล์', 'warn');
                const bad = files.filter((f) => !/\.(pdf|jpe?g|png|xlsx?|docx?)$/i.test(f.name)); if (bad.length) return T.toast('รองรับเฉพาะ PDF JPG JPEG PNG XLS XLSX DOC DOCX', 'warn');
                const ft = $('#haT', m).value; let n = 0;
                try { T.loading(true); for (const f of files) { await T.files.upload(job.id, await T.files.shrink(f), ft, tid, null); n++; } close(); T.toast(`แนบไฟล์แล้ว ${n} ไฟล์`, 'ok'); } catch (e) { T.err(e); } finally { T.loading(false); if (n) await refresh(); } }; } });
          });
        };
        if (job.containers) render(); else { root.innerHTML = '<div class="empty">กำลังโหลด...</div>'; hlLoadContainers(job).then(render).catch((e) => { T.err(e); job.containers = []; render(); }); }
      }
    }
  }
  T.hualakMount = hualakMount;

  /* ---------- MOBILE OFFICE (≤768px) — Bottom Navigation: เปิดงาน / Timeline / GPS / ข้อมูล (Desktop ไม่ใช้ส่วนนี้) ---------- */
  const telHref = (p) => 'tel:' + String(p || '').replace(/[^\d+]/g, '');
  function hlMobileCard(job, ct) {
    const kv = (k, v) => `<div class="m-kv"><span>${k}</span><b>${v}</b></div>`; ct = ct || ctOf(job, 'c1'); const its = hlItems(job, ct); const lastSt = its.length ? its[its.length - 1].title : (ct.id ? '-' : (job.tl_status || job.status_th || T.ST_TH[job.status] || '-'));
    job = Object.assign({}, job, { container_no: ct.container_no, seal_no: ct.seal_no, pickup_location_text: ct.pickup_location_text, factory_date: ct.factory_date, factory_time: ct.factory_time, driver_name: ct.driver_name, license_plate: ct.license_plate, trailer_plate: ct.trailer_plate, driver_phone: ct.driver_phone });
    return `<div class="m-card m-jobcard"><div class="m-jc-h"><b>🚛 ${h(T.jobRef(job))}</b> <span class="hl-ct-tag">${ctBadge(ct.no)}</span></div><div class="m-jc-st">สถานะล่าสุด: <span class="hl-st-tag">${h(lastSt)}</span></div>
      <div class="m-kvs">${kv('ลูกค้า', h(job.customer_name || '-'))}${kv('B/L', h(job.bl_no || '-'))}${kv('ท่านำเข้า', h(job.pickup_location_text || '-'))}${kv('คืนตู้เปล่า', h(job.return_location_text || '-'))}</div>
      <div class="m-kvs">${kv('เบอร์ตู้', h(job.container_no || '-'))}${kv('เบอร์ซีล', h(job.seal_no || '-'))}${kv('กำหนดส่ง', job.factory_date ? `${hlDMY(job.factory_date)}${job.factory_time ? ' ' + T.fmtT(job.factory_time) : ''}` : '-')}</div>
      <div class="m-kvs">${kv('คนขับ', h(job.driver_name || '-'))}${kv('หัว/หาง', `${h(job.license_plate || '-')} / ${h(job.trailer_plate || '-')}`)}${kv('เบอร์โทร', job.driver_phone ? `<a class="m-tel" href="${telHref(job.driver_phone)}">📞 ${h(job.driver_phone)}</a>` : '-')}</div>${T.canEdit() && !['COMPLETED', 'CANCELLED'].includes(job.status) ? '<div class="m-jc-edit"><button type="button" class="btn" id="mJobEdit">✏️ แก้ไขข้อมูลงาน</button></div>' : ''}</div>`;
  }
  // 🕒 Timeline: A) ค้นหา JOB  B) เปิด JOB (ใช้ hualakMount เดิม)
  async function pageMTimeline(page, id) {
    if (id) {
      page.innerHTML = `<div class="m-page"><a class="m-back" href="#/m-tl">‹ ค้นหา JOB</a><div id="mtRoot"><div class="empty">กำลังโหลด...</div></div></div>`;
      let job; try { job = await T.auth('tnj_job_get', { p_job_id: id }, { silent: true }); } catch (e) { $('#mtRoot').innerHTML = `<div class="empty">${h(T.parseErr(e).text)}</div>`; return; }
      if (!$('#mtRoot')) return; hualakMount($('#mtRoot'), job, null, { mobile: true }); return;
    }
    page.innerHTML = `<div class="m-page"><div class="m-search"><input class="inp" id="mtQ" placeholder="🔍 ค้นหา JOB / B/L / เบอร์ตู้ / ลูกค้า / คนขับ" autocomplete="off"></div><div id="mtList"><div class="empty">กำลังโหลด...</div></div></div>`;
    let all = [];
    const draw = () => {
      const box = $('#mtList'); if (!box) return; const q = $('#mtQ').value.trim().toLowerCase();
      const rows = all.filter((j) => j.status !== 'CANCELLED').filter((j) => !q || [j.job_no, j.bl_no, j.container_no, j.customer_name, j.driver_name, j.license_plate].some((v) => String(v || '').toLowerCase().includes(q)));
      box.innerHTML = rows.length ? rows.map((j) => `<a class="m-card m-jobitem" href="#/m-tl/${j.id}" data-mt="${j.id}"><div class="flex between"><b class="m-jn">${h(T.jobRef(j))}</b><span class="m-chev">›</span></div><div class="b">${h(j.customer_name || '-')}</div>
        <div class="small">B/L: ${h(j.bl_no || '-')} · เบอร์ตู้: ${h(j.container_no || '-')}</div><div class="small">คนขับ: ${h(j.driver_name || '-')}</div><div class="small">สถานะล่าสุด: <span class="hl-st-tag">${h(j.tl_status || j.status_th || '-')}</span></div></a>`).join('') : '<div class="empty">ไม่พบ JOB</div>';
    };
    $('#mtQ').addEventListener('input', T.debounce(draw, 120));
    try { let rows = [], pg = 1, total = 0; do { const d = await T.auth('tnj_job_list', { p: { page: pg, page_size: 500 } }, { silent: true }); rows = rows.concat(d.rows); total = d.total; pg++; } while (rows.length < total && pg < 200); all = rows; draw(); } catch (e) { T.err(e); }
  }
  // 📍 GPS: ข้อมูลเดิม tnj_live_vehicles + Master รถ (ไม่สร้างตำแหน่งเอง)
  async function pageMGps(page) {
    const lf = T.leaflet(); lf.catch(() => { }); await loadMasters(); // ดูอย่างเดียว: ใช้ Cache 60 วิ (หน้าจัดการข้อมูล/ฟอร์ม ยังโหลดใหม่ทุกครั้ง)
    page.innerHTML = `<div class="m-page"><div class="m-search"><input class="inp" id="mgQ" placeholder="🔍 ค้นหาทะเบียน / คนขับ" autocomplete="off"></div><div class="map m-map" id="mgMap"></div>
      <div class="m-sum" id="mgSum"></div><div class="flex between m-sec"><b>🚛 รถทั้งหมด</b><button type="button" class="btn btn-sm" id="mgRef">🔄 รีเฟรช</button></div><div id="mgList"></div></div>`;
    await lf; if (!$('#mgMap')) return; const map = mkMap($('#mgMap')); const layer = L.layerGroup().addTo(map); const mk = {}; let rows = [], fitted = false;
    const ST = { on: ['🟢', 'Online', 'green'], park: ['🟠', 'จอด', 'amber'], off: ['⚪', 'Offline', 'gray'] };
    const stOf = (lv) => { if (!lv || lv.lat == null || lv.gps_stale) return 'off'; return (Number(lv.speed || 0) * 3.6) >= 1 ? 'on' : 'park'; };
    const draw = () => {
      if (!$('#mgList')) return; const q = $('#mgQ').value.trim().toLowerCase();
      const vis = rows.filter((x) => !q || [x.plate, x.driver].some((v) => String(v || '').toLowerCase().includes(q)));
      const cnt = { on: 0, park: 0, off: 0 }; vis.forEach((x) => { cnt[x.st]++; });
      $('#mgSum').innerHTML = `<span class="m-chip all">ทั้งหมด ${vis.length}</span><span class="m-chip on">Online ${cnt.on}</span><span class="m-chip park">จอด ${cnt.park}</span><span class="m-chip off">Offline ${cnt.off}</span>`;
      $('#mgList').innerHTML = vis.map((x) => { const [ic, lb, cl] = ST[x.st]; const lv = x.live;
        return `<div class="m-card m-veh" data-plate="${h(x.plate)}"><div class="flex between"><b class="m-jn">🚛 ${h(x.plate)}</b><span class="badge ${cl}">${ic} ${lb}</span></div><div class="small">${h(x.driver || '-')}</div>
          ${x.st === 'off' && !(lv && lv.lat != null) ? '<div class="small muted">ไม่มีข้อมูล GPS ล่าสุด</div>' : `<div class="small">ความเร็ว: ${Math.round(Number(lv.speed || 0) * 3.6)} กม./ชม.</div><div class="small">ตำแหน่งล่าสุด: <a target="_blank" rel="noopener" href="https://www.google.com/maps?q=${lv.lat},${lv.lng}">${Number(lv.lat).toFixed(5)}, ${Number(lv.lng).toFixed(5)}</a></div><div class="small muted">อัปเดต: ${hlDMY(bkk(lv.last_gps_at).date)} ${bkk(lv.last_gps_at).time}${lv.job_id ? ` · ${h(lv.customer_name || '')}` : ''}</div><button type="button" class="btn btn-p btn-block m-see" data-see="${h(x.plate)}">ดูบนแผนที่</button>`}</div>`; }).join('') || '<div class="empty">ไม่พบรถ</div>';
      $$('[data-see]').forEach((b) => b.onclick = (e) => { e.stopPropagation(); focus(b.dataset.see); });
      $$('#mgList .m-veh').forEach((c) => c.onclick = () => focus(c.dataset.plate));
    };
    const focus = (plate) => { const m = mk[plate]; if (!m) { T.toast('ไม่มีตำแหน่ง GPS ของรถคันนี้', 'warn'); return; } map.setView(m.getLatLng(), 15); m.openPopup(); $('#mgMap').scrollIntoView({ block: 'start', behavior: 'smooth' }); };
    const load = async () => { try {
      const d = await T.auth('tnj_live_vehicles', {}, { silent: true }); if (!$('#mgList')) return; T.server.offsetMs = new Date(d.server_time).getTime() - Date.now();
      const live = d.vehicles || []; const drvOf = (vid) => (M.drivers.find((x) => x.default_vehicle_id === vid) || {}).full_name;
      rows = M.vehicles.map((v) => { const lv = live.find((x) => x.license_plate === v.license_plate); return { plate: v.license_plate, driver: (lv && lv.driver_name) || drvOf(v.id) || '', live: lv, st: stOf(lv) }; });
      live.filter((lv) => lv.license_plate && !rows.some((x) => x.plate === lv.license_plate)).forEach((lv) => rows.push({ plate: lv.license_plate, driver: lv.driver_name, live: lv, st: stOf(lv) }));
      layer.clearLayers(); Object.keys(mk).forEach((k) => delete mk[k]);
      rows.forEach((x) => { const lv = x.live; if (lv && lv.lat != null) mk[x.plate] = L.marker([lv.lat, lv.lng], { icon: truckIcon(lv.map_group, lv.gps_stale) }).bindPopup(vehPopup(lv)).addTo(layer); });
      const pts = Object.values(mk).map((m) => m.getLatLng()); if (!fitted && pts.length) { fitted = true; map.fitBounds(pts, { padding: [30, 30], maxZoom: 13 }); }
      draw();
    } catch (e) { T.err(e); } };
    $('#mgQ').addEventListener('input', T.debounce(draw, 120)); $('#mgRef').onclick = () => load();
    await load(); T.subscribe('tnj:gps', T.debounce(load, 1500)); T.every('mgps', 60000, load);
  }
  // 📋 ข้อมูล: ผู้ใช้จาก Session + ทะเบียนรถจาก Master (transport_vehicles + transport_drivers) · รูปคนขับ: SUPER_ADMIN/ADMIN เปลี่ยนได้
  async function pageMAcc(page) {
    await loadMasters(); // ดูอย่างเดียว: ใช้ Cache 60 วิ (หน้าจัดการข้อมูล/ฟอร์ม ยังโหลดใหม่ทุกครั้ง)
    const items = M.vehicles.map((v) => { const d = M.drivers.find((x) => x.default_vehicle_id === v.id) || null; return { v, d }; });
    page.innerHTML = `<div class="m-page"><div class="m-card m-user"><div class="m-avatar">👤</div><div><div class="m-uname">${h(T.session.full_name || T.session.username || '-')}</div><div class="m-urole">${h(T.session.role)}</div><div class="xs muted">${h(T.session.username || '')}</div></div></div>
      <div class="m-card m-menu"><button type="button" id="mLogout">🚪 ออกจากระบบ<span class="m-chev">›</span></button></div>
      <div class="m-sec"><b>🚛 ทะเบียนรถ</b> <span class="xs muted">(กดดูข้อมูลได้)</span></div>
      <div id="maList">${items.map(({ v, d }, i) => `<button type="button" class="m-card m-vrow" data-vi="${i}"><span class="m-vic">${d && d.photo_data ? `<img src="${h(d.photo_data)}" alt="">` : '🚛'}</span><span class="m-vtx"><b>${h(v.license_plate)}</b><span class="small muted">${h(d ? d.full_name : '— ไม่มีคนขับประจำ')}</span></span><span class="m-chev">›</span></button>`).join('') || '<div class="empty">ยังไม่มีข้อมูลรถ</div>'}</div></div>`;
    $('#mLogout').onclick = () => T.logout();
    const openSheet = (idx) => {
      const { v, d } = items[idx]; const name = d ? d.full_name : '-', phone = d ? d.phone || '' : ''; const canPhoto = T.isAdmin() && d;
      const txt = ['ข้อมูลคนขับ', name, `ทะเบียนหัว ${v.license_plate || '-'}`, `ทะเบียนหาง ${v.trailer_plate || '-'}`, `เบอร์ ${String(phone).replace(/[^\d+]/g, '') || '-'}`].join('\n');
      T.modal({ title: `🚛 ${v.license_plate}`, sheet: true, size: 'm-sheet', body: `<div class="m-drv"><div class="m-photo">${d && d.photo_data ? `<img src="${h(d.photo_data)}" alt="รูปคนขับ">` : '<span>👤</span>'}</div>${canPhoto ? '<label class="btn btn-sm m-photo-btn">📷 เปลี่ยนรูปคนขับ<input type="file" id="mdPhoto" accept="image/*" hidden></label>' : ''}
          <div class="m-kvs"><div class="m-kv"><span>ทะเบียนหัว</span><b>${h(v.license_plate || '-')}</b></div><div class="m-kv"><span>ทะเบียนหาง</span><b>${h(v.trailer_plate || '-')}</b></div></div>
          <div class="m-sec"><b>ข้อมูลคนขับ</b></div><div class="m-uname">${h(name)}</div><div class="small">🚛 ทะเบียนหัว: ${h(v.license_plate || '-')}</div><div class="small">🚛 ทะเบียนหาง: ${h(v.trailer_plate || '-')}</div><div class="small">📞 เบอร์โทร: ${phone ? `<a class="m-tel" href="${telHref(phone)}">${h(phone)}</a>` : '-'}</div></div>`,
        foot: `<button type="button" class="btn btn-p" id="mdCopy">📋 COPY ข้อมูลทั้งหมด</button>${phone ? `<a class="btn btn-g" id="mdCall" href="${telHref(phone)}">📞 โทร</a>` : ''}<button type="button" class="btn" data-close>ปิด</button>`,
        onOpen: (el, close) => { $('#mdCopy', el).onclick = async () => { if (await copyText(txt)) T.toast('คัดลอกข้อมูลคนขับแล้ว ✓', 'ok'); else T.toast('คัดลอกไม่สำเร็จ', 'err'); };
          const ph = $('#mdPhoto', el); if (ph) ph.onchange = async () => { const f = ph.files && ph.files[0]; if (!f) return; try { T.loading(true); const data = await photoDataUrl(f); await T.auth('tnj_driver_photo_set', { p_driver_id: d.id, p_photo: data }, { silent: true }); T.toast('บันทึกรูปคนขับแล้ว ✓', 'ok'); close(); await loadMasters(true); const it = items[idx]; it.d = M.drivers.find((x) => x.id === d.id) || it.d; openSheet(idx); } catch (e) { T.err(e); } finally { T.loading(false); } }; } });
    };
    $$('#maList [data-vi]').forEach((b) => b.onclick = () => openSheet(Number(b.dataset.vi)));
  }
  // รูปคนขับ: ย่อเป็น JPEG ไม่เกิน 320px (เก็บใน transport_drivers.photo_data)
  const photoDataUrl = (file) => new Promise((res, rej) => { const img = new Image(); const url = URL.createObjectURL(file); img.onload = () => { const k = Math.min(1, 320 / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(img.width * k)); c.height = Math.max(1, Math.round(img.height * k)); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg', 0.82)); }; img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('อ่านรูปไม่สำเร็จ')); }; img.src = url; });
  T.photoDataUrl = photoDataUrl;

  /* ---------- dashboard ---------- */
  async function pageDashboard(page, r) {
    const date = r.q.date || T.todayISO(); let stFilter = null;
    page.innerHTML = `<div class="page-head"><div class="flex"><h1>Dashboard</h1><input type="date" class="inp" id="dbDate" value="${date}" style="width:160px"></div><div class="flex"><a class="btn btn-p" href="#/jobs/new">+ สร้างงานขนส่ง</a></div></div>
      <div class="stats" id="stats">${CARDS.map(([k, l, ic]) => `<div class="stat" data-k="${k}"><div class="ic">${ic}</div><div class="l">${l}</div><div class="v" id="st_${k}">-</div></div>`).join('')}</div>
      <div id="lm"></div>
      <div class="card mt2"><div class="card-h"><h3>รายการงานวันนี้ <span class="muted small" id="tdCount"></span></h3><div class="flex"><input class="inp" id="tdQ" placeholder="ค้นหา..." style="width:180px"><a class="btn btn-sm btn-p" href="#/jobs?date=${date}">ดูทั้งหมด</a></div></div><div id="tdList"></div></div>`;
    $('#dbDate').onchange = (e) => T.go('dashboard?date=' + e.target.value);
    T.leaflet().then(() => { if ($('#lm')) liveMap($('#lm')); }).catch((e) => T.err(e)); // แผนที่โหลดแยก — ตัวเลข / รายการงานไม่ต้องรอ
    const loadCounts = async () => { try { const d = await T.auth('tnj_dashboard_counts', { p_date: date }, { silent: true }); CARDS.forEach(([k]) => { const el = $('#st_' + k); if (el) el.textContent = d[k]; }); const n = $('#bellN'); if (n) { n.textContent = d.problem_open; n.classList.toggle('hidden', !d.problem_open); } } catch (e) { console.warn(e); } };
    const loadList = async () => { try { const d = await T.auth('tnj_job_list', { p: { job_date: date, statuses: stFilter, q: $('#tdQ').value.trim(), page_size: 200 } }, { silent: true }); $('#tdCount').textContent = `(${d.total})`; $('#tdList').innerHTML = jobsTable(d.rows); bindJobRows($('#tdList'), loadList); } catch (e) { console.warn(e); } };
    $$('#stats .stat').forEach((c) => c.onclick = () => { const def = CARDS.find((x) => x[0] === c.dataset.k); const same = c.classList.contains('active'); $$('#stats .stat').forEach((x) => x.classList.remove('active')); if (same || !def[3]) { stFilter = null; } else { c.classList.add('active'); stFilter = def[3]; } loadList(); });
    $('#tdQ').oninput = T.debounce(loadList, 350);
    loadCounts(); loadList();
    const refresh = T.debounce(() => { loadCounts(); loadList(); }, 1200);
    T.subscribe('tnj:office', refresh); T.every('dash', 60000, refresh);
  }

  /* ---------- jobs list ---------- */
  // ค้นหาแยกรายหัว Column (กรองฝั่งหน้าเว็บจากรายการงานทั้งหมดที่ RPC tnj_job_list ส่งมา — ไม่แก้ DB/RPC)
  const JF_COLS = [['job_date', 'วันที่งาน', 'date'], ['customer', 'ลูกค้า', 'text'], ['bl', 'B/L', 'text'], ['container', 'เบอร์ตู้', 'text'], ['sched', 'กำหนดส่ง', 'date'], ['driver', 'คนขับ', 'text'], ['st', 'สถานะล่าสุด', 'status']];
  const jfInput = (k, label, type, val) => type === 'date' ? `<input type="date" class="inp jf-in" data-f="${k}" value="${h(val)}" aria-label="ค้นหา${h(label)}">`
    : type === 'status' ? `<select class="inp jf-in" data-f="${k}" aria-label="ค้นหา${h(label)}"><option value="">ทั้งหมด</option><optgroup label="สถานะ Timeline">${HL_STATUS.map((s) => `<option value="${h(s)}" ${s === val ? 'selected' : ''}>${h(s)}</option>`).join('')}</optgroup><optgroup label="สถานะงาน">${T.STATUS.filter((s) => s !== 'COMPLETED').map((s) => `<option value="${s}" ${s === val ? 'selected' : ''}>${h(T.ST_TH[s])}</option>`).join('')}</optgroup></select>`
    : `<input class="inp jf-in" data-f="${k}" value="${h(val)}" placeholder="ค้นหา${h(label)}" autocomplete="off">`;
  const jfMatch = (j, F) => {
    const has = (v, s) => !s || String(v == null ? '' : v).toLowerCase().includes(s.trim().toLowerCase());
    return has(j.customer_name, F.customer) && has(j.bl_no, F.bl) && has(j.container_no, F.container) && has(j.driver_name, F.driver)
      && (!F.job_date || String(j.job_date || '').slice(0, 10) === F.job_date) && (!F.sched || String(j.factory_date || '').slice(0, 10) === F.sched)
      && (!F.st || j.tl_status === F.st || j.status === F.st);
  };
  async function pageJobs(page, r) {
    let pre = T.auth('tnj_job_list', { p: Object.assign({}, r.q.q ? { q: r.q.q } : {}, { page: 1, page_size: 500 }) }, { silent: true }); pre.catch(() => { }); // หน้าแรกโหลดพร้อม Masters
    await loadMasters(); const q = r.q; let pageNo = Number(q.page || 1); const hl = q.hl || ''; let hlDone = false; const PS = 50;
    const F = { job_date: q.date || '', customer: q.customer || '', bl: '', container: '', sched: '', driver: '', st: q.status || '' };
    let all = [], mode = null;
    page.innerHTML = `<div class="page-head"><div class="flex flex-wrap"><a class="btn btn-p" href="#/jobs/new" id="jNew">+ เปิดงาน</a><button class="btn btn-g" id="jXls">📊 EXPORT EXCEL</button><button class="btn" id="jRefresh">🔄 รีเฟรช</button></div><div class="flex"><h1>🚚 งานขนส่ง</h1></div></div>
      <div class="card"><div id="jList"></div><div class="pager" id="jPager"></div></div>`;
    // JOB ที่ลบ (Soft Delete = ยกเลิกงาน) ไม่แสดงในรายการ · ยังดูได้เมื่อเลือกสถานะ “ยกเลิกงาน”
    const shown = () => all.filter((j) => j.status !== 'COMPLETED' && (j.status !== 'CANCELLED' || F.st === 'CANCELLED')); // ปิดงานแล้ว (COMPLETED) → ย้ายไป 📈 รายงานงานขนส่ง
    const filtered = () => shown().filter((j) => jfMatch(j, F));
    const frame = () => {
      mode = isNarrow() ? 'm' : 'd'; const clr = '<button type="button" class="btn btn-sm" id="jfClear">ล้างการค้นหา</button>';
      $('#jList').innerHTML = mode === 'd'
        ? `<div class="tbl-wrap"><table class="tbl jobs-tbl"><thead><tr>${JF_COLS.map(([, l]) => `<th>${l}</th>`).join('')}<th>จัดการ</th></tr><tr class="jf-filter">${JF_COLS.map(([k, l, t]) => `<th>${jfInput(k, l, t, F[k])}</th>`).join('')}<th>${clr}</th></tr></thead><tbody id="jBody"></tbody></table></div>`
        : `<div class="jf-m">${JF_COLS.map(([k, l, t]) => `<div class="field"><label>${l}</label>${jfInput(k, l, t, F[k])}</div>`).join('')}<div class="jf-m-clr">${clr}</div></div><div class="jc-list" id="jBody"></div>`;
      const on = T.debounce(() => { pageNo = 1; draw(); }, 120);
      $$('#jList [data-f]').forEach((i) => { const ev = () => { F[i.dataset.f] = i.value; on(); }; i.addEventListener('input', ev); i.addEventListener('change', ev); });
      $('#jfClear').onclick = () => { Object.keys(F).forEach((k) => { F[k] = ''; }); $$('#jList [data-f]').forEach((i) => { i.value = ''; }); if (q.q) { T.go('jobs'); return; } pageNo = 1; draw(); };
    };
    const draw = () => {
      if (!$('#jBody')) return; // page left
      const rows = filtered(); const pages = Math.max(1, Math.ceil(rows.length / PS)); pageNo = Math.min(Math.max(1, pageNo), pages);
      const vis = rows.slice((pageNo - 1) * PS, pageNo * PS); const body = $('#jBody');
      body.innerHTML = vis.length ? vis.map(mode === 'd' ? jobRowHtml : jobCardHtml).join('') : (mode === 'd' ? `<tr><td colspan="${JF_COLS.length + 1}" class="empty">ไม่พบงาน</td></tr>` : '<div class="empty">ไม่พบงาน</div>');
      bindJobRows(body, (x) => { if (x && x.deleted) { all = all.filter((j) => j.id !== x.deleted); draw(); } load(); }); // ลบงาน → แถว/จำนวน/หน้า อัปเดตทันที
      if (hl) { const row = $(`#jBody [data-job="${hl}"]`); if (row) { row.classList.add('hl-new'); if (!hlDone) { hlDone = true; row.scrollIntoView({ block: 'center' }); } } }
      $('#jPager').innerHTML = `<span class="muted small">ทั้งหมด ${rows.length} รายการ${rows.length !== shown().length ? ` (จาก ${shown().length})` : ''} · หน้า ${pageNo}/${pages}</span><button class="btn btn-sm" id="pgPrev" ${pageNo <= 1 ? 'disabled' : ''}>‹</button><button class="btn btn-sm" id="pgNext" ${pageNo >= pages ? 'disabled' : ''}>›</button>`;
      $('#pgPrev').onclick = () => { pageNo--; draw(); }; $('#pgNext').onclick = () => { pageNo++; draw(); };
    };
    const load = async () => { try {
      let rows = [], pg = 1, total = 0; const base = q.q ? { q: q.q } : {};
      do { const d = pg === 1 && pre ? await pre : await T.auth('tnj_job_list', { p: Object.assign({}, base, { page: pg, page_size: 500 }) }, { silent: true }); if (pg === 1) pre = null; rows = rows.concat(d.rows); total = d.total; pg++; } while (rows.length < total && pg < 200);
      if (!$('#jList')) return; all = rows; if (!$('#jBody') || mode !== (isNarrow() ? 'm' : 'd')) frame(); draw();
    } catch (e) { T.err(e); } };
    // ปุ่ม 📈 รายงาน / ⛽ รายงานไมล์-น้ำมัน ด้านบนถูกซ่อน (ซ้ำกับ Sidebar) — Function รายงานเดิมยังอยู่ครบ
    T.openReportModal = openReportModal;
    // 🔄 รีเฟรช: ใช้ตัวโหลดเดิม (load → tnj_job_list) · คง Filter / Search เดิม · ไม่ Reload Browser · ข้อมูลเดิมไม่หายถ้าโหลดไม่สำเร็จ
    $('#jRefresh').onclick = async () => { const b = $('#jRefresh'); if (b.disabled) return; b.disabled = true; b.textContent = '⏳ กำลังรีเฟรช...'; try { await load(); } finally { if (b.isConnected) { b.disabled = false; b.textContent = '🔄 รีเฟรช'; } } };
    $('#jXls').onclick = async () => { try { T.loading(true); await ensureXlsx();
      const rows = filtered();
      const rf = { include_cancelled: true, page: 0 };
      const rep = rows.length ? await T.auth('tnj_report_rows', { p: rf }, { silent: true }) : { rows: [] }; const mm = {}; rep.rows.forEach((x) => { mm[x.job_id] = x; });
      const N = (v) => (v != null && v !== '' ? Number(v) : '');
      const aoa = [['วันที่', 'B/L', 'Customer', 'Container No.', 'รถ', 'ทะเบียนรถ', 'คนขับ', 'ท่ารับตู้', 'โรงงาน', 'จุดคืนตู้', 'ไมล์ก่อน', 'ไมล์หลัง', 'ระยะทาง (กม.)', 'น้ำมัน (ลิตร)', 'ค่าน้ำมันรวม (บาท)', 'กม./ลิตร', 'Job Status', 'GPS ล่าสุด']]
        .concat(rows.map((j) => { const x = mm[j.id] || {}; return [j.job_date, j.bl_no, j.customer_name, j.container_no || '', j.vehicle_name || '', j.license_plate || '', j.driver_name || '', j.pickup_location_text || '', j.factory_location_text || '', j.return_location_text || '', N(x.start_mileage), N(x.end_mileage), N(x.total_distance), N(x.fuel_liters), N(x.fuel_amount), x.km_per_liter != null ? Number(x.km_per_liter) : '-', T.ST_TH[j.status] || j.status, j.last_gps_at ? T.fmtDT(j.last_gps_at) : '-']; }));
      const ws = XLSX.utils.aoa_to_sheet(aoa); ws['!cols'] = [10, 14, 14, 24, 14, 14, 12, 16, 20, 20, 20, 11, 11, 12, 12, 14, 9, 14, 16].map((w) => ({ wch: w }));
      const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'Jobs'); XLSX.writeFile(wb, `TransportNJ_Jobs_${F.job_date || ''}_${F.job_date || ''}.xlsx`); T.toast(`Export ${rows.length} งาน`, 'ok');
    } catch (e) { T.err(e); } finally { T.loading(false); } };
    load(); T.subscribe('tnj:office', T.debounce(load, 1500)); T.every('jobs', 60000, load);
  }

  /* ---------- job form (create / edit) ---------- */
  function locField(name, label, job, idKey, textKey, required) {
    const list = M.locations; const curId = job ? job[idKey] : ''; const curText = job ? job[textKey] : '';
    return `<div class="field"><label>${label}${required ? ' <span class="req">*</span>' : ''}</label><div class="flex"><input class="inp grow" name="${textKey}" list="dl_${name}" value="${h(curText || '')}" placeholder="เลือกจากรายการ หรือพิมพ์ชื่อสถานที่" data-loc="${name}" data-idkey="${idKey}"><input type="hidden" name="${idKey}" value="${h(curId || '')}"><button type="button" class="btn btn-icon" data-map="${name}" title="เปิด Google Maps">🗺</button></div><datalist id="dl_${name}">${list.map((l) => `<option value="${h(l.name)}">${h(l.location_type)} ${h(l.address || '')}</option>`).join('')}</datalist></div>`;
  }
  // ivCombo(input, items() → [{ v, html, s }], onPick, emptyText): พิมพ์บางส่วน (ไทย / อังกฤษ) → รายการใต้ช่อง · เมาส์ / ↑ ↓ / Enter / Esc
  const cbRow = (code, name, sub) => `<span class="cb-r"></span><b class="cb-c mono">${h(code || '-')}</b><span class="cb-n">${h(name || '')}${sub ? ` <span class="cb-m">${sub}</span>` : ''}</span>`;
  const custByName = (n) => M.customers.find((c) => String(c.name || '').trim().toLowerCase() === String(n || '').trim().toLowerCase());
  const cbCustItems = () => M.customers.filter((c) => c.is_active !== false).map((c) => ({ v: c.name, s: `${c.code || ''} ${c.name}`.toLowerCase(), html: cbRow(c.code, c.name) }));
  const cbCust = (inp) => ivCombo(inp, cbCustItems, null, 'ไม่พบรายชื่อใน ⚙️ ตั้งค่า → 👥 ข้อมูลลูกค้า');
  // <select> ลูกค้าเดิม (ตัวกรอง / ใบวางบิล) → ช่องค้นหาแบบเดียวกัน · <select> เดิมยังเป็นตัวเก็บค่า (Flow เดิมไม่เปลี่ยน)
  function cbSelect(sel, ph) {
    if (!sel || sel.dataset.cbs) return; sel.dataset.cbs = '1'; const inp = document.createElement('input'); inp.className = 'inp cb-sel'; inp.placeholder = ph || 'พิมพ์ค้นหา CODE / ชื่อลูกค้า'; inp.id = sel.id + 'Q';
    sel.insertAdjacentElement('beforebegin', inp); sel.style.display = 'none';
    const sync = () => { const o = sel.options[sel.selectedIndex]; inp.value = o && o.value ? o.textContent : ''; inp.disabled = sel.disabled; }; sel._cbSync = sync; sync();
    ivCombo(inp, () => [...sel.options].map((o) => { const c = o.value ? custByName(o.textContent) : null; return { v: o.value ? o.textContent : '', key: o.value, s: `${c && c.code ? c.code : ''} ${o.textContent}`.toLowerCase(), html: o.value ? cbRow(c && c.code, o.textContent) : `<span class="cb-r"></span><b class="cb-c">${h(o.textContent)}</b><span class="cb-n"></span>` }; }),
      (x) => { sel.value = x.key; sel.dispatchEvent(new Event('change', { bubbles: true })); sync(); }, 'ไม่พบรายชื่อ', true);
    inp.addEventListener('blur', () => setTimeout(sync, 160));
  }
  function ivCombo(inp, items, onPick, emptyText, allOnFocus) {
    if (!inp || inp.dataset.cb) return; inp.dataset.cb = '1'; inp.setAttribute('autocomplete', 'off'); let box = null, list = [], idx = -1, picking = false;
    const place = () => { if (!box) return; const r = inp.getBoundingClientRect(); const w = Math.min(Math.max(r.width, 300), window.innerWidth - 16); Object.assign(box.style, { left: Math.max(8, Math.min(r.left, window.innerWidth - w - 8)) + 'px', top: (r.bottom + 2) + 'px', width: w + 'px' }); };
    const onScroll = (e) => { if (box && !box.contains(e.target)) place(); }; // เลื่อนหน้า → ย้ายรายการตามช่อง (ไม่ปิด)
    const close = () => { if (box) { box.remove(); box = null; document.removeEventListener('scroll', onScroll, true); window.removeEventListener('resize', close); } idx = -1; };
    const pick = (x) => { inp.value = x.v; close(); picking = true; inp.dispatchEvent(new Event('input', { bubbles: true })); picking = false; onPick && onPick(x); };
    let showAll = false;
    const render = () => { if (inp.disabled || inp.readOnly) return; const q = showAll ? '' : inp.value.trim().toLowerCase(); list = items().filter((x) => !q || x.s.includes(q)).slice(0, 60);
      if (!box) { box = document.createElement('div'); box.className = 'cb-box'; document.body.appendChild(box); document.addEventListener('scroll', onScroll, true); window.addEventListener('resize', close);
        box.addEventListener('mousedown', (e) => { const it = e.target.closest('.cb-i'); e.preventDefault(); if (it) pick(list[+it.dataset.i]); }); }
      place();
      box.innerHTML = list.length ? list.map((x, i) => `<div class="cb-i${i === idx ? ' on' : ''}" data-i="${i}">${x.html}</div>`).join('') : `<div class="cb-none">${emptyText}</div>`;
      const on = box.querySelector('.cb-i.on'); if (on) on.scrollIntoView({ block: 'nearest' }); };
    inp.addEventListener('input', () => { if (picking) return; showAll = false; idx = -1; if (document.activeElement === inp) render(); });
    inp.addEventListener('focus', () => { showAll = !!allOnFocus || !inp.value.trim(); render(); if (allOnFocus) inp.select(); }); inp.addEventListener('blur', () => setTimeout(close, 120));
    inp.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!box) render(); if (!list.length) return; idx = e.key === 'ArrowDown' ? (idx + 1) % list.length : (idx <= 0 ? list.length : idx) - 1; render(); }
      else if (e.key === 'Enter' && box) { if (idx >= 0 && list[idx]) { e.preventDefault(); pick(list[idx]); } else if (list.length === 1) { e.preventDefault(); pick(list[0]); } } else if (e.key === 'Escape' && box) { e.preventDefault(); close(); } });
  }

  async function pageJobForm(page, job, mo) {
    await loadMasters(true); const isNew = !job; const v = (k, d = '') => h(job ? (job[k] == null ? '' : String(job[k]).slice(0, k.endsWith('_time') ? 5 : 2000)) : d);
    const vehOf = (d) => (d && d.default_vehicle_id ? M.vehicles.find((x) => x.id === d.default_vehicle_id) : null) || null;
    const drvLabel = (d) => { const x = vehOf(d); return `${d.full_name} | ${x ? x.license_plate : '-'} | ${x && x.trailer_plate ? x.trailer_plate : '-'} | ${d.phone || '-'}${d.active_job ? ' — กำลังทำงานอยู่' : ''}`; };
    const sizes = ["20'", "40'", "40'HC", "45'", 'LCL', 'อื่น ๆ'];
    // Mobile แก้ไขงาน: คนขับตู้ 1 เลือกได้ (ใช้ tnj_job_assign เดิม — ได้เฉพาะงาน NEW / ASSIGNED ตามกฎเดิม) + หมายเหตุ (job_note) · Desktop ไม่เปลี่ยน
    // แก้ไขงาน: คนขับตู้ 1 เลือกได้ทุก Row (NEW / ASSIGNED = tnj_job_assign เดิม · สถานะอื่น = tnj_job_driver_set RUN-17 ไม่เปลี่ยนสถานะงาน) · หมายเหตุ (job_note) เฉพาะ Mobile
    const mView = !!(mo && mo.view); const mEdit = !isNew && (!!(mo && mo.mobile) || mView); const mDrv = !isNew;
    // local201: ข้อมูลเพิ่มต่อตู้ (RUN-50 transport_job_extras · OFFICE เท่านั้น) — ประเภทรถ / HAWB / COST / เก็บราคาขาย · ใช้ data-cx (ไม่ส่งเข้า tnj_job_create / update / containers_save เดิม) · ไม่คำนวณ / ไม่ POST ไป ACCOUNTING
    // local203: ช่องตามประเภทรถ — 4 ล้อ / 6 ล้อ (.jx-t): JOB NJ / MASTER / เลขใบขน / HAWB / COST / เก็บราคาขาย · หัวลาก + ยังไม่เลือก (.jx-h = ช่องเดิม): เบอร์ตู้ / เบอร์ซีล / Size / คนขับ
    // ช่องที่ซ่อน: ค่าในหน้าจอคงไว้ (สลับกลับได้) แต่ไม่บันทึก — ส่งค่าเดิมจาก Server (data-orig) / ไม่ส่ง key ข้อมูลเพิ่ม (RUN-51 คงค่าเดิม)
    const JX_VT = ['4 ล้อ', '6 ล้อ', 'หัวลาก']; const JX_TRK = ['4 ล้อ', '6 ล้อ']; const JX_TK = ['job_nj', 'master_no', 'decl_no', 'hawb', 'cost', 'sell_price']; const JX_HK = ['container_no', 'seal_no', 'container_size', 'driver_id', 'factory_time'];
    const gl = (t) => `<label class="jf-gl">${t}</label>`;
    const jxTxt = (k, label, lbl) => `<div class="field jx-t">${lbl ? `<label>${label}</label>` : gl(label)}<input class="inp" data-cx="${k}" maxlength="100" placeholder="${label}" aria-label="${label}"></div>`;
    const jxVt = (c, lbl) => `<div class="field jf-vt">${lbl ? '<label>ประเภทรถ</label>' : gl('ประเภทรถ')}<select class="inp" data-cx="vehicle_type" aria-label="ประเภทรถ"><option value="">— เลือก —</option>${JX_VT.map((x) => `<option>${x}</option>`).join('')}</select></div>`;
    const jxHawb = (c, lbl) => `<div class="field jx-t">${lbl ? '<label>HAWB</label>' : gl('HAWB')}<input class="inp" data-cx="hawb" maxlength="100" placeholder="HAWB" aria-label="HAWB"></div>`;
    const jxMoney = (k, label, lbl) => `<div class="field jf-money jx-t">${lbl ? `<label>${label}<small class="jf-u"> (บาท)</small></label>` : `<label class="jf-gl">${label}<small class="jf-u"> (บาท)</small></label>`}<div class="jf-baht"><input class="inp" data-cx="${k}" inputmode="decimal" placeholder="0.00" aria-label="${label} (บาท)"><span>บาท</span></div></div>`;
    page.innerHTML = `${mo ? '' : `<div class="page-head jf-head"><h1>${isNew ? '+ เปิดงานใหม่' : 'แก้ไขงาน — ' + h(T.jobRef(job))}</h1></div>`}<form id="jobForm" class="card card-b jf-form" autocomplete="off">
      <div class="jf-mode" id="jfMode"><span class="jf-mode-l">MODE:</span>${['IMPORT', 'EXPORT', 'AIR'].map((x) => `<label class="jf-mck"><input type="checkbox" data-mode value="${x}" ${job && (job.job_mode || []).includes(x) ? 'checked' : ''}> ${x}</label>`).join('')}</div>
      <div class="jf-row r4"><div class="field"><label>วันที่งาน</label><input type="date" class="inp" name="job_date" value="${v('job_date', T.todayISO())}" ${isNew ? '' : 'disabled'}></div>
        <div class="field"><label>ลูกค้า <span class="req">*</span></label><input class="inp" name="customer_name" value="${v('customer_name')}" required placeholder="พิมพ์ค้นหา CODE / ชื่อลูกค้า" autocomplete="off"><datalist id="dlCust2">${M.customers.map((c) => `<option value="${h(c.name)}">${h(c.code || '')}</option>`).join('')}</datalist></div>
        <div class="field jf-bplace"><label>ชื่อสถานที่วางบิล</label><input class="inp" name="billing_place" maxlength="300" value="${v('billing_place')}" placeholder="พิมพ์ค้นหา CODE / ชื่อ (ไม่บังคับ)" autocomplete="off"></div>
        <div class="field"><label>B/L, BOOKING <span class="req">*</span></label><input class="inp" name="bl_no" value="${v('bl_no')}" required></div><div class="field jf-cnt"><label>จำนวนตู้ <span class="req">*</span></label><input type="number" class="inp" id="jfCnt" min="1" max="50" step="1" inputmode="numeric" value="1" aria-label="จำนวนตู้"></div>${locField('return', 'รับ/คืนตู้เปล่า', job, 'return_location_id', 'return_location_text', true)}</div>
      <div class="jf-ctscroll"><div class="jf-ctrow jf-ct1row" id="jfCt1"><div class="field jf-ctno"><label>ลำดับ</label><b class="jf-seq">1</b></div>${jxVt(null, true)}<div class="field jx-h jx-ct"><label>เบอร์ตู้</label><input class="inp" name="container_no" value="${v('container_no')}"></div><div class="field jx-h"><label>เบอร์ซีล</label><input class="inp" name="seal_no" value="${v('seal_no')}"></div>
        <div class="field jx-h"><label>Size</label><select class="inp" name="container_size"><option value="">-</option>${sizes.map((s) => `<option ${job && job.container_size === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>${jxTxt('job_nj', 'JOB NJ', true)}${jxTxt('master_no', 'MASTER', true)}${jxTxt('decl_no', 'เลขใบขน', true)}${jxHawb(null, true)}
        ${locField('pickup', 'ท่านำเข้า', job, 'pickup_location_id', 'pickup_location_text', true).replace('<div class="field">', '<div class="field jf-ctpk">').replace('placeholder="เลือกจากรายการ หรือพิมพ์ชื่อสถานที่"', 'placeholder="ท่านำเข้า"')}
        <div class="field"><label>วันที่ส่ง</label><input type="date" class="inp" name="factory_date" aria-label="วันที่ส่ง ตู้ 1" value="${v('factory_date')}"></div><div class="field jx-tm"><label>เวลา</label><input type="time" class="inp" name="factory_time" aria-label="เวลา ตู้ 1" value="${v('factory_time')}"></div>
        ${isNew || mDrv ? `<div class="field jf-ctdrv jx-h"><label>คนขับ</label><select class="inp" name="driver_id" id="jfDrv">${opts(!isNew && job.driver_id && !M.drivers.some((x) => x.id === job.driver_id) ? M.drivers.concat([{ id: job.driver_id, full_name: job.driver_name || '-', phone: job.driver_phone }]) : M.drivers, 'id', drvLabel, isNew ? '' : job.driver_id || '', '— ยังไม่เลือกคนขับ —')}</select></div>` : `<div class="field jf-ctdrv jx-h"><label>คนขับ</label><input class="inp ro" readonly tabindex="-1" value="${h([job.driver_name, job.license_plate, job.trailer_plate, job.driver_phone].map((x) => x || '-').join(' | '))}" title="เปลี่ยนรถ/คนขับได้ที่ปุ่ม &quot;สั่งงาน&quot; ในหน้ารายละเอียด (ก่อนคนขับรับงาน)"></div>`}${jxMoney('cost', 'COST', true)}${jxMoney('sell_price', 'เก็บราคาขาย', true)}<div class="jf-ctx">${mView ? '' : '<button type="button" class="btn btn-sm" data-ct-rm data-c1>🗑 ลบ</button>'}</div></div>
      <div class="jf-drvhide" hidden><input class="inp ro" id="jfName" readonly tabindex="-1" value="${v('driver_name')}"><input class="inp ro" id="jfHead" readonly tabindex="-1" value="${v('license_plate')}"><input class="inp ro" id="jfTail" readonly tabindex="-1" value="${v('trailer_plate')}"><input class="inp ro" id="jfPhone" readonly tabindex="-1" value="${v('driver_phone')}"></div>
      <div class="jf-cts" id="jfCts"></div></div><div class="jf-ctadd" ${mView ? 'hidden' : ''}><button type="button" class="btn" id="jfAddCt">+ เพิ่มตู้</button><span class="xs muted">1 JOB เพิ่มได้หลายรายการ · ช่องตามประเภทรถ — 4 ล้อ / 6 ล้อ: JOB NJ / MASTER / เลขใบขน / HAWB / ท่านำเข้า / วันที่ส่ง / เวลา / COST / เก็บราคาขาย · หัวลาก: เบอร์ตู้ / เบอร์ซีล / Size / ท่านำเข้า / วันที่ส่ง / เวลา / คนขับ</span></div>
      <div class="jf-row r1"><div class="field"><label>ที่อยู่ออกใบเสร็จ</label><textarea class="inp" name="billing_address" rows="2">${v('billing_address')}</textarea></div></div>
      ${mEdit ? `<div class="jf-row r1"><div class="field"><label>หมายเหตุ</label><textarea class="inp" name="job_note" rows="2" maxlength="1000">${v('job_note')}</textarea></div></div>` : ''}
      ${isNew || mView ? '' : '<div class="jf-row r1"><div class="field"><label>เหตุผลที่แก้ไข (บันทึกลง Timeline)</label><input class="inp" name="edit_note"></div></div>'}
      ${mo ? '' : `<div class="jf-btns"><button type="submit" class="btn btn-p btn-lg" id="jfSave">${isNew ? 'บันทึกเปิดงาน' : 'บันทึกการแก้ไข'}</button><a class="btn btn-lg" id="jfCancel" href="${isNew ? '#/jobs' : '#/jobs/' + job.id}">ยกเลิก</a></div>`}</form>`;
    if (mo && mo.closed) $$('#jobForm input, #jobForm select, #jobForm textarea, #jobForm button', page).forEach((x) => { x.disabled = true; });
    // location id sync + map
    $$('[data-loc]', page).forEach((inp) => { const hid = inp.parentElement.querySelector('input[type=hidden]'); const sync = () => { const l = M.locations.find((x) => x.name === inp.value.trim()); hid.value = l ? l.id : ''; }; inp.addEventListener('input', sync); inp.addEventListener('change', sync); });
    $$('[data-map]', page).forEach((b) => b.onclick = () => { const inp = $(`[data-loc="${b.dataset.map}"]`, page); const l = M.locations.find((x) => x.name === inp.value.trim()); window.open(T.mapsUrl(l, inp.value.trim()), '_blank'); });
    // ---- + เพิ่มตู้ (ตู้ลำดับ 2+) ----
    let extras = []; if (!isNew) { try { extras = (await hlLoadContainers({ id: job.id, timeline: [] })).containers || []; } catch (_) { extras = []; } }
    const ctNo = () => $$('#jfCts .jf-ct', page).length + 2; // ลำดับในฟอร์ม = เลขธรรมดา 1, 2, 3… (Re-number เมื่อเอาออก)
    const renum = () => $$('#jfCts .jf-ct', page).forEach((r, i) => { r.querySelector('.jf-seq').textContent = String(i + 2); });
    // 1 ตู้ = 1 แถว: ลำดับ | เบอร์ตู้ | เบอร์ซีล | Size | ท่านำเข้า | วันที่ส่ง | เวลา | คนขับ (ชื่อ | หัว | หาง | เบอร์โทร) | ✕ เอาออก
    const ctRow = (c, no) => `<div class="jf-ctrow jf-ct" ${c ? `data-ct-id="${h(c.id)}"` : 'data-new="1"'}><div class="jf-ctno">${gl('ลำดับ')}<b class="jf-seq">${no}</b></div>${jxVt(c)}
        <div class="field jx-h jx-ct">${gl('เบอร์ตู้')}<input class="inp" data-ck="container_no" placeholder="เบอร์ตู้" aria-label="เบอร์ตู้" value="${h(c ? c.container_no || '' : '')}"></div><div class="field jx-h">${gl('เบอร์ซีล')}<input class="inp" data-ck="seal_no" placeholder="เบอร์ซีล" aria-label="เบอร์ซีล" value="${h(c ? c.seal_no || '' : '')}"></div>
        <div class="field jx-h">${gl('Size')}<select class="inp" data-ck="container_size" aria-label="Container Size"><option value="">-</option>${sizes.map((x) => `<option ${c && c.container_size === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div>${jxTxt('job_nj', 'JOB NJ')}${jxTxt('master_no', 'MASTER')}${jxTxt('decl_no', 'เลขใบขน')}${jxHawb(c)}
        <div class="field jf-ctpk">${gl('ท่านำเข้า <span class="req">*</span>')}<input class="inp" data-ck="pickup_location_text" list="dl_pickup" placeholder="ท่านำเข้า *" aria-label="ท่านำเข้า" value="${h(c ? c.pickup_location_text || (job && job.pickup_location_text) || '' : '')}"></div>
        <div class="field">${gl('วันที่ส่ง')}<input type="date" class="inp" data-ck="factory_date" aria-label="วันที่ส่ง" title="วันที่ส่ง" value="${h(c && c.factory_date ? String(c.factory_date).slice(0, 10) : '')}"></div><div class="field jx-tm">${gl('เวลา')}<input type="time" class="inp" data-ck="factory_time" aria-label="เวลา" title="เวลา" value="${h(c && c.factory_time ? String(c.factory_time).slice(0, 5) : '')}"></div>
        <div class="field jf-ctdrv jx-h">${gl('คนขับ')}<select class="inp" data-ck="driver_id" aria-label="คนขับ">${opts(c && c.driver_id && !M.drivers.some((x) => x.id === c.driver_id) ? M.drivers.concat([{ id: c.driver_id, full_name: c.driver_name || '-' }]) : M.drivers, 'id', drvLabel, c ? c.driver_id : '', '— คนขับ (ชื่อ | หัว | หาง | เบอร์โทร) —')}</select></div>${jxMoney('cost', 'COST')}${jxMoney('sell_price', 'เก็บราคาขาย')}
        <div class="jf-ctx">${mView ? '' : '<button type="button" class="btn btn-sm" data-ct-rm>🗑 ลบ</button>'}</div></div>`;
    const ctBox = $('#jfCts', page); ctBox.innerHTML = extras.map((c, i) => ctRow(c, i + 2)).join('');
    $$('#jfCt1 [name], #jfCts [data-ck]', page).forEach((x) => { x.dataset.orig = x.value; }); // ค่าเดิมก่อนแก้ไข (ใช้เมื่อช่องถูกซ่อนตามประเภทรถ)
    const jxG = (r) => JX_TRK.includes(((r && r.querySelector('[data-cx=vehicle_type]')) || {}).value) ? 'trk' : 'hl';
    const jxOrig = (x) => (x && x.dataset.orig) || '';
    const jxFmt = (v) => { const t = String(v == null ? '' : v).replace(/,/g, '').trim(); if (t === '' || !/^\d+(\.\d{1,2})?$/.test(t)) return String(v == null ? '' : v).trim(); return Number(t).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
    const jxSet = (row, x) => { $$('[data-cx]', row).forEach((el) => { const val = x ? x[el.dataset.cx] : null; el.value = val == null ? '' : (el.dataset.cx === 'cost' || el.dataset.cx === 'sell_price' ? jxFmt(val) : String(val)); }); };
    const jxSeen = new Set(); let jxOk = true; // jxSeen = ตู้ที่มีข้อมูลเพิ่มบน Server (ล้างค่าได้)
    if (!isNew) { try { const xr = await T.auth('tnj_job_extra_get', { p_job_id: job.id }, { silent: true }); (xr.rows || []).forEach((x) => { const row = x.container_id ? $(`#jfCts .jf-ct[data-ct-id="${x.container_id}"]`, page) : $('#jfCt1', page); if (row) { jxSet(row, x); jxSeen.add(x.container_id || 'c1'); } }); }
      catch (e) { jxOk = false; if (!/PGRST202|Could not find the function/.test(String((e && e.message) || e))) T.err(e); } }
    page.addEventListener('focusout', (e) => { const el = e.target; if (el && el.dataset && (el.dataset.cx === 'cost' || el.dataset.cx === 'sell_price')) el.value = jxFmt(el.value); });
    // ---- 🗑 ลบ ได้ทุกแถว (รวมลำดับ 1) · จำนวนตู้ = จำนวนแถวจริงเสมอ · ตัวตนของตู้ = Container ID (เลขลำดับเป็นแค่ลำดับแสดงผล) ----
    const ct1 = $('#jfCt1', page); const cntIn = $('#jfCnt', page);
    const allRows = () => [ct1, ...$$('#jfCts .jf-ct', page)];
    const jxLayout = () => { let prev = null; allRows().forEach((r, i) => { const g = jxG(r); r.dataset.g = g; const head = i > 0 && g !== prev; r.classList.toggle('jf-lbl', head); r.classList.toggle('jf-gsep', head); prev = g; }); };
    page.addEventListener('change', (e) => { if (e.target && e.target.dataset && e.target.dataset.cx === 'vehicle_type') jxLayout(); });
    const cntSync = () => { jxLayout(); const n = allRows().length; cntIn.value = String(n); $$('[data-ct-rm]', page).forEach((b) => { b.disabled = n <= 1 || !!(mo && mo.closed); b.title = n <= 1 ? 'JOB ต้องมีอย่างน้อย 1 ตู้' : ''; }); };
    const C1F = { container_no: '[name=container_no]', seal_no: '[name=seal_no]', container_size: '[name=container_size]', pickup_location_text: '[name=pickup_location_text]', factory_date: '[name=factory_date]', factory_time: '[name=factory_time]', driver_id: '#jfDrv' };
    const rowHasData = (r) => r === ct1 ? Object.values(C1F).some((q) => { const x = $(q, ct1); return x && x.value.trim() && !(q === '[name=pickup_location_text]' && !isNew); }) : $$('[data-ck]', r).some((x) => x.value.trim());
    // ตู้ลำดับ 2 (แถวแรกใน #jfCts) ขึ้นมาเป็นลำดับ 1: ย้ายค่า "ทั้งชุด" ของตู้นั้นลงช่องตู้ 1 แล้วเอาแถวเดิมออก (ข้อมูลไม่สลับกับตู้อื่น)
    const liftToC1 = (row) => { Object.entries(C1F).forEach(([k, q]) => { const dst = $(q, ct1); const src = row.querySelector(`[data-ck=${k}]`); if (dst && src) { dst.value = src.value; dst.dataset.orig = jxOrig(src); dst.dispatchEvent(new Event('input', { bubbles: true })); dst.dispatchEvent(new Event('change', { bubbles: true })); } }); $$('[data-cx]', row).forEach((src) => { const dst = $(`[data-cx=${src.dataset.cx}]`, ct1); if (dst) dst.value = src.value; }); row.remove(); };
    const rmLbl = (r) => { const cn = jxG(r) === 'trk' ? [(r.querySelector('[data-cx=job_nj]') || {}).value, (r.querySelector('[data-cx=hawb]') || {}).value].map((x) => (x || '').trim()).filter(Boolean).join(' / ') : (r === ct1 ? $('[name=container_no]', ct1).value : (r.querySelector('[data-ck=container_no]') || {}).value || '').trim(); return cn ? `ยืนยันลบตู้ ${h(cn)} ?` : 'ยืนยันลบตู้รายการนี้ ?'; };
    // ลบ 1 แถว — ตู้ที่บันทึกบน Server แล้ว: Confirm → Server ก่อน (แถวหายเมื่อ Server ยืนยันเท่านั้น · ตู้ที่มี Timeline แล้ว Server ปฏิเสธ ข้อมูลอยู่ครบ)
    const rmRow = async (row, ask = true) => {
      if (allRows().length <= 1) { T.toast('JOB ต้องมีอย่างน้อย 1 ตู้', 'warn'); return false; }
      const saved = row === ct1 ? !isNew : !!row.dataset.ctId;
      if (saved && ask && !(await T.confirm('ลบตู้', rmLbl(row), '🗑 ลบ', 'btn-r'))) return false;
      if (row === ct1) {
        const first = $('#jfCts .jf-ct', page);
        if (!isNew && first && !first.dataset.ctId) { // ตู้ถัดไปยังไม่บันทึก: ตู้ 1 ต้องยังไม่มี Timeline สถานะ (กฎเดียวกับ Server) → ย้ายค่าลงตู้ 1 แล้วบันทึกตอนกด 💾
          if (hlItems(job, null).length) { T.toast('ตู้ 1 มี Timeline แล้ว — ลบไม่ได้', 'err'); return false; } liftToC1(first);
        } else if (!isNew) {
          let r; try { T.loading(true); r = await T.auth('tnj_job_container1_remove', { p_job_id: job.id }, { silent: true }); } catch (e) { T.err(e); return false; } finally { T.loading(false); }
          const up = $(`#jfCts .jf-ct[data-ct-id="${r.promoted_from}"]`, page) || first; Object.assign(job, r.job || {}); liftToC1(up);
        } else liftToC1(first);
      } else {
        if (row.dataset.ctId) { try { T.loading(true); await T.auth('tnj_job_containers_save', { p_job_id: job.id, p_items: [{ id: row.dataset.ctId, remove: true }] }, { silent: true }); } catch (e) { T.err(e); return false; } finally { T.loading(false); } }
        row.remove();
      }
      renum(); cntSync(); return true;
    };
    const bindCt = () => $$('[data-ct-rm]', page).forEach((b) => b.onclick = async () => { const row = b.closest('#jfCt1') || b.closest('.jf-ct'); const lbl = (row.querySelector('.jf-seq') || {}).textContent || ''; const saved = row.id === 'jfCt1' ? !isNew : !!row.dataset.ctId; if (await rmRow(row) && saved) T.toast(`ลบตู้ ${lbl} แล้ว`, 'ok'); });
    const addRow = () => { ctBox.insertAdjacentHTML('beforeend', ctRow(null, ctNo())); bindCt(); cntSync(); return ctBox.lastElementChild; };
    bindCt(); cntSync();
    // ดูอย่างเดียว / งานปิด: ล็อกทุกช่อง (รวมแถวตู้ 2+ ที่เพิ่ง Render) — disabled จริง ไม่ใช่แค่ CSS
    if (mo && mo.closed) $$('#jobForm input, #jobForm select, #jobForm textarea, #jobForm button', page).forEach((x) => { x.disabled = true; if (x.tagName !== 'SELECT' && x.tagName !== 'BUTTON') x.readOnly = true; if (mView) x.removeAttribute('placeholder'); });
    $('#jfAddCt', page).onclick = () => { const last = addRow(); const f = last && last.querySelector('[data-ck=container_no]'); if (f) f.focus(); };
    // จำนวนตู้: เพิ่ม → เพิ่มแถวจนครบ · ลด → ลบแถวท้ายสุด (มีข้อมูล / บันทึกแล้ว ต้อง Confirm) · ค่าไม่ถูกต้อง → คืนค่าตามจำนวนแถวจริง
    let cntBusy = false;
    const cntApply = async () => {
      if (cntBusy) return; const cur = allRows().length; const raw = cntIn.value.trim();
      if (!/^\d+$/.test(raw) || Number(raw) < 1) { T.toast('จำนวนตู้ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป', 'warn'); cntSync(); return; }
      const n = Math.min(Number(raw), 50); if (n === cur) { cntSync(); return; }
      cntBusy = true;
      try {
        if (n > cur) { for (let i = cur; i < n; i++) addRow(); return; }
        const drop = allRows().slice(n).reverse(); const risky = drop.filter((r) => r.dataset.ctId || rowHasData(r));
        if (risky.length && !(await T.confirm('ลดจำนวนตู้', `ลดจำนวนตู้เป็น ${n} — ต้องลบ ${drop.length} ตู้ท้ายรายการ (มีข้อมูล ${risky.length} ตู้)<br>ยืนยันลบ?`, '🗑 ลบ', 'btn-r'))) return;
        for (const r of drop) { if (!(await rmRow(r, false))) break; }
      } finally { cntBusy = false; cntSync(); }
    };
    cntIn.addEventListener('change', cntApply); cntIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); cntApply(); } });
    const ctItems = () => $$('#jfCts .jf-ct', page).map((r, i) => { const o = { id: r.dataset.ctId || null }; const trk = jxG(r) === 'trk'; $$('[data-ck]', r).forEach((x) => { o[x.dataset.ck] = trk && JX_HK.includes(x.dataset.ck) && !x.getClientRects().length ? jxOrig(x).trim() : x.value.trim(); }); const l = M.locations.find((x) => x.name === o.pickup_location_text); o.pickup_location_id = l ? l.id : ''; Object.defineProperty(o, 'no', { value: i + 2 }); Object.defineProperty(o, 'row', { value: r }); return o; }).filter((o) => o.id || o.container_no || o.seal_no || o.container_size || o.pickup_location_text || o.factory_date || o.factory_time || o.driver_id || $$('[data-cx]', o.row).some((x) => x.value.trim() && (jxG(o.row) === 'trk' || !JX_TK.includes(x.dataset.cx))));
    // ชื่อสถานที่วางบิล: ค้นหา / เลือกจาก 👥 ข้อมูลลูกค้า (MASTER ชุดเดียวกับช่อง ลูกค้า) · เลือกลูกค้า → เติมชื่อลูกค้าเดียวกันอัตโนมัติ · เปลี่ยนเป็นลูกค้ารายอื่นได้
    { const cuIn = $('[name=customer_name]', page), bpIn = $('[name=billing_place]', page); let bpAuto = !bpIn.value.trim() || bpIn.value.trim() === cuIn.value.trim();
      const cuSync = () => { const cu = M.customers.find((c) => String(c.name || '').trim().toLowerCase() === cuIn.value.trim().toLowerCase()); if (cu && bpAuto && !bpIn.disabled) bpIn.value = cu.name; };
      cuIn.addEventListener('input', cuSync); cuIn.addEventListener('change', cuSync); bpIn.addEventListener('input', () => { bpAuto = !bpIn.value.trim(); });
      cbCust(cuIn); ivCombo(bpIn, cbCustItems, () => { bpAuto = false; }, 'ไม่พบรายชื่อใน ⚙️ ตั้งค่า → 👥 ข้อมูลลูกค้า'); }
    const drvSel = $('#jfDrv', page);
    const fill = () => { const d = M.drivers.find((x) => x.id === drvSel.value); const x = vehOf(d); $('#jfName', page).value = d ? d.full_name : ''; $('#jfHead', page).value = x ? x.license_plate || '' : ''; $('#jfTail', page).value = x ? x.trailer_plate || '' : ''; $('#jfPhone', page).value = d ? d.phone || '' : ''; };
    if (drvSel) drvSel.onchange = fill;
    $('#jobForm', page).onsubmit = async (e) => {
      e.preventDefault(); if (mo && (mo.view || mo.closed)) return; // ดูอย่างเดียว / งานปิด: ไม่บันทึก
      const fd = new FormData(e.target); const p = {}; fd.forEach((val, k) => { p[k] = String(val).trim(); });
      if (jxG(ct1) === 'trk') JX_HK.forEach((k) => { const x = $(C1F[k], ct1); if (x && k in p && !x.getClientRects().length) p[k] = jxOrig(x).trim(); }); // local203: ช่องที่ซ่อน = ค่าเดิม (ไม่เปลี่ยนข้อมูลเก่า)
      // ชื่อสถานที่วางบิล (RUN-35 · ไม่บังคับ): บันทึกแยกผ่าน tnj_job_billing_place_set — ไม่ส่งเข้า tnj_job_create / tnj_job_update เดิม
      let bplace = p.billing_place || ''; delete p.billing_place;
      if (bplace) { const bc = M.customers.find((c) => String(c.name || '').trim().toLowerCase() === bplace.toLowerCase()); // ต้องเป็นลูกค้าใน MASTER (JOB เดิมที่ไม่เปลี่ยนค่า = คงค่าเดิม)
        if (bc) bplace = bc.name; else if (isNew || bplace !== String(job.billing_place || '').trim()) { T.toast('ชื่อสถานที่วางบิล: กรุณาเลือกจาก ⚙️ ตั้งค่า → 👥 ข้อมูลลูกค้า (เฉพาะลูกค้า ACTIVE)', 'err'); const f = $('[name=billing_place]', mo ? mo.el : page); if (f) f.focus(); return; } }
      const bpSet = async (jid) => { try { await T.auth('tnj_job_billing_place_set', { p_job_id: jid, p_value: bplace }, { silent: true }); } catch (er) { if (/PGRST202|Could not find the function/.test(String((er && er.message) || er))) T.toast('ยังไม่ได้ติดตั้ง SQL RUN-35 — ชื่อสถานที่วางบิลยังไม่ถูกบันทึก', 'warn', 6000); else T.err(er); } };
      // MODE งาน: ต้องเลือกอย่างน้อย 1 (JOB เก่าที่ยังไม่มี MODE แก้ไขได้โดยไม่บังคับ)
      const modes = $$('#jfMode [data-mode]:checked', page).map((x) => x.value);
      if (!modes.length && (isNew || (job.job_mode || []).length)) { T.toast('กรุณาเลือก MODE งาน', 'err'); const f = $('#jfMode [data-mode]', page); if (f) f.focus(); return; }
      const noPk = ctItems().find((o) => !o.pickup_location_text); if (noPk) { T.toast(`กรุณาระบุท่านำเข้า ตู้ ${noPk.no}`, 'err'); const f = $$('#jfCts .jf-ct', page)[noPk.no - 2]; if (f) f.querySelector('[data-ck=pickup_location_text]').focus(); return; }
      // ลูกค้า: ต้องเลือกจาก ⚙️ ตั้งค่า → 👥 ข้อมูลลูกค้า (ACTIVE) · ส่ง customer_id ผูก JOB · JOB เดิมที่ไม่เปลี่ยนลูกค้า = คงค่าเดิม
      { const cu = M.customers.find((c) => String(c.name || '').trim().toLowerCase() === String(p.customer_name || '').trim().toLowerCase());
        if (cu) { p.customer_id = cu.id; p.customer_name = cu.name; }
        else if (isNew || String(p.customer_name || '').trim() !== String(job.customer_name || '').trim()) { T.toast('กรุณาเลือกลูกค้าจาก ⚙️ ตั้งค่า → 👥 ข้อมูลลูกค้า (เฉพาะลูกค้า ACTIVE)', 'err'); const f = $('[name=customer_name]', mo ? mo.el : page); if (f) f.focus(); return; } }
      { const bad = $$('[data-cx=cost],[data-cx=sell_price]', page).find((x) => { if (jxG(x.closest('.jf-ctrow')) !== 'trk') return false; const t = x.value.replace(/,/g, '').trim(); return t !== '' && !/^\d+(\.\d{1,2})?$/.test(t); });
        if (bad) { T.toast('COST / เก็บราคาขาย ต้องเป็นตัวเลข ไม่ติดลบ ทศนิยมไม่เกิน 2 ตำแหน่ง', 'err'); bad.focus(); return; } }
      const jxSave = async (jid, items) => { // ตู้ใหม่: หา Container ID จาก Server หลังบันทึก (เรียงตามลำดับเดียวกับหน้าจอ)
        try { const rows = [ct1, ...$$('#jfCts .jf-ct', page)]; let fresh = [];
          if (items.some((o) => !o.id)) { const d = await T.auth('tnj_job_containers_get', { p_job_id: jid }, { silent: true }); const known = new Set(rows.map((r) => r.dataset.ctId).filter(Boolean)); fresh = (d.containers || []).filter((k) => !known.has(k.id)).sort((a, b) => a.seq - b.seq).map((k) => k.id); }
          const newRows = items.filter((o) => !o.id).map((o) => o.row); const out = [];
          rows.forEach((r) => { const cid = r === ct1 ? null : r.dataset.ctId || fresh[newRows.indexOf(r)] || ''; if (r !== ct1 && !cid) return; const o = { container_id: cid }; const trk = jxG(r) === 'trk'; $$('[data-cx]', r).forEach((x) => { const k = x.dataset.cx; if (!trk && JX_TK.includes(k)) return; o[k] = k === 'cost' || k === 'sell_price' ? x.value.replace(/,/g, '').trim() : x.value.trim(); });
            if (Object.keys(o).some((k) => k !== 'container_id' && o[k]) || jxSeen.has(cid || 'c1')) out.push(o); });
          if (out.length) await T.auth('tnj_job_extra_save', { p_job_id: jid, p_rows: out }, { silent: true }); }
        catch (er) { if (/PGRST202|Could not find the function/.test(String((er && er.message) || er))) T.toast('ยังไม่ได้ติดตั้ง SQL RUN-50 / RUN-51 — ประเภทรถ / JOB NJ / MASTER / เลขใบขน / HAWB / COST / เก็บราคาขาย ยังไม่ถูกบันทึก', 'warn', 6000); else T.err(er); } };
      const btn = $('#jfSave', mo ? mo.el : page); btn.disabled = true;
      try {
        if (isNew) {
          const d = M.drivers.find((x) => x.id === p.driver_id); const x = vehOf(d);
          if (x) { p.vehicle_id = x.id; p.trailer_plate = x.trailer_plate || ''; }
          p.assign_now = !!p.driver_id;
          const items = ctItems(); const j = await T.auth('tnj_job_create', { p });
          await T.auth('tnj_job_mode_set', { p_job_id: j.id, p_mode: modes }, { silent: true });
          if (bplace) await bpSet(j.id);
          if (items.length) await T.auth('tnj_job_containers_save', { p_job_id: j.id, p_items: items }, { silent: true });
          await jxSave(j.id, items);
          T.toast(`เปิดงานแล้ว${items.length ? ` (${items.length + 1} ตู้)` : ''}${j.status === 'ASSIGNED' ? ' และสั่งงานคนขับแล้ว' : ''}`, 'ok'); T.go(isNarrow() ? 'm-tl/' + j.id : 'jobs?hl=' + j.id);
        } else { if (mDrv && job.driver_id && !p.driver_id) { T.toast('คนขับตู้ 1 เอาออกไม่ได้ — กรุณาเลือกคนขับใหม่แทน', 'err'); const f = $('#jfDrv', page); if (f) f.focus(); return; }
          const nd = mDrv && p.driver_id && p.driver_id !== (job.driver_id || '') ? M.drivers.find((x) => x.id === p.driver_id) : null; const nx = nd ? vehOf(nd) : null; if (nd) p.trailer_plate = nx ? nx.trailer_plate || '' : ''; delete p.driver_id;
          await T.auth('tnj_job_update', { p_job_id: job.id, p });
          if (bplace !== String(job.billing_place || '').trim()) await bpSet(job.id);
          if (nd) { if (['NEW', 'ASSIGNED'].includes(job.status)) await T.auth('tnj_job_assign', { p_job_id: job.id, p_vehicle_id: nx ? nx.id : null, p_driver_id: nd.id }, { silent: true }); else await T.auth('tnj_job_driver_set', { p_job_id: job.id, p_driver_id: nd.id }, { silent: true }); } if (modes.length) await T.auth('tnj_job_mode_set', { p_job_id: job.id, p_mode: modes }, { silent: true }); const items = ctItems(); if (items.length) await T.auth('tnj_job_containers_save', { p_job_id: job.id, p_items: items }, { silent: true }); await jxSave(job.id, items); if (mo) { mo.saved(); return; } T.toast('บันทึกการแก้ไขแล้ว', 'ok'); T.go('jobs/' + job.id); }
      } catch (er) { T.err(er); } finally { btn.disabled = false; }
    };
  }

  /* ---------- assign dialog ---------- */
  async function assignDialog(job, onDone) {
    await loadMasters(true);
    T.modal({ title: `สั่งงาน — ${T.jobRef(job)}`, size: 's', body: `<div class="field"><label>รถ / ทะเบียนรถ</label><select class="inp inp-lg" id="asVeh">${opts(M.vehicles, 'id', (x) => `${x.vehicle_name} (${x.license_plate})${x.active_job ? ' — มีงาน' : ''}`, job.vehicle_id)}</select></div>
      <div class="field"><label>คนขับ <span class="req">*</span></label><select class="inp inp-lg" id="asDrv">${opts(M.drivers, 'id', (x) => `${x.full_name}${x.phone ? ' · ' + x.phone : ''}${x.active_job ? ' — กำลังทำงานอยู่' : ''}`, job.driver_id)}</select></div><div class="alert info">คนขับจะเห็นงานบนมือถือทันที และต้องกด "รับงาน"</div>`,
      foot: `<button class="btn" data-close>ยกเลิก</button><button class="btn btn-p" id="asGo">🚚 สั่งงาน</button>`, onOpen: (el, close) => { $('#asGo', el).onclick = async () => { const d = $('#asDrv', el).value; if (!d) return T.toast('กรุณาเลือกคนขับ', 'warn'); try { await T.auth('tnj_job_assign', { p_job_id: job.id, p_vehicle_id: $('#asVeh', el).value || null, p_driver_id: d }); T.toast('สั่งงานแล้ว', 'ok'); close(); onDone && onDone(); } catch (e) { T.err(e); } }; } });
  }

  /* ---------- UPDATE TIMELINE dialog (office) ---------- */
  function timelineDialog(job, onDone) {
    const cur = job.status; const allowed = T.STATUS.slice(2, 13).filter((s) => s !== cur && s !== 'COMPLETED' && T.statusOrder(cur) >= 2); // ปิดงาน (COMPLETED) ต้องผ่าน Guard กลาง (🏁 ปิดงาน / ✅ ปิดงาน ใน Timeline) เท่านั้น
    T.modal({ title: `+ UPDATE TIMELINE — ${T.jobRef(job)}`, body: `<div class="alert info">สถานะปัจจุบัน: ${T.badge(cur)} ${cur === 'PROBLEM' ? '— งานมีปัญหา ใช้ปุ่ม "แก้ไขปัญหาแล้ว" ก่อน' : ''}</div>
      <div class="field"><label>เปลี่ยนสถานะเป็น</label><select class="inp inp-lg" id="tlSt"><option value="">— ไม่เปลี่ยนสถานะ (บันทึกหมายเหตุ/ไฟล์เท่านั้น) —</option>${cur === 'PROBLEM' || cur === 'COMPLETED' || cur === 'CANCELLED' ? '' : allowed.map((s) => `<option value="${s}">${h(T.ST_TH[s])}${T.nextStatus(cur) === s ? ' (ขั้นถัดไป)' : ''}</option>`).join('')}</select></div>
      <div class="field"><label>หมายเหตุ</label><textarea class="inp" id="tlNote"></textarea></div>
      <div class="field"><label>แนบรูป / ไฟล์ (ผูกกับรายการนี้)</label><input type="file" class="inp" id="tlFiles" multiple accept=".pdf,.jpg,.jpeg,.png,.xls,.xlsx,.doc,.docx"><select class="inp mt1" id="tlFType">${T.FILE_TYPES.map((t) => `<option>${h(t)}</option>`).join('')}</select></div>`,
      foot: `<button class="btn" data-close>ยกเลิก</button><button class="btn btn-p" id="tlGo">บันทึก Timeline</button>`,
      onOpen: (el, close) => { $('#tlGo', el).onclick = async () => {
        const st = $('#tlSt', el).value, note = $('#tlNote', el).value.trim(), files = Array.from($('#tlFiles', el).files || []); if (!st && !note && !files.length) return T.toast('กรุณาเลือกสถานะ หรือใส่หมายเหตุ/ไฟล์', 'warn');
        try { T.loading(true); let tlId = null, j2 = job;
          if (st || note) { const r = await T.auth('tnj_timeline_note', { p_job_id: job.id, p_status: st || null, p_note: note || (st ? null : null) }, { silent: true }); j2 = r.job; tlId = r.timeline_id || (j2.timeline.length ? j2.timeline[j2.timeline.length - 1].id : null); }
          for (const f of files) await T.files.upload(job.id, await T.files.shrink(f), $('#tlFType', el).value, tlId, null);
          T.toast('บันทึก Timeline แล้ว', 'ok'); close(); onDone && onDone(); } catch (e) { T.err(e); } finally { T.loading(false); } }; } });
  }

  /* ---------- fuel / mileage dialogs ---------- */
  function fuelDialog(job, f, onDone) {
    const isEdit = !!f; const v = (k, d = '') => h(f ? (f[k] == null ? '' : f[k]) : d);
    T.modal({ title: isEdit ? 'แก้ไขรายการน้ำมัน' : 'เพิ่มรายการน้ำมัน', size: 's', body: `<div class="inline-row"><div class="field"><label>วันเวลาเติม</label><input type="datetime-local" class="inp" id="fuDate" value="${f ? T.toISODateTimeLocal(new Date(f.fuel_date)) : T.toISODateTimeLocal()}"></div><div class="field"><label>ปั๊มน้ำมัน</label><input class="inp" id="fuSt" value="${v('fuel_station')}"></div></div>
      <div class="inline-row"><div class="field"><label>ประเภทน้ำมัน</label><select class="inp" id="fuType">${['ดีเซล B7', 'ดีเซล B10', 'ดีเซล B20', 'ดีเซลพรีเมียม', 'NGV', 'อื่น ๆ'].map((t) => `<option ${f && f.fuel_type === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div><div class="field"><label>เลขไมล์ตอนเติม</label><input type="number" step="1" class="inp" id="fuMile" value="${v('mileage')}"></div></div>
      <div class="inline-row"><div class="field"><label>จำนวนลิตร <span class="req">*</span></label><input type="number" step="0.01" min="0.01" class="inp" id="fuL" value="${v('liters')}" required></div><div class="field"><label>ราคาต่อลิตร <span class="req">*</span></label><input type="number" step="0.01" min="0" class="inp" id="fuP" value="${v('price_per_liter')}" required></div><div class="field"><label>จำนวนเงิน</label><input class="inp" id="fuTot" disabled value="${f ? T.num(f.total_amount, 2) : '-'}"></div></div>
      <div class="inline-row"><div class="field"><label>เลขใบเสร็จ</label><input class="inp" id="fuRc" value="${v('receipt_no')}"></div><div class="field"><label>หมายเหตุ</label><input class="inp" id="fuNote" value="${v('note')}"></div></div>
      ${isEdit ? '<div class="field"><label>เหตุผลที่แก้ไข <span class="req">*</span></label><input class="inp" id="fuReason"></div>' : '<div class="field"><label>รูปใบเสร็จ</label><input type="file" class="inp" id="fuFile" accept="image/*,.pdf"></div>'}`,
      foot: `<button class="btn" data-close>ยกเลิก</button><button class="btn btn-p" id="fuGo">บันทึก</button>`,
      onOpen: (el, close) => { const calc = () => { const l = Number($('#fuL', el).value), p = Number($('#fuP', el).value); $('#fuTot', el).value = l > 0 && p >= 0 ? T.num(l * p, 2) : '-'; }; $('#fuL', el).oninput = calc; $('#fuP', el).oninput = calc;
        $('#fuGo', el).onclick = async () => { const p = { fuel_date: $('#fuDate', el).value ? new Date($('#fuDate', el).value).toISOString() : null, fuel_station: $('#fuSt', el).value.trim(), fuel_type: $('#fuType', el).value, mileage: $('#fuMile', el).value, liters: $('#fuL', el).value, price_per_liter: $('#fuP', el).value, receipt_no: $('#fuRc', el).value.trim(), note: $('#fuNote', el).value.trim() };
          try { T.loading(true); if (isEdit) { const reason = $('#fuReason', el).value.trim(); if (!reason) return T.toast('กรุณาระบุเหตุผล', 'warn'); await T.auth('tnj_fuel_edit', { p_fuel_id: f.id, p: p, p_reason: reason }, { silent: true }); }
            else { const file = $('#fuFile', el).files[0]; if (file) { const up = await T.files.upload(job.id, await T.files.shrink(file), 'ใบเสร็จ', null, null); p.receipt_file = up.file_id; } const r = await T.auth('tnj_fuel_add', { p_job_id: job.id, p }, { silent: true }); if (r.warning_note) T.toast(r.warning_note, 'warn', 6000); }
            T.toast('บันทึกน้ำมันแล้ว', 'ok'); close(); onDone && onDone(); } catch (e) { T.err(e); } finally { T.loading(false); } }; } });
  }
  function mileageEditDialog(job, onDone) {
    const m = job.mileage || {};
    T.modal({ title: `แก้ไขข้อมูลไมล์ (ADMIN) — ${T.jobRef(job)}`, size: 's', body: `<div class="alert warn">การแก้ไขจะถูกบันทึกใน Audit Log พร้อมค่าเดิม/ค่าใหม่</div><div class="inline-row"><div class="field"><label>ไมล์ก่อน</label><input type="number" step="1" class="inp" id="meS" value="${m.start_mileage != null ? Number(m.start_mileage) : ''}"></div><div class="field"><label>ไมล์หลัง</label><input type="number" step="1" class="inp" id="meE" value="${m.end_mileage != null ? Number(m.end_mileage) : ''}"></div></div><div class="field"><label>เหตุผล <span class="req">*</span></label><input class="inp" id="meR"></div>`,
      foot: `<button class="btn" data-close>ยกเลิก</button><button class="btn btn-p" id="meGo">บันทึก</button>`, onOpen: (el, close) => { $('#meGo', el).onclick = async () => { const r = $('#meR', el).value.trim(); if (!r) return T.toast('กรุณาระบุเหตุผล', 'warn'); try { await T.auth('tnj_mileage_edit', { p_job_id: job.id, p_start: $('#meS', el).value || null, p_end: $('#meE', el).value || null, p_reason: r }); T.toast('บันทึกแล้ว', 'ok'); close(); onDone && onDone(); } catch (e) { T.err(e); } }; } });
  }

  /* ---------- job detail (page + drawer) ---------- */
  async function pageJobDetail(page, id, tab) { page.innerHTML = '<div class="empty">กำลังโหลด...</div>'; await renderJobDetail(page, id, { tab, pageMode: true }); }
  T.renderJobDetail = renderJobDetail;
  async function renderJobDetail(root, id, opt = {}) {
    let job; try { job = await hlLoadContainers(await T.auth('tnj_job_get', { p_job_id: id }, { silent: true })); } catch (e) { root.innerHTML = `<div class="empty">${h(T.parseErr(e).text)}</div>`; return; }
    const canEdit = T.canEdit(), admin = T.isAdmin(); const m = job.mileage || {}; let tab = opt.tab || 'info'; let map = null;
    const live = !['NEW', 'ASSIGNED', 'COMPLETED', 'CANCELLED'].includes(job.status);
    const canClose = canEdit && (job.status === 'CONTAINER_RETURNED' || (admin && T.ACTIVE.has(job.status) && job.status !== 'PROBLEM'));
    root.innerHTML = `<div class="page-head"><div><div class="flex flex-wrap"><h1>${h(T.jobRef(job))}</h1>${T.badge(job.status)}${job.incomplete_flag ? '<span class="badge amber">⚠ ข้อมูลไม่ครบ</span>' : ''}${m.warning_flag ? '<span class="badge amber">⚠ ตรวจสอบไมล์</span>' : ''}</div><div class="muted small">${h(job.customer_name)} · B/L ${h(job.bl_no)} · ${h(job.container_no || '-')} ${h(job.container_size || '')} · 🚛 ${h(job.license_plate || '-')} · 👤 ${h(job.driver_name || '-')}${job.driver_phone ? ` <a href="tel:${h(job.driver_phone)}">📞 ${h(job.driver_phone)}</a>` : ''}</div></div>
      <div class="flex flex-wrap" id="jdActions">${opt.pageMode ? '<a class="btn" href="#/jobs">‹ รายการงาน</a>' : `<a class="btn" href="#/jobs/${job.id}">เปิดหน้าเต็ม</a>`}
        ${canEdit && ['NEW', 'ASSIGNED'].includes(job.status) ? '<button class="btn btn-p" data-act="assign">🚚 สั่งงาน</button>' : ''}
        ${canEdit && !['COMPLETED', 'CANCELLED'].includes(job.status) ? '<button class="btn" data-act="edit">✏️ แก้ไข</button>' : ''}
        ${canEdit && job.status === 'PROBLEM' ? '<button class="btn btn-g" data-act="resolve">✅ แก้ไขปัญหาแล้ว</button>' : ''}
        ${canClose ? '<button class="btn btn-navy" data-act="close">🏁 ปิดงาน</button>' : ''}
        ${canEdit && !['COMPLETED', 'CANCELLED'].includes(job.status) ? '<button class="btn btn-r" data-act="cancel">ยกเลิกงาน</button>' : ''}</div></div>
      ${job.status === 'CANCELLED' ? `<div class="alert err">ยกเลิกงาน: ${h(job.cancel_reason || '')} (${T.fmtDT(job.cancelled_at)})</div>` : ''}
      ${job.incomplete_flag ? '<div class="alert warn">⚠ งานจบแล้ว แต่ยังไม่ได้บันทึกไมล์หลัง</div>' : ''}
      <div class="tabs" id="jdTabs">${[['info', 'รายละเอียดงาน'], ['timeline', `ไทม์ไลน์ (${job.timeline.length})`], ['docs', `เอกสาร (${job.files.length})`], ['fuel', '⛽ ไมล์รถ / น้ำมัน'], ['gps', 'Live GPS'], ['audit', 'ประวัติแก้ไข']].map(([k, l]) => `<button data-tab="${k}" class="${k === tab ? 'active' : ''}">${l}</button>`).join('')}</div><div id="jdBody"></div>`;
    const reload = () => renderJobDetail(root, id, Object.assign({}, opt, { tab }));
    const body = $('#jdBody', root);
    const draw = async () => {
      if (map) { map.remove(); map = null; }
      if (tab === 'info') {
        const loc = (t, l) => `${h(t)} <a class="btn btn-sm" target="_blank" rel="noopener" href="${T.mapsUrl(l, t)}">🗺 Maps</a>`;
        body.innerHTML = `<div class="grid g2"><div class="card card-b"><h3 class="mb1">ข้อมูลงาน</h3><div class="kv"><div class="k">ลูกค้า</div><div class="v">${h(job.customer_name)}</div><div class="k">สถานที่วางบิล</div><div class="v">${h(job.billing_place || '-')}</div><div class="k">B/L</div><div class="v">${h(job.bl_no)}</div><div class="k">Booking</div><div class="v">${h(job.booking_no || '-')}</div><div class="k">Container</div><div class="v">${h(job.container_no || '-')} ${h(job.container_size || '')}</div><div class="k">Seal</div><div class="v">${h(job.seal_no || '-')}</div><div class="k">รถ</div><div class="v">${h(job.vehicle_name || '-')} (${h(job.license_plate || '-')})</div><div class="k">คนขับ</div><div class="v">${h(job.driver_name || '-')}</div><div class="k">วันที่งาน</div><div class="v">${T.fmtD(job.job_date)}</div><div class="k">มอบหมาย</div><div class="v">${T.fmtDT(job.assigned_at)}</div><div class="k">รับงาน</div><div class="v">${T.fmtDT(job.accepted_at)}</div><div class="k">ปิดงาน</div><div class="v">${T.fmtDT(job.completed_at)}</div><div class="k">หมายเหตุ</div><div class="v">${h(job.job_note || '-')}</div></div></div>
          <div><div class="card card-b mb1"><h3 class="mb1">📍 จุดรับตู้</h3><div class="kv"><div class="k">ท่ารับตู้</div><div class="v">${loc(job.pickup_location_text, job.pickup_loc)}</div><div class="k">วัน/เวลา</div><div class="v">${T.fmtD(job.pickup_date)} ${T.fmtT(job.pickup_time)} น.</div><div class="k">หมายเหตุ</div><div class="v">${h(job.pickup_note || '-')}</div></div></div>
          <div class="card card-b mb1"><h3 class="mb1">🏭 จุดส่งโรงงาน</h3><div class="kv"><div class="k">โรงงาน</div><div class="v">${loc(job.factory_location_text, job.factory_loc)}</div><div class="k">วัน/เวลา</div><div class="v">${T.fmtD(job.factory_date)} ${T.fmtT(job.factory_time)}</div><div class="k">Contact</div><div class="v">${h(job.factory_contact || '-')} ${job.factory_phone ? `<a href="tel:${h(job.factory_phone)}">📞 ${h(job.factory_phone)}</a>` : ''}</div><div class="k">หมายเหตุ</div><div class="v">${h(job.factory_note || '-')}</div></div></div>
          <div class="card card-b"><h3 class="mb1">↩️ จุดคืนตู้</h3><div class="kv"><div class="k">สถานที่</div><div class="v">${loc(job.return_location_text, job.return_loc)}</div><div class="k">วัน/เวลา</div><div class="v">${T.fmtD(job.return_date)} ${T.fmtT(job.return_time)} น.</div><div class="k">หมายเหตุ</div><div class="v">${h(job.return_note || '-')}</div></div></div></div></div>`;
      } else if (tab === 'gps') {
        body.innerHTML = `<div class="card card-b"><div class="flex between mb1"><div><b>ตำแหน่งรถ</b> <span class="${job.gps_stale ? 'gps-stale' : 'gps-ok'}">${h(job.last_gps_at ? T.ago(job.last_gps_at) : 'ไม่มี GPS')}</span>${job.last_speed != null && !job.gps_stale ? ` · ${Math.round(job.last_speed * 3.6)} กม./ชม.` : ''}</div><div class="flex"><label class="check"><input type="checkbox" id="gpRoute" checked> เส้นทางย้อนหลัง</label><button class="btn btn-sm" id="gpRefresh">รีเฟรช</button></div></div><div class="map" id="jdMap"></div><div id="gpPts" class="small muted mt1"></div></div>`;
        await T.leaflet(); if (!$('#jdMap', body)) return; map = mkMap($('#jdMap', body)); const lay = L.layerGroup().addTo(map); const pts = [];
        [['pickup_loc', 'pickup_location_text', '#F08A1E', '📍'], ['factory_loc', 'factory_location_text', '#1E6FE8', '🏭'], ['return_loc', 'return_location_text', '#0F9D9A', '↩']].forEach(([lk, tk, c, e]) => { const l = job[lk]; if (l && l.latitude && l.longitude) { L.marker([l.latitude, l.longitude], { icon: pinIcon(c, e) }).bindPopup(`<b>${h(job[tk])}</b>`).addTo(lay); pts.push([l.latitude, l.longitude]); } });
        const drawRoute = async () => { try { const r = await T.auth('tnj_gps_route', { p_job_id: job.id }, { silent: true }); if ($('#gpRoute', body).checked && r.points.length) { L.polyline(r.points.map((p) => [p.lat, p.lng]), { color: '#1E6FE8', weight: 4, opacity: .8 }).addTo(lay); r.points.forEach((p) => L.circleMarker([p.lat, p.lng], { radius: 3, color: '#1E6FE8', fillOpacity: .8 }).bindTooltip(`${T.fmtDT(p.t)}${p.speed != null ? ' · ' + Math.round(p.speed * 3.6) + ' กม./ชม.' : ''}`).addTo(lay)); } $('#gpPts', body).textContent = `จุด GPS ทั้งหมด ${r.points.length} จุด`; if (r.points.length) pts.push(...r.points.slice(-50).map((p) => [p.lat, p.lng])); if (job.last_lat != null) { L.marker([job.last_lat, job.last_lng], { icon: truckIcon('factory', job.gps_stale) }).bindPopup(`<b>${h(job.license_plate || '')}</b> ${h(job.driver_name || '')}<br>${h(T.ago(job.last_gps_at))}`).addTo(lay).openPopup(); pts.push([job.last_lat, job.last_lng]); } if (pts.length) map.fitBounds(pts, { padding: [30, 30], maxZoom: 14 }); } catch (e) { console.warn(e); } };
        drawRoute(); $('#gpRefresh', body).onclick = reload; $('#gpRoute', body).onchange = reload;
      } else if (tab === 'timeline') {
        body.innerHTML = `<div class="card card-b mb2"><div class="flex between mb1"><h3>🚛 Timeline งานหัวลาก</h3><button class="btn btn-p" id="hlAdd">อัปเดต Timeline</button></div>${hualakTimelineHtml(job, { header: true })}</div><div class="card card-b"><div class="flex between mb2"><h3>Timeline</h3>${canEdit && job.status !== 'CANCELLED' && job.status !== 'COMPLETED' ? '<button class="btn btn-p" id="tlAdd">+ UPDATE TIMELINE</button>' : (canEdit ? '<button class="btn" id="tlAdd">+ เพิ่มหมายเหตุ / ไฟล์</button>' : '')}</div>${timelineHtml(job.timeline, admin)}</div>`;
        const b = $('#tlAdd', body); if (b) b.onclick = () => timelineDialog(job, reload);
        $('#hlAdd', body).onclick = () => hualakDialog(job.id, reload);
        bindTimeline(body, job, reload);
      } else if (tab === 'docs') {
        body.innerHTML = `<div class="card card-b"><div class="flex between mb1"><h3>เอกสาร (${job.files.length})</h3>${canEdit && job.status !== 'CANCELLED' ? '<button class="btn btn-p" id="upBtn">+ แนบไฟล์</button>' : ''}</div><div class="flex flex-wrap mb1" id="dfTypes"><button class="chip active" data-t="">ทั้งหมด</button>${[...new Set(job.files.map((f) => f.file_type))].map((t) => `<button class="chip" data-t="${h(t)}">${h(t)}</button>`).join('')}</div><div id="dfList">${job.files.map((f) => T.fileRow(f, canEdit)).join('') || '<div class="empty">ยังไม่มีเอกสาร</div>'}</div></div>`;
        const u = $('#upBtn', body); if (u) u.onclick = async () => { const r = await T.uploadDialog(job.id); if (r) reload(); };
        T.bindFileRows(body, job.files, reload);
        $$('#dfTypes .chip', body).forEach((c) => c.onclick = () => { $$('#dfTypes .chip', body).forEach((x) => x.classList.toggle('active', x === c)); const t = c.dataset.t; $$('.filebox', body).forEach((row) => { const f = job.files.find((x) => x.id === row.dataset.fid); row.classList.toggle('hidden', !!t && f.file_type !== t); }); });
      } else if (tab === 'fuel') {
        const mlOpen = !['NEW', 'ASSIGNED', 'COMPLETED', 'CANCELLED'].includes(job.status);
        const mlBtns = !canEdit || job.status === 'CANCELLED' ? '' : m.start_mileage == null ? (mlOpen ? '<button class="btn btn-sm btn-p" id="mlStart">+ บันทึกไมล์เริ่มงาน</button>' : '<span class="xs muted" id="mlHint">บันทึกไมล์เริ่มงานได้หลังคนขับรับงาน</span>') : m.end_mileage == null ? '<button class="btn btn-sm btn-p" id="mlEnd">+ บันทึกไมล์จบงาน</button>' : '';
        body.innerHTML = `<div class="card card-b mb2 fj-veh" id="fjVeh"><div class="kv"><div class="k">งาน</div><div class="v b">${h(T.jobRef(job))}</div><div class="k">ทะเบียนหัว</div><div class="v">${h(job.license_plate || '-')}</div><div class="k">ทะเบียนหาง</div><div class="v">${h(job.trailer_plate || '-')}</div><div class="k">คนขับ</div><div class="v">${h(job.driver_name || '-')}</div></div><div class="xs muted mt1">รถ / คนขับ อ้างอิงจาก JOB นี้อัตโนมัติ</div></div>
          <div class="grid g2"><div class="card card-b"><div class="flex between mb1"><h3>ไมล์ / ระยะทาง</h3><div class="flex">${mlBtns}${admin ? '<button class="btn btn-sm" id="meEdit">✏️ แก้ไข (ADMIN)</button>' : ''}</div></div>
          ${m.warning_note ? `<div class="alert warn">${h(m.warning_note)}</div>` : ''}<div class="kv"><div class="k">สถานะไมล์</div><div class="v">${h(job.mileage_status)}</div><div class="k">ไมล์ก่อน</div><div class="v">${T.num(m.start_mileage)} กม. <span class="muted xs">${m.start_at ? T.fmtDT(m.start_at) : ''}</span></div><div class="k">ไมล์หลัง</div><div class="v">${T.num(m.end_mileage)} กม. <span class="muted xs">${m.end_at ? T.fmtDT(m.end_at) : ''}</span></div><div class="k">ระยะทาง</div><div class="v b" style="font-size:18px">${T.num(m.total_distance)} กม.</div><div class="k">น้ำมันรวม</div><div class="v">${T.num(job.fuel_liters, 2)} ลิตร</div><div class="k">ค่าน้ำมันรวม</div><div class="v">${T.num(job.fuel_amount, 2)} บาท</div><div class="k">กม./ลิตร</div><div class="v b" style="font-size:18px">${T.kml(job.km_per_liter)}</div></div>
          <div class="mt1 flex flex-wrap">${[m.start_mileage_image, m.end_mileage_image].map((fid, i) => { const f = job.files.find((x) => x.id === fid); return f ? `<button class="btn btn-sm" data-img="${f.id}">🖼 รูปไมล์${i ? 'หลัง' : 'ก่อน'}</button>` : ''; }).join('')}</div></div>
          <div class="card card-b"><div class="flex between mb1"><h3>น้ำมัน (${job.fuel.length})</h3>${canEdit && job.status !== 'CANCELLED' ? '<button class="btn btn-sm btn-p" id="fuAdd">+ เพิ่มรายการเติมน้ำมัน</button>' : ''}</div>
          <div class="tbl-wrap"><table class="tbl"><thead><tr><th>วันเวลา</th><th>ปั๊ม</th><th>ไมล์</th><th class="r">ลิตร</th><th class="r">บาท/ลิตร</th><th class="r">รวม</th><th>ใบเสร็จ</th><th></th></tr></thead><tbody>${job.fuel.map((f) => `<tr><td class="nowrap">${T.fmtDT(f.fuel_date)}</td><td>${h(f.fuel_station || '-')}<div class="xs muted">${h(f.fuel_type || '')}</div></td><td>${T.num(f.mileage)}</td><td class="r">${T.num(f.liters, 2)}</td><td class="r">${T.num(f.price_per_liter, 2)}</td><td class="r b">${T.num(f.total_amount, 2)}</td><td>${h(f.receipt_no || '-')} ${f.receipt_file ? `<button class="btn btn-sm" data-img="${f.receipt_file}">🧾</button>` : ''}</td><td class="nowrap">${admin || (canEdit && job.status !== 'COMPLETED') ? `<button class="btn btn-sm" data-fe="${f.id}">✏️</button> <button class="btn btn-sm btn-r" data-fd="${f.id}">🗑</button>` : ''}</td></tr>`).join('') || '<tr><td colspan="8" class="empty">ยังไม่มีรายการน้ำมัน</td></tr>'}</tbody>${job.fuel.length ? `<tfoot><tr><td colspan="3">รวม</td><td class="r">${T.num(job.fuel_liters, 2)}</td><td></td><td class="r">${T.num(job.fuel_amount, 2)}</td><td colspan="2"></td></tr></tfoot>` : ''}</table></div></div></div>`;
        const me = $('#meEdit', body); if (me) me.onclick = () => mileageEditDialog(job, reload);
        ['mlStart', 'mlEnd'].forEach((bid) => { const b = $('#' + bid, body); if (!b) return; const isStart = bid === 'mlStart';
          b.onclick = async () => { const v = await T.prompt(isStart ? 'บันทึกไมล์เริ่มงาน' : 'บันทึกไมล์จบงาน', `เลขไมล์ (กม.)${isStart ? '' : ' — ไมล์เริ่ม ' + T.num(m.start_mileage)}`); if (v == null) return; const n = Number(String(v).replace(/,/g, ''));
            if (!String(v).trim() || !isFinite(n) || n < 0) return T.toast('กรุณากรอกเลขไมล์เป็นตัวเลข', 'warn'); if (!isStart && n < Number(m.start_mileage)) return T.toast('ไมล์จบงานต้องมากกว่าหรือเท่ากับไมล์เริ่มงาน', 'err');
            try { T.loading(true); const r = await T.auth(isStart ? 'tnj_mileage_start' : 'tnj_mileage_end', { p_job_id: job.id, p_mileage: n, p_image_id: null, p_lat: null, p_lng: null }, { silent: true }); if (r && r.warning) T.toast(r.warning_note, 'warn', 7000); else T.toast(isStart ? 'บันทึกไมล์เริ่มงานแล้ว' : 'บันทึกไมล์จบงานแล้ว', 'ok'); reload(); } catch (e) { T.err(e); } finally { T.loading(false); } }; });
        const fa = $('#fuAdd', body); if (fa) fa.onclick = () => fuelDialog(job, null, reload);
        $$('[data-fe]', body).forEach((b) => b.onclick = () => fuelDialog(job, job.fuel.find((x) => x.id === b.dataset.fe), reload));
        $$('[data-fd]', body).forEach((b) => b.onclick = async () => { const r = await T.prompt('ลบรายการน้ำมัน', 'เหตุผล'); if (!r) return; try { await T.auth('tnj_fuel_delete', { p_fuel_id: b.dataset.fd, p_reason: r }); T.toast('ลบแล้ว', 'ok'); reload(); } catch (e) { T.err(e); } });
        $$('[data-img]', body).forEach((b) => b.onclick = () => { const f = job.files.find((x) => x.id === b.dataset.img); if (f) T.files.preview(f); });
      } else if (tab === 'audit') {
        let rows = []; try { rows = await T.auth('tnj_audit_list', { p_job_id: job.id }, { silent: true }); } catch (e) { rows = []; }
        body.innerHTML = `<div class="card"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>วันเวลา</th><th>ผู้แก้ไข</th><th>การกระทำ</th><th>ตาราง</th><th>ฟิลด์</th><th>ค่าเดิม</th><th>ค่าใหม่</th></tr></thead><tbody>${rows.map((a) => `<tr><td class="nowrap">${T.fmtDT(a.changed_at)}</td><td>${h(a.user_name || '-')}</td><td><span class="badge gray">${h(a.action)}</span></td><td class="xs">${h(a.table_name)}</td><td>${h(a.field || '-')}</td><td class="small">${h(a.old_value || '-')}</td><td class="small b">${h(a.new_value || '-')}</td></tr>`).join('') || '<tr><td colspan="7" class="empty">ยังไม่มีประวัติแก้ไข</td></tr>'}</tbody></table></div></div>`;
      }
    };
    $$('#jdTabs button', root).forEach((b) => b.onclick = () => { tab = b.dataset.tab; $$('#jdTabs button', root).forEach((x) => x.classList.toggle('active', x === b)); if (opt.pageMode) history.replaceState(null, '', `#/jobs/${id}?tab=${tab}`); draw(); });
    $$('#jdActions [data-act]', root).forEach((b) => b.onclick = async () => {
      const a = b.dataset.act;
      if (a === 'assign') return assignDialog(job, reload);
      if (a === 'edit') { const pg = $('#page'); if (pg) { history.replaceState(null, '', `#/jobs/${job.id}`); pageJobForm(pg, job); } return; }
      if (a === 'resolve') { const n = await T.prompt('แก้ไขปัญหาแล้ว', 'บันทึกการแก้ไข'); if (n == null) return; try { await T.auth('tnj_problem_resolve', { p_job_id: job.id, p_note: n }); T.toast('กลับสู่สถานะปกติแล้ว', 'ok'); reload(); } catch (e) { T.err(e); } return; }
      // 🏁 ปิดงาน หน้า JOB: ไม่เรียก COMPLETED ตรงอีกต่อไป — ใช้ Guard กลาง + หน้าต่างปิดงานเดียวกับ Timeline แล้วปิดทุกตู้ที่ยังเปิดด้วย ✅ ปิดงาน (Server ปิด JOB เมื่อครบทุกตู้)
      if (a === 'close') {
        const openCt = hlContainers(job).filter((c) => !ctClosed(job, c));
        if (!openCt.length) { T.toast('ทุกตู้ปิดงานครบแล้ว', 'info'); reload(); return; }
        const bad = openCt.filter((c) => !canCloseTransportJob(job, c).ok);
        if (bad.length) { T.toast(`${HL_NOEXIT}${hlContainers(job).length > 1 ? ` (ตู้ ${bad.map((c) => ctBadge(c.no)).join(', ')})` : ''}`, 'err', 6000); return; }
        const warn = !m.end_mileage ? '<div class="alert warn">⚠ งานนี้ยังไม่ได้บันทึกไมล์หลัง — ปิดงานได้ แต่จะติดสถานะ "ข้อมูลไม่ครบ"</div>' : '';
        const bill = await hlCloseDialog(job, openCt, `<b>${h(T.jobRef(job))}</b>${hlContainers(job).length > 1 ? ` (${openCt.length} ตู้ที่ยังเปิด)` : ''}`, !isNarrow(), warn); if (bill === undefined) return;
        try { T.loading(true); const at = new Date(Date.now() + (T.server.offsetMs || 0)).toISOString();
          for (const c of openCt) { const r = c.id ? await T.auth('tnj_container_status', { p_job_id: job.id, p_container_id: c.id, p_event_at: at, p_status: HL_CLOSE, p_note: null }, { silent: true }) : await T.auth('tnj_timeline_status', { p_job_id: job.id, p_event_at: at, p_status: HL_CLOSE, p_note: null }, { silent: true }); await hlSaveBill(r.timeline_id, bill); }
          T.toast('ปิดงานแล้ว', 'ok'); reload(); } catch (e) { T.err(e); reload(); } finally { T.loading(false); } return; }
      if (a === 'cancel') { const r = await T.prompt('ยกเลิกงาน', 'เหตุผลการยกเลิก'); if (!r) return; try { await T.auth('tnj_job_cancel', { p_job_id: job.id, p_reason: r }); T.toast('ยกเลิกงานแล้ว', 'ok'); reload(); } catch (e) { T.err(e); } }
    });
    draw();
    if (opt.pageMode) { T.subscribe('tnj:job:' + job.id, T.debounce(reload, 1200)); if (live) { T.subscribe('tnj:office', T.debounce((p) => { if (p && p.job_id === job.id) reload(); }, 1200)); T.subscribe('tnj:gps', T.debounce((p) => { if (p && p.job_id === job.id && tab === 'gps') reload(); }, 3000)); T.every('jobdetail', 60000, reload); } }
  }
  function timelineHtml(tl, admin) {
    if (!tl.length) return '<div class="empty">ยังไม่มี Timeline</div>';
    return `<ul class="tl">${tl.map((t) => `<li class="${h(t.event_type)}" data-tl="${t.id}"><div class="flex flex-wrap"><span class="t">${T.fmtDT(t.event_at)}</span><span class="ttl">${h(t.title)}</span>${t.status ? T.badge(t.status) : ''}</div><div class="meta">${h(t.actor_name || '')} ${t.actor_role ? '(' + h(t.actor_role) + ')' : ''}${t.latitude != null ? ` · <a href="https://www.google.com/maps?q=${t.latitude},${t.longitude}" target="_blank" rel="noopener">📍 ตำแหน่ง</a>` : ''}${t.files && t.files.length ? ' · ' + t.files.map((f) => `<a href="#" data-tf="${f.id}">📎 ${h(f.file_name)}</a>`).join(' ') : ''}${admin ? ` · <a href="#" data-te="${t.id}">✏️</a>${t.event_type !== 'STATUS' ? ` <a href="#" data-td="${t.id}">🗑</a>` : ''}` : ''}</div>${t.note || t.problem_detail ? `<div class="note">${h(t.note || t.problem_detail)}</div>` : ''}</li>`).join('')}</ul>`;
  }
  function bindTimeline(root, job, reload) {
    $$('[data-tf]', root).forEach((a) => a.onclick = (e) => { e.preventDefault(); const f = job.files.find((x) => x.id === a.dataset.tf); if (f) T.files.preview(f); });
    $$('[data-te]', root).forEach((a) => a.onclick = (e) => { e.preventDefault(); const t = job.timeline.find((x) => x.id === a.dataset.te); T.modal({ title: 'แก้ไข Timeline (บันทึก Audit)', size: 's', body: `<div class="field"><label>เวลา</label><input type="datetime-local" class="inp" id="teAt" value="${T.toISODateTimeLocal(new Date(t.event_at))}"></div><div class="field"><label>หมายเหตุ</label><textarea class="inp" id="teNote">${h(t.note || '')}</textarea></div>`, foot: `<button class="btn" data-close>ยกเลิก</button><button class="btn btn-p" id="teGo">บันทึก</button>`, onOpen: (el, close) => { $('#teGo', el).onclick = async () => { try { await T.auth('tnj_timeline_edit', { p_timeline_id: t.id, p_note: $('#teNote', el).value.trim() || null, p_event_at: new Date($('#teAt', el).value).toISOString() }); T.toast('บันทึกแล้ว', 'ok'); close(); reload(); } catch (er) { T.err(er); } }; } }); });
    $$('[data-td]', root).forEach((a) => a.onclick = async (e) => { e.preventDefault(); const r = await T.prompt('ลบรายการ Timeline', 'เหตุผล'); if (!r) return; try { await T.auth('tnj_timeline_delete', { p_timeline_id: a.dataset.td, p_reason: r }); T.toast('ลบแล้ว', 'ok'); reload(); } catch (er) { T.err(er); } });
  }

  /* ---------- full map ---------- */
  // 🗺️ แผนที่ GPS — ข้อมูลเดิม: tnj_live_vehicles (ตำแหน่งล่าสุด) + tnj_gps_route (GPS History ของ JOB ที่รถกำลังวิ่ง) + Master รถ · ไม่สร้างพิกัดเอง
  const GM_ST = { run: ['🟢', 'กำลังวิ่ง', 'run'], park: ['🟠', 'จอด', 'park'], off: ['⚪', 'Offline', 'off'] };
  const gmSt = (lv) => { if (!lv || lv.lat == null || lv.gps_stale) return 'off'; return (Number(lv.speed || 0) * 3.6) >= 1 ? 'run' : 'park'; };
  const gmIcon = (plate, st, sel) => L.divIcon({ className: 'truck-marker gm-mk', html: `<div class="gm-pin ${st}${sel ? ' sel' : ''}"><div class="gm-plate">${h(plate)}</div><div class="gm-truck">🚛</div></div>`, iconSize: [96, 52], iconAnchor: [48, 52], popupAnchor: [0, -50] });
  const gmTime = (t) => { if (!t) return '-'; const b = bkk(t), today = bkk(new Date(Date.now() + (T.server.offsetMs || 0)).toISOString()).date; return b.date === today ? b.time : `${hlDMY(b.date)} ${b.time}`; };
  async function pageMap(page) {
    const lf = T.leaflet(); lf.catch(() => { }); await loadMasters(); // ดูอย่างเดียว: ใช้ Cache 60 วิ (หน้าจัดการข้อมูล/ฟอร์ม ยังโหลดใหม่ทุกครั้ง)
    page.innerHTML = `<div class="page-head"><h1>แผนที่ GPS</h1><div class="flex flex-wrap gm-bar"><label class="gm-lbl" for="gmPlate">ทะเบียนรถ</label><select class="inp" id="gmPlate"><option value="">ทั้งหมด</option></select><span class="small muted" id="gmUpd"></span></div></div>
      <div class="gm-wrap"><div class="card gm-mapcard"><div class="map tall" id="gmMap"></div><div class="small muted gm-route" id="gmRoute"></div></div>
      <div class="card gm-side"><div class="gm-sum" id="gmSum"></div><div id="gmList"></div></div></div>`;
    await lf; if (!$('#gmMap')) return; const map = mkMap($('#gmMap')); const layer = L.layerGroup().addTo(map), rLayer = L.layerGroup().addTo(map); const mk = {}; let rows = [], sel = '', fitted = false, routeJob = null;
    const popup = (x) => { const lv = x.live || {}; const [ic, lb] = GM_ST[x.st]; return `<div class="gm-pop"><div><span class="muted">ทะเบียน:</span> <b>${h(x.plate)}</b></div><div><span class="muted">คนขับ:</span> ${h(x.driver || '-')}</div><div><span class="muted">สถานะ:</span> ${ic} ${lb}</div><div><span class="muted">ความเร็ว:</span> ${lv.lat != null ? Math.round(Number(lv.speed || 0) * 3.6) + ' กม./ชม.' : '-'}</div>
      <div><span class="muted">ตำแหน่งล่าสุด:</span> ${lv.lat != null ? `<a target="_blank" rel="noopener" href="https://www.google.com/maps?q=${lv.lat},${lv.lng}">${Number(lv.lat).toFixed(5)}, ${Number(lv.lng).toFixed(5)}</a>` : '-'}</div><div><span class="muted">อัปเดตล่าสุด:</span> ${gmTime(lv.last_gps_at)}</div>${lv.job_id ? `<div><span class="muted">งาน:</span> <a href="#/jobs/${lv.job_id}">${h(lv.customer_name || 'ดูงาน')}</a></div>` : ''}
      <button type="button" class="btn btn-sm btn-p gm-rt" data-route="${h(x.plate)}">ดูเส้นทาง</button></div>`; };
    const drawRoute = async () => {
      rLayer.clearLayers(); const x = rows.find((r) => r.plate === sel); const info = $('#gmRoute'); if (!info) return;
      if (!x) { routeJob = null; info.textContent = ''; return; }
      if (!x.live || !x.live.job_id) { routeJob = null; info.textContent = `${x.plate}: ไม่มีงานที่กำลังวิ่ง — ไม่มีประวัติเส้นทาง GPS`; return; }
      routeJob = x.live.job_id; let r; try { r = await T.auth('tnj_gps_route', { p_job_id: routeJob }, { silent: true }); } catch (e) { info.textContent = T.parseErr(e).text; return; }
      if (sel !== x.plate || !$('#gmRoute')) return; rLayer.clearLayers(); const pts = (r.points || []).map((p) => [p.lat, p.lng]);
      if (pts.length) { L.polyline(pts, { color: '#1E6FE8', weight: 4, opacity: .85 }).addTo(rLayer);
        (r.points || []).forEach((p) => L.circleMarker([p.lat, p.lng], { radius: 3, color: '#1E6FE8', fillOpacity: .9, weight: 1 }).bindTooltip(`${gmTime(p.t)}${p.speed != null ? ' · ' + Math.round(p.speed * 3.6) + ' กม./ชม.' : ''}`).addTo(rLayer));
        L.marker(pts[0], { icon: L.divIcon({ className: 'truck-marker', html: '<div class="gm-start">เริ่ม</div>', iconSize: [40, 20], iconAnchor: [20, 10] }) }).bindTooltip(`จุดเริ่มต้น · ${gmTime(r.points[0].t)}`).addTo(rLayer); }
      info.textContent = pts.length ? `เส้นทาง ${x.plate} · ${x.live.customer_name || ''} ${x.live.container_no || ''} · จุด GPS ${pts.length} จุด · เริ่ม ${gmTime(r.points[0].t)} → ล่าสุด ${gmTime(r.points[pts.length - 1].t)}` : `${x.plate}: ยังไม่มีประวัติ GPS ของงานนี้`;
    };
    const focus = (plate, fromList) => { sel = plate || ''; $('#gmPlate').value = sel; Object.entries(mk).forEach(([p, m]) => { const x = rows.find((r) => r.plate === p); if (x) m.setIcon(gmIcon(p, x.st, p === sel)); });
      if (!sel) { const pts = Object.values(mk).map((m) => m.getLatLng()); if (pts.length) map.fitBounds(pts, { padding: [40, 40], maxZoom: 13 }); map.closePopup(); }
      else { const m = mk[sel]; if (m) { map.setView(m.getLatLng(), 15); m.openPopup(); } else if (fromList !== false) T.toast(`ไม่มีตำแหน่ง GPS ของ ${sel}`, 'warn'); }
      drawList(); drawRoute(); };
    const drawList = () => { if (!$('#gmList')) return; const cnt = { run: 0, park: 0, off: 0 }; rows.forEach((x) => cnt[x.st]++);
      $('#gmSum').innerHTML = `<span class="m-chip all">ทั้งหมด ${rows.length}</span><span class="m-chip on">🟢 กำลังวิ่ง ${cnt.run}</span><span class="m-chip park">🟠 จอด ${cnt.park}</span><span class="m-chip">⚪ Offline ${cnt.off}</span>`;
      $('#gmList').innerHTML = rows.map((x) => { const [ic, lb, cl] = GM_ST[x.st]; const lv = x.live || {};
        return `<div class="gm-item${x.plate === sel ? ' active' : ''}" data-plate="${h(x.plate)}"><div class="gm-ip">${h(x.plate)}</div><div class="small">${h(x.driver || '-')}</div><div class="small"><span class="gm-st ${cl}">${ic} ${lb}</span>${x.st === 'run' ? ` · ${Math.round(Number(lv.speed || 0) * 3.6)} กม./ชม.` : ''}</div><div class="xs muted">${lv.lat != null ? 'อัปเดต ' + gmTime(lv.last_gps_at) : 'ไม่มีข้อมูล GPS ล่าสุด'}</div></div>`; }).join('') || '<div class="empty">ไม่มีรถ</div>';
      $$('#gmList .gm-item').forEach((c) => c.onclick = () => focus(c.dataset.plate)); };
    const load = async () => { try {
      const d = await T.auth('tnj_live_vehicles', {}, { silent: true }); if (!$('#gmList')) return; T.server.offsetMs = new Date(d.server_time).getTime() - Date.now();
      const live = d.vehicles || []; const drvOf = (vid) => (M.drivers.find((x) => x.default_vehicle_id === vid) || {}).full_name;
      const lvOf = (plate) => live.filter((x) => x.license_plate === plate).sort((a, b) => String(b.last_gps_at || '').localeCompare(String(a.last_gps_at || '')))[0];
      rows = M.vehicles.map((v) => { const lv = lvOf(v.license_plate); return { plate: v.license_plate, driver: (lv && lv.driver_name) || drvOf(v.id) || '', live: lv, st: gmSt(lv) }; });
      live.filter((lv) => lv.license_plate && !rows.some((x) => x.plate === lv.license_plate)).forEach((lv) => rows.push({ plate: lv.license_plate, driver: lv.driver_name, live: lvOf(lv.license_plate), st: gmSt(lvOf(lv.license_plate)) }));
      rows.sort((a, b) => a.plate.localeCompare(b.plate));
      const opt = $('#gmPlate'); const cur = opt.value; opt.innerHTML = '<option value="">ทั้งหมด</option>' + rows.map((x) => `<option value="${h(x.plate)}">${h(x.plate)}</option>`).join(''); opt.value = rows.some((x) => x.plate === cur) ? cur : '';
      // Marker เดิมเลื่อนไปตำแหน่งใหม่ (setLatLng) — ไม่สร้างใหม่ / ไม่ Reload หน้า
      const seen = new Set();
      rows.forEach((x) => { const lv = x.live; if (!lv || lv.lat == null) return; seen.add(x.plate); const ll = [lv.lat, lv.lng];
        if (mk[x.plate]) { mk[x.plate].setLatLng(ll); mk[x.plate].setIcon(gmIcon(x.plate, x.st, x.plate === sel)); mk[x.plate].setPopupContent(popup(x)); if (mk[x.plate].isPopupOpen()) bindPop(mk[x.plate].getPopup()); }
        else mk[x.plate] = L.marker(ll, { icon: gmIcon(x.plate, x.st, x.plate === sel), title: x.plate }).bindPopup(popup(x), { minWidth: 220 }).addTo(layer); });
      Object.keys(mk).forEach((p) => { if (!seen.has(p)) { layer.removeLayer(mk[p]); delete mk[p]; } });
      const pts = Object.values(mk).map((m) => m.getLatLng()); if (!fitted && pts.length && !sel) { fitted = true; map.fitBounds(pts, { padding: [40, 40], maxZoom: 13 }); }
      $('#gmUpd').textContent = `อัปเดตล่าสุด ${gmTime(d.server_time)} น.`;
      drawList(); if (sel) { const x = rows.find((r) => r.plate === sel); if (x && x.live && x.live.job_id === routeJob) drawRoute(); else if (x) drawRoute(); }
    } catch (e) { console.warn(e); } };
    function bindPop(pp) { const el = pp && pp.getElement(); const b = el && el.querySelector('[data-route]'); if (b) b.onclick = () => focus(b.dataset.route); }
    map.on('popupopen', (e) => bindPop(e.popup));
    $('#gmPlate').onchange = (e) => focus(e.target.value);
    T.gpsMap = { reload: load, focus };
    await load(); T.subscribe('tnj:gps', T.debounce(load, 1500)); T.subscribe('tnj:office', T.debounce(load, 1500)); T.every('gpsmap', 15000, load);
  }

  /* ---------- schedule ---------- */
  async function pageSchedule(page, r) {
    await loadMasters(); const start = r.q.from || T.todayISO(); const d0 = new Date(start); const d1 = new Date(d0); d1.setDate(d1.getDate() + 6); const to = r.q.to || `${d1.getFullYear()}-${T.pad(d1.getMonth() + 1)}-${T.pad(d1.getDate())}`;
    page.innerHTML = `<div class="page-head"><h1>ตารางงาน</h1><div class="flex"><input type="date" class="inp" id="scFrom" value="${start}"><span>ถึง</span><input type="date" class="inp" id="scTo" value="${to}"><select class="inp" id="scDrv">${opts(M.drivers, 'id', 'full_name', r.q.driver_id, 'คนขับทั้งหมด')}</select><button class="btn btn-p" id="scGo">แสดง</button></div></div><div id="scBody"></div>`;
    $('#scGo').onclick = () => T.go(`schedule?from=${$('#scFrom').value}&to=${$('#scTo').value}&driver_id=${$('#scDrv').value}`);
    const load = async () => { try { const d = await T.auth('tnj_job_list', { p: { date_from: start, date_to: to, driver_id: r.q.driver_id || '', page_size: 500 } }, { silent: true }); const by = {}; d.rows.forEach((j) => { (by[j.pickup_date || j.job_date] = by[j.pickup_date || j.job_date] || []).push(j); }); const days = Object.keys(by).sort();
      $('#scBody').innerHTML = days.length ? days.map((day) => `<div class="card mb2"><div class="card-h"><h3>📅 ${T.fmtD(day)} <span class="muted small">(${by[day].length} งาน)</span></h3></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>เวลารับ</th><th>ลูกค้า</th><th>Container</th><th>ท่ารับ</th><th>โรงงาน (เวลา)</th><th>คืนตู้ (เวลา)</th><th>รถ / คนขับ</th><th>Status</th></tr></thead><tbody>${by[day].sort((a, b) => String(a.pickup_time).localeCompare(String(b.pickup_time))).map((j) => `<tr class="click" data-job="${j.id}"><td class="b">${T.fmtT(j.pickup_time)}</td><td>${h(j.customer_name)}</td><td>${h(j.container_no || '-')}</td><td>${h(j.pickup_location_text)}</td><td>${h(j.factory_location_text)} ${j.factory_time ? '(' + T.fmtT(j.factory_time) + ')' : ''}</td><td>${h(j.return_location_text)} (${T.fmtD(j.return_date)} ${T.fmtT(j.return_time)})</td><td>${h(j.license_plate || '-')} / ${h(j.driver_name || '-')}</td><td>${T.badge(j.status)}</td></tr>`).join('')}</tbody></table></div></div>`).join('') : '<div class="empty">ไม่มีงานในช่วงวันที่เลือก</div>'; bindJobRows($('#scBody')); } catch (e) { T.err(e); } };
    load(); T.subscribe('tnj:office', T.debounce(load, 1500));
  }

  /* ---------- ⛽ ไมล์รถ / น้ำมัน — Clone MODE Transport (ระบบ NJ Transport · ตาราง fuel_logs เดิม) ---------- */
  // สูตร/ค่าคงที่/ข้อความ ยกจาก Source ต้นแบบ (index.html: VEHICLES L2080, MIN_KPL L2091, kplStatus L2094, MNAMES L2105, fmt L2122, recalcEntry L2360, save L2492, updateStats L2593, groupByPlate L2757, buildMonthlyChart L2786, buildChart L2925, Excel L3257, openEdit L3397, calcFuel L3790)
  const FL_VEHICLES = [{ plate: '74-3116', driver: 'มนตรี' }, { plate: '74-2273', driver: 'ชัยวัตร' }, { plate: '74-3114', driver: 'สมบูรณ์' }, { plate: '74-2271', driver: 'เจนชัย' }, { plate: '74-2275', driver: 'น้อย' }];
  const FL_MIN_KPL = 3.00;
  const FL_PALETTE = ['#f5a623', '#4a9eff', '#3dba74', '#e05252', '#a855f7', '#ff6b6b', '#00d4aa'];
  const FL_MNAMES = { km_per_liter: 'กม./ลิตร', cost_per_km: 'บาท/กม.', distance_km: 'ระยะทางรวม (กม.)', total_cost: 'ต้นทุนน้ำมันรวม (บาท)', liters: 'ลิตรรวม', selling_price: 'ราคาขายรวม (บาท)', net_profit: 'กำไร/ขาดทุนสุทธิ (บาท)' };
  const FL_TH_MONTHS = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
  const FL_LIB = { chart: 'https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js', dl: 'https://cdn.jsdelivr.net/npm/chartjs-plugin-datalabels@2.2.0/dist/chartjs-plugin-datalabels.min.js', xs: 'https://cdn.jsdelivr.net/npm/xlsx-js-style@1.2.0/dist/xlsx.bundle.js' };
  const flFmt = (v, d = 2) => Number(v || 0).toLocaleString('th-TH', { minimumFractionDigits: d, maximumFractionDigits: d });
  const flGd = (p) => (FL_VEHICLES.find((v) => v.plate === p) || {}).driver || '';
  function flKplStatus(kpl) {
    const v = Number(kpl || 0); const diff = +(v - FL_MIN_KPL).toFixed(2);
    if (v <= 0) return { ok: null, icon: '—', text: 'รอข้อมูล', diff: 0, color: 'var(--muted)' };
    if (v >= FL_MIN_KPL) return { ok: true, icon: '✅', text: 'ผ่านเกณฑ์', diff, color: 'var(--green)' };
    return { ok: false, icon: '⚠️', text: 'ต่ำกว่าเกณฑ์', diff, color: 'var(--red)' };
  }
  const flBkkToday = () => new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
  const flLoadScript = (src) => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('โหลดไลบรารีไม่สำเร็จ (ตรวจอินเทอร์เน็ต): ' + src)); document.head.appendChild(s); });
  let flChartReady = null, flXS = null;
  // SheetJS (Export Excel) โหลดเมื่อกด Export ครั้งแรก — ไม่โหลดตอนเปิดระบบ (ไฟล์ ~880 KB)
  const XLSX_URL = 'https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js'; let xlsxReady = null;
  const EXCELJS_URL = 'https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js'; let excelJsReady = null; // local200: Excel แบบตกแต่ง (สี / SUM / Freeze / ตั้งค่าหน้าพิมพ์)
  const ensureExcelJs = () => { if (window.ExcelJS && window.ExcelJS.Workbook) return Promise.resolve(window.ExcelJS); if (!excelJsReady) excelJsReady = flLoadScript(EXCELJS_URL).then(() => window.ExcelJS).catch((e) => { excelJsReady = null; throw e; }); return excelJsReady; };
  const ensureXlsx = () => { if (window.XLSX && window.XLSX.utils) return Promise.resolve(window.XLSX); if (!xlsxReady) xlsxReady = flLoadScript(XLSX_URL).then(() => window.XLSX).catch((e) => { xlsxReady = null; throw e; }); return xlsxReady; };
  function flEnsureChart() {
    if (!flChartReady) flChartReady = (async () => {
      if (!window.Chart) await flLoadScript(FL_LIB.chart);
      if (!window.ChartDataLabels) await flLoadScript(FL_LIB.dl);
      Chart.register(ChartDataLabels);
      Chart.register({ id: 'minKplLine', afterDatasetsDraw(chart, args, opts) {
        if (!opts || !opts.show) return; const value = opts.value || 3.00; const isH = chart.options.indexAxis === 'y'; const { ctx, chartArea, scales } = chart; const vs = isH ? scales.x : scales.y; if (!vs) return; const pos = vs.getPixelForValue(value);
        ctx.save(); ctx.strokeStyle = 'rgba(224,82,82,.85)'; ctx.lineWidth = 1.5; ctx.setLineDash([6, 4]); ctx.beginPath();
        if (isH) { ctx.moveTo(pos, chartArea.top); ctx.lineTo(pos, chartArea.bottom); } else { ctx.moveTo(chartArea.left, pos); ctx.lineTo(chartArea.right, pos); } ctx.stroke();
        ctx.setLineDash([]); ctx.fillStyle = 'rgba(224,82,82,.95)'; ctx.font = "bold 10px 'Sarabun',sans-serif"; const text = `เกณฑ์ขั้นต่ำ ${value.toFixed(2)} กม./ลิตร`; const tw = ctx.measureText(text).width;
        if (isH) ctx.fillText(text, pos + 4, chartArea.top + 12); else ctx.fillText(text, chartArea.right - tw - 6, pos - 4); ctx.restore(); } });
    })().catch((e) => { flChartReady = null; throw e; });
    return flChartReady;
  }
  async function flEnsureXlsxStyle() { // xlsx-js-style แยกจาก SheetJS เดิมของระบบ (คืนค่า window.XLSX เดิม)
    if (flXS) return flXS; const orig = window.XLSX; try { await flLoadScript(FL_LIB.xs); flXS = window.XLSX; } finally { window.XLSX = orig; } return flXS;
  }
  // ฟอร์มบันทึก/แก้ไข (field เดียวกับ Source: f_* / e_*)
  function flFormHtml(px, edit) {
    const plateOpts = `<option value="">-- เลือกทะเบียน --</option>` + FL_VEHICLES.map((v) => `<option value="${v.plate}">${v.plate} (${v.driver})</option>`).join('');
    const cc = edit ? `<div class="inline-row"><div class="field"><label>ชื่อบริษัท</label><input class="inp" id="${px}_company" placeholder="เช่น บริษัท ABC จำกัด"></div><div class="field"><label>เบอร์ตู้</label><input class="inp" id="${px}_container" placeholder="เช่น TCNU1234567"></div></div>` : `<input type="hidden" id="${px}_company" value=""><input type="hidden" id="${px}_container" value="">`;
    return `<input type="hidden" id="${px}_runno">${edit ? `<input type="hidden" id="${px}_id">` : ''}<input type="hidden" id="${px}_cost_total">${cc}
      <div class="inline-row"><div class="field"><label>ทะเบียนรถ <span class="req">*</span></label><select class="inp" id="${px}_plate">${plateOpts}</select></div><div class="field"><label>ผู้ขับ <span class="req">*</span></label><input class="inp ro" id="${px}_driver" readonly></div><div class="field"><label>วันที่ <span class="req">*</span></label><input type="date" class="inp" id="${px}_date"></div></div>
      <div class="inline-row"><div class="field"><label>สถานที่วิ่ง</label><input class="inp" id="${px}_route" list="flRouteList" placeholder="พิมพ์หรือเลือกสถานที่..."></div><div class="field"><label>Job / BL</label><input class="inp" id="${px}_job" placeholder="เลข Job หรือ BL"></div></div>
      <div class="inline-row"><div class="field"><label>ไมล์ก่อนเติม</label><input type="number" class="inp" id="${px}_mb"></div><div class="field"><label>ไมล์หลังเติม</label><input type="number" class="inp" id="${px}_ma"></div><div class="field"><label>ระยะทาง (กม.) ⚡ อัตโนมัติ</label><input class="inp ro" id="${px}_dist" readonly></div></div>
      <div class="inline-row"><div class="field"><label>ราคารวมน้ำมัน (บาท)</label><input type="number" step="0.01" class="inp" id="${px}_tc"></div><div class="field"><label>ราคาต่อลิตร (บาท)</label><input type="number" step="0.01" class="inp" id="${px}_ppl"></div><div class="field"><label>จำนวนลิตร ⚡ อัตโนมัติ</label><input type="number" class="inp ro" id="${px}_lt" readonly></div></div>
      <div class="inline-row" style="display:none"><div class="field"><label>ราคาขาย (บาท)</label><input type="number" class="inp" id="${px}_sell"></div><div class="field"><label>ค่าใช้จ่ายอื่น (บาท)</label><input type="number" class="inp" id="${px}_other"></div></div>
      <div class="inline-row" style="display:none"><div class="field"><label>เงินล่วงหน้า (บาท)</label><input type="number" class="inp" id="${px}_adv"></div><div class="field"><label>ค่าเที่ยว (บาท)${edit ? ' 10%' : ''}</label><input type="number" class="inp" id="${px}_trip"></div></div>
      <div class="fl-kpl" id="${px}_kpl_box"><div class="xs muted">สถานะ กม./ลิตร — เกณฑ์ขั้นต่ำ 3.00</div><div class="flex between"><div id="${px}_kpl_status">— รอข้อมูล</div><div class="fl-kpl-v" id="${px}_kpl_val">—</div></div></div>
      <div class="field mt1"><label id="${px}_net_label">⚡ ยอดสุทธิ (บาท)</label><input class="inp ro" id="${px}_net" readonly></div>
      <div class="field"><label>หมายเหตุ</label><textarea class="inp" id="${px}_note" rows="1"></textarea></div>
      <div class="alert err hidden" id="${px}_err"></div><datalist id="flRouteList"></datalist>`;
  }
  // ===== สูตรกลาง (ตัวเดียว) — หน้าจอ / Dashboard / ตัวกรอง / กราฟ / Excel / ฟอร์มบันทึก ใช้ร่วมกัน · เกณฑ์คงที่ 3.00 กม./ลิตร =====
  // ระยะทาง = ไมล์หลัง − ไมล์ก่อน · ลิตร = ยอดเงิน ÷ ราคา/ลิตร · กม./ลิตร = ระยะทาง ÷ ลิตร · บาท/กม. = ยอดเงิน ÷ ระยะทาง
  // ลิตรควรใช้ = ระยะทาง ÷ 3 · ลิตรเกิน = MAX(0, ลิตรจริง − ลิตรควรใช้) · เงินหัก = ลิตรเกิน × ราคา/ลิตร (คิดเฉพาะ ต่ำกว่าเกณฑ์ + ข้อมูลครบ)
  // กันหาร 0 / NaN / Infinity: ค่าที่หาไม่ได้ = null (แสดง —) · ระยะทาง 0 / ไมล์หลัง < ไมล์ก่อน / ข้อมูลไม่ครบ → ไม่คิดเงินหัก
  const flN = (v) => { if (v === '' || v == null) return null; const n = Number(v); return isFinite(n) ? n : null; };
  const flR = (v, d = 2) => +Number(v).toFixed(d);
  function flMetrics(mbIn, maIn, tcIn, pplIn, ltIn) {
    const mb = flN(mbIn), ma = flN(maIn), tc0 = flN(tcIn), ppl0 = flN(pplIn), lt0 = flN(ltIn);
    const neg = [mb, ma, tc0, ppl0, lt0].some((v) => v != null && v < 0);
    const err = neg ? 'ค่าตัวเลขติดลบไม่ได้' : (ma != null && ma > 0 && mb != null && ma < mb) ? 'ไมล์หลังน้อยกว่าไมล์ก่อน' : '';
    const tc = !neg && tc0 > 0 ? tc0 : 0; let ppl = !neg && ppl0 > 0 ? ppl0 : 0; const ltRaw = !neg && lt0 > 0 ? lt0 : 0;
    if (!(ppl > 0) && tc > 0 && ltRaw > 0) ppl = tc / ltRaw;
    const dist = !err && ma != null && mb != null && ma > 0 && ma > mb ? flR(ma - mb) : 0;
    const lt = tc > 0 && ppl > 0 ? flR(tc / ppl) : ltRaw > 0 ? flR(ltRaw) : 0;
    const kpl = !err && dist > 0 && lt > 0 ? flR(dist / lt) : null;
    const cpk = !err && dist > 0 && tc > 0 ? flR(tc / dist) : null;
    const state = err ? 'bad' : kpl != null ? (kpl >= FL_MIN_KPL ? 'ok' : 'low') : (dist > 0 || lt > 0 || tc > 0) ? 'bad' : 'wait';
    const expected = kpl != null ? dist / FL_MIN_KPL : 0;
    const excess = state === 'low' ? Math.max(0, lt - expected) : 0;
    const penalty = state === 'low' && ppl > 0 ? excess * ppl : 0;
    return { dist, lt, ppl: ppl > 0 ? ppl : 0, tc, kpl, cpk, expected, excess, penalty, state, err };
  }
  // สถานะ: [ไอคอน, ข้อความหน้าจอ, สี badge, ข้อความ Excel (ตามต้นแบบ: ปกติ / ต้องหักเงิน)]
  const FL_ST = { ok: ['✅', 'ผ่านเกณฑ์', 'green', 'ปกติ'], low: ['⚠️', 'ต่ำกว่าเกณฑ์', 'red', 'ต้องหักเงิน'], bad: ['❗', 'ข้อมูลไม่ครบ', 'amber', 'ข้อมูลไม่ครบ'], wait: ['—', 'รอข้อมูล', 'gray', 'รอข้อมูล'], none: ['🔵', 'ไม่เติม', 'blue', 'ไม่เติม'] };
  // สถานะการเติม (RUN-25 · เลือกเองในคอลัมน์ "สถานะ" · บันทึกถาวรใน transport_fuel_status) — ไม่แก้ค่าไมล์ / ลิตร / ค่าน้ำมันที่บันทึกไว้
  //   FILLED เติมแล้ว = คำนวณตามสูตรเดิม (flMetrics) · NONE ไม่เติม / WAIT รอข้อมูล = ไม่คำนวณ กม./ลิตร · บาท/กม. · เงินหัก · ไม่นับต่ำกว่าเกณฑ์
  //   แถวที่ยังไม่เคยเลือก: มีลิตรหรือค่าน้ำมันแล้ว = เติมแล้ว (ไม่เปลี่ยนข้อมูลเติมเดิมเป็นรอข้อมูล) · ไม่มี = รอข้อมูล
  const FL_FS = { FILLED: ['🟢', 'เติมแล้ว'], NONE: ['🔵', 'ไม่เติม'], WAIT: ['🟡', 'รอข้อมูล'] };
  const flFsDefault = (c) => (c.lt > 0 || c.tc > 0 ? 'FILLED' : 'WAIT');
  const flGate = (c, fs) => (fs === 'FILLED' ? c : Object.assign({}, c, { kpl: null, cpk: null, expected: 0, excess: 0, penalty: 0, state: fs === 'NONE' ? 'none' : 'wait', rate: false })); // rate:false = ไม่ใช้ค่าในอัตราเฉลี่ย (บาท/ลิตร · กม./ลิตร · บาท/กม.)
  const flFillState = (c) => (c.state === 'wait' ? 'bad' : c.state); // เลือก "เติมแล้ว" แต่ยังไม่มีตัวเลข = ข้อมูลไม่ครบ
  // รายการตู้ของ JOB ที่ปิดงานแล้ว (RUN-26 tnj_fuel_report_units: 1 แถว / ตู้) → หน่วยรายงาน 1 แถว / รถ 1 คัน ของ JOB
  //   ตู้ใน JOB เดียวกัน ทะเบียน + วันที่กำหนดส่ง เดียวกัน = รวมเป็นแถวเดียว (ไม่ซ้ำตามจำนวนตู้) · ต่างทะเบียน = แยกแถว (ไม่รวมรถต่างคัน)
  //   ไมล์ (ระดับ JOB) = แถวรถหลักของ JOB (มีตู้ 1) เท่านั้น · น้ำมัน = ใบเสร็จจริงตามรถ (vehicle_id) · ใบเสร็จไม่ระบุรถ / รถไม่ตรงตู้ใด = รถหลัก (ไม่นับซ้ำ)
  const flPlateKey = (u) => { const p = String(u.license_plate || '').replace(/\s+/g, '').toUpperCase(); return p ? 'P:' + p : u.vehicle_id ? 'V:' + u.vehicle_id : ''; };
  function flBuildUnits(rows) {
    const byJob = new Map(); (rows || []).forEach((r) => { if (!r || r.job_id == null) return; if (!byJob.has(r.job_id)) byJob.set(r.job_id, []); byJob.get(r.job_id).push(r); });
    const out = [];
    byJob.forEach((us) => {
      us.sort((a, b) => Number(a.seq) - Number(b.seq)); const merged = [], mk = new Map();
      us.forEach((u) => { const pk = flPlateKey(u); const k = (pk || 'S:' + u.seq) + '|' + (u.factory_date || '');
        const x = mk.get(k); if (x) { x.seqs.push(Number(u.seq)); if (u.container_no) x.containers.push(u.container_no); return; }
        const y = Object.assign({}, u, { seqs: [Number(u.seq)], containers: u.container_no ? [u.container_no] : [], f_l: 0, f_a: 0, f_n: 0, hasFuel: false }); mk.set(k, y); merged.push(y); });
      const main = merged.find((m) => m.seqs.includes(1)) || merged[0];
      merged.forEach((m) => { m.isMain = m === main; m.unitKey = 'JOB:' + (m.isMain ? m.job_id : m.container_id); m.otherVeh = merged.filter((o) => o !== m && o.vehicle_id).map((o) => o.vehicle_id); });
      (us[0].fuel || []).forEach((g) => { const t = (g.vehicle_id && merged.find((m) => !m.isMain && m.vehicle_id === g.vehicle_id)) || main; t.f_l += Number(g.liters) || 0; t.f_a += Number(g.amount) || 0; t.f_n += Number(g.n) || 0; t.hasFuel = true;
        const lt = Date.parse(g.last_at || ''); if (isFinite(lt) && !(t.f_last >= lt)) t.f_last = lt; });
      out.push(...merged);
    });
    return out;
  }
  // รถ 1 คัน / 1 วัน / 1 รายการ: กลุ่ม = วันที่กำหนดส่ง (factory_date ของตู้) + ทะเบียนรถ · เลือก JOB ที่ปิดงานล่าสุด (completed_at) · เวลาเท่ากัน = JOB ID มากกว่า (คงที่)
  //   ไม่มีวันที่กำหนดส่ง / ไม่มีทะเบียนและรถ = ไม่จัดกลุ่ม (แสดงแยก ไม่เดาวันที่) · คัดก่อนตัวกรองทุกตัว (รวมสถานะน้ำมัน)
  function flLastPerPlateDay(units) {
    const newer = (a, b) => { const ta = Date.parse(a.completed_at), tb = Date.parse(b.completed_at); return ta !== tb ? ta > tb : String(a.job_id) > String(b.job_id); };
    const g = new Map();
    (units || []).forEach((u) => { if (!u.completed_at || !isFinite(Date.parse(u.completed_at))) return; const pk = flPlateKey(u);
      const k = u.factory_date && pk ? pk + '|' + u.factory_date : 'U:' + u.unitKey;
      const x = g.get(k); if (!x) g.set(k, { r: u, prev: [] }); else if (newer(u, x.r)) { x.prev.push(x.r); x.r = u; } else x.prev.push(u); });
    return [...g.values()];
  }
  function flUpdateKplBox(root, px, c) {
    const box = $('#' + px + '_kpl_box', root), status = $('#' + px + '_kpl_status', root), valEl = $('#' + px + '_kpl_val', root); if (!box || !status || !valEl) return;
    if (c && c.err) { valEl.textContent = '—'; valEl.style.color = 'var(--red)'; status.textContent = `❗ ${c.err}`; status.style.color = 'var(--red)'; box.style.background = 'rgba(224,82,82,.10)'; box.style.borderColor = 'rgba(224,82,82,.45)'; return; }
    const kpl = c ? c.kpl : null;
    if (kpl == null || kpl <= 0) { valEl.textContent = '—'; valEl.style.color = 'var(--muted)'; status.textContent = c && c.state === 'bad' ? '❗ ข้อมูลไม่ครบ' : '— รอข้อมูล'; status.style.color = 'var(--muted)'; box.style.background = '#F7F9FC'; box.style.borderColor = 'var(--line)'; return; }
    const s = flKplStatus(kpl); valEl.textContent = kpl.toFixed(2); valEl.style.color = s.color; const diffStr = (s.diff >= 0 ? '+' : '') + s.diff.toFixed(2);
    status.innerHTML = `${s.icon} ${s.text} <b>${kpl.toFixed(2)}</b> กม./ลิตร <span class="muted small">(${diffStr} จากเกณฑ์)</span>`; status.style.color = s.color;
    if (s.ok) { box.style.background = 'rgba(61,186,116,.08)'; box.style.borderColor = 'rgba(61,186,116,.3)'; } else { box.style.background = 'rgba(224,82,82,.10)'; box.style.borderColor = 'rgba(224,82,82,.45)'; }
  }
  // recalcEntry (px='f') / recalcEdit (px='e' — + ค่าเที่ยว 10% ปัดลง) — ใช้สูตรกลาง flMetrics
  function flRecalc(root, px) {
    const n = (k) => Number($('#' + px + '_' + k, root).value); const g = (k) => $('#' + px + '_' + k, root).value; const sell = n('sell'), oth = n('other'), tc = n('tc');
    const c = flMetrics(g('mb'), g('ma'), g('tc'), g('ppl'), null);
    $('#' + px + '_dist', root).value = c.dist > 0 ? c.dist.toFixed(2) : '';
    $('#' + px + '_lt', root).value = c.lt > 0 && Number(g('ppl')) > 0 ? c.lt.toFixed(2) : '';
    flUpdateKplBox(root, px, c);
    if (px === 'e') { const tripFee = sell > 0 ? Math.floor(sell * 0.10) : 0; $('#e_trip', root).value = tripFee > 0 ? tripFee : ''; }
    const costTotal = (tc > 0 ? tc : 0) + (oth > 0 ? oth : 0); $('#' + px + '_cost_total', root).value = costTotal > 0 ? costTotal.toFixed(2) : '';
    const el = $('#' + px + '_net', root), lb = $('#' + px + '_net_label', root);
    if (sell > 0 || costTotal > 0) { const net = sell - costTotal; el.value = net.toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); el.style.color = net >= 0 ? 'var(--green)' : 'var(--red)'; if (lb) lb.style.color = net >= 0 ? 'var(--green)' : 'var(--red)'; } else el.value = '';
    return c;
  }
  // payload เดียวกับ Source (insert: trim route/job/note · edit: ไม่ trim ตาม Source) · ค่าที่คำนวณ = สูตรกลาง flMetrics
  function flPayload(root, px, trim) {
    const g = (k) => $('#' + px + '_' + k, root).value; const N = (k) => Number(g(k)) || 0;
    const mb = N('mb'), ma = N('ma'), tc = N('tc'), ppl = N('ppl'); const c = flMetrics(g('mb'), g('ma'), g('tc'), g('ppl'), null);
    const sell = N('sell'), oth = N('other'), adv = N('adv'), trip = N('trip'); const t = (v) => (trim ? v.trim() : v);
    return { fuel_date: g('date'), plate_no: g('plate'), driver_name: g('driver'), route_location: t(g('route')), job_bl: t(g('job')), company_name: g('company').trim(), container_no: g('container').trim(),
      mileage_before: mb, mileage_after: ma, distance_km: c.dist, liters: c.lt, price_per_liter: ppl, total_cost: tc, km_per_liter: c.kpl || 0, cost_per_km: c.cpk || 0,
      selling_price: sell, other_expenses: oth, advance_payment: adv, trip_fee: trip, net_profit: +(sell - tc - oth - trip).toFixed(2), note: t(g('note')) };
  }
  // ตรวจก่อนบันทึก (บันทึกใหม่ / แก้ไข) — ห้ามค่าติดลบ · ไมล์หลังต้องไม่น้อยกว่าไมล์ก่อน · ต้องมี วันที่ / ทะเบียน / ผู้ขับ
  function flValidate(root, px, v) {
    if (!v.fuel_date || !v.plate_no || !v.driver_name) return '⚠ กรุณากรอกวันที่ ทะเบียน และผู้ขับ';
    const c = flMetrics($('#' + px + '_mb', root).value, $('#' + px + '_ma', root).value, $('#' + px + '_tc', root).value, $('#' + px + '_ppl', root).value, null);
    if (c.err) return '⚠ ' + c.err;
    return '';
  }
  const FL_HEAD = ['วันที่กำหนดส่ง', 'ทะเบียน', 'ทะเบียนหาง', 'ผู้ขับ', 'ชื่อบริษัท', 'เบอร์ตู้', 'สถานที่', 'Job/BL', 'ไมล์ก่อน', 'ไมล์หลัง', 'ระยะ(กม.)', 'ลิตร', 'บาท/ลิตร', 'รวม(บาท)', 'กม./ลิตร', 'สถานะ', 'บาท/กม.', 'หมายเหตุ', 'จัดการ'];
  // คอลัมน์ที่ต้นแบบซ่อน (.col-hide{display:none} — ข้อมูลยังอยู่ใน DOM): ลิตร / บาท/ลิตร / บาท/กม. / หมายเหตุ
  const FL_HIDE = new Set(['ทะเบียนหาง', 'สถานที่', 'บาท/ลิตร', 'บาท/กม.', 'หมายเหตุ']); // local187: ซ่อนทะเบียนหาง / สถานที่ (แสดงผลเท่านั้น · ข้อมูล / Excel คงเดิม)
  const flCut = (v) => { const a = Array.from(String(v == null ? '' : v)); return a.length > 10 ? a.slice(0, 10).join('') + '...' : a.join(''); }; // local187: แสดงไม่เกิน 10 ตัวอักษร + Tooltip ข้อความเต็ม // ลิตร = แสดง (ข้อมูลน้ำมันตามระบบเดิม)
  const FL_NUMH = new Set(['ไมล์ก่อน', 'ไมล์หลัง', 'ระยะ(กม.)', 'ลิตร', 'บาท/ลิตร', 'รวม(บาท)', 'กม./ลิตร', 'บาท/กม.']);
  async function pageFuel(page) {
    // ⛽ รายงานไมล์ / น้ำมัน — หน้าเดียว · ชุดข้อมูลเดียว = บิลขนส่ง (fuel_logs: key FL:id) + JOB (tnj_mileage_table: key JOB:job_id)
    // Dashboard / ตาราง / ตัวกรอง / กราฟ / Excel ใช้ RECS ชุดเดียวกัน · ไม่คัดลอก JOB เข้า fuel_logs · ไม่จับคู่เดาเอง
    // สิทธิ์ (ตรงกับ RPC เดิม): เพิ่ม/แก้ = SUPER_ADMIN/ADMIN/TRANSPORT (tnj_require_office) · ลบ = SUPER_ADMIN/ADMIN (tnj_require_admin) · VIEWER ดูอย่างเดียว
    // แถวจาก JOB แก้ผ่าน Flow ของ JOB เท่านั้น (เปิดแท็บ ⛽ ไมล์รถ / น้ำมัน ของ JOB) — หน้ารายงานไม่ลบ JOB
    const canAdd = T.canEdit(), canDel = T.isAdmin(); const PAGE_SIZE = 20;
    const F = { plates: [], from: '', to: '', below: 'all', fs: 'act', q: '' }; let ALL = [], RECS = [], pageNo = 1, maxId = null, routes = [], loaded = false, FS = {};
    let chartInst = null, chartDir = 'x', chartMonthly = false, chartOpen = false;
    const STATS = [['fl_s_cpk', 'ต้นทุนเฉลี่ย', 'บาท / กม.', ''], ['fl_s_ppl', 'ราคาน้ำมันเฉลี่ย', 'บาท / ลิตร', ''], ['fl_s_kpl', 'เฉลี่ย กม./ลิตร', 'เกณฑ์ขั้นต่ำ 3.00', 'fl_sc_kpl_avg'], ['fl_s_below', 'ต่ำกว่าเกณฑ์', 'รายการ < 3.00', 'fl_sc_below'],
      ['fl_s_riskplate', 'ทะเบียนเสี่ยง', 'คันที่เฉลี่ย < 3.00', 'fl_sc_riskplate'], ['fl_s_dist', 'ระยะทางรวม', 'กิโลเมตร', ''], ['fl_s_lt', 'ลิตรรวม', 'ลิตร', ''], ['fl_s_tc', 'ค่าใช้จ่ายรวม', 'บาท', '']];
    page.innerHTML = `<div class="page-head"><h1>⛽ รายงานไมล์ / น้ำมัน</h1><a class="btn" href="#/jobs">‹ งานขนส่ง</a></div>
      <div class="fl-stats">${STATS.map(([id, l, u, cid]) => `<div class="stat fl-stat"${cid ? ` id="${cid}"` : ''}><div class="l">${l}</div><div class="v" id="${id}">-</div><div class="xs muted">${u}</div></div>`).join('')}</div>
      <div class="card card-b mb2" id="flFilterCard"><div class="flex flex-wrap fl-filters" id="flFilters"><b class="fl-flabel">ตัวกรอง</b>
          <div class="fl-plate"><button type="button" class="inp fl-plate-btn" id="flPlateBtn"><span id="flPlateLabel">📊 รวมทุกทะเบียน</span><span class="muted xs">▼</span></button><div class="fl-plate-dd hidden" id="flPlateDd"></div></div>
          <span class="flex fl-dates"><input type="date" class="inp" id="flFrom" title="วันที่เริ่มต้น"><span class="muted small">ถึง</span><input type="date" class="inp" id="flTo" title="วันที่สิ้นสุด"><button type="button" class="btn btn-sm" id="flDateClr" title="ล้างวันที่">✕</button></span>
          <select class="inp" id="flBelow" title="กรองตามเกณฑ์ กม./ลิตร"><option value="all">ทั้งหมด</option><option value="below">⚠️ เฉพาะต่ำกว่าเกณฑ์</option></select>
          <select class="inp" id="flFsF" title="กรองตามสถานะน้ำมัน"><option value="act">🟢🟡 เติมแล้ว + รอข้อมูล</option><option value="NONE">🔵 ไม่เติม</option><option value="all">ทั้งหมด</option></select>
          <input class="inp fl-q" id="flQ" placeholder="🔎 ค้นหา ทะเบียน / คนขับ / JOB / B/L / สถานที่" autocomplete="off"></div>
        <div class="flex flex-wrap mt1" id="flActs"><button class="btn" id="flCalc">⛽ คำนวณน้ำมัน</button>${canAdd ? '<button class="btn btn-p" id="flAdd">➕ บันทึกบิลขนส่ง</button>' : ''}<button class="btn" id="flReload">🔄 โหลดใหม่</button><button class="btn" id="flClear">↺ ล้างตัวกรอง</button><button class="btn btn-g" id="flXls">📊 Excel</button><button class="btn btn-navy" id="flChartT">📊 แสดงกราฟ</button></div>
        <div class="hidden mt1" id="flChartBox"><div class="flex flex-wrap between mb1"><div class="flex flex-wrap"><select class="inp" id="flMetric" style="width:auto">${Object.entries(FL_MNAMES).map(([k, l]) => `<option value="${k}">${l}</option>`).join('')}</select>
          <button class="chip active" id="flVert">▐ แนวตั้ง</button><button class="chip" id="flHorz">━ แนวนอน</button><button class="chip active" id="flByPlate">🚛 ตามทะเบียน</button><button class="chip" id="flByMonth">📅 รายเดือน</button></div><button class="btn btn-sm" id="flSave">⬇ บันทึกกราฟ</button></div>
          <div class="xs muted mb1 hidden" id="flChartNote">ราคาขาย / กำไร มาจากบิลขนส่งที่บันทึกไว้เท่านั้น — แถวจาก JOB ไม่มีราคาขาย (นับเป็น 0 ไม่สร้างรายได้เอง)</div>
          <div class="fl-chart-wrap"><canvas id="flChart"></canvas></div></div></div>
      <div class="alert warn hidden" id="flDup"></div>
      <div class="card"><div class="card-h"><h3 id="flTitle">ตารางข้อมูล <span class="muted small" id="flCount"></span></h3><span class="xs muted">ที่มา: <span class="badge gray">บิล</span> บิลขนส่ง (fuel_logs) · <span class="badge blue">JOB</span> ไมล์/น้ำมันจาก JOB</span></div><div id="flList"></div><div class="pager" id="flPager"></div></div>`;
    // ---- ชุดข้อมูลเดียว: แปลงทั้งสองแหล่งเป็นแถวรูปแบบเดียวกัน + คำนวณด้วย flMetrics ครั้งเดียว ----
    const setFs = (r, fs) => { r.fs = fs; r.calc = flGate(r.base, fs); r.km_per_liter = r.calc.kpl; r.cost_per_km = r.calc.cpk; return r; };
    const withCalc = (r) => { const c = flMetrics(r.mileage_before, r.mileage_after, r.total_cost, r.price_per_liter, r.liters); Object.assign(r, { base: c, distance_km: c.dist, liters: c.lt, price_per_liter: c.ppl, total_cost: c.tc }); return setFs(r, FL_FS[FS[r.key]] ? FS[r.key] : flFsDefault(c)); };
    const num = (v) => (v == null || v === '' ? null : Number(v));
    const fromFL = (r) => withCalc({ key: 'FL:' + r.id, src: 'FL', id: Number(r.id), raw: r, fuel_date: String(r.fuel_date || '').slice(0, 10), plate_no: r.plate_no || '', trailer_plate: '', driver_name: r.driver_name || '', company_name: r.company_name || '', container_no: r.container_no || '',
      route_location: r.route_location || '', job_bl: r.job_bl || '', note: r.note || '', mileage_before: num(r.mileage_before), mileage_after: num(r.mileage_after), total_cost: num(r.total_cost), price_per_liter: num(r.price_per_liter), liters: num(r.liters),
      selling_price: Number(r.selling_price || 0), net_profit: Number(r.net_profit || 0), trip_fee: Number(r.trip_fee || 0), advance_payment: Number(r.advance_payment || 0) });
    const fromJob = (u) => { const l = u.hasFuel ? num(u.f_l) : null, a = u.hasFuel ? num(u.f_a) : null;
      return withCalc({ key: u.unitKey, src: 'JOB', job_id: u.job_id, container_id: u.isMain ? null : u.container_id, isMain: !!u.isMain, vehicle_id: u.vehicle_id || null, otherVeh: u.otherVeh || [], fuelN: u.f_n || 0, seqs: u.seqs || [1],
        job_no: u.job_no || '', bl_no: u.bl_no || '', fuel_date: String(u.factory_date || '').slice(0, 10), completed_at: u.completed_at, driver_id: u.driver_id || null, plate_no: u.license_plate || '', trailer_plate: u.trailer_plate || '', driver_name: u.driver_name || '', company_name: u.customer_name || '',
        container_no: (u.containers || []).join(', '), route_location: u.factory_location_text || '', job_bl: [u.job_no, u.bl_no].filter(Boolean).join(' / '), note: '',
        mileage_before: num(u.isMain ? u.start_mileage : u.unit_start_mileage), mileage_after: num(u.isMain ? u.end_mileage : u.unit_end_mileage), total_cost: a, liters: l, price_per_liter: l > 0 && a > 0 ? a / l : null,
        selling_price: 0, net_profit: 0, trip_fee: 0, advance_payment: 0 }); };
    // ---- โหลด (ทั้งสองแหล่งพร้อมกัน) — โหลดไม่สำเร็จ = คงข้อมูลเดิมบนหน้าจอ (ไม่ทับเป็นว่าง) ----
    const fetchAll = async () => {
      const fl = T.auth('tnj_fuel_logs_list', { p: {} }, { silent: true });
      // JOB: เฉพาะที่ปิดงานสำเร็จแล้ว (RPC เดิม tnj_report_rows · closed_only = status COMPLETED — JOB หลายตู้ปิดครบทุกตู้แล้วเท่านั้น) · มี completed_at / driver_id / ทะเบียนหาง / ไมล์ / น้ำมันจากใบเสร็จ
      // ก่อนรัน RUN-26 = ข้อมูลระดับ JOB (ตู้ 1) จาก tnj_report_rows เดิม
      const legacy = (rows) => rows.filter((r) => r.status === 'COMPLETED').map((r) => ({ job_id: r.job_id, job_no: r.job_no, bl_no: r.bl_no, customer_name: r.customer_name, factory_location_text: r.factory_location_text, completed_at: r.completed_at, job_vehicle_id: r.vehicle_id,
        seq: 1, container_id: null, container_no: r.container_no, factory_date: r.factory_date, driver_id: r.driver_id, driver_name: r.driver_name, vehicle_id: r.vehicle_id, license_plate: r.license_plate, trailer_plate: r.trailer_plate,
        start_mileage: r.start_mileage, end_mileage: r.end_mileage, total_distance: r.total_distance, fuel: r.fuel_liters != null || r.fuel_amount != null ? [{ vehicle_id: null, liters: r.fuel_liters, amount: r.fuel_amount, n: null }] : [] }));
      const jb = T.auth('tnj_fuel_report_units', {}, { silent: true }).then((x) => (Array.isArray(x) ? x : []))
        .catch((e) => { if (!/tnj_fuel_report_units|PGRST202|function/i.test(String((e && e.message) || e))) throw e; return T.auth('tnj_report_rows', { p: { closed_only: true, page: 0 } }, { silent: true }).then((x) => legacy(x.rows || [])); });
      // สถานะการเติมที่เลือกไว้ (RUN-25) · โหลดไม่ได้ / ยังไม่ติดตั้ง = ใช้ค่าเดิมบนหน้าจอ (ไม่กระทบตัวเลข)
      const fq = (async () => { try { const m = await T.auth('tnj_fuel_status_list', {}, { silent: true }); return m && typeof m === 'object' ? m : {}; } catch (_) { return null; } })();
      const [d, jr, fs] = await Promise.all([fl, jb, fq]); return { d, jr, fs };
    };
    // กันข้อมูลเก่าทับข้อมูลใหม่: ผลโหลดที่ไม่ใช่รอบล่าสุดถูกทิ้ง · มีการบันทึกระหว่างโหลด = โหลดใหม่อีกรอบ
    let loadSeq = 0, mutSeq = 0, UNITS = [];
    const renderAll = async (keep, quiet) => {
      const my = ++loadSeq, mut0 = mutSeq;
      let res; try { res = await fetchAll(); } catch (e) { if (my === loadSeq && !quiet) T.toast('โหลดข้อมูลไม่สำเร็จ: ' + T.parseErr(e).text + ' — ข้อมูลบนหน้าจอยังเป็นของเดิม', 'err'); return false; }
      if (!$('#flList') || my !== loadSeq) return false;
      if (mut0 !== mutSeq) return renderAll(keep, quiet);
      if (res.fs) FS = res.fs;
      const map = new Map(); // key ไม่ซ้ำ: FL:id / JOB:job_id → ไม่มีแถวซ้ำ ไม่นับซ้ำ
      (res.d.rows || []).forEach((r) => { const x = fromFL(r); map.set(x.key, x); });
      // รถ 1 คัน / 1 วัน / 1 รายการ — คัดก่อนตัวกรองทุกตัว (รวมสถานะน้ำมัน) · JOB ก่อนหน้าไม่ถูกลบ แค่ไม่แสดง
      UNITS = flBuildUnits(res.jr); flLastPerPlateDay(UNITS).forEach(({ r, prev }) => { const x = fromJob(r); x.prev = prev; map.set(x.key, x); });
      ALL = [...map.values()].sort((a, b) => (b.fuel_date || '').localeCompare(a.fuel_date || '') || (a.src === b.src ? (a.src === 'FL' ? b.id - a.id : String(b.job_no).localeCompare(String(a.job_no))) : (a.src === 'FL' ? -1 : 1)));
      maxId = res.d.max_id; loaded = true;
      // อาจซ้ำ: บิลที่ Job/BL ตรงกับ JOB No. / B/L ของ JOB ที่มีไมล์หรือน้ำมันแล้ว → แจ้งเตือนให้ตรวจ (ไม่ตัดออกเอง เพราะไม่มี Key ยืนยัน)
      const jk = new Map(); ALL.forEach((r) => { if (r.src === 'JOB' && (r.calc.lt > 0 || r.calc.dist > 0)) [r.job_no, r.bl_no].forEach((k) => { if (k) jk.set(String(k).trim(), r); }); });
      ALL.forEach((r) => { r.dupOf = r.src === 'FL' && r.job_bl && jk.get(String(r.job_bl).trim()) ? jk.get(String(r.job_bl).trim()) : null; });
      buildPlateList(); apply(keep); return true;
    };
    const loadRoutes = async () => { try { routes = await T.auth('tnj_fuel_routes', {}, { silent: true }); } catch (_) { routes = []; } $$('#flRouteList').forEach((dl) => { dl.innerHTML = routes.map((x) => `<option value="${h(x)}">`).join(''); }); };
    // ---- ตัวกรอง (ทุกตัวมีผลกับ Dashboard / ตาราง / กราฟ / Excel พร้อมกัน) ----
    const allPlates = () => { const set = new Set(ALL.map((r) => r.plate_no).filter(Boolean)); const vp = FL_VEHICLES.map((v) => v.plate); [...set].sort().forEach((p) => { if (!vp.includes(p)) vp.push(p); }); return vp; };
    const buildPlateList = () => { const dd = $('#flPlateDd'); if (!dd) return; F.plates = F.plates.filter((p) => allPlates().includes(p));
      dd.innerHTML = `<label class="fl-pl-row fl-pl-all"><input type="checkbox" value="ALL"${F.plates.length ? '' : ' checked'}> <span>📊 รวมทุกทะเบียน</span></label>` + allPlates().map((p) => `<label class="fl-pl-row"><input type="checkbox" value="${h(p)}"${F.plates.includes(p) ? ' checked' : ''}> <span>${h(p)}${flGd(p) ? ' — ' + h(flGd(p)) : ''}</span></label>`).join('');
      $$('input', dd).forEach((cb) => cb.onchange = () => { if (cb.value === 'ALL' && cb.checked) $$('input', dd).forEach((x) => { if (x.value !== 'ALL') x.checked = false; }); else if (cb.value !== 'ALL' && cb.checked) $('input[value="ALL"]', dd).checked = false;
        if (!$$('input', dd).some((x) => x.checked)) $('input[value="ALL"]', dd).checked = true; F.plates = $$('input:checked', dd).map((x) => x.value).filter((v) => v !== 'ALL'); plateLabel(); apply(); });
      plateLabel(); };
    const plateLabel = () => { $('#flPlateLabel').textContent = !F.plates.length ? '📊 รวมทุกทะเบียน' : F.plates.length === 1 ? F.plates[0] : `${F.plates.length} ทะเบียน`; };
    const qMatch = (r, q) => [r.fuel_date, r.plate_no, r.trailer_plate, r.driver_name, r.company_name, r.container_no, r.route_location, r.job_bl, r.note, FL_ST[r.calc.state][1], FL_FS[r.fs][1], r.src === 'JOB' ? 'JOB' : 'บิล'].some((x) => x != null && String(x).toLowerCase().includes(q));
    const apply = (keep) => { if (!$('#flList')) return; const ps = F.plates.length ? new Set(F.plates) : null; const q = F.q.trim().toLowerCase();
      RECS = ALL.filter((r) => (!ps || ps.has(r.plate_no)) && (!F.from || r.fuel_date >= F.from) && (!F.to || r.fuel_date <= F.to) && (F.below !== 'below' || r.calc.state === 'low') && (F.fs === 'all' || (F.fs === 'NONE' ? r.fs === 'NONE' : r.fs !== 'NONE')) && (!q || qMatch(r, q)));
      if (keep !== true) pageNo = 1; updateStats(RECS); renderTable(); const dups = RECS.filter((r) => r.dupOf); const dz = $('#flDup');
      dz.classList.toggle('hidden', !dups.length); dz.textContent = dups.length ? `⚠ พบ ${dups.length} บิลที่ Job/BL ตรงกับ JOB ที่มีไมล์/น้ำมันแล้ว (${[...new Set(dups.map((r) => r.job_bl))].join(', ')}) — ระบบไม่ตัดออกเอง กรุณาตรวจสอบว่าเป็นการเติมคนละครั้ง` : '';
      if (chartOpen) buildChart(); };
    // ---- summary (updateStats) — อัตราเฉลี่ยคิดจากแถวที่ข้อมูลครบเท่านั้น (ไม่ให้แถวไม่ครบดึงค่าเฉลี่ยผิด) ----
    const agg = (recs) => { const a = { dist: 0, lt: 0, cost: 0, kd: 0, kl: 0, cd: 0, cc: 0, pl: 0, pc: 0 }; recs.forEach((r) => { const c = r.calc; a.dist += c.dist; a.lt += c.lt; a.cost += c.tc; if (c.kpl != null) { a.kd += c.dist; a.kl += c.lt; } if (c.cpk != null) { a.cd += c.dist; a.cc += c.tc; } if (c.lt > 0 && c.tc > 0 && c.rate !== false) { a.pl += c.lt; a.pc += c.tc; } }); return a; };
    const aKpl = (a) => (a.kl > 0 ? a.kd / a.kl : 0);
    const updateStats = (recs) => {
      const a = agg(recs); const avgKpl = aKpl(a);
      $('#fl_s_cpk').textContent = flFmt(a.cd > 0 ? a.cc / a.cd : 0); $('#fl_s_ppl').textContent = flFmt(a.pl > 0 ? a.pc / a.pl : 0); $('#fl_s_kpl').textContent = flFmt(avgKpl);
      $('#fl_s_dist').textContent = flFmt(a.dist, 0); $('#fl_s_lt').textContent = flFmt(a.lt); $('#fl_s_tc').textContent = flFmt(a.cost, 0);
      const belowRecs = recs.filter((r) => r.calc.state === 'low');
      const sB = $('#fl_s_below'); sB.textContent = flFmt(belowRecs.length, 0); sB.style.color = belowRecs.length > 0 ? 'var(--red)' : 'var(--green)';
      const plateAgg = {}; recs.forEach((r) => { const k = r.plate_no; if (!k) return; if (!plateAgg[k]) plateAgg[k] = { rows: [], driver: r.driver_name || '' }; plateAgg[k].rows.push(r); });
      const riskPlates = Object.entries(plateAgg).map(([plate, x]) => ({ plate, driver: x.driver, kpl: aKpl(agg(x.rows)) })).filter((p) => p.kpl > 0 && p.kpl < FL_MIN_KPL);
      const sR = $('#fl_s_riskplate'); sR.textContent = flFmt(riskPlates.length, 0); sR.style.color = riskPlates.length > 0 ? 'var(--red)' : 'var(--green)';
      $('#fl_sc_riskplate').title = riskPlates.length ? 'ทะเบียนที่ต่ำกว่าเกณฑ์:\n' + riskPlates.map((p) => `• ${p.plate} (${p.driver}) — ${p.kpl.toFixed(2)} กม./ลิตร`).join('\n') : 'ไม่มีทะเบียนที่ต่ำกว่าเกณฑ์';
      $('#fl_sc_below').title = belowRecs.length ? `${belowRecs.length} รายการที่ต่ำกว่าเกณฑ์ 3.00 กม./ลิตร — ดูรายละเอียดในตาราง` : 'ทุกรายการผ่านเกณฑ์';
      $('#fl_s_kpl').style.color = (avgKpl > 0 && avgKpl < FL_MIN_KPL) ? 'var(--red)' : 'var(--navy)';
    };
    // ---- table (คอลัมน์ตามต้นแบบ 18 คอลัมน์) ----
    $('#flList').innerHTML = `<div class="tbl-wrap"><table class="tbl fl-tbl"><thead><tr>${FL_HEAD.map((l) => `<th class="${FL_NUMH.has(l) ? 'r' : ''}${FL_HIDE.has(l) ? ' fl-col-hide' : ''}">${l}</th>`).join('')}</tr></thead><tbody id="flBody"><tr><td colspan="${FL_HEAD.length}" class="empty">กำลังโหลด...</td></tr></tbody></table></div>`;
    const mi = (v) => (v == null ? '—' : flFmt(v, 0)); const dash = (v, d = 2) => (v == null ? '—' : flFmt(v, d));
    // คอลัมน์ "สถานะ": Dropdown 3 ค่า (เพิ่ม/แก้ได้ = SUPER_ADMIN/ADMIN/TRANSPORT) · VIEWER เห็นเป็นป้าย · เติมแล้ว = แสดงผลเกณฑ์ กม./ลิตร เดิมใต้ Dropdown
    const fsCell = (r) => { const sub = r.fs === 'FILLED' ? (() => { const st = flFillState(r.calc), s = FL_ST[st]; return `<div class="fl-fs-sub"><span class="badge ${s[2]}" data-st="${st}">${s[0]} ${s[1]}</span></div>`; })() : '';
      const main = canAdd ? `<select class="inp fl-fs" data-fs="${h(r.key)}" data-v="${r.fs}" aria-label="สถานะการเติมน้ำมัน" title="สถานะการเติมน้ำมัน">${Object.entries(FL_FS).map(([k, [i, l]]) => `<option value="${k}"${k === r.fs ? ' selected' : ''}>${i} ${l}</option>`).join('')}</select>`
        : `<span class="fl-fs-tag" data-v="${r.fs}">${FL_FS[r.fs][0]} ${FL_FS[r.fs][1]}</span>`;
      return main + sub; };
    // JOB ล่าสุดของคนขับในวันนั้น: แจ้งจำนวน JOB ก่อนหน้าที่ไม่แสดง (ไม่นับซ้ำ) · JOB ก่อนหน้ามีใบเสร็จน้ำมัน = แจ้งลิตร/บาท ที่ไม่ถูกนับ (ไม่ซ่อนเงียบ)
    const prevNote = (r) => { const pv = r.prev || []; if (!pv.length) return ''; const pl = pv.reduce((a, x) => a + (Number(x.f_l) || 0), 0), pa = pv.reduce((a, x) => a + (Number(x.f_a) || 0), 0);
      return `<div class="xs muted fl-prev" data-prev="${pv.length}" title="${h('JOB ก่อนหน้าของรถคันนี้วันเดียวกัน (ไม่แสดง / ไม่นับซ้ำ): ' + pv.map((x) => x.job_no || x.bl_no).join(', '))}">JOB สุดท้ายของรถคันนี้ในวันนั้น · ไม่รวม ${pv.length} JOB ก่อนหน้า</div>${pl > 0 || pa > 0 ? `<div class="xs fl-prev-fuel" style="color:var(--amber)">⚠ JOB ก่อนหน้ามีน้ำมัน ${flFmt(pl)} ลิตร / ${flFmt(pa, 0)} บาท (ไม่นับในแถวนี้)</div>` : ''}`; };
    const rowHtml = (r) => { const c = r.calc; const isJ = r.src === 'JOB';
      const act = isJ ? (canDel ? (r.base.lt > 0 || r.base.tc > 0 ? `<button class="btn btn-sm" data-jed="${h(r.key)}">✏️ แก้ไข</button>` : `<button class="btn btn-sm btn-p" data-jed="${h(r.key)}">✏️ บันทึกน้ำมัน</button>`) : '')
        : `<span class="badge gray">บิล</span>${canAdd ? ` <button class="btn btn-sm" data-eid="${r.id}">✏️ แก้ไข</button>` : ''}${canDel ? ` <button class="btn btn-sm btn-r" data-did="${r.id}">🗑️ ลบ</button>` : ''}`;
      return `<tr data-key="${h(r.key)}"${isJ ? ` data-job="${h(r.job_id)}"` : ` data-fid="${r.id}"`}><td class="nowrap">${h(r.fuel_date || '-')}</td><td><span class="badge blue">${h(r.plate_no || '-')}</span></td><td class="nowrap fl-col-hide">${h(r.trailer_plate || '—')}</td><td class="nowrap">${h(r.driver_name || '-')}</td><td class="fl-cut"${r.company_name ? ` title="${h(r.company_name)}"` : ''}>${h(r.company_name ? flCut(r.company_name) : '—')}</td><td class="mono" style="color:var(--blue)">${h(r.container_no || '—')}</td><td class="fl-col-hide">${h(r.route_location || '—')}</td>
        <td><span class="fl-cut"${r.job_bl ? ` title="${h(r.job_bl)}"` : ''}>${h(r.job_bl ? flCut(r.job_bl) : '—')}</span>${r.dupOf ? ' <span class="badge amber" title="Job/BL ตรงกับ JOB ที่มีไมล์/น้ำมันแล้ว — ตรวจสอบ">⚠ อาจซ้ำ JOB</span>' : ''}${prevNote(r)}</td>
        <td class="r">${mi(r.mileage_before)}</td><td class="r">${mi(r.mileage_after)}</td><td class="r b" style="color:var(--navy)">${flFmt(c.dist)}</td><td class="r">${flFmt(c.lt)}</td><td class="r fl-col-hide">${flFmt(c.ppl)}</td><td class="r b" style="color:var(--green)">${flFmt(c.tc, 0)}</td>
        <td class="r" style="${c.state === 'low' ? 'color:var(--red);font-weight:700' : ''}">${dash(c.kpl)}</td>
        <td class="nowrap" data-fsv="${r.fs}">${fsCell(r)}${c.err ? `<div class="xs" style="color:var(--red)">${h(c.err)}</div>` : ''}</td>
        <td class="r fl-col-hide">${dash(c.cpk)}</td><td class="fl-col-hide">${h(r.note || '—')}</td><td class="nowrap">${act}</td></tr>`; };
    const renderTable = () => {
      if (!$('#flBody')) return; const pages = Math.max(1, Math.ceil(RECS.length / PAGE_SIZE)); pageNo = Math.min(Math.max(1, pageNo), pages);
      $('#flCount').textContent = loaded ? `(${RECS.length} รายการ)` : '';
      const vis = RECS.slice((pageNo - 1) * PAGE_SIZE, pageNo * PAGE_SIZE);
      $('#flBody').innerHTML = vis.length ? vis.map(rowHtml).join('') : `<tr><td colspan="${FL_HEAD.length}" class="empty">${!loaded ? 'กำลังโหลด...' : ALL.length ? `ดึงข้อมูลได้ ${ALL.length} รายการ — แต่ตัวกรองซ่อนหมด ลองกด ↺ ล้างตัวกรอง` : 'ยังไม่มีข้อมูลไมล์ / น้ำมัน'}</td></tr>`;
      // เปลี่ยนสถานะ → บันทึกลง DB (tnj_fuel_status_set · RUN-25) สำเร็จแล้วจึงอัปเดตตาราง / ตัวเลขสรุป / กราฟทันที (หน้าเดิม) · ไม่สำเร็จ = คืนค่าเดิม
      $$('#flBody [data-fs]').forEach((sel) => sel.onchange = async () => { const key = sel.dataset.fs, nv = sel.value; const r = ALL.find((y) => y.key === key); if (!r || !FL_FS[nv] || nv === r.fs) return; const prev = r.fs; sel.disabled = true;
        try { await T.auth('tnj_fuel_status_set', { p_key: key, p_status: nv }, { silent: true }); mutSeq++; FS[key] = nv; setFs(r, nv); apply(true); T.toast(`บันทึกสถานะ: ${FL_FS[nv][0]} ${FL_FS[nv][1]} ✓`, 'ok'); }
        catch (e) { sel.value = prev; sel.disabled = false; T.toast('บันทึกสถานะไม่สำเร็จ: ' + T.parseErr(e).text, 'err'); } });
      $$('#flBody [data-jed]').forEach((b) => b.onclick = () => { const x = ALL.find((y) => y.key === b.dataset.jed); if (x) openJobEdit(x); });
      $$('#flBody [data-eid]').forEach((b) => b.onclick = () => { const x = ALL.find((y) => y.src === 'FL' && y.id === Number(b.dataset.eid)); if (x) openForm(x.raw); });
      $$('#flBody [data-did]').forEach((b) => b.onclick = async () => { const id = Number(b.dataset.did); const x = ALL.find((y) => y.src === 'FL' && y.id === id); if (!x) return;
        if (!(await T.confirm('ลบรายการ', `ยืนยันลบบิลขนส่งรายการนี้? (${h(x.fuel_date)} · ${h(x.plate_no)} · ${flFmt(x.calc.tc, 0)} บาท) — ลบเฉพาะรายการนี้ และบันทึกประวัติการลบ`, 'ยืนยันลบ', 'btn-r'))) return;
        try { T.loading(true); await T.auth('tnj_fuel_logs_delete', { p_id: id }, { silent: true }); T.toast('ลบข้อมูลแล้ว', 'ok'); await renderAll(); } catch (e) { T.toast('ลบไม่สำเร็จ: ' + T.parseErr(e).text, 'err'); } finally { T.loading(false); } });
      $('#flPager').innerHTML = pages <= 1 ? `<span class="muted small">${RECS.length} รายการ</span>` : `<button class="btn btn-sm" id="flPrev" ${pageNo <= 1 ? 'disabled' : ''}>‹ ก่อนหน้า</button><span class="muted small">หน้า ${pageNo}/${pages} · ${RECS.length} รายการ</span><button class="btn btn-sm" id="flNext" ${pageNo >= pages ? 'disabled' : ''}>ถัดไป ›</button>`;
      const pv = $('#flPrev'), nx = $('#flNext'); if (pv) pv.onclick = () => { pageNo--; renderTable(); }; if (nx) nx.onclick = () => { pageNo++; renderTable(); };
    };
    // ---- chart (buildChart / buildMonthlyChart / groupByPlate) — อัตรา กม./ลิตร · บาท/กม. คิดจากแถวที่ข้อมูลครบ ----
    const accum = (m, r) => { const c = r.calc; m.d += c.dist; m.l += c.lt; m.c += c.tc; m.s += Number(r.selling_price || 0); m.n += Number(r.net_profit || 0); m.trips++; if (c.kpl != null) { m.kd += c.dist; m.kl += c.lt; } if (c.cpk != null) { m.cd += c.dist; m.cc += c.tc; } };
    const blank = () => ({ d: 0, l: 0, c: 0, s: 0, n: 0, trips: 0, kd: 0, kl: 0, cd: 0, cc: 0 });
    const groupByPlate = (recs) => { const map = {}; recs.forEach((r) => { const k = r.plate_no; if (!map[k]) map[k] = Object.assign(blank(), { plate: k, driver: r.driver_name }); accum(map[k], r); });
      return Object.values(map).map((x) => ({ label: `${x.plate}`, sublabel: x.driver, trips: x.trips, km_per_liter: x.kl > 0 ? x.kd / x.kl : 0, cost_per_km: x.cd > 0 ? x.cc / x.cd : 0, distance_km: x.d, total_cost: x.c, liters: x.l, selling_price: x.s, net_profit: x.n })); };
    const TICK = { color: '#4B5567', font: { family: "'Sarabun',sans-serif", size: 10 } }, GRID = { color: 'rgba(15,43,76,.07)' }, TIP = { backgroundColor: 'rgba(20,20,20,.95)', titleColor: '#f5a623', bodyColor: '#ccc', borderColor: '#333', borderWidth: 1, padding: 12 };
    const selPlates = () => F.plates.slice();
    const buildMonthlyChart = (filtered, metric) => {
      const monthMap = {}; filtered.forEach((r) => { const month = (r.fuel_date || '').slice(0, 7); if (!month) return; const plate = r.plate_no; if (!monthMap[month]) monthMap[month] = {}; if (!monthMap[month][plate]) monthMap[month][plate] = blank(); accum(monthMap[month][plate], r); });
      const months = Object.keys(monthMap).sort(); if (chartInst) { chartInst.destroy(); chartInst = null; } if (!months.length) return;
      const platesInData = new Set(); Object.values(monthMap).forEach((mm) => Object.keys(mm).forEach((p) => platesInData.add(p))); const plates = FL_VEHICLES.filter((v) => platesInData.has(v.plate)).map((v) => v.plate); [...platesInData].sort().forEach((p) => { if (!plates.includes(p)) plates.push(p); });
      const fieldOf = { distance_km: 'd', liters: 'l', total_cost: 'c', selling_price: 's', net_profit: 'n' };
      const valueFor = (st) => { if (metric === 'km_per_liter') return st.kl > 0 ? +(st.kd / st.kl).toFixed(2) : 0; if (metric === 'cost_per_km') return st.cd > 0 ? +(st.cc / st.cd).toFixed(2) : 0; const f = fieldOf[metric]; return f ? +Number(st[f] || 0).toFixed(2) : 0; };
      const isAmount = ['distance_km', 'liters', 'total_cost', 'selling_price', 'net_profit'].includes(metric);
      const datasets = plates.map((plate, idx) => { const v = FL_VEHICLES.find((vv) => vv.plate === plate); return { label: `${plate}${v ? ` (${v.driver})` : ''}`, data: months.map((m) => monthMap[m][plate] ? valueFor(monthMap[m][plate]) : 0), backgroundColor: FL_PALETTE[idx % FL_PALETTE.length], borderRadius: 4, borderSkipped: false, borderWidth: 0, maxBarThickness: 38, stack: isAmount ? 'stack1' : undefined }; });
      const monthLabels = months.map((ms) => { const [y, mo] = ms.split('-'); const i = parseInt(mo, 10) - 1; return `${FL_TH_MONTHS[i] || mo} ${y.slice(2)}`; });
      chartInst = new Chart($('#flChart').getContext('2d'), { type: 'bar', data: { labels: monthLabels, datasets }, options: { indexAxis: chartDir, responsive: true, layout: { padding: { top: 20, right: 12 } }, maintainAspectRatio: true, aspectRatio: chartDir === 'x' ? 3.2 : 2.0,
        plugins: { legend: { display: true, position: 'top', align: 'end', labels: { color: '#4B5567', font: { family: "'Sarabun',sans-serif", size: 11 }, usePointStyle: true, pointStyle: 'rectRounded', padding: 10, boxWidth: 10 } }, minKplLine: { show: metric === 'km_per_liter', value: FL_MIN_KPL },
          datalabels: { display: (c) => { const v = c.dataset.data[c.dataIndex]; return v && Math.abs(v) > 0; }, anchor: 'center', align: 'center', color: '#fff', font: { family: "'IBM Plex Mono',monospace", size: 9, weight: '600' }, formatter: (v) => v ? Number(v).toLocaleString('th-TH', { maximumFractionDigits: 0 }) : '' },
          tooltip: Object.assign({}, TIP, { callbacks: { label: (item) => ` ${item.dataset.label}: ${flFmt(item.raw)}`, footer: (items) => { if (!isAmount) return ''; const total = items.reduce((s, i) => s + (i.raw || 0), 0); return `รวมเดือนนี้: ${flFmt(total)}`; } } }) },
        scales: { x: { stacked: isAmount, ticks: Object.assign({ maxRotation: 0 }, TICK), grid: GRID }, y: { stacked: isAmount, beginAtZero: true, ticks: TICK, grid: GRID } } } });
    };
    const buildChart = async () => {
      if (!chartOpen) return; try { await flEnsureChart(); } catch (e) { T.toast(e.message, 'err'); return; } if (!$('#flChart')) return;
      const metric = $('#flMetric').value; $('#flChartNote').classList.toggle('hidden', !['selling_price', 'net_profit'].includes(metric));
      const sel = selPlates(); const isAll = sel.length === 0; const filtered = RECS;
      if (chartMonthly) return buildMonthlyChart(filtered, metric);
      const isSinglePlate = !isAll && sel.length === 1; let finalGroups;
      if (isSinglePlate) { const sorted = [...filtered].sort((a, b) => (a.fuel_date || '').localeCompare(b.fuel_date || '')); finalGroups = sorted.map((r) => ({ label: (r.fuel_date || '').slice(5), fullDate: r.fuel_date || '', sublabel: r.driver_name || '', route: r.route_location || '', trips: 1, km_per_liter: Number(r.calc.kpl || 0), cost_per_km: Number(r.calc.cpk || 0), distance_km: r.calc.dist, total_cost: r.calc.tc, liters: r.calc.lt, selling_price: Number(r.selling_price || 0), net_profit: Number(r.net_profit || 0) })); }
      else { const gm = {}; groupByPlate(filtered).forEach((g) => { gm[g.label] = g; }); finalGroups = isAll ? Object.values(gm) : sel.map((plate) => { const v = FL_VEHICLES.find((x) => x.plate === plate); return gm[plate] || { label: plate, sublabel: v ? v.driver : '', trips: 0, km_per_liter: 0, cost_per_km: 0, distance_km: 0, total_cost: 0, liters: 0, selling_price: 0, net_profit: 0 }; }); }
      const labels = finalGroups.map((g) => g.label); const vals = finalGroups.map((g) => +Number(g[metric] || 0).toFixed(2)); const title = FL_MNAMES[metric] || metric;
      let bg; if (metric === 'net_profit') bg = vals.map((v) => v >= 0 ? 'rgba(61,186,116,.85)' : 'rgba(224,82,82,.85)');
      else if (metric === 'km_per_liter') bg = vals.map((v, i) => { if (v > 0 && v < FL_MIN_KPL) return 'rgba(224,82,82,.85)'; if (isSinglePlate) return '#f5a623'; return labels.length === 1 ? '#f5a623' : FL_PALETTE[i % FL_PALETTE.length]; });
      else if (isSinglePlate) bg = vals.map(() => '#f5a623'); else if (labels.length === 1) bg = ['#f5a623']; else bg = labels.map((_, i) => FL_PALETTE[i % FL_PALETTE.length]);
      if (chartInst) { chartInst.destroy(); chartInst = null; }
      chartInst = new Chart($('#flChart').getContext('2d'), { type: 'bar', data: { labels, datasets: [{ label: title, data: vals, backgroundColor: bg, borderRadius: 8, borderSkipped: false, borderWidth: 0, maxBarThickness: 32 }] },
        options: { indexAxis: chartDir, responsive: true, layout: { padding: { top: 20, right: 12 } }, maintainAspectRatio: true, aspectRatio: chartDir === 'x' ? 4.5 : 2.8,
          plugins: { legend: { display: false }, minKplLine: { show: metric === 'km_per_liter', value: FL_MIN_KPL },
            datalabels: { anchor: 'end', align: chartDir === 'x' ? 'top' : 'right', color: '#1B2430', font: { family: "'IBM Plex Mono',monospace", size: 10, weight: '600' }, formatter: (value) => { if (!value && value !== 0) return ''; return Number(value).toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }, padding: { left: 4, right: 4, top: 2, bottom: 2 } },
            tooltip: Object.assign({}, TIP, { callbacks: { title: (items) => { const g = finalGroups[items[0].dataIndex]; return isSinglePlate ? (g && g.fullDate || items[0].label) : items[0].label; },
              label: (item) => { const g = finalGroups[item.dataIndex]; if (isSinglePlate) return [` ${title}: ${flFmt(item.raw)}`, ` ผู้ขับ: ${(g && g.sublabel) || '—'}`, ` เส้นทาง: ${(g && g.route) || '—'}`, ` ระยะ: ${flFmt((g && g.distance_km) || 0)} กม.`, ` ค่าน้ำมัน: ${flFmt((g && g.total_cost) || 0)} บาท`]; return [` ${title}: ${flFmt(item.raw)}`, ` ผู้ขับ: ${g ? g.sublabel : ''}`, ` เติมแล้ว ${g ? g.trips : 0} ครั้ง`]; } } }) },
          scales: { x: { ticks: Object.assign({ maxRotation: 0 }, TICK), grid: GRID }, y: { beginAtZero: true, ticks: TICK, grid: GRID } } } });
    };
    const seg = (on, off, fn) => { $(on).classList.add('active'); $(off).classList.remove('active'); fn(); buildChart(); };
    $('#flVert').onclick = () => seg('#flVert', '#flHorz', () => { chartDir = 'x'; }); $('#flHorz').onclick = () => seg('#flHorz', '#flVert', () => { chartDir = 'y'; });
    $('#flByPlate').onclick = () => seg('#flByPlate', '#flByMonth', () => { chartMonthly = false; }); $('#flByMonth').onclick = () => seg('#flByMonth', '#flByPlate', () => { chartMonthly = true; });
    $('#flMetric').onchange = () => buildChart();
    $('#flChartT').onclick = () => { chartOpen = !chartOpen; $('#flChartBox').classList.toggle('hidden', !chartOpen); $('#flChartT').textContent = chartOpen ? '✕ ซ่อนกราฟ' : '📊 แสดงกราฟ'; if (chartOpen) buildChart(); else if (chartInst) { chartInst.destroy(); chartInst = null; } };
    $('#flSave').onclick = () => { if (!chartInst) { T.toast('ไม่มีกราฟให้บันทึก', 'err'); return; } const a = document.createElement('a'); a.download = `nj-chart-${flBkkToday()}.png`; a.href = $('#flChart').toDataURL('image/png'); document.body.appendChild(a); a.click(); a.remove(); T.toast('บันทึกกราฟสำเร็จ ✓', 'ok'); };
    // ---- ตัวกรอง: events ----
    $('#flPlateBtn').onclick = (e) => { e.stopPropagation(); $('#flPlateDd').classList.toggle('hidden'); };
    $('#flPlateDd').addEventListener('click', (e) => e.stopPropagation());
    const outside = () => { const dd = $('#flPlateDd'); if (!dd) { document.removeEventListener('click', outside); return; } dd.classList.add('hidden'); }; document.addEventListener('click', outside);
    $('#flFrom').onchange = () => { F.from = $('#flFrom').value; apply(); }; $('#flTo').onchange = () => { F.to = $('#flTo').value; apply(); };
    $('#flDateClr').onclick = () => { $('#flFrom').value = ''; $('#flTo').value = ''; F.from = ''; F.to = ''; apply(); };
    $('#flBelow').onchange = () => { F.below = $('#flBelow').value; apply(); };
    $('#flFsF').onchange = () => { F.fs = $('#flFsF').value; apply(); };
    $('#flQ').addEventListener('input', T.debounce(() => { const q = $('#flQ'); if (!q) return; F.q = q.value; apply(); }, 250)); // ออกจากหน้าก่อนครบ 250 ms = ไม่ทำงาน
    // ---- actions ----
    $('#flReload').onclick = async () => { T.toast('🔄 กำลังโหลดข้อมูลใหม่...'); if (await renderAll()) T.toast(`โหลดสำเร็จ ${ALL.length} รายการ ✓`, 'ok'); };
    $('#flClear').onclick = () => { F.plates = []; F.from = ''; F.to = ''; F.below = 'all'; F.fs = 'act'; F.q = ''; $('#flFrom').value = ''; $('#flTo').value = ''; $('#flBelow').value = 'all'; $('#flFsF').value = 'act'; $('#flQ').value = ''; buildPlateList(); apply(); T.toast('ล้างตัวกรองแล้ว ✓', 'ok'); };
    $('#flCalc').onclick = () => T.modal({ title: '⛽ เครื่องคำนวณน้ำมัน', size: 's', body: `<div class="inline-row"><div class="field"><label>ระยะทาง (กม.)</label><input type="number" step="0.1" class="inp" id="c_dist" placeholder="เช่น 200"></div><div class="field"><label>กม. ต่อลิตร</label><input type="number" step="0.1" class="inp" id="c_kpl" placeholder="เช่น 5.5"></div><div class="field"><label>ราคาน้ำมัน (บาท/ลิตร)</label><input type="number" step="0.01" class="inp" id="c_price" placeholder="เช่น 29.50"></div></div>
        <div class="kv fl-calc"><div class="k">ลิตรที่ใช้</div><div class="v b" id="c_res_lt">—</div><div class="k">ค่าน้ำมัน (ราคาเต็ม)</div><div class="v b" id="c_res_cost">—</div><div class="k">80% ของราคา</div><div class="v b" id="c_res_half">—</div><div class="k">ค่าคนขับ (10%, ขั้นต่ำ 300)</div><div class="v b" id="c_res_driver">—</div><div class="k">ต้นทุน/กม.</div><div class="v b" id="c_res_cpk">—</div><div class="k">ต้นทุนรวม (น้ำมัน + คนขับ)</div><div class="v b" id="c_res_costtotal">—</div><div class="k">💰 ราคารวม (ขาย) (ค่าน้ำมัน + 80% + ค่าคนขับ)</div><div class="v b" id="c_res_total" style="color:var(--green)">—</div></div>`,
      foot: '<button class="btn" id="calcClearBtn">🗑 ล้างค่า</button><button class="btn" data-close>ปิด</button>',
      onOpen: (el) => { const fmtN = (v) => Number(v).toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); const ids = ['c_res_lt', 'c_res_cost', 'c_res_half', 'c_res_driver', 'c_res_cpk', 'c_res_costtotal', 'c_res_total'];
        const calc = () => { const dist = Number($('#c_dist', el).value) || 0, kpl = Number($('#c_kpl', el).value) || 0, price = Number($('#c_price', el).value) || 0; if (!(dist > 0 && kpl > 0)) { ids.forEach((i) => { $('#' + i, el).textContent = '—'; }); return; }
          const liters = dist / kpl; const cost = liters * price; const half = cost * 0.8; const driver = cost > 0 ? Math.max(cost * 0.10, 300) : 0; const costTotal = cost + driver; const sellTotal = cost + half + driver;
          $('#c_res_lt', el).textContent = fmtN(liters) + ' ลิตร'; const pv = price > 0; $('#c_res_cost', el).textContent = pv ? fmtN(cost) + ' บาท' : '—'; $('#c_res_half', el).textContent = pv ? fmtN(half) + ' บาท' : '—'; $('#c_res_driver', el).textContent = pv ? fmtN(driver) + ' บาท' : '—'; $('#c_res_cpk', el).textContent = pv ? fmtN(price / kpl) + ' บาท/กม.' : '—'; $('#c_res_costtotal', el).textContent = pv ? fmtN(costTotal) + ' บาท' : '—'; $('#c_res_total', el).textContent = pv ? fmtN(sellTotal) + ' บาท' : '—'; };
        ['c_dist', 'c_kpl', 'c_price'].forEach((i) => $('#' + i, el).addEventListener('input', calc)); $('#calcClearBtn', el).onclick = () => { ['c_dist', 'c_kpl', 'c_price'].forEach((i) => { $('#' + i, el).value = ''; }); calc(); }; setTimeout(() => $('#c_dist', el).focus(), 30); } });
    // ➕ บันทึกบิลขนส่ง (insert fuel_logs) / ✏️ แก้ไข (update id เดิม — ไม่สร้างแถวใหม่) ผ่าน RPC เดิม tnj_fuel_logs_save (ตรวจสิทธิ์ + Audit ฝั่ง Server)
    const openForm = (r) => {
      if (!canAdd) return T.toast('ไม่มีสิทธิ์บันทึก / แก้ไข', 'err');
      const edit = !!r; const px = edit ? 'e' : 'f';
      T.modal({ title: edit ? '⛽ แก้ไขข้อมูลน้ำมัน' : '⛽ บันทึกข้อมูลน้ำมัน', size: 'w fl-modal', noMask: false, body: flFormHtml(px, edit),
        foot: edit ? '<button class="btn" data-close>ยกเลิก</button><button class="btn btn-p" id="flSaveE">💾 บันทึกการแก้ไข</button>' : '<button class="btn" id="flClr">🗑 ล้างฟอร์ม</button><button class="btn btn-p" id="flSaveF">💾 บันทึกข้อมูล</button>',
        onOpen: (el, close) => {
          const q = (k) => $('#' + px + '_' + k, el); loadRoutes(); let busy = false;
          el.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') e.preventDefault(); });
          q('plate').onchange = () => { q('driver').value = flGd(q('plate').value); };
          ['mb', 'ma', 'tc', 'ppl', 'sell', 'other'].forEach((k) => q(k).addEventListener('input', () => flRecalc(el, px)));
          const showErr = (m) => { const err = q('err'); err.textContent = m; err.classList.toggle('hidden', !m); };
          if (!edit) {
            q('date').value = flBkkToday(); q('runno').value = maxId != null ? '#' + (Number(maxId) + 1) : 'อัตโนมัติ';
            const clear = () => { ['plate', 'driver', 'route', 'job', 'mb', 'ma', 'dist', 'tc', 'ppl', 'lt', 'sell', 'other', 'adv', 'trip', 'net', 'note', 'cost_total'].forEach((k) => { q(k).value = ''; }); q('date').value = flBkkToday(); flUpdateKplBox(el, 'f', null); showErr(''); };
            $('#flClr', el).onclick = clear;
            $('#flSaveF', el).onclick = async () => {
              if (busy) return; const v = flPayload(el, 'f', true); const m = flValidate(el, 'f', v); showErr(m); if (m) return;
              busy = true; try { T.loading(true); await T.auth('tnj_fuel_logs_save', { p_id: null, p: v }, { silent: true }); close(); T.toast('บันทึกเรียบร้อย ✓', 'ok'); await renderAll(); loadRoutes(); }
              catch (e) { showErr('⚠ บันทึกไม่สำเร็จ: ' + T.parseErr(e).text); } finally { busy = false; T.loading(false); }
            };
          } else {
            q('id').value = r.id; q('runno').value = '#' + r.id; q('company').value = r.company_name || ''; q('container').value = r.container_no || ''; q('date').value = String(r.fuel_date || '').slice(0, 10); q('plate').value = r.plate_no; q('driver').value = r.driver_name;
            q('route').value = r.route_location || ''; q('job').value = r.job_bl || ''; q('mb').value = Number(r.mileage_before); q('ma').value = Number(r.mileage_after); q('lt').value = Number(r.liters);
            { const _tc = Number(r.total_cost), _ppl = Number(r.price_per_liter); if (_tc > 0 && _ppl > 0) q('lt').value = (_tc / _ppl).toFixed(2); }
            q('ppl').value = Number(r.price_per_liter); q('tc').value = Number(r.total_cost); q('sell').value = Number(r.selling_price) || ''; q('other').value = Number(r.other_expenses) || ''; q('adv').value = Number(r.advance_payment) || '';
            const _sellE = Number(r.selling_price || 0); q('trip').value = _sellE > 0 ? Math.floor(_sellE * 0.10) : (Number(r.trip_fee) || ''); q('note').value = r.note || '';
            const distV = Number(r.mileage_after) - Number(r.mileage_before); q('dist').value = distV > 0 ? distV.toFixed(2) : '—';
            const ct = Number(r.total_cost) + Number(r.other_expenses || 0); q('cost_total').value = ct > 0 ? ct.toFixed(2) : '';
            const net = Number(r.selling_price || 0) - ct; q('net').value = ct > 0 || Number(r.selling_price) ? net.toFixed(2) + ' บาท' : ''; q('net').style.color = net >= 0 ? 'var(--green)' : 'var(--red)';
            flUpdateKplBox(el, 'e', flMetrics(r.mileage_before, r.mileage_after, r.total_cost, r.price_per_liter, r.liters));
            $('#flSaveE', el).onclick = async () => {
              if (busy) return; const payload = flPayload(el, 'e', false); const m = flValidate(el, 'e', payload); showErr(m); if (m) return;
              busy = true; try { T.loading(true); await T.auth('tnj_fuel_logs_save', { p_id: Number(q('id').value), p: payload }, { silent: true }); close(); T.toast('แก้ไขข้อมูลแล้ว ✓', 'ok'); await renderAll(); }
              catch (e) { showErr('⚠ แก้ไขไม่สำเร็จ: ' + T.parseErr(e).text); } finally { busy = false; T.loading(false); }
            };
          }
        } });
    };
    const ad = $('#flAdd'); if (ad) ad.onclick = () => openForm(null);
    // Excel ไฟล์เดียว 2 Sheet (Fuel Report + Summary) — xlsx-js-style · ส่งออกทุกแถวตามตัวกรอง (RECS ทุกหน้า) · ตัวเลขจากสูตรกลาง flMetrics (ตรงกับหน้าจอ)
    $('#flXls').onclick = async () => {
      if (!RECS.length) { T.toast('ไม่มีข้อมูลสำหรับ Export', 'err'); return; }
      let X; try { T.loading(true); X = await flEnsureXlsxStyle(); } catch (e) { T.toast(e.message, 'err'); return; } finally { T.loading(false); }
      const data = RECS.map((r) => { const c = r.calc; const adv = Number(r.advance_payment || 0), trip = Number(r.trip_fee || 0);
        return { 'วันที่': r.fuel_date || '', 'ทะเบียน': r.plate_no || '', 'คนขับ': r.driver_name || '', 'ระยะทาง (กม.)': +c.dist.toFixed(2), 'ลิตรจริง': +c.lt.toFixed(2), 'ราคาต่อลิตร': +c.ppl.toFixed(2), 'รวมเงิน': +c.tc.toFixed(2), 'เงินล่วงหน้า': +adv.toFixed(2), 'ค่าเที่ยว': +trip.toFixed(2),
          'กม./ลิตร': +(c.kpl || 0).toFixed(2), 'ลิตรควรใช้': +c.expected.toFixed(2), 'ลิตรเกิน': +c.excess.toFixed(2), 'หักเงิน (บาท)': +c.penalty.toFixed(0), 'สถานะ': r.fs === 'FILLED' ? `เติมแล้ว (${FL_ST[flFillState(c)][3]})` : FL_FS[r.fs][1] }; });
      const SALARY_FIXED = 9300; const sm = {}; // เงินเดือนฟิก 9,300 (ตามต้นแบบ — ใช้ใน Excel เท่านั้น ไม่แตะระบบเงินเดือน)
      RECS.forEach((r, i) => { const row = data[i]; const k = r.plate_no; if (!k) return; if (!sm[k]) sm[k] = { plate: r.plate_no, driver: r.driver_name || '', rows: [], trips: 0, dist: 0, lt: 0, cost: 0, excess: 0, penalty: 0, below: 0, trip: 0, adv: 0 };
        sm[k].rows.push(r); sm[k].trips++; sm[k].dist += r.calc.dist; sm[k].lt += r.calc.lt; sm[k].cost += r.calc.tc; sm[k].excess += row['ลิตรเกิน']; sm[k].penalty += row['หักเงิน (บาท)']; sm[k].trip += Number(r.trip_fee || 0); sm[k].adv += Number(r.advance_payment || 0); if (r.calc.state === 'low') sm[k].below++; });
      const summaryHeaders = ['ทะเบียน', 'คนขับ', 'จำนวนครั้ง', 'ระยะทางรวม (กม.)', 'ลิตรรวม', 'ค่าใช้จ่ายรวม (บาท)', 'เฉลี่ย กม./ลิตร', 'ลิตรเกินรวม', 'หักเงินรวม (บาท)', 'ครั้งที่ต้องหัก', 'เงินเดือน', 'ค่าเที่ยว', 'ยอดเงินได้', 'หักเงินล่วงหน้า', 'หักเงินรวม (บาท)', 'หักลากิจ', 'ยอดสุทธิต้องได้'];
      const summaryRows = Object.values(sm).map((x) => { const incomeTotal = SALARY_FIXED + x.trip; const lapakij = 0; const netPay = incomeTotal - x.adv - x.penalty - lapakij;
        return [x.plate, x.driver, x.trips, +x.dist.toFixed(2), +x.lt.toFixed(2), +x.cost.toFixed(2), +aKpl(agg(x.rows)).toFixed(2), +x.excess.toFixed(2), +x.penalty.toFixed(0), x.below, SALARY_FIXED, +x.trip.toFixed(2), +incomeTotal.toFixed(2), +x.adv.toFixed(2), +x.penalty.toFixed(0), lapakij, +netPay.toFixed(2)]; });
      const wb = X.utils.book_new(); const thin = { style: 'thin', color: { rgb: '000000' } }; const thinBorder = { top: thin, bottom: thin, left: thin, right: thin };
      const headerStyle = { fill: { patternType: 'solid', fgColor: { rgb: 'FFFF00' } }, font: { sz: 12, bold: true }, alignment: { horizontal: 'center', vertical: 'center', wrapText: true }, border: thinBorder }; const dataStyle = { font: { sz: 11 }, alignment: { vertical: 'center' }, border: thinBorder };
      const applyStyles = (sheet) => { const ref = sheet['!ref']; if (!ref) return; const range = X.utils.decode_range(ref); for (let R = range.s.r; R <= range.e.r; R++) for (let C = range.s.c; C <= range.e.c; C++) { const addr = X.utils.encode_cell({ r: R, c: C }); if (!sheet[addr]) sheet[addr] = { v: '', t: 's' }; sheet[addr].s = R === 0 ? headerStyle : dataStyle; } sheet['!rows'] = sheet['!rows'] || []; sheet['!rows'][0] = { hpt: 24 }; };
      const ws = X.utils.json_to_sheet(data); ws['!cols'] = [12, 10, 14, 13, 11, 12, 13, 13, 13, 11, 12, 11, 14, 14].map((w) => ({ wch: w })); applyStyles(ws); X.utils.book_append_sheet(wb, ws, 'Fuel Report');
      const ws2 = X.utils.aoa_to_sheet([summaryHeaders, ...summaryRows]); ws2['!cols'] = [10, 14, 11, 18, 11, 18, 14, 13, 18, 13, 11, 11, 13, 16, 18, 11, 18].map((w) => ({ wch: w })); applyStyles(ws2); X.utils.book_append_sheet(wb, ws2, 'Summary');
      X.writeFile(wb, `NJ_Fuel_Report_${flBkkToday()}.xlsx`); T.toast('Export Excel สำเร็จ ✓', 'ok');
    };
    // ✏️ แก้ไขแถว JOB — Popup ในหน้ารายงาน (ไม่เปลี่ยนหน้า) · 6 ช่อง (2 แถว × 3): ไมล์ก่อนเติม / ไมล์หลังเติม / ระยะทาง (อัตโนมัติ) · ราคารวมน้ำมัน / ราคาต่อลิตร / จำนวนลิตร (อัตโนมัติ)
    //   โหลดข้อมูลจริงของ JOB + รถคันที่เลือกทุกครั้ง (tnj_job_get) · บันทึกผ่าน RPC เดิมเท่านั้น (สิทธิ์ + Audit เดิม):
    //   ไมล์ = tnj_mileage_edit (UPDATE ไมล์ JOB · เฉพาะแถวรถหลัก — ไมล์มีระดับ JOB) · น้ำมัน: ใบเสร็จของรถคันนี้ 1 บิล = tnj_fuel_edit (UPDATE บิลเดิม)
    //   ยังไม่มีบิล (รถหลัก) = tnj_fuel_add เฉพาะเมื่อกรอกราคารวม + ราคาต่อลิตรครบ · มีหลายบิล = แสดงยอดรวมอย่างเดียว (ห้ามเขียนทับ / รวมยอดผิด)
    // ไมล์ก่อนเติมอัตโนมัติ = ไมล์หลังเติมของรายการเติมน้ำมันก่อนหน้า "ทะเบียนเดียวกัน" ตามวันเวลาเติมจริง (ก่อนเวลาของแถวนี้)
    //   แหล่ง: รายการรถจาก JOB ที่มีใบเสร็จ (เวลา = เวลาเติมล่าสุดของใบเสร็จ · ไม่มี = เวลาปิดงาน) รวม JOB ก่อนหน้าที่ไม่แสดง + บิลขนส่ง (fuel_logs: วันที่บิล)
    //   ไม่มีประวัติ = เว้นว่าง (ไม่ใส่ 0) · ใช้เฉพาะเมื่อแถวนี้ยังไม่มีไมล์ก่อนเติม (ไม่ทับค่าเดิม / แก้ย้อนหลังไม่ดึงค่าปัจจุบัน)
    const prevFill = (r) => { const pk = flPlateKey({ license_plate: r.plate_no, vehicle_id: r.vehicle_id }); const ref = Date.parse(r.completed_at || ''); if (!pk || !isFinite(ref)) return null; const c = [];
      UNITS.forEach((u) => { if (u.unitKey === r.key || flPlateKey(u) !== pk || !u.hasFuel) return; const me = num(u.isMain ? u.end_mileage : u.unit_end_mileage); const t = isFinite(u.f_last) ? u.f_last : Date.parse(u.completed_at || '');
        if (me > 0 && isFinite(t) && t < ref) c.push({ m: me, t, src: `JOB ${u.job_no || u.bl_no || ''}`.trim() }); });
      ALL.forEach((x) => { if (x.src !== 'FL' || flPlateKey({ license_plate: x.plate_no }) !== pk || !(x.base.lt > 0 || x.base.tc > 0)) return; const t = Date.parse((x.fuel_date || '') + 'T00:00:00+07:00');
        if (x.mileage_after > 0 && isFinite(t) && t < ref) c.push({ m: Number(x.mileage_after), t, src: `บิล #${x.id}` }); });
      c.sort((a, b) => b.t - a.t || b.m - a.m); return c[0] || null; };
    const openJobEdit = async (r) => {
      if (!canDel) return T.toast('ไม่มีสิทธิ์แก้ไข (เฉพาะ SUPER_ADMIN / ADMIN)', 'err');
      let job; try { T.loading(true); job = await T.auth('tnj_job_get', { p_job_id: r.job_id }, { silent: true }); } catch (e) { return T.toast('โหลดข้อมูล JOB ไม่สำเร็จ: ' + T.parseErr(e).text, 'err'); } finally { T.loading(false); }
      if (!job || String(job.id) !== String(r.job_id) || !$('#flList')) return;
      const m = job.mileage || {}; const all = Array.isArray(job.fuel) ? job.fuel : [];
      const fu = all.filter((f) => (r.isMain ? !f.vehicle_id || !(r.otherVeh || []).includes(f.vehicle_id) : f.vehicle_id === r.vehicle_id)); // ใบเสร็จของรถคันนี้ (กติกาเดียวกับตาราง)
      const sumA = fu.reduce((a, x) => a + (Number(x.total_amount) || 0), 0), sumL = fu.reduce((a, x) => a + (Number(x.liters) || 0), 0); const one = fu.length === 1 ? fu[0] : null;
      const milOk = true, fuelOk = fu.length <= 1; // หลายบิล = แสดงยอดรวมอย่างเดียว
      const mStart = r.isMain ? m.start_mileage : r.mileage_before, mEnd = r.isMain ? m.end_mileage : r.mileage_after; // ไมล์ของรถคันนี้ (รถหลัก = ไมล์ JOB · ตู้ 2+ = ไมล์รายตู้)
      const pf = mStart == null ? prevFill(r) : null; // ดึงอัตโนมัติเฉพาะเมื่อยังไม่มีไมล์ก่อนเติม
      const bkkD = (t) => new Date(t + 7 * 3600e3).toISOString().slice(0, 10);
      const v0 = (x) => (x == null || x === '' ? '' : String(Number(x)));
      const fld = (id, label, ro, extra = '') => `<div class="field"><label for="je_${id}">${label}</label><input ${ro ? 'class="inp ro" readonly tabindex="-1"' : 'type="number" min="0" step="0.01" inputmode="decimal" class="inp"'} id="je_${id}" ${extra}></div>`;
      const notes = [mStart == null ? (pf ? `ไมล์ก่อนเติม ${flFmt(pf.m, 0)} ดึงอัตโนมัติจากรายการเติมก่อนหน้าของทะเบียน ${r.plate_no} (${pf.src} · ${bkkD(pf.t)}) — แก้ไขได้` : `ไม่พบประวัติการเติมก่อนหน้าของทะเบียน ${r.plate_no || '-'} — กรอกไมล์ก่อนเติมเอง`) : '', fu.length > 1 ? `รถคันนี้มีใบเสร็จ ${fu.length} บิล (รวม ${flFmt(sumL)} ลิตร) — แสดงยอดรวมเท่านั้น เพื่อไม่ให้เขียนทับหลักฐาน` : '', fu.length === 0 ? 'ยังไม่มีรายการน้ำมันของรถคันนี้ — กรอกราคารวม + ราคาต่อลิตร เพื่อบันทึกรายการใหม่ของรถคันนี้' : '', fuelOk ? 'จำนวนลิตร = ราคารวม ÷ ราคาต่อลิตร · ยอดที่บันทึก = ลิตร × ราคาต่อลิตร' : ''].filter(Boolean);
      T.modal({ title: `✏️ แก้ไขไมล์ / น้ำมัน — ${job.job_no || T.jobRef(job)} · ${r.plate_no || '-'}`, size: 'fl-je', body: `<div class="fl-je-grid">
          ${fld('mb', 'ไมล์ก่อนเติม', !milOk)}${fld('ma', 'ไมล์หลังเติม', !milOk)}${fld('dist', 'ระยะทาง (กม.)', true)}
          ${fld('tc', 'ราคารวมน้ำมัน (บาท)', !fuelOk)}${fld('ppl', 'ราคาต่อลิตร (บาท)', !fuelOk)}${fld('lt', 'จำนวนลิตร', true)}</div>
        <div class="xs muted mt1" id="je_note">${notes.map((x) => h(x)).join('<br>')}</div><div class="alert err hidden mt1" id="je_err"></div>`,
        foot: '<button class="btn" data-close>ยกเลิก</button><button class="btn btn-p" id="jeSave">💾 บันทึก</button>',
        onOpen: (el, close) => {
          const q = (k) => el.querySelector('#je_' + k); let busy = false;
          q('mb').value = mStart == null ? (pf ? String(pf.m) : '') : v0(mStart); q('ma').value = v0(mEnd);
          q('tc').value = fu.length ? String(+sumA.toFixed(2)) : ''; q('ppl').value = one ? v0(one.price_per_liter) : fu.length > 1 && sumL > 0 ? String(+(sumA / sumL).toFixed(2)) : '';
          const N = (k) => { const t = String(q(k).value).replace(/,/g, '').trim(); return t === '' ? null : Number(t); };
          const lit = () => { const a = N('tc'), p = N('ppl'); return a > 0 && p > 0 ? +(a / p).toFixed(2) : null; };
          const chk = () => { const a = N('mb'), b = N('ma'), tc = N('tc'), pp = N('ppl');
            if ([a, b, tc, pp].some((v) => v != null && !(isFinite(v) && v >= 0))) return 'ตัวเลขต้องเป็น 0 ขึ้นไป';
            if (a != null && b != null && b < a) return 'ไมล์หลังเติมต้องไม่น้อยกว่าไมล์ก่อนเติม';
            if (fuelOk && (tc != null || pp != null) && !(tc > 0 && pp > 0)) return 'กรอกราคารวมน้ำมันและราคาต่อลิตรให้ครบ (มากกว่า 0)';
            if (fuelOk && tc > 0 && pp > 0 && !(lit() > 0)) return 'จำนวนลิตรต้องมากกว่า 0';
            return ''; };
          const showErr = (t) => { q('err').textContent = t ? '⚠ ' + t : ''; q('err').classList.toggle('hidden', !t); };
          const recalc = () => { const a = N('mb'), b = N('ma'), e = chk(); q('dist').value = a != null && b != null && b >= a ? flFmt(b - a, 1) : '';
            q('lt').value = fu.length > 1 ? flFmt(sumL) : lit() != null ? flFmt(lit()) : ''; showErr(e); };
          ['mb', 'ma', 'tc', 'ppl'].forEach((k) => q(k).addEventListener('input', recalc)); recalc();
          el.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); const sb = el.querySelector('#jeSave'); if (sb) sb.click(); } });
          el.querySelector('#jeSave').onclick = async () => {
            if (busy) return; const e = chk(); showErr(e); if (e) return;
            const a = N('mb'), b = N('ma'), tc = N('tc'), pp = N('ppl'), lt = lit(); const s0 = mStart == null ? null : Number(mStart), e0 = mEnd == null ? null : Number(mEnd);
            const milCh = milOk && (a !== s0 || b !== e0);
            const fuelCh = fuelOk && (one ? (lt != null && (Math.abs(lt - Number(one.liters)) > 0.004 || Math.abs(pp - Number(one.price_per_liter)) > 0.004)) : lt != null);
            if (!milCh && !fuelCh) { close(); return; } // ไม่มีการเปลี่ยนแปลง = ไม่บันทึก
            busy = true; el.querySelector('#jeSave').disabled = true; let done = 0;
            const reason = pf && a !== pf.m ? `แก้ไขไมล์ก่อนเติม (ค่าจากประวัติ ${pf.m} → ${a == null ? '-' : a}) จากหน้า ⛽ รายงานไมล์ / น้ำมัน` : pf ? `ไมล์ก่อนเติมจากรายการก่อนหน้า (${pf.src}) · หน้า ⛽ รายงานไมล์ / น้ำมัน` : 'แก้ไขจากหน้า ⛽ รายงานไมล์ / น้ำมัน';
            try { T.loading(true);
              if (milCh) { if (r.isMain) await T.auth('tnj_mileage_edit', { p_job_id: job.id, p_start: a, p_end: b, p_reason: reason }, { silent: true });
                else await T.auth('tnj_fuel_unit_mileage_set', { p_container_id: r.container_id, p_start: a, p_end: b }, { silent: true }); done++; mutSeq++; } // รถคันนี้เท่านั้น
              if (fuelCh) { if (one) await T.auth('tnj_fuel_edit', { p_fuel_id: one.id, p: { liters: lt, price_per_liter: pp }, p_reason: reason }, { silent: true }); // UPDATE บิลเดิม
                else if (r.isMain) await T.auth('tnj_fuel_add', { p_job_id: job.id, p: { liters: lt, price_per_liter: pp, note: reason } }, { silent: true }); // INSERT รถหลัก (RPC เดิม)
                else await T.auth('tnj_fuel_unit_add', { p_job_id: job.id, p_container_id: r.container_id, p: { liters: lt, price_per_liter: pp, note: reason } }, { silent: true }); // INSERT รถตู้ 2+
                done++; mutSeq++;
                if (r.fs !== 'FILLED' || (FS[r.key] && FS[r.key] !== 'FILLED')) { try { await T.auth('tnj_fuel_status_set', { p_key: r.key, p_status: 'FILLED' }, { silent: true }); FS[r.key] = 'FILLED'; } catch (_) { /* สถานะบันทึกไม่ได้ = คงค่าเดิม */ } } }
              close(); T.toast('บันทึกเรียบร้อย ✓', 'ok'); await renderAll(true); }
            catch (err) { showErr((done ? 'บันทึกไมล์แล้ว แต่บันทึกน้ำมันไม่สำเร็จ: ' : 'บันทึกไม่สำเร็จ: ') + T.parseErr(err).text); if (done) renderAll(true, true); }
            finally { busy = false; T.loading(false); const sb = el.querySelector('#jeSave'); if (sb) sb.disabled = false; }
          };
          setTimeout(() => { const ae = document.activeElement; if (ae && ae !== document.body && el.contains(ae) && ae.tagName === 'INPUT') return; const f = el.querySelector(pf || mStart != null ? '#je_ma' : '#je_mb'); if (f) f.focus(); }, 30); // ไม่แย่งโฟกัสถ้าผู้ใช้เริ่มกรอกแล้ว · ไมล์ก่อนเติมมีค่าแล้ว = เริ่มที่ไมล์หลังเติม
        } });
    };
    // อัปเดตอัตโนมัติ: ปิดงาน / เปิดงานกลับ / แก้ JOB → สัญญาณ Realtime เดิม (tnj:office · ช่องเดียวกับรายงานขนส่ง ไม่สมัครซ้ำ) + สำรองทุก 60 วิ เมื่อเปิดหน้าอยู่ · ข้ามขณะเปิด Popup
    const liveRefresh = T.debounce(() => { const ae = document.activeElement; if (!$('#flList') || document.querySelector('.overlay') || (ae && ae.closest && ae.closest('#flBody'))) return; renderAll(true, true); }, 1500);
    T.subscribe('tnj:office', (p, ev) => { if (ev === 'status' || ev === 'job') liveRefresh(); });
    T.every('fuelreport', 60000, liveRefresh);
    renderTable(); await renderAll();
  }

  /* ---------- 👨‍✈️ ประวัติคนขับ — รายได้จาก Timeline (สูตรเดิม freeTime) + เบิกล่วงหน้า / ประกันสังคม + หักน้ำมันต่ำกว่าเกณฑ์ที่อนุมัติ (RUN-28 · SUPER_ADMIN / ADMIN) ---------- */
  // รายได้ประจำ (ต่องวด 26–25): เงินเดือน 9,000 + โทรศัพท์ 300 · รายได้วิ่งงาน = ค่าเที่ยว + ค้างคืน + ค่ารอ ของตู้ที่ปิดงานแล้ว (freeTime().driver เดิม — ไม่เปลี่ยนสูตร · 1 ตู้ = 1 เที่ยว ไม่นับซ้ำ)
  // ขั้นต่ำ: รายได้พื้นฐาน < 20,000 → เพิ่มส่วนต่างก่อนหัก (เฉพาะเลือกครบงวด 26–25) · หัก = เบิกล่วงหน้า + หักน้ำมันที่อนุมัติแล้ว + ประกันสังคม (เงินสุทธิต่ำกว่า 20,000 ได้)
  // หักน้ำมัน: ชุดเดียวกับรายงานไมล์ / น้ำมัน (บิล + JOB สุดท้ายต่อรถต่อวัน · สถานะ 🟢 เติมแล้ว · คำนวณได้จริง) · ส่วนต่าง = MAX(0, 3.00 − กม./ลิตร) · ยอดหัก = ส่วนต่าง × ราคาต่อลิตร
  const DP = { SALARY: 9000, PHONE: 300, MIN: 20000, KPL: 3.00, COMPANY: 'N.J. Logistics & Fruits Co., Ltd.', HIDE: ['ชัยวัตร'] };
  // คนขับที่ไม่แสดงในเมนูนี้ (ทุกแท็บ / ยอดรวม / Export) — ชื่อตรงทั้งชื่อ หรือ ชื่อต้นตรง · ซ่อนการแสดงผลเท่านั้น ไม่ลบ / ไม่แก้ข้อมูลใน DB
  const DP_EK = [['salary', 'เงินเดือน'], ['phone', 'ค่าโทรศัพท์'], ['trip', 'ค่าเที่ยว'], ['night', 'ค้างคืน'], ['wait', 'ค่ารอ'], ['adv', 'เบิกล่วงหน้า'], ['fuel', 'หักน้ำมัน'], ['ss', 'ประกันสังคม']]; // ช่องที่แก้ไขได้ใน สรุปสิ้นเดือน (RUN-29)
  const dpHideName = (n) => { const t = String(n || '').trim().replace(/\s+/g, ' '); return !!t && DP.HIDE.some((x) => t === x || t.split(' ')[0] === x); };
  const dpR2 = (v) => Math.round((Number(v) || 0) * 100 + Number.EPSILON * 100) / 100;
  const dpF = (v) => flFmt(v, 2);
  const dpYmd = (y, m, d) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  // งวดเงินเดือน 26–25 ของวันที่ (26 ขึ้นไป = งวดเดือนนี้ · 1–25 = งวดเดือนก่อน)
  function dpPeriod(d) { const [y, m, dd] = String(d).slice(0, 10).split('-').map(Number); let ys = y, ms = m; if (dd < 26) { ms -= 1; if (ms < 1) { ms = 12; ys -= 1; } } let ye = ys, me = ms + 1; if (me > 12) { me = 1; ye += 1; } return { start: dpYmd(ys, ms, 26), end: dpYmd(ye, me, 25) }; }
  const dpPeriodLabel = (p) => `${hlDMY(p.start)} – ${hlDMY(p.end)}`;
  const dpIsFull = (from, to) => { const p = dpPeriod(from); return p.start === from && p.end === to; };
  // คนขับ: driver_id ก่อน · ไม่มี id = จับคู่ชื่อเต็ม / ชื่อต้น (ไม่ซ้ำ) กับทะเบียนคนขับ · ไม่พบ = ใช้ชื่อตามข้อมูล
  function dpDriverKey(id, name, drivers) {
    if (id) return 'D:' + id; const n = String(name || '').trim().replace(/\s+/g, ' '); if (!n) return '';
    const ex = drivers.filter((d) => String(d.full_name || '').trim().replace(/\s+/g, ' ') === n); if (ex.length === 1) return 'D:' + ex[0].id;
    const fn = drivers.filter((d) => String(d.full_name || '').trim().split(/\s+/)[0] === n); if (fn.length === 1) return 'D:' + fn[0].id;
    return 'N:' + n;
  }
  // local208: ค่าเที่ยวคนขับตามลูกค้า — ใช้เฉพาะเมนู 👨‍✈️ ประวัติคนขับ (ทุกแท็บ + Export Excel) · คำนวณตอนแสดงผลเท่านั้น (ไม่แก้ / ไม่บันทึกข้อมูลใน DB)
  //   KUANG PEI SAN FOOD PRODUCTS PUBLIC CO., LTD. = 5,000 บาท / เที่ยว คงที่ทุกครั้ง · ลูกค้าอื่น = ค่าเที่ยวเดิม (DRV_TRIP)
  const DP_TRIP_CUST = [{ name: 'KUANG PEI SAN FOOD PRODUCTS', trip: 5000 }];
  const dpCustNorm = (s) => String(s || '').trim().replace(/\s+/g, ' ').toUpperCase();
  const dpTripOf = (customer) => { const c = dpCustNorm(customer); const x = c && DP_TRIP_CUST.find((y) => c.startsWith(y.name)); return x ? x.trip : DRV_TRIP; };
  T._dpTripOf = dpTripOf; // ใช้ทดสอบ
  // รายได้รายตู้จาก Timeline ของ JOB ที่ปิดแล้ว (เฉพาะตู้ที่ปิดงาน) — วันที่ = กำหนดส่งของตู้ (ไม่มี = วันที่ปิดตู้ เวลาไทย)
  function dpIncomeUnits(jobs, drivers) {
    const out = [];
    (jobs || []).forEach((j) => {
      const job = Object.assign({}, j, { containers: j.containers || [], timeline: j.timeline || [] });
      hlContainers(job).forEach((ct) => {
        if (!ctClosed(job, ct)) return;
        const ft = freeTime(job, ct); const d = ft.driver || null; const close = hlItems(job, ct).filter((t) => t.title === HL_CLOSE).pop();
        const k = ct.id ? job.containers.find((x) => x.id === ct.id) || {} : null; const inh = k && !k.driver_id && !String(k.driver_name || '').trim();
        const drvId = k ? (inh ? job.driver_id : k.driver_id) : job.driver_id; const drvName = k ? (inh ? job.driver_name : k.driver_name) : job.driver_name;
        out.push({ key: `${job.id}:${ct.id || 'c1'}`, job_id: job.id, job_no: job.job_no || '', bl_no: job.bl_no || '', customer: job.customer_name || '', ct_no: ct.no, container_no: ct.container_no || '',
          plate: ct.license_plate || (k && inh ? job.license_plate : '') || '', date: ct.factory_date ? String(ct.factory_date).slice(0, 10) : close ? bkk(close.event_at).date : '',
          dk: dpDriverKey(drvId, drvName, drivers), driver_name: drvName || '', trip: dpTripOf(job.customer_name), wait: d ? d.pot_wait : 0, night: d ? d.pot_night : 0, wait_h: d ? d.bill_hours : 0, nights: d ? ft.nights : 0, billable: d ? d.billable : null,
          pend: false, pot_wait: 0, pot_night: 0 }); // local213: รายได้คนขับ = ค่ารอ / ค้างคืนจาก Timeline จริงทันที (สูตรเดิม: Free Time 5 ชม. · 100/ชม. · ค้างคืน 500/คืน) ไม่ต้องรอเลือกเรียกเก็บลูกค้า · ไม่แตะ freeTime / ยอดเรียกเก็บลูกค้า / วางบิล
      });
    });
    return out;
  }
  // รายการหักน้ำมันต่ำกว่าเกณฑ์ (ชุดเดียวกับรายงานไมล์ / น้ำมัน)
  function dpFuelDeducts(flRows, units, fs, drivers) {
    const rows = [];
    (flRows || []).forEach((r) => { const c0 = flMetrics(r.mileage_before, r.mileage_after, r.total_cost, r.price_per_liter, r.liters); const key = 'FL:' + r.id; const st = FL_FS[fs[key]] ? fs[key] : flFsDefault(c0);
      rows.push({ key, src: 'บิล', ref: r.job_bl || `บิล #${r.id}`, date: String(r.fuel_date || '').slice(0, 10), dk: dpDriverKey(null, r.driver_name, drivers), driver_name: r.driver_name || '', plate: r.plate_no || '', calc: flGate(c0, st), fs: st }); });
    flLastPerPlateDay(flBuildUnits(units)).forEach(({ r: u }) => { const l = u.hasFuel ? u.f_l : null, a = u.hasFuel ? u.f_a : null;
      const c0 = flMetrics(u.isMain ? u.start_mileage : u.unit_start_mileage, u.isMain ? u.end_mileage : u.unit_end_mileage, a, l > 0 && a > 0 ? a / l : null, l); const st = FL_FS[fs[u.unitKey]] ? fs[u.unitKey] : flFsDefault(c0);
      rows.push({ key: u.unitKey, src: 'JOB', ref: u.job_no || u.bl_no || '', date: String(u.factory_date || '').slice(0, 10), dk: dpDriverKey(u.driver_id, u.driver_name, drivers), driver_name: u.driver_name || '', plate: u.license_plate || '', calc: flGate(c0, st), fs: st }); });
    return rows.filter((x) => x.fs === 'FILLED' && x.calc.kpl != null && x.calc.kpl < DP.KPL && x.calc.ppl > 0)
      .map((x) => { const diff = dpR2(Math.max(0, DP.KPL - x.calc.kpl)); return Object.assign(x, { kpl: x.calc.kpl, ppl: dpR2(x.calc.ppl), diff, amount: dpR2(diff * x.calc.ppl) }); });
  }
  // สรุปรายได้ 1 คน / 1 ช่วง — ใช้ทั้งหน้าจอ / Export (ตัวเลขชุดเดียวกัน)
  function dpSummary(inp) {
    const full = !!inp.full; const salary = full ? (inp.salary != null ? dpR2(inp.salary) : DP.SALARY) : 0, phone = full ? (inp.phone != null ? dpR2(inp.phone) : DP.PHONE) : 0; // salary / phone ส่งมา = ค่าที่แก้ (RUN-29)
    const trip = dpR2(inp.trip), night = dpR2(inp.night), wait = dpR2(inp.wait); const base = dpR2(salary + phone + trip + night + wait);
    const topup = full ? dpR2(Math.max(0, DP.MIN - base)) : 0; const gross = dpR2(base + topup);
    const adv = dpR2(inp.adv), fuel = dpR2(inp.fuel), ss = dpR2(inp.ss); const net = dpR2(gross - adv - fuel - ss);
    return { full, salary, phone, trip, night, wait, base, topup, gross, adv, fuel, fuel_pending: dpR2(inp.fuel_pending), ss, net };
  }
  T._dpSummary = dpSummary; T._dpPeriod = dpPeriod; // ใช้ทดสอบสูตร
  async function pageDriverPay(page) {
    if (!T.isAdmin()) { page.innerHTML = '<div class="empty">เมนูนี้สำหรับ SUPER_ADMIN / ADMIN เท่านั้น</div>'; return; }
    const today = flBkkToday(); const P0 = dpPeriod(today);
    const S = { tab: 'daily', d: { from: today, to: today, drv: '' }, p: { period: P0.start, from: P0.start, to: P0.end, drv: '' }, h: { drv: '', from: P0.start, to: P0.end }, e: { period: P0.start, edit: null } };
    let src = null, fuel = null, srcKey = '', seq = 0; const DPC = { src: new Map(), fuel: null }; // Cache 60 วิ · force (บันทึก / ค้นหา) = ล้างทั้งหมด
    const periods = (() => { const a = []; let p = dpPeriod(today); for (let i = 0; i < 2; i++) { const [y, m] = p.end.split('-').map(Number); p = dpPeriod(dpYmd(y, m, 26)); } // รวมงวดล่วงหน้า 2 งวด (กรอกเบิกล่วงหน้าไว้ก่อนได้)
      for (let i = 0; i < 15; i++) { a.push(p); const [y, m] = p.start.split('-').map(Number); p = dpPeriod(dpYmd(m === 1 ? y - 1 : y, m === 1 ? 12 : m - 1, 26)); } return a; })();
    S.h.from = periods[Math.min(4, periods.length - 1)].start; // ประวัติย้อนหลัง 3 งวดล่าสุด (ค่าเริ่มต้น)
    const perOpts = (sel) => { const list = periods.slice(); if (sel && !list.some((p) => p.start === sel)) list.push(dpPeriod(sel)); list.sort((a, b) => b.start.localeCompare(a.start)); // งวดที่เลือกอยู่นอกรายการ (เช่น งวดถัดไป) = เพิ่มให้เลือกได้
      return list.map((p) => `<option value="${p.start}"${p.start === sel ? ' selected' : ''}>งวด ${dpPeriodLabel(p)}</option>`).join(''); };
    page.innerHTML = `<div class="dp"><div class="dp-head"><div class="dp-ic">🚚</div><div><h1>👨‍✈️ ประวัติคนขับ</h1><div class="muted">รายงานรายได้และประวัติการทำงานของพนักงานขับรถ · ข้อมูลจาก Timeline + รายงานไมล์ / น้ำมัน ของ TRANSPORT NJ</div></div></div>
      <div class="dp-tabs" id="dpTabs">${[['daily', 'รายงานประจำวัน'], ['period', 'สรุปสิ้นเดือน'], ['entry', 'กรอกข้อมูลที่ต้องกรอกเอง'], ['history', 'ประวัติคนขับ']].map(([k, l]) => `<button type="button" data-tab="${k}"${k === S.tab ? ' class="active"' : ''}>${l}</button>`).join('')}</div>
      <div id="dpBody"></div></div>`;
    // ---- โหลดข้อมูล (ช่วงที่ต้องใช้) · โหลดซ้อน = ใช้ผลล่าสุดเท่านั้น ----
    const load = async (from, to, force, quiet) => { // local211: quiet = อัปเดตอัตโนมัติ (Realtime / ทุก 60 วิ) ไม่แสดง Loading
      const k = from + '|' + to; if (!force && src && srcKey === k) return true; const my = ++seq; const now = Date.now();
      if (force) { DPC.src.clear(); DPC.fuel = null; } const cs = DPC.src.get(k), cf = DPC.fuel; const hit = (x) => x && now - x.at < 60000;
      try { if (!quiet) T.loading(true);
        const [s, [fl, un, fs]] = await Promise.all([hit(cs) ? cs.v : Promise.all([T.auth('tnj_driver_pay_source', { p_from: from, p_to: to }, { silent: true }), // local210: + รายการประจำวันที่แก้ไข / อนุมัติ (RUN-54)
            T.auth('tnj_driver_day_list', { p_from: from, p_to: to }, { silent: true }).then((x) => (x && x.rows) || [], (e) => { if (T.isNotInstalled(e)) return null; throw e; })]).then(([a, b]) => Object.assign({}, a, { day_approvals: b })),
          hit(cf) ? cf.v : Promise.all([T.auth('tnj_fuel_logs_list', { p: {} }, { silent: true }), T.auth('tnj_fuel_report_units', {}, { silent: true }).catch(() => []), T.auth('tnj_fuel_status_list', {}, { silent: true }).catch(() => ({}))])]);
        if (!hit(cs)) DPC.src.set(k, { at: now, v: s }); if (!hit(cf)) DPC.fuel = { at: now, v: [fl, un, fs] };
        if (my !== seq || !$('#dpBody')) return false;
        const drivers = s.drivers || []; const units = dpIncomeUnits(s.jobs, drivers); const ded = dpFuelDeducts(fl.rows || [], Array.isArray(un) ? un : [], fs && typeof fs === 'object' ? fs : {}, drivers);
        // ซ่อนคนขับใน DP.HIDE: จับคู่ Key ด้วยรายชื่อเต็มก่อน แล้วตัดออกจากทุกชุดข้อมูล (รายวัน / งวด / ประวัติ / ตัวเลือกคนขับ / ยอดรวม / Export)
        const hideK = new Set(drivers.filter((d) => dpHideName(d.full_name)).map((d) => 'D:' + d.id)); const hid = (dk, name) => hideK.has(dk) || dpHideName(name) || (!!dk && dk.startsWith('N:') && dpHideName(dk.slice(2)));
        src = Object.assign({}, s, { drivers: drivers.filter((d) => !hideK.has('D:' + d.id)), units: units.filter((u) => !hid(u.dk, u.driver_name)), items: (s.items || []).filter((i) => !hideK.has('D:' + i.driver_id)), snapshots: (s.snapshots || []).filter((x) => !hideK.has('D:' + x.driver_id)), adjusts: (s.adjusts || []).filter((x) => !hideK.has('D:' + x.driver_id)) }); srcKey = k;
        fuel = ded.filter((x) => !hid(x.dk, x.driver_name));
        // local210: ยอดระบบรายวัน (คนขับ + วันที่) + รายการแก้ไข / อนุมัติรายวัน
        const dsm = new Map(); const dsg = (dk, date) => { const q = dk + '|' + date; if (!dsm.has(q)) dsm.set(q, { trip: 0, wait: 0, night: 0, adv: 0 }); return dsm.get(q); };
        src.units.forEach((u) => { if (!u.dk) return; const x = dsg(u.dk, u.date); x.trip += u.trip; x.wait += u.wait; x.night += u.night; });
        src.items.forEach((i) => { if (Number(i.advance_amount) > 0) dsg('D:' + i.driver_id, String(i.item_date).slice(0, 10)).adv += Number(i.advance_amount) || 0; });
        const dam = new Map(); const da = Array.isArray(s.day_approvals) ? s.day_approvals.filter((x) => !hideK.has('D:' + x.driver_id)) : null;
        (da || []).forEach((a) => { const q = 'D:' + a.driver_id + '|' + String(a.work_date).slice(0, 10); if (!dam.has(q)) dam.set(q, {}); dam.get(q)[a.item] = a; });
        Object.assign(src, { daySys: dsm, dayApp: da, dayAppM: dam }); return true;
      } catch (e) { if (my === seq && !quiet) T.toast('โหลดข้อมูลไม่สำเร็จ: ' + T.parseErr(e).text, 'err'); return false; } finally { if (!quiet) T.loading(false); } // ลดทุกครั้ง (โหลดซ้อนก็ไม่ค้าง)
    };
    const dName = (dk) => { if (!dk) return '-'; if (dk.startsWith('D:')) { const d = (src.drivers || []).find((x) => 'D:' + x.id === dk); if (d) return d.full_name; } const u = src.units.find((x) => x.dk === dk); return (u && u.driver_name) || dk.slice(2); };
    const drvOpts = (sel) => `<option value="">ทั้งหมด</option>` + (src ? src.drivers : []).filter((d) => d.is_active !== false || sel === 'D:' + d.id).map((d) => `<option value="D:${h(d.id)}"${sel === 'D:' + d.id ? ' selected' : ''}>${h(d.full_name)}</option>`).join('');
    const inR = (d, from, to) => !!d && d >= from && d <= to;
    // ---- local210: แก้ไข / อนุมัติ รายการประจำวัน · ยอดที่ใช้ = อนุมัติแล้ว → ยอดอนุมัติ · ยังไม่อนุมัติ (รวมแก้ไขแต่ยังไม่อนุมัติ) → ยอดระบบเดิม ----
    const DAYK = [['trip', 'ค่าเที่ยว'], ['wait', 'ค่ารอ'], ['night', 'ค้างคืน'], ['adv', 'เบิกเงินล่วงหน้า']]; const DAYL = Object.fromEntries(DAYK);
    const daySysOf = (dk, date) => { const x = src.daySys && src.daySys.get(dk + '|' + date); const o = {}; DAYK.forEach(([k]) => { o[k] = dpR2(x ? x[k] : 0); }); return o; };
    const dayAppOf = (dk, date) => (src.dayAppM && src.dayAppM.get(dk + '|' + date)) || {};
    const dayEff = (sys, app) => { const o = {}; DAYK.forEach(([k]) => { o[k] = app[k] && app[k].approved ? dpR2(Number(app[k].approved_amount) || 0) : sys[k]; }); return o; };
    const dayLocked = (dk, date) => { if (!dk || !dk.startsWith('D:')) return false; const ps = dpPeriod(date).start; const x = (src.snapshots || []).find((y) => 'D:' + y.driver_id === dk && String(y.period_start).slice(0, 10) === ps); return !!x && x.locked !== false; };
    // ---- ข้อมูลรายวัน (คนขับ 1 คน / 1 วัน = 1 แถว) ----
    const dailyRows = (from, to, drv) => { const m = new Map(); const get = (dk, date) => { const k = dk + '|' + date; if (!m.has(k)) m.set(k, { dk, date, trip: 0, night: 0, wait: 0, wait_pend: 0, adv: 0, units: [], items: [] }); return m.get(k); };
      src.units.filter((u) => u.dk && inR(u.date, from, to) && (!drv || u.dk === drv)).forEach((u) => { const r = get(u.dk, u.date); r.trip += u.trip; r.night += u.night; r.wait += u.wait; if (u.pend) r.wait_pend += u.pot_wait || 0; r.units.push(u); }); // local212: + ค่ารอรอสิทธิ์
      src.items.filter((i) => inR(String(i.item_date).slice(0, 10), from, to) && (!drv || 'D:' + i.driver_id === drv) && Number(i.advance_amount) > 0).forEach((i) => { const r = get('D:' + i.driver_id, String(i.item_date).slice(0, 10)); r.adv += Number(i.advance_amount) || 0; r.items.push(i); });
      (src.dayApp || []).forEach((a) => { const dk = 'D:' + a.driver_id, dt = String(a.work_date).slice(0, 10); if (a.approved && Number(a.approved_amount) > 0 && inR(dt, from, to) && (!drv || dk === drv)) get(dk, dt); }); // local210: อนุมัติไว้แต่ยอดระบบเป็น 0 = ยังแสดงแถว
      return [...m.values()].map((r) => { const sys = { trip: dpR2(r.trip), wait: dpR2(r.wait), night: dpR2(r.night), adv: dpR2(r.adv) }; const app = dayAppOf(r.dk, r.date); const v = dayEff(sys, app); // local210: ยอดที่อนุมัติแทนยอดระบบ (ไม่นับซ้ำ)
        return Object.assign(r, v, { sys, app, wait_pend: app.wait && app.wait.approved ? 0 : dpR2(r.wait_pend), net: dpR2(v.trip + v.night + v.wait - v.adv), name: dName(r.dk), locked: dayLocked(r.dk, r.date) }); }) // local212: แก้ไขค่ารอด้วยตนเองแล้ว = ไม่แสดงรอสิทธิ์
        .sort((a, b) => a.date.localeCompare(b.date) || a.name.localeCompare(b.name, 'th')); };
    // ---- สรุปช่วง / งวด (คนขับ 1 คน = 1 แถว) ----
    // adj = ใช้รายการปรับปรุงทางการเงิน (RUN-29 · เฉพาะงวดครบ 26–25 · สรุปสิ้นเดือน + Export) — ค่าที่แสดง = ค่าจากระบบ + ส่วนต่าง (ไม่เขียนทับ Timeline)
    const sumRows = (from, to, drv, adj) => { const full = dpIsFull(from, to); const m = new Map(); const get = (dk) => { if (!m.has(dk)) m.set(dk, { dk, trip: 0, night: 0, wait: 0, adv: 0, ss: 0, fuel: 0, fuel_pending: 0, units: [], items: [], deducts: [], dayAdj: [] }); return m.get(dk); };
      src.units.filter((u) => u.dk && inR(u.date, from, to) && (!drv || u.dk === drv)).forEach((u) => { const r = get(u.dk); r.trip += u.trip; r.night += u.night; r.wait += u.wait; r.units.push(u); });
      src.items.filter((i) => inR(String(i.item_date).slice(0, 10), from, to) && (!drv || 'D:' + i.driver_id === drv)).forEach((i) => { const r = get('D:' + i.driver_id); r.adv += Number(i.advance_amount) || 0; r.ss += Number(i.social_security) || 0; r.items.push(i); });
      fuel.filter((x) => x.dk && inR(x.date, from, to) && (!drv || x.dk === drv)).forEach((x) => { const r = get(x.dk); const ap = src.deducts[x.key]; const ok = !!(ap && ap.approved); const amt = ok ? Number(ap.amount) : x.amount;
        r.deducts.push(Object.assign({}, x, { approved: ok, use: dpR2(amt) })); if (ok) r.fuel += amt; else r.fuel_pending += x.amount; });
      (src.dayApp || []).forEach((a) => { const dk = 'D:' + a.driver_id, dt = String(a.work_date).slice(0, 10); if (!a.approved || !inR(dt, from, to) || (drv && dk !== drv)) return; // local210
        const sy = daySysOf(dk, dt)[a.item], amt = dpR2(Number(a.approved_amount) || 0), d = dpR2(amt - sy); if (!m.has(dk) && Math.abs(d) < 0.005) return;
        const r = get(dk); r[a.item] += d; r.dayAdj.push({ date: dt, item: a.item, sys: sy, amt, d, by: a.approved_by_name, at: a.approved_at }); });
      const pStart = full ? from : null;
      if (adj && full) (src.adjusts || []).forEach((a) => { if (String(a.period_start).slice(0, 10) === from && (!drv || 'D:' + a.driver_id === drv) && DP_EK.some(([k]) => Math.abs(Number(a[k]) || 0) > 0.004)) get('D:' + a.driver_id); }); // แก้ไขไว้แต่ไม่มีงาน = ยังแสดงแถว
      return [...m.values()].map((r) => { const s0 = dpSummary({ full, trip: r.trip, night: r.night, wait: r.wait, adv: r.adv, fuel: r.fuel, fuel_pending: r.fuel_pending, ss: r.ss });
        const sys = {}; DP_EK.forEach(([k]) => { sys[k] = s0[k]; });
        const ad = adj && pStart && r.dk.startsWith('D:') ? (src.adjusts || []).find((x) => 'D:' + x.driver_id === r.dk && String(x.period_start).slice(0, 10) === pStart) || null : null;
        const s = ad ? dpSummary(Object.assign({ full, fuel_pending: r.fuel_pending }, ...DP_EK.map(([k]) => ({ [k]: Math.max(0, dpR2(sys[k] + (Number(ad[k]) || 0))) })))) : s0;
        const snap = pStart && r.dk.startsWith('D:') ? (src.snapshots || []).find((x) => 'D:' + x.driver_id === r.dk && String(x.period_start).slice(0, 10) === pStart) : null;
        const wait_pend = dpR2(r.units.filter((u) => u.pend && !(dayAppOf(r.dk, u.date).wait && dayAppOf(r.dk, u.date).wait.approved)).reduce((a, u) => a + (u.pot_wait || 0), 0)); // local212
        return Object.assign(r, s, { wait_pend, name: dName(r.dk), snap, locked: !!snap && snap.locked !== false, sys, adj: ad && DP_EK.some(([k]) => Math.abs(s[k] - sys[k]) > 0.004) ? ad : null, adjRow: ad, from, to }); }).sort((a, b) => a.name.localeCompare(b.name, 'th')); };
    const totalOf = (rows, keys) => { const t = {}; keys.forEach((k) => { t[k] = dpR2(rows.reduce((a, r) => a + (Number(r[k]) || 0), 0)); }); return t; };
    const SUMK = ['salary', 'phone', 'trip', 'night', 'wait', 'topup', 'gross', 'adv', 'fuel', 'ss', 'net', 'fuel_pending'];
    const num = (v, cls = '') => `<td class="r ${cls}">${dpF(v)}</td>`;
    // ---- รายละเอียด (คลิกแถว) ----
    const waitCell = (v, pend, cls = 'dp-wait') => pend > 0.004 ? `<td class="r ${cls} dp-wp" title="ค่ารอคนขับที่คำนวณได้ (Free Time 5 ชม. · 100 บาท/ชม.) แต่ยังไม่ได้เลือก “เรียกเก็บลูกค้าได้ / ไม่ได้” ที่ ✅ ปิดงาน — ยังไม่รวมในเงินสุทธิจนกว่าจะมีสิทธิ์">${v > 0.004 ? `${dpF(v)}<div class="dp-wpend">+ ⏳ ${dpF(pend)} รอเลือกเรียกเก็บ</div>` : `<span class="dp-wpend-v">${dpF(pend)}</span><div class="dp-wpend">⏳ รอเลือกเรียกเก็บ · ยังไม่รวมสุทธิ</div>`}</td>` : num(v, cls); // local212
    const pendCell = (pot) => `<td class="r dp-pend">รอเลือกเรียกเก็บ${pot > 0 ? `<div class="xs">(${dpF(pot)})</div>` : ''}</td>`; // local209
    const pendInfo = (us) => { const p = us.filter((u) => u.pend); const amt = dpR2(p.reduce((a, u) => a + (u.pot_wait || 0) + (u.pot_night || 0), 0)); return { n: p.length, amt }; };
    const pendNote = (us) => { const p = pendInfo(us); return p.n ? `<div class="alert warn dp-pnote">⏳ รอเลือกเรียกเก็บ ${p.n} ตู้ — ยังไม่ได้เลือก “เรียกเก็บลูกค้าได้ / ไม่ได้” ที่ ✅ ปิดงาน ของตู้ · ค่ารอ / ค้างคืนที่คำนวณได้ ${dpF(p.amt)} บาท (ยังไม่รวมในรายได้) · เลือกย้อนหลังได้ที่หน้าประวัติ JOB โดยไม่ต้องเปิดงานใหม่</div>` : ''; };
    const unitTable = (us) => `<div class="tbl-wrap"><table class="tbl dp-tbl"><thead><tr><th>วันที่</th><th>JOB No.</th><th>ลูกค้า</th><th>ตู้</th><th>ทะเบียน</th><th class="r">ค่าเที่ยว</th><th class="r">ค้างคืน</th><th class="r">ค่ารอ</th><th class="r">รวมรายได้</th></tr></thead><tbody>
      ${us.map((u) => `<tr><td class="nowrap">${hlDMY(u.date)}</td><td class="b nowrap">${h(u.job_no || '-')}${u.bl_no ? `<div class="xs muted">B/L ${h(u.bl_no)}</div>` : ''}</td><td>${h(u.customer)}</td><td class="nowrap">${h(u.container_no || '-')}${u.ct_no > 1 ? ` <span class="xs muted">(ตู้ ${u.ct_no})</span>` : ''}</td><td class="nowrap">${h(u.plate || '-')}</td>${num(u.trip, 'dp-inc')}${u.pend ? pendCell(u.pot_night) : num(u.night, 'dp-inc')}${u.pend ? pendCell(u.pot_wait) : num(u.wait, 'dp-inc')}${num(u.trip + u.night + u.wait, 'dp-net')}</tr>`).join('') || '<tr><td colspan="9" class="empty">ไม่มี JOB</td></tr>'}
      ${us.length ? `<tr class="dp-tot"><td colspan="5">รวม ${us.length} เที่ยว</td>${num(us.reduce((a, u) => a + u.trip, 0))}${num(us.reduce((a, u) => a + u.night, 0))}${num(us.reduce((a, u) => a + u.wait, 0))}${num(us.reduce((a, u) => a + u.trip + u.night + u.wait, 0))}</tr>` : ''}</tbody></table></div>${pendNote(us)}`;
    const itemTable = (its) => `<div class="tbl-wrap"><table class="tbl dp-tbl"><thead><tr><th>วันที่</th><th>งวด</th><th class="r">เบิกล่วงหน้า</th><th class="r">ประกันสังคม</th><th>หมายเหตุ</th></tr></thead><tbody>
      ${its.map((i) => `<tr><td>${hlDMY(i.item_date)}</td><td class="nowrap">${dpPeriodLabel(dpPeriod(String(i.period_start).slice(0, 10)))}</td>${num(i.advance_amount, 'dp-ded')}${num(i.social_security, 'dp-ded')}<td>${h(i.note || '')}</td></tr>`).join('') || '<tr><td colspan="5" class="empty">ไม่มีรายการ</td></tr>'}</tbody></table></div>`;
    const dedTable = (ds, canAp) => `<div class="tbl-wrap"><table class="tbl dp-tbl"><thead><tr><th>วันที่</th><th>JOB / บิล</th><th>ทะเบียน</th><th class="r">กม./ลิตร</th><th class="r">ส่วนต่าง</th><th class="r">ราคา/ลิตร</th><th class="r">ยอดหัก</th><th>สถานะ</th>${canAp ? '<th></th>' : ''}</tr></thead><tbody>
      ${ds.map((x) => `<tr data-dkey="${h(x.key)}"><td>${hlDMY(x.date)}</td><td>${h(x.src)} ${h(x.ref)}</td><td>${h(x.plate)}</td><td class="r" style="color:var(--red);font-weight:700">${dpF(x.kpl)}</td>${num(x.diff)}${num(x.ppl)}${num(x.use, 'dp-ded')}<td>${x.approved ? '<span class="badge green">✅ อนุมัติแล้ว</span>' : '<span class="badge amber">⏳ รออนุมัติ</span>'}</td>${canAp ? `<td class="nowrap">${x.approved ? `<button class="btn btn-sm" data-dunap="${h(x.key)}">ยกเลิกอนุมัติ</button>` : `<button class="btn btn-sm btn-p" data-dap="${h(x.key)}">อนุมัติหัก</button>`}</td>` : ''}</tr>`).join('') || `<tr><td colspan="${canAp ? 9 : 8}" class="empty">ไม่มีรายการต่ำกว่าเกณฑ์ ${dpF(DP.KPL)} กม./ลิตร</td></tr>`}</tbody></table></div>`;
    const openDay = (r) => T.modal({ title: `👁 ${r.name} — ${hlDMY(r.date)}`, size: 'w dp-m', body: `<div class="dp-cards">${[['ค่าเที่ยว', r.trip, 'g'], ['ค้างคืน', r.night, 'g'], ['ค่ารอ', r.wait, 'g'], ['เบิกล่วงหน้า', r.adv, 'r'], ['เงินสุทธิรายวัน', r.net, 'n']].map(([l, v, c]) => `<div class="dp-card dp-c-${c}"><div class="l">${l}</div><div class="v">${dpF(v)}</div></div>`).join('')}</div>
      <div class="xs muted mb1">เงินสุทธิรายวัน = ค่าเที่ยว + ค้างคืน + ค่ารอ − เบิกล่วงหน้า (ยอดรายได้จากงาน ไม่ใช่เงินเดือนสุทธิทั้งงวด)</div>${dayStatTable(r)}<h4 class="dp-h4">🚚 JOB ของวันนี้</h4>${unitTable(r.units)}<h4 class="dp-h4">💵 เบิกล่วงหน้า</h4>${itemTable(r.items)}`, foot: '<button class="btn" data-close>ปิด</button>' });
    const dayMan = (a) => !!a && !!a.approved; // local211: ยอดแก้ไขด้วยตนเอง (บันทึก = อนุมัติอัตโนมัติ) · ไม่มี = ยอดระบบ (อนุมัติอัตโนมัติ)
    const dayStatTxt = (a) => dayMan(a) ? `<span class="badge amber">✏️ แก้ไขด้วยตนเอง</span><div class="xs muted">${h(a.approved_by_name || '-')}${a.approved_at ? ' · ' + T.fmtDT(a.approved_at) : ''}</div>` : '<span class="muted">ยอดระบบ · อนุมัติอัตโนมัติ</span>';
    const dayStatTable = (r) => !DAYK.some(([k]) => dayMan(r.app && r.app[k])) ? '' : `<h4 class="dp-h4">✏️ ยอดที่แก้ไขด้วยตนเอง (อนุมัติอัตโนมัติ)</h4><div class="tbl-wrap"><table class="tbl dp-tbl" id="dpDayStat"><thead><tr><th>รายการ</th><th class="r">ยอดระบบ</th><th class="r">ยอดที่ใช้</th><th>สถานะ</th></tr></thead><tbody>
      ${DAYK.map(([k, l]) => `<tr><td>${l}</td>${num(r.sys[k])}${num(r[k], 'b')}<td>${dayStatTxt(r.app[k])}</td></tr>`).join('')}</tbody></table></div>`;
    const dayAdjTable = (r) => { const xs = (r.dayAdj || []).filter((x) => Math.abs(x.d) > 0.004); return !xs.length ? '' : `<h4 class="dp-h4">✏️ รายการประจำวันที่แก้ไข (ใช้แทนยอดระบบ · อนุมัติอัตโนมัติ)</h4><div class="tbl-wrap"><table class="tbl dp-tbl" id="dpDayAdj"><thead><tr><th>วันที่</th><th>รายการ</th><th class="r">ยอดระบบ</th><th class="r">ยอดแก้ไข</th><th class="r">ส่วนต่าง</th><th>ผู้แก้ไข</th></tr></thead><tbody>
      ${xs.slice().sort((a, b) => a.date.localeCompare(b.date) || DAYK.findIndex(([k]) => k === a.item) - DAYK.findIndex(([k]) => k === b.item)).map((x) => `<tr><td class="nowrap">${hlDMY(x.date)}</td><td>${DAYL[x.item]}</td>${num(x.sys)}${num(x.amt, 'b')}${num(x.d, (x.item === 'adv' ? x.d <= 0 : x.d >= 0) ? 'dp-inc' : 'dp-ded')}<td class="xs">${h(x.by || '-')}${x.at ? ' · ' + T.fmtDT(x.at) : ''}</td></tr>`).join('')}</tbody></table></div>` };
    const openSum = (r) => T.modal({ title: `👁 ${r.name} — ${hlDMY(r.from)} ถึง ${hlDMY(r.to)}${r.locked ? ' · 🔒 ยืนยันงวดแล้ว' : ''}`, size: 'w dp-m', body: `${sumCards(r)}${adjTable(r)}
      ${dayAdjTable(r)}<h4 class="dp-h4">🚚 JOB ทั้งหมด (${r.units.length} เที่ยว)</h4>${unitTable(r.units.slice().sort((a, b) => a.date.localeCompare(b.date)))}<h4 class="dp-h4">💵 เบิกล่วงหน้า / ประกันสังคม</h4>${itemTable(r.items)}
      <h4 class="dp-h4">⛽ หักน้ำมันต่ำกว่าเกณฑ์ ${dpF(DP.KPL)} กม./ลิตร</h4><div class="xs muted mb1">ส่วนต่าง = MAX(0, 3.00 − กม./ลิตรจริง) · ยอดหัก = ส่วนต่าง × ราคาน้ำมันต่อลิตร · หักจริงเฉพาะรายการที่อนุมัติแล้ว (ตรวจสอบตามสิทธิ์และข้อกำหนดกฎหมายก่อนอนุมัติ)</div>${dedTable(r.deducts, true)}`,
      foot: '<button class="btn" data-close>ปิด</button>', onOpen: (el, close) => { $$('[data-dap],[data-dunap]', el).forEach((b) => b.onclick = async () => { const key = b.dataset.dap || b.dataset.dunap; const x = r.deducts.find((d) => d.key === key); if (!x) return; const ap = !!b.dataset.dap;
        if (ap && !(await T.confirm('อนุมัติหักน้ำมัน', `ยืนยันอนุมัติหัก ${dpF(x.amount)} บาท (${h(x.src)} ${h(x.ref)} · ${hlDMY(x.date)} · ${dpF(x.kpl)} กม./ลิตร) — ตรวจสอบตามสิทธิ์และข้อกำหนดกฎหมายแล้ว`, 'อนุมัติหัก', 'btn-p'))) return;
        b.disabled = true; try { await T.auth('tnj_driver_fuel_deduct_set', { p_key: key, p_driver_id: x.dk.startsWith('D:') ? x.dk.slice(2) : null, p_amount: ap ? x.amount : x.use, p_approved: ap, p_note: null }, { silent: true }); T.toast(ap ? 'อนุมัติหักแล้ว ✓' : 'ยกเลิกอนุมัติแล้ว', 'ok'); close(); await refresh(true); }
        catch (e) { b.disabled = false; T.toast('บันทึกไม่สำเร็จ: ' + T.parseErr(e).text, 'err'); } }); } });
    const adjTable = (r) => !r.adj ? '' : `<h4 class="dp-h4">✏️ รายการปรับปรุงทางการเงิน</h4><div class="xs muted mb1">ค่าที่แสดง = ค่าจากระบบ (Timeline / รายการกรอกเอง / หักน้ำมันที่อนุมัติ) + ส่วนต่างที่แก้ไข · ไม่เขียนทับ Timeline ต้นทาง · แก้ไขล่าสุด: ${h(r.adj.updated_by_name || '-')} ${r.adj.updated_at ? T.fmtDT(r.adj.updated_at) : ''}${r.adj.note ? ` · หมายเหตุ: ${h(r.adj.note)}` : ''}</div>
      <div class="tbl-wrap"><table class="tbl dp-tbl" id="dpAdj"><thead><tr><th>รายการ</th><th class="r">ค่าจากระบบ</th><th class="r">ค่าที่แก้ไข</th><th class="r">ส่วนต่าง</th></tr></thead><tbody>
      ${DP_EK.filter(([k]) => Math.abs(r[k] - r.sys[k]) > 0.004).map(([k, l]) => `<tr><td>${l}</td>${num(r.sys[k])}${num(r[k], 'b')}${num(dpR2(r[k] - r.sys[k]), r[k] >= r.sys[k] ? 'dp-inc' : 'dp-ded')}</tr>`).join('')}</tbody></table></div>`;
    // ---- ✏️ แก้ไขข้อมูลรายได้คนขับ (สรุปสิ้นเดือน · งวดครบ 26–25 · คนขับในทะเบียน) → รายการปรับปรุงทางการเงิน (RUN-29) ----
    const openEdit = async (r0) => { let r = r0; if (!r || !r.dk.startsWith('D:') || !dpIsFull(r.from, r.to)) return;
      const per = dpPeriodLabel(dpPeriod(r.from));
      if (r.locked) { // งานที่ล็อกแล้ว: ปลดล็อกตามสิทธิ์เดิม (SUPER_ADMIN / ADMIN — สิทธิ์เดียวกับยืนยันงวด) ก่อนแก้ · Server ตรวจซ้ำ
        if (!(await T.confirm('งวดนี้ยืนยันแล้ว 🔒', `งวด ${per} ของ ${h(r.name)} ยืนยันแล้ว (ล็อก) — ต้องปลดล็อกก่อนแก้ไข<br><span class="xs muted">หลังแก้ไขเสร็จ กด 🔒 เพื่อยืนยันงวดอีกครั้ง</span>`, '🔓 ปลดล็อกและแก้ไข', 'btn-o'))) return;
        try { T.loading(true); await T.auth('tnj_driver_pay_unlock', { p_driver_id: r.dk.slice(2), p_period_start: r.from }, { silent: true }); T.toast('ปลดล็อกงวดแล้ว 🔓', 'ok'); }
        catch (e) { T.toast('ปลดล็อกไม่สำเร็จ: ' + T.parseErr(e).text, 'err'); return; } finally { T.loading(false); }
        await refresh(true); r = sumRows(r0.from, r0.to, r0.dk, true)[0]; if (!r || r.locked || !$('#dpSum')) return; }
      const ar = r.adjRow; const v2 = (x) => String(+dpR2(x).toFixed(2));
      const fld = (k, l) => `<div class="field"><label for="dpe_${k}">${l} (บาท)</label><input type="number" min="0" step="0.01" inputmode="decimal" class="inp" id="dpe_${k}" value="${v2(r[k])}"><div class="xs muted">ค่าจากระบบ ${dpF(r.sys[k])}</div></div>`;
      const ro = (k, l) => `<div class="field"><label for="dpe_${k}">${l} (อัตโนมัติ)</label><input class="inp ro" id="dpe_${k}" readonly tabindex="-1"></div>`;
      T.modal({ title: 'แก้ไขข้อมูลรายได้คนขับ', size: 'fl-je dp-ed', body: `<div class="dp-ed-info"><div>👤 คนขับ: <b id="dpe_name">${h(r.name)}</b></div><div>📅 งวดวันที่: <b id="dpe_per">${hlDMY(r.from)} – ${hlDMY(r.to)}</b></div></div>
          <h4 class="dp-h4">💰 รายได้</h4><div class="fl-je-grid">${DP_EK.slice(0, 5).map(([k, l]) => fld(k, l)).join('')}</div>
          <h4 class="dp-h4">➖ รายการหัก</h4><div class="fl-je-grid">${DP_EK.slice(5).map(([k, l]) => fld(k, l)).join('')}</div>
          <h4 class="dp-h4">🧮 ผลคำนวณ</h4><div class="fl-je-grid">${ro('topup', 'เงินเพิ่มขั้นต่ำ')}${ro('gross', 'รายได้ก่อนหัก')}${ro('net', 'เงินสุทธิ')}</div>
          <div class="field mt1"><label for="dpe_note">หมายเหตุการแก้ไข</label><input class="inp" id="dpe_note" maxlength="500" value="${h((ar && ar.note) || '')}"></div>
          <div class="xs muted mt1">รายได้ก่อนหัก = เงินเดือน + ค่าโทรศัพท์ + ค่าเที่ยว + ค้างคืน + ค่ารอ (ต่ำกว่า ${dpF(DP.MIN)} → เพิ่มเงินเพิ่มขั้นต่ำอัตโนมัติ) · เงินสุทธิ = รายได้ก่อนหัก − เบิกล่วงหน้า − หักน้ำมัน − ประกันสังคม<br>บันทึกเป็นรายการปรับปรุงทางการเงิน (ส่วนต่างจากค่าระบบ) — ไม่เขียนทับ Timeline / JOB / รายการกรอกเอง${r.fuel_pending > 0 ? ` · หักน้ำมันรออนุมัติ ${dpF(r.fuel_pending)} บาท ไม่รวมในยอดนี้` : ''}${ar && ar.updated_at ? `<br>แก้ไขล่าสุด: ${h(ar.updated_by_name || '-')} · ${T.fmtDT(ar.updated_at)}` : ''}</div><div class="alert err hidden mt1" id="dpe_err"></div>`,
        foot: '<button class="btn" data-close>ยกเลิก</button><button class="btn btn-o" id="dpeSave">💾 บันทึกการแก้ไข</button>',
        onOpen: (el, close) => { const q = (k) => el.querySelector('#dpe_' + k); let busy = false;
          const N = (k) => { const t = String(q(k).value).replace(/,/g, '').trim(); return t === '' ? 0 : Number(t); };
          const chk = () => DP_EK.some(([k]) => { const v = N(k); return !(isFinite(v) && v >= 0); }) ? 'ตัวเลขต้องเป็น 0 ขึ้นไป' : DP_EK.some(([k]) => N(k) > 9999999) ? 'ยอดเงินเกิน 9,999,999 บาท' : '';
          const showErr = (t) => { q('err').textContent = t ? '⚠ ' + t : ''; q('err').classList.toggle('hidden', !t); };
          const calc = () => dpSummary(Object.assign({ full: true, fuel_pending: r.fuel_pending }, ...DP_EK.map(([k]) => ({ [k]: N(k) }))));
          const recalc = () => { const e = chk(); showErr(e); if (e) { ['topup', 'gross', 'net'].forEach((k) => { q(k).value = ''; }); return; } const c = calc(); ['topup', 'gross', 'net'].forEach((k) => { q(k).value = dpF(c[k]); }); };
          DP_EK.forEach(([k]) => q(k).addEventListener('input', recalc)); recalc();
          el.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); const sb = el.querySelector('#dpeSave'); if (sb) sb.click(); } });
          el.querySelector('#dpeSave').onclick = async () => { if (busy) return; const e = chk(); showErr(e); if (e) return;
            const vals = {}, orig = {}; DP_EK.forEach(([k]) => { vals[k] = dpR2(N(k)); orig[k] = dpR2(r.sys[k]); }); const note = q('note').value.trim();
            if (DP_EK.every(([k]) => Math.abs(vals[k] - r[k]) < 0.005) && note === String((ar && ar.note) || '')) { T.toast('ไม่มีการเปลี่ยนแปลง', 'warn'); close(); return; }
            busy = true; const sb = el.querySelector('#dpeSave'); sb.disabled = true;
            try { T.loading(true); await T.auth('tnj_driver_pay_adjust_save', { p_driver_id: r.dk.slice(2), p_period_start: r.from, p: { orig, vals, note } }, { silent: true }); T.toast('บันทึกการแก้ไขแล้ว ✓', 'ok'); close(); await refresh(true); }
            catch (er) { showErr('บันทึกไม่สำเร็จ: ' + T.parseErr(er).text); } finally { busy = false; T.loading(false); if (sb.isConnected) sb.disabled = false; } }; } }); };
    // ---- local211: ✏️ แก้ไขยอดเงินประจำวัน (คนขับ + วันที่) · บันทึก = อนุมัติอัตโนมัติ (RUN-55) · ยอดแก้ไขด้วยตนเองใช้แทนยอดระบบเฉพาะหัวข้อที่แก้ ----
    const DLOG_ACT = { EDIT_AUTO: '✏️ แก้ไข (อนุมัติอัตโนมัติ)', EDIT: '✏️ แก้ไข', APPROVE: '✅ อนุมัติ', UNAPPROVE: '↩ ยกเลิกอนุมัติ', UNAPPROVE_EDIT: '↩ ยกเลิกอนุมัติ (แก้ยอด)' };
    const openDayEdit = (r) => { if (!r) return;
      if (!r.dk.startsWith('D:')) return T.toast('แถวนี้ไม่มีคนขับในทะเบียน — แก้ไขไม่ได้', 'warn');
      if (!src.dayApp) return T.toast('ต้องติดตั้ง SQL RUN-54 + RUN-55 ก่อนใช้งานแก้ไขยอดเงินประจำวัน', 'warn', 5000);
      const ro = r.locked; const per = dpPeriodLabel(dpPeriod(r.date)); const v2 = (x) => String(+dpR2(x).toFixed(2));
      const row = ([k, l]) => { const a = r.app[k]; const man = dayMan(a);
        return `<tr data-k="${k}"><td class="b">${l}${k === 'wait' && r.wait_pend > 0.004 ? `<div class="xs dp-wpend">⏳ คำนวณได้ ${dpF(r.wait_pend)} · รอเลือกเรียกเก็บลูกค้าได้ / ไม่ได้ (ยังไม่รวมเงินสุทธิ)</div>` : ''}${man ? `<div class="xs dp-man">✏️ แก้ไขด้วยตนเอง · ${h(a.approved_by_name || '-')}${a.approved_at ? ' · ' + T.fmtDT(a.approved_at) : ''}</div>` : ''}</td>${num(r.sys[k])}<td class="r"><input type="number" min="0" step="0.01" inputmode="decimal" class="inp dp-dae-in" data-amt="${k}" value="${v2(r[k])}"${ro ? ' disabled' : ''} aria-label="ยอดแก้ไข ${l}"></td></tr>`; };
      const sysNet = dpR2(r.sys.trip + r.sys.wait + r.sys.night - r.sys.adv);
      T.modal({ title: '✏️ แก้ไขยอดเงินประจำวัน', size: 'w dp-m dp-dae', body: `<div class="dp-ed-info"><div>👤 คนขับ: <b id="ddeName">${h(r.name)}</b></div><div>📅 วันที่: <b id="ddeDate">${hlDMY(r.date)}</b></div><div>🗓 งวด: <b>${per}</b></div></div>
          ${ro ? `<div class="alert warn mb1">🔒 งวด ${per} ของ ${h(r.name)} ยืนยันแล้ว — แก้ไขไม่ได้ (ปลดล็อกที่แท็บ สรุปสิ้นเดือน ก่อน)</div>` : ''}
          <div class="tbl-wrap"><table class="tbl dp-tbl" id="ddeT"><thead><tr><th>รายการ</th><th class="r">ยอดระบบ</th><th class="r">ยอดแก้ไข</th></tr></thead><tbody>${DAYK.map(row).join('')}
          <tr class="dp-tot"><td>เงินสุทธิ</td>${num(sysNet)}<td class="r" id="ddeNet"></td></tr></tbody></table></div>
          <div class="xs muted mt1">เงินสุทธิ = ค่าเที่ยว + ค่ารอ + ค้างคืน − เบิกเงินล่วงหน้า · กด 💾 บันทึก = อนุมัติอัตโนมัติทันที ไม่ต้องกดอนุมัติซ้ำ · ยอดที่แก้ไขใช้แทนยอดระบบเฉพาะหัวข้อที่แก้ (แก้เป็น 0 ได้) และระบบคำนวณอัตโนมัติจะไม่เขียนทับ · ส่งต่อ สรุปสิ้นเดือน / Export Excel ทันที · ไม่แก้ไข Timeline / JOB / รายการกรอกเอง / สถานะเรียกเก็บลูกค้า</div>
          <div class="alert err hidden mt1" id="ddeErr"></div><h4 class="dp-h4">🕘 ประวัติการแก้ไข</h4><div id="ddeLog" class="xs muted">กำลังโหลด…</div>`,
        foot: `<button class="btn" data-close>ยกเลิก</button>${ro ? '' : '<button class="btn btn-g" id="ddeSave">💾 บันทึก</button>'}`,
        onOpen: (el, close) => { const q = (sel) => el.querySelector(sel); let busy = false;
          const N = (k) => { const t = String(q(`[data-amt=${k}]`).value).replace(/,/g, '').trim(); return t === '' ? NaN : Number(t); };
          const chk = () => { const bad = DAYK.find(([k]) => { const v = N(k); return !(isFinite(v) && v >= 0); }); return bad ? `${bad[1]}: กรุณากรอกตัวเลข 0 ขึ้นไป (แก้เป็น 0 ได้)` : DAYK.some(([k]) => N(k) > 9999999) ? 'ยอดเงินเกิน 9,999,999 บาท' : ''; };
          const showErr = (t) => { q('#ddeErr').textContent = t ? '⚠ ' + t : ''; q('#ddeErr').classList.toggle('hidden', !t); };
          const recalc = () => { const e = chk(); q('#ddeNet').textContent = e ? '-' : dpF(dpR2(N('trip') + N('wait') + N('night') - N('adv'))); return e; };
          DAYK.forEach(([k]) => q(`[data-amt=${k}]`).addEventListener('input', () => { showErr(''); recalc(); })); recalc();
          T.auth('tnj_driver_day_log', { p_driver_id: r.dk.slice(2), p_date: r.date }, { silent: true }).then((d) => { const lg = q('#ddeLog'); if (!lg) return; const rows = (d && d.rows) || [];
            lg.classList.toggle('muted', !rows.length); lg.innerHTML = rows.length ? `<div class="tbl-wrap"><table class="tbl dp-tbl"><thead><tr><th>วันเวลา</th><th>การทำรายการ</th><th>รายการ</th><th class="r">ยอดเดิม</th><th class="r">ยอดใหม่</th><th>ผู้แก้ไข</th></tr></thead><tbody>${rows.map((x) => `<tr><td class="nowrap">${x.changed_at ? T.fmtDT(x.changed_at) : '-'}</td><td class="nowrap">${DLOG_ACT[x.action] || h(x.action)}</td><td>${DAYL[x.item] || h(x.item || '')}</td><td class="r">${x.old_value == null ? '-' : dpF(x.old_value)}</td><td class="r">${x.new_value == null ? '-' : dpF(x.new_value)}</td><td>${h(x.user_name || '-')}</td></tr>`).join('')}</tbody></table></div>` : 'ยังไม่มีประวัติการแก้ไข'; })
            .catch((e) => { const lg = q('#ddeLog'); if (lg) lg.textContent = 'โหลดประวัติไม่สำเร็จ: ' + T.parseErr(e).text; });
          if (ro) return;
          el.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); q('#ddeSave').click(); } });
          q('#ddeSave').onclick = async () => { if (busy) return; const e = recalc(); showErr(e); if (e) return;
            const its = DAYK.filter(([k]) => Math.abs(dpR2(N(k)) - r[k]) > 0.004).map(([k]) => ({ item: k, sys: r.sys[k], amount: dpR2(N(k)) })); // ส่งเฉพาะหัวข้อที่แก้
            if (!its.length) { T.toast('ไม่มีการเปลี่ยนแปลง', 'warn'); close(); return; }
            busy = true; const sb = q('#ddeSave'); sb.disabled = true;
            try { T.loading(true); await T.auth('tnj_driver_day_set', { p_driver_id: r.dk.slice(2), p_date: r.date, p_items: its }, { silent: true });
              T.toast('บันทึกแล้ว ✓ (อนุมัติอัตโนมัติ)', 'ok'); close(); await refresh(true); }
            catch (er) { showErr(T.isNotInstalled(er) ? 'ต้องติดตั้ง SQL RUN-55 ก่อนบันทึก' : 'บันทึกไม่สำเร็จ: ' + T.parseErr(er).text); }
            finally { busy = false; T.loading(false); if (sb.isConnected) sb.disabled = false; } }; } }); };
    const openVdocs = async (r) => { if (!r) return;
      try { await loadMasters(); } catch (e) { return T.err(e); } if (!$('#dpBody')) return;
      const d = r.dk.startsWith('D:') ? (M.drivers || []).find((x) => 'D:' + x.id === r.dk) : null; const vs = [];
      const add = (v, tag) => { if (!v) return; const o = vs.find((x) => x.v.id === v.id); if (o) { if (!o.tags.includes(tag)) o.tags.push(tag); } else vs.push({ v, tags: [tag] }); };
      if (d && d.default_vehicle_id) add((M.vehicles || []).find((x) => x.id === d.default_vehicle_id), 'รถประจำ');
      [...new Set((r.units || []).map((u) => u.plate).filter(Boolean))].forEach((p) => add((M.vehicles || []).find((x) => x.license_plate === p), 'ใช้ในช่วงที่เลือก'));
      if (!vs.length) return T.toast(`ไม่พบรถของ ${r.name} (ไม่มีรถประจำ / ไม่มีงานในช่วงที่เลือก)`, 'warn');
      if (vs.length === 1) return vehicleDocs(vs[0].v);
      T.modal({ title: `📁 เอกสารประจำรถ — ${r.name}`, size: 's', body: `<div class="xs muted mb1">เลือกรถ (เอกสารผูกกับรถ ไม่ผูกกับคนขับ)</div><div class="dp-vpick">${vs.map((x, i) => `<button type="button" class="btn btn-block" data-vpi="${i}">🚚 <b>${h(x.v.license_plate)}</b> ${h(x.v.vehicle_name || '')} <span class="xs muted">· ${x.tags.join(' · ')}</span></button>`).join('')}</div>`,
        foot: '<button class="btn" data-close>ปิด</button>', onOpen: (el, close) => $$('[data-vpi]', el).forEach((b) => b.onclick = () => { close(); vehicleDocs(vs[+b.dataset.vpi].v); }) }); };
    const sumCards = (r) => `<div class="dp-cards">${[['เงินเดือน', r.salary, 'b'], ['ค่าโทรศัพท์', r.phone, 'p'], ['รายได้วิ่งงาน', r.trip + r.night + r.wait, 'g', 'ค่าเที่ยว + ค้างคืน + ค่ารอ'], ['เงินเพิ่มขั้นต่ำ', r.topup, 'y'], ['รายได้รวมก่อนหัก', r.gross, 'b'], ['รายการหัก', r.adv + r.fuel + r.ss, 'r', 'เบิก + น้ำมัน + ประกันสังคม'], ['รายได้เงินสุทธิ', r.net, 'n']]
      .map(([l, v, c, s]) => `<div class="dp-card dp-c-${c}"><div class="l">${l}</div><div class="v">${dpF(v)}</div>${s ? `<div class="s">${s}</div>` : ''}</div>`).join('')}</div>${r.full ? '' : '<div class="alert warn mb1">ช่วงวันที่ไม่ครบงวด 26–25 — แสดงยอดจริงในช่วงนี้ ไม่รวมเงินเดือน / ค่าโทรศัพท์ และไม่เติมขั้นต่ำ 20,000 อัตโนมัติ</div>'}${r.fuel_pending > 0 ? `<div class="alert warn mb1">⏳ หักน้ำมันรออนุมัติ ${dpF(r.fuel_pending)} บาท — ยังไม่หักจากเงินสุทธิ</div>` : ''}`;
    // ---- แท็บ ----
    const filterBar = (pfx, st, opt) => `<div class="card card-b dp-filter"><div class="flex flex-wrap">${opt.period ? `<div class="field"><label>งวด 26–25</label><select class="inp" id="${pfx}Per"><option value="">กำหนดเอง</option>${perOpts(st.period)}</select></div>` : ''}
      <div class="field"><label>${opt.single ? 'วันที่' : 'ตั้งแต่วันที่'}</label><input type="date" class="inp" id="${pfx}From" value="${st.from}"></div><div class="field"><label>ถึงวันที่</label><input type="date" class="inp" id="${pfx}To" value="${st.to}"></div>
      <div class="field"><label>เลือกคนขับ</label><select class="inp" id="${pfx}Drv">${drvOpts(st.drv)}</select></div><div class="field dp-btns"><label>&nbsp;</label><div class="flex"><button class="btn btn-p" id="${pfx}Go">🔎 ค้นหา</button>${opt.xls ? `<button class="btn btn-g" id="${pfx}XA">📊 Export Excel (สรุป 1 Sheet)</button><button class="btn btn-g" id="${pfx}XB">📊 Export Excel (แยก 1 Sheet / คน)</button>` : ''}</div></div></div></div>`;
    const bindFilter = (pfx, st, after) => { const g = (k) => $('#' + pfx + k);
      if (g('Per')) g('Per').onchange = () => { st.period = g('Per').value; if (st.period) { const p = dpPeriod(st.period); st.from = p.start; st.to = p.end; g('From').value = st.from; g('To').value = st.to; } };
      [g('From'), g('To')].forEach((x) => x.onchange = () => { st.from = g('From').value; st.to = g('To').value; if (g('Per')) { const p = dpPeriod(st.from || today); st.period = dpIsFull(st.from, st.to) ? p.start : ''; g('Per').value = st.period; } });
      g('Drv').onchange = () => { st.drv = g('Drv').value; };
      g('Go').onclick = async () => { st.from = g('From').value; st.to = g('To').value; st.drv = g('Drv').value; if (!st.from || !st.to || st.to < st.from) return T.toast('กรุณาเลือกช่วงวันที่ให้ถูกต้อง', 'err'); await refresh(true); };
      if (g('XA')) g('XA').onclick = () => dpExport('A', st.from, st.to, st.drv); if (g('XB')) g('XB').onclick = () => dpExport('B', st.from, st.to, st.drv); };
    const rDaily = () => { const st = S.d; const rows = dailyRows(st.from, st.to, st.drv); const t = totalOf(rows, ['trip', 'night', 'wait', 'wait_pend', 'adv', 'net']);
      $('#dpBody').innerHTML = `${filterBar('dd', st, { xls: true })}<div class="card dp-sec dp-sec-b"><div class="dp-sec-h"><span class="dp-no">1</span><h3>ตารางรายงานประจำวัน (รวมยอดตามคนขับ)</h3><span class="muted small">${rows.length} แถว · คนขับ 1 คน / 1 วัน = 1 แถว · คลิกแถวเพื่อดู JOB</span></div>
        <div class="tbl-wrap"><table class="tbl dp-tbl" id="dpDaily"><thead><tr><th>ลำดับ</th><th>วันที่</th><th>ชื่อคนขับ</th><th class="r">ค่าเที่ยว (บาท)</th><th class="r dp-wait">ค่ารอ (บาท)</th><th class="r">ค้างคืน (บาท)</th><th class="r">เบิกเงินล่วงหน้า (บาท)</th><th class="r">เงินสุทธิ (บาท)</th><th>จัดการ</th></tr></thead><tbody>
        ${rows.map((r, i) => { const nEd = DAYK.filter(([k]) => dayMan(r.app[k])).length, isD = r.dk.startsWith('D:');
          return `<tr class="click" data-di="${i}"><td class="c">${i + 1}</td><td class="nowrap">${hlDMY(r.date)}</td><td class="b">👤 ${h(r.name)}${nEd || r.locked ? `<div class="dp-bdg">${r.locked ? '<span class="badge green" title="งวดนี้ยืนยันแล้ว">🔒</span>' : ''}${nEd ? `<span class="badge amber" title="แก้ไขยอดด้วยตนเอง ${nEd} หัวข้อ (อนุมัติอัตโนมัติ · ใช้แทนยอดระบบ)">✏️ แก้ไขแล้ว ${nEd}</span>` : ''}</div>` : ''}</td>${num(r.trip, 'dp-inc')}${waitCell(r.wait, r.wait_pend)}${num(r.night, 'dp-inc')}${num(r.adv, 'dp-ded')}${num(r.net, 'dp-net')}<td class="nowrap dp-act-d"><button class="btn btn-sm btn-p" data-dv="${i}" title="ดูรายละเอียด">👁 ดู</button><button class="btn btn-sm" data-dvd="${i}" title="เอกสารประจำรถ">📁 เอกสารรถ</button><button class="btn btn-sm btn-o" data-de="${i}" title="${isD ? 'แก้ไขยอดรายการประจำวัน' : 'ไม่มีคนขับในทะเบียน'}"${isD ? '' : ' disabled'}>✏️ แก้ไข</button></td></tr>`; }).join('') || '<tr><td colspan="9" class="empty">ไม่มีข้อมูลในช่วงวันที่เลือก</td></tr>'}
        ${rows.length ? `<tr class="dp-tot"><td colspan="3">รวมทั้งหมด</td>${num(t.trip)}${waitCell(t.wait, t.wait_pend)}${num(t.night)}${num(t.adv, 'dp-ded')}${num(t.net, 'dp-net')}<td></td></tr>` : ''}</tbody></table></div>
        <div class="xs muted dp-note">เงินสุทธิรายวัน = ค่าเที่ยว + ค่ารอ + ค้างคืน − เบิกเงินล่วงหน้า · ค่ารอ / ค้างคืน คำนวณจาก Timeline จริงทันที (Free Time 5 ชม. · 100 บาท/ชม. · ค้างคืน 500 บาท/คืน) · ทุกยอดอนุมัติอัตโนมัติ · ✏️ แก้ไขแล้ว = ใช้ยอดที่แก้ไขด้วยตนเองแทนยอดระบบ (ส่งต่อ สรุปสิ้นเดือน / Export) · อัปเดตอัตโนมัติเมื่อมีข้อมูลใหม่</div></div>`;
      bindFilter('dd', st); $$('#dpDaily [data-di]').forEach((tr) => tr.onclick = (e) => { if (e.target.closest('[data-dvd],[data-de]')) return; openDay(rows[+tr.dataset.di]); });
      $$('#dpDaily [data-dvd]').forEach((b) => b.onclick = (e) => { e.stopPropagation(); openVdocs(rows[+b.dataset.dvd]); });
      $$('#dpDaily [data-de]').forEach((b) => b.onclick = (e) => { e.stopPropagation(); openDayEdit(rows[+b.dataset.de]); }); };
    const rPeriod = () => { const st = S.p; const rows = sumRows(st.from, st.to, st.drv, true); const t = totalOf(rows, SUMK); const full = dpIsFull(st.from, st.to);
      $('#dpBody').innerHTML = `${filterBar('pp', st, { period: true, xls: true })}<div class="card dp-sec dp-sec-g"><div class="dp-sec-h"><span class="dp-no">2</span><h3>สรุปสิ้นเดือน ${hlDMY(st.from)} – ${hlDMY(st.to)}</h3><span class="muted small">${full ? '✅ ครบงวด 26–25' : '⚠ ไม่ครบงวด — ไม่รวมเงินเดือน / โทรศัพท์ / ขั้นต่ำ'} · คนขับ 1 คน = 1 แถว</span></div>
        <div class="tbl-wrap"><table class="tbl dp-tbl dp-sum" id="dpSum"><thead><tr><th>ชื่อคนขับ</th><th class="r">เงินเดือน</th><th class="r">โทรศัพท์</th><th class="r">ค่าเที่ยว</th><th class="r">ค้างคืน</th><th class="r">ค่ารอ</th><th class="r">เงินเพิ่มขั้นต่ำ</th><th class="r">รายได้ก่อนหัก</th><th class="r">เบิกล่วงหน้า</th><th class="r">หักน้ำมัน</th><th class="r">ประกันสังคม</th><th class="r">เงินสุทธิ</th><th>จัดการ</th></tr></thead><tbody>
        ${rows.map((r, i) => `<tr class="click" data-si="${i}"><td class="b"><span class="nowrap">👤 ${h(r.name)}</span>${r.locked || r.snap || r.adj || pendInfo(r.units).n ? `<div class="dp-bdg">${r.locked ? '<span class="badge green" title="ยืนยันงวดแล้ว">🔒</span>' : r.snap ? '<span class="badge amber" title="ปลดล็อกแล้ว — กด 🔒 เพื่อยืนยันงวดอีกครั้ง">🔓</span>' : ''}${r.adj ? '<span class="badge amber" title="มีรายการปรับปรุงทางการเงิน (แก้ไขแล้ว)" aria-label="ปรับปรุง">✏️</span>' : ''}${pendInfo(r.units).n ? `<span class="badge amber" title="ค่ารอ / ค้างคืน ยังไม่เลือกเรียกเก็บลูกค้า (ไม่รวมในรายได้)">⏳ รอเลือกเรียกเก็บ ${pendInfo(r.units).n}</span>` : ''}</div>` : ''}</td>${num(r.salary, 'dp-inc')}${num(r.phone, 'dp-inc')}${num(r.trip, 'dp-inc')}${num(r.night, 'dp-inc')}${waitCell(r.wait, r.wait_pend, 'dp-inc')}${num(r.topup, 'dp-top')}${num(r.gross, 'b')}${num(r.adv, 'dp-ded')}<td class="r dp-ded">${dpF(r.fuel)}${r.fuel_pending > 0 ? `<div class="xs" style="color:var(--amber)">รออนุมัติ ${dpF(r.fuel_pending)}</div>` : ''}</td>${num(r.ss, 'dp-ded')}${num(r.net, 'dp-net')}
          <td class="nowrap dp-act-c"><button class="btn btn-sm btn-p" data-sv="${i}">👁 ดู</button><button class="btn btn-sm" data-svd="${i}" title="เอกสารประจำรถ" aria-label="เอกสารประจำรถ">📁</button>${full && r.dk.startsWith('D:') ? `<button class="btn btn-sm btn-o" data-se="${i}" title="แก้ไขข้อมูลรายได้คนขับ">✏️ แก้ไข</button>` : ''}${full && r.dk.startsWith('D:') ? `<button class="btn btn-sm" data-sc="${i}" title="ยืนยันงวด (เก็บ Snapshot รักษายอดย้อนหลัง)" aria-label="ยืนยันงวด">🔒</button>` : ''}</td></tr>`).join('') || '<tr><td colspan="13" class="empty">ไม่มีข้อมูลในช่วงวันที่เลือก</td></tr>'}
        ${rows.length ? `<tr class="dp-tot"><td class="nowrap">รวม (${rows.length} คน)</td>${['salary', 'phone', 'trip', 'night', 'wait', 'topup', 'gross', 'adv', 'fuel', 'ss'].map((k) => num(t[k])).join('')}${num(t.net, 'dp-net')}<td></td></tr>` : ''}</tbody></table></div>
        <div class="xs muted dp-note">รายได้พื้นฐาน = 9,000 + 300 + ค่าเที่ยว + ค้างคืน + ค่ารอ · ต่ำกว่า 20,000 → เพิ่มส่วนต่างก่อนหัก (ครบงวดเท่านั้น) · เงินสุทธิ = รายได้รวมก่อนหัก − เบิกล่วงหน้า − หักน้ำมันที่อนุมัติ − ประกันสังคม</div></div>`;
      bindFilter('pp', st); $$('#dpSum [data-si]').forEach((tr) => tr.onclick = (e) => { if (e.target.closest('[data-sc],[data-se],[data-svd]')) return; openSum(rows[+tr.dataset.si]); });
      $$('#dpSum [data-svd]').forEach((b) => b.onclick = (e) => { e.stopPropagation(); openVdocs(rows[+b.dataset.svd]); });
      $$('#dpSum [data-se]').forEach((b) => b.onclick = (e) => { e.stopPropagation(); openEdit(rows[+b.dataset.se]); });
      $$('#dpSum [data-sc]').forEach((b) => b.onclick = async (e) => { e.stopPropagation(); const r = rows[+b.dataset.sc];
        if (!(await T.confirm('ยืนยันงวด', `ยืนยันงวด ${dpPeriodLabel(dpPeriod(st.from))} ของ ${h(r.name)} — เงินสุทธิ ${dpF(r.net)} บาท (เก็บ Snapshot เพื่อรักษายอดย้อนหลัง)`, 'ยืนยันงวด', 'btn-p'))) return;
        const data = Object.assign({ name: r.name, from: r.from, to: r.to, trips: r.units.length, adjusted: !!r.adj }, ...SUMK.map((k) => ({ [k]: r[k] })));
        try { T.loading(true); await T.auth('tnj_driver_pay_confirm', { p_driver_id: r.dk.slice(2), p_period_start: st.from, p_data: data }, { silent: true }); T.toast('ยืนยันงวดแล้ว 🔒', 'ok'); await refresh(true); } catch (er) { T.toast('ยืนยันไม่สำเร็จ: ' + T.parseErr(er).text, 'err'); } finally { T.loading(false); } }); };
    const rEntry = () => { const st = S.e; const p = dpPeriod(st.period); const its = src.items.filter((i) => String(i.period_start).slice(0, 10) === p.start).sort((a, b) => String(b.item_date).localeCompare(String(a.item_date)));
      const ed = st.edit ? src.items.find((i) => i.id === st.edit) : null;
      $('#dpBody').innerHTML = `<div class="card dp-sec dp-sec-p"><div class="dp-sec-h"><span class="dp-no">3</span><h3>${ed ? '✏️ แก้ไขข้อมูลที่กรอกเอง' : 'กรอกข้อมูลที่ต้องกรอกเอง'}</h3></div><div class="card-b">
        <div class="dp-form"><div class="field"><label>เลือกคนขับ <span class="req">*</span></label><select class="inp" id="deDrv"><option value="">-- เลือกคนขับ --</option>${src.drivers.filter((d) => d.is_active !== false || (ed && ed.driver_id === d.id)).map((d) => `<option value="${h(d.id)}"${ed && ed.driver_id === d.id ? ' selected' : ''}>${h(d.full_name)}</option>`).join('')}</select></div>
          <div class="field"><label>วันที่ <span class="req">*</span></label><input type="date" class="inp" id="deDate" value="${ed ? String(ed.item_date).slice(0, 10) : today}"></div><div class="field"><label>งวดเงินเดือน (อัตโนมัติจากวันที่)</label><input class="inp ro" id="dePer" readonly></div>
          <div class="field"><label>เบิกเงินล่วงหน้า (บาท)</label><input type="number" min="0" step="0.01" class="inp" id="deAdv" value="${ed && Number(ed.advance_amount) ? Number(ed.advance_amount) : ''}"></div><div class="field"><label>หักประกันสังคม (บาท)</label><input type="number" min="0" step="0.01" class="inp" id="deSS" value="${ed && Number(ed.social_security) ? Number(ed.social_security) : ''}"></div>
          <div class="field"><label>หมายเหตุ</label><input class="inp" id="deNote" maxlength="500" value="${ed ? h(ed.note || '') : ''}"></div></div>
        <div class="xs muted">เบิกเงินล่วงหน้าเงินเดือนเท่านั้น — ไม่รวมเงินสำรองค่าใช้จ่ายงานขนส่ง · ทุกการบันทึก / แก้ไข เก็บประวัติ (Audit)</div><div class="alert err hidden mt1" id="deErr"></div>
        <div class="flex dp-act"><button class="btn btn-g" id="deSave">💾 บันทึก</button><button class="btn" id="deCancel">ยกเลิก</button></div></div></div>
        <div class="card dp-sec dp-sec-y"><div class="dp-sec-h"><h3>รายการที่กรอกในงวด</h3><select class="inp" id="dePerSel" style="width:auto">${perOpts(p.start)}</select></div>
        <div class="tbl-wrap"><table class="tbl dp-tbl" id="deList"><thead><tr><th>วันที่</th><th>ชื่อคนขับ</th><th class="r">เบิกล่วงหน้า</th><th class="r">ประกันสังคม</th><th>หมายเหตุ</th><th>แก้ไขล่าสุด</th><th>จัดการ</th></tr></thead><tbody>
        ${its.map((i) => `<tr><td>${hlDMY(i.item_date)}</td><td class="b">${h(dName('D:' + i.driver_id))}</td>${num(i.advance_amount, 'dp-ded')}${num(i.social_security, 'dp-ded')}<td>${h(i.note || '')}</td><td class="xs muted nowrap">${i.updated_at ? T.fmtDT(i.updated_at) : ''}</td><td><button class="btn btn-sm" data-ee="${h(i.id)}">✏️ แก้ไข</button></td></tr>`).join('') || '<tr><td colspan="7" class="empty">ยังไม่มีรายการในงวดนี้</td></tr>'}</tbody></table></div></div>`;
      const showPer = () => { const v = $('#deDate').value; $('#dePer').value = v ? dpPeriodLabel(dpPeriod(v)) : ''; }; showPer(); $('#deDate').onchange = showPer;
      $('#dePerSel').onchange = async () => { st.period = $('#dePerSel').value; st.edit = null; await refresh(true); };
      $('#deCancel').onclick = () => { st.edit = null; rEntry(); };
      $$('#deList [data-ee]').forEach((b) => b.onclick = () => { st.edit = b.dataset.ee; rEntry(); window.scrollTo(0, 0); });
      let busy = false; $('#deSave').onclick = async () => { if (busy) return; const err = $('#deErr'); const showE = (m) => { err.textContent = m; err.classList.toggle('hidden', !m); };
        const v = { driver_id: $('#deDrv').value, item_date: $('#deDate').value, advance_amount: $('#deAdv').value.trim(), social_security: $('#deSS').value.trim(), note: $('#deNote').value };
        if (!v.driver_id) return showE('⚠ กรุณาเลือกคนขับ'); if (!v.item_date) return showE('⚠ กรุณาระบุวันที่');
        if ([v.advance_amount, v.social_security].some((x) => x !== '' && !(isFinite(Number(x)) && Number(x) >= 0))) return showE('⚠ ยอดเงินต้องเป็นตัวเลข 0 ขึ้นไป');
        if (!(Number(v.advance_amount) > 0) && !(Number(v.social_security) > 0)) return showE('⚠ กรุณากรอกเบิกเงินล่วงหน้า หรือ หักประกันสังคม');
        busy = true; $('#deSave').disabled = true; try { T.loading(true); await T.auth('tnj_driver_pay_item_save', { p_id: st.edit || null, p: v }, { silent: true }); T.toast(st.edit ? 'แก้ไขข้อมูลแล้ว ✓' : 'บันทึกข้อมูลแล้ว ✓', 'ok'); st.edit = null; st.period = dpPeriod(v.item_date).start; await refresh(true); }
        catch (e) { showE('⚠ บันทึกไม่สำเร็จ: ' + T.parseErr(e).text); } finally { busy = false; T.loading(false); const b = $('#deSave'); if (b) b.disabled = false; } }; };
    const rHistory = () => { const st = S.h; const ps = []; let p = dpPeriod(st.from); while (p.start <= st.to) { ps.push(p); const [y, m] = p.end.split('-').map(Number); p = dpPeriod(dpYmd(y, m, 26)); }
      const rows = st.drv ? ps.map((q) => { const r = sumRows(q.start, q.end, st.drv)[0]; return r ? Object.assign(r, { per: q }) : null; }).filter(Boolean).reverse() : [];
      $('#dpBody').innerHTML = `<div class="card card-b dp-filter"><div class="flex flex-wrap"><div class="field"><label>เลือกคนขับ</label><select class="inp" id="hhDrv">${drvOpts(st.drv).replace('<option value="">ทั้งหมด</option>', '<option value="">-- เลือกคนขับ --</option>')}</select></div>
        <div class="field"><label>ตั้งแต่วันที่</label><input type="date" class="inp" id="hhFrom" value="${st.from}"></div><div class="field"><label>ถึงวันที่</label><input type="date" class="inp" id="hhTo" value="${st.to}"></div><div class="field dp-btns"><label>&nbsp;</label><button class="btn btn-p" id="hhGo">🔎 ค้นหา</button></div></div></div>
        <div class="card dp-sec dp-sec-o"><div class="dp-sec-h"><span class="dp-no">4</span><h3>ประวัติคนขับ (ย้อนหลังรายงวด 26–25)</h3></div><div class="tbl-wrap"><table class="tbl dp-tbl" id="dpHist"><thead><tr><th>งวดเดือน</th><th class="r">ค่าเที่ยว</th><th class="r">ค้างคืน</th><th class="r">ค่ารอ</th><th class="r">เบิกล่วงหน้า</th><th class="r">หักน้ำมัน</th><th class="r">ประกันสังคม</th><th class="r">รายได้รวมก่อนหัก</th><th class="r">เงินสุทธิ</th><th>จัดการ</th></tr></thead><tbody>
        ${st.drv ? rows.map((r, i) => `<tr class="click" data-hi="${i}"><td class="nowrap">${dpPeriodLabel(r.per)}${r.snap ? ' <span class="badge green">🔒</span>' : ''}</td>${num(r.trip, 'dp-inc')}${num(r.night, 'dp-inc')}${num(r.wait, 'dp-inc')}${num(r.adv, 'dp-ded')}${num(r.fuel, 'dp-ded')}${num(r.ss, 'dp-ded')}${num(r.gross, 'b')}${num(r.net, 'dp-net')}<td><button class="btn btn-sm btn-p">👁 ดู</button></td></tr>`).join('') || '<tr><td colspan="10" class="empty">ไม่มีข้อมูลในช่วงที่เลือก</td></tr>' : '<tr><td colspan="10" class="empty">กรุณาเลือกคนขับ</td></tr>'}</tbody></table></div></div>`;
      $('#hhGo').onclick = async () => { st.drv = $('#hhDrv').value; st.from = $('#hhFrom').value; st.to = $('#hhTo').value; if (!st.from || !st.to || st.to < st.from) return T.toast('กรุณาเลือกช่วงวันที่ให้ถูกต้อง', 'err'); await refresh(true); };
      $$('#dpHist [data-hi]').forEach((tr) => tr.onclick = () => openSum(rows[+tr.dataset.hi])); };
    const rangeOf = () => S.tab === 'daily' ? [S.d.from, S.d.to] : S.tab === 'period' ? [S.p.from, S.p.to] : S.tab === 'entry' ? [dpPeriod(S.e.period).start, dpPeriod(S.e.period).end] : [dpPeriod(S.h.from).start, dpPeriod(S.h.to).end];
    const refresh = async (force, quiet) => { const [f, t] = rangeOf(); const ok = await load(f, t, force, quiet); if (!ok && quiet) return; if (!ok && !src) { $('#dpBody').innerHTML = '<div class="empty">โหลดข้อมูลไม่สำเร็จ (ต้องติดตั้ง RUN-28)</div>'; return; } if (!$('#dpBody')) return;
      ({ daily: rDaily, period: rPeriod, entry: rEntry, history: rHistory })[S.tab](); };
    $$('#dpTabs button').forEach((b) => b.onclick = () => { S.tab = b.dataset.tab; $$('#dpTabs button').forEach((x) => x.classList.toggle('active', x === b)); refresh(false); });
    // ---- Export Excel (คำนวณชุดเดียวกับหน้าจอ) ----
    const dpExport = async (kind, from, to, drv) => {
      if (!(await load(from, to, false))) return; const rows = sumRows(from, to, drv, true); if (!rows.length) return T.toast('ไม่มีข้อมูลสำหรับ Export', 'err');
      let X; try { T.loading(true); X = await flEnsureXlsxStyle(); } catch (e) { T.toast(e.message, 'err'); return; } finally { T.loading(false); }
      const thin = { style: 'thin', color: { rgb: '9DB5D9' } }, B = { top: thin, bottom: thin, left: thin, right: thin }; const NF = '#,##0.00';
      const ST = { title: { font: { sz: 15, bold: true, color: { rgb: '0F2B4C' } } }, sub: { font: { sz: 11, bold: true, color: { rgb: '1E6FE8' } } }, muted: { font: { sz: 10, color: { rgb: '64748B' } } },
        head: { fill: { patternType: 'solid', fgColor: { rgb: '2F80ED' } }, font: { bold: true, color: { rgb: 'FFFFFF' }, sz: 11 }, alignment: { horizontal: 'center', vertical: 'center', wrapText: true }, border: B },
        sec: { fill: { patternType: 'solid', fgColor: { rgb: 'DCEBFF' } }, font: { bold: true, color: { rgb: '0F2B4C' } }, border: B },
        txt: { border: B, alignment: { vertical: 'center' } }, inc: { border: B, numFmt: NF, font: { color: { rgb: '15803D' } } }, ded: { border: B, numFmt: NF, font: { color: { rgb: 'DC2626' } } },
        top: { border: B, numFmt: NF, font: { color: { rgb: 'B45309' }, bold: true } }, net: { border: B, numFmt: NF, font: { bold: true, color: { rgb: '166534' } }, fill: { patternType: 'solid', fgColor: { rgb: 'E8F8EE' } } },
        n: { border: B, numFmt: NF }, tot: { border: B, numFmt: NF, font: { bold: true }, fill: { patternType: 'solid', fgColor: { rgb: 'EEF4FF' } } }, totT: { border: B, font: { bold: true }, fill: { patternType: 'solid', fgColor: { rgb: 'EEF4FF' } } },
        pend: { border: B, alignment: { horizontal: 'right' }, font: { color: { rgb: 'B45309' }, bold: true } }, pendN: { font: { color: { rgb: 'B45309' }, bold: true } }, // local209
        apT: { border: B, font: { color: { rgb: '1E6FE8' }, bold: true }, fill: { patternType: 'solid', fgColor: { rgb: 'F1F7FF' } } }, apN: { border: B, numFmt: NF, font: { color: { rgb: '1E6FE8' }, bold: true }, fill: { patternType: 'solid', fgColor: { rgb: 'F1F7FF' } } } }; // local210
      const sheet = (aoa, styles, widths, merges) => { const ws = X.utils.aoa_to_sheet(aoa); aoa.forEach((row, R) => row.forEach((v, C) => { const a = X.utils.encode_cell({ r: R, c: C }); if (!ws[a]) ws[a] = { v: '', t: 's' }; const s = styles[R] && (Array.isArray(styles[R]) ? styles[R][C] : styles[R]); if (s) ws[a].s = s; }));
        ws['!cols'] = widths.map((w) => ({ wch: w })); if (merges) ws['!merges'] = merges; ws['!margins'] = { left: 0.3, right: 0.3, top: 0.4, bottom: 0.4, header: 0.2, footer: 0.2 }; return ws; };
      const issued = hlDMY(today); const range = `${hlDMY(from)} – ${hlDMY(to)}${dpIsFull(from, to) ? ' (ครบงวด 26–25)' : ' (ไม่ครบงวด)'}`; const wb = X.utils.book_new();
      const HA = ['ลำดับ', 'ชื่อคนขับ', 'เงินเดือน', 'ค่าโทรศัพท์', 'ค่าเที่ยว', 'ค้างคืน', 'ค่ารอ', 'เงินเพิ่มขั้นต่ำ', 'รายได้รวมก่อนหัก', 'เบิกล่วงหน้า', 'หักน้ำมัน (อนุมัติ)', 'ประกันสังคม', 'เงินสุทธิ', 'หักน้ำมันรออนุมัติ'];
      const KA = ['salary', 'phone', 'trip', 'night', 'wait', 'topup', 'gross', 'adv', 'fuel', 'ss', 'net', 'fuel_pending']; const SA = ['inc', 'inc', 'inc', 'inc', 'inc', 'top', 'n', 'ded', 'ded', 'ded', 'net', 'n'];
      if (kind === 'A') { const t = totalOf(rows, KA); const aoa = [[DP.COMPANY], [`สรุปรายได้คนขับ ช่วงวันที่ ${range}`], [`วันที่ออกรายงาน: ${issued}`], [], HA];
        const sty = [ST.title, ST.sub, ST.muted, null, ST.head]; rows.forEach((r, i) => { aoa.push([i + 1, r.name, ...KA.map((k) => r[k])]); sty.push([ST.txt, ST.txt, ...SA.map((s) => ST[s])]); });
        aoa.push(['', 'รวมทั้งหมด', ...KA.map((k) => t[k])]); sty.push([ST.totT, ST.totT, ...KA.map((k) => (k === 'net' ? ST.net : ST.tot))]);
        X.utils.book_append_sheet(wb, sheet(aoa, sty, [7, 24, 12, 12, 12, 12, 12, 14, 16, 13, 15, 13, 15, 15], [{ s: { r: 0, c: 0 }, e: { r: 0, c: 13 } }, { s: { r: 1, c: 0 }, e: { r: 1, c: 13 } }, { s: { r: 2, c: 0 }, e: { r: 2, c: 13 } }]), 'สรุปรายได้คนขับ');
      } else {
        const used = new Set(); const sname = (n) => { let b = String(n || 'คนขับ').replace(/[\\/?*[\]:]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 28) || 'คนขับ'; let s = b, i = 2; while (used.has(s.toLowerCase())) s = `${b.slice(0, 26)} ${i++}`; used.add(s.toLowerCase()); return s; };
        rows.forEach((r) => { const aoa = [[DP.COMPANY], ['รายละเอียดรายได้คนขับ'], [`ชื่อคนขับ: ${r.name}`], [`ช่วงวันที่: ${range}${r.snap ? ' · 🔒 ยืนยันงวดแล้ว' : ''}`], [`วันที่ออกรายงาน: ${issued}`], []]; const sty = [ST.title, ST.sub, ST.sub, ST.muted, ST.muted, null];
          aoa.push(['สรุปรายได้สุทธิ', 'จำนวนเงิน (บาท)']); sty.push([ST.head, ST.head]);
          [['เงินเดือน', 'salary', 'inc'], ['ค่าโทรศัพท์', 'phone', 'inc'], ['ค่าเที่ยว', 'trip', 'inc'], ['ค้างคืน', 'night', 'inc'], ['ค่ารอ', 'wait', 'inc'], ['เงินเพิ่มขั้นต่ำ', 'topup', 'top'], ['รายได้รวมก่อนหัก', 'gross', 'tot'], ['เบิกล่วงหน้า', 'adv', 'ded'], ['หักน้ำมัน (อนุมัติแล้ว)', 'fuel', 'ded'], ['ประกันสังคม', 'ss', 'ded'], ['รายได้เงินสุทธิ', 'net', 'net'], ['หักน้ำมันรออนุมัติ (ยังไม่หัก)', 'fuel_pending', 'n']]
            .forEach(([l, k, s]) => { aoa.push([l, r[k]]); sty.push([s === 'net' || s === 'tot' ? ST.totT : ST.txt, ST[s]]); });
          if (r.adj) { aoa.push([]); sty.push(null); aoa.push([`รายการปรับปรุงทางการเงิน (แก้ไขล่าสุด: ${r.adj.updated_by_name || '-'}${r.adj.updated_at ? ' ' + T.fmtDT(r.adj.updated_at) : ''}${r.adj.note ? ' · ' + r.adj.note : ''})`]); sty.push([ST.sec, ST.sec, ST.sec, ST.sec]);
            aoa.push(['รายการ', 'ค่าจากระบบ', 'ค่าที่แก้ไข', 'ส่วนต่าง']); sty.push(ST.head);
            DP_EK.filter(([k]) => Math.abs(r[k] - r.sys[k]) > 0.004).forEach(([k, l]) => { aoa.push([l, r.sys[k], r[k], dpR2(r[k] - r.sys[k])]); sty.push([ST.txt, ST.n, ST.tot, ST.n]); }); }
          aoa.push([]); sty.push(null); aoa.push(['รายการรายวัน / JOB']); sty.push([ST.sec, ST.sec, ST.sec, ST.sec, ST.sec, ST.sec, ST.sec, ST.sec, ST.sec]);
          aoa.push(['วันที่', 'JOB No.', 'ลูกค้า', 'ตู้', 'ทะเบียน', 'ค่าเที่ยว', 'ค้างคืน', 'ค่ารอ', 'รวมรายได้']); sty.push(ST.head);
          const us = r.units.slice().sort((a, b) => a.date.localeCompare(b.date)); const pTx = (pot) => (pot > 0 ? `รอเลือกเรียกเก็บ (${dpF(pot)})` : 'รอเลือกเรียกเก็บ'); // local209: ยังไม่เลือกเรียกเก็บ = รออนุมัติ (ไม่รวมในรายได้)
          us.forEach((u) => { aoa.push([hlDMY(u.date), u.job_no || u.bl_no, u.customer, u.container_no + (u.ct_no > 1 ? ` (ตู้ ${u.ct_no})` : ''), u.plate, u.trip, u.pend ? pTx(u.pot_night) : u.night, u.pend ? pTx(u.pot_wait) : u.wait, dpR2(u.trip + u.night + u.wait)]); sty.push([ST.txt, ST.txt, ST.txt, ST.txt, ST.txt, ST.inc, u.pend ? ST.pend : ST.inc, u.pend ? ST.pend : ST.inc, ST.net]); });
          { const g = new Map(); (r.dayAdj || []).filter((x) => x.item !== 'adv' && Math.abs(x.d) > 0.004).forEach((x) => { if (!g.has(x.date)) g.set(x.date, []); g.get(x.date).push(x); }); // local210/211: ✏️ แก้ไขรายวัน = ปรับยอดระบบ → ยอดแก้ไข (อนุมัติอัตโนมัติ) (ยอดรวม = ยอดที่ใช้ · ไม่นับซ้ำ)
            [...g.keys()].sort().forEach((dt) => { const xs = g.get(dt); const dd = (k) => dpR2(xs.filter((x) => x.item === k).reduce((a, x) => a + x.d, 0)); aoa.push([hlDMY(dt), '✏️ แก้ไขรายวัน', xs.map((x) => `${DAYL[x.item]} ${dpF(x.sys)} → ${dpF(x.amt)}`).join(' · '), '', '', dd('trip'), dd('night'), dd('wait'), dpR2(dd('trip') + dd('night') + dd('wait'))]); sty.push([ST.apT, ST.apT, ST.apT, ST.apT, ST.apT, ST.apN, ST.apN, ST.apN, ST.apN]); }); }
          aoa.push([`รวม ${us.length} เที่ยว`, '', '', '', '', r.trip, r.night, r.wait, dpR2(r.trip + r.night + r.wait)]); sty.push([ST.totT, ST.totT, ST.totT, ST.totT, ST.totT, ST.tot, ST.tot, ST.tot, ST.net]);
          { const pi = pendInfo(us); if (pi.n) { aoa.push([`⏳ รอเลือกเรียกเก็บ ${pi.n} ตู้ — ค่ารอ / ค้างคืนที่คำนวณได้ ${dpF(pi.amt)} บาท (ยังไม่รวมในรายได้ · เลือก “เรียกเก็บลูกค้าได้ / ไม่ได้” ที่ ✅ ปิดงาน ของตู้)`]); sty.push([ST.pendN]); } }
          aoa.push([]); sty.push(null); aoa.push(['เบิกล่วงหน้า / ประกันสังคม']); sty.push([ST.sec, ST.sec, ST.sec, ST.sec, ST.sec]);
          aoa.push(['วันที่', 'งวด', 'เบิกล่วงหน้า', 'ประกันสังคม', 'หมายเหตุ']); sty.push(ST.head);
          r.items.forEach((i) => { aoa.push([hlDMY(i.item_date), dpPeriodLabel(dpPeriod(String(i.period_start).slice(0, 10))), Number(i.advance_amount) || 0, Number(i.social_security) || 0, i.note || '']); sty.push([ST.txt, ST.txt, ST.ded, ST.ded, ST.txt]); });
          (r.dayAdj || []).filter((x) => x.item === 'adv' && Math.abs(x.d) > 0.004).sort((a, b) => a.date.localeCompare(b.date)).forEach((x) => { aoa.push([hlDMY(x.date), '✏️ แก้ไขรายวัน', x.d, 0, `เบิกเงินล่วงหน้า ${dpF(x.sys)} → ${dpF(x.amt)}`]); sty.push([ST.apT, ST.apT, ST.apN, ST.apN, ST.apT]); }); // local210
          aoa.push(['รวม', '', r.adv, r.ss, '']); sty.push([ST.totT, ST.totT, ST.tot, ST.tot, ST.totT]);
          aoa.push([]); sty.push(null); aoa.push(['หักน้ำมันต่ำกว่าเกณฑ์ 3.00 กม./ลิตร (ส่วนต่าง × ราคาต่อลิตร)']); sty.push([ST.sec, ST.sec, ST.sec, ST.sec, ST.sec, ST.sec, ST.sec, ST.sec]);
          aoa.push(['วันที่', 'JOB / บิล', 'ทะเบียน', 'กม./ลิตร', 'ส่วนต่าง', 'ราคา/ลิตร', 'ยอดหัก', 'สถานะ']); sty.push(ST.head);
          r.deducts.forEach((x) => { aoa.push([hlDMY(x.date), `${x.src} ${x.ref}`, x.plate, x.kpl, x.diff, x.ppl, x.use, x.approved ? 'อนุมัติแล้ว' : 'รออนุมัติ']); sty.push([ST.txt, ST.txt, ST.txt, ST.n, ST.n, ST.n, ST.ded, ST.txt]); });
          aoa.push(['รวมอนุมัติแล้ว', '', '', '', '', '', r.fuel, `รออนุมัติ ${dpF(r.fuel_pending)}`]); sty.push([ST.totT, ST.totT, ST.totT, ST.totT, ST.totT, ST.totT, ST.tot, ST.totT]);
          X.utils.book_append_sheet(wb, sheet(aoa, sty, [26, 16, 22, 18, 13, 12, 12, 12, 14], [{ s: { r: 0, c: 0 }, e: { r: 0, c: 8 } }, { s: { r: 1, c: 0 }, e: { r: 1, c: 8 } }]), sname(r.name)); });
      }
      X.writeFile(wb, `NJ_Driver_${kind === 'A' ? 'Summary' : 'Detail'}_${from}_${to}.xlsx`); T.toast('Export Excel สำเร็จ ✓', 'ok');
    };
    await refresh(true);
    const liveDp = T.debounce(() => { const ae = document.activeElement; if (!$('#dpBody') || S.tab === 'entry' || document.querySelector('.overlay') || (ae && ae.closest && ae.closest('#dpBody') && /INPUT|SELECT|TEXTAREA/.test(ae.tagName))) return; refresh(true, true); }, 1500); // local211
    T.subscribe('tnj:driverpay', () => liveDp()); T.subscribe('tnj:office', (p, ev) => { if (ev === 'status' || ev === 'job') liveDp(); }); T.every('driverpay', 60000, liveDp);
  }

  /* ---------- reports ---------- */
  /* ---------- 📈 รายงานงานขนส่ง: ค้นหาใต้หัวตาราง (แบบหน้างานขนส่ง) · เฉพาะ JOB ที่ปิดงานแล้ว ---------- */
  // ใช้ RPC / Filter เดิม tnj_report_rows (closed_only + customer / bl_no / container / tl_status / mode / date_from=date_to) — ไม่แก้ DB
  // กำหนดส่ง (factory_date) กรองฝั่งหน้าเว็บ · คนขับ = ทุกตู้ (RUN-17: drivers + ตัวกรอง driver ฝั่ง Server) · Pagination + จำนวนรายการ คิดจากผลหลังกรองทั้งหมด
  // ช่องค้นหา [key, ป้าย (มือถือ), ชนิด, placeholder] — เบอร์ตู้ (คอลัมน์ซ่อน) ค้นหาได้ในช่องใต้ "จำนวนตู้" · MODE อยู่ในช่องใต้ "จัดการ"
  const RJ_COLS = [['job_no', 'JOB', 'text', 'ค้นหา JOB'], ['job_date', 'วันที่งาน', 'date'], ['customer', 'ลูกค้า', 'text'], ['bl_no', 'B/L, BOOKING', 'text', 'ค้นหา B/L / BOOKING'], ['container', 'เบอร์ตู้', 'text'], ['sched', 'กำหนดส่ง', 'date'], ['driver', 'คนขับ', 'text'], ['tl_status', 'สถานะล่าสุด', 'status'], ['mode', 'MODE', 'mode']];
  const RJ_HEAD = ['JOB', 'วันที่งาน', 'ลูกค้า', 'B/L, BOOKING', 'จำนวนตู้', 'กำหนดส่ง', 'คนขับ', 'สถานะล่าสุด', '🚛 Timeline ค่าใช้จ่าย (บาท)', 'จัดการ'];
  const rjInput = (k, label, type, ph) => type === 'date' ? `<input type="date" class="inp jf-in" data-rf="${k}" aria-label="ค้นหา${h(label)}">`
    : type === 'status' ? `<select class="inp jf-in" data-rf="${k}" aria-label="ค้นหา${h(label)}"><option value="">ทั้งหมด</option>${HL_STATUS.map((x) => `<option value="${h(x)}">${h(x)}</option>`).join('')}</select>`
    : type === 'mode' ? `<select class="inp jf-in" data-rf="${k}" aria-label="ค้นหา${h(label)}"><option value="">ทั้งหมด</option><option value="IMPORT">IMPORT</option><option value="EXPORT">EXPORT</option><option value="BOTH">IMPORT+EXPORT</option></select>`
    : `<input class="inp jf-in" data-rf="${k}" placeholder="${h(ph || 'ค้นหา' + label)}" autocomplete="off">`;
  async function pageJobReport(page, r) {
    await loadMasters(); let pageNo = 1; const PS = 50; let rows = []; let seq = 0; let mode = '';
    const F = {}; RJ_COLS.forEach(([k]) => { F[k] = ''; });
    const modeTxt = (x) => (x.job_mode || []).slice().sort().reverse().join('+') || '-';
    // คนขับ: ชื่อ (ไม่เอานามสกุล) ของทุกตู้ เรียงตามลำดับตู้ ไม่ซ้ำ (RUN-17 drivers) · ก่อนรัน RUN-17 = คนขับตู้ 1
    // 🚛 Timeline ค่าใช้จ่าย (บาท): ยอดเรียกเก็บลูกค้าของแต่ละตู้ = freeTime(job, ตู้).total (สูตร Timeline เดิม: ค่ารอเกิน Free Time + ค่าค้างคืน) · ไม่รวมค่าใช้จ่ายคนขับ
    // โหลดเฉพาะ JOB ที่แสดงในหน้า (1 RPC / หน้า · RUN-30) หลังตารางแสดงแล้ว — ไม่ถ่วงการแสดงรายงาน · โหลดรายงานใหม่ = ดึงยอดล่าสุด
    const TLC = new Map(); let tlGen = 0, tlState = '';
    const tlCalc = (j) => { const job = Object.assign({}, j, { containers: j.containers || [], timeline: j.timeline || [] });
      const cts = hlContainers(job).map((ct) => { const ft = freeTime(job, ct); return { no: ct.no, total: ft.state === 'ok' || ft.state === 'over' ? Number(ft.total) || 0 : null }; });
      const n = cts.filter((c) => c.total != null); return { cts, sum: n.length ? n.reduce((a, c) => a + c.total, 0) : null }; };
    const tlTxt = (v) => (v == null ? '<span class="xs muted">คำนวณไม่ได้</span>' : v > 0 ? `<b>${dpF(v)}</b>` : '<span class="muted">ไม่มี</span>');
    const tlCell = (id) => { const t = TLC.get(id); if (!t) return tlState === 'missing' ? '<span class="xs muted">ต้องติดตั้ง RUN-30</span>' : tlState === 'err' ? '<span class="xs muted">โหลดไม่สำเร็จ</span>' : '<span class="muted">…</span>';
      if (!t.cts.length) return '<span class="muted">-</span>'; if (t.cts.length === 1) return tlTxt(t.cts[0].total);
      return t.cts.map((c) => `<div class="nowrap">ตู้ ${c.no}: ${tlTxt(c.total)}</div>`).join('') + (t.sum > 0 ? `<div class="nowrap rp-tl-sum">รวม <b>${dpF(t.sum)}</b></div>` : ''); };
    const tlX = (id) => { const t = TLC.get(id); if (!t) return tlState === 'missing' ? 'ต้องติดตั้ง RUN-30' : ''; return t.sum == null ? 'คำนวณไม่ได้' : t.sum > 0 ? t.sum : 'ไม่มี'; }; // Excel = ยอดเดียวกับหน้าจอ (หลายตู้ = รวม)
    const tlFetch = async (ids) => { const g = tlGen; const need = [...new Set(ids)].filter((id) => id && !TLC.has(id));
      for (let i = 0; i < need.length; i += 200) { const part = need.slice(i, i + 200); const d = await T.auth('tnj_report_timeline', { p_job_ids: part }, { silent: true }); if (g !== tlGen) return false;
        (Array.isArray(d) ? d : []).forEach((j) => TLC.set(j.id, tlCalc(j))); part.forEach((id) => { if (!TLC.has(id)) TLC.set(id, { cts: [], sum: null }); }); } return true; };
    const tlPaint = () => $$('#rpBody [data-tlc]').forEach((td) => { td.innerHTML = tlCell(td.dataset.tlc); });
    const tlErr = (e) => { tlState = /PGRST202|Could not find the function/.test(String((e && e.message) || e)) ? 'missing' : 'err'; if (tlState === 'err') console.warn('report timeline', e); };
    const drvTxt = (x) => { const a = Array.isArray(x.drivers) ? x.drivers : (x.driver_name ? [String(x.driver_name).trim().split(/\s+/)[0]] : []); return a.filter(Boolean).join(', ') || '-'; };
    page.innerHTML = `<div class="page-head"><div class="flex flex-wrap"><button class="btn btn-g" id="rpXls">📊 EXPORT EXCEL</button></div><div class="flex"><h1>📈 รายงานงานขนส่ง</h1></div></div>
      <div class="card"><div id="rpList"></div><div class="pager" id="rpPager"></div></div>`;
    const server = () => { const o = { page: 0, closed_only: true }; ['job_no', 'customer', 'bl_no', 'container', 'tl_status', 'mode', 'driver'].forEach((k) => { if (F[k].trim()) o[k] = F[k].trim(); }); if (F.job_date) { o.date_from = F.job_date; o.date_to = F.job_date; } return o; };
    const has = (v, q) => !q || String(v == null ? '' : v).toLowerCase().includes(q.trim().toLowerCase());
    const filtered = () => rows.filter((x) => x.status === 'COMPLETED' && (!F.sched || String(x.factory_date || '').slice(0, 10) === F.sched) && (Array.isArray(x.drivers) || has(x.driver_name, F.driver))); // มี drivers (RUN-17) = Server กรองคนขับทุกตู้แล้ว
    const frame = () => {
      mode = isNarrow() ? 'm' : 'd'; const clr = '<button type="button" class="btn btn-sm" id="rpClear">ล้างการค้นหา</button>';
      const head = `<tr>${RJ_HEAD.map((l) => `<th>${l}</th>`).join('')}</tr>`; const fi = (k) => { const c = RJ_COLS.find((x) => x[0] === k); return rjInput(c[0], c[1], c[2], c[3]); };
      $('#rpList').innerHTML = mode === 'd'
        ? `<div class="tbl-wrap"><table class="tbl jobs-tbl" id="rpJobTbl"><thead>${head}<tr class="jf-filter">${['job_no', 'job_date', 'customer', 'bl_no', 'container', 'sched', 'driver', 'tl_status'].map((k) => `<th>${fi(k)}</th>`).join('')}<th></th><th><div class="rp-act">${fi('mode')}${clr}</div></th></tr></thead><tbody id="rpBody"></tbody></table></div>`
        : `<div class="jf-m">${RJ_COLS.map(([k, l, t, ph]) => `<div class="field"><label>${l}</label>${rjInput(k, l, t, ph)}</div>`).join('')}<div class="jf-m-clr">${clr}</div></div><div class="tbl-wrap"><table class="tbl jobs-tbl" id="rpJobTbl"><thead>${head}</thead><tbody id="rpBody"></tbody></table></div>`;
      $$('#rpList [data-rf]').forEach((i) => { i.value = F[i.dataset.rf] || ''; });
      const later = T.debounce(() => { pageNo = 1; load(); }, 400);
      $$('#rpList [data-rf]').forEach((i) => {
        const k = i.dataset.rf; const local = k === 'sched';
        const ev = () => { if (F[k] === i.value) return; F[k] = i.value; pageNo = 1; if (local) draw(); else if (i.tagName === 'INPUT' && i.type !== 'date') later(); else load(); };
        i.addEventListener(i.tagName === 'SELECT' || i.type === 'date' ? 'change' : 'input', ev);
        if (i.tagName === 'INPUT' && i.type !== 'date') i.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); F[k] = i.value; pageNo = 1; if (local) draw(); else load(); } });
      });
      $('#rpClear').onclick = () => { Object.keys(F).forEach((k) => { F[k] = ''; }); $$('#rpList [data-rf]').forEach((i) => { i.value = ''; }); pageNo = 1; load(); };
    };
    const rowHtml = (x) => `<tr class="click" data-det="${x.job_id}"><td class="nowrap b mono"><a href="javascript:void(0)" class="rp-jno" data-jv="${x.job_id}">${h(x.job_no || '-')}</a></td><td class="nowrap">${T.fmtD(x.job_date)}</td><td class="ell" style="max-width:200px">${h(x.customer_name)}</td><td class="b">${h(x.bl_no)}</td><td class="c b">${Number(x.container_count) || 1}</td><td class="nowrap">${x.factory_date ? T.fmtD(x.factory_date) : '-'}${x.factory_time ? ' ' + h(String(x.factory_time).slice(0, 5)) : ''}</td><td>${h(drvTxt(x))}</td><td>${x.tl_status ? `<span class="hl-st-tag">${h(x.tl_status)}</span>` : T.badge(x.status)}</td><td class="r rp-tlc" data-tlc="${x.job_id}">${tlCell(x.job_id)}</td><td><button type="button" class="btn btn-sm" data-jv="${x.job_id}">ดู JOB ›</button></td></tr>`;
    const draw = () => {
      if (!$('#rpBody')) return;
      const list = filtered(); const pages = Math.max(1, Math.ceil(list.length / PS)); pageNo = Math.min(Math.max(1, pageNo), pages);
      const vis = list.slice((pageNo - 1) * PS, pageNo * PS);
      $('#rpBody').innerHTML = vis.map(rowHtml).join('') || `<tr><td colspan="${RJ_HEAD.length}" class="empty">ไม่พบข้อมูล</td></tr>`;
      if (vis.some((x) => !TLC.has(x.job_id)) && tlState !== 'missing') tlFetch(vis.map((x) => x.job_id)).then((ok) => { if (ok) tlPaint(); }).catch((e) => { tlErr(e); tlPaint(); });
      $$('#rpBody [data-det]').forEach((b) => b.onclick = () => openReportDetail(b.dataset.det));
      // เลข JOB / ปุ่ม ดู JOB → Popup รายละเอียด JOB (ฟอร์มเปิดงานเดิมแบบ READ ONLY) · ไม่เปลี่ยนหน้า
      $$('#rpBody [data-jv]').forEach((b) => b.onclick = (e) => { e.preventDefault(); e.stopPropagation(); jobEditDialog(b.dataset.jv, null, { view: true }); });
      $('#rpPager').innerHTML = `<span class="muted small">ทั้งหมด ${list.length} รายการ · หน้า ${pageNo}/${pages}</span><button class="btn btn-sm" id="rPrev" ${pageNo <= 1 ? 'disabled' : ''}>‹</button><button class="btn btn-sm" id="rNext" ${pageNo >= pages ? 'disabled' : ''}>›</button>`;
      $('#rPrev').onclick = () => { pageNo--; draw(); }; $('#rNext').onclick = () => { pageNo++; draw(); };
    };
    const load = async () => { const my = ++seq; try {
      const d = await T.auth('tnj_report_rows', { p: server() }, { silent: true });
      if (my !== seq || !$('#rpList')) return; rows = d.rows || []; tlGen++; TLC.clear(); if (tlState === 'err') tlState = '';
      if (!$('#rpBody') || mode !== (isNarrow() ? 'm' : 'd')) frame(); draw();
    } catch (e) { if (my === seq) T.err(e); } };
    $('#rpXls').onclick = async () => { try { T.loading(true); await ensureXlsx();
      const list = filtered().slice().sort((a, b) => String(a.job_date).localeCompare(String(b.job_date)));
      if (tlState !== 'missing') { try { await tlFetch(list.map((x) => x.job_id)); } catch (e) { tlErr(e); } }
      const ja = [['Date', 'MODE', 'Customer', 'B/L, BOOKING', 'Container No.', 'Containers', 'Seal', 'Size', 'ท่านำเข้า', 'รับ/คืนตู้เปล่า', 'วันที่ส่ง', 'เวลา', 'Driver', 'License Plate', 'Trailer Plate', 'สถานะล่าสุด', '🚛 Timeline ค่าใช้จ่าย (บาท)', 'ปิดงานเมื่อ', 'Job Status']].concat(list.map((x) => [x.job_date, modeTxt(x) === '-' ? '' : modeTxt(x), x.customer_name, x.bl_no, x.container_no || '', x.container_count || 1, x.seal_no || '', x.container_size || '', x.pickup_location_text || '', x.return_location_text || '', x.factory_date || '', x.factory_time ? String(x.factory_time).slice(0, 5) : '', x.driver_name || '', x.license_plate || '', x.trailer_plate || '', x.tl_status || '', tlX(x.job_id), x.completed_at ? T.fmtDT(x.completed_at) : '', T.ST_TH[x.status] || x.status]));
      ja.push([]); ja.push(['Total', `จำนวน Job: ${list.length}`]); const jws = XLSX.utils.aoa_to_sheet(ja); list.forEach((x, i) => { const a = XLSX.utils.encode_cell({ r: i + 1, c: 16 }); if (jws[a] && jws[a].t === 'n') jws[a].z = '#,##0.00'; }); jws['!cols'] = [10, 14, 24, 16, 14, 9, 12, 8, 18, 18, 10, 7, 18, 12, 12, 26, 16, 16, 12].map((w) => ({ wch: w })); const jwb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(jwb, jws, 'Jobs'); XLSX.writeFile(jwb, `TransportNJ_Job_Report_${T.todayISO()}.xlsx`); T.toast(`Export ${list.length} งาน`, 'ok');
    } catch (e) { T.err(e); } finally { T.loading(false); } };
    frame(); load(); T.subscribe('tnj:office', T.debounce(() => { if ($('#rpJobTbl')) load(); }, 1500)); // ปิดงาน / เปิดงานกลับ → รายงานอัปเดตเอง (Realtime เดิม)
  }
  async function pageReports(page, r, opt = {}) {
    await loadMasters(); let mode = r.q.mode || 'all'; let pageNo = 1; let lastFilter = {};
    const d0 = T.todayISO().slice(0, 8) + '01';
    if (opt.jobsOnly) mode = 'all'; // 📈 รายงานงานขนส่ง: หน้าเดียว + Filter (ไม่มี Tab ทั้งหมด / ตามรถ / ตาม Driver) · เฉพาะ JOB ที่ปิดงานแล้ว
    page.innerHTML = opt.jobsOnly ? `<div class="page-head"><h1>📈 รายงานงานขนส่ง</h1></div>
      <div class="card card-b mb2"><div id="rf" class="rp-jf"><div class="grid g4"><div class="field"><label>วันที่เริ่ม</label><input type="date" class="inp" name="date_from" value="${d0}"></div><div class="field"><label>วันที่สิ้นสุด</label><input type="date" class="inp" name="date_to" value="${T.todayISO()}"></div>
        <div class="field"><label>ลูกค้า</label><input class="inp" name="customer" data-cbc="1" placeholder="พิมพ์ค้นหาลูกค้า"><datalist id="dlCust3">${M.customers.map((c) => `<option value="${h(c.name)}">`).join('')}</datalist></div><div class="field"><label>B/L, BOOKING</label><input class="inp" name="bl_no" placeholder="พิมพ์ค้นหา B/L / BOOKING"></div></div>
        <div class="grid g5"><div class="field"><label>เบอร์ตู้</label><input class="inp" name="container" placeholder="พิมพ์ค้นหาเบอร์ตู้"></div><div class="field"><label>ทะเบียนรถ</label><input class="inp" name="plate" placeholder="ทะเบียนหัว / หาง"></div>
        <div class="field"><label>คนขับ</label><select class="inp" name="driver_id">${opts(M.drivers, 'id', 'full_name', r.q.driver_id, 'ทั้งหมด')}</select></div><div class="field"><label>สถานะ (ล่าสุดของ Timeline)</label><select class="inp" name="tl_status"><option value="">ทั้งหมด</option>${HL_STATUS.map((x) => `<option value="${h(x)}">${h(x)}</option>`).join('')}</select></div>
        <div class="field"><label>MODE</label><select class="inp" name="mode"><option value="">ทั้งหมด</option><option value="IMPORT">IMPORT</option><option value="EXPORT">EXPORT</option><option value="BOTH">IMPORT+EXPORT</option></select></div></div></div>
        <div class="flex flex-wrap"><button class="btn btn-p" id="rpGo">🔍 ค้นหา</button><button class="btn" id="rpClear">ล้างตัวกรอง</button><button class="btn btn-g" id="rpXls">📊 EXPORT EXCEL</button></div></div>
      <div id="rpSum" class="stats" style="grid-template-columns:repeat(3,1fr)"></div><div class="card"><div id="rpList"></div><div class="pager" id="rpPager"></div></div>`
    : `<div class="page-head">${opt.modal ? '' : '<h1>📊 รายงาน</h1>'}<div class="tabs rp-tabs" style="margin:0;border:0"><button data-m="all" class="${mode === 'all' ? 'active' : ''}">ทั้งหมด</button><button data-m="vehicle" class="${mode === 'vehicle' ? 'active' : ''}">ตามรถ</button><button data-m="driver" class="${mode === 'driver' ? 'active' : ''}">ตาม Driver</button></div></div>
      <div class="card card-b mb2"><div class="grid g4" id="rf"><div class="field"><label>วันที่เริ่ม</label><input type="date" class="inp" name="date_from" value="${d0}"></div><div class="field"><label>วันที่สิ้นสุด</label><input type="date" class="inp" name="date_to" value="${T.todayISO()}"></div>
        <div class="field rp-all"><label>B/L</label><input class="inp" name="bl_no"></div><div class="field rp-all"><label>Customer</label><input class="inp" name="customer" data-cbc="1"><datalist id="dlCust3">${M.customers.map((c) => `<option value="${h(c.name)}">`).join('')}</datalist></div>
        <div class="field rp-all rp-vehicle"><label>รถ / ทะเบียนรถ</label><select class="inp" name="vehicle_id">${opts(M.vehicles, 'id', (v) => `${v.vehicle_name} (${v.license_plate})`, r.q.vehicle_id, 'ทั้งหมด')}</select></div><div class="field rp-all"><label>ทะเบียนรถ (พิมพ์)</label><input class="inp" name="license_plate"></div>
        <div class="field rp-all rp-driver"><label>Driver</label><select class="inp" name="driver_id">${opts(M.drivers, 'id', 'full_name', r.q.driver_id, 'ทั้งหมด')}</select></div><div class="field rp-all"><label>Status</label><select class="inp" name="status"><option value="">ทั้งหมด</option>${stOpts('')}</select></div></div>
        <div class="flex flex-wrap"><button class="btn btn-p" id="rpGo">🔍 ค้นหา</button><button class="btn" id="rpClear">ล้างตัวกรอง</button><button class="btn btn-g" id="rpXls">📥 EXPORT EXCEL</button></div></div>
      <div id="rpSum" class="stats" style="grid-template-columns:repeat(8,1fr)"></div><div class="card"><div id="rpList"></div><div class="pager" id="rpPager"></div></div>`;
    const setMode = (mm) => { mode = mm; $$('.rp-tabs button', page).forEach((b) => b.classList.toggle('active', b.dataset.m === mode)); $$('#rf .field').forEach((f) => f.classList.toggle('hidden', !(f.classList.contains('rp-' + mode) || !f.className.includes('rp-')))); };
    $$('.rp-tabs button', page).forEach((b) => b.onclick = () => { setMode(b.dataset.m); pageNo = 1; load(); }); setMode(mode);
    const read = () => { const o = {}; $$('#rf [name]').forEach((i) => { if (i.value && !i.closest('.field').classList.contains('hidden')) o[i.name] = i.value; }); if (opt.jobsOnly) o.closed_only = true; return o; };
    if (opt.jobsOnly) $$('#rf input', page).forEach((i) => i.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); pageNo = 1; load(); } })); // ค้นหาเมื่อกด Enter / ปุ่มค้นหา เท่านั้น
    const sumCards = (s, extra) => { const items = [['จำนวน Job', s.jobs], ['จำนวนรถ', s.vehicles], ['จำนวน Driver', s.drivers], ['ระยะทางรวม (กม.)', T.num(s.distance)], ['น้ำมันรวม (ลิตร)', T.num(s.liters, 2)], ['ค่าน้ำมันรวม (บาท)', T.num(s.amount, 2)], ['กม./ลิตร เฉลี่ย', T.kml(s.kml)], ['งานข้อมูลไม่ครบ', s.incomplete]].concat(extra || []); return items.map(([l, v]) => `<div class="stat"><div class="l">${l}</div><div class="v" style="font-size:20px">${v == null ? '-' : v}</div></div>`).join(''); };
    // 📈 รายงานงานขนส่ง: ข้อมูล JOB เท่านั้น (ไม่ปนไมล์ / น้ำมัน) — ใช้ RPC / ตัวกรองเดิม
    const modeTxt = (x) => (x.job_mode || []).slice().sort().reverse().join('+') || '-';
    const jobRowsHtml = (rows) => `<div class="tbl-wrap"><table class="tbl" id="rpJobTbl"><thead><tr><th>วันที่งาน</th><th>MODE</th><th>ลูกค้า</th><th>B/L, BOOKING</th><th>เบอร์ตู้</th><th>คนขับ</th><th>ทะเบียนรถ</th><th>สถานะล่าสุด</th><th>ปิดงานเมื่อ</th><th>จัดการ</th></tr></thead><tbody>${rows.map((x) => `<tr class="click" data-det="${x.job_id}"><td class="nowrap">${T.fmtD(x.job_date)}</td><td class="nowrap">${h(modeTxt(x))}</td><td class="ell" style="max-width:180px">${h(x.customer_name)}</td><td class="b">${h(x.bl_no)}</td><td class="nowrap">${h(x.container_no || '-')}${x.container_count > 1 ? ` <span class="xs muted">+${x.container_count - 1} ตู้</span>` : ''}</td><td>${h(x.driver_name || '-')}</td><td class="nowrap">${h(x.license_plate || '-')}${x.trailer_plate ? ' / ' + h(x.trailer_plate) : ''}</td><td>${x.tl_status ? `<span class="hl-st-tag">${h(x.tl_status)}</span>` : T.badge(x.status)}</td><td class="nowrap">${x.completed_at ? T.fmtDT(x.completed_at) : '-'}</td><td><a class="btn btn-sm" href="#/jobs/${x.job_id}" onclick="event.stopPropagation()">เปิด JOB ›</a></td></tr>`).join('') || '<tr><td colspan="10" class="empty">ไม่พบข้อมูล</td></tr>'}</tbody></table></div>`;
    const jobsOnlySum = () => { if (!opt.jobsOnly) return; $$('#rpSum .stat', page).forEach((st) => { const l = (st.querySelector('.l') || {}).textContent || ''; if (/ไมล์|น้ำมัน|ระยะ|กม\.|ข้อมูลไม่ครบ/.test(l)) st.remove(); }); };
    const rowsHtml = (rows) => opt.jobsOnly ? jobRowsHtml(rows) : isMobile() ? `<div class="rep-cards" style="padding:10px">${rows.map((x) => `<div class="jobcard"><div class="flex between"><b style="font-size:17px;color:var(--navy)">${h(T.jobRef(x))}</b>${T.badge(x.status)}</div><div class="small">B/L: ${h(x.bl_no)}<br>รถ: ${h(x.vehicle_name || '-')} · ทะเบียน: ${h(x.license_plate || '-')}<br>คนขับ: ${h(x.driver_name || '-')}</div><div class="small mt1">ระยะ: <b>${T.num(x.total_distance)} กม.</b> · น้ำมัน: ${T.num(x.fuel_liters, 2)} ลิตร<br>รวม: ${T.num(x.fuel_amount, 2)} บาท · เฉลี่ย: ${T.kml(x.km_per_liter)} กม./ลิตร</div><button class="btn btn-sm btn-p mt1" data-det="${x.job_id}">ดูรายละเอียด</button></div>`).join('') || '<div class="empty">ไม่พบข้อมูล</div>'}</div>`
      : `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>วันที่</th><th>B/L</th><th>ลูกค้า</th><th>รถ</th><th>ทะเบียนรถ</th><th>คนขับ</th><th class="r">ไมล์ก่อน</th><th class="r">ไมล์หลัง</th><th class="r">ระยะ (กม.)</th><th class="r">น้ำมัน (ลิตร)</th><th class="r">รวม (บาท)</th><th class="r">กม./ลิตร</th><th>Status</th>${opt.modal ? '' : '<th>จัดการ</th>'}</tr></thead><tbody>${rows.map((x) => `<tr class="click" data-det="${x.job_id}"><td class="nowrap">${T.fmtD(x.job_date)}</td><td class="b">${h(x.bl_no)}</td><td class="ell" style="max-width:150px">${h(x.customer_name)}</td><td>${h(x.vehicle_name || '-')}</td><td>${h(x.license_plate || '-')}</td><td>${h(x.driver_name || '-')}</td><td class="r">${T.num(x.start_mileage)}</td><td class="r">${T.num(x.end_mileage)}</td><td class="r b">${T.num(x.total_distance)}</td><td class="r">${T.num(x.fuel_liters, 2)}</td><td class="r">${T.num(x.fuel_amount, 2)}</td><td class="r">${T.kml(x.km_per_liter)}</td><td>${T.badge(x.status)}${x.incomplete_flag ? ' ⚠' : ''}</td>${opt.modal ? '' : '<td><button class="btn btn-sm">ดูรายละเอียด</button></td>'}</tr>`).join('') || '<tr><td colspan="15" class="empty">ไม่พบข้อมูล</td></tr>'}</tbody></table></div>`;
    const bindDet = () => $$('[data-det]', page).forEach((b) => b.onclick = () => openReportDetail(b.dataset.det));
    const load = async () => { try { const f = read(); lastFilter = f;
      if (mode === 'all') { const d = await T.auth('tnj_report_rows', { p: Object.assign({ page: pageNo, page_size: 50 }, f) }, { silent: true }); $('#rpSum').innerHTML = sumCards(d.summary); $('#rpList').innerHTML = rowsHtml(d.rows); const pages = Math.max(1, Math.ceil(d.total / d.page_size)); $('#rpPager').innerHTML = `<span class="muted small">ทั้งหมด ${d.total} · หน้า ${d.page}/${pages}</span><button class="btn btn-sm" id="rPrev" ${d.page <= 1 ? 'disabled' : ''}>‹</button><button class="btn btn-sm" id="rNext" ${d.page >= pages ? 'disabled' : ''}>›</button>`; $('#rPrev').onclick = () => { pageNo--; load(); }; $('#rNext').onclick = () => { pageNo++; load(); }; }
      else if (mode === 'vehicle') { if (!f.vehicle_id) { $('#rpSum').innerHTML = ''; $('#rpList').innerHTML = '<div class="empty">กรุณาเลือกทะเบียนรถ</div>'; $('#rpPager').innerHTML = ''; return; } const d = await T.auth('tnj_report_vehicle', { p_vehicle_id: f.vehicle_id, p_from: f.date_from || null, p_to: f.date_to || null }, { silent: true }); $('#rpSum').innerHTML = [['จำนวน Job', d.jobs], ['Drivers ที่เคยใช้', (d.drivers || []).join(', ') || '-'], ['ไมล์เริ่มต้น', T.num(d.first_mileage)], ['ไมล์ล่าสุด', T.num(d.last_mileage)], ['ระยะทางรวม (กม.)', T.num(d.distance)], ['น้ำมันรวม (ลิตร)', T.num(d.liters, 2)], ['ค่าน้ำมันรวม (บาท)', T.num(d.amount, 2)], ['กม./ลิตร เฉลี่ย', T.kml(d.kml)]].map(([l, v]) => `<div class="stat"><div class="l">${l}</div><div class="v" style="font-size:18px">${v}</div></div>`).join(''); $('#rpList').innerHTML = rowsHtml(d.rows); $('#rpPager').innerHTML = ''; }
      else { if (!f.driver_id) { $('#rpSum').innerHTML = ''; $('#rpList').innerHTML = '<div class="empty">กรุณาเลือก Driver</div>'; $('#rpPager').innerHTML = ''; return; } const d = await T.auth('tnj_report_driver', { p_driver_id: f.driver_id, p_from: f.date_from || null, p_to: f.date_to || null }, { silent: true }); $('#rpSum').innerHTML = [['Driver', h(d.driver.full_name)], ['จำนวน Job', d.jobs], ['รถที่ใช้', (d.vehicles || []).join(', ') || '-'], ['ระยะทางรวม (กม.)', T.num(d.distance)], ['น้ำมันรวม (ลิตร)', T.num(d.liters, 2)], ['ค่าน้ำมันรวม (บาท)', T.num(d.amount, 2)], ['กม./ลิตร เฉลี่ย', T.kml(d.kml)], ['Completed / Problem / ไม่ครบ', `${d.completed} / ${d.problem} / ${d.incomplete}`]].map(([l, v]) => `<div class="stat"><div class="l">${l}</div><div class="v" style="font-size:18px">${v}</div></div>`).join(''); $('#rpList').innerHTML = rowsHtml(d.rows); $('#rpPager').innerHTML = ''; }
      jobsOnlySum(); bindDet(); } catch (e) { T.err(e); } };
    $$('#rf [data-cbc]').forEach((i) => cbCust(i)); // ตัวกรองลูกค้า = ช่องค้นหาเดียวกัน
    $('#rpGo').onclick = () => { pageNo = 1; load(); }; $('#rpClear').onclick = () => { $$('#rf [name]').forEach((i) => { i.value = i.name === 'date_from' ? d0 : i.name === 'date_to' ? T.todayISO() : ''; }); pageNo = 1; load(); };
    $('#rpXls').onclick = async () => { try { T.loading(true); await ensureXlsx(); let rows, sum; const f = read();
      if (mode === 'all') { const d = await T.auth('tnj_report_rows', { p: Object.assign({ page: 0 }, f) }, { silent: true }); rows = d.rows; sum = d.summary; } else if (mode === 'vehicle') { if (!f.vehicle_id) throw new Error('TNJ_VALIDATION:กรุณาเลือกรถ'); const d = await T.auth('tnj_report_vehicle', { p_vehicle_id: f.vehicle_id, p_from: f.date_from || null, p_to: f.date_to || null }, { silent: true }); rows = d.rows; sum = d; } else { if (!f.driver_id) throw new Error('TNJ_VALIDATION:กรุณาเลือก Driver'); const d = await T.auth('tnj_report_driver', { p_driver_id: f.driver_id, p_from: f.date_from || null, p_to: f.date_to || null }, { silent: true }); rows = d.rows; sum = d; }
      rows = rows.slice().sort((a, b) => String(a.job_date).localeCompare(String(b.job_date)));
      if (opt.jobsOnly) { const ja = [['Date', 'MODE', 'Customer', 'B/L, BOOKING', 'Container No.', 'Containers', 'Seal', 'Size', 'ท่านำเข้า', 'รับ/คืนตู้เปล่า', 'วันที่ส่ง', 'เวลา', 'Driver', 'License Plate', 'Trailer Plate', 'สถานะล่าสุด', 'ปิดงานเมื่อ', 'Job Status']].concat(rows.map((x) => [x.job_date, modeTxt(x) === '-' ? '' : modeTxt(x), x.customer_name, x.bl_no, x.container_no || '', x.container_count || 1, x.seal_no || '', x.container_size || '', x.pickup_location_text || '', x.return_location_text || '', x.factory_date || '', x.factory_time ? String(x.factory_time).slice(0, 5) : '', x.driver_name || '', x.license_plate || '', x.trailer_plate || '', x.tl_status || '', x.completed_at ? T.fmtDT(x.completed_at) : '', T.ST_TH[x.status] || x.status]));
        ja.push([]); ja.push(['Total', `จำนวน Job: ${rows.length}`]); const jws = XLSX.utils.aoa_to_sheet(ja); jws['!cols'] = [10, 14, 24, 16, 14, 9, 12, 8, 18, 18, 10, 7, 18, 12, 12, 26, 16, 12].map((w) => ({ wch: w })); const jwb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(jwb, jws, 'Jobs'); XLSX.writeFile(jwb, `TransportNJ_Job_Report_${(f.date_from || '')}_${(f.date_to || '')}.xlsx`); T.toast(`Export ${rows.length} งาน`, 'ok'); return; }
      const aoa = [['Date', 'B/L', 'Customer', 'Container No.', 'Vehicle', 'License Plate', 'Driver', 'Start Mileage', 'End Mileage', 'Distance KM', 'Fuel Liters', 'Fuel Amount', 'KM/L', 'Job Status']].concat(rows.map((x) => [x.job_date, x.bl_no, x.customer_name, x.container_no || '', x.vehicle_name || '', x.license_plate || '', x.driver_name || '', x.start_mileage != null ? Number(x.start_mileage) : '', x.end_mileage != null ? Number(x.end_mileage) : '', x.total_distance != null ? Number(x.total_distance) : '', x.fuel_liters != null ? Number(x.fuel_liters) : '', x.fuel_amount != null ? Number(x.fuel_amount) : '', x.km_per_liter != null ? Number(x.km_per_liter) : '', x.status]));
      aoa.push([]); aoa.push(['Total', `จำนวน Job: ${sum.jobs}`, '', '', '', '', '', '', '', 'ระยะทางรวม', Number(sum.distance || 0), Number(sum.liters || 0), Number(sum.amount || 0), sum.kml != null ? Number(sum.kml) : '-', `กม./ลิตร เฉลี่ย: ${T.kml(sum.kml)}`]);
      const ws = XLSX.utils.aoa_to_sheet(aoa); ws['!cols'] = [10, 14, 14, 24, 14, 14, 12, 16, 12, 12, 12, 12, 12, 8, 18].map((w) => ({ wch: w })); const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'Report'); XLSX.writeFile(wb, `TransportNJ_Report_${(f.date_from || '')}_${(f.date_to || '')}.xlsx`); T.toast(`Export ${rows.length} แถว`, 'ok'); } catch (e) { T.err(e); } finally { T.loading(false); } };
    load(); if (opt.jobsOnly) T.subscribe('tnj:office', T.debounce(() => { if ($('#rpJobTbl') || $('#rpList')) load(); }, 1500)); // ปิดงาน / เปิดงานกลับ → รายงานอัปเดตเอง (Realtime เดิม)
  }
  function openReportModal() {
    const ov = document.createElement('div'); ov.className = 'overlay'; ov.id = 'rpModal'; ov.innerHTML = `<div class="modal w" style="max-width:1280px"><div class="modal-h"><h3>📈 รายงาน — ไมล์รถ / น้ำมัน (ผูกกับงานขนส่ง)</h3><button class="x" data-x>×</button></div><div class="modal-b" id="rpModalBody"></div></div>`; document.body.appendChild(ov);
    ov.querySelector('[data-x]').onclick = () => ov.remove(); ov.addEventListener('click', (e) => { if (e.target === ov) ov.remove(); });
    pageReports($('#rpModalBody', ov), { q: {} }, { modal: true });
  }
  function openReportDetail(jobId) {
    const ov = document.createElement('div'); ov.className = 'overlay'; ov.innerHTML = `<div class="modal w" style="max-width:1100px"><div class="modal-h"><h3>รายละเอียดงาน</h3><button class="x" data-x>×</button></div><div class="modal-b" id="rdBody"></div></div>`; document.body.appendChild(ov);
    ov.querySelector('[data-x]').onclick = () => ov.remove(); ov.addEventListener('click', (e) => { if (e.target === ov) ov.remove(); });
    renderJobDetail($('#rdBody', ov), jobId, { tab: 'info', pageMode: false });
  }

  /* ---------- documents ---------- */
  async function pageDocuments(page, r) {
    page.innerHTML = `<div class="page-head"><h1>📁 เอกสาร</h1></div><div class="card card-b mb2"><div class="grid g4"><div class="field"><label>ค้นหา</label><input class="inp" id="dcQ" placeholder="Job / B/L / ชื่อไฟล์ / ลูกค้า"></div><div class="field"><label>ประเภท</label><select class="inp" id="dcT"><option value="">ทั้งหมด</option>${T.FILE_TYPES.map((t) => `<option>${h(t)}</option>`).join('')}</select></div><div class="field"><label>วันที่งาน</label><div class="inline-row"><input type="date" class="inp" id="dcF"><input type="date" class="inp" id="dcTo"></div></div></div></div><div class="card card-b" id="dcList"></div>`;
    let files = [];
    const load = async () => { try { const d = await T.auth('tnj_file_list', { p: { q: $('#dcQ').value.trim(), file_type: $('#dcT').value, date_from: $('#dcF').value, date_to: $('#dcTo').value } }, { silent: true }); files = d.rows; $('#dcList').innerHTML = files.map((f) => `<div class="filebox" data-fid="${f.id}"><div class="fi">${T.fileIcon(f.mime_type, f.file_name)}</div><div class="grow"><div class="b ell">${h(f.file_name)} <a class="xs" href="#/jobs/${f.job_id}?tab=docs">ดูงาน</a></div><div class="xs muted">${h(f.file_type)} · ${h(f.customer_name)} · B/L ${h(f.bl_no)} · ${T.size(f.size_bytes)} · ${h(f.uploaded_by_name || '')} · ${T.fmtDT(f.uploaded_at)}</div></div><div class="flex"><button class="btn btn-sm" data-prev>👁</button><button class="btn btn-sm" data-dl>⬇</button>${T.canEdit() ? '<button class="btn btn-sm btn-r" data-del>🗑</button>' : ''}</div></div>`).join('') || '<div class="empty">ไม่พบเอกสาร</div>'; T.bindFileRows($('#dcList'), files, load); } catch (e) { T.err(e); } };
    ['dcQ', 'dcT', 'dcF', 'dcTo'].forEach((id) => $('#' + id).addEventListener(id === 'dcQ' ? 'input' : 'change', T.debounce(load, 400))); load();
  }

  /* ---------- masters ---------- */
  async function pageMasters(page, kind) {
    await loadMasters(true); const canEdit = T.canEdit(), admin = T.isAdmin();
    const defs = { customers: ['ลูกค้า', ['code:รหัส', 'name:ชื่อลูกค้า*', 'contact:ผู้ติดต่อ', 'phone:เบอร์โทร', 'address:ที่อยู่']], drivers: ['คนขับ', ['driver_code:รหัสคนขับ', 'full_name:ชื่อ-สกุล*', 'phone:เบอร์โทร', 'license_no:เลขใบขับขี่', 'username:ชื่อผู้ใช้ (Login)*', 'password:รหัสผ่าน']], vehicles: ['รถ', ['vehicle_code:รหัสรถ', 'vehicle_name:ชื่อรถ', 'license_plate:ทะเบียนรถ*', 'vehicle_type:ประเภท', 'last_mileage:เลขไมล์ล่าสุด']], locations: ['สถานที่', ['name:ชื่อสถานที่*', 'location_type:ประเภท', 'address:ที่อยู่', 'latitude:ละติจูด', 'longitude:ลองจิจูด', 'contact:ผู้ติดต่อ', 'phone:เบอร์โทร', 'google_maps_url:ลิงก์ Google Maps']] };
    const [title, fields] = defs[kind]; const rows = M[kind]; const inactive = await T.auth('tnj_master_list', { p_kind: kind, p_include_inactive: true }, { silent: true });
    const cols = fields.filter((f) => !f.startsWith('password')); const canAdd = kind === 'drivers' ? admin : canEdit;
    page.innerHTML = `<div class="page-head"><h1>${title}</h1><div class="flex"><label class="check"><input type="checkbox" id="msAll"> แสดงที่ปิดใช้งาน</label>${canAdd ? `<button class="btn btn-p" id="msAdd">+ เพิ่ม${title}</button>` : ''}</div></div><div class="card"><div class="tbl-wrap"><table class="tbl"><thead><tr>${cols.map((f) => `<th>${h(f.split(':')[1].replace('*', ''))}</th>`).join('')}${kind === 'drivers' || kind === 'vehicles' ? '<th>งานปัจจุบัน</th>' : ''}<th>สถานะ</th><th></th></tr></thead><tbody id="msBody"></tbody></table></div></div>`;
    const draw = () => { const list = $('#msAll').checked ? inactive : rows; $('#msBody').innerHTML = list.map((x) => `<tr>${cols.map((f) => { const k = f.split(':')[0]; let v = x[k]; if (k === 'google_maps_url' && v) v = '🔗'; if (k === 'last_mileage') v = T.num(v); return `<td>${h(v == null ? '-' : v)}</td>`; }).join('')}${kind === 'drivers' || kind === 'vehicles' ? `<td>${x.active_job ? `<a href="#/jobs/${x.active_job.id}">ดูงาน</a> ${T.badge(x.active_job.status)}` : '-'}</td>` : ''}<td>${x.is_active ? '<span class="badge green">ใช้งาน</span>' : '<span class="badge gray">ปิด</span>'}</td><td class="nowrap">${kind === 'vehicles' ? `<button class="btn btn-sm" data-vdoc="${x.id}" title="เอกสารประจำรถ">📁</button> ` : ''}${canAdd ? `<button class="btn btn-sm" data-edit="${x.id}">✏️</button>` : ''}</td></tr>`).join('') || `<tr><td colspan="${cols.length + 3}" class="empty">ยังไม่มีข้อมูล</td></tr>`; $$('[data-edit]', page).forEach((b) => b.onclick = () => form(inactive.find((x) => x.id === b.dataset.edit))); $$('[data-vdoc]', page).forEach((b) => b.onclick = () => vehicleDocs(inactive.find((x) => x.id === b.dataset.vdoc))); };
    const form = (x) => { T.modal({ title: (x ? 'แก้ไข' : 'เพิ่ม') + title, size: 's', body: fields.map((f) => { const [k, l] = f.split(':'); if (k === 'location_type') return `<div class="field"><label>${l}</label><select class="inp" name="${k}">${[['PORT', 'ท่าเรือ / ท่ารับตู้'], ['FACTORY', 'โรงงาน'], ['RETURN_YARD', 'ลานคืนตู้'], ['OTHER', 'อื่น ๆ']].map(([v, t]) => `<option value="${v}" ${x && x[k] === v ? 'selected' : ''}>${t}</option>`).join('')}</select></div>`; return `<div class="field"><label>${h(l.replace('*', ''))}${l.endsWith('*') ? ' <span class="req">*</span>' : ''}</label><input class="inp" name="${k}" ${k === 'password' ? 'type="password" autocomplete="new-password" placeholder="' + (x ? 'เว้นว่าง = ไม่เปลี่ยน' : '') + '"' : ''} ${k === 'username' && x ? 'disabled' : ''} value="${h(x && k !== 'password' ? (x[k] == null ? '' : x[k]) : '')}"></div>`; }).join('') + (x ? `<label class="check"><input type="checkbox" name="is_active" ${x.is_active ? 'checked' : ''}> เปิดใช้งาน</label>` : ''),
      foot: `<button class="btn" data-close>ยกเลิก</button><button class="btn btn-p" id="msGo">บันทึก</button>`, onOpen: (el, close) => { $('#msGo', el).onclick = async () => { const p = { id: x ? x.id : null }; $$('[name]', el).forEach((i) => { if (i.type === 'checkbox') p[i.name] = i.checked; else if (!i.disabled && i.value !== '') p[i.name] = i.value.trim(); else if (!i.disabled && i.name !== 'password') p[i.name] = ''; }); try { await T.auth('tnj_master_save', { p_kind: kind, p }); T.toast('บันทึกแล้ว', 'ok'); close(); pageMasters(page, kind); } catch (e) { T.err(e); } }; } }); };
    const add = $('#msAdd'); if (add) add.onclick = () => form(null); $('#msAll').onchange = draw; draw();
  }

  // 📁 เอกสารประจำรถ — ผูกกับ Vehicle ID (ไม่ผูก JOB) · แนบ/เปลี่ยนไฟล์/ลบ = SUPER_ADMIN/ADMIN · ROLE อื่นใน OFFICE ดู/ดาวน์โหลด
  const VD_ACCEPT = '.pdf,.jpg,.jpeg,.png,.doc,.docx,.xls,.xlsx';
  async function vehicleDocs(v) {
    if (!v) return; const admin = T.isAdmin();
    const m = T.modal({ title: `📁 เอกสารประจำรถ — ${v.vehicle_name || ''} (${v.license_plate})`, size: 'w', body: '<div id="vdBody"><div class="empty">กำลังโหลด...</div></div>', foot: `<button class="btn" data-close>ปิด</button>${admin ? '<button class="btn btn-p" id="vdAdd">📎 แนบเอกสาร</button>' : ''}` });
    const el = m.el || document.querySelector('.overlay:last-child'); let d = { rows: [], types: [] };
    const load = async () => {
      try { d = await T.auth('tnj_vfile_list', { p_vehicle_id: v.id }, { silent: true }); } catch (e) { $('#vdBody', el).innerHTML = `<div class="empty">${h(T.parseErr(e).text)}</div>`; return; }
      $('#vdBody', el).innerHTML = d.rows.map((f) => `<div class="filebox vd-row" data-vf="${f.id}"><div class="fi">${T.vfiles.ICON[f.doc_type] || '📄'}</div><div class="grow"><div class="b">${h(f.doc_type)}</div><div class="ell">${h(f.file_name)}</div>${T.vfiles.expHtml(f)}<div class="xs muted">อัปโหลด ${T.fmtDT(f.uploaded_at)} · ${h(f.uploaded_by_name || '')} · ${T.size(f.size_bytes)}${f.note ? ' · ' + h(f.note) : ''}</div></div>
        <div class="flex"><button class="btn btn-sm" data-vprev title="ดู">👁 ดู</button><button class="btn btn-sm" data-vdl title="ดาวน์โหลด">⬇ ดาวน์โหลด</button>${admin ? '<button class="btn btn-sm" data-vrep>🔄 เปลี่ยนไฟล์</button><button class="btn btn-sm btn-r" data-vdel>🗑 ลบ</button>' : ''}</div></div>`).join('') || '<div class="empty">ยังไม่มีเอกสารประจำรถ</div>';
      $$('[data-vf]', el).forEach((row) => { const f = d.rows.find((x) => x.id === row.dataset.vf);
        $('[data-vprev]', row).onclick = () => T.vfiles.preview(f); $('[data-vdl]', row).onclick = () => T.vfiles.download(f);
        const rp = $('[data-vrep]', row); if (rp) rp.onclick = () => upForm(f);
        const dl = $('[data-vdel]', row); if (dl) dl.onclick = async () => { if (!(await T.confirm('ลบเอกสาร', `ลบ ${f.doc_type}: ${f.file_name} ?`, 'ลบ', 'btn-r'))) return; try { T.loading(true); await T.vfiles.del(f.id); T.toast('ลบแล้ว', 'ok'); load(); } catch (e) { T.err(e); } finally { T.loading(false); } }; });
    };
    // แนบใหม่ (หลายไฟล์ได้) / เปลี่ยนไฟล์ (rep = แถวเดิม)
    const upForm = (rep) => { const types = d.types.length ? d.types : ['ประกันรถ', 'พ.ร.บ.', 'กรมธรรม์', 'คู่มือรถ', 'คู่มืออุปกรณ์', 'เอกสารทะเบียนรถ', 'เอกสารตรวจสภาพ', 'เอกสารอื่น ๆ'];
      T.modal({ title: rep ? `เปลี่ยนไฟล์ — ${rep.doc_type}` : '+ แนบเอกสารประจำรถ', size: 's', body: `<div class="field"><label>ประเภทเอกสาร <span class="req">*</span></label><select class="inp" id="vdType">${types.map((t) => `<option ${rep && rep.doc_type === t ? 'selected' : ''}>${h(t)}</option>`).join('')}</select></div>
        <div class="field"><label>ไฟล์ <span class="req">*</span> <span class="xs muted">PDF JPG JPEG PNG Word Excel</span></label><input type="file" class="inp" id="vdFile" accept="${VD_ACCEPT}" ${rep ? '' : 'multiple'}></div>
        <div class="field"><label>วันหมดอายุ (ถ้ามี)</label><input type="date" class="inp" id="vdExp" value="${h(rep && rep.expire_date ? String(rep.expire_date).slice(0, 10) : '')}"></div>
        <div class="field"><label>หมายเหตุ</label><input class="inp" id="vdNote" value="${h(rep && rep.note ? rep.note : '')}"></div>`,
        foot: `<button class="btn" data-close>ยกเลิก</button><button class="btn btn-p" id="vdGo">💾 บันทึก</button>`,
        onOpen: (el2, close) => { $('#vdGo', el2).onclick = async () => { const fs = Array.from($('#vdFile', el2).files || []); if (!fs.length) return T.toast('กรุณาเลือกไฟล์', 'warn');
          const bad = fs.find((f) => !/\.(pdf|jpe?g|png|docx?|xlsx?)$/i.test(f.name)); if (bad) return T.toast('รองรับเฉพาะ PDF JPG JPEG PNG Word Excel', 'warn');
          try { T.loading(true); for (const f of fs) await T.vfiles.upload(v.id, f, $('#vdType', el2).value, $('#vdExp', el2).value || null, $('#vdNote', el2).value.trim() || null, rep ? rep.id : null); T.toast(rep ? 'เปลี่ยนไฟล์แล้ว' : `แนบเอกสารแล้ว ${fs.length} ไฟล์`, 'ok'); close(); load(); } catch (e) { T.err(e); } finally { T.loading(false); } }; } }); };
    const add = $('#vdAdd', el); if (add) add.onclick = () => upForm(null);
    load();
  }

  /* ---------- 💰 วางบิลลูกค้า (RUN-31 · SUPER_ADMIN / ADMIN) — INVOICE / ใบวางบิล / รายงานการวางบิล · แยกจาก ACCOUNTING ---------- */
  const NJ_LOGO = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEwAAAA/CAYAAABKIS5EAAAcf0lEQVR42u2c6XMd15nef2fp7a64AAECBAhwF1fLlLVQsjXyIsuOx/Z4kswkNVOVytf8O/mUL6lKqpKqTJIZZyLvlmxZsnZRJEWK+woSIPbl7r2cc/KhGyBISR55JI80FXdV1723b3efe55+l+ddzhXOOcdntTkLtniVgAAnwFAcLk4T5F8rQLjiCwsICUpiPsFPUB//VCGEQPKZbh8cXmwB6MPef9ab5vOwCXlPnAAl8o/qASBxW3bxeXnEnwVYW19dDp5wMpcqJws13ABVFmBJkPKffPLiM7VhbDFUG1LjuE/aPqCv3C9d7hNK2u9xuRBCfPYq6baAINxHgCnun+HGNfYzUBH9WQtXyj17JcQWu+U+CBQCTGHfzH0Owf6TKeZnCpjdsm+4eCc+Qk0KydoAyxRTtdjfhxp8cgn7pCZMiN/fiBhj8usKo+0eBE5AHCdoqVBKbfKKrADqg2bugxJmrCHLMgI/wOFI0xTnHFprlFSb0vUPzf/B+QlrrftDAmatxVqLECKf/NZJATEGicLiMFlCpINNVQOwxoF0IOQmsPe4q0FnGbIwfhuTl1JugmJdDqYUH1Q96yxS+J8voy+EQAiBcw7n3H0AC2uJpMJikUgyrRDObtIGi0UoQeYMyuU2ziuOO+tIkj5+GNz/ELIMrNuCuEM+SD82fsvv6SY/FQn7fSTQWrspARuTwZj7qbwxoHPpiNME3/MfIK6FN3BbrhEfFnXlkq20vu+YMXkgpZRCSFnIsvz8SNj9D9aRZRme5+WgOZfrWD8Bz8utfpoW7lLgSYlJE7RSRZBpISviT+UVQBsMBudcDkIBkJACtUns2DymhdqY/ueT6cdx/LslLHOwvA7tTgGGy0GzFilAF9K2KVlC5XtagCcVyvdRSmGtxWVZcS4gJS7L7j8mxCZYWZpuqudH7Z86rfg4XnbrOZ7nAdDv90kWlulfus7S9G3Gd09RP/6Fe1KmJbbXRZZKECeYZhvXjdEZYAWY3PS70QGyso8XBCitcVmGSVOklAitEUIQxzFpcSwIApTn3Q8U7mOYlPwcvZVdf1iYIdwDrHvDhW8SS4UTtiCP9r57OSTSD7Ai/0o4iXQSsgxWVuhdv8XP/+N/pr20xJFnv8IzO0ZgrAHOQCdFrq3B6dOs3prm1rVrrC0tI50k1B6+kXScZe8zT1GZHMOb2g2NBkJLUuEwCkIESii8bky6sIJJMmylimrUoVLC8yIwW0yguPf7rbAfQVyN2bQZophkjodDmAIVC1iTqwv2nv5LgVAKhEQ4A6JgSkIAigxJSq49JQm+VNDsgCcJ11c5+/c/wr10ih31OjtUANqCbUNzDd67SOeXL9F+9zRydYWovUy/12HVpqwCoSyhwzLvvfgj9j5xgsq3/xROnIDxUawX0kaSYGmkBmk8pv/mZ5x69Q2e/cGfs/1738n9RiRyjDZtv2KDGkuRz49Nr70BmCsAsAUAAiwud+sSpHUIsUX/Nz2UyzV6q111dvMpGSQGRwwouUVKpYKkj7twntbpkzzsS3TcZ0+3A+tNuHKDd158AfX+ZRozS5Rm53CddXSWUQkgqEe4oEQaQ9xsU+kkLP3mVfy+YKdXhoE6YkCTEBMAtHrwytvc+MmvWLt0nfWjD7N9YYGsNEqqfHxbhGObybfijbxPrTZ1R6PTLcGaApfLWCocmZCYIqNp9b2YTxbGr7gi50jufpOYochQBfTF+MbmEjhzm7un3qV55X0m04yp+iBq+jr8l//B7LlztK5cRnb7rPY6SGPQpQreaJXKxA4m9j1EbXiCXt/RvTvHwplTXLlynpvLv+Gp8X3sPHKQsORTURkDGXD9Dgu/fpXe5avs3NZg254dsKOC3ebTFvm8PJnPQ28ioZBkSO5lWMWGDTMiQwqBcIX4OQ1ConBkQmyy63RLCKO3pIxtIXgSCdaCU1gpsUJi8qNYwCQW7TLoNOH9s6ydO8tA3ESmHWSvD6ffwrZTWjNzNLwAObqN9YEG2w/tpz45xsiu3YiJSdi5B4Z3EBgYWFwk/Zv/iqcsnWZKL+5Dt4OIExok0E5oPf9TrvzsBbxmk8MnjjO4aztE0BUpa6T4soQp5pRumZcufrnbNFK5XupYWAQQCIUUBdexDonEL0Ro44YO0A48m5sbVTyhe6KrwEmsk2RCbYqxsRbfpWBSWJilffJNkosX2I6hVHEsrK5TXWtRCocZkSUW/RCxew/Djx1j7OnHYWochndAEAEeaC9XnbGIavl7HDyxh2C2x+69+6EWwcoi3dvTiCvTXH/+5yTXrzE5uI19h/bDUBlHigAqRJtB/GbNYHN3xfH8oW94ep2RE7wMgUYUcVlu06RzYDO0UFgncG6LI3F5qkXqrRousUiMLUh5kRwVaYIQFvptOHuG+ZPvomZuU3EZ1nfomqTf9ljrdKC+g+2PHqf+g2/CM4/BxDB4GjIBqQMbg0ihFEItZHDoGINH98NcDK0U5pdJr1zk9Ou/ZeHkWaLLM4yNNPjCc1+FZ0/AQ7sRA1U8fMJC0TbUURWOUhiHdLlA5NGAxRUUQksCQJABFoEnc0KpRG7EAydwJn8OxoETuTMwxUheYRKdVTgnsQV5d4UzUAICm0LahwtnmXnx57Qvn2ckS4kcLBuojozT8TWLqWLbiSeo//VfwjdPwEAIMqN39TrpxRvUELB9BEZqoAMQHqy0YKUHN1fh6ixcusyd8++xfvUC64tzlAeH2fG1R+HPvwrH98Bghbb06aUW0owBpfG2Ui1T8DxUHvTLXIA2HJ/WJsLK3FNaHAkWKXMKoZxFCJXD7ixKCFAGoxWJyMVWULBztyWLUPAuDwiFwzcG1taIz5zi6uuvUVlcYaQS4BJLW5aZXU9JShXGn3ma8b/6S3jqMWgExCrDLTU5+dLLzPz4RcYQPHxoH7XJYZYqji4Or6+x0yuoS7cx1+/Quz1LZ32F4YpieHKcyadPsO3PvgVPHYeoRD+xqDBkm84ZAb0HYh67NV0u8skIe8+GhQ6clfQAKwWpM0hrqMhCn+L+vbslffBAegEpln7aJ7Q+qFJRYxTIIE9ciRQqAWTLyxBqzNtvcuYXv6DSj6kBrdWYWtnD9aGFY8/TX2L83/81PP4wlDXr0uK6MQPCJ5hbY/3ds6TzC+h3z1AdLNMrOZwXkDYFfgLN6Wkq/YQ95SqeSUBV2HXiEfir78PxI1ALSKwHbUnUy00hyYY+ZgUHE2AzMBn4Puii8CLkPaaPydXL9/NXl1qqWudZg2YThIbU5J+xoFJE3KJWL1PTGloZeAYsOCGwVhW2wCJ7Gb7vweWLzLz2Bv1r19kexwxGPtolrPVTVm3C/j95itE/ew6OTEJVsOJbIKBarkB/nQO79qG+dILeufO4lSWWF6cx0iJLEX3jUW7U8Ubr1MOAklWs3VjNjUwQwK5xqJVoO4HyKkTVCLqFNKVAFTIT5xTJj8CXQJhHI9bm9nMjEgN05iBJoOTnni+IDbT7ML9I99R7MDePanbxrUP4GqshDTXB1ATs3wsDQ1D1IfRQOFKTO4LQB7p96Pcwb77F/JvvIOcW8XEE2sOohKaFbLTC6Dcfga8dgyHJCk06lAhzhgdRSP2Jx3kkqrD+9ilmTr1Hc/oOpUyg62XSnYMEe7YRjJUZK5cIp+foPd+kv9qm46BsFKSSFIHWwSZ57PuQRiBUn0z2QCgCKRB4uU1W4BAFk7wXImodQBL3IItyVKdv0710hYVz73P1tddp3bxNEMfoLPccTkuiWp3t4xOUpsYZf+YrcGAX7N0LpYgk7eGhcnJmErhwnrk33kTductwBgHQd4auhU61xI5nHocTR2E4opc2afkVFB4OSJzBUwomxmFwmPrOndQPH4XFJjg/pxCTZRgvw0jxlE5eQp89z/ryZRaX25RvL8DELkpRtbDPkhXbI/MiAqBCTEXl1tiQ0XV94sSi/RBflMiK2tRGVldb0Sfy+pCkMDPP7I9/xrkXXqQzPYNZX0cDfikEX9FtdpBdgR9LFmYuMPvqu6gLl5j4xlc4/uffx9u3C0eGwORqvDBL64VfcvfNt6ksrTAEKE/TtYIlKekND3Loua/C/l1QiminHtqr4RGhESghSW0PLwzA13D4AOzek5Nr64EwEKQQ9kD3cunZMYE3MEYvu8bSfJOpxR7CRSg8OiR0haFbzUjoIDFEaQ96CUIqtOdTK2JfZwFlsEjclqSCTtNFAu3BrTmWf/Ey5374Q26+/Q4jAwMcP36MoX1TlMdGMKUSnW4PL9a5nbg+j7tylV+fPocYH+Hw+jqepyh5Co8MlpeIz57m4iu/Jbl1iwmrCACnPUQU0tMSb/c+5N4DUBkEVaOkfAQeFoW05CqiQsgsFoct+ah6dTOxYLI8jxjHmqSfUo0CUDV0aZCMiGYzI15NCWOJDiwiadOIymzD0WzNIO7Ow41lWGvjlEaMDMP4BN62QdACpM0zSdxrZdB+tgaZovnWq5z8P3+LuXmdRyfHOfjIw5S+/Qw8fhBG63gDlcKuRBB7bLu5zFeu3sb+z79l4uABKvU6YJFYTNpj+folzv78pyRXr3CkWmd0ZAxmZ1mOY+JA4A1v5+CXvwbD++maQQI7gCchiXO1rVK4fE9C5pBaILWiCzRxdCQ4X7AdKOsKQQzEAmwV36thdIVuJumudwnXepAljHQ7CNmDs+cYeOcMbmaO9dkF+r2ElpbI7SNU9u5m4MhB/KOHYecE0suLWxvpHi2kgVaHxTdPc+v1dzkwuYtHvvVNeOpReOI4DEZQEqxoR0xImYAoUHh7x2BogD8ZGczd8egwWIuaX4PmOr13LnL+Zy+xs9dl9PAROHwEXn+LtYvXWI37uKFJak8+Bdv34WWSbg9SD/oWBqKcQGZJH52pXPW0X1AhS9/FpEJTwaOfQkmADcvILAEnEU6iEQhhSD0LoQFfIVb6cOEGzf/2tyz84jfoVgcR+rQVrCjDqgBTrbDj4WN86bvfRT/3DOwYBqXvBd8IB9dvc+X5V9lVGmf7N56Fv/oL2L87j90yQJTRSGJiXGIR2icuS4T28OtV6HSg5IGVcLvF0v/6EXef/yl7mpqsUcX/D/8OWuvcOvc23aE6c+trfP25r8LwEKxZvLIm0dD2LW1iWmQ0lGBwSEMM2IIjZYKSgCkZYS3EvQRpfKjBgk4Y1n2UbRN31lHdNSpBFTWhoLoGQtN9/02W/9Pfk716htFMkOAwLkVEgraMMasrNJKQ7LUVLi7d5Whg4M++jgsbm9lVzUKbS799B7vQZmLqIUaeeAz27yIeGAAREMQCWoZWlKGDiKh40B0XA4bByAOvlIcU12cwP/4NMz9+meTWHNVGlYN/8TXYvxNOLnMrjlFSUpuYorRnNwwNgl8EV2mfKDBEWCISKlmW86U7y5AU4bHnQagQvkZ5HqUgyJNtViNlipMx2ISSsNSdI8oSfGFybnVnnnNvvUX7vfepdtcQtSHScpWsHhFNDfHQnlH2NFuIq7MsXLtD5+J1bv/qN+z88jHEYOVe8M3dPpdfPkUYVpj80heoPfkoDNZwxhJaB4mAxKB8gyAXuMQkKJdSDTzotaDZhukVkl+f5PL/fp6b75+msns7U88+wsi//RbUQ1bnFllZbFNJFBNHHoKpAxCFoLukzlL2LVVrIOvBtetw6jLp9BwL529g+ymZ8pCVCF0NqW6rUds5Crv2wM4D4A0wEsWQpdDrEXb7hP2UaD2mtubgdpfbL5/htV+9TSXLOHz8i/DwAdxAlclHHkVUI0oT2+HuIvz0NdLOK6zduMXldy4xdGue0q4dm0kHzUqXpel5jo6MUNs5AY0a4MiSGGscMvFAC6KST5uEThLjpRmVwENmGSwuwtkL3Hn5FDO/PUPn2lVqw4OMf/sJ9v3rZ+DATrg2zeqtJXRH4vwqA/sOwugEBJqWSlBK4AkLrTacOUfz5y9y55W36NycoSI8ut0+HZuSepJEZ8hIMbpzjIG9+xk58Q2ivXtgogZKwc3bxIsLWJvkBYyBYehaZqbn6eqAY9/+Bo9+42v4j+zDDdYQY/uw3T54CnZ0YcYydrPJ2lKfpcU27flVSu10s61B0+3RTBNaNqG5tkptcQm2lYhCTWe1RTkG2ahh8bD0CbSl5vnQT2FuDl4/yZ0Xfs3Jl98iXeuyb+8kO59+BP9fPgGP7YdyCCsdwrmYbVmFeHgb0f4DsH2EdqlEm4QGQKsJb73Hyt/9hOlfvUw6PUNoHTEOJyEKPUIknX6X9nqHO8uzzN+8yfX3pxnZt5+9D+0irFbgwjXWb99E1gPKB8ZgZAAqIdHUBIe+83UOf+lJ/MP7iXfW6MsyLWcxzjDllcAHSnUIBxAEZHEPmUlI85pHDpgfsn1whPZ7syycv0z03iW8yVFUWSMCQ+pJgpIFYgawVA3QjeHGDOa3r3Hj+R9x89w5ltdX2HnwEMe+/XXUt56ExyZy5p1aWOoh7jbxU0W30cDbPQFRSB9Njz6DeLCe0DtznZuvnqZ1ZYaBcsjg2DCmHqEaFUqNBjryiPsdlhfvMj8/y/p6m/nTZ2hfu0l2cpCJWh25vEY8v0B9fJjhPWMQKmjUePiZp3kYkSciXQI4Ahy+cISRn/OZmTtw6QLz1y6y0m0zuGuMcq0BOtws/GjqDR4/cIjZN6bRF++w+tNXGGlU4MtHMLKHK5fJ6BAApW4XbnXhwgz8+m2WX3+D5bPvEVU9Hvryk+x/7k9Qz3wZDu7EhORxWDODmRbJ7Epepp/chr9/AiOLpF2mCHQA830Wrs6zOtelNDjGjseOMnhsH+rZp2CwAp4PcUJ1fZ1t8wvUL11k/tJVdtxeILs1i7x8h1TN4mcZJdPHYuh0mlRWF2F9CPwSBFXox7C2RhBp8OI8w7zegtlZmi+9ysor73Jn+jJJ2WPPo0eIdoxCWC6oP2jqETsf2sea/xJ6pcX8L1/HDzUDKqM+NQhjNvdkcQo3FuGlsyS/eIvbb5xhYekOUWmI7Q8fYfRfPUf49cdhbAhkwpqJGTISVhNYiYnbXdKSR7R3FL1vDJSgbDJCXc6l8O4yM1dvsdZqs+sLRxj+3p/CN56AAQ2DtTzF0kvzvEzmGH1yjdFLl+DkuzRffp3OO+cot/sEaGI0S80W7avXkC++THThOs5qQl3Cs0XtolaFfhfiDqwtc/36ZS6ePoNc7ZEKQzAyTv3QBGxrQOAX2RrQ7BnEe3Qfu5/6IrMv/ZZw1qf99y/TOn+R+rG9qLE6shziMsPalWlW3zxP98ZdQitojE8RHTnK1A+eg+88CdsqedU6DBlSFvo9aLW5/tIrxGVNpyzYcXAcXBd6Ck96yHgNZACmT2ZiokaZ7Yd2w0OTMFSCus+iNDipqVUbhElx39IAPPIETExQW2uy9P4VsvUOdV8hvRAXZ6Szy5z67z9EhxWqqkroJCq16CxBW4NUltXOIrIW0goc7eYq7X7M6IFDPP69f8HAN0/A2GCR1ipU0pRD1NFdNL71BEm7S3x1mubcLPHcHeJr0yxnPUxJ0ROWbrcPvYRatcrQ3r3U9x5g6Ls/gC8chtEhjLak9PCNQ4oM+gJuzdFqtekLg62GqIoHYUHpbYqKOxBaiCwySOnYFs14lYpMi7KUoeGVMQQ4Y/PcTKUG3TT30LNLJIljTWoS7dAT2xmaHKWbtJifnSWOLWathex1yAx4zuBjURiQlr7p0cl69AY8KlPj7D90kD2PP0b9sSfhwNS9ysgGD7uJZHTHGOUfPEml7NF74Q2ab5zCLNzFm12ghqLrQa8skY0y4ZF9jB4/zMQTj+A/dBR2PQxBQKyhjUNphxUWT0g8ncHCEutJjJKCkZFRhquN/BcowHQhSECl0IBwWNJljetXT7PjrSnwEhgbQ4+MoqWBdpKXqfwIZucwp8/w/t/9hIUL77PaajNxdD9j338WHjvG7qRNdPU6ndkV3HIfFtvQ6uBsgiQlIyHBsmt8L03pSBoBtQOTTB0/BgcfgoFBUGHe+IK7Z/RXSChRpXxwP2UvRI00KD+0C317nnoC0jhi6WhWFMn2Gt6enVQP7sbfN5l7HO2RGFhNHXgCqUMyDMYZPOkx12pyt9ujZA2Tk1MMDY2BVThrEJ4ErfO82YDP9i/sZfrSWa7cuYr40fMcmr7N4BNPwY5JKNehUxjpNGP52hVunDzL1TdPkXY6DB08wLF/8x343ldhrAbdFqPHD4MtwVofFpq5cU/aOf2WcV4rGt3PWFCCuoZGBPVS7t1dUWfVRel6IzQaT+oEvkeMIti7j3B4iPDJL0K/D70+RGWCzDAsNJQiGBjIjaDSeW6lWGgQqbwdxRRVbxBUlaTpe3QbFUQQMXzoMAxPAAHr2hIqTegE9DtQqbDzy4+xvrzE2//3p1w9fxE332Tk7atE1QFkpUZXCdaSmOXWKgtL8zQXWkxF4wx/8RB7vnuCyp9+BfYOk8mMXqmOL8cJ8HNgYiCOIeuDzCAQoCNoKfAq4DtQBmSGcxah/NzBWJnvGwnEYd2g242xgcYohyo3oFbHkZFhsDZDpgavL4Ag5yROkyaGnkmp1gKKLHgBVv7qCR8CydTjj7CyvAzNHuHTj8PgNhAexoHZqKEnPShpOHSUXc0uszOLLP7mXZqLbUrLd+lk86ShT1byWSWlZWMqJc32/bvZtfuL7H/6K8jnvgjjFTokZEQEMsChWUMg8ZGBhwgM1vRxLsPTEoXGG4xwmcOlfaxzOKUQXoDAQ6BzWy/vFXJF1zjXb1kaSubFoWYbSgJXk8zTQZKncutOQ1IgrsB4eZiZ2gwtwLdFiVwItCzqVSYBkxLPzrLUXmf86DEwCuf79JI876UyIM2wYYzUKW7uDnOvvcP6C29iL0zTu3AH1c9IfY2phsRVjTdYYmxylOrevWz71vfh4D5oSPpYukmTig3wsyDPF0URTkFP5jUPsiIXKDLAUfK9PIvf6yGcQejcTKR4ZEYQ3GsXEVoKRDNxznUdtbDo624lEFhcQzNHjx6WEI9RAmSq8nMctDVkCgQpJSXxXAHYZh95huu2EaGCyKeZdAn8KstLazRq2wgUEIPs54KbhWBljE+WRxKnLuNOnmfx1CVKKFwQQNXH21Yl3DkMe6Zgcgc0BklcyoqXEvglqih0bKArQZc2V0q0BRgFgc7DQle006ZZii8d4WbDicw7trW6fwmiKwDrp85JwLuvcc6QKkOiQJAvkvKdRBZNcU5AVgxqTVr0IAiEyzv2pChaooohbVEPtYK8oc5JhMvPz9PlDiMtTmQIa/BSA0mWtwa0e7nBVfnaSHxVtBDJPI0cRFgtSVXOxJUFbWUxdN4xsWGGPrjUpujqFjbvhRMWXN6774o2d6U2++WElhKRZKnb2h6+0WK5tef9d/bhZ+b+VvIt9/k4LZ0b9984b+vYm3ajuJ8QIm/F3HL/ja7oT6PL+8FxN7qtCzkSSspP3uP6IFgbA37cFSIf9ZAeBP4f01v7ccff+mA2fvuD9xef9lqjByf3oHT8rpUizjmMMfev5FDqvgURHyYBG63mnyZo/9AKF/1pA/X7AvZhbd4Pft6qkn9oSdsq8X9QwLYOsPX9PwSYlPI+Ndh4v3Hd5kKuB+yjEOJT1YwHVfHDpO5TV8kHFwN83Ke/sXDro6TswybzoNP4NCXsd2nHH2zpzD9GVbaCvmHbfN//0Pv9IVdef5R05RX3Tzjy5+GvEf6J1kkJKeXn4F8F/plsG+r5R8A+b6vZ/gjY/+eb/qR2+zP8V5c/bv8ctv8HvKmdB8ZcgbwAAAAASUVORK5CYII='; // โลโก้สีแดงเดิม (ค่าเริ่มต้น เมื่อยังไม่อัปโหลดโลโก้ในข้อมูลบริษัท)
  const BL_TYPES = [['TRANSPORT', 'ค่าขนส่ง'], ['SERVICE', 'ค่าบริการ'], ['ADVANCE', 'Advance']];
  const BL_ST = { DRAFT: ['ร่าง', 'amber'], POSTED: ['POST แล้ว', 'green'], CANCELLED: ['ยกเลิก', 'red'], ACTIVE: ['ใช้งาน', 'green'] };
  const blBadge = (s) => { const x = BL_ST[s] || [s, 'gray']; return `<span class="badge ${x[1]}">${h(x[0])}</span>`; };
  const blR2 = (v) => Math.round((Number(v) || 0) * 100) / 100; const blF = (v) => flFmt(v, 2);
  const blAddDays = (d, n) => { const t = new Date(String(d).slice(0, 10) + 'T00:00:00Z'); t.setUTCDate(t.getUTCDate() + (Number(n) || 0)); return t.toISOString().slice(0, 10); };
  const blMonthStart = () => flBkkToday().slice(0, 8) + '01';
  const blMissing = (e) => /PGRST202|Could not find the function/.test(String((e && e.message) || e));
  const blErr = (e) => (blMissing(e) ? T.toast('ต้องติดตั้ง SQL RUN-31 ก่อนใช้งาน 💰 วางบิลลูกค้า', 'err', 6000) : T.err(e));
  // ยอดเงิน (สูตรเดียวกับ Server tnj_inv_recalc): ไม่มี VAT · WHT = อัตรา × รายการที่ติ๊กฐาน WHT (Advance ไม่เป็นฐาน) · สุทธิ = รวม − WHT
  function blCalc(items, rate) { let s = 0, a = 0, b = 0; (items || []).forEach((x) => { const v = blR2(x.amount); if (x.item_type === 'ADVANCE') a += v; else { s += v; if (x.wht_base) b += v; } });
    const w = blR2(b * (Number(rate) || 0) / 100); return { service: blR2(s), advance: blR2(a), subtotal: blR2(s + a), wht_base: blR2(b), wht: w, grand: blR2(s + a - w) }; }
  // ---- เอกสาร A4 (INVOICE / ใบวางบิล) — HTML พิมพ์ / บันทึก PDF จาก Browser ----
  const blDocCss = `@page{size:A4;margin:9mm}*{box-sizing:border-box}body{margin:0;font-family:'Sarabun','Tahoma',sans-serif;color:#0F2B4C;font-size:11.5px;-webkit-print-color-adjust:exact;print-color-adjust:exact}
    .doc{width:192mm;margin:0 auto;position:relative}.hd{display:flex;align-items:flex-start;gap:12px;border-bottom:2px solid #0F2B4C;padding-bottom:8px}.hd img{width:66px;height:auto}.co{flex:1}.co b{font-size:16px;letter-spacing:.2px}.co div{font-size:10.5px;color:#334155;line-height:1.45}
    .tt{text-align:right}.tt h1{margin:0;font-size:19px;color:#0F2B4C;border-bottom:3px solid #D93B3B;padding-bottom:3px;white-space:nowrap}.row{display:flex;gap:10px;margin-top:10px}.box{border:1px solid #C9D6EA;border-radius:8px;padding:8px 10px;flex:1;position:relative}
    .lb{position:absolute;top:-9px;left:10px;background:#0F2B4C;color:#fff;font-size:9.5px;font-weight:700;padding:2px 9px;border-radius:5px}.kv{display:grid;grid-template-columns:auto 1fr;gap:3px 10px;margin-top:4px}.kv .k{color:#475569;font-weight:700;font-size:10.5px}.kv .v{font-size:11.5px}
    .num{color:#D93B3B;font-weight:800}.mini{display:grid;grid-template-columns:auto 1fr auto 1fr;gap:3px 10px;border:1px solid #C9D6EA;border-radius:8px;padding:6px 10px;margin-top:10px}.mini .k{font-weight:700;font-size:10.5px;white-space:nowrap}.mini .wrap{overflow-wrap:anywhere}.rm.iv-rmk{overflow-wrap:anywhere}.row.inv .box.cu{flex:1.62;min-width:0}.row.inv .box.dt{flex:.78;min-width:0}.row.inv .kv{gap:3px 6px}.row.inv .v{min-width:0;overflow-wrap:anywhere}.row.inv .v.cn{font-size:11px;font-weight:700}.mini.mini2{grid-template-columns:minmax(0,65fr) minmax(0,35fr);gap:5px 14px;padding:6px 12px}.mini2 .mc{min-width:0;display:flex;align-items:baseline;gap:6px}.mini2 .mc>div:last-child{flex:1;min-width:0}.mini2 .wrap.sm{font-size:10px}.sig>div.pay{text-align:left;background:#fff;line-height:1.55;font-family:inherit,'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji'}.sig .pay b.pay-h{display:block;color:#15803D;font-size:11.5px;margin-bottom:3px}.sig .pay b{display:inline;color:#0F172A;margin:0}.sig .pay .pay-l{color:#94A3B8;letter-spacing:-1px;line-height:1.1}.it .sub{font-size:9px;color:#5B6B82;margin-top:1px}
    table.it{width:100%;border-collapse:collapse;margin-top:10px}table.it th{background:#0F2B4C;color:#fff;font-size:10.5px;padding:6px 7px;text-align:left}table.it td{border:1px solid #DCE5F2;padding:5px 7px;height:24px;vertical-align:top}
    table.it .r{text-align:right;font-variant-numeric:tabular-nums}table.it .c{text-align:center}table.it tr.tot td{background:#EAF2FF;font-weight:800}thead{display:table-header-group}tr{page-break-inside:avoid}
    .ft{display:flex;gap:10px;margin-top:10px;page-break-inside:avoid}.rm{flex:1.25;border:1px solid #C9D6EA;border-radius:8px;padding:8px 10px;min-height:70px;white-space:pre-wrap}.sum{flex:1;border:1px solid #C9D6EA;border-radius:8px;overflow:hidden}
    .sum div{display:flex;justify-content:space-between;padding:6px 10px;border-bottom:1px solid #E5ECF6}.sum .g{background:#0F2B4C;color:#fff;font-weight:800;font-size:14px;border:0}.sig{display:flex;gap:10px;margin-top:12px;page-break-inside:avoid}
    .sig>div{flex:1;border:1px solid #C9D6EA;border-radius:8px;padding:8px 10px;text-align:center;min-height:88px;font-size:10.5px}.sig b{display:block;color:#1E3A8A;margin-bottom:6px}.line{border-top:1px dotted #64748B;margin:26px 10px 4px}
    .bar{height:6px;margin-top:12px;background:linear-gradient(90deg,#1E3A8A 0 78%,#D93B3B 78% 100%);border-radius:3px}.wm{position:fixed;top:38%;left:0;right:0;text-align:center;font-size:110px;font-weight:900;color:rgba(217,59,59,.13);transform:rotate(-24deg);pointer-events:none}`;
  const blCoHtml = (co, title) => `<div class="hd"><img src="${co.logo_data || NJ_LOGO}" alt=""><div class="co"><b>${h(co.company_name || 'ยังไม่ได้ตั้งค่าข้อมูลบริษัท')}</b>${co.company_name_th ? `<div>${h(co.company_name_th)}</div>` : ''}<div>${h(co.address || '')}</div>
    <div>${[co.phone ? 'Tel. ' + co.phone : '', co.fax ? 'Fax. ' + co.fax : '', co.tax_id ? 'Tax ID ' + co.tax_id + (co.branch ? ' (' + (co.branch === '00000' ? 'สำนักงานใหญ่' : 'สาขา ' + co.branch) + ')' : '') : ''].filter(Boolean).map(h).join(' | ')}</div></div><div class="tt"><h1>${title}</h1></div></div>`;
  const blCustBox = (d, lb, cls) => `<div class="box${cls ? ' ' + cls : ''}"><span class="lb">${lb || 'CUSTOMER'}</span><div class="kv"><div class="k">Customer Name :</div><div class="v${cls ? ' cn' : ''}">${h(d.customer_name || '-')}</div><div class="k">Tax ID :</div><div class="v">${h(d.customer_tax_id || '-')}&nbsp;&nbsp;<b>Branch :</b> ${h(d.customer_branch || '-')}</div><div class="k">Address :</div><div class="v">${h(d.customer_address || '-')}</div></div></div>`;
  // RUN-39: Service ก่อน Receipt (คงลำดับภายในประเภท) · Quantity แสดงตามที่บันทึก (ไม่คูณ AMOUNT)
  const blSortSR = (items) => [...items.filter((x) => x.item_type !== 'ADVANCE'), ...items.filter((x) => x.item_type === 'ADVANCE')];
  const blQty = (v) => { const n = Number(v); return Number.isFinite(n) ? n.toLocaleString('en-US', { maximumFractionDigits: 2 }) : String(v); };
  // ข้อมูล JOB สำหรับเอกสาร: B/L, BOOKING / Billing Customer Name (ลูกค้า JOB) / Quantity (จำนวนตู้ที่วางบิล) / Number of Containers — ค่าที่บันทึกใน INVOICE (job_info) ก่อน แล้วจึงใช้ข้อมูลจาก JOB
  const blJobFacts = (inv) => { const ji = inv.job_info || {}; const links = inv.links || []; const uq = (a) => [...new Set(a.map((x) => String(x || '').trim()).filter(Boolean))];
    const jids = uq(links.map((l) => l.job_id)); const g = (jid, k, d) => (ji[jid] && ji[jid][k] != null && String(ji[jid][k]).trim() !== '' ? ji[jid][k] : d);
    return { bl: uq(jids.map((jid) => g(jid, 'bl_no', (links.find((l) => l.job_id === jid) || {}).bl_no))).join(', '), cust: uq(jids.map((jid) => g(jid, 'customer_name', ''))).join(', '),
      qty: links.length, cts: uq(links.map((l) => g(l.job_id, 'ct_' + (l.container_id || 'c1'), l.container_no))).join(', '), mode: uq(jids.map((jid) => g(jid, 'job_mode', ''))).join(', ') }; };
  const blCtQ = (n) => (n ? `${n} Containers` : 'N/A'); // local178: จำนวนตู้ + "Containers" เสมอ
  // local181: ราคาต่อหน่วย (Service / Advance) · รายการเดิมไม่มีราคาต่อหน่วย = AMOUNT ÷ Quantity (AMOUNT เป็นยอดรวมอยู่แล้ว · ไม่คูณซ้ำ)
  const blUnit = (x) => { if (x.unit_price !== '' && x.unit_price != null && Number.isFinite(Number(x.unit_price))) return Number(x.unit_price); if (x.item_type === 'ADVANCE') return Number(x.amount); const q = Number(x.quantity); return x.quantity !== '' && x.quantity != null && q > 0 ? Number(x.amount) / q : Number(x.amount); };
  const blQtyOf = (x) => (x.item_type === 'ADVANCE' || x.quantity == null || x.quantity === '' ? '' : blQty(x.quantity)); // local184: Quantity ว่าง = ช่องว่างจริง · ADVANCE ไม่ใช้ Quantity
  const blRemark = (inv, jx) => `Containers : ${jx.cts || 'N/A'}${String(inv.remark || '').trim() ? '\n' + inv.remark : ''}`; // Remarks: ข้อมูลตู้ (สร้างตอนแสดงผล · ไม่บันทึกทับหมายเหตุเดิม) + หมายเหตุผู้ใช้
  const blRemarkHtml = (inv, jx) => `<b>Containers :</b> ${h(jx.cts || 'N/A')}${String(inv.remark || '').trim() ? '\n' + h(inv.remark) : ''}`; // local181: Remarks = Containers : เบอร์ตู้ทั้งหมด + หมายเหตุผู้ใช้ (ไม่แก้ช่องกรอก) // local180: หัวข้อตัวหนา (ข้อมูลเดียวกับ blRemark)
  // local181: 💚 ช่องทางการชำระเงิน — ข้อมูลบัญชีถาวร (ไม่เปลี่ยนตามลูกค้า / JOB / สถานะ)
  const BL_PAY_HTML = '<b class="pay-h">💚 ช่องทางการชำระเงิน</b><div>🏦 <b>ธนาคาร:</b> กสิกรไทย (KASIKORNBANK)</div><div>🏢 <b>ชื่อบัญชี:</b> บริษัท เอ็น.เจ.ทรานสปอร์ต จำกัด</div><div>💳 <b>เลขที่บัญชี:</b> 123-1-86822-0</div><div>📍 <b>สาขา:</b> แหลมฉบัง</div><div class="pay-l">━━━━━━━━━━━━━━━━</div><div>✅ <b>กรุณาตรวจสอบชื่อบัญชีก่อนโอนเงิน</b></div>';
  function blInvDoc(inv, co, draft) {
    const items = blSortSR(inv.items || []); const tc = blCalc(items, inv.wht_rate); const jx = blJobFacts(inv); const jobs = [...new Set((inv.links || []).map((l) => (inv.job_info && inv.job_info[l.job_id] && inv.job_info[l.job_id].job_no) || l.job_no).filter(Boolean))]; // RUN-38: JOB No. ที่แก้ใน INVOICE · RUN-39: Service ก่อน Receipt · ข้อมูล JOB ตามที่บันทึกใน INVOICE
    const rows = items.map((x, i) => `<tr><td class="c">${i + 1}</td><td>${h(x.description)}</td><td class="c">${h(blQtyOf(x))}</td><td class="r">${x.item_type === 'ADVANCE' ? '-' : blF(blUnit(x))}</td><td class="r">${x.item_type === 'ADVANCE' ? blF(blUnit(x)) : '-'}</td><td class="r">${blF(x.amount)}</td></tr>`);
    for (let i = rows.length; i < 8; i++) rows.push('<tr><td></td><td></td><td></td><td></td><td></td><td></td></tr>');
    return `<!doctype html><html><head><meta charset="utf-8"><title>${h(inv.invoice_no || 'DRAFT')} - ${h(inv.customer_name || '')}</title><style>${blDocCss}</style></head><body>${draft ? `<div class="wm">${draft}</div>` : ''}<div class="doc">${blCoHtml(co, 'Invoice / ใบแจ้งหนี้')}
      <div class="row inv">${blCustBox(inv, 'Customer', 'cu')}<div class="box dt"><span class="lb">Invoice Details</span><div class="kv"><div class="k">Invoice No. :</div><div class="v num">${h(inv.invoice_no || '(ออกเลขเมื่อ POST)')}</div><div class="k">Date :</div><div class="v">${hlDMY(inv.invoice_date)}</div>
        <div class="k">Due Date :</div><div class="v">${hlDMY(inv.due_date)}${inv.credit_term != null ? ` (${Number(inv.credit_term)} วัน)` : ''}</div><div class="k">Job No. :</div><div class="v">${h(jobs.join(', ') || '-')}</div></div></div></div>
      <div class="mini mini2"><div class="mc"><div class="k">Billing Customer :</div><div class="wrap${String(jx.cust || '').length > 70 ? ' sm' : ''}">${h(jx.cust || 'N/A')}</div></div><div class="mc"><div class="k">B/L, Booking :</div><div class="wrap">${h(jx.bl || 'N/A')}</div></div><div class="mc"><div class="k">Quantity :</div><div>${h(blCtQ(jx.qty))}</div></div><div class="mc"><div class="k">Mode :</div><div>${h(jx.mode || 'N/A')}</div></div></div>
      <table class="it"><thead><tr><th class="c" style="width:12mm">No.</th><th>Description</th><th class="c" style="width:16mm">Quantity</th><th class="r" style="width:26mm">Service (บาท)</th><th class="r" style="width:26mm">Advance (บาท)</th><th class="r" style="width:28mm">Total Amount (บาท)</th></tr></thead>
      <tbody>${rows.join('')}<tr class="tot"><td></td><td>Total</td><td></td><td class="r">${blF(tc.service)}</td><td class="r">${tc.advance ? blF(tc.advance) : '-'}</td><td class="r">${blF(tc.subtotal)}</td></tr></tbody></table>
      <div class="ft"><div class="rm iv-rmk"><b>Remarks :</b>\n${blRemarkHtml(inv, jx)}</div><div class="sum"><div><span style="font-weight:700">Subtotal</span><b>${blF(tc.subtotal)}</b></div>${tc.advance ? `<div><span style="font-weight:700">Advance (Non-WHT)</span><span>${blF(tc.advance)}</span></div>` : ''}<div><span style="font-weight:700">หัก ณ ที่จ่าย ${Number(inv.wht_rate || 0)}%</span><span>${blF(tc.wht)}</span></div><div class="g"><span>ยอดสุทธิ (Grand Total)</span><span>${blF(tc.grand)}</span></div></div></div>
      <div class="sig"><div class="pay">${BL_PAY_HTML}</div><div><b>For The Customer</b><div class="line"></div>........ / ........ / ........<br>Authorized Signature</div>
        <div><b>For The ${h(co.company_name || 'Company')}</b>${h(inv.prepared_by_name || '')}<div>${hlDMY(inv.invoice_date)}</div><div class="line"></div>Authorized Signature</div></div><div class="bar"></div></div></body></html>`;
  }
  function blBillDoc(b, co) {
    const inv = b.invoices || []; const rows = inv.map((x, i) => `<tr><td class="c">${i + 1}</td><td>${h(x.invoice_no)}</td><td>${hlDMY(x.invoice_date)}</td><td>${h((x.job_nos || []).join(', '))}</td><td>${hlDMY(x.due_date)}</td><td class="r">${blF(x.subtotal)}</td><td class="r">${blF(x.wht_amount)}</td><td class="r">${blF(x.grand_total)}</td></tr>`);
    for (let i = rows.length; i < 8; i++) rows.push('<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>');
    return `<!doctype html><html><head><meta charset="utf-8"><title>${h(b.billing_no)} - ${h(b.customer_name)}</title><style>${blDocCss}</style></head><body>${b.status === 'CANCELLED' ? '<div class="wm">ยกเลิก</div>' : ''}<div class="doc">${blCoHtml(co, 'ใบวางบิล / BILLING NOTE')}
      <div class="row">${blCustBox(b)}<div class="box" style="flex:.8"><span class="lb">BILLING DETAILS</span><div class="kv"><div class="k">Billing No. :</div><div class="v num">${h(b.billing_no)}</div><div class="k">วันที่วางบิล :</div><div class="v">${hlDMY(b.billing_date)}</div><div class="k">ครบกำหนดชำระ :</div><div class="v">${hlDMY(b.due_date)}</div><div class="k">จำนวน INVOICE :</div><div class="v">${inv.length} ใบ</div></div></div></div>
      <table class="it"><thead><tr><th style="width:9mm">No.</th><th style="width:30mm">เลขที่ INVOICE</th><th style="width:20mm">วันที่</th><th>JOB No.</th><th style="width:20mm">ครบกำหนด</th><th class="r" style="width:24mm">ยอดเงิน</th><th class="r" style="width:18mm">WHT</th><th class="r" style="width:25mm">ยอดสุทธิ</th></tr></thead>
      <tbody>${rows.join('')}<tr class="tot"><td></td><td colspan="4">TOTAL</td><td class="r">${blF(b.amount_total)}</td><td class="r">${blF(b.wht_total)}</td><td class="r">${blF(b.net_total)}</td></tr></tbody></table>
      <div class="ft"><div class="rm"><b>หมายเหตุ :</b>\n${h(b.note || '')}${(co.bank_accounts || []).length ? `\n\n<b>ชำระเงินโดยโอนเข้าบัญชี :</b>\n${co.bank_accounts.map((a) => h([a.bank, a.name, a.no].filter(Boolean).join(' · '))).join('\n')}` : ''}</div><div class="sum"><div><span>ยอดรวม</span><b>${blF(b.amount_total)}</b></div><div><span>หัก ณ ที่จ่าย</span><span>${blF(b.wht_total)}</span></div><div class="g"><span>ยอดสุทธิที่ต้องชำระ</span><span>${blF(b.net_total)}</span></div></div></div>
      <div class="sig"><div><b>ผู้รับวางบิล</b><div class="line"></div>วันที่ ........ / ........ / ........</div><div><b>ผู้วางบิล</b>${h(b.created_by_name || '')}<div class="line"></div>วันที่ ${hlDMY(b.billing_date)}</div></div><div class="bar"></div></div></body></html>`;
  }
  // local206: 📑 ใบสรุปวางบิล → แบบฟอร์ม DB — หัวเอกสาร INVOICE / ใบแจ้งหนี้ · ตาราง No. | MASTER | HAWB | เลขใบขน | ยอดเงิน | WHT | ยอดสุทธิ
  //   local215: แถว = รายการใน JOB (RUN-56 tnj_bill_db_items · อ่านอย่างเดียว) — เดิม local206 รวม MASTER / HAWB / เลขใบขน ซ้อนในแถว INVOICE (ยกเลิกเฉพาะแบบฟอร์ม DB) · สรุปยอด / หมายเหตุ / ลายมือชื่อ = ค่าเดิมของใบวางบิล
  const blDbCss = `.dbf table.it td{height:auto;padding:3px 6px;vertical-align:middle;line-height:1.35}.dbf table.it th{padding:5px 6px}.dbf td.dbx{font-variant-numeric:tabular-nums;overflow-wrap:anywhere;word-break:normal}.dbf .row{margin-top:8px}.dbf .ft{margin-top:8px}.dbf .sig{margin-top:8px}.dbf .sig>div{min-height:62px}.dbf .rm{min-height:54px}.dbf .line{margin:18px 10px 4px}.dbf table.it td{padding:2px 6px;font-size:10.5px;line-height:1.3}.dbf table.it td.b{font-weight:800}.dbf table.it tbody tr:nth-child(even):not(.tot) td{background:#F7FAFE}`; // local215: ยอดสุทธิตัวหนา · สลับสีแถว
  // local215: แบบฟอร์ม DB แยกรายรายการ — 1 รายการใน JOB (ลิงก์ INVOICE ↔ JOB/ตู้ + transport_job_extras แถวเดียวกัน) = 1 แถว · เรียงตามลำดับรายการใน JOB
  //   ยอดเงิน = เก็บราคาขาย (sell_price) ของรายการนั้นเท่านั้น (ไม่ใช้ COST / ยอดรวม INVOICE / เฉลี่ย / ราคาตามประเภทรถ) · ไม่กรอก = ช่องว่าง + แจ้งเตือน (แยกจาก 0.00)
  //   WHT = ยอดเงิน × อัตรา WHT ของ INVOICE (เมื่อ INVOICE มีรายการ SERVICE ที่เป็นฐาน WHT · ปัด 2 ตำแหน่งรายแถว) · ยอดสุทธิ = ยอดเงิน − WHT
  //   INVOICE ที่ไม่มีรายการรถ 4 / 6 ล้อใน JOB (เอกสารเก่า / หัวลาก) = 1 แถวยอด INVOICE เดิม · กล่องสรุปยอด = ยอดใบวางบิลเดิม (ไม่ปรับยอด) · ยอดไม่ตรง = แจ้งเตือนก่อนพิมพ์
  const blDbSell = (v) => (v === null || v === undefined || String(v).trim() === '' || !Number.isFinite(Number(v)) ? null : blR2(v));
  function blDbBuild(b, data) {
    const map = {}; ((data && data.invoices) || []).forEach((x) => { map[x.invoice_id] = x; });
    const rows = [], missing = [], invs = [], rates = new Set();
    (b.invoices || []).forEach((x) => { const d = map[x.id]; const its = (d && d.items) || [];
      if (!its.some((t) => t.has_extra && (t.vehicle_type === '4 ล้อ' || t.vehicle_type === '6 ล้อ'))) { rows.push({ ms: '', hw: '', dc: '', amt: blR2(x.subtotal), wht: blR2(x.wht_amount), net: blR2(x.grand_total), inv: x.invoice_no, legacy: true }); return; }
      const rate = Number(d.wht_rate) || 0, on = !!d.service_wht && rate > 0; if (on) rates.add(rate); let sa = 0, sw = 0;
      its.forEach((t) => { const a = blDbSell(t.sell_price); const w = a === null ? null : (on ? blR2(a * rate / 100) : 0);
        if (a === null) missing.push({ job: t.job_no, seq: t.seq, inv: x.invoice_no }); else { sa += a; sw += w; }
        rows.push({ ms: t.master_no || '', hw: t.hawb || '', dc: t.decl_no || '', amt: a, wht: w, net: a === null ? null : blR2(a - w), job: t.job_no, seq: t.seq, inv: x.invoice_no }); });
      invs.push({ no: x.invoice_no, sell: blR2(sa), sub: blR2(x.subtotal), wht: blR2(sw), iwht: blR2(x.wht_amount), adv: blR2(d.advance_total) }); });
    const t = rows.reduce((a, r) => (r.amt === null ? a : { amt: a.amt + r.amt, wht: a.wht + r.wht, net: a.net + r.net }), { amt: 0, wht: 0, net: 0 });
    const tot = { amt: blR2(t.amt), wht: blR2(t.wht), net: blR2(t.net) };
    const mism = invs.filter((v) => Math.abs(v.sell - v.sub) > 0.004 || Math.abs(v.wht - v.iwht) > 0.004);
    const diff = { amt: blR2(tot.amt - blR2(b.amount_total)), wht: blR2(tot.wht - blR2(b.wht_total)), net: blR2(tot.net - blR2(b.net_total)) };
    const billOk = !diff.amt && !diff.wht && !diff.net;
    return { rows, tot, missing, invs, mism, diff, billOk, ok: !missing.length && !mism.length && billOk, rate: rates.size === 1 ? [...rates][0] : null };
  }
  const blDbF = (v) => (v === null ? '' : blF(v));
  function blBillDocDB(b, co, B) {
    const inv = b.invoices || []; const rows = B.rows.map((r, i) => `<tr><td class="c">${i + 1}</td><td class="dbx">${h(r.ms)}</td><td class="dbx">${h(r.hw)}</td><td class="dbx">${h(r.dc)}</td><td class="r">${blDbF(r.amt)}</td><td class="r">${blDbF(r.wht)}</td><td class="r b">${blDbF(r.net)}</td></tr>`);
    for (let i = rows.length; i < 8; i++) rows.push('<tr><td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>');
    return `<!doctype html><html><head><meta charset="utf-8"><title>${h(b.billing_no)} - ${h(b.customer_name)}</title><style>${blDocCss}${blDbCss}</style></head><body>${b.status === 'CANCELLED' ? '<div class="wm">ยกเลิก</div>' : ''}<div class="doc dbf">${blCoHtml(co, 'INVOICE / ใบแจ้งหนี้')}
      <div class="row">${blCustBox(b)}<div class="box" style="flex:.8"><span class="lb">BILLING DETAILS</span><div class="kv"><div class="k">Billing No. :</div><div class="v num">${h(b.billing_no)}</div><div class="k">วันที่วางบิล :</div><div class="v">${hlDMY(b.billing_date)}</div><div class="k">ครบกำหนดชำระ :</div><div class="v">${hlDMY(b.due_date)}</div><div class="k">จำนวน INVOICE :</div><div class="v">${inv.length} ใบ</div></div></div></div>
      <table class="it"><thead><tr><th class="c" style="width:9mm">No.</th><th style="width:34mm">MASTER</th><th style="width:34mm">HAWB</th><th>เลขใบขน</th><th class="r" style="width:25mm">ยอดเงิน</th><th class="r" style="width:19mm">WHT${B.rate ? ' ' + B.rate + '%' : ''}</th><th class="r" style="width:26mm">ยอดสุทธิ</th></tr></thead>
      <tbody>${rows.join('')}<tr class="tot"><td></td><td colspan="3">TOTAL</td><td class="r">${blF(B.tot.amt)}</td><td class="r">${blF(B.tot.wht)}</td><td class="r">${blF(B.tot.net)}</td></tr></tbody></table>
      <div class="ft"><div class="rm"><b>หมายเหตุ :</b>\n${h(b.note || '')}${(co.bank_accounts || []).length ? `\n\n<b>ชำระเงินโดยโอนเข้าบัญชี :</b>\n${co.bank_accounts.map((a) => h([a.bank, a.name, a.no].filter(Boolean).join(' · '))).join('\n')}` : ''}</div><div class="sum"><div><span>ยอดรวม</span><b>${blF(b.amount_total)}</b></div><div><span>หัก ณ ที่จ่าย</span><span>${blF(b.wht_total)}</span></div><div class="g"><span>ยอดสุทธิที่ต้องชำระ</span><span>${blF(b.net_total)}</span></div></div></div>
      <div class="sig"><div><b>ผู้รับวางบิล</b><div class="line"></div>วันที่ ........ / ........ / ........</div><div><b>ผู้วางบิล</b>${h(b.created_by_name || '')}<div class="line"></div>วันที่ ${hlDMY(b.billing_date)}</div></div><div class="bar"></div></div></body></html>`;
  }
  // ผลตรวจก่อนพิมพ์ (แสดงในหน้าต่าง Preview เท่านั้น · ไม่พิมพ์ลงเอกสาร)
  const blDbSign = (v) => (v > 0 ? '+' : v < 0 ? '−' : '') + blF(Math.abs(v));
  function blDbChkHtml(B) {
    if (!B || B.ok) return '';
    const L = [];
    if (B.missing.length) L.push(`<div>⚠ <b>ไม่ได้กรอกเก็บราคาขาย ${B.missing.length} รายการ</b> (แสดงช่องว่าง · ไม่นับในยอดรวม): ${B.missing.slice(0, 30).map((m) => `JOB ${h(m.job)} รายการที่ ${m.seq}`).join(', ')}${B.missing.length > 30 ? ` และอีก ${B.missing.length - 30} รายการ` : ''}</div>`);
    B.mism.forEach((v) => L.push(`<div>⚠ <b>INVOICE ${h(v.no)}</b>: ยอดเก็บราคาขายรวมจาก JOB ${blF(v.sell)} · ยอด INVOICE ${blF(v.sub)} · ผลต่าง <b>${blDbSign(blR2(v.sell - v.sub))}</b>${v.adv ? ` (INVOICE มี ADVANCE ${blF(v.adv)} ที่ไม่อยู่ในรายการ JOB)` : ''}${Math.abs(v.wht - v.iwht) > 0.004 ? ` · WHT รายแถวรวม ${blF(v.wht)} · WHT ของ INVOICE ${blF(v.iwht)} · ผลต่าง ${blDbSign(blR2(v.wht - v.iwht))}` : ''}</div>`));
    if (!B.billOk) L.push(`<div>⚠ <b>ยอดรวมตาราง</b> ${blF(B.tot.amt)} / WHT ${blF(B.tot.wht)} / สุทธิ ${blF(B.tot.net)} · <b>ยอดใบวางบิล</b> ยอดรวม ${blF(B.tot.amt - B.diff.amt)} / WHT ${blF(B.tot.wht - B.diff.wht)} / สุทธิ ${blF(B.tot.net - B.diff.net)} · ผลต่าง ${blDbSign(B.diff.amt)} / ${blDbSign(B.diff.wht)} / ${blDbSign(B.diff.net)}</div>`);
    return `<div class="alert warn bn-chk" id="bnChkIn"><b>ตรวจสอบก่อนพิมพ์ — แบบฟอร์ม DB</b> (ระบบไม่ปรับยอดอัตโนมัติ · กล่องสรุปยอดในเอกสารใช้ยอดใบวางบิลเดิม)${L.join('')}</div>`;
  }
  // local206: Preview ใบสรุปวางบิล + Dropdown แบบฟอร์ม (DEFAULT / DB) — สลับได้ทันทีด้วยเลขเอกสารเดิม (ไม่ออกเลขใหม่ · ไม่บันทึกข้อมูล)
  const BN_FORMS = [['DEFAULT', 'แบบฟอร์มเดิม (DEFAULT)'], ['DB', 'แบบฟอร์ม DB']];
  const bnFormGet = () => { try { return localStorage.getItem('tnj.bn.form') === 'DB' ? 'DB' : 'DEFAULT'; } catch (_) { return 'DEFAULT'; } };
  const bnFormSet = (v) => { try { localStorage.setItem('tnj.bn.form', v === 'DB' ? 'DB' : 'DEFAULT'); } catch (_) { } };
  const bnDbErr = (e) => T.toast(blMissing(e) ? 'ต้องติดตั้ง SQL RUN-56 ก่อนใช้แบบฟอร์ม DB — แสดงแบบฟอร์มเดิม' : T.parseErr(e).text, 'err', 6000);
  async function blBillPreview(d, form, print) {
    let dbData = null; // local215: ดึงรายการ DB ใหม่ทุกครั้งที่เปิด Preview (ไม่ใช้ Cache ข้ามครั้ง · แก้ JOB แล้วเปิดใหม่ได้ข้อมูลล่าสุด)
    const mk = async (f) => { if (f !== 'DB') return { html: blBillDoc(d, d.company || {}), B: null }; if (!dbData) dbData = await T.auth('tnj_bill_db_items', { p_id: d.id }, { silent: true }); const B = blDbBuild(d, dbData); return { html: blBillDocDB(d, d.company || {}, B), B }; };
    let f0 = form === 'DB' ? 'DB' : 'DEFAULT', cur;
    try { cur = await mk(f0); } catch (e) { bnDbErr(e); f0 = 'DEFAULT'; cur = { html: blBillDoc(d, d.company || {}), B: null }; }
    T.modal({ title: `📄 ${d.billing_no}`, size: 'w bl-pv', body: '<div id="bnChk"></div><iframe class="bl-frame" id="blFrame" title="Preview"></iframe>',
      foot: `<label class="bn-form"><span>แบบฟอร์ม</span><select class="inp" id="bnFormPv">${BN_FORMS.map(([v, l]) => `<option value="${v}" ${v === f0 ? 'selected' : ''}>${l}</option>`).join('')}</select></label><span class="grow"></span><button class="btn" data-close>ปิด</button><button class="btn btn-p" id="blPrint">🖨 PRINT / บันทึก PDF</button>`,
      onOpen: (el) => { const f = el.querySelector('#blFrame'); const chk = el.querySelector('#bnChk');
        const show = () => { chk.innerHTML = blDbChkHtml(cur.B); f.srcdoc = cur.html; };
        const doPrint = () => { try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) { T.toast('พิมพ์ไม่สำเร็จ: ' + e.message, 'err'); } };
        const pr = async () => { if (cur.B && !cur.B.ok && !(await T.confirm('ยอด / ข้อมูลแบบฟอร์ม DB ไม่ตรง', `${blDbChkHtml(cur.B)}<div class="mt1">ต้องการพิมพ์ / บันทึก PDF ต่อหรือไม่? (ระบบไม่ปรับยอดให้)</div>`, 'พิมพ์ต่อ', 'btn-r'))) return; doPrint(); };
        if (print) f.addEventListener('load', pr, { once: true }); show(); el.querySelector('#blPrint').onclick = pr;
        const sel = el.querySelector('#bnFormPv'); sel.onchange = async () => { const v = sel.value; try { cur = await mk(v); show(); bnFormSet(v); const tf = document.getElementById('bnForm'); if (tf) tf.value = v; } catch (e) { bnDbErr(e); sel.value = 'DEFAULT'; cur = { html: blBillDoc(d, d.company || {}), B: null }; show(); } }; } });
  }
  // Preview (iframe) + พิมพ์ / บันทึก PDF (Browser Print → Save as PDF)
  function blPreview(html, title) {
    T.modal({ title: `📄 ${title}`, size: 'w bl-pv', body: '<iframe class="bl-frame" id="blFrame" title="Preview"></iframe>', foot: '<button class="btn" data-close>ปิด</button><button class="btn btn-p" id="blPrint">🖨 PRINT / บันทึก PDF</button>',
      onOpen: (el) => { const f = el.querySelector('#blFrame'); f.srcdoc = html; el.querySelector('#blPrint').onclick = () => { try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) { T.toast('พิมพ์ไม่สำเร็จ: ' + e.message, 'err'); } }; } });
  }
  T._blCalc = blCalc; T._blInvDoc = blInvDoc; T._blBillDoc = blBillDoc; T._blBillDocDB = (b, co, data) => blBillDocDB(b, co, blDbBuild(b, data)); T._blDbBuild = blDbBuild; T._blDbChkHtml = blDbChkHtml; T._blBillPreview = blBillPreview; // ใช้ทดสอบ

  async function pageBilling(page, r, opt = {}) {
    // local207: $ / $$ จำกัดเฉพาะพื้นที่ของหน้านี้ — Popup 📂 เอกสาร INVOICE เดิม และ TAB 📋 รายการ INVOICE ใช้ฟังก์ชันเดียวกันพร้อมกันได้ โดยไม่ชน ID / ข้อมูลไม่ข้าม TAB
    //   opt.embed = แสดงใน TAB (ไม่มีแถบเมนูย่อยของ Popup · เรียงเลข INVOICE ล่าสุดก่อน) · opt.pre = ข้อมูลที่โหลดไว้แล้ว (ไม่เรียกซ้ำ) · opt.onRows / opt.reg = แจ้งจำนวน / ให้ TAB สั่ง Refresh
    const $ = (sel, root) => T.$(sel, root || page), $$ = (sel, root) => T.$$(sel, root || page);
    if (!T.isAdmin()) { page.innerHTML = '<div class="empty">เมนูนี้สำหรับ SUPER_ADMIN / ADMIN เท่านั้น</div>'; return; }
    if (!opt.popup) {
      if (r.seg[1] === 'inv') return blInvEditor(page, r.seg[2]);
      if (r.seg[1] === 'bl') return blBillEditor(page, r.seg[2]);
      return blBoard(page, ['inv', 'bill', 'rep'].includes(r.q.tab) ? r.q.tab : ''); // หน้าหลัก = 📊 รายงานการวางบิล (JOB ที่ปิดงานแล้ว) · ?tab= เปิด Popup รายงานเอกสาร
    }
    const tab = ['inv', 'bill', 'rep'].includes(r.q.tab) ? r.q.tab : 'inv'; const F = { q: '', status: '', date_from: '', date_to: '' };
    page.innerHTML = `<div class="flex flex-wrap bl-ptop"><div class="bl-tabs" id="blTabs">${[['inv', '📋 รายการ INVOICE'], ['bill', '📄 ใบวางบิล'], ['rep', '📊 สรุปยอด']].map(([k, l]) => `<a href="javascript:void(0)" data-bt="${k}" class="${k === tab ? 'active' : ''}">${l}</a>`).join('')}</div><span class="grow"></span><div class="flex flex-wrap" id="blTop"></div></div>
      <div id="blWarn"></div><div class="card card-b bl-filter"><div class="flex flex-wrap"><div class="field"><label>ค้นหา</label><input class="inp" id="blQ" placeholder="${tab === 'bill' ? 'เลขใบวางบิล / INVOICE / ลูกค้า' : 'เลข INVOICE / ลูกค้า / JOB / B/L'}"></div>
        ${tab !== 'rep' ? `<div class="field"><label>สถานะ</label><select class="inp" id="blSt"><option value="">ทั้งหมด</option>${(tab === 'bill' ? ['ACTIVE', 'CANCELLED'] : ['DRAFT', 'POSTED', 'CANCELLED']).map((s) => `<option value="${s}">${BL_ST[s][0]}</option>`).join('')}</select></div>`
          : '<div class="field"><label>สถานะ</label><select class="inp" id="blSt"><option value="">ทั้งหมด</option><option value="NOBILL">ยังไม่วางบิล</option><option value="BILLED">วางบิลแล้ว</option><option value="OPEN">ค้างชำระ</option><option value="OVER">เกินกำหนด</option><option value="PAID">ชำระแล้ว</option></select></div>'}
        <div class="field"><label>ตั้งแต่วันที่</label><input type="date" class="inp" id="blFrom"></div><div class="field"><label>ถึงวันที่</label><input type="date" class="inp" id="blTo"></div><div class="field"><label>&nbsp;</label><button class="btn btn-p" id="blGo">🔎 ค้นหา</button></div></div></div>
      ${tab === 'rep' ? '<div class="bl-kpis" id="blKpi"></div>' : ''}<div class="card"><div class="tbl-wrap"><table class="tbl bl-tbl" id="blList"><tbody><tr><td class="empty">กำลังโหลด...</td></tr></tbody></table></div><div class="pager" id="blSum"></div></div>`;
    if (opt.embed) { const bt = $('#blTabs'); if (bt) bt.remove(); }
    const top = $('#blTop');
    if (tab === 'inv') top.innerHTML = '<button class="btn btn-p" id="blNewInv">💰 สร้าง INVOICE</button>';
    if (tab === 'bill') top.innerHTML = '<a class="btn btn-p" href="#/billing/bl/new" id="blNewBill">+ สร้างใบวางบิล</a>';
    if (tab === 'rep') top.innerHTML = '<button class="btn btn-g" id="blXls">📊 EXPORT EXCEL</button>';
    $$('#blTabs [data-bt]', page).forEach((a) => a.onclick = (e) => { e.preventDefault(); pageBilling(page, { seg: [], q: { tab: a.dataset.bt } }, opt); });
    { const ni = $('#blNewInv', page); if (ni) ni.onclick = () => { opt.close(); T.toast('ติ๊กเลือก JOB ในรายงานการวางบิล แล้วกด 💰 สร้าง INVOICE', 'info'); }; const nb = $('#blNewBill', page); if (nb) nb.onclick = () => opt.close(); }
    let rows = [], seq = 0, today = flBkkToday();
    const repSt = (x) => { const o = Number(x.outstanding) || 0; if (o <= 0.004) return ['ชำระแล้ว', 'green', 'PAID']; if (x.overdue_days > 0) return [`เกินกำหนด ${x.overdue_days} วัน`, 'red', 'OVER']; if (x.billing_no) return ['วางบิลแล้ว', 'blue', 'BILLED']; return ['ยังไม่วางบิล', 'amber', 'NOBILL']; };
    const view = () => { if (tab !== 'rep' || !F.status) return rows; return rows.filter((x) => { const s = repSt(x)[2]; return F.status === 'OPEN' ? s !== 'PAID' : F.status === 'BILLED' ? !!x.billing_no && s !== 'PAID' : s === F.status; }); };
    const draw = () => { const t = $('#blList'); if (!t) return; const v = view(); const sum = (k) => blR2(v.reduce((a, x) => a + (Number(x[k]) || 0), 0));
      if (tab === 'inv') t.innerHTML = `<thead><tr><th>เลข INVOICE</th><th>วันที่</th><th>ลูกค้า</th><th>JOB</th><th class="r">ยอดรวม</th><th class="r">WHT</th><th class="r">ยอดสุทธิ</th><th>Due Date</th><th>สถานะ</th><th>จัดการ</th></tr></thead><tbody>
        ${v.map((x) => `<tr class="click" data-open="#/billing/inv/${x.id}"><td class="b mono nowrap">${h(x.invoice_no || '— ร่าง —')}</td><td class="nowrap">${hlDMY(x.invoice_date)}</td><td>${h(x.customer_name)}</td><td class="xs">${h((x.job_nos || []).join(', '))}</td><td class="r">${blF(x.subtotal)}</td><td class="r">${blF(x.wht_amount)}</td><td class="r b">${blF(x.grand_total)}</td><td class="nowrap">${hlDMY(x.due_date)}</td><td>${blBadge(x.status)}${x.billing_no ? `<div class="xs muted">${h(x.billing_no)}</div>` : ''}</td>
          <td class="nowrap"><a class="btn btn-sm btn-p" href="#/billing/inv/${x.id}">${x.status === 'DRAFT' ? '✏️ แก้ไข' : '👁 เปิด'}</a> <button class="btn btn-sm" data-ipdf="${x.id}">📄 PDF</button></td></tr>`).join('') || '<tr><td colspan="10" class="empty">ยังไม่มี INVOICE</td></tr>'}</tbody>`;
      else if (tab === 'bill') t.innerHTML = `<thead><tr><th>เลขใบวางบิล</th><th>วันที่วางบิล</th><th>ลูกค้า</th><th>INVOICE</th><th class="r">ยอดรวม</th><th class="r">WHT</th><th class="r">ยอดสุทธิ</th><th>Due Date</th><th>สถานะ</th><th>จัดการ</th></tr></thead><tbody>
        ${v.map((x) => `<tr class="click" data-open="#/billing/bl/${x.id}"><td class="b mono nowrap">${h(x.billing_no)}</td><td class="nowrap">${hlDMY(x.billing_date)}</td><td>${h(x.customer_name)}</td><td class="xs">${h((x.invoice_nos || []).join(', '))}</td><td class="r">${blF(x.amount_total)}</td><td class="r">${blF(x.wht_total)}</td><td class="r b">${blF(x.net_total)}</td><td class="nowrap">${hlDMY(x.due_date)}</td><td>${blBadge(x.status)}</td>
          <td class="nowrap"><a class="btn btn-sm btn-p" href="#/billing/bl/${x.id}">👁 เปิด</a> <button class="btn btn-sm" data-bpdf="${x.id}">📄 PDF</button></td></tr>`).join('') || '<tr><td colspan="10" class="empty">ยังไม่มีใบวางบิล</td></tr>'}</tbody>`;
      else t.innerHTML = `<thead><tr><th>วันที่</th><th>เลข INVOICE</th><th>ลูกค้า</th><th>JOB</th><th class="r">ยอดวางบิล</th><th class="r">WHT</th><th class="r">ยอดสุทธิ</th><th class="r">รับชำระแล้ว</th><th class="r">ค้างชำระ</th><th>Due Date</th><th>สถานะ</th><th>จัดการ</th></tr></thead><tbody>
        ${v.map((x) => { const s = repSt(x); return `<tr class="click" data-open="#/billing/inv/${x.id}"><td class="nowrap">${hlDMY(x.invoice_date)}</td><td class="b mono nowrap">${h(x.invoice_no)}</td><td>${h(x.customer_name)}</td><td class="xs">${h((x.job_nos || []).join(', '))}</td><td class="r">${blF(x.subtotal)}</td><td class="r">${blF(x.wht_amount)}</td><td class="r b">${blF(x.grand_total)}</td><td class="r">${blF(x.paid)}</td><td class="r b ${Number(x.outstanding) > 0 ? 'bl-due' : ''}">${blF(x.outstanding)}</td>
          <td class="nowrap">${hlDMY(x.due_date)}</td><td><span class="badge ${s[1]}">${h(s[0])}</span>${x.billing_no ? `<div class="xs muted">${h(x.billing_no)}</div>` : ''}</td><td><a class="btn btn-sm btn-p" href="#/billing/inv/${x.id}">👁 ดู</a></td></tr>`; }).join('') || '<tr><td colspan="12" class="empty">ไม่มีข้อมูลในช่วงที่เลือก</td></tr>'}
        ${v.length ? `<tr class="bl-tot"><td colspan="4">รวม ${v.length} รายการ</td><td class="r">${blF(sum('subtotal'))}</td><td class="r">${blF(sum('wht_amount'))}</td><td class="r">${blF(sum('grand_total'))}</td><td class="r">${blF(sum('paid'))}</td><td class="r">${blF(sum('outstanding'))}</td><td colspan="3"></td></tr>` : ''}</tbody>`;
      $('#blSum').innerHTML = `<span class="muted small">ทั้งหมด ${v.length} รายการ</span>`;
      const kp = $('#blKpi'); if (kp) { const sg = (f) => blR2(v.filter(f).reduce((a, x) => a + (Number(x.grand_total) || 0), 0)); const so = (f) => blR2(v.filter(f).reduce((a, x) => a + (Number(x.outstanding) || 0), 0));
        kp.innerHTML = [['ยอด INVOICE ทั้งหมด', sg(() => true), 'n'], ['ยอดวางบิล', sg((x) => !!x.billing_no), 'b'], ['รับชำระแล้ว', sum('paid'), 'g'], ['ค้างชำระ', sum('outstanding'), 'r'], ['เกินกำหนด', so((x) => x.overdue_days > 0), 'r']].map(([l, n, c]) => `<div class="bl-kpi bl-kpi-${c}"><div class="l">${l}</div><div class="v">${blF(n)}</div></div>`).join(''); }
      $$('#blList [data-open]').forEach((tr) => tr.onclick = (e) => { if (e.target.closest('a,button')) return; openDoc(tr.dataset.open); });
      $$('#blList a[href^="#/billing/"]').forEach((a) => a.onclick = (e) => { e.preventDefault(); openDoc(a.getAttribute('href')); });
      $$('#blList [data-ipdf]').forEach((b) => b.onclick = async (e) => { e.stopPropagation(); try { T.loading(true); const d = await T.auth('tnj_inv_get', { p_id: b.dataset.ipdf }, { silent: true }); const co = (d.snapshot && d.snapshot.company) || d.company || {}; blPreview(blInvDoc(d.snapshot || d, co, d.status === 'DRAFT' ? 'DRAFT' : d.status === 'CANCELLED' ? 'ยกเลิก' : ''), d.invoice_no || 'INVOICE (ร่าง)'); } catch (er) { blErr(er); } finally { T.loading(false); } });
      $$('#blList [data-bpdf]').forEach((b) => b.onclick = async (e) => { e.stopPropagation(); try { T.loading(true); const d = await T.auth('tnj_bill_get', { p_id: b.dataset.bpdf }, { silent: true }); blPreview(blBillDoc(d, d.company || {}), d.billing_no); } catch (er) { blErr(er); } finally { T.loading(false); } }); };
    // เปิดเอกสารจาก Popup: INVOICE = หน้าต่างแก้ไขเดิม (ซ้อน Popup) · ใบวางบิล = หน้าเดิม
    const openDoc = (href) => { const m1 = href.match(/^#\/billing\/inv\/(.+)$/); if (m1) { const m = T.modal({ title: '💰 INVOICE / ใบแจ้งหนี้', size: 'w bl-modal', noMask: true, body: '<div id="ivHost2"></div>', onClose: opt.embed ? () => load() : undefined }); blInvEditor($('#ivHost2', m.el), m1[1], { modal: m, onChange: () => { load(); if (opt.onChange) opt.onChange(); } }); return; } opt.close(); location.hash = href; };
    const load = async () => { const my = ++seq; const p = { q: F.q, status: tab === 'rep' ? '' : F.status, date_from: F.date_from, date_to: F.date_to };
      try { const pre = opt.pre; opt.pre = null; const d = pre || await T.auth(tab === 'inv' ? 'tnj_inv_list' : tab === 'bill' ? 'tnj_bill_list' : 'tnj_bill_report', { p }, { silent: true }); if (my !== seq || !$('#blList')) return; rows = d.rows || []; if (d.today) today = d.today;
        if (opt.embed && tab === 'inv') rows = rows.slice().sort((a, b) => (a.invoice_no ? 1 : 0) - (b.invoice_no ? 1 : 0) || String(b.invoice_no || '').localeCompare(String(a.invoice_no || '')) || String(b.created_at || '').localeCompare(String(a.created_at || ''))); // ร่าง (ยังไม่มีเลข) ก่อน แล้วเลข INVOICE ล่าสุด
        if (opt.onRows) opt.onRows(rows, !p.q && !p.status && !p.date_from && !p.date_to);
        $('#blWarn').innerHTML = d.company_complete === false ? '<div class="alert warn mb1">⚠ ยังไม่ได้ตั้งค่าข้อมูลบริษัทให้ครบ — บันทึกร่างได้ แต่ POST / ออกเลข INVOICE ไม่ได้ · <a href="#/settings">⚙️ ไปตั้งค่าข้อมูลบริษัท</a></div>' : ''; draw(); }
      catch (e) { if (my !== seq) return; const t = $('#blList'); if (t) t.innerHTML = `<tbody><tr><td class="empty">${blMissing(e) ? 'ต้องติดตั้ง SQL RUN-31 ก่อนใช้งาน' : h(T.parseErr(e).text)} <button class="btn btn-sm" id="blRetry">ลองใหม่</button></td></tr></tbody>`; const rb = $('#blRetry'); if (rb) rb.onclick = load; } };
    const go = () => { F.q = $('#blQ').value.trim(); F.status = $('#blSt').value; F.date_from = $('#blFrom').value; F.date_to = $('#blTo').value; if (tab === 'rep' && rows.length && !F.q && !F.date_from && !F.date_to) draw(); load(); };
    $('#blGo').onclick = go; $('#blQ').onkeydown = (e) => { if (e.key === 'Enter') go(); }; $('#blSt').onchange = () => { F.status = $('#blSt').value; if (tab === 'rep') draw(); else load(); };
    if (opt.reg) opt.reg(load);
    const xb = $('#blXls'); if (xb) xb.onclick = async () => { const v = view(); if (!v.length) return T.toast('ไม่มีข้อมูลสำหรับ Export', 'warn'); try { T.loading(true); await ensureXlsx();
      const aoa = [['วันที่', 'เลข INVOICE', 'ลูกค้า', 'JOB', 'ยอดวางบิล', 'WHT', 'ยอดสุทธิ', 'รับชำระแล้ว', 'ค้างชำระ', 'Due Date', 'เกินกำหนด (วัน)', 'สถานะ', 'เลขใบวางบิล']]
        .concat(v.map((x) => [hlDMY(x.invoice_date), x.invoice_no, x.customer_name, (x.job_nos || []).join(', '), Number(x.subtotal), Number(x.wht_amount), Number(x.grand_total), Number(x.paid), Number(x.outstanding), hlDMY(x.due_date), Number(x.overdue_days) || 0, repSt(x)[0], x.billing_no || '']));
      const tot = (k) => blR2(v.reduce((a, x) => a + (Number(x[k]) || 0), 0)); aoa.push(['รวม', `${v.length} รายการ`, '', '', tot('subtotal'), tot('wht_amount'), tot('grand_total'), tot('paid'), tot('outstanding')]);
      const ws = XLSX.utils.aoa_to_sheet(aoa); ws['!cols'] = [11, 17, 28, 26, 13, 10, 13, 13, 13, 11, 10, 18, 18].map((w) => ({ wch: w })); const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'รายงานการวางบิล');
      XLSX.writeFile(wb, `TransportNJ_Billing_Report_${today}.xlsx`); T.toast(`Export ${v.length} รายการ`, 'ok'); } catch (e) { T.err(e); } finally { T.loading(false); } };
    load();
  }

  /* ---------- 💰 วางบิลลูกค้า — หน้าหลัก = 📊 รายงานการวางบิล (JOB ที่ปิดงานแล้ว · RUN-34 tnj_bill_board 1 RPC) ----------
     ปิดงาน (status COMPLETED) → แสดงอัตโนมัติ (Realtime เดิม) · ไม่สร้างข้อมูล JOB ซ้ำ · เลือก JOB ลูกค้าเดียวกัน → Popup INVOICE เดิม (เลือกรายตู้ในฟอร์ม)
     สถานะ INVOICE: รอออก / ร่าง / ออกบางส่วน / ออก INVOICE แล้ว · สถานะชำระเงิน: จากใบเสร็จจริง (RUN-34) */
  async function blBoard(page, popTab) {
    $$('.overlay').forEach((o) => { if (o.querySelector('.bl-repm, .bl-modal')) o.remove(); }); // เปลี่ยนหน้า = ปิด Popup รายงานเดิม
    await loadMasters(); const SEL = new Set(); let rows = [], seq = 0, pageNo = 1; const PS = 50; const F = { q: '', st: '', from: '', to: '', cust: '' };
    const sa = T.session.role === 'SUPER_ADMIN'; // local197: 🗑 ลบ JOB ออกจากรายงาน = SUPER_ADMIN เท่านั้น
    let mode = 'draft', drafts = [], dseq = 0; // local177: draft = INVOICE ร่าง (ยังไม่ POST) · jobs = เลือก JOB ที่ปิดงานแล้ว
    page.innerHTML = `<div class="page-head"><div class="flex"><h1>📊 รายงานการวางบิล</h1><span class="badge amber" id="bpBadge">INVOICE ร่าง · ยังไม่ POST</span></div><div class="flex flex-wrap" id="bpActs"><button class="btn" id="bpBack" hidden>← กลับรายการร่าง</button><button class="btn btn-p" id="bpNew">+ สร้าง INVOICE</button><button class="btn btn-r" id="bpDel" disabled hidden>🗑 ลบที่เลือก (0)</button><button class="btn" id="bpRep">📂 เอกสาร INVOICE / ใบวางบิล</button><button class="btn btn-g" id="bpXls" hidden>📊 EXPORT EXCEL</button></div></div>
      <div class="rc-tabs"><button class="rc-tab blue active" data-btab="wait">⏳ รอวางบิล <span class="rc-tc" id="bpTcW">…</span></button><button class="rc-tab blue" data-btab="notes">📑 ใบสรุปวางบิล <span class="rc-tc" id="bpTcN">…</span></button><button class="rc-tab blue" data-btab="invoices">📋 รายการ INVOICE <span class="rc-tc" id="bpTcI">…</span></button></div>
      <div class="card" id="bdCard"><div class="tbl-wrap"><table class="tbl bl-tbl" id="bdTbl"><thead><tr><th style="width:44px" class="c">ลำดับ</th><th>เลข INVOICE</th><th>วันที่</th><th>ลูกค้า</th><th>JOB</th><th class="r">ยอดรวม</th><th class="r">WHT</th><th class="r">ยอดสุทธิ</th><th>สถานะ</th><th>จัดการ</th></tr></thead><tbody id="bdBody"><tr><td colspan="10" class="empty">กำลังโหลด...</td></tr></tbody></table></div><div class="bp-foot"><span class="xs muted">INVOICE ที่บันทึกร่าง / ย้อนกลับแก้ไข · POST แล้วย้ายไป 🧾 ใบเสร็จรับเงิน</span><span class="grow"></span><span class="pager" id="bdSum"></span></div></div>
      <div id="bpWrap" hidden><div class="card card-b bl-filter"><div class="flex flex-wrap"><div class="field"><label>ค้นหา</label><input class="inp" id="bpQ" placeholder="เลข JOB / ลูกค้า / B/L, BOOKING / INVOICE" autocomplete="off"></div>
        <div class="field"><label>ลูกค้า</label><select class="inp" id="bpCust"><option value="">ทั้งหมด</option></select></div>
        <div class="field"><label>ตั้งแต่วันที่</label><input type="date" class="inp" id="bpFrom"></div><div class="field"><label>ถึงวันที่</label><input type="date" class="inp" id="bpTo"></div>
        <div class="field"><label>สถานะ</label><select class="inp" id="bpSt"><option value="">ทั้งหมด</option><option value="OPEN">รอเรียกเก็บ (ยังออกไม่ครบ)</option><option value="NONE">รอออก</option><option value="DRAFT">ร่าง</option><option value="PART">ออกบางส่วน</option><option value="FULL">ออก INVOICE แล้ว</option><option value="UNPAID">รอชำระ</option><option value="PAID">ชำระแล้ว</option></select></div>
        <div class="field"><label>&nbsp;</label><button class="btn btn-p" id="bpGo">🔎 ค้นหา</button></div></div></div>
      <div class="card"><div class="tbl-wrap"><table class="tbl bl-tbl" id="bpTbl"><thead><tr><th style="width:34px"><input type="checkbox" id="bpAll" title="เลือกทั้งหน้า (ลูกค้ารายเดียวกัน)"></th><th>วันที่งาน</th><th>JOB</th><th>ลูกค้า</th><th>B/L, BOOKING</th><th class="c">จำนวนตู้</th><th class="r">ยอดรวม</th><th class="r">WHT 1%</th><th class="r">ยอดสุทธิ</th><th>สถานะ INVOICE</th><th>สถานะชำระเงิน</th><th>จัดการ</th></tr></thead><tbody id="bpBody"><tr><td colspan="12" class="empty">กำลังโหลด...</td></tr></tbody></table></div>
        <div class="bp-foot"><span class="xs muted" id="bpSel">เลือกหลาย JOB ของลูกค้ารายเดียวกันได้</span><span class="grow"></span><span class="pager" id="bpPager"></span><button class="btn btn-p" id="bpBill" disabled hidden>💰 สร้าง INVOICE จากรายการที่เลือก</button></div></div></div>
      <div id="bnPane" hidden><div class="card card-b bl-filter"><div class="flex flex-wrap"><div class="field"><label>ค้นหา</label><input class="inp" id="bnQ" placeholder="เลขใบสรุป / INVOICE / JOB / ลูกค้า" autocomplete="off"></div><div class="field"><label>วันที่ออก ตั้งแต่</label><input type="date" class="inp" id="bnFrom"></div><div class="field"><label>ถึงวันที่</label><input type="date" class="inp" id="bnTo"></div>
        <div class="field"><label>สถานะ</label><select class="inp" id="bnSt"><option value="">ทั้งหมด</option><option value="ACTIVE">ใช้งาน</option><option value="CANCELLED">ยกเลิก</option></select></div><div class="field"><label>&nbsp;</label><button class="btn btn-p" id="bnGo">🔎 ค้นหา</button></div><div class="field"><label>&nbsp;</label><button class="btn" id="bnClr">✖ ล้างค้นหา</button></div>
        <div class="field"><label>แบบฟอร์ม PDF</label><select class="inp" id="bnForm">${BN_FORMS.map(([v, l]) => `<option value="${v}" ${v === bnFormGet() ? 'selected' : ''}>${l}</option>`).join('')}</select></div><div class="field"><label>&nbsp;</label><a class="btn btn-p" href="#/billing/bl/new">+ สร้างใบสรุปวางบิล</a></div><div class="field"><label>&nbsp;</label><button class="btn btn-g" id="bnXls">📊 EXPORT EXCEL</button></div></div></div>
        <div class="card"><div class="tbl-wrap"><table class="tbl bl-tbl" id="bnTbl"><thead><tr><th>เลขที่ใบสรุปวางบิล</th><th>วันที่ออกเอกสาร</th><th>ลูกค้า</th><th class="c">จำนวน JOB</th><th class="c">จำนวน INVOICE</th><th class="r">ยอดรวม</th><th class="r">WHT 1%</th><th class="r">ยอดสุทธิ</th><th>จัดการ</th></tr></thead><tbody id="bnBody"><tr><td colspan="9" class="empty">กำลังโหลด...</td></tr></tbody></table></div>
        <div class="bp-foot"><span class="xs muted">ใบสรุปวางบิลที่ออกแล้วทั้งหมด (NJTRBL) · 👁 ดู = หน้ารายละเอียดเดิม · PDF / พิมพ์ = เอกสารเดิม</span><span class="grow"></span><span class="pager" id="bnSum"></span></div></div></div>
      <div id="biPane" class="bi-pane" hidden></div>`;
    { const ph = $('.page-head', page); if (ph) ph.insertAdjacentHTML('beforeend', `<span class="bl-ver" title="เวอร์ชันที่ใช้งาน">Deploy github ${h(T.C.APP_VERSION)}</span>`); } // local207: Version มุมขวาบน // local167: ซ่อนปุ่มนี้ (โค้ด / ฟังก์ชันเดิมคงไว้ · ใช้ + สร้าง INVOICE ด้านบน หรือ 💰 วางบิล รายแถว)
    const info = (x) => { const n = Number(x.container_count) || 1, d = Number(x.ct_draft) || 0, pz = Number(x.ct_posted) || 0; const inv = x.invoices || []; const posted = inv.filter((i) => i.status === 'POSTED'); const drafts = inv.filter((i) => i.status === 'DRAFT');
      const st = !d && !pz ? 'NONE' : pz >= n ? 'FULL' : pz ? 'PART' : 'DRAFT'; const sm = (k) => blR2(inv.reduce((a, i) => a + (Number(i[k]) || 0), 0));
      const pay = !posted.length ? '' : posted.every((i) => Number(i.paid) >= Number(i.grand_total) - 0.004) ? 'PAID' : posted.some((i) => Number(i.paid) > 0) ? 'PARTIAL' : 'UNPAID';
      return { n, free: Math.max(0, n - d - pz), st, pay, posted, drafts, inv, total: sm('subtotal'), wht: sm('wht_amount'), net: sm('grand_total'), shared: inv.some((i) => Number(i.jobs) > 1) }; };
    const ST = { NONE: ['รอออก', 'amber'], DRAFT: ['ร่าง', 'blue'], PART: ['ออกบางส่วน', 'blue'], FULL: ['ออก INVOICE แล้ว', 'green'] }; const PY = { UNPAID: ['รอชำระ', 'amber'], PARTIAL: ['ชำระบางส่วน', 'blue'], PAID: ['ชำระแล้ว', 'green'] };
    const cust = (id) => { const x = rows.find((y) => y.job_id === id); return x ? String(x.customer_name || '').trim().toLowerCase() : ''; };
    const view = () => { const qq = F.q.toLowerCase(); return rows.filter((x) => { const b = info(x); if (!b.free) return false; // local180: มี INVOICE ร่าง / POST ครบทุกตู้แล้ว → ไม่แสดงให้เลือกซ้ำ
      if (qq && ![x.job_no, x.customer_name, x.bl_no, x.booking_no].concat(b.inv.map((i) => i.invoice_no)).some((v) => String(v || '').toLowerCase().includes(qq))) return false;
      if (F.cust && String(x.customer_name || '').trim().toLowerCase() !== F.cust) return false;
      if (!F.st) return true; if (F.st === 'OPEN') return b.st !== 'FULL'; if (F.st === 'UNPAID') return b.pay === 'UNPAID' || b.pay === 'PARTIAL'; if (F.st === 'PAID') return b.pay === 'PAID'; return b.st === F.st; }); };
    const selInfo = () => { const n = [...SEL].reduce((a, id) => { const x = rows.find((y) => y.job_id === id); return a + (x ? info(x).free : 0); }, 0); const el = $('#bpSel'); if (el) el.textContent = SEL.size ? `เลือกแล้ว ${SEL.size} JOB (รวม ${n} ตู้)` : 'เลือกหลาย JOB ของลูกค้ารายเดียวกันได้'; const b = $('#bpBill'); if (b) b.disabled = !SEL.size; const nb = $('#bpNew'); if (nb) nb.disabled = mode === 'jobs' && !SEL.size; const db = $('#bpDel'); if (db) { db.disabled = !SEL.size; db.textContent = `🗑 ลบที่เลือก (${SEL.size})`; } const xb = $('#bpXls'); if (xb) xb.textContent = SEL.size ? `📊 EXPORT EXCEL (${SEL.size} ที่เลือก)` : '📊 EXPORT EXCEL'; };
    const draw = () => { const tb = $('#bpBody'); if (!tb) return; const v = view(); const pages = Math.max(1, Math.ceil(v.length / PS)); pageNo = Math.min(Math.max(1, pageNo), pages); const vis = v.slice((pageNo - 1) * PS, pageNo * PS);
      tb.innerHTML = vis.map((x) => { const b = info(x); const t = ST[b.st], py = PY[b.pay]; const amt = (k) => (b.inv.length ? blF(b[k]) : '<span class="muted">-</span>');
        return `<tr><td class="c"><input type="checkbox" data-bsel="${x.job_id}" ${SEL.has(x.job_id) ? 'checked' : ''} ${b.free ? '' : 'disabled'} aria-label="เลือก JOB ${h(x.job_no || '')}"></td><td class="nowrap">${hlDMY(x.job_date)}</td><td class="nowrap b mono"><a href="javascript:void(0)" data-jv="${x.job_id}">${h(x.job_no || '-')}</a></td><td class="ell" style="max-width:200px">${h(x.customer_name)}</td><td class="b">${h(x.bl_no)}</td><td class="c b">${b.n}</td>
          <td class="r">${amt('total')}${b.shared ? '<div class="xs muted">รวม JOB อื่นใน INVOICE</div>' : ''}</td><td class="r">${amt('wht')}</td><td class="r b">${amt('net')}</td>
          <td data-bst="${x.job_id}"><span class="badge ${t[1]}">${t[0]}${b.st === 'PART' ? ` ${Math.min(b.n, b.n - b.free)}/${b.n} ตู้` : ''}</span>${b.inv.length ? `<div class="xs muted nowrap">${h(b.inv.map((i) => i.invoice_no || 'ร่าง').join(', '))}</div>` : ''}</td>
          <td>${py ? `<span class="badge ${py[1]}">${py[0]}</span>` : '<span class="muted">-</span>'}</td>
          <td class="nowrap"><button class="btn btn-sm btn-p" data-bill="${x.job_id}" ${b.free ? '' : 'disabled'}>💰 วางบิล</button>${sa ? ` <button class="btn btn-sm btn-r" data-bdel="${x.job_id}" ${b.inv.length ? 'disabled title="มี INVOICE แล้ว — ลบไม่ได้"' : 'title="ลบออกจากรายงานการวางบิล (JOB ต้นทางไม่ถูกลบ)"'}>🗑 ลบ</button>` : ''}${b.drafts.map((i) => ` <button class="btn btn-sm" data-dr="${i.id}" title="เปิดร่าง INVOICE แก้ไขต่อ">✏️ ร่าง</button>`).join('')}${b.posted.map((i) => ` <button class="btn btn-sm" data-dr="${i.id}" title="เปิด ${h(i.invoice_no)}">👁</button>`).join('')}</td></tr>`; }).join('')
        || `<tr><td colspan="12" class="empty">${rows.length ? 'ไม่มี JOB ที่รอสร้าง INVOICE ตามเงื่อนไข' : 'ยังไม่มี JOB ที่ปิดงานแล้ว'}</td></tr>`;
      { const tw = $('#bpTcW'); if (tw) tw.textContent = rows.filter((x) => info(x).free > 0).length; }
      $('#bpPager').innerHTML = `<span class="muted small">ทั้งหมด ${v.length} JOB · หน้า ${pageNo}/${pages}</span><button class="btn btn-sm" id="bpPrev" ${pageNo <= 1 ? 'disabled' : ''}>‹</button><button class="btn btn-sm" id="bpNext" ${pageNo >= pages ? 'disabled' : ''}>›</button>`;
      $('#bpPrev').onclick = () => { pageNo--; draw(); }; $('#bpNext').onclick = () => { pageNo++; draw(); };
      $$('#bpBody [data-bsel]').forEach((cb) => cb.onchange = () => { const id = cb.dataset.bsel; if (cb.checked) { if (SEL.size && cust([...SEL][0]) !== cust(id)) { cb.checked = false; return T.toast('เลือกได้เฉพาะ JOB ของลูกค้ารายเดียวกัน', 'warn'); } SEL.add(id); } else SEL.delete(id); selInfo(); });
      $$('#bpBody [data-bill]').forEach((b) => b.onclick = () => openBill([b.dataset.bill]));
      $$('#bpBody [data-bdel]').forEach((b) => b.onclick = () => delJobs([b.dataset.bdel]));
      $$('#bpBody [data-dr]').forEach((b) => b.onclick = () => openInv(b.dataset.dr));
      $$('#bpBody [data-jv]').forEach((a) => a.onclick = (e) => { e.preventDefault(); jobEditDialog(a.dataset.jv, null, { view: true }); });
      const all = $('#bpAll'); if (all) all.checked = false; selInfo(); };
    const load = async () => { const my = ++seq; try {
      const d = await T.auth('tnj_bill_board', { p: { date_from: F.from || null, date_to: F.to || null } }, { silent: true }); if (my !== seq || !$('#bpBody')) return; rows = d.rows || [];
      { const ids = new Set(rows.filter((x) => info(x).free).map((x) => x.job_id)); [...SEL].forEach((id) => { if (!ids.has(id)) SEL.delete(id); }); }
      const cs = [...new Map(rows.map((x) => [String(x.customer_name || '').trim().toLowerCase(), x.customer_name])).entries()].sort((a, b) => String(a[1]).localeCompare(String(b[1])));
      const sel = $('#bpCust'); if (sel) { sel.innerHTML = '<option value="">ทั้งหมด</option>' + cs.map(([k, n]) => `<option value="${h(k)}" ${k === F.cust ? 'selected' : ''}>${h(n)}</option>`).join(''); cbSelect(sel, 'ทั้งหมด · พิมพ์ค้นหา CODE / ชื่อลูกค้า'); sel._cbSync(); } draw();
    } catch (e) { if (my !== seq) return; const tb = $('#bpBody'); if (tb) tb.innerHTML = `<tr><td colspan="12" class="empty">${blMissing(e) ? 'ต้องติดตั้ง SQL RUN-34 ก่อนใช้งาน' : h(T.parseErr(e).text)}</td></tr>`; } };
    const drawDrafts = () => { const tb = $('#bdBody'); if (!tb) return;
      tb.innerHTML = drafts.map((x, i) => `<tr data-did="${x.id}"><td class="c">${i + 1}</td><td class="b mono nowrap">${x.invoice_no ? `${h(x.invoice_no)}<div class="xs muted">ย้อนกลับแก้ไข (เลขเดิม)</div>` : '— ร่าง —'}</td><td class="nowrap">${hlDMY(x.invoice_date)}</td><td>${h(x.customer_name)}</td><td class="xs">${h((x.job_nos || []).join(', '))}</td><td class="r">${blF(x.subtotal)}</td><td class="r">${blF(x.wht_amount)}</td><td class="r b">${blF(x.grand_total)}</td><td>${blBadge(x.status)}</td>
        <td class="nowrap"><button class="btn btn-sm btn-p" data-de="${x.id}">✏️ แก้ไข</button> <button class="btn btn-sm" data-dp="${x.id}">📄 PDF</button></td></tr>`).join('') || '<tr><td colspan="10" class="empty">ไม่มี INVOICE ร่าง — กด + สร้าง INVOICE เพื่อเลือก JOB ที่ปิดงานแล้ว</td></tr>';
      $('#bdSum').innerHTML = `<span class="muted small">ร่าง ${drafts.length} รายการ · ยอดสุทธิรวม ${blF(blR2(drafts.reduce((a, x) => a + (Number(x.grand_total) || 0), 0)))}</span>`;
      $$('#bdBody [data-de]').forEach((b) => b.onclick = () => openInv(b.dataset.de));
      $$('#bdBody [data-dp]').forEach((b) => b.onclick = async () => { try { T.loading(true); const d = await T.auth('tnj_inv_get', { p_id: b.dataset.dp }, { silent: true }); const co = d.company || {}; const go2 = (c) => blPreview(blInvDoc(d, c, 'DRAFT'), d.invoice_no || 'INVOICE (ร่าง)'); if (co.company_name) go2(co); else T.auth('tnj_inv_company_get', {}, { silent: true }).then(go2).catch(() => go2({})); } catch (er) { blErr(er); } finally { T.loading(false); } }); };
    const loadDrafts = async () => { const my = ++dseq; try { const d = await T.auth('tnj_inv_list', { p: { q: '', status: 'DRAFT', date_from: '', date_to: '' } }, { silent: true }); if (my !== dseq || !$('#bdBody')) return; drafts = (d.rows || []).filter((x) => x.status === 'DRAFT'); drawDrafts(); }
      catch (e) { if (my !== dseq) return; const tb = $('#bdBody'); if (tb) tb.innerHTML = `<tr><td colspan="10" class="empty">${blMissing(e) ? 'ต้องติดตั้ง SQL RUN-31 ก่อนใช้งาน' : h(T.parseErr(e).text)}</td></tr>`; } };
    const setMode = (m) => { mode = m; const j = m === 'jobs'; $('#bdCard').hidden = j; $('#bpWrap').hidden = !j; $('#bpBack').hidden = true; $('#bpDel').hidden = !j || !sa; /* local196: ซ่อนปุ่ม ← กลับรายการร่าง (ฟังก์ชัน / ข้อมูล INVOICE ร่างเดิมคงไว้) */ $('#bpXls').hidden = !j; $('#bpRep').hidden = j;
      if (j) { SEL.clear(); load(); } $('#bpNew').textContent = j ? '💰 สร้าง INVOICE จาก JOB ที่เลือก' : '+ สร้าง INVOICE'; selInfo(); $('#bpBadge').textContent = j ? 'เลือก JOB ที่ปิดงานแล้ว (ลูกค้ารายเดียวกัน)' : 'INVOICE ร่าง · ยังไม่ POST'; if (!j) { SEL.clear(); selInfo(); draw(); } };
    const refresh = () => { SEL.clear(); load(); loadDrafts(); };
    const back = () => { setMode('draft'); refresh(); };
    const openInv = (id) => { const m = T.modal({ title: '💰 INVOICE / ใบแจ้งหนี้', size: 'w bl-modal', noMask: true, body: '<div id="ivHost"></div>' }); blInvEditor($('#ivHost', m.el), id, { modal: m, onChange: refresh, closeOnSave: back }); };
    const openBill = async (ids) => { ids = [...new Set(ids)]; if (!ids.length) return T.toast('กรุณาติ๊กเลือก JOB ที่ต้องการวางบิล', 'warn');
      if (new Set(ids.map(cust)).size > 1) return T.toast('เลือกได้เฉพาะ JOB ของลูกค้ารายเดียวกัน', 'warn');
      let src; try { T.loading(true); src = await T.auth('tnj_inv_source', { p_job_ids: ids }, { silent: true }); } catch (e) { return blErr(e); } finally { T.loading(false); }
      const links = [], jobs = new Map(), full = [];
      (src.jobs || []).forEach((j) => { jobs.set(j.id, j); const lk = j.links || []; const free = hlContainers(Object.assign({}, j, { containers: j.containers || [], timeline: j.timeline || [] })).filter((ct) => !lk.some((l) => (l.container_id || null) === (ct.id || null)));
        if (!free.length) full.push(`${j.job_no || ''} (${[...new Set(lk.map((l) => l.invoice_no || 'ร่าง'))].join(', ')})`); free.forEach((ct) => links.push({ job_id: j.id, container_id: ct.id || null })); });
      if (!links.length) return T.toast(`ตู้ของ JOB ที่เลือกอยู่ใน INVOICE แล้วทั้งหมด: ${full.join(' · ')}`, 'warn', 5000);
      if (full.length) T.toast(`ข้าม JOB ที่วางบิลครบแล้ว: ${full.join(' · ')}`, 'warn', 5000);
      const m = T.modal({ title: '💰 สร้าง INVOICE / ใบแจ้งหนี้', size: 'w bl-modal', noMask: true, body: '<div id="ivHost"></div>' });
      blInvEditor($('#ivHost', m.el), 'new', { preset: { links, jobs }, modal: m, onChange: refresh, closeOnSave: back }); };
    // local197: 🗑 ลบ JOB ออกจากรายงานการวางบิล (RUN-48 tnj_bill_hide) · SUPER_ADMIN · เฉพาะ JOB ที่ยังไม่มี INVOICE · ยืนยันพร้อมเลข JOB + จำนวน · JOB ต้นทางไม่ถูกลบ
    const delJobs = async (ids) => { if (!sa) return; ids = [...new Set(ids)]; const list = ids.map((id) => rows.find((y) => y.job_id === id)).filter(Boolean); if (!list.length) return T.toast('กรุณาติ๊กเลือก JOB ที่ต้องการลบ', 'warn');
      const bad = list.filter((x) => info(x).inv.length); if (bad.length) return T.toast(`ลบไม่ได้ — มี INVOICE แล้ว: ${bad.map((x) => x.job_no).join(', ')}`, 'warn', 6000);
      if (!(await T.confirm('🗑 ลบออกจากรายงานการวางบิล', `ลบ <b>${list.length} รายการ</b> ออกจากรายงานการวางบิล:<div class="mono" style="margin:8px 0;max-height:180px;overflow:auto">${list.map((x) => h(x.job_no || '-') + ' · ' + h(x.customer_name || '')).join('<br>')}</div><div class="xs muted">JOB ต้นทางในเมนูงานขนส่งไม่ถูกลบ · ลบได้เฉพาะ JOB ที่ยังไม่มี INVOICE</div>`, `ลบ ${list.length} รายการ`, 'btn-r'))) return;
      try { T.loading(true); const r = await T.auth('tnj_bill_hide', { p_job_ids: list.map((x) => x.job_id) }, { silent: true }); list.forEach((x) => SEL.delete(x.job_id)); T.toast(`ลบออกจากรายงานแล้ว ${Number(r && r.hidden) || list.length} รายการ`, 'ok'); load(); }
      catch (e) { T.toast(blMissing(e) ? 'ต้องติดตั้ง SQL RUN-48 ก่อนใช้งาน' : T.parseErr(e).text, 'err', 6000); } finally { T.loading(false); } };
    const openRep = (tab) => { const m = T.modal({ title: '📊 รายงานการวางบิล', size: 'w bl-modal bl-repm', body: '<div id="blRepHost"></div>', foot: '<button class="btn" data-close>ปิด</button>' });
      pageBilling($('#blRepHost', m.el), { seg: [], q: { tab: tab || 'inv' } }, { popup: true, close: m.close, onChange: refresh }); };
    $('#bpAll').onchange = () => { const cbs = $$('#bpBody [data-bsel]').filter((c) => !c.disabled); if ($('#bpAll').checked) { const lock = SEL.size ? cust([...SEL][0]) : (cbs[0] ? cust(cbs[0].dataset.bsel) : ''); let skip = 0; cbs.forEach((c) => { if (cust(c.dataset.bsel) === lock) { c.checked = true; SEL.add(c.dataset.bsel); } else skip++; }); if (skip) T.toast(`เลือกเฉพาะลูกค้ารายเดียวกัน (ข้าม ${skip} JOB)`, 'warn'); } else cbs.forEach((c) => { c.checked = false; SEL.delete(c.dataset.bsel); }); selInfo(); };
    $('#bpBill').onclick = () => openBill([...SEL]); $('#bpDel').onclick = () => delJobs([...SEL]); $('#bpNew').onclick = () => (mode === 'jobs' ? openBill([...SEL]) : setMode('jobs')); $('#bpBack').onclick = () => setMode('draft'); $('#bpRep').onclick = () => openRep('inv');
    $('#bpXls').onclick = async () => { const v = SEL.size ? rows.filter((x) => SEL.has(x.job_id)) : view(); if (!v.length) return T.toast('ไม่มีข้อมูลสำหรับ Export', 'warn'); try { T.loading(true); await ensureXlsx();
      const aoa = [['วันที่งาน', 'JOB', 'ลูกค้า', 'B/L, BOOKING', 'จำนวนตู้', 'ยอดรวม', 'WHT 1%', 'ยอดสุทธิ', 'สถานะ INVOICE', 'เลข INVOICE', 'สถานะชำระเงิน']].concat(v.map((x) => { const b = info(x); return [hlDMY(x.job_date), x.job_no, x.customer_name, x.bl_no, b.n, b.inv.length ? b.total : '', b.inv.length ? b.wht : '', b.inv.length ? b.net : '', ST[b.st][0], b.inv.map((i) => i.invoice_no || 'ร่าง').join(', '), b.pay ? PY[b.pay][0] : '']; }));
      const ws = XLSX.utils.aoa_to_sheet(aoa); ws['!cols'] = [11, 14, 28, 18, 9, 13, 10, 13, 16, 26, 14].map((w) => ({ wch: w })); const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'รายงานการวางบิล'); XLSX.writeFile(wb, `TransportNJ_Billing_Jobs_${flBkkToday()}.xlsx`); T.toast(`Export ${v.length} JOB`, 'ok'); } catch (e) { T.err(e); } finally { T.loading(false); } };
    const go = () => { const f2 = $('#bpFrom').value, t2 = $('#bpTo').value; const reload = f2 !== F.from || t2 !== F.to; F.q = $('#bpQ').value.trim(); F.st = $('#bpSt').value; F.cust = $('#bpCust').value; F.from = f2; F.to = t2; pageNo = 1; if (reload) load(); else draw(); };
    $('#bpGo').onclick = go; $('#bpQ').addEventListener('input', T.debounce(() => { if (!$('#bpQ')) return; F.q = $('#bpQ').value.trim(); pageNo = 1; draw(); }, 200)); $('#bpSt').onchange = go; $('#bpCust').onchange = go;
    // local198: 📑 ใบสรุปวางบิล — รายการใบวางบิล (NJTRBL) ทั้งหมดจาก tnj_bill_list เดิม · ดู / PDF / พิมพ์ = ฟังก์ชันเดิม (หน้าใบวางบิล · blBillDoc) · ไม่ออกเลขใหม่
    const BN = { q: '', st: '', from: '', to: '' }; let notes = [], nseq = 0, ntab = 'wait';
    const nView = () => { const qq = BN.q.toLowerCase(); return notes.filter((x) => !qq || [x.billing_no, x.customer_name].concat(x.invoice_nos || [], x.job_nos || []).some((v) => String(v || '').toLowerCase().includes(qq))); };
    const drawNotes = () => { const tb = $('#bnBody'); if (!tb) return; const v = nView(); const tn = $('#bpTcN'); if (tn) tn.textContent = notes.length; const act = v.filter((x) => x.status !== 'CANCELLED'); const sm = (k) => blR2(act.reduce((a, x) => a + (Number(x[k]) || 0), 0));
      tb.innerHTML = v.map((x) => `<tr class="${x.status === 'CANCELLED' ? 'cu-off' : ''}"><td class="b mono nowrap"><a href="#/billing/bl/${x.id}">${h(x.billing_no)}</a>${x.status === 'CANCELLED' ? ' <span class="badge red">ยกเลิก</span>' : ''}</td><td class="nowrap">${hlDMY(x.billing_date)}</td><td>${h(x.customer_name)}</td>
        <td class="c">${x.job_count != null ? Number(x.job_count) : '-'}</td><td class="c">${x.invoice_count != null ? Number(x.invoice_count) : (x.invoice_nos || []).length}</td><td class="r">${blF(x.amount_total)}</td><td class="r">${blF(x.wht_total)}</td><td class="r b">${blF(x.net_total)}</td>
        <td class="nowrap"><a class="btn btn-sm" href="#/billing/bl/${x.id}">👁 ดู</a> <button class="btn btn-sm btn-g" data-bnp="${x.id}">⬇ PDF</button> <button class="btn btn-sm" data-bnr="${x.id}">🖨 พิมพ์</button></td></tr>`).join('') || '<tr><td colspan="9" class="empty">ไม่พบใบสรุปวางบิลตามเงื่อนไข</td></tr>';
      $('#bnSum').innerHTML = `<span class="muted small">ทั้งหมด ${v.length} ใบ · ใช้งาน ${act.length} ใบ · ยอดสุทธิ (ไม่รวมยกเลิก) ${blF(sm('net_total'))}</span>`;
      const pdf = async (id, print) => { try { T.loading(true); const d = await T.auth('tnj_bill_get', { p_id: id }, { silent: true }); await blBillPreview(d, ($('#bnForm') || {}).value || bnFormGet(), print); } catch (e) { T.toast(blMissing(e) ? 'ต้องติดตั้ง SQL RUN-31 ก่อนใช้งาน' : T.parseErr(e).text, 'err'); } finally { T.loading(false); } };
      $$('#bnBody [data-bnp]').forEach((b) => b.onclick = () => pdf(b.dataset.bnp, false)); $$('#bnBody [data-bnr]').forEach((b) => b.onclick = () => pdf(b.dataset.bnr, true)); };
    const loadNotes = async () => { const my = ++nseq; try { const d = await T.auth('tnj_bill_list', { p: { q: '', status: BN.st, date_from: BN.from, date_to: BN.to } }, { silent: true }); if (my !== nseq || !$('#bnBody')) return; notes = d.rows || []; drawNotes(); }
      catch (e) { if (my !== nseq) return; const tb = $('#bnBody'); if (tb) tb.innerHTML = `<tr><td colspan="9" class="empty">${blMissing(e) ? 'ต้องติดตั้ง SQL RUN-31 ก่อนใช้งาน' : h(T.parseErr(e).text)}</td></tr>`; } };
    // local207: 📋 รายการ INVOICE — หน้าต่างรายการ INVOICE เดิม (pageBilling tab inv · tnj_inv_list เดิม) แสดงในหน้านี้โดยตรง · ไม่สร้าง Business Logic ใหม่
    let biReload = null, biDone = false, biPre = null, biSeq = 0;
    const biCnt = (n) => { const e = $('#bpTcI'); if (e) e.textContent = n; };
    const biCount = async () => { const my = ++biSeq; try { const d = await T.auth('tnj_inv_list', { p: { q: '', status: '', date_from: '', date_to: '' } }, { silent: true }); if (my !== biSeq) return; if (!biDone) biPre = d; biCnt((d.rows || []).length); } catch (_) { if (my === biSeq) biCnt('-'); } };
    const biShow = () => { const pn = $('#biPane'); if (!pn) return; if (biDone && biReload) return biReload(); biDone = true;
      pageBilling(pn, { seg: [], q: { tab: 'inv' } }, { popup: true, embed: true, pre: biPre, close: () => setTabB('wait'), onChange: refresh, reg: (fn) => { biReload = fn; }, onRows: (rs, all) => { if (all) biCnt(rs.length); } }); biPre = null; };
    const setTabB = (t) => { ntab = t; const n = t === 'notes', iv = t === 'invoices'; $$('[data-btab]').forEach((b) => b.classList.toggle('active', b.dataset.btab === t)); $('#bnPane').hidden = !n; $('#biPane').hidden = !iv; $('#bpActs').style.display = n || iv ? 'none' : ''; $('#bpBadge').style.display = n || iv ? 'none' : '';
      if (n) { $('#bdCard').hidden = true; $('#bpWrap').hidden = true; loadNotes(); } else if (iv) { $('#bdCard').hidden = true; $('#bpWrap').hidden = true; biShow(); } else setMode('jobs'); };
    $$('[data-btab]').forEach((b) => b.onclick = () => setTabB(b.dataset.btab));
    { const bf = $('#bnForm'); if (bf) bf.onchange = () => bnFormSet(bf.value); }
    $('#bnGo').onclick = () => { BN.q = $('#bnQ').value.trim(); BN.st = $('#bnSt').value; BN.from = $('#bnFrom').value; BN.to = $('#bnTo').value; loadNotes(); }; $('#bnSt').onchange = () => $('#bnGo').click();
    $('#bnQ').addEventListener('input', T.debounce(() => { if (!$('#bnQ')) return; BN.q = $('#bnQ').value.trim(); drawNotes(); }, 200)); $('#bnQ').onkeydown = (e) => { if (e.key === 'Enter') $('#bnGo').click(); };
    $('#bnClr').onclick = () => { ['#bnQ', '#bnFrom', '#bnTo', '#bnSt'].forEach((k) => { $(k).value = ''; }); Object.assign(BN, { q: '', st: '', from: '', to: '' }); loadNotes(); };
    $('#bnXls').onclick = async () => { const v = nView(); if (!v.length) return T.toast('ไม่มีข้อมูลสำหรับ Export', 'warn'); try { T.loading(true); await ensureXlsx();
        const aoa = [['เลขที่ใบสรุปวางบิล', 'วันที่ออกเอกสาร', 'ลูกค้า', 'จำนวน JOB', 'จำนวน INVOICE', 'ยอดรวม', 'WHT 1%', 'ยอดสุทธิ', 'สถานะ', 'INVOICE']].concat(v.map((x) => [x.billing_no, hlDMY(x.billing_date), x.customer_name, x.job_count != null ? Number(x.job_count) : '', x.invoice_count != null ? Number(x.invoice_count) : (x.invoice_nos || []).length, Number(x.amount_total), Number(x.wht_total), Number(x.net_total), x.status === 'CANCELLED' ? 'ยกเลิก' : 'ใช้งาน', (x.invoice_nos || []).join(', ')]));
        const ws = XLSX.utils.aoa_to_sheet(aoa); const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'ใบสรุปวางบิล'); XLSX.writeFile(wb, `ใบสรุปวางบิล_${flBkkToday()}.xlsx`); } catch (e) { T.toast('Export ไม่สำเร็จ', 'err'); } finally { T.loading(false); } };
    loadNotes(); biCount(); // นับจำนวนบนแท็บตั้งแต่เปิดหน้า (📋 รายการ INVOICE: ข้อมูลชุดนี้ใช้แสดงตอนเปิด TAB ครั้งแรก — ไม่เรียกซ้ำ)
    setMode('jobs'); loadDrafts(); T.subscribe('tnj:office', T.debounce(() => { if ($('#bpTbl') && !document.querySelector('.bl-modal')) { load(); loadDrafts(); loadNotes(); if (ntab === 'invoices' && biReload) biReload(); else if (!biDone) biCount(); } }, 1500)); // local195: หน้าเริ่มต้น = ตาราง JOB ที่ปิดงานแล้ว / ยังไม่ออก INVOICE (เงื่อนไขเดิม) · ← กลับรายการร่าง = INVOICE ร่างเดิม · ปิดงาน → แสดงทันที (Realtime เดิม)
    if (popTab) openRep(popTab);
  }

  /* ---------- 🧾 ใบเสร็จรับเงิน (RUN-34) — หน้าหลัก = INVOICE ที่ POST แล้ว + ยอดค้าง · 📊 รายงานใบเสร็จ = Popup ---------- */
  const RC_PM = { CASH: 'เงินสด', TRANSFER: 'โอนเงิน', CHEQUE: 'เช็ค', OTHER: 'อื่น ๆ' }; const RC_PS = { UNPAID: ['รอรับเงิน', 'amber'], PARTIAL: ['ชำระบางส่วน', 'blue'], PAID: ['รับชำระแล้ว', 'green'] };
  const rcMissing = (e) => (blMissing(e) ? T.toast('ต้องติดตั้ง SQL RUN-34 ก่อนใช้งาน 🧾 ใบเสร็จรับเงิน', 'err', 6000) : T.err(e));
  // WHT ส่วนของใบเสร็จ (สูตรเดียวกับ Server tnj_rc_save): สัดส่วนตามเงินที่รับ · ใบสุดท้าย = ส่วนที่เหลือ
  const rcWht = (inv, amt) => { const out = blR2(inv.grand_total - inv.paid), rem = Math.max(0, blR2(inv.wht_amount - (inv.paid_wht || 0))); if (!(amt > 0)) return 0; if (blR2(amt) === out) return rem; return inv.grand_total > 0 ? Math.min(blR2(inv.wht_amount * amt / inv.grand_total), rem) : 0; };
  // local189: RECEIPT (FINAL) — หลาย INVOICE = ใบเสร็จ 1 ใบ · 7 คอลัมน์ · เรียง INVOICE ASC · TOTAL แถวเดียว · หลายหน้า = หัวตารางซ้ำ + เลขใบเสร็จทุกหน้า + PAGE n / N
  const RC_PM_EN = { CASH: 'Cash', TRANSFER: 'Bank Transfer', CHEQUE: 'Cheque', OTHER: 'Other' };
  const rcEnWords = (n) => { const o = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'], t = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
    const h3 = (x) => { const w = []; if (x >= 100) { w.push(o[Math.floor(x / 100)] + ' Hundred'); x %= 100; } if (x >= 20) { w.push(t[Math.floor(x / 10)] + (x % 10 ? '-' + o[x % 10] : '')); } else if (x) w.push(o[x]); return w.join(' '); };
    const words = (x) => { if (!x) return 'Zero'; const sc = ['', ' Thousand', ' Million', ' Billion', ' Trillion']; const w = []; let i = 0; while (x > 0) { const c = x % 1000; if (c) w.unshift(h3(c) + sc[i]); x = Math.floor(x / 1000); i++; } return w.join(' '); };
    const v = Math.round(Math.abs(Number(n) || 0) * 100), b = Math.floor(v / 100), st = v % 100; return words(b) + ' Baht' + (st ? ' and ' + words(st) + ' Satang' : '') + ' Only'; };
  T._rcEnWords = rcEnWords;
  const rcCssStr = (x) => '"' + String(x || '').replace(/[\\"]/g, '\\$&').replace(/[\r\n]/g, ' ') + '"';
  // local192: ใบเสร็จแสดงเฉพาะ Service (RUN-45: service_amount) · ใบเสร็จก่อน RUN-45 แสดงตามที่ออกจริง · สูงสุด 15 INVOICE / หน้า · Section ต่อเนื่อง (ไม่มีช่องว่างใหญ่) · Footer + PAGE X / Y ทุกหน้า
  const rcLine = (x) => (x.service_amount != null && x.service_amount !== '')
    ? (() => { const ia = blR2(x.service_amount), wt = blR2(x.wht_amount), pr = blR2(ia - wt); return { ia, wt, pr, net: pr, cum: pr, bal: 0 }; })()
    : { ia: blR2(x.invoice_amount), wt: blR2(x.wht_amount), pr: blR2(x.amount_received), net: blR2(x.grand_total), cum: blR2(x.paid), bal: blR2(x.outstanding) };
  T._rcLine = rcLine;
  const RC_PER_PAGE = 15;
  function rcDoc(r, co) { const iv = r.invoice || {}; const cn = co.company_name || 'N.J. TRANSPORT CO., LTD.';
    const L = ((r.lines && r.lines.length) ? r.lines : (iv.invoice_no ? [Object.assign({}, iv, { invoice_amount: r.invoice_amount, wht_amount: r.wht_amount, amount_received: r.amount_received })] : [])).slice().sort((x, y) => String(x.invoice_no || '').localeCompare(String(y.invoice_no || '')));
    const PL = L.map(rcLine); const sum = (k) => blR2(PL.reduce((a, x) => a + (Number(x[k]) || 0), 0)); const T1 = sum('ia'), T2 = sum('wt'), T3 = sum('pr');
    const rates = [...new Set(L.map((x) => Number(x.wht_rate)).filter((x) => !isNaN(x)))]; const rate = rates.length ? rates.map((x) => x + '%').join(' / ') : '';
    const pm = [RC_PM_EN[r.pay_method] || r.pay_method || '-', r.bank, r.pay_ref ? 'Ref. ' + r.pay_ref : ''].filter(Boolean).map(h).join(' · ');
    // A4: @page margin 0 (ไม่มี URL / วันที่ของ Browser) · 1 หน้า = .rcp ขอบใน 9mm · Footer ชิดล่างของแต่ละหน้า · เนื้อหาต่อเนื่องระยะ 10px
    const css = `@page{size:A4 portrait;margin:0}html,body{margin:0;background:#fff}
      .rcp{width:210mm;min-height:296mm;padding:9mm 9mm 8mm;box-sizing:border-box;display:flex;flex-direction:column;page-break-after:always;break-after:page;position:relative}.rcp.last{page-break-after:auto;break-after:auto}
      .rcp .doc.rc{width:192mm;margin:0 auto;flex:1;display:flex;flex-direction:column}.rc .row{margin-top:10px}.rc table.it{margin-top:10px}.rc .ft{margin-top:10px}
      @media screen{body{background:#E5E7EB}.rcp{margin:0 auto 12px;background:#fff;box-shadow:0 1px 4px rgba(15,23,42,.18)}}
      .rc .dt .v.no{color:#0F172A;font-weight:800;font-size:13px}.rc .dt{flex:.72}table.it.rct th{white-space:nowrap}table.it.rct td{height:auto;vertical-align:middle;padding:5px 7px}table.it.rct tr.tot td{background:#EAF2FF;color:#0F2B4C}
      .rc .rm{white-space:normal;line-height:1.6;min-height:0}.rc .rm .k{font-weight:700;color:#0F2B4C}.rc .rm .sm{color:#475569;font-size:10.5px;margin-top:6px;border-top:1px dashed #C9D6EA;padding-top:5px}.rc .sum span:first-child{font-weight:700}
      .rc .sigwrap{margin-top:10px;page-break-inside:avoid;break-inside:avoid}.rc .sig.rsig{margin-top:0}.rc .rsig>div{flex:1 1 0;min-width:0;text-align:left;min-height:0;padding:9px 12px 10px;display:flex;flex-direction:column}
      .rc .rsig b{display:block;color:#0F2B4C;letter-spacing:.3px;margin:0;height:16px;line-height:16px}.rc .rsig .sub{height:15px;line-height:15px;font-size:10px;color:#334155;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .rc .rsig .line{margin:34px 0 4px;border-top:1px dotted #64748B}.rc .rsig .ct{text-align:center;font-size:10px;color:#334155;height:14px;line-height:14px}.rc .rsig .dtl{margin-top:8px;font-size:10px;height:14px;line-height:14px;white-space:nowrap}
      .rc .rfw{margin-top:auto;padding-top:10px}.rc .rft{display:flex;align-items:flex-end;gap:10px;font-size:10px;color:#334155}.rc .rft b{color:#0F2B4C;font-size:11px}.rc .rft .pg{margin-left:auto;font-weight:700;color:#0F2B4C;white-space:nowrap}.rc .bar{margin-top:5px}`;
    const head = `${blCoHtml(co, 'ใบเสร็จรับเงิน / RECEIPT')}<div class="row">${blCustBox(r)}<div class="box dt"><span class="lb">RECEIPT DETAILS</span><div class="kv"><div class="k">Receipt No. :</div><div class="v no">${h(r.receipt_no || '-')}</div><div class="k">Receipt Date :</div><div class="v">${hlDMY(r.receipt_date)}</div></div></div></div>`;
    const th = '<thead><tr><th class="c" style="width:10mm">No.</th><th style="width:31mm">Invoice</th><th class="c" style="width:22mm">Invoice Date</th><th>Transport Charge</th><th class="r" style="width:26mm">Invoice Amount</th><th class="r" style="width:24mm">Withholding Tax</th><th class="r" style="width:28mm">Payment Received</th></tr></thead>';
    const row = (i) => `<tr><td class="c">${i + 1}</td><td class="nowrap">${h(L[i].invoice_no || '-')}</td><td class="c nowrap">${hlDMY(L[i].invoice_date)}</td><td>Transportation Service</td><td class="r">${blF(PL[i].ia)}</td><td class="r">${blF(PL[i].wt)}</td><td class="r">${blF(PL[i].pr)}</td></tr>`;
    const tot = `<tr class="tot"><td></td><td></td><td></td><td class="c">TOTAL</td><td class="r">${blF(T1)}</td><td class="r">${blF(T2)}</td><td class="r">${blF(T3)}</td></tr>`;
    const tail = `<div class="ft"><div class="rm"><div><span class="k">Payment Method :</span> ${pm}</div><div><span class="k">Amount in Words :</span> ${h(rcEnWords(T3))}</div>${r.note ? `<div><span class="k">Remark :</span> ${h(r.note)}</div>` : ''}
        <div class="sm">Invoice Net Amount ${blF(sum('net'))} · Cumulative Payment ${blF(sum('cum'))} · Balance ${blF(sum('bal'))}</div></div>
        <div class="sum"><div><span>Invoice Amount</span><b>${blF(T1)}</b></div><div><span>Withholding Tax${rate ? ' (' + h(rate) + ')' : ''}</span><span>${blF(T2)}</span></div><div class="g"><span>Payment Received</span><span>${blF(T3)}</span></div></div></div>
      <div class="sigwrap"><div class="sig rsig"><div><b>PAYER SIGNATURE</b><div class="sub">&nbsp;</div><div class="line"></div><div class="ct">Signature / Printed Name</div><div class="dtl">Date: ________ / ________ / ____________</div></div>
        <div><b>AUTHORIZED RECEIVER</b><div class="sub">For ${h(cn)}</div><div class="line"></div><div class="ct">Signature / Printed Name</div><div class="dtl">Date: ${hlDMY(r.receipt_date)}</div></div></div></div>`;
    const chunks = []; for (let i = 0; i < L.length; i += RC_PER_PAGE) chunks.push(L.slice(i, i + RC_PER_PAGE).map((_, k) => i + k)); if (!chunks.length) chunks.push([]);
    const NP = chunks.length;
    const pages = chunks.map((ix, p) => { const last = p === NP - 1;
      return `<div class="rcp${last ? ' last' : ''}" data-page="${p + 1}"><div class="doc rc">${head}<table class="it rct">${th}<tbody>${ix.map(row).join('')}${last ? tot : ''}</tbody></table>${last ? tail : ''}
        <div class="rfw"><div class="rft"><div><b>${h(cn)}</b><div>This receipt confirms the payment recorded above.</div></div><span class="pg">PAGE ${p + 1} / ${NP}</span></div><div class="bar"></div></div></div></div>`; }).join('');
    return `<!doctype html><html><head><meta charset="utf-8"><title>${h(r.receipt_no || 'RECEIPT')} - ${h(r.customer_name || '')}</title><style>${blDocCss}${css}</style></head><body>${r.status === 'CANCELLED' ? '<div class="wm">CANCELLED</div>' : ''}${pages}</body></html>`; }
  const rcBaht = (n) => { const d = ['', 'หนึ่ง', 'สอง', 'สาม', 'สี่', 'ห้า', 'หก', 'เจ็ด', 'แปด', 'เก้า'], u = ['', 'สิบ', 'ร้อย', 'พัน', 'หมื่น', 'แสน'];
    const part = (s) => { let t = ''; const L = s.length; for (let i = 0; i < L; i++) { const x = +s[i], p = L - i - 1; if (!x) continue; if (p === 1 && x === 1) t += 'สิบ'; else if (p === 1 && x === 2) t += 'ยี่สิบ'; else if (p === 0 && x === 1 && L > 1) t += 'เอ็ด'; else t += d[x] + u[p]; } return t; };
    const big = (s) => { s = String(s).replace(/^0+/, '') || '0'; if (s === '0') return 'ศูนย์'; let t = ''; while (s.length > 6) { const hd = s.slice(0, s.length - 6); t += big(hd) + 'ล้าน'; s = s.slice(s.length - 6); s = s.replace(/^0+/, ''); if (!s) return t; } return t + part(s); };
    const v = Math.round((Number(n) || 0) * 100), b = Math.floor(v / 100), st = v % 100; return big(String(b)) + 'บาท' + (st ? part(String(st)) + 'สตางค์' : 'ถ้วน'); };
  T._rcBaht = rcBaht;
  async function rcOpen(id, print) { try { T.loading(true); const d = await T.auth('tnj_rc_get', { p_id: id }, { silent: true }); blPreview(rcDoc(d, d.company || {}), d.receipt_no); if (print) { const b = $('#blPrint'), f = $('#blFrame'); if (b && f) f.addEventListener('load', () => b.click(), { once: true }); } } catch (e) { rcMissing(e); } finally { T.loading(false); } }
  T._rcDoc = rcDoc; // ใช้ทดสอบ
  function rcForm(inv, onDone) { const today = flBkkToday(); let saved = null, busy = false; const out = blR2(inv.outstanding); const req = 'rc-' + (crypto.randomUUID ? crypto.randomUUID() : Date.now() + '-' + Math.random());
    T.modal({ title: '🧾 ออกใบเสร็จรับเงิน', size: 'cu-m rc-m', noMask: true, body: `<div class="rc-inv"><div><span>ลูกค้า</span><b>${h(inv.customer_name)}</b></div><div><span>INVOICE</span><b class="mono">${h(inv.invoice_no)}</b></div><div><span>JOB</span><b>${h((inv.job_nos || []).join(', ') || '-')}</b></div>
        <div><span>ยอดสุทธิ INVOICE</span><b>${blF(inv.grand_total)}</b></div><div><span>รับชำระแล้ว</span><b>${blF(inv.paid)}</b></div><div><span>คงค้าง</span><b class="bl-due">${blF(out)}</b></div>${inv.service_total != null ? `<div><span>Service (บาท)</span><b>${blF(inv.service_total)}</b></div><div><span>Advance (บาท)</span><b>${blF(inv.advance_total)}</b></div><div><span>ใบเสร็จ (Service − WHT)</span><b>${blF(blR2(Number(inv.service_total) - Number(inv.wht_amount)))}</b></div>` : ''}</div>
      <div class="cu-grid mt1"><div class="field"><label>Receipt Date <span class="req">*</span></label><input type="date" class="inp" id="rc_date" value="${today}"></div>
        <div class="field"><label>จำนวนเงินที่รับจริง (บาท) <span class="req">*</span></label><input type="number" min="0.01" step="0.01" class="inp r" id="rc_amt" value="${out}" disabled title="ใบเสร็จออกเต็มยอด INVOICE"></div>
        <div class="field"><label>ช่องทางชำระ <span class="req">*</span></label><select class="inp" id="rc_pm">${Object.entries(RC_PM).map(([k, l]) => `<option value="${k}" ${k === 'TRANSFER' ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
        <div class="field"><label>เลขอ้างอิง (เลขที่โอน / เช็ค)</label><input class="inp" id="rc_ref" maxlength="120"></div><div class="field"><label>ธนาคาร</label><input class="inp" id="rc_bank" maxlength="120"></div>
        <div class="field"><label>หัก ณ ที่จ่าย (ส่วนของใบเสร็จนี้)</label><input class="inp r" id="rc_wht" disabled></div><div class="field cu-full"><label>หมายเหตุ</label><textarea class="inp" id="rc_note" rows="2" maxlength="1000"></textarea></div></div>
      <div class="xs muted">ออกเต็มยอด INVOICE · ใบเสร็จแสดงเฉพาะ Service (ไม่รวม Advance) · WHT ไม่หักซ้ำ · ออกเลข RCTYYMM-##### ตาม Receipt Date เมื่อกดบันทึก</div><div class="alert err hidden" id="rcErr"></div><div class="alert info hidden" id="rcOk"></div>`,
      foot: '<button class="btn" data-close>ปิด</button><button class="btn" id="rcPv" disabled>📄 Preview PDF</button><button class="btn" id="rcPr" disabled>🖨 PRINT</button><button class="btn btn-p" id="rcGo">💾 บันทึก</button>',
      onOpen: (el, close) => { const amt = $('#rc_amt', el); const upd = () => { $('#rc_wht', el).value = blF(rcWht(inv, Number(amt.value) || 0)); }; amt.oninput = upd; upd();
        const err = (m) => { const e = $('#rcErr', el); e.textContent = m ? '⚠ ' + m : ''; e.classList.toggle('hidden', !m); };
        const pv = (print) => { if (!saved) return; T.auth('tnj_rc_get', { p_id: saved.id }, { silent: true }).then((d) => { blPreview(rcDoc(d, d.company || {}), d.receipt_no); if (print) setTimeout(() => { const b = $('#blPrint'), f = $('#blFrame'); if (b && f) f.addEventListener('load', () => b.click(), { once: true }); }, 0); }).catch(rcMissing); };
        $('#rcPv', el).onclick = () => pv(false); $('#rcPr', el).onclick = () => pv(true);
        $('#rcGo', el).onclick = async () => { if (saved || busy) return; const a = blR2(amt.value); if (!$('#rc_date', el).value) return err('กรุณาระบุ Receipt Date'); if (!(a > 0)) return err('จำนวนเงินที่รับต้องมากกว่า 0'); if (a > out) return err(`จำนวนเงินเกินยอดค้างชำระ (ค้าง ${blF(out)} บาท)`);
          busy = true; const bt = $('#rcGo', el); bt.disabled = true; err('');
          try { saved = await T.auth('tnj_rc_save', { p: { invoice_id: inv.id, receipt_date: $('#rc_date', el).value, amount_received: a, pay_method: $('#rc_pm', el).value, pay_ref: $('#rc_ref', el).value, bank: $('#rc_bank', el).value, note: $('#rc_note', el).value, request_id: req } }, { silent: true });
            $$('input,select,textarea', el).forEach((x) => { x.disabled = true; }); $('#rcPv', el).disabled = false; $('#rcPr', el).disabled = false; bt.textContent = '✅ บันทึกแล้ว';
            const ok = $('#rcOk', el); const sv = (saved.lines || []).map(rcLine)[0]; ok.innerHTML = `ออกใบเสร็จ <b>${h(saved.receipt_no)}</b> แล้ว · ${sv ? `Service ${blF(sv.ia)} · WHT ${blF(sv.wt)} · Payment Received ${blF(sv.pr)}` : `รับเงิน ${blF(saved.amount_received)} · WHT ${blF(saved.wht_amount)}`} · คงค้าง ${blF(saved.invoice.outstanding)}`; ok.classList.remove('hidden'); T.toast(`ออกใบเสร็จ ${saved.receipt_no} แล้ว ✓`, 'ok'); if (onDone) onDone(saved); }
          catch (e) { err(blMissing(e) ? 'ต้องติดตั้ง SQL RUN-34 ก่อนใช้งาน' : T.parseErr(e).text); bt.disabled = false; } finally { busy = false; } }; } }); }
  function rcReport(onChange) { const F = { q: '', status: '', from: blMonthStart(), to: flBkkToday() }; let rows = [], seq = 0;
    const m = T.modal({ title: '📊 รายงานใบเสร็จรับเงิน', size: 'w bl-modal bl-repm', body: `<div class="flex flex-wrap bl-ptop"><span class="grow"></span><button class="btn btn-p" id="rrNew">🧾 ออกใบเสร็จรับเงิน</button></div>
      <div class="card card-b bl-filter"><div class="flex flex-wrap"><div class="field"><label>ค้นหา</label><input class="inp" id="rrQ" placeholder="เลขใบเสร็จ / INVOICE / ลูกค้า / JOB"></div><div class="field"><label>ตั้งแต่วันที่</label><input type="date" class="inp" id="rrFrom" value="${F.from}"></div><div class="field"><label>ถึงวันที่</label><input type="date" class="inp" id="rrTo" value="${F.to}"></div>
        <div class="field"><label>สถานะ</label><select class="inp" id="rrSt"><option value="">ทั้งหมด</option><option value="ACTIVE">ใช้งาน</option><option value="CANCELLED">ยกเลิก</option></select></div><div class="field"><label>&nbsp;</label><button class="btn btn-p" id="rrGo">🔎 ค้นหา</button></div><div class="field"><label>&nbsp;</label><button class="btn btn-g" id="rrXls">📊 EXPORT EXCEL</button></div></div></div>
      <div class="card"><div class="tbl-wrap"><table class="tbl bl-tbl" id="rrList"><tbody><tr><td class="empty">กำลังโหลด...</td></tr></tbody></table></div><div class="pager" id="rrSum"></div></div>`, foot: '<button class="btn" data-close>ปิด</button>' });
    const draw = () => { const t = $('#rrList'); if (!t) return; const v = rows; const sm = (k) => blR2(v.filter((x) => x.status === 'ACTIVE').reduce((a, x) => a + (Number(x[k]) || 0), 0));
      t.innerHTML = `<thead><tr><th class="c">ลำดับ</th><th>เลขใบเสร็จ</th><th>Receipt Date</th><th>เลข INVOICE</th><th>ลูกค้า</th><th>JOB</th><th class="r">ยอดรับเงินจริง</th><th class="r">WHT</th><th>ช่องทางชำระ</th><th>สถานะ</th><th>จัดการ</th></tr></thead><tbody>
        ${v.map((x, i) => `<tr class="${x.status === 'CANCELLED' ? 'cu-off' : ''}"><td class="c">${i + 1}</td><td class="b mono nowrap"><a href="javascript:void(0)" data-rv="${x.id}">${h(x.receipt_no)}</a></td><td class="nowrap">${hlDMY(x.receipt_date)}</td><td class="mono xs" style="max-width:220px">${h(x.invoice_no)}${Number(x.invoice_count) > 1 ? ` <span class="badge blue">${Number(x.invoice_count)} INVOICE</span>` : ''}</td><td>${h(x.customer_name)}</td><td class="xs">${h((x.job_nos || []).join(', '))}</td>
          <td class="r b">${blF(x.amount_received)}</td><td class="r">${blF(x.wht_amount)}</td><td>${h(RC_PM[x.pay_method] || x.pay_method)}${x.pay_ref ? `<div class="xs muted">${h(x.pay_ref)}</div>` : ''}</td>
          <td>${x.status === 'CANCELLED' ? `<span class="badge red">ยกเลิก</span><div class="xs muted">${h(x.cancel_reason || '')}</div>` : Number(x.outstanding) > 0.004 ? '<span class="badge blue">บางส่วน</span>' : '<span class="badge green">ครบถ้วน</span>'}</td>
          <td class="nowrap"><button class="btn btn-sm" data-rv="${x.id}">📄 PDF</button>${x.status === 'ACTIVE' ? ` <button class="btn btn-sm btn-r" data-rx="${x.id}">⛔ ยกเลิก</button>` : ''}</td></tr>`).join('') || '<tr><td colspan="11" class="empty">ไม่มีใบเสร็จในช่วงที่เลือก</td></tr>'}
        ${v.length ? `<tr class="bl-tot"><td colspan="6">รวม ${v.filter((x) => x.status === 'ACTIVE').length} ใบ (ไม่รวมที่ยกเลิก)</td><td class="r">${blF(sm('amount_received'))}</td><td class="r">${blF(sm('wht_amount'))}</td><td colspan="3"></td></tr>` : ''}</tbody>`;
      $('#rrSum').innerHTML = `<span class="muted small">ทั้งหมด ${v.length} รายการ</span>`;
      $$('#rrList [data-rv]').forEach((b) => b.onclick = (e) => { e.preventDefault(); rcOpen(b.dataset.rv); });
      $$('#rrList [data-rx]').forEach((b) => b.onclick = async () => { const why = await T.prompt('ยกเลิกใบเสร็จ', 'เหตุผลการยกเลิก (ยอดค้างชำระจะกลับมา · เลขเดิมไม่นำกลับมาใช้)'); if (!why) return; try { T.loading(true); await T.auth('tnj_rc_cancel', { p_id: b.dataset.rx, p_reason: why }, { silent: true }); T.toast('ยกเลิกใบเสร็จแล้ว', 'ok'); load(); if (onChange) onChange(); } catch (e) { rcMissing(e); } finally { T.loading(false); } }); };
    const load = async () => { const my = ++seq; try { const d = await T.auth('tnj_rc_list', { p: { q: F.q, status: F.status, date_from: F.from, date_to: F.to } }, { silent: true }); if (my !== seq || !$('#rrList')) return; rows = d.rows || []; draw(); }
      catch (e) { const t = $('#rrList'); if (t) t.innerHTML = `<tbody><tr><td class="empty">${blMissing(e) ? 'ต้องติดตั้ง SQL RUN-34 ก่อนใช้งาน' : h(T.parseErr(e).text)}</td></tr></tbody>`; } };
    const go = () => { F.q = $('#rrQ').value.trim(); F.status = $('#rrSt').value; F.from = $('#rrFrom').value; F.to = $('#rrTo').value; load(); };
    $('#rrGo').onclick = go; $('#rrSt').onchange = go; $('#rrQ').onkeydown = (e) => { if (e.key === 'Enter') go(); }; $('#rrNew').onclick = () => { m.close(); T.toast('ติ๊กเลือก INVOICE ที่ต้องการรับชำระ แล้วกด 🧾 ออกใบเสร็จรับเงิน', 'info'); };
    $('#rrXls').onclick = async () => { if (!rows.length) return T.toast('ไม่มีข้อมูลสำหรับ Export', 'warn'); try { T.loading(true); await ensureXlsx();
      const aoa = [['ลำดับ', 'เลขใบเสร็จ', 'วันที่รับเงิน', 'เลข INVOICE', 'ลูกค้า', 'JOB', 'ยอดรับเงินจริง', 'WHT', 'ช่องทางชำระ', 'เลขอ้างอิง', 'สถานะ']].concat(rows.map((x, i) => [i + 1, x.receipt_no, hlDMY(x.receipt_date), x.invoice_no, x.customer_name, (x.job_nos || []).join(', '), Number(x.amount_received), Number(x.wht_amount), RC_PM[x.pay_method] || x.pay_method, x.pay_ref || '', x.status === 'CANCELLED' ? 'ยกเลิก' : 'ใช้งาน']));
      const ws = XLSX.utils.aoa_to_sheet(aoa); ws['!cols'] = [7, 18, 12, 17, 28, 22, 14, 10, 12, 16, 9].map((w) => ({ wch: w })); const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'รายงานใบเสร็จ'); XLSX.writeFile(wb, `TransportNJ_Receipts_${flBkkToday()}.xlsx`); T.toast(`Export ${rows.length} รายการ`, 'ok'); } catch (e) { T.err(e); } finally { T.loading(false); } };
    load(); }
  // local189: เลือกหลาย INVOICE = ใบเสร็จ 1 ใบ เลขเดียว (RCTYYMM-#####) · Receipt Date เดียวกัน · รับเต็มยอดคงค้างแต่ละ INVOICE · บันทึก Transaction เดียวที่ Server (ผิด 1 ใบ = ไม่บันทึกทั้งชุด)
  const rcKey = (x) => String(x.customer_name || '').trim().toLowerCase() + '|' + String(x.customer_tax_id || '').replace(/\D/g, '');
  function rcBatch(list, onDone) { const today = flBkkToday(); let busy = false, saved = null, seen = false; const req = 'rcm-' + (crypto.randomUUID ? crypto.randomUUID() : Date.now() + '-' + Math.random());
    list = list.slice().sort((x, y) => String(x.invoice_no || '').localeCompare(String(y.invoice_no || '')));
    const svT = blR2(list.reduce((a, x) => a + (Number(x.service_total) || 0), 0)), whT = blR2(list.reduce((a, x) => a + (Number(x.wht_amount) || 0), 0)); const multiCust = new Set(list.map(rcKey)).size > 1;
    const m = T.modal({ title: `🧾 ออกใบเสร็จที่เลือก (${list.length} รายการ)`, size: 'cu-m rc-m rc-bm', noMask: true, body: `<div class="xs muted mb1">INVOICE ที่เลือกทั้งหมด = <b>ใบเสร็จรับเงิน 1 ใบ</b> เลขเดียว (RCTYYMM-##### ตาม Receipt Date · ออกเลขเมื่อกดยืนยัน) · ใบเสร็จแสดง<b>เฉพาะ Service</b> (ไม่รวม Advance) · ลูกค้ารายเดียวกันเท่านั้น</div>
      <div class="tbl-wrap rc-bl"><table class="tbl bl-tbl"><thead><tr><th class="c" style="width:40px">No.</th><th>เลข INVOICE</th><th>Invoice Date</th><th>ลูกค้า</th><th class="r">Service (บาท)</th><th class="r">WHT</th><th class="r">Payment Received</th><th>ตรวจสอบ</th></tr></thead><tbody>${list.map((x, i) => `<tr data-rb="${x.id}"><td class="c">${i + 1}</td><td class="b mono nowrap">${h(x.invoice_no)}</td><td class="nowrap">${hlDMY(x.invoice_date)}</td><td class="ell" style="max-width:220px">${h(x.customer_name)}</td><td class="r">${blF(x.service_total)}</td><td class="r">${blF(x.wht_amount)}</td><td class="r b">${blF(blR2(Number(x.service_total) - Number(x.wht_amount)))}</td><td data-rbr class="xs muted">-</td></tr>`).join('')}
        <tr class="bl-tot"><td></td><td colspan="3">รวม ${list.length} INVOICE (เฉพาะ Service · ไม่รวม Advance)</td><td class="r">${blF(svT)}</td><td class="r">${blF(whT)}</td><td class="r">${blF(blR2(svT - whT))}</td><td></td></tr></tbody></table></div>
      <div class="cu-grid mt1"><div class="field"><label>Receipt Date <span class="req">*</span></label><input type="date" class="inp" id="rcb_date" value="${today}"></div>
        <div class="field"><label>ช่องทางชำระ <span class="req">*</span></label><select class="inp" id="rcb_pm">${Object.entries(RC_PM).map(([k, l]) => `<option value="${k}" ${k === 'TRANSFER' ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
        <div class="field"><label>เลขอ้างอิง (เลขที่โอน / เช็ค)</label><input class="inp" id="rcb_ref" maxlength="120"></div><div class="field"><label>ธนาคาร</label><input class="inp" id="rcb_bank" maxlength="120"></div>
        <div class="field cu-full"><label>หมายเหตุ</label><textarea class="inp" id="rcb_note" rows="2" maxlength="1000"></textarea></div></div>
      <div class="xs muted">ขั้นตอน: เลือก Receipt Date → 📄 PREVIEW → ✅ ยืนยันออกใบเสร็จ</div><div class="alert err hidden" id="rcbErr"></div><div class="alert info hidden" id="rcbOk"></div>`,
      foot: '<button class="btn" data-close>ปิด</button><button class="btn" id="rcbPv">📄 PREVIEW</button><button class="btn" id="rcbPr" style="display:none">🖨 PRINT</button><button class="btn btn-p" id="rcbGo" disabled>✅ ยืนยันออกใบเสร็จ (1 ใบ · ' + list.length + ' INVOICE)</button>',
      onOpen: (el) => { const err = (t) => { const e = $('#rcbErr', el); e.innerHTML = t ? '⚠ ' + t : ''; e.classList.toggle('hidden', !t); };
        const val = () => { const d = $('#rcb_date', el).value; const bad = [];
          list.forEach((x) => { const cell = $(`[data-rb="${x.id}"] [data-rbr]`, el); let t = '';
            if (x.service_total == null) t = 'ต้องติดตั้ง SQL RUN-45 ก่อน'; else if (!(Number(x.outstanding) > 0)) t = 'รับชำระครบแล้ว — ห้ามออกใบเสร็จซ้ำ'; else if (Number(x.paid) > 0) t = 'มีใบเสร็จรับชำระบางส่วนอยู่แล้ว — แยกยอด Service ไม่ได้'; else if (!(Number(x.service_total) > 0)) t = 'ไม่มียอด Service — ออกใบเสร็จไม่ได้'; else if (d && x.invoice_date && d < String(x.invoice_date).slice(0, 10)) t = 'Receipt Date ต้องไม่ก่อนวันที่ INVOICE (' + hlDMY(x.invoice_date) + ')';
            if (t) bad.push(h(x.invoice_no) + ': ' + h(t)); if (cell && !saved) { cell.className = t ? 'xs rc-bbad' : 'xs rc-bok'; cell.textContent = t ? '❌ ' + t : '✓ พร้อม'; } });
          if (multiCust) bad.unshift('INVOICE ที่เลือกต้องเป็นลูกค้ารายเดียวกัน (ชื่อ / Tax ID) — ' + list.map((x) => h(x.invoice_no) + ' = ' + h(x.customer_name)).join(' · '));
          if (!d) bad.unshift('กรุณาระบุ Receipt Date'); return bad; };
        const doc = () => ({ receipt_no: '(ออกเลขเมื่อยืนยัน)', receipt_date: $('#rcb_date', el).value, customer_name: list[0].customer_name, customer_tax_id: list[0].customer_tax_id, customer_branch: list[0].customer_branch, customer_address: list[0].customer_address,
          pay_method: $('#rcb_pm', el).value, pay_ref: $('#rcb_ref', el).value.trim(), bank: $('#rcb_bank', el).value.trim(), note: $('#rcb_note', el).value.trim(),
          lines: list.map((x, i) => ({ line_no: i + 1, invoice_no: x.invoice_no, invoice_date: x.invoice_date, wht_rate: x.wht_rate, grand_total: x.grand_total, service_amount: x.service_total, advance_amount: x.advance_total, wht_amount: x.wht_amount, amount_received: x.outstanding })) });
        const sync = () => { if (saved) return; const bad = val(); err(bad.join('<br>')); $('#rcbPv', el).disabled = !!bad.length; $('#rcbGo', el).disabled = !!bad.length; };
        $$('#rcb_date,#rcb_pm,#rcb_ref,#rcb_bank,#rcb_note', el).forEach((x) => { x.addEventListener('input', () => { seen = false; sync(); }); x.addEventListener('change', () => { seen = false; sync(); }); }); sync();
        const pvOpen = async () => { let co = {}; try { T.loading(true); const c = await T.auth('tnj_inv_company_get', {}, { silent: true }); co = (c && (c.company || c)) || {}; } catch (e) { /* ไม่มีข้อมูลบริษัท = ใช้ค่าเริ่มต้น */ } finally { T.loading(false); }
          blPreview(rcDoc(doc(), co), 'PREVIEW ใบเสร็จรับเงิน (' + list.length + ' INVOICE)'); seen = true; sync(); };
        $('#rcbPv', el).onclick = () => { if (saved) return rcOpen(saved.id); if (val().length) return sync(); pvOpen(); };
        $('#rcbPr', el).onclick = () => { if (saved) rcOpen(saved.id, true); };
        $('#rcbGo', el).onclick = async () => { if (busy || saved) return; const bad = val(); if (bad.length) return sync(); if (!seen) { await pvOpen(); const o = $('#rcbOk', el); o.innerHTML = 'ตรวจสอบ PREVIEW แล้ว ปิดหน้าต่าง PREVIEW และกด <b>✅ ยืนยันออกใบเสร็จ</b> อีกครั้ง'; o.classList.remove('hidden'); return; } $('#rcbOk', el).classList.add('hidden');
          busy = true; const bt = $('#rcbGo', el); bt.disabled = true; bt.textContent = '⏳ กำลังออกใบเสร็จ...'; err('');
          try { const r = await T.auth('tnj_rc_save', { p: { invoice_ids: list.map((x) => x.id), receipt_date: $('#rcb_date', el).value, pay_method: $('#rcb_pm', el).value, pay_ref: $('#rcb_ref', el).value, bank: $('#rcb_bank', el).value, note: $('#rcb_note', el).value, request_id: req } }, { silent: true });
            if (!r || !Array.isArray(r.lines)) throw new Error('TNJ_VALIDATION:ต้องติดตั้ง SQL RUN-44 ก่อนใช้งาน ใบเสร็จรวมหลาย INVOICE');
            saved = r; $$('input,select,textarea', el).forEach((x) => { x.disabled = true; }); bt.textContent = '✅ ออกใบเสร็จแล้ว'; $('#rcbPv', el).disabled = false; $('#rcbPv', el).textContent = '📄 ดูใบเสร็จ'; $('#rcbPr', el).style.display = '';
            list.forEach((x) => { const cell = $(`[data-rb="${x.id}"] [data-rbr]`, el); if (cell) { cell.className = 'xs rc-bok'; cell.innerHTML = `✅ <b class="mono">${h(r.receipt_no)}</b>`; } });
            const o = $('#rcbOk', el); const pl = r.lines.map(rcLine), ps = (k) => blR2(pl.reduce((a2, y) => a2 + y[k], 0)); o.innerHTML = `ออกใบเสร็จ <b class="mono">${h(r.receipt_no)}</b> แล้ว · ${r.lines.length} INVOICE · Receipt Date ${hlDMY(r.receipt_date)} · Service ${blF(ps('ia'))} · WHT ${blF(ps('wt'))} · Payment Received ${blF(ps('pr'))}`; o.classList.remove('hidden');
            T.toast(`ออกใบเสร็จ ${r.receipt_no} แล้ว (${r.lines.length} INVOICE) ✓`, 'ok', 6000); if (onDone) onDone(r); }
          catch (e) { const t = blMissing(e) ? 'ต้องติดตั้ง SQL RUN-34 / RUN-44 ก่อนใช้งาน' : T.parseErr(e).text; err(h(/^ไม่พบ INVOICE$/.test(t) ? 'ต้องติดตั้ง SQL RUN-44 ก่อนใช้งาน ใบเสร็จรวมหลาย INVOICE' : t).replace(/ \| /g, '<br>')); bt.disabled = false; bt.textContent = '✅ ยืนยันออกใบเสร็จ (1 ใบ · ' + list.length + ' INVOICE)'; }
          finally { busy = false; } }; } });
    return m; }
  // local193: 📋 รายละเอียดใบเสร็จ (1 Receipt ID) · JOB / INVOICE ทุกใบในใบเสร็จ · Amount = Payment Received ใน PDF (rcLine เดิม) · PREVIEW / PRINT / SAVE PDF ใช้ PDF Template เดิม
  async function rcDetail(id) { let d; try { T.loading(true); d = await T.auth('tnj_rc_get', { p_id: id }, { silent: true }); } catch (e) { return rcMissing(e); } finally { T.loading(false); }
    const L = (d.lines || []).slice().sort((x, y) => String(x.invoice_no || '').localeCompare(String(y.invoice_no || ''))); const PL = L.map(rcLine); const tot = blR2(PL.reduce((a, x) => a + x.pr, 0));
    const jobs = [...new Set([].concat(...L.map((x) => x.job_nos || [])))]; const cancelled = d.status === 'CANCELLED';
    const pdf = () => rcDoc(d, d.company || {});
    T.modal({ title: `🧾 รายละเอียดใบเสร็จ ${d.receipt_no || ''}`, size: 'w rc-dm', body: `<div class="rc-dh"><div><span>เลขที่ใบเสร็จ</span><b class="mono">${h(d.receipt_no)}</b></div><div><span>วันที่ออกใบเสร็จ</span><b>${hlDMY(d.receipt_date)}</b></div><div class="rc-dh-c"><span>Customer</span><b>${h(d.customer_name || '-')}</b></div>
        <div><span>สถานะ</span><b>${cancelled ? '<span class="badge red">VOID / ยกเลิก</span>' : '<span class="badge green">ออกใบเสร็จแล้ว</span>'}</b></div><div><span>จำนวน JOB</span><b>${jobs.length}</b></div><div><span>จำนวน INVOICE</span><b>${L.length}</b></div><div><span>ยอดรวมใบเสร็จ</span><b class="rc-dh-t">${blF(tot)}</b></div></div>
      ${cancelled && d.cancel_reason ? `<div class="alert err mt1">เหตุผลการยกเลิก: ${h(d.cancel_reason)}</div>` : ''}
      <div class="tbl-wrap mt1"><table class="tbl bl-tbl rc-dt"><thead><tr><th class="c">ลำดับ</th><th>JOB No.</th><th>INVOICE No.</th><th>วันที่ INVOICE</th><th>Customer</th><th class="r">Amount</th></tr></thead><tbody>
        ${L.map((x, i) => `<tr><td class="c">${i + 1}</td><td class="mono">${h((x.job_nos || []).join(', ') || '-')}</td><td class="b mono nowrap">${h(x.invoice_no)}</td><td class="nowrap">${hlDMY(x.invoice_date)}</td><td>${h(d.customer_name || '-')}</td><td class="r">${blF(PL[i].pr)}</td></tr>`).join('') || '<tr><td colspan="6" class="empty">ไม่มีรายการ</td></tr>'}
        <tr class="bl-tot"><td></td><td colspan="4">TOTAL (${L.length} INVOICE)</td><td class="r">${blF(tot)}</td></tr></tbody></table></div>
      <div class="xs muted mt1">Amount = ยอด Payment Received ของแต่ละ INVOICE ตาม PDF ใบเสร็จ · TOTAL ตรงกับ PDF</div>`,
      foot: '<button class="btn" data-close>ปิด</button><button class="btn" id="rdPv">📄 PREVIEW PDF</button><button class="btn" id="rdPr">🖨 PRINT</button><button class="btn btn-p" id="rdSv">💾 SAVE PDF</button>',
      onOpen: (el) => { $('#rdPv', el).onclick = () => blPreview(pdf(), d.receipt_no);
        $('#rdPr', el).onclick = () => { blPreview(pdf(), d.receipt_no); const b = $('#blPrint'), f = $('#blFrame'); if (b && f) f.addEventListener('load', () => b.click(), { once: true }); };
        $('#rdSv', el).onclick = () => { blPreview(pdf(), d.receipt_no); const b = $('#blPrint'), f = $('#blFrame'); T.toast('หน้าต่างพิมพ์: เลือกปลายทาง "Save as PDF / บันทึกเป็น PDF" (ชื่อไฟล์ = เลขใบเสร็จ)', 'info', 7000); if (b && f) f.addEventListener('load', () => b.click(), { once: true }); }; } }); }
  T._rcDetail = rcDetail;

  async function pageReceipts(page) {
    if (!T.isAdmin()) { page.innerHTML = '<div class="empty">เมนูนี้สำหรับ SUPER_ADMIN / ADMIN เท่านั้น</div>'; return; }
    const F = { q: '', st: '', from: '', to: '' }; let rows = [], seq = 0; const SEL = new Set(); const sa = T.session.role === 'SUPER_ADMIN'; // local188: เลือกได้หลาย INVOICE
    let TAB = 'wait'; const FD = { q: '', st: '', from: '', to: '' }; let docs = [], seqD = 0, docsOk = false; // local193: 2 แท็บ · แต่ละแท็บเก็บตัวกรองของตัวเอง
    page.innerHTML = `<div class="page-head"><div class="flex"><h1>🧾 ใบเสร็จรับเงิน</h1></div><div class="flex flex-wrap"><button class="btn btn-p" id="rcNew">+ ออกใบเสร็จรับเงิน</button><button class="btn btn-g" id="rcBatch" disabled>🧾 ออกใบเสร็จที่เลือก (0 รายการ)</button><button class="btn" id="rcRep">📊 รายงานใบเสร็จ</button><button class="btn btn-g" id="rcXls" disabled>📗 EXPORT EXCEL (0 รายการ)</button></div></div>
      <div class="rc-tabs"><button class="rc-tab blue active" data-rtab="wait">⏳ รอรับชำระ <span class="rc-tc" id="rcTcW">0</span></button><button class="rc-tab green" data-rtab="done">✅ ใบเสร็จที่ออกแล้ว <span class="rc-tc" id="rcTcD">0</span></button></div>
      <div id="rcPaneW">
      <div class="card card-b bl-filter"><div class="flex flex-wrap"><div class="field"><label>ค้นหา</label><input class="inp" id="rcQ" placeholder="เลข INVOICE / JOB No. / Customer" autocomplete="off"></div><div class="field"><label>ตั้งแต่วันที่</label><input type="date" class="inp" id="rcFrom"></div><div class="field"><label>ถึงวันที่</label><input type="date" class="inp" id="rcTo"></div>
        <div class="field"><label>สถานะ</label><select class="inp" id="rcSt"><option value="">ทั้งหมด (รอรับชำระ)</option><option value="UNPAID">รอรับเงิน</option><option value="PARTIAL">ชำระบางส่วน</option></select></div><div class="field"><label>&nbsp;</label><button class="btn btn-p" id="rcFind">🔎 ค้นหา</button></div><div class="field"><label>&nbsp;</label><button class="btn" id="rcClr">✖ ล้างค้นหา</button></div></div></div>
      <div class="card"><div class="tbl-wrap"><table class="tbl bl-tbl" id="rcTbl"><thead><tr><th style="width:34px" class="c"><input type="checkbox" id="rcAll" title="เลือกทั้งหมดในรายการที่แสดง (ยังมียอดค้าง)"></th><th>เลข INVOICE</th><th>วันที่</th><th>ลูกค้า</th><th>JOB</th><th class="r">Service (บาท)</th><th class="r">Advance (บาท)</th><th class="r">ยอดสุทธิ</th><th class="r">รับชำระแล้ว</th><th class="r">คงค้าง</th><th>สถานะ</th><th>จัดการ</th></tr></thead><tbody id="rcBody"><tr><td colspan="12" class="empty">กำลังโหลด...</td></tr></tbody></table></div>
        <div class="bp-foot"><span class="xs muted" id="rcSel">ติ๊กเลือก INVOICE ได้หลายรายการ</span><span class="grow"></span><span class="pager" id="rcSum"></span><button class="btn btn-p" id="rcBill" disabled hidden>🧾 ออกใบเสร็จรับเงิน จากรายการที่เลือก</button></div></div></div>
      <div id="rcPaneD" hidden>
      <div class="card card-b bl-filter"><div class="flex flex-wrap"><div class="field"><label>ค้นหา</label><input class="inp" id="rdQ" placeholder="เลขที่ใบเสร็จ / JOB No. / INVOICE No. / Customer" autocomplete="off"></div><div class="field"><label>วันที่ออก ตั้งแต่</label><input type="date" class="inp" id="rdFrom"></div><div class="field"><label>ถึงวันที่</label><input type="date" class="inp" id="rdTo"></div>
        <div class="field"><label>สถานะ</label><select class="inp" id="rdSt"><option value="">ทั้งหมด</option><option value="ACTIVE">ออกใบเสร็จแล้ว</option><option value="CANCELLED">VOID / ยกเลิก</option></select></div><div class="field"><label>&nbsp;</label><button class="btn btn-p" id="rdFind">🔎 ค้นหา</button></div><div class="field"><label>&nbsp;</label><button class="btn" id="rdClr">✖ ล้างค้นหา</button></div></div></div>
      <div class="card"><div class="tbl-wrap"><table class="tbl bl-tbl rc-done" id="rdTbl"><thead><tr><th>เลขที่ใบเสร็จ</th><th>วันที่ออก</th><th>Customer</th><th class="c">จำนวน JOB</th><th class="c">จำนวน INVOICE</th><th class="r">ยอดรวม</th><th>สถานะ</th><th>จัดการ</th></tr></thead><tbody id="rdBody"><tr><td colspan="8" class="empty">กำลังโหลด...</td></tr></tbody></table></div>
        <div class="bp-foot"><span class="xs muted">1 แถว = ใบเสร็จ 1 ใบ · คลิกแถวหรือปุ่ม 📋 ดูรายการ เพื่อดู JOB / INVOICE ทั้งหมดในใบเสร็จ</span><span class="grow"></span><span class="pager" id="rdSum"></span></div></div></div>`;
    const view = () => { const qq = F.q.toLowerCase(); return rows.filter((x) => x.pay_status !== 'PAID' && (!qq || [x.invoice_no, x.customer_name].concat(x.job_nos || []).some((v) => String(v || '').toLowerCase().includes(qq))) && (!F.st || x.pay_status === F.st)); };
    const selRows = () => rows.filter((y) => SEL.has(y.id) && y.pay_status !== 'PAID');
    const sel = () => { const el = $('#rcSel'); const a = selRows(); if (el) el.textContent = a.length ? `เลือกแล้ว ${a.length} รายการ · คงค้างรวม ${blF(blR2(a.reduce((s2, x) => s2 + (Number(x.outstanding) || 0), 0)))}` : 'ติ๊กเลือก INVOICE ได้หลายรายการ';
      const b = $('#rcBill'); if (b) b.disabled = !a.length; const bb = $('#rcBatch'); if (bb) { bb.disabled = !a.length; bb.textContent = `🧾 ออกใบเสร็จที่เลือก (${a.length} รายการ)`; } const xb = $('#rcXls'); if (xb) { xb.disabled = !a.length; xb.textContent = `📗 EXPORT EXCEL (${a.length} รายการ)`; }
      const all = $('#rcAll'); if (all) { const op = view().filter((x) => x.pay_status !== 'PAID'); all.disabled = !op.length; all.checked = !!op.length && op.every((x) => SEL.has(x.id)); all.indeterminate = !all.checked && op.some((x) => SEL.has(x.id)); } };
    const draw = () => { const tb = $('#rcBody'); if (!tb) return; const v = view();
      tb.innerHTML = v.map((x) => { const s2 = RC_PS[x.pay_status]; const open = x.pay_status !== 'PAID';
        return `<tr><td class="c"><input type="checkbox" data-rsel="${x.id}" ${SEL.has(x.id) && open ? 'checked' : ''} ${open ? '' : 'disabled'}></td><td class="b mono nowrap">${h(x.invoice_no)}</td><td class="nowrap">${hlDMY(x.invoice_date)}</td><td>${h(x.customer_name)}</td><td class="xs">${h((x.job_nos || []).join(', '))}</td><td class="r">${x.service_total != null ? blF(x.service_total) : ''}</td><td class="r">${x.advance_total != null ? blF(x.advance_total) : ''}</td>
          <td class="r">${blF(x.grand_total)}</td><td class="r">${blF(x.paid)}</td><td class="r b ${Number(x.outstanding) > 0 ? 'bl-due' : ''}">${blF(x.outstanding)}</td><td data-rst="${x.id}"><span class="badge ${s2[1]}">${s2[0]}</span>${(x.receipt_nos || []).length ? `<div class="xs muted">${h(x.receipt_nos.join(', '))}</div>` : ''}</td>
          <td class="nowrap">${open ? `<button class="btn btn-sm btn-p" data-rcn="${x.id}">🧾 ออกใบเสร็จ</button>` : `<button class="btn btn-sm" data-rcr="${x.id}">📄 ดูใบเสร็จ</button>`}${sa && !(Number(x.paid) > 0) && !(x.receipt_nos || []).length ? ` <button class="btn btn-sm" data-rcu="${x.id}" title="ยังไม่รับชำระ — ย้อนกลับเป็นร่าง แก้ไขแล้ว POST ใหม่ (เลข INVOICE เดิม)">↩️ ย้อนกลับแก้ไข</button>` : ''}</td></tr>`; }).join('') || `<tr><td colspan="12" class="empty">${rows.some((x) => x.pay_status !== 'PAID') ? 'ไม่พบ INVOICE ตามเงื่อนไข' : 'ไม่มี INVOICE รอรับชำระ'}</td></tr>`;
      const tcw = $('#rcTcW'); if (tcw) tcw.textContent = rows.filter((x) => x.pay_status !== 'PAID').length;
      $('#rcSum').innerHTML = `<span class="muted small">ทั้งหมด ${v.length} รายการ · คงค้างรวม ${blF(blR2(v.reduce((a, x) => a + (Number(x.outstanding) || 0), 0)))}</span>`;
      $$('#rcBody [data-rsel]').forEach((cb) => cb.onchange = () => { if (cb.checked) SEL.add(cb.dataset.rsel); else SEL.delete(cb.dataset.rsel); sel(); });
      $$('#rcBody [data-rcn]').forEach((b) => b.onclick = () => rcForm(rows.find((x) => x.id === b.dataset.rcn), reloadAll));
      $$('#rcBody [data-rcu]').forEach((b) => b.onclick = async () => { const x = rows.find((y) => y.id === b.dataset.rcu); if (!x) return; const why = await T.prompt('↩️ ย้อนกลับแก้ไข INVOICE', `เหตุผลการย้อนกลับแก้ไข ${x.invoice_no} (บันทึก Audit · เลข INVOICE เดิม)`); if (!why) return;
        try { T.loading(true); await T.auth('tnj_inv_unpost', { p_id: x.id, p_reason: why }, { silent: true }); T.toast(`${x.invoice_no} กลับไป 📊 รายงานการวางบิล (ร่าง · เลขเดิม)`, 'ok', 5000); load(); } catch (e) { T.err(e); } finally { T.loading(false); } });
      $$('#rcBody [data-rcr]').forEach((b) => b.onclick = async () => { const x = rows.find((y) => y.id === b.dataset.rcr); if (!x) return; const ids = x.receipt_ids || []; if (ids.length) return rcOpen(ids[ids.length - 1]); // RUN-44: เปิดใบเสร็จตาม id โดยตรง
        try { const d = await T.auth('tnj_rc_list', { p: { q: x.invoice_no } }, { silent: true }); const r1 = (d.rows || []).find((y) => y.status === 'ACTIVE'); if (r1) rcOpen(r1.id); } catch (e) { rcMissing(e); } });
      sel(); };
    const load = async () => { const my = ++seq; try { const d = await T.auth('tnj_rc_invoices', { p: { q: '', date_from: F.from, date_to: F.to } }, { silent: true }); if (my !== seq || !$('#rcBody')) return; rows = d.rows || []; [...SEL].forEach((id) => { if (!rows.some((x) => x.id === id && x.pay_status !== 'PAID')) SEL.delete(id); }); draw(); }
      catch (e) { if (my !== seq) return; const tb = $('#rcBody'); if (tb) tb.innerHTML = `<tr><td colspan="12" class="empty">${blMissing(e) ? 'ต้องติดตั้ง SQL RUN-34 ก่อนใช้งาน' : h(T.parseErr(e).text)}</td></tr>`; } };
    // + ออกใบเสร็จรับเงิน: เลือก 1 รายการ = ฟอร์มเดิม (รับบางส่วนได้) · หลายรายการ = ออกพร้อมกัน
    const openSel = () => { const a = selRows(); if (!a.length) return T.toast('กรุณาติ๊กเลือก INVOICE ที่ต้องการรับชำระ', 'warn'); if (a.length === 1) return rcForm(a[0], reloadAll); openBatch(); };
    const openBatch = () => { const a = selRows(); if (!a.length) return T.toast('กรุณาติ๊กเลือก INVOICE ที่ต้องการรับชำระ', 'warn'); rcBatch(a, () => { SEL.clear(); reloadAll(); }); };
    $('#rcAll').onchange = () => { const op = view().filter((x) => x.pay_status !== 'PAID'); if ($('#rcAll').checked) op.forEach((x) => SEL.add(x.id)); else op.forEach((x) => SEL.delete(x.id)); draw(); };
    // local199: 📗 EXPORT EXCEL เฉพาะ INVOICE ที่ติ๊ก (แท็บรอรับชำระ) · ข้อมูลเดียวกับตาราง · เรียงเลข INVOICE น้อย→มาก · แถว TOTAL · ไม่เปลี่ยนสถานะ / ข้อมูล
    // local200: EXPORT EXCEL แบบตกแต่ง (ExcelJS) — หัวรายงานกรมท่า · หัวตารางน้ำเงิน · แถวสลับสี · คงค้างส้มเข้ม · รอรับเงินพื้นเหลือง · TOTAL ใช้ SUM · Freeze หัวตาราง · A4 แนวนอน พอดี 1 หน้า · พิมพ์หัวตารางซ้ำ
    $('#rcXls').onclick = async () => { const a = selRows().slice().sort((x, y) => String(x.invoice_no || '').localeCompare(String(y.invoice_no || ''))); if (!a.length) return T.toast('กรุณาติ๊กเลือก INVOICE ที่ต้องการ Export', 'warn');
      try { T.loading(true); const EX = await ensureExcelJs(); const n = (v) => blR2(Number(v) || 0); const today = hlDMY(flBkkToday());
        const NAVY = 'FF13294B', BLUE = 'FF264E7A', LIGHT = 'FFDCE9F7', ALT = 'FFEEF4FB', ORANGE = 'FFC2410C', YEL = 'FFFFF4D6', GREEN = 'FF0F766E', WHITE = 'FFFFFFFF';
        const fill = (c) => ({ type: 'pattern', pattern: 'solid', fgColor: { argb: c } }); const thin = { style: 'thin', color: { argb: 'FFC9D6EA' } }; const box = { top: thin, left: thin, bottom: thin, right: thin };
        const wb = new EX.Workbook(); wb.creator = 'TRANSPORT NJ'; wb.created = new Date();
        const ws = wb.addWorksheet('รอรับชำระ', { views: [{ state: 'frozen', ySplit: 4, showGridLines: false }], pageSetup: { paperSize: 9, orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0, horizontalCentered: true, margins: { left: 0.3, right: 0.3, top: 0.4, bottom: 0.4, header: 0.2, footer: 0.2 }, printTitlesRow: '4:4' } });
        ws.columns = [18, 13, 26, 16, 16, 16, 16, 16, 16, 14].map((w) => ({ width: w }));
        ws.mergeCells('A1:J1'); const t = ws.getCell('A1'); t.value = 'TRANSPORT NJ  |  รายงานรอรับชำระ'; t.font = { name: 'Calibri', size: 19, bold: true, color: { argb: WHITE } }; t.fill = fill(NAVY); t.alignment = { horizontal: 'center', vertical: 'middle' }; ws.getRow(1).height = 34;
        ws.mergeCells('A2:J2'); const t2 = ws.getCell('A2'); t2.value = `ACCOUNTS RECEIVABLE  •  วันที่ออกไฟล์ ${today}  •  ${a.length} รายการ  |  สกุลเงิน THB`; t2.font = { name: 'Calibri', size: 11, color: { argb: NAVY } }; t2.fill = fill(LIGHT); t2.alignment = { horizontal: 'left', vertical: 'middle', indent: 1 }; ws.getRow(2).height = 22;
        ws.getRow(3).height = 6;
        const hd = ws.getRow(4); hd.values = ['เลข INVOICE', 'วันที่', 'ลูกค้า', 'JOB', 'Service (บาท)', 'Advance (บาท)', 'ยอดสุทธิ', 'รับชำระแล้ว', 'คงค้าง', 'สถานะ']; hd.height = 26;
        hd.eachCell((c) => { c.font = { name: 'Calibri', size: 11, bold: true, color: { argb: WHITE } }; c.fill = fill(BLUE); c.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true }; c.border = box; });
        a.forEach((x, i) => { const r = ws.getRow(5 + i); const nm = Array.from(String(x.customer_name || '')).slice(0, 20).join(''); // แสดงไม่เกิน 20 ตัวอักษร (เฉพาะใน Excel)
          r.values = [x.invoice_no || '', hlDMY(x.invoice_date), nm, (x.job_nos || []).join(', '), n(x.service_total), n(x.advance_total), n(x.grand_total), n(x.paid), n(x.outstanding), (RC_PS[x.pay_status] || [x.pay_status])[0]]; r.height = 20;
          r.eachCell({ includeEmpty: true }, (c, col) => { c.font = { name: 'Calibri', size: 11, color: { argb: 'FF0F172A' } }; c.fill = fill(i % 2 ? ALT : WHITE); c.border = box; c.alignment = { vertical: 'middle', horizontal: col === 3 ? 'left' : col >= 5 && col <= 9 ? 'right' : 'center' }; if (col >= 5 && col <= 9) c.numFmt = '#,##0.00'; });
          const o = r.getCell(9); o.font = { name: 'Calibri', size: 11, bold: true, color: { argb: ORANGE } };
          if (x.pay_status === 'UNPAID') { const st = r.getCell(10); st.fill = fill(YEL); st.font = { name: 'Calibri', size: 11, bold: true, color: { argb: ORANGE } }; } });
        const last = 4 + a.length, tr = ws.getRow(last + 1); ws.mergeCells(`A${last + 1}:D${last + 1}`); tr.getCell(1).value = `TOTAL  |  ${a.length} รายการ`;
        ['E', 'F', 'G', 'H', 'I'].forEach((L, k) => { tr.getCell(5 + k).value = { formula: `SUM(${L}5:${L}${last})`, result: blR2(a.reduce((s2, x) => s2 + n([x.service_total, x.advance_total, x.grand_total, x.paid, x.outstanding][k]), 0)) }; });
        tr.height = 24; for (let col = 1; col <= 10; col++) { const c = tr.getCell(col); c.font = { name: 'Calibri', size: 11, bold: true, color: { argb: WHITE } }; c.fill = fill(col === 9 ? GREEN : NAVY); c.border = box; c.alignment = { vertical: 'middle', horizontal: col <= 4 ? 'left' : col >= 5 && col <= 9 ? 'right' : 'center', indent: col <= 4 ? 1 : 0 }; if (col >= 5 && col <= 9) c.numFmt = '#,##0.00'; }
        ws.pageSetup.printArea = `A1:J${last + 1}`;
        const buf = await wb.xlsx.writeBuffer(); const url = URL.createObjectURL(new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })); const lk = document.createElement('a'); lk.href = url; lk.download = `TRANSPORT-NJ_Pending-Receipts_${flBkkToday()}.xlsx`; document.body.appendChild(lk); lk.click(); lk.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
        T.toast(`Export ${a.length} รายการแล้ว`, 'ok'); }
      catch (e) { T.toast('Export ไม่สำเร็จ — ' + (e && e.message ? e.message : 'โหลดตัวสร้าง Excel ไม่ได้'), 'err', 6000); } finally { T.loading(false); } };
    $('#rcBatch').onclick = openBatch; $('#rcBill').onclick = openSel; $('#rcNew').onclick = openSel; $('#rcRep').onclick = () => rcReport(reloadAll);
    const go = () => { const f2 = $('#rcFrom').value, t2 = $('#rcTo').value; const re = f2 !== F.from || t2 !== F.to; F.q = $('#rcQ').value.trim(); F.st = $('#rcSt').value; F.from = f2; F.to = t2; if (re) load(); else draw(); };
    $('#rcFind').onclick = go; $('#rcSt').onchange = go; $('#rcQ').addEventListener('input', T.debounce(() => { if (!$('#rcQ')) return; F.q = $('#rcQ').value.trim(); draw(); }, 200));
    $('#rcClr').onclick = () => { $('#rcQ').value = ''; $('#rcSt').value = ''; const re = F.from || F.to; $('#rcFrom').value = ''; $('#rcTo').value = ''; Object.assign(F, { q: '', st: '', from: '', to: '' }); if (re) load(); else draw(); };
    // ---- แท็บ ✅ ใบเสร็จที่ออกแล้ว: 1 Receipt ID = 1 แถว (tnj_rc_list) · ล่าสุดก่อน ----
    const ts = (x) => String(x.created_at || '') + '|' + String(x.receipt_date || '') + '|' + String(x.receipt_no || '');
    const drawD = () => { const tb = $('#rdBody'); if (!tb) return; const v = docs.slice().sort((a, b) => (ts(b) > ts(a) ? 1 : ts(b) < ts(a) ? -1 : 0));
      const tcd = $('#rcTcD'); if (tcd) tcd.textContent = docsOk ? docs.length : '…';
      tb.innerHTML = v.map((x) => { const cx = x.status === 'CANCELLED'; const amt = x.pdf_total != null ? x.pdf_total : x.amount_received; const jc = x.job_count != null ? x.job_count : (x.job_nos || []).length;
        return `<tr class="rc-drow ${cx ? 'cu-off' : ''}" data-rdo="${x.id}"><td class="b mono nowrap">${h(x.receipt_no)}</td><td class="nowrap">${hlDMY(x.receipt_date)}</td><td>${Number(x.customer_count) > 1 ? 'หลายลูกค้า' : h(x.customer_name || '-')}</td><td class="c">${Number(jc) || 0}</td><td class="c">${Number(x.invoice_count) || 0}</td><td class="r b">${blF(amt)}</td>
          <td>${cx ? `<span class="badge red">VOID / ยกเลิก</span>` : '<span class="badge green">ออกใบเสร็จแล้ว</span>'}</td><td class="nowrap"><button class="btn btn-sm" data-rdv="${x.id}">📋 ดูรายการ</button>${cx && sa ? ` <button class="btn btn-sm btn-r" data-rdx="${x.id}" title="SUPER_ADMIN: ลบใบเสร็จ VOID ออกจากฐานข้อมูลถาวร">🗑 ลบถาวร</button>` : ''}</td></tr>`; }).join('') || `<tr><td colspan="8" class="empty">${docsOk ? 'ไม่พบใบเสร็จตามเงื่อนไข' : 'กำลังโหลด...'}</td></tr>`;
      const act = v.filter((x) => x.status === 'ACTIVE'); $('#rdSum').innerHTML = `<span class="muted small">ทั้งหมด ${v.length} ใบ · ใช้งาน ${act.length} ใบ · ยอดรวม (ไม่รวม VOID) ${blF(blR2(act.reduce((a, x) => a + (Number(x.pdf_total != null ? x.pdf_total : x.amount_received) || 0), 0)))}</span>`;
      $$('#rdBody [data-rdo]').forEach((tr) => tr.onclick = (e) => { if (e.target.closest('button')) return; rcDetail(tr.dataset.rdo); });
      $$('#rdBody [data-rdv]').forEach((b) => b.onclick = () => rcDetail(b.dataset.rdv));
      // local194: 🗑 ลบถาวร — SUPER_ADMIN · เฉพาะใบเสร็จ VOID / ยกเลิก · ยืนยัน 2 ขั้น (ยืนยัน + เหตุผล) · Server ตรวจซ้ำ (tnj_rc_purge) · สำรองข้อมูลลง Audit + เก็บเลขกันออกซ้ำ
      $$('#rdBody [data-rdx]').forEach((b) => b.onclick = async () => { const x = docs.find((y) => y.id === b.dataset.rdx); if (!x || x.status !== 'CANCELLED' || !sa) return;
        if (!(await T.confirm('🗑 ลบใบเสร็จถาวร', `ลบใบเสร็จ ${h(x.receipt_no)} (VOID / ยกเลิก) ออกจากฐานข้อมูลถาวร — กู้คืนจากหน้าจอไม่ได้ · เลขนี้จะไม่ถูกนำกลับมาใช้ · ไม่กระทบ INVOICE / JOB / ใบเสร็จที่ใช้งาน`, 'ลบถาวร', 'btn-r'))) return;
        const why = await T.prompt('🗑 ลบใบเสร็จถาวร', `เหตุผลการลบ ${x.receipt_no}`); if (!why) return;
        try { T.loading(true); await T.auth('tnj_rc_purge', { p_id: x.id, p_reason: why }, { silent: true }); T.toast(`ลบใบเสร็จ ${x.receipt_no} ถาวรแล้ว`, 'ok'); loadD(); }
        catch (e) { T.toast(blMissing(e) ? 'ต้องติดตั้ง SQL RUN-47 ก่อนใช้งาน' : T.parseErr(e).text, 'err', 6000); } finally { T.loading(false); } }); };
    const loadD = async () => { const my = ++seqD; try { const d = await T.auth('tnj_rc_list', { p: { q: FD.q, status: FD.st, date_from: FD.from, date_to: FD.to } }, { silent: true }); if (my !== seqD || !$('#rdBody')) return; docs = d.rows || []; docsOk = true; drawD(); }
      catch (e) { if (my !== seqD) return; const tb = $('#rdBody'); if (tb) tb.innerHTML = `<tr><td colspan="8" class="empty">${blMissing(e) ? 'ต้องติดตั้ง SQL RUN-34 ก่อนใช้งาน' : h(T.parseErr(e).text)}</td></tr>`; } };
    function reloadAll() { load(); loadD(); }
    const goD = () => { FD.q = $('#rdQ').value.trim(); FD.st = $('#rdSt').value; FD.from = $('#rdFrom').value; FD.to = $('#rdTo').value; loadD(); };
    $('#rdFind').onclick = goD; $('#rdSt').onchange = goD; $('#rdQ').onkeydown = (e) => { if (e.key === 'Enter') goD(); };
    $('#rdClr').onclick = () => { ['#rdQ', '#rdFrom', '#rdTo', '#rdSt'].forEach((k) => { $(k).value = ''; }); Object.assign(FD, { q: '', st: '', from: '', to: '' }); loadD(); };
    const setTab = (t) => { TAB = t; $$('[data-rtab]').forEach((b) => b.classList.toggle('active', b.dataset.rtab === t)); $('#rcPaneW').hidden = t !== 'wait'; $('#rcPaneD').hidden = t !== 'done';
      ['#rcNew', '#rcBatch', '#rcXls'].forEach((k) => { const b = $(k); if (b) b.style.display = t === 'wait' ? '' : 'none'; }); };
    $$('[data-rtab]').forEach((b) => b.onclick = () => setTab(b.dataset.rtab));
    reloadAll();
  }

  // ---------- INVOICE editor (ฟอร์มเดียว ใช้ร่วม 📈 รายงานงานขนส่ง (Popup) + 💰 วางบิลลูกค้า): ข้อมูล JOB ที่เลือก (อ่านอย่างเดียว) ① ข้อมูลลูกค้า / เอกสาร ② รายการค่าใช้จ่าย ③ หมายเหตุ ④ สรุปยอด ----------
  // opt.preset = { links:[{job_id, container_id}], jobs: Map(job_id → ข้อมูล tnj_inv_source) } จากหน้ารายงาน (ไม่ Query JOB ซ้ำ) · opt.modal = { close } เปิดใน Popup · opt.onChange() = แจ้งหน้ารายงานให้อัปเดตสถานะวางบิล
  // ไม่มีตารางเลือก JOB ในฟอร์ม — เลือก JOB จาก 📈 รายงานงานขนส่ง เท่านั้น
  async function blInvEditor(page, id, opt = {}) {
    const isNew = !id || id === 'new'; const inModal = !!opt.modal; const preset = opt.preset || null;
    if (isNew && !preset) { page.innerHTML = '<div class="empty">สร้าง INVOICE จาก <a href="#/billing"><b>💰 รายงานการวางบิล</b></a> → ติ๊กเลือก JOB แล้วกด 💰 สร้าง INVOICE</div>'; return; }
    page.innerHTML = '<div class="empty">กำลังโหลด...</div>';
    try { await loadMasters(); } catch (_) { } // ข้อมูลลูกค้า (Cache 60 วิ · ไม่ Query ซ้ำ) · ใช้กับช่องค้นหา ลูกค้า / สถานที่วางบิล ทั้งสร้างและแก้ไข INVOICE
    let inv, src; const pre = preset ? [...new Set(preset.links.map((l) => l.job_id))].filter((x) => !(preset.jobs && preset.jobs.has(x))) : [];
    try { [inv, src] = await Promise.all([isNew ? null : T.auth('tnj_inv_get', { p_id: id }, { silent: true }), T.auth('tnj_inv_source', { p_job_ids: pre }, { silent: true })]); }
    catch (e) { page.innerHTML = `<div class="empty">${blMissing(e) ? 'ต้องติดตั้ง SQL RUN-31 ก่อนใช้งาน 💰 วางบิลลูกค้า' : h(T.parseErr(e).text)}${inModal ? '' : ' · <a href="#/billing">กลับ</a>'}</div>`; return; }
    if (!page.isConnected) return;
    const today = src.server_date || flBkkToday();
    const S = inv ? Object.assign({}, inv, { items: (inv.items || []).map((x) => Object.assign({}, x)), links: (inv.links || []).map((l) => ({ job_id: l.job_id, container_id: l.container_id || null })) })
      : { status: 'DRAFT', invoice_date: today, credit_term: 30, due_date: blAddDays(today, 30), wht_rate: 1, prepared_by_name: src.prepared_by, items: [], links: preset.links.map((l) => ({ job_id: l.job_id, container_id: l.container_id || null })), customer_name: '' };
    const ro = S.status !== 'DRAFT'; const codes = src.codes || (inv && inv.codes) || []; const custs = src.customers || [];
    const jobInfo = new Map(); (inv && inv.links || []).forEach((l) => { if (!jobInfo.has(l.job_id)) jobInfo.set(l.job_id, { job_no: l.job_no, bl_no: l.bl_no }); });
    const srcJobs = new Map(preset && preset.jobs ? preset.jobs : []); (src.jobs || []).forEach((j) => srcJobs.set(j.id, j)); let dirty = false;
    // 💰 สร้าง INVOICE = 4 ส่วน (local164): ① JOB (อ่านอย่างเดียว) ② เอกสาร (Credit Term / Due Date) ③ รายการ ④ หมายเหตุ + สรุปยอด
    // ข้อมูลลูกค้า / วันที่ / WHT % / Decl / PO / Master / House / ผู้จัดทำ = ช่องซ่อน (ค่าเดิมจาก JOB + 👥 ข้อมูลลูกค้า · ส่งเข้า tnj_inv_save / PDF เหมือนเดิม)
    page.innerHTML = `${inModal && isNew ? '' : `<div class="page-head"><div class="flex">${inModal ? '' : '<a href="#/billing?tab=inv" class="small">💰 วางบิลลูกค้า</a> <span class="muted">›</span>'}<h1>${isNew ? 'สร้าง INVOICE / ใบแจ้งหนี้' : `INVOICE ${h(S.invoice_no || '(ร่าง)')}`}</h1> ${blBadge(S.status)}</div></div>`}
      ${(inv ? inv.company_complete : src.company_complete) ? '' : '<div class="alert warn mb1">⚠ ยังไม่ได้ตั้งค่าข้อมูลบริษัทให้ครบ — บันทึกร่างได้ แต่ POST ไม่ได้ · <a href="#/settings">⚙️ ตั้งค่าข้อมูลบริษัท</a></div>'}
      ${S.status === 'CANCELLED' ? `<div class="alert err mb1">⛔ ยกเลิกเอกสารแล้ว — ${h(S.cancel_reason || '')}</div>` : ''}${S.billing ? `<div class="alert info mb1">อยู่ในใบวางบิล <b>${h(S.billing.billing_no)}</b> (${hlDMY(S.billing.billing_date)})</div>` : ''}
      <div hidden>${['Cust', 'Addr', 'Tax', 'Br', 'Con', 'Mail', 'Date', 'Rate', 'Decl', 'Po', 'Master', 'House', 'By'].map((k) => `<input type="hidden" id="iv${k}">`).join('')}</div>
      <div class="card bl-sec iv-sec iv-fold is-folded" id="ivSec1"><div class="bl-h iv-fh" id="ivSec1H" role="button" tabindex="0" aria-expanded="false" aria-controls="ivSec1B"><h3>1. <span class="iv-ic">🚚</span> ข้อมูล JOB ขนส่ง</h3><span class="grow"></span><span class="iv-chip ok">✓ ดึงข้อมูลจาก JOB ที่ปิดงานแล้ว</span><span id="ivJCust"></span><button type="button" class="btn btn-xs iv-tgl" id="ivSec1T" title="พับ / ขยาย" aria-label="พับ / ขยาย">▼</button></div><div class="card-b" id="ivSec1B" hidden><div id="ivCts"></div></div></div>
      <div class="card bl-sec iv-sec"><div class="bl-h"><h3>2. <span class="iv-ic">📄</span> ข้อมูลเอกสาร</h3><span class="grow"></span><span class="xs muted">ไม่มี VAT · หัก ณ ที่จ่าย ${Number(S.wht_rate) || 0}% ตามกติกาค่าขนส่งเดิม</span></div><div class="card-b"><div class="bl-form f3">
          <div class="field"><label>เลข INVOICE</label><input class="inp" id="ivNo" disabled></div>
          <div class="field"><label>Credit Term (วัน)</label><input type="number" min="0" max="365" class="inp" id="ivTerm"></div>
          <div class="field"><label>ครบกำหนดชำระ (Due Date)</label><input type="date" class="inp" id="ivDue"></div></div></div></div>
      <div class="card bl-sec iv-sec"><div class="bl-h"><h3>3. <span class="iv-ic">🧾</span> รายการค่าใช้จ่าย</h3>${ro ? '' : '<div class="flex bl-acts"><button class="btn btn-sm" id="ivTl" hidden>⏱ ดึงจาก Timeline</button></div>'}</div>
        ${ro ? '' : '<div class="iv-add iv-add-top"><button class="btn btn-sm" id="ivAdd">＋ เพิ่มรายการ</button></div>'}
        <div class="tbl-wrap"><table class="tbl bl-items iv-items" id="ivItems"><thead><tr><th class="iv-sort c" style="width:60px" ${ro ? '' : 'id="ivSort" title="↕ เรียงตามเลข No. น้อย → มาก (Service ก่อน Receipt)"'}>No. ↕</th><th style="width:220px">Code</th><th>Description</th><th class="c" style="width:100px">Quantity</th><th class="r" style="width:140px">Service (บาท)</th><th class="r" style="width:140px">Advance (บาท)</th><th class="r" style="width:130px">Total Amount (บาท)</th><th class="c" style="width:96px">จัดการ</th></tr></thead><tbody></tbody></table></div>
        <div class="xs muted bl-note">CODE = พิมพ์ค้นหา CODE / DESCRIPTION จาก ⚙️ ตั้งค่า → 🧾 รายการบริการ (ACTIVE) · ประเภท Service / Receipt ตาม CODE · COST = ต้นทุนภายใน (ไม่แสดงในเอกสารลูกค้า) · AMOUNT = ยอดเรียกเก็บลูกค้า · ไม่มี VAT · หัก ณ ที่จ่าย 1% ตาม WHT ของ CODE</div></div>
      <div class="card bl-sec iv-sec"><div class="bl-h"><h3>4. <span class="iv-ic">🧮</span> หมายเหตุและสรุปยอด</h3></div><div class="card-b iv-s4"><div class="field"><label>หมายเหตุ</label><textarea class="inp" id="ivRemark" rows="5" maxlength="2000"></textarea></div><div class="bl-sum iv-sum" id="ivSum"></div></div></div>
      <div class="alert err hidden" id="ivErr"></div>
      <div class="bl-foot iv-foot" id="ivFoot"></div>`;
    { const sec = $('#ivSec1'), hd = $('#ivSec1H'), bd = $('#ivSec1B'), tg = $('#ivSec1T'); // พับ = ซ่อนอย่างเดียว (ตู้ที่เลือก / ข้อมูล JOB ไม่หาย)
      const fold = (f) => { sec.classList.toggle('is-folded', f); bd.hidden = f; tg.textContent = f ? '▼' : '▲'; hd.setAttribute('aria-expanded', String(!f)); };
      hd.addEventListener('click', () => fold(!sec.classList.contains('is-folded'))); hd.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fold(!sec.classList.contains('is-folded')); } }); fold(true); }
    const q = (k) => $('#iv' + k); const setV = (k, v) => { const el = q(k); if (el) { el.value = v == null ? '' : v; if (ro) el.disabled = true; } };
    { const n = q('No'); n.value = S.invoice_no || 'ออกเลขอัตโนมัติเมื่อ POST'; }
    setV('Cust', S.customer_name); setV('Addr', S.customer_address); setV('Tax', S.customer_tax_id); setV('Br', S.customer_branch); setV('Con', S.customer_contact); setV('Mail', S.customer_email);
    setV('Date', S.invoice_date); setV('Term', S.credit_term); setV('Due', S.due_date); setV('Rate', Number(S.wht_rate)); setV('Decl', S.decl_no); setV('Po', S.customer_po); setV('Master', S.master_bl); setV('House', S.house_bl); setV('By', S.prepared_by_name); setV('Remark', S.remark);
    const showErr = (m) => { const e = $('#ivErr'); e.textContent = m ? '⚠ ' + m : ''; e.classList.toggle('hidden', !m); };
    const fillCust = (name) => { const c = custs.find((x) => String(x.customer_name).trim().toLowerCase() === String(name || '').trim().toLowerCase()); if (!c) return false;
      [['Addr', c.address], ['Tax', c.tax_id], ['Br', c.branch], ['Con', c.contact], ['Mail', c.email]].forEach(([k, v]) => { if (v && !q(k).value) q(k).value = v; }); if (c.credit_term != null && isNew && !dirty) { q('Term').value = c.credit_term; q('Due').value = blAddDays(q('Date').value, c.credit_term); } return true; };
    if (!ro) { q('Cust').onchange = () => { fillCust(q('Cust').value); dirty = true; };
      const reDue = () => { const d = q('Date').value; if (d) q('Due').value = blAddDays(d, q('Term').value || 0); }; q('Date').onchange = reDue; q('Term').oninput = reDue; q('Rate').oninput = () => drawSum();
      $$('input,textarea,select', page).forEach((el) => el.addEventListener('input', () => { dirty = true; })); }
    // ---- ③ รายการ ----
    // CODE ที่เลือกได้ = ACTIVE + CODE ที่อยู่ในเอกสารนี้อยู่แล้ว (แม้ปิดใช้งานภายหลัง · กติกาเดียวกับ Server RUN-36)
    const prevCodes = new Set(((inv && inv.items) || []).map((x) => x.code).filter(Boolean)); const codeOf = (v) => codes.find((y) => y.code === String(v || '').trim().toUpperCase());
    const codeOk = (v) => { const c = String(v || '').trim().toUpperCase(); return !!c && (!!codeOf(c) || prevCodes.has(c)); };
    const tagOf = (x) => (x.code && !codeOk(x.code) ? '<span class="iv-tag bad">CODE ไม่อยู่ในรายการบริการ</span>' : ''); // local178: ใต้ DESCRIPTION แสดงเฉพาะคำเตือน CODE ผิด (ไม่แสดง Service / Receipt / ไม่หัก WHT / COST)
    const tyOf = (x) => (x.item_type === 'ADVANCE' ? '<span class="iv-ty rc">Receipt</span>' : x.code ? '<span class="iv-ty sv">Service</span>' : '<span class="muted">-</span>'); // ประเภทตาม CODE: SERVICE = Service · ADVANCE = Receipt
    const sortSR = () => { const a = blSortSR(S.items); if (a.some((x, i) => x !== S.items[i])) S.items.splice(0, S.items.length, ...a); }; // Service ก่อน Receipt เสมอ
    const isLegacy = (x) => (x.unit_price === '' || x.unit_price == null) && !x._u && x.amount !== '' && x.amount != null;
    const unitV = (x) => { if (x.unit_price === '' && x._u) return ''; if (x.unit_price !== '' && x.unit_price != null) return Number(x.unit_price); if (x.amount === '' || x.amount == null) return ''; return Math.round(blUnit(x) * 10000) / 10000; };
    const amtIn = (x, on) => (on ? `<input type="number" min="0" step="0.01" class="inp inp-s r" data-k="unit_price" value="${unitV(x)}" placeholder="ราคาต่อหน่วย" title="ราคาต่อหน่วย">` : '<span class="muted">-</span>');
    // local181: Total Amount = Quantity × ราคาต่อหน่วย · รายการเดิม (ยังไม่มีราคาต่อหน่วย) แก้ Quantity = แยกราคาต่อหน่วยจากยอดรวมเดิม (ไม่คูณซ้ำ)
    const reCalc = (x, k) => { const q = x.quantity === '' || x.quantity == null ? NaN : Number(x.quantity);
      if (isLegacy(x)) return; // รายการเดิม: AMOUNT = ยอดรวม · ราคาต่อหน่วยแสดง = AMOUNT ÷ Quantity
      if (k === 'unit_price') x._u = true; const u = x.unit_price === '' || x.unit_price == null ? NaN : Number(x.unit_price);
      const qm = x.item_type === 'ADVANCE' || x.quantity === '' || x.quantity == null ? 1 : q; // local184: Quantity ว่าง = คูณ 1 (ช่องยังว่าง) · ADVANCE ไม่ใช้ Quantity
      x.amount = qm >= 0 && u >= 0 ? Math.round(Number((qm * u).toFixed(4)) * 100) / 100 : ''; };
    // local185: เรียงตามเลข No. (น้อย → มาก) ภายในกลุ่ม · Service ก่อน Receipt · เลขซ้ำคงลำดับเดิม · แล้วเรียงเลขใหม่ 1, 2, 3…
    const normOrder = () => { const k = S.items.map((x, i) => ({ x, i, g: x.item_type === 'ADVANCE' ? 1 : 0, n: x._no !== '' && x._no != null && Number.isFinite(Number(x._no)) ? Number(x._no) : i + 1 }));
      k.sort((a, b) => a.g - b.g || a.n - b.n || a.i - b.i); S.items.splice(0, S.items.length, ...k.map((y) => y.x)); S.items.forEach((x) => { delete x._no; }); };
    const drawItems = () => { const tb = $('#ivItems tbody'); const n = S.items.length; const adv = (x) => x.item_type === 'ADVANCE';
      tb.innerHTML = S.items.map((x, i) => ro ? `<tr><td class="c"><span class="iv-no">${i + 1}</span></td><td class="mono b">${h(x.code || '')}</td><td>${h(x.description)}</td><td class="c">${h(blQtyOf(x))}</td><td class="r">${adv(x) ? '-' : blF(blUnit(x))}</td><td class="r">${adv(x) ? blF(blUnit(x)) : '-'}</td><td class="r b">${blF(x.amount)}</td><td class="c muted">-</td></tr>`
      : `<tr data-i="${i}" class="${adv(x) ? 'iv-rc' : ''}"><td><div class="iv-nc"><input type="number" min="1" step="1" class="inp inp-s c iv-noin" data-no="${i}" value="${x._no !== '' && x._no != null ? h(String(x._no)) : i + 1}" title="เลขลำดับ — แก้แล้วกด No. ↕ เพื่อเรียง"><span class="iv-mv" hidden><button class="btn btn-xs" data-up="${i}" title="เลื่อนขึ้น" ${i && adv(S.items[i - 1]) === adv(x) ? '' : 'disabled'}>▲</button><button class="btn btn-xs" data-dn="${i}" title="เลื่อนลง" ${i < n - 1 && adv(S.items[i + 1]) === adv(x) ? '' : 'disabled'}>▼</button></span></div></td>
          <td><input class="inp inp-s mono ${x.code && !codeOk(x.code) ? 'bad' : ''}" data-k="code" value="${h(x.code || '')}" maxlength="30" placeholder="พิมพ์ค้นหา CODE / ชื่อ" autocomplete="off"></td>
        <td><input class="inp inp-s" data-k="description" value="${h(x.description || '')}" maxlength="300"><div class="iv-dty"><span data-ty hidden>${tyOf(x)}</span><span class="iv-tags">${tagOf(x)}</span></div></td>
        <td>${adv(x) ? '' : `<input type="number" min="0" step="0.01" class="inp inp-s c" data-k="quantity" value="${x.quantity == null || x.quantity === '' ? '' : Number(x.quantity)}">`}</td>
        <td class="r">${amtIn(x, !adv(x))}</td><td class="r">${amtIn(x, adv(x))}</td><td class="r b" data-tot>${x.amount === '' || x.amount == null ? '-' : blF(x.amount)}</td>
        <td class="c nowrap"><button class="btn btn-xs" data-edt="${i}" title="แก้ไขรายการ (COST ต้นทุนภายใน)">✏️</button> <button class="btn btn-xs iv-del" data-del="${i}" title="ลบรายการ">🗑️</button></td></tr>`).join('')
        || `<tr><td colspan="8" class="empty">ยังไม่มีรายการ — กด ＋ เพิ่มรายการ</td></tr>`;
      if (!ro) { $$('#ivItems tr[data-i]').forEach((tr) => { const x = S.items[+tr.dataset.i];
          $$('[data-k]', tr).forEach((el) => { const k = el.dataset.k; el.addEventListener('input', () => { dirty = true; x[k] = el.value;
            // CODE ตรงกับ Master → ประเภท / ฐาน WHT ตาม CODE (ค่าขนส่ง = ฐาน WHT · Advance ไม่เป็นฐาน) · DESCRIPTION เติมเมื่อยังว่าง
            if (k === 'code') { const v = el.value.trim().toUpperCase(); const c = codeOf(v); x.code = v;
              if (c) { if (v !== x._code) { x.description = c.description; $('[data-k=description]', tr).value = c.description; } x._code = v; x.item_type = c.item_type === 'ADVANCE' ? 'ADVANCE' : 'SERVICE'; x.wht_base = x.item_type !== 'ADVANCE' && !!c.wht; drawSum(); } // เลือก CODE → เติม DESCRIPTION + WHT 1% ตาม CODE
              el.classList.toggle('bad', !!v && !codeOk(v)); $('.iv-tags', tr).innerHTML = tagOf(x); $('[data-ty]', tr).innerHTML = tyOf(x);
              if (c && (tr.classList.contains('iv-rc') !== (x.item_type === 'ADVANCE'))) { if (x.item_type === 'ADVANCE') x.quantity = ''; if (!isLegacy(x)) reCalc(x, ''); drawSum(); drawItems(); const f = $(`#ivItems tr[data-i="${S.items.indexOf(x)}"] [data-k=description]`); if (f) f.focus(); return; } } // ประเภทเปลี่ยน → ย้ายไปกลุ่ม Service / Receipt
            if (k === 'unit_price' || k === 'quantity') { reCalc(x, k); const t = $('[data-tot]', tr); if (t) t.textContent = x.amount === '' ? '-' : blF(x.amount); }
            drawSum(); }); });
          ivCombo($('[data-k=code]', tr), () => codes.map((c) => ({ v: c.code, s: `${c.code} ${c.description}`.toLowerCase(), html: cbRow(c.code, c.description, `· ${c.item_type === 'ADVANCE' ? 'Receipt' : 'Service'}${c.item_type !== 'ADVANCE' && c.wht ? ' · WHT 1%' : ''}`) })), null, 'ไม่พบรายการบริการ'); });
        const mv = (i, j) => { [S.items[i], S.items[j]] = [S.items[j], S.items[i]]; dirty = true; drawItems(); };
        $$('#ivItems [data-up]').forEach((b) => b.onclick = () => mv(+b.dataset.up, +b.dataset.up - 1)); $$('#ivItems [data-dn]').forEach((b) => b.onclick = () => mv(+b.dataset.dn, +b.dataset.dn + 1));
        $$('#ivItems [data-edt]').forEach((b) => b.onclick = () => { const x = S.items[+b.dataset.edt]; if (!x) return; // ✏️ แก้ไขรายการ: DESCRIPTION / Quantity / AMOUNT / COST (ต้นทุนภายใน · ไม่แสดงในเอกสารลูกค้า)
          T.modal({ title: `แก้ไขรายการ ${+b.dataset.edt + 1} · ${x.code || ''}`, size: 's iv-em', body: `<div class="field"><label>DESCRIPTION</label><input class="inp" id="em_d" maxlength="300" value="${h(x.description || '')}"></div><div class="grid g2"><div class="field"><label>Quantity</label><input type="number" min="0" step="0.01" class="inp" id="em_q" value="${adv(x) || x.quantity == null || x.quantity === '' ? '' : Number(x.quantity)}" ${adv(x) ? 'disabled placeholder="ไม่ใช้กับ Advance"' : ''}></div><div class="field"><label>ราคาต่อหน่วย (${adv(x) ? 'Advance' : 'Service'} · บาท)</label><input type="number" min="0" step="0.01" class="inp" id="em_a" value="${unitV(x)}"></div></div><div class="field"><label>COST (ต้นทุนภายใน · ไม่แสดงในเอกสารลูกค้า)</label><input type="number" min="0" step="0.01" class="inp" id="em_c" value="${x.cost === '' || x.cost == null ? '' : Number(x.cost)}"></div>`,
            foot: '<button class="btn" data-close>ยกเลิก</button><button class="btn btn-p" id="em_ok">ตกลง</button>', onOpen: (el, close) => { $('#em_ok', el).onclick = () => { x.description = $('#em_d', el).value; const u0 = unitV(x); x.quantity = adv(x) ? '' : $('#em_q', el).value; if (String($('#em_a', el).value) !== String(u0)) { x.unit_price = $('#em_a', el).value; x._u = true; } if (!isLegacy(x)) reCalc(x, 'unit_price'); x.cost = $('#em_c', el).value; dirty = true; close(); drawItems(); }; } }); });
        $$('#ivItems [data-del]').forEach((b) => b.onclick = () => { S.items.splice(+b.dataset.del, 1); dirty = true; drawItems(); });
        $$('#ivItems [data-no]').forEach((el) => el.addEventListener('input', () => { const x = S.items[+el.dataset.no]; if (x) { x._no = el.value; dirty = true; } })); }
      drawSum(); };
    const drawSum = () => { const c = blCalc(S.items, ro ? S.wht_rate : q('Rate').value); $('#ivSum').innerHTML = `<div><span>Subtotal <small>(รวมก่อนหักภาษี)</small></span><b>${blF(c.subtotal)}</b></div>${c.advance ? `<div class="xs"><span>· รวม Advance (ไม่หัก ณ ที่จ่าย)</span><span>${blF(c.advance)}</span></div>` : ''}<div><span>WHT ${Number(ro ? S.wht_rate : q('Rate').value) || 0}% <small>(ฐาน ${blF(c.wht_base)})</small></span><b class="dp-ded">${blF(c.wht)}</b></div><div class="g"><span>Grand Total <small>(ยอดสุทธิ)</small></span><span id="ivGrand">${blF(c.grand)}</span></div>`; };
    // ---- ① JOB / ตู้ ----
    const ctKey = (jid, cid) => jid + ':' + (cid || 'c1'); const selected = () => new Set(S.links.map((l) => ctKey(l.job_id, l.container_id)));
    const loadSrc = async (ids) => { const need = ids.filter((x) => !srcJobs.has(x)); if (!need.length) return; const d = await T.auth('tnj_inv_source', { p_job_ids: need }, { silent: true }); (d.jobs || []).forEach((j) => srcJobs.set(j.id, j)); };
    const ftOf = (job, ct) => { try { const ft = freeTime(Object.assign({}, job, { containers: job.containers || [], timeline: job.timeline || [] }), ct); return ft.state === 'ok' || ft.state === 'over' ? ft : null; } catch (_) { return null; } };
    const ivDT = (v) => { const d = new Date(v); return isNaN(d) ? '-' : `${T.pad(d.getDate())}/${T.pad(d.getMonth() + 1)}/${d.getFullYear()} ${T.pad(d.getHours())}:${T.pad(d.getMinutes())}`; };
    const fv = (l, v, cls = '') => `<div class="iv-f ${cls}"><label>${l}</label><div class="iv-v">${v}</div></div>`; const uq = (a) => [...new Set(a.filter(Boolean))];
    // ① ข้อมูล JOB ขนส่ง (RUN-38): ดึงจาก JOB อัตโนมัติ · แก้ไขได้ทุกช่อง · เก็บใน INVOICE (job_info) เท่านั้น ไม่แก้ JOB ต้นฉบับ
    const JI = JSON.parse(JSON.stringify((inv && inv.job_info) || {})); const jiv = (jid, k, d) => (JI[jid] && JI[jid][k] != null ? JI[jid][k] : d);
    const collectJI = () => { $$('#ivCts [data-ji]').forEach((el) => { (JI[el.dataset.ji] = JI[el.dataset.ji] || {})[el.dataset.jk] = el.value; }); return JI; };
    const fi = (jid, k, l, d, cls = '') => `<div class="iv-f ${cls}"><label>${l}</label><input class="inp iv-in" data-ji="${jid}" data-jk="${k}" maxlength="300" value="${h(jiv(jid, k, d == null ? '' : d))}" ${ro ? 'disabled' : ''} autocomplete="off"></div>`;
    const drawCts = () => { const box = $('#ivCts'); if (!box) return; const jids = jobsAll; if (!jids.length) { box.innerHTML = '<div class="xs muted">ยังไม่ได้เลือก JOB</div>'; return; }
      const j0 = jids.map((x) => srcJobs.get(x)).find(Boolean); const jc = $('#ivJCust'); if (jc) jc.innerHTML = j0 ? `<span class="iv-chip">ลูกค้า: <b>${h(j0.customer_name)}</b></span>` : '';
      const sel = selected(); box.innerHTML = (jids.length > 1 ? `<div class="iv-jn">${jids.length} JOB · วางบิลใน INVOICE นี้ ${S.links.length} ตู้</div>` : '') + jids.map((jid) => { const j = srcJobs.get(jid); const info = j || jobInfo.get(jid) || {};
        if (!j) return `<div class="iv-job">${fi(jid, 'job_no', 'JOB No.', info.job_no)}${fi(jid, 'bl_no', 'B/L, BOOKING', info.bl_no)}</div>`;
        const job = Object.assign({}, j, { containers: j.containers || [], timeline: j.timeline || [] }); const cts = hlContainers(job); const tl = job.timeline; const t1 = tl[0], tn = tl[tl.length - 1];
        const ctHtml = cts.map((ct) => { const k = ctKey(j.id, ct.id); const other = (j.links || []).find((l) => (l.container_id || null) === (ct.id || null) && l.invoice_id !== S.id); const ft = ftOf(job, ct);
          return `<div class="bl-ctr iv-ctr ${other ? 'dis' : ''}"><label class="iv-ctl"><input type="checkbox" data-ct="${k}" ${sel.has(k) ? 'checked' : ''} ${other || ro ? 'disabled' : ''}> ตู้ ${ct.no}</label><input class="inp inp-s mono iv-in iv-ctn" data-ji="${jid}" data-jk="ct_${ct.id || 'c1'}" maxlength="300" value="${h(jiv(jid, 'ct_' + (ct.id || 'c1'), ct.container_no || ''))}" placeholder="เบอร์ตู้" ${ro ? 'disabled' : ''} autocomplete="off"> <span class="xs muted">· Timeline ${ft ? (ft.total > 0 ? blF(ft.total) + ' บาท' : 'ไม่มีค่าใช้จ่าย') : 'คำนวณไม่ได้'}</span>${other ? ` <span class="badge amber xs">อยู่ใน ${h(other.invoice_no || 'ร่าง')}</span>` : ''}</div>`; }).join('');
        const nSel = cts.filter((ct) => sel.has(ctKey(j.id, ct.id))).length;
        return `<div class="iv-job">${fi(jid, 'job_no', 'JOB No.', j.job_no)}${fi(jid, 'job_date', 'วันที่งาน', hlDMY(j.job_date))}${fi(jid, 'customer_name', 'ลูกค้า', j.customer_name)}${fi(jid, 'billing_place', 'สถานที่วางบิล', j.billing_place)}${fi(jid, 'bl_no', 'B/L, BOOKING', j.bl_no)}${fi(jid, 'job_mode', 'MODE', (j.job_mode || []).slice().sort().reverse().join('+'))}
          ${fi(jid, 'driver', 'คนขับ', uq(cts.map((c) => [c.driver_name, c.license_plate].filter(Boolean).join(' · '))).join(', '))}${fi(jid, 'port', 'ท่านำเข้า / รับตู้', uq(cts.map((c) => c.pickup_location_text)).join(', '))}${fi(jid, 'status', 'สถานะงาน', (j.status === 'COMPLETED' ? '✓ ' : '') + (T.ST_TH[j.status] || j.status || ''))}
          ${fv(`ตู้ (${cts.length} ตู้ · วางบิล ${nSel} ตู้)`, ctHtml, 's2 iv-cts')}${fi(jid, 'timeline', 'Timeline / สถานะล่าสุด', tl.length ? `${ivDT(t1.event_at)} – ${ivDT(tn.event_at)} · ${tn.title}` : '', 's2')}</div>`; }).join('');
      $$('#ivCts [data-ji]').forEach((el) => el.addEventListener('input', () => { (JI[el.dataset.ji] = JI[el.dataset.ji] || {})[el.dataset.jk] = el.value; dirty = true; }));
      // ลูกค้า / สถานที่วางบิล = Searchable Dropdown เดียวกับหน้าเปิดงาน (ivCombo) · ข้อมูลจาก ⚙️ ตั้งค่า → 👥 ข้อมูลลูกค้า (M.customers)
      if (!ro) $$('#ivCts [data-jk=customer_name], #ivCts [data-jk=billing_place]').forEach((el) => { el.placeholder = 'พิมพ์ค้นหา CODE / ชื่อ'; cbCust(el); });
      $$('#ivCts [data-ct]').forEach((cb) => cb.onchange = () => { const [jid, cid] = cb.dataset.ct.split(':'); const c0 = cid === 'c1' ? null : cid; dirty = true;
        if (cb.checked) S.links.push({ job_id: jid, container_id: c0 }); else S.links = S.links.filter((l) => !(l.job_id === jid && (l.container_id || null) === c0)); drawCts(); }); };
    const jobsAll = preset ? [...new Set(preset.links.map((l) => l.job_id))] : [...new Set(S.links.map((l) => l.job_id))]; // JOB ที่เปิดมา (ติ๊กตู้ออกหมดแล้ว JOB ยังแสดง ติ๊กกลับได้)
    // ลูกค้า: เติมจาก JOB แรกเมื่อช่องว่าง (ข้อมูลลูกค้าเดิมของ TRANSPORT NJ · ไม่ดึงจาก ACCOUNTING)
    const setBillTo = (name) => { const n = String(name || '').trim(); if (!n || ro) return; const m = custByName(n); q('Cust').value = m ? m.name : n;
      [['Addr', m && m.address], ['Tax', m && m.tax_id], ['Br', m && m.branch]].forEach(([k, v]) => { q(k).value = v || ''; }); };
    const bpOfFirst = () => { const jid = jobsAll[0]; const el = jid && $(`#ivCts [data-ji="${jid}"][data-jk=billing_place]`); return el ? el.value : ''; };
    const applyCust = (j) => { if (!j || q('Cust').value.trim()) return; q('Cust').value = j.customer_name;
      { const m = M.customers.find((x) => x.id === j.customer_id) || M.customers.find((x) => String(x.name || '').trim().toLowerCase() === String(j.customer_name || '').trim().toLowerCase()); // 👥 ข้อมูลลูกค้า (ชุดเดียว)
        if (m) { q('Cust').value = m.name; [['Addr', m.address], ['Tax', m.tax_id], ['Br', m.branch], ['Con', m.contact || m.phone]].forEach(([k, v]) => { if (v && !q(k).value) q(k).value = v; }); } } if (!fillCust(j.customer_name) && j.customer_address && !q('Addr').value) q('Addr').value = j.customer_address; if (!q('Con').value && j.customer_contact) q('Con').value = j.customer_contact; };
    // ---- ⏱ ดึงจาก Timeline: ค่ารอเกิน Free Time / ค่าค้างคืน ของตู้ที่เลือก (ยอดลูกค้าตาม Timeline · ไม่ดึงค่าคนขับ · กันซ้ำ) ----
    const pullTl = async () => { const jids = [...new Set(S.links.map((l) => l.job_id))]; if (!jids.length) return T.toast('กรุณาเลือก JOB / ตู้ ก่อน', 'warn');
      try { T.loading(true); await loadSrc(jids); } catch (e) { return blErr(e); } finally { T.loading(false); }
      const have = new Set(S.items.map((x) => x.source_key).filter(Boolean)); let add = 0; const skip = new Set(); const tc = (k) => { const c = codeOf(k === 'FT' ? 'OVER FREE TIME' : 'OVER NIGHT') || codeOf(k); if (!c) skip.add(k === 'FT' ? 'OVER FREE TIME' : 'OVER NIGHT'); return c; };
      S.links.forEach((l) => { const j = srcJobs.get(l.job_id); if (!j) return; const job = Object.assign({}, j, { containers: j.containers || [], timeline: j.timeline || [] }); const ct = hlContainers(job).find((c) => (c.id || null) === (l.container_id || null)); if (!ct) return; const ft = ftOf(job, ct); if (!ft) return;
        const ref = `${j.job_no || ''} ตู้ ${ct.no}${ct.container_no ? ' ' + ct.container_no : ''}`; const key = (t) => `TL:${t}:${j.id}:${ct.id || 'c1'}`;
        if (ft.charge > 0 && !have.has(key('FT'))) { const c = tc('FT'); if (c) { S.items.push({ code: c.code, _code: c.code, description: `ค่ารอ เกิน FREE TIME ${ft.bill_hours} ชม. · ${ref}`, item_type: c.item_type === 'ADVANCE' ? 'ADVANCE' : 'SERVICE', cost: '', amount: ft.charge, wht_base: c.item_type !== 'ADVANCE' && !!c.wht, job_id: j.id, container_id: ct.id || null, source_key: key('FT') }); add++; } }
        if (ft.night_fee > 0 && !have.has(key('NIGHT'))) { const c = tc('NIGHT'); if (c) { S.items.push({ code: c.code, _code: c.code, description: `ค่าค้างคืน ${ft.nights} คืน · ${ref}`, item_type: c.item_type === 'ADVANCE' ? 'ADVANCE' : 'SERVICE', cost: '', amount: ft.night_fee, wht_base: c.item_type !== 'ADVANCE' && !!c.wht, job_id: j.id, container_id: ct.id || null, source_key: key('NIGHT') }); add++; } } });
      if (skip.size) T.toast(`CODE ${[...skip].join(' / ')} ปิดใช้งานใน ⚙️ ตั้งค่า → 🧾 รายการบริการ — ข้ามรายการนั้น`, 'warn', 6000);
      if (add) { dirty = true; drawItems(); T.toast(`ดึงค่าใช้จ่ายจาก Timeline ${add} รายการ`, 'ok'); } else if (!skip.size) T.toast('ไม่มีค่าใช้จ่ายจาก Timeline ที่ยังไม่ได้เพิ่ม', 'warn'); };
    // ---- บันทึก / POST / ปุ่มจัดการ ----
    const payload = () => ({ invoice_date: q('Date').value, credit_term: q('Term').value, due_date: q('Due').value, customer_name: q('Cust').value.trim(), customer_address: q('Addr').value, customer_tax_id: q('Tax').value, customer_branch: q('Br').value,
      customer_contact: q('Con').value, customer_email: q('Mail').value, decl_no: q('Decl').value, customer_po: q('Po').value, master_bl: q('Master').value, house_bl: q('House').value, prepared_by_name: q('By').value, remark: q('Remark').value, wht_rate: q('Rate').value,
      links: S.links, items: S.items.map((x) => ({ code: x.code, description: x.description, item_type: x.item_type, cost: x.cost === '' ? 0 : x.cost, amount: x.amount === '' ? 0 : x.amount, quantity: x.item_type === 'ADVANCE' || x.quantity == null ? '' : String(x.quantity), unit_price: x.unit_price === '' || x.unit_price == null ? '' : String(x.unit_price), wht_base: !!x.wht_base, job_id: x.job_id || null, container_id: x.container_id || null, source_key: x.source_key || null })) });
    const check = () => { if (!S.links.length) return 'กรุณาเลือก JOB / ตู้ อย่างน้อย 1 รายการ'; if (!q('Cust').value.trim()) return 'กรุณาระบุชื่อบริษัทลูกค้า'; if (!S.items.length) return 'กรุณาเพิ่มรายการค่าใช้จ่ายอย่างน้อย 1 รายการ';
      const nc = S.items.findIndex((x) => !codeOk(x.code)); if (nc >= 0) return `บรรทัด ${nc + 1} กรุณาเลือก CODE จาก ⚙️ ตั้งค่า → 🧾 รายการบริการ (ACTIVE)`;
      const bad = S.items.findIndex((x) => !String(x.description || '').trim()); if (bad >= 0) return `บรรทัด ${bad + 1} กรุณากรอก DESCRIPTION`;
      const nq = S.items.findIndex((x) => x.item_type !== 'ADVANCE' && x.quantity !== '' && x.quantity != null && !(Number(x.quantity) >= 0)); if (nq >= 0) return `บรรทัด ${nq + 1} Quantity ต้องเป็นตัวเลข (หรือเว้นว่าง)`; // local184: Quantity ไม่บังคับกรอก
      const nu = S.items.findIndex((x) => !isLegacy(x) && (x.unit_price === '' || x.unit_price == null || !(Number(x.unit_price) >= 0))); if (nu >= 0) return `บรรทัด ${nu + 1} กรุณากรอกราคาต่อหน่วย (${S.items[nu].item_type === 'ADVANCE' ? 'Advance' : 'Service'})`; if (S.items.some((x) => Number(x.amount) < 0 || Number(x.cost) < 0)) return 'ยอดเงินห้ามติดลบ'; return ''; };
    let busy = false;
    const save = async (silentOk) => { if (!ro) { normOrder(); drawItems(); } const e = check(); showErr(e); if (e) return null; busy = true;
      try { T.loading(true); let d = await T.auth('tnj_inv_save', { p_id: S.id || null, p: payload() }, { silent: true });
        collectJI(); if (Object.keys(JI).length || (inv && inv.job_info)) { try { d = await T.auth('tnj_inv_job_info_set', { p_id: d.id, p_info: JI }, { silent: true }); } catch (e2) { if (/PGRST202|Could not find the function/.test(String((e2 && e2.message) || e2))) T.toast('ยังไม่ได้ติดตั้ง SQL RUN-38 — ข้อมูล JOB ที่แก้ใน INVOICE ยังไม่ถูกบันทึก', 'warn', 6000); else throw e2; } }
        dirty = false; if (!silentOk) T.toast('บันทึกร่างแล้ว ✓', 'ok'); return d; }
      catch (er) { showErr(T.parseErr(er).text); return null; } finally { busy = false; T.loading(false); } };
    const changed = () => { try { opt.onChange && opt.onChange(); } catch (_) { } };
    const reopen = (d) => { changed(); if (inModal) return blInvEditor(page, d.id, { modal: opt.modal, onChange: opt.onChange }); if (location.hash === '#/billing/inv/' + d.id) T.render(); else location.replace('#/billing/inv/' + d.id); };
    const preview = () => { if (!ro) { normOrder(); drawItems(); } const d = ro ? (S.snapshot || S) : Object.assign({}, S, payload(), { job_info: collectJI(), items: S.items, links: S.links.map((l) => { const j = srcJobs.get(l.job_id) || jobInfo.get(l.job_id) || {}; const ct = j.id ? hlContainers(Object.assign({}, j, { containers: j.containers || [] })).find((c) => (c.id || null) === (l.container_id || null)) : null; return Object.assign({ job_no: j.job_no, bl_no: j.bl_no, container_no: ct ? ct.container_no : null }, l); }) });
      const co = (S.snapshot && S.snapshot.company) || (inv && inv.company) || src.company || {}; const go = (c) => blPreview(blInvDoc(d, c, S.status === 'POSTED' ? '' : S.status === 'CANCELLED' ? 'ยกเลิก' : 'DRAFT'), S.invoice_no || 'ตัวอย่าง INVOICE (ร่าง)');
      if (co.company_name || S.snapshot) return go(co); T.auth('tnj_inv_company_get', {}, { silent: true }).then(go).catch(() => go({})); };
    const xlsx = async () => { try { T.loading(true); await ensureXlsx(); if (!ro) { normOrder(); drawItems(); } const d = ro ? (S.snapshot || S) : Object.assign({}, S, payload(), { job_info: collectJI(), items: S.items, links: S.links.map((l) => { const j = srcJobs.get(l.job_id) || jobInfo.get(l.job_id) || {}; const ct = j.id ? hlContainers(Object.assign({}, j, { containers: j.containers || [] })).find((c) => (c.id || null) === (l.container_id || null)) : null; return Object.assign({ job_no: j.job_no, bl_no: j.bl_no, container_no: ct ? ct.container_no : null }, l); }) });
      const it = blSortSR(d.items || []); const c = blCalc(it, d.wht_rate); const jx = blJobFacts(d); const jobs = [...new Set((d.links || []).map((l) => (d.job_info && d.job_info[l.job_id] && d.job_info[l.job_id].job_no) || l.job_no).filter(Boolean))];
      const aoa = [['Invoice / ใบแจ้งหนี้', d.invoice_no || '(ร่าง)'], ['Customer Name', d.customer_name || ''], ['Tax ID', d.customer_tax_id || ''], ['Branch', d.customer_branch || ''], ['Address', d.customer_address || ''], ['Date', hlDMY(d.invoice_date)], ['Due Date', hlDMY(d.due_date)], ['Job No.', jobs.join(', ')],
        ['Billing Customer', jx.cust || 'N/A'], ['B/L, Booking', jx.bl || 'N/A'], ['Quantity', blCtQ(jx.qty)], ['Mode', jx.mode || 'N/A'], ['Remarks', blRemark(d, jx)], [], ['No.', 'Code', 'Description', 'ประเภท', 'Quantity', 'Service (บาท)', 'Advance (บาท)', 'Total Amount (บาท)']]
        .concat(it.map((x, i) => [i + 1, x.code || '', x.description, x.item_type === 'ADVANCE' ? 'Receipt' : 'Service', blQtyOf(x) === '' ? '' : Number(x.quantity), x.item_type === 'ADVANCE' ? '' : blR2(blUnit(x)) || 0, x.item_type === 'ADVANCE' ? blR2(blUnit(x)) || 0 : '', Number(x.amount) || 0]))
        .concat([[], ['', '', 'Total', '', '', c.service, c.advance, c.subtotal], ['', '', `หัก ณ ที่จ่าย ${Number(d.wht_rate) || 0}%`, '', '', '', '', c.wht], ['', '', 'ยอดสุทธิ (Grand Total)', '', '', '', '', c.grand]]);
      const ws = XLSX.utils.aoa_to_sheet(aoa); ws['!cols'] = [8, 26, 44, 10, 10, 16, 16, 18].map((w) => ({ wch: w })); const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'INVOICE'); XLSX.writeFile(wb, `${d.invoice_no || 'INVOICE_DRAFT'}.xlsx`); } catch (e) { T.err(e); } finally { T.loading(false); } };
    const foot = $('#ivFoot'); const sa = T.session.role === 'SUPER_ADMIN'; const back = inModal ? `<button class="btn" id="ivBack">✕ ${S.status === 'DRAFT' ? 'ปิด / ยกเลิก' : 'ปิด'}</button>` : '<a class="btn" href="#/billing?tab=inv" id="ivBack">← ย้อนกลับ</a>';
    foot.innerHTML = S.status === 'DRAFT' ? `${S.id && !S.invoice_no ? '<button class="btn btn-r" id="ivDelete">🗑 DELETE</button>' : ''}${back}<span class="grow"></span><button class="btn" id="ivSave">💾 บันทึกร่าง</button><button class="btn" id="ivPv">📄 ตัวอย่าง PDF</button><button class="btn" id="ivPrint">🖨 PRINT</button><button class="btn btn-g" id="ivXls">📊 Excel</button><button class="btn btn-p" id="ivPost">✅ POST / ออกเลข INVOICE</button>`
      : `${S.status === 'POSTED' && sa ? '<button class="btn" id="ivUnpost">↩ UNPOST</button>' : ''}${S.status === 'POSTED' ? '<button class="btn btn-r" id="ivCancel">⛔ ยกเลิกเอกสาร</button>' : ''}${back}<span class="grow"></span><button class="btn" id="ivPv">📄 ตัวอย่าง PDF</button><button class="btn btn-g" id="ivXls">📊 Excel</button><button class="btn btn-p" id="ivPrint">🖨 PRINT</button>`;
    $('#ivPv').onclick = preview; $('#ivXls').onclick = xlsx;
    if (inModal) $('#ivBack').onclick = () => opt.modal.close();
    const bPr = $('#ivPrint'); if (bPr) bPr.onclick = () => { preview(); setTimeout(() => { const b = $('#blPrint'); const f = $('#blFrame'); if (b && f) { if (f.contentDocument && f.contentDocument.readyState === 'complete') b.click(); else f.addEventListener('load', () => b.click(), { once: true }); } }, 0); };
    const done = () => { if (inModal) opt.modal.close(); opt.closeOnSave(); }; // local177: กลับ 📊 รายงานการวางบิล ทันที
    const bS = $('#ivSave'); if (bS) bS.onclick = async () => { if (busy) return; const d = await save(); if (d) { if (opt.closeOnSave) done(); else reopen(d); } };
    const bP = $('#ivPost'); if (bP) bP.onclick = async () => { if (busy) return; const e = check(); showErr(e); if (e) return; const c = blCalc(S.items, q('Rate').value);
      if (!(await T.confirm('POST / ออกเลข INVOICE', `ยืนยันออก INVOICE ให้ <b>${h(q('Cust').value)}</b> ยอดสุทธิ <b>${blF(c.grand)}</b> บาท<br><span class="xs muted">POST แล้วยอดจะถูกล็อก (แก้ไขต้อง UNPOST โดย SUPER_ADMIN)</span>`, 'POST', 'btn-p'))) return;
      const d = await save(true); if (!d) return; try { T.loading(true); const p2 = await T.auth('tnj_inv_post', { p_id: d.id }, { silent: true }); T.toast(`ออก INVOICE ${p2.invoice_no} แล้ว ✓${opt.closeOnSave ? ' → 🧾 ใบเสร็จรับเงิน (รอรับชำระ)' : ''}`, 'ok', 5000); if (opt.closeOnSave) done(); else reopen(p2); } catch (er) { showErr(T.parseErr(er).text); reopen(d); } finally { T.loading(false); } };
    const bD = $('#ivDelete'); if (bD) bD.onclick = async () => { if (!(await T.confirm('ลบร่าง INVOICE', 'ลบร่างนี้? (เอกสารที่ยังไม่เคยออกเลขเท่านั้น)', 'ลบ', 'btn-r'))) return; try { T.loading(true); await T.auth('tnj_inv_delete', { p_id: S.id }, { silent: true }); T.toast('ลบร่างแล้ว', 'ok'); changed(); if (inModal) opt.modal.close(); else location.hash = '#/billing?tab=inv'; } catch (e) { showErr(T.parseErr(e).text); } finally { T.loading(false); } };
    const bU = $('#ivUnpost'); if (bU) bU.onclick = async () => { const why = await T.prompt('UNPOST INVOICE', `เหตุผลการ UNPOST ${S.invoice_no} (บันทึก Audit)`); if (!why) return; try { T.loading(true); const d = await T.auth('tnj_inv_unpost', { p_id: S.id, p_reason: why }, { silent: true }); T.toast('UNPOST แล้ว — กลับเป็นร่าง (เลขเดิม)', 'ok'); reopen(d); } catch (e) { showErr(T.parseErr(e).text); } finally { T.loading(false); } };
    const bC = $('#ivCancel'); if (bC) bC.onclick = async () => { const why = await T.prompt('ยกเลิก INVOICE', `เหตุผลการยกเลิก ${S.invoice_no} (เลขและประวัติยังอยู่)`); if (!why) return; try { T.loading(true); const d = await T.auth('tnj_inv_cancel', { p_id: S.id, p_reason: why }, { silent: true }); T.toast('ยกเลิกเอกสารแล้ว', 'ok'); reopen(d); } catch (e) { showErr(T.parseErr(e).text); } finally { T.loading(false); } };
    if (!ro) { $('#ivAdd').onclick = () => { const nx = { code: '', description: '', item_type: 'SERVICE', cost: '', amount: '', wht_base: false }; S.items.push(nx); dirty = true; drawItems(); const f = $(`#ivItems tr[data-i="${S.items.indexOf(nx)}"] [data-k=description]`); if (f) f.focus(); };
      $('#ivTl').onclick = pullTl; const so = $('#ivSort'); if (so) so.onclick = () => { if (!S.items.length) return; normOrder(); dirty = true; drawItems(); }; }
    if (!ro) sortSR(); drawItems(); drawCts(); // เปิดเอกสาร: Service ก่อน Receipt (ข้อมูลเดิม) · หลังจากนี้ไม่เรียงอัตโนมัติระหว่างเพิ่ม / กรอก
    if (isNew && !ro) { applyCust(jobsAll.map((x) => srcJobs.get(x)).find(Boolean)); setBillTo(bpOfFirst()); } // RUN-39: CUSTOMER ใน INVOICE = สถานที่วางบิล (ว่าง → ลูกค้า JOB ตามเดิม)
    if (!ro) $('#ivCts').addEventListener('input', (e) => { const el = e.target; if (el.dataset && el.dataset.jk === 'billing_place' && el.dataset.ji === jobsAll[0]) { const m = custByName(el.value); if (m) setBillTo(m.name); } });
    const jids0 = jobsAll.filter((x) => !srcJobs.has(x)); if (jids0.length) loadSrc(jids0).then(() => drawCts()).catch(() => { });
  }

  // ---------- ใบวางบิล editor ----------
  async function blBillEditor(page, id) {
    const isNew = !id || id === 'new'; page.innerHTML = '<div class="empty">กำลังโหลด...</div>'; let b = null;
    try { if (!isNew) b = await T.auth('tnj_bill_get', { p_id: id }, { silent: true }); } catch (e) { page.innerHTML = `<div class="empty">${blMissing(e) ? 'ต้องติดตั้ง SQL RUN-31 ก่อนใช้งาน' : h(T.parseErr(e).text)} · <a href="#/billing?tab=bill">กลับ</a></div>`; return; }
    const today = flBkkToday(); const S = b ? { id: b.id, status: b.status, customer_name: b.customer_name, billing_date: b.billing_date, due_date: b.due_date, note: b.note, sel: new Set(b.invoices.map((x) => x.id)) } : { status: 'ACTIVE', customer_name: '', billing_date: today, due_date: blAddDays(today, 30), note: '', sel: new Set() };
    const ro = S.status !== 'ACTIVE'; let cand = { customers: [], invoices: [] }; let invs = b ? b.invoices.slice() : [];
    page.innerHTML = `<div class="page-head"><div class="flex"><a href="#/billing?tab=bill" class="small">💰 วางบิลลูกค้า</a> <span class="muted">›</span><h1>${isNew ? 'สร้างใบวางบิล' : `ใบวางบิล ${h(b.billing_no)}`}</h1> ${b ? blBadge(b.status) : ''}</div></div>
      ${S.status === 'CANCELLED' ? `<div class="alert err mb1">⛔ ยกเลิกแล้ว — ${h(b.cancel_reason || '')}</div>` : ''}
      <div class="card bl-sec"><div class="bl-h"><span class="bl-no">1</span><h3>ลูกค้า / วันที่วางบิล</h3></div><div class="card-b"><div class="bl-form f4">
        <div class="field s2"><label>ลูกค้า <span class="req">*</span></label><select class="inp" id="bnCust" ${b ? 'disabled' : ''}><option value="">-- เลือกลูกค้าที่มี INVOICE รอวางบิล --</option></select></div>
        <div class="field"><label>วันที่วางบิล</label><input type="date" class="inp" id="bnDate" value="${S.billing_date}" ${ro ? 'disabled' : ''}></div><div class="field"><label>ครบกำหนดชำระ (Due Date)</label><input type="date" class="inp" id="bnDue" value="${S.due_date}" ${ro ? 'disabled' : ''}></div>
        <div class="field s4"><label>หมายเหตุ</label><input class="inp" id="bnNote" maxlength="2000" value="${h(S.note || '')}" ${ro ? 'disabled' : ''}></div></div></div></div>
      <div class="card bl-sec"><div class="bl-h"><span class="bl-no g">2</span><h3>เลือก INVOICE (POST แล้ว · ลูกค้ารายเดียวกัน)</h3><span class="xs muted" id="bnCnt"></span></div><div class="tbl-wrap"><table class="tbl bl-tbl" id="bnInv"><tbody><tr><td class="empty">เลือกลูกค้าก่อน</td></tr></tbody></table></div></div>
      <div class="bl-grid b"><div></div><div class="card bl-sec"><div class="bl-h"><span class="bl-no r">3</span><h3>รวมยอดวางบิล</h3></div><div class="bl-sum" id="bnSum"></div></div></div><div class="alert err hidden" id="bnErr"></div>
      <div class="bl-foot">${b && !ro ? '<button class="btn btn-r" id="bnCancel">⛔ ยกเลิกใบวางบิล</button>' : ''}<a class="btn" href="#/billing?tab=bill">← ย้อนกลับ</a><span class="grow"></span>${b ? '<button class="btn" id="bnPv">📄 Preview / PDF</button>' : ''}${ro ? '' : '<button class="btn btn-p" id="bnSave">💾 บันทึกใบวางบิล</button>'}</div>`;
    const showErr = (m) => { const e = $('#bnErr'); e.textContent = m ? '⚠ ' + m : ''; e.classList.toggle('hidden', !m); };
    const list = () => { const m = new Map(); invs.forEach((x) => m.set(x.id, x)); (cand.invoices || []).forEach((x) => m.set(x.id, x)); return [...m.values()].sort((a, c) => String(a.invoice_no).localeCompare(String(c.invoice_no))); };
    const tot = () => { const v = list().filter((x) => S.sel.has(x.id)); const s = (k) => blR2(v.reduce((a, x) => a + (Number(x[k]) || 0), 0)); return { n: v.length, a: s('subtotal'), w: s('wht_amount'), g: s('grand_total') }; };
    const draw = () => { const v = list(); const t = $('#bnInv'); t.innerHTML = `<thead><tr><th style="width:34px">${ro ? '' : '<input type="checkbox" id="bnAll">'}</th><th>เลข INVOICE</th><th>วันที่</th><th>JOB</th><th>Due Date</th><th class="r">ยอดเงิน</th><th class="r">WHT</th><th class="r">ยอดสุทธิ</th></tr></thead><tbody>
      ${v.map((x) => `<tr><td class="c"><input type="checkbox" data-bi="${x.id}" ${S.sel.has(x.id) ? 'checked' : ''} ${ro ? 'disabled' : ''}></td><td class="b mono">${h(x.invoice_no)}</td><td>${hlDMY(x.invoice_date)}</td><td class="xs">${h((x.job_nos || []).join(', '))}</td><td>${hlDMY(x.due_date)}</td><td class="r">${blF(x.subtotal)}</td><td class="r">${blF(x.wht_amount)}</td><td class="r b">${blF(x.grand_total)}</td></tr>`).join('') || `<tr><td colspan="8" class="empty">${S.customer_name ? 'ไม่มี INVOICE ที่รอวางบิลของลูกค้านี้' : 'เลือกลูกค้าก่อน'}</td></tr>`}</tbody>`;
      $$('#bnInv [data-bi]').forEach((cb) => cb.onchange = () => { if (cb.checked) S.sel.add(cb.dataset.bi); else S.sel.delete(cb.dataset.bi); drawSum(); });
      const all = $('#bnAll'); if (all) { all.checked = v.length && v.every((x) => S.sel.has(x.id)); all.onchange = () => { v.forEach((x) => (all.checked ? S.sel.add(x.id) : S.sel.delete(x.id))); draw(); }; } drawSum(); };
    const drawSum = () => { const t = tot(); $('#bnCnt').textContent = `เลือก ${t.n} ใบ`; $('#bnSum').innerHTML = `<div><span>จำนวน INVOICE</span><b>${t.n} ใบ</b></div><div><span>ยอดรวม</span><b>${blF(t.a)}</b></div><div><span>หัก ณ ที่จ่าย</span><b class="dp-ded">${blF(t.w)}</b></div><div class="g"><span>ยอดสุทธิที่ต้องชำระ</span><span id="bnGrand">${blF(t.g)}</span></div>`; };
    const loadCand = async () => { try { cand = await T.auth('tnj_bill_candidates', { p_customer: S.customer_name || null, p_billing_id: S.id || null }, { silent: true }); } catch (e) { return blErr(e); } if (!$('#bnCust')) return;
      const names = [...new Set([...(cand.customers || []), ...(S.customer_name ? [S.customer_name] : [])])].sort(); $('#bnCust').innerHTML = '<option value="">-- เลือกลูกค้าที่มี INVOICE รอวางบิล --</option>' + names.map((n) => `<option ${n === S.customer_name ? 'selected' : ''}>${h(n)}</option>`).join(''); cbSelect($('#bnCust'), 'พิมพ์ค้นหา CODE / ชื่อลูกค้า (มี INVOICE รอวางบิล)'); $('#bnCust')._cbSync(); draw(); };
    $('#bnCust').onchange = () => { S.customer_name = $('#bnCust').value; S.sel = new Set(); invs = []; loadCand(); };
    const bs = $('#bnSave'); if (bs) bs.onclick = async () => { if (!S.customer_name) return showErr('กรุณาเลือกลูกค้า'); if (!S.sel.size) return showErr('กรุณาเลือก INVOICE อย่างน้อย 1 ใบ'); showErr('');
      try { bs.disabled = true; T.loading(true); const d = await T.auth('tnj_bill_save', { p_id: S.id || null, p: { customer_name: S.customer_name, billing_date: $('#bnDate').value, due_date: $('#bnDue').value, note: $('#bnNote').value, invoice_ids: [...S.sel] } }, { silent: true });
        T.toast(`บันทึกใบวางบิล ${d.billing_no} แล้ว ✓`, 'ok'); if (location.hash === '#/billing/bl/' + d.id) T.render(); else location.replace('#/billing/bl/' + d.id); } catch (e) { showErr(T.parseErr(e).text); } finally { T.loading(false); if (bs.isConnected) bs.disabled = false; } };
    const pv = $('#bnPv'); if (pv) pv.onclick = () => blBillPreview(b, bnFormGet());
    const bc = $('#bnCancel'); if (bc) bc.onclick = async () => { const why = await T.prompt('ยกเลิกใบวางบิล', `เหตุผลการยกเลิก ${b.billing_no} (INVOICE จะกลับไปวางบิลใหม่ได้)`); if (!why) return; try { T.loading(true); await T.auth('tnj_bill_cancel', { p_id: b.id, p_reason: why }, { silent: true }); T.toast('ยกเลิกใบวางบิลแล้ว', 'ok'); T.render(); } catch (e) { showErr(T.parseErr(e).text); } finally { T.loading(false); } };
    if (ro) { $('#bnCust').innerHTML = `<option>${h(S.customer_name)}</option>`; cbSelect($('#bnCust')); $('#bnCust')._cbSync(); draw(); } else loadCand();
  }

  // ⚙️ ตั้งค่า → 🏢 ข้อมูลบริษัท (เอกสารการเงิน TRANSPORT NJ · RUN-31) — กรอกเอง ไม่ดึงจาก ACCOUNTING · POST INVOICE ได้เมื่อกรอกครบ
  async function coSettings(page) {
    const ph = $('.page-head', page); if (!ph) return; const box = document.createElement('div'); box.className = 'card mb2 bl-co'; box.id = 'coCard';
    box.innerHTML = '<div class="card-h"><h3>🏢 ข้อมูลบริษัท (เอกสารการเงิน TRANSPORT NJ)</h3><span id="coOk"></span></div><div class="card-b" id="coBody"><div class="muted">กำลังโหลด...</div></div>'; ph.after(box);
    let d; try { d = await T.auth('tnj_inv_company_get', {}, { silent: true }); } catch (e) { const cb = $('#coBody'); if (cb) cb.innerHTML = `<div class="muted">${blMissing(e) ? 'ต้องติดตั้ง SQL RUN-31 ก่อนตั้งค่าข้อมูลบริษัท' : h(T.parseErr(e).text)}</div>`; return; }
    if (!$('#coBody')) return; let logo = d.logo_data || ''; const banks = (d.bank_accounts || []).concat([{}, {}, {}]).slice(0, 3);
    const f = (k, l, req, ph2 = '') => `<div class="field"><label>${l}${req ? ' <span class="req">*</span>' : ''}</label><input class="inp" id="co_${k}" value="${h(d[k] || '')}" placeholder="${h(ph2)}"></div>`;
    $('#coBody').innerHTML = `<div class="bl-form f4">${f('company_name', 'ชื่อบริษัท (ภาษาอังกฤษ / ชื่อบนเอกสาร)', true, 'N.J. TRANSPORT CO., LTD.')}${f('company_name_th', 'ชื่อบริษัท (ภาษาไทย)')}${f('tax_id', 'เลขผู้เสียภาษี 13 หลัก', true)}${f('branch', 'สาขา', true, '00000 = สำนักงานใหญ่')}
      <div class="field s2"><label>ที่อยู่ <span class="req">*</span></label><textarea class="inp" id="co_address" rows="2">${h(d.address || '')}</textarea></div>${f('phone', 'โทรศัพท์')}${f('fax', 'แฟกซ์')}${f('email', 'อีเมล')}
      <div class="field s2"><label>โลโก้บนเอกสาร (PNG / JPG)</label><div class="flex"><img id="coLogo" class="bl-logo" alt="logo"><input type="file" accept="image/png,image/jpeg" id="coFile" class="inp"><button type="button" class="btn btn-sm" id="coLogoDef">ใช้โลโก้เดิม</button></div></div></div>
      <div class="b small mt1">บัญชีธนาคาร (แสดงในใบวางบิล)</div><div class="bl-form f4">${banks.map((b, i) => `<div class="field"><label>ธนาคาร ${i + 1}</label><input class="inp" data-bk="${i}" data-bf="bank" value="${h(b.bank || '')}"></div><div class="field"><label>ชื่อบัญชี</label><input class="inp" data-bk="${i}" data-bf="name" value="${h(b.name || '')}"></div><div class="field s2"><label>เลขที่บัญชี</label><input class="inp" data-bk="${i}" data-bf="no" value="${h(b.no || '')}"></div>`).join('')}</div>
      <div class="alert err hidden mt1" id="coErr"></div><div class="flex mt1" style="justify-content:flex-end"><button class="btn btn-p" id="coSave">💾 บันทึกข้อมูลบริษัท</button></div>`;
    const badge = (ok) => { $('#coOk').innerHTML = ok ? '<span class="badge green">✅ ครบ — POST INVOICE ได้</span>' : '<span class="badge amber">⚠ ยังไม่ครบ — POST INVOICE ไม่ได้</span>'; };
    const showLogo = () => { $('#coLogo').src = logo || NJ_LOGO; }; showLogo(); badge(d.complete);
    $('#coLogoDef').onclick = () => { logo = ''; $('#coFile').value = ''; showLogo(); };
    $('#coFile').onchange = () => { const fl = $('#coFile').files[0]; if (!fl) return; if (!/^image\/(png|jpeg)$/.test(fl.type)) return T.toast('รองรับ PNG / JPG เท่านั้น', 'warn'); const rd = new FileReader();
      rd.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, 400 / Math.max(im.width, im.height)); const cv = document.createElement('canvas'); cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
        let u = cv.toDataURL('image/png'); if (u.length > 680000) u = cv.toDataURL('image/jpeg', 0.85); if (u.length > 680000) return T.toast('รูปใหญ่เกินไป', 'warn'); logo = u; showLogo(); }; im.src = rd.result; }; rd.readAsDataURL(fl); };
    $('#coSave').onclick = async () => { const v = (k) => $('#co_' + k).value; const err = $('#coErr'); const tax = v('tax_id').replace(/\D/g, '');
      if (tax && tax.length !== 13) { err.textContent = '⚠ เลขผู้เสียภาษีต้องเป็นตัวเลข 13 หลัก'; err.classList.remove('hidden'); return; } err.classList.add('hidden');
      const bk = [0, 1, 2].map((i) => { const o = {}; $$(`[data-bk="${i}"]`).forEach((el) => { o[el.dataset.bf] = el.value.trim(); }); return o; }).filter((o) => o.bank || o.no || o.name);
      try { T.loading(true); const r = await T.auth('tnj_inv_company_save', { p: { company_name: v('company_name'), company_name_th: v('company_name_th'), address: v('address'), tax_id: tax, branch: v('branch'), phone: v('phone'), fax: v('fax'), email: v('email'), logo_data: logo || null, bank_accounts: bk } }, { silent: true });
        badge(r.complete); T.toast('บันทึกข้อมูลบริษัทแล้ว ✓', 'ok'); } catch (e) { err.textContent = '⚠ ' + T.parseErr(e).text; err.classList.remove('hidden'); } finally { T.loading(false); } };
  }

  /* ---------- 📄 ใบหัก ณ ที่จ่าย (50 ทวิ) — CLONE โหมด NJ TRANS (wht/ = โค้ดต้นฉบับ) ใน iframe แยก CSS · RPC tnj_wht_* (RUN-32) ---------- */
  // Deploy: wht/index.html · Open check (file://): srcdoc จาก TNJ_WHT_DOC (build.py ฝังไฟล์ชุดเดียวกัน) · Token / Force Update / Logout ใช้ของ TRANSPORT NJ เดิม
  function pageWht(page) {
    if (!T.isAdmin()) { page.innerHTML = '<div class="empty">เมนูนี้สำหรับ SUPER_ADMIN / ADMIN เท่านั้น</div>'; return; }
    page.innerHTML = '<div class="page-head"><div class="flex"><h1>📄 ใบหัก ณ ที่จ่าย</h1><span class="xs muted">หนังสือรับรองการหักภาษี ณ ที่จ่าย (50 ทวิ) · NJ TRANS</span></div></div><iframe id="whtFrame" class="wht-frame" title="ใบหัก ณ ที่จ่าย"></iframe>';
    const f = $('#whtFrame'); if (window.TNJ_WHT_DOC) f.srcdoc = window.TNJ_WHT_DOC; else f.src = 'wht/index.html?v=' + encodeURIComponent(T.C.APP_VERSION);
  }

  /* ---------- settings ---------- */
  /* ---------- 👥 จัดการผู้ใช้งาน (app_code: transport · SUPER_ADMIN) — ย้ายจาก ⚙️ ตั้งค่า (โค้ด / RPC เดิม tnj_users_list / tnj_users_save · Login / Session เดิม) ---------- */
  function pageUsers(page) {
    if (T.session.role !== 'SUPER_ADMIN') { page.innerHTML = '<div class="empty">เมนูนี้สำหรับ SUPER_ADMIN เท่านั้น</div>'; return; }
    page.innerHTML = '<div class="page-head"><h1>👥 จัดการผู้ใช้งาน</h1></div><div class="card"><div class="card-h"><h3>ผู้ใช้ / สิทธิ์ (app_code: transport)</h3><button class="btn btn-p btn-sm" id="usAdd">+ เพิ่มผู้ใช้</button></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>ชื่อผู้ใช้</th><th>ชื่อ</th><th>สิทธิ์ TRANSPORT NJ</th><th>role เดิม (app_users)</th><th>สถานะ</th><th></th></tr></thead><tbody id="usBody"><tr><td colspan="6" class="empty">กำลังโหลด...</td></tr></tbody></table></div></div>';
    { const ROLES = ['SUPER_ADMIN', 'ADMIN', 'TRANSPORT', 'DRIVER', 'VIEWER']; const loadUsers = async () => { try { const us = await T.auth('tnj_users_list', {}, { silent: true }); $('#usBody').innerHTML = us.map((u) => `<tr><td class="b">${h(u.username)}</td><td>${h(u.full_name || '')}</td><td><span class="badge blue">${h(u.tnj_role)}</span></td><td class="xs muted">${h(u.base_role)}</td><td>${u.is_active ? '<span class="badge green">ใช้งาน</span>' : '<span class="badge gray">ปิด</span>'}</td><td><button class="btn btn-sm" data-u="${u.id}">✏️</button></td></tr>`).join(''); $$('[data-u]', page).forEach((b) => b.onclick = () => uform(us.find((x) => x.id === b.dataset.u))); } catch (e) { T.err(e); } };
      const uform = (u) => T.modal({ title: u ? 'แก้ไขผู้ใช้ ' + u.username : 'เพิ่มผู้ใช้', size: 's', body: `${u ? '' : '<div class="field"><label>ชื่อผู้ใช้ <span class="req">*</span></label><input class="inp" id="uUser" autocapitalize="off"></div>'}<div class="field"><label>ชื่อ-สกุล</label><input class="inp" id="uName" value="${h(u ? u.full_name || '' : '')}"></div><div class="field"><label>รหัสผ่าน ${u ? '(เว้นว่าง = ไม่เปลี่ยน)' : '<span class="req">*</span>'}</label><input class="inp" id="uPw" type="password" autocomplete="new-password"></div><div class="field"><label>สิทธิ์</label><select class="inp" id="uRole">${ROLES.map((r) => `<option ${u && u.tnj_role === r ? 'selected' : ''}>${r}</option>`).join('')}</select></div>${u ? `<label class="check"><input type="checkbox" id="uAct" ${u.is_active ? 'checked' : ''}> เปิดใช้งาน</label>` : ''}`, foot: `<button class="btn" data-close>ยกเลิก</button><button class="btn btn-p" id="uGo">บันทึก</button>`, onOpen: (el, close) => { $('#uGo', el).onclick = async () => { const p = { id: u ? u.id : null, username: u ? u.username : $('#uUser', el).value.trim(), full_name: $('#uName', el).value.trim(), password: $('#uPw', el).value || null, tnj_role: $('#uRole', el).value, is_active: u ? $('#uAct', el).checked : true }; try { await T.auth('tnj_users_save', { p }); T.toast('บันทึกแล้ว', 'ok'); close(); loadUsers(); } catch (e) { T.err(e); } }; } });
      $('#usAdd').onclick = () => uform(null); loadUsers(); }
  }

  /* ---------- 👥 ข้อมูลลูกค้า (Customer Master ชุดเดียว · RUN-33 tnj_customer_save · รายการจาก tnj_master_list เดิม) ---------- */
  async function custSettings(box) {
    if (!box) return; let rows = [], q = '', busy = false;
    box.innerHTML = `<div class="card cu-card"><div class="card-h"><h3>👥 ข้อมูลลูกค้า <span class="xs muted" id="cuCnt"></span></h3><div class="flex"><input class="inp cu-q" id="cuQ" placeholder="🔍 ค้นหา CODE / ชื่อบริษัท / Tax ID" autocomplete="off"><button class="btn btn-p btn-sm" id="cuAdd">+ เพิ่มลูกค้า</button></div></div>
      <div class="tbl-wrap"><table class="tbl cu-tbl"><thead><tr><th>CODE</th><th>ชื่อบริษัท</th><th>สาขา</th><th>Tax ID</th><th>เบอร์โทร</th><th>สถานะ</th><th>จัดการ</th></tr></thead><tbody id="cuBody"><tr><td colspan="7" class="empty">กำลังโหลด...</td></tr></tbody></table></div></div>`;
    const draw = () => { const tb = $('#cuBody'); if (!tb) return; const qq = q.toLowerCase(); const v = rows.filter((x) => !qq || [x.code, x.name, x.tax_id].some((s) => String(s || '').toLowerCase().includes(qq)));
      $('#cuCnt').textContent = `(ทั้งหมด ${rows.length} ราย · ใช้งาน ${rows.filter((x) => x.is_active).length}${qq ? ` · พบ ${v.length}` : ''})`;
      tb.innerHTML = v.map((x) => `<tr class="${x.is_active ? '' : 'cu-off'}"><td class="b mono">${h(x.code || '-')}</td><td>${h(x.name)}</td><td>${h(x.branch || '-')}</td><td class="mono">${h(x.tax_id || '-')}</td><td>${h(x.phone || '-')}</td>
        <td>${x.is_active ? '<span class="badge green">ACTIVE</span>' : '<span class="badge gray">INACTIVE</span>'}</td><td class="nowrap"><button class="btn btn-sm" data-cue="${x.id}">✏️ แก้ไข</button> <button class="btn btn-sm ${x.is_active ? '' : 'btn-g'}" data-cut="${x.id}">${x.is_active ? '⏸ ปิดใช้งาน' : '▶ เปิดใช้งาน'}</button> <button class="btn btn-sm btn-r" data-cud="${x.id}">🗑️ ลบ</button></td></tr>`).join('') || `<tr><td colspan="7" class="empty">${rows.length ? 'ไม่พบลูกค้าที่ค้นหา' : 'ยังไม่มีข้อมูลลูกค้า — กด + เพิ่มลูกค้า'}</td></tr>`;
      $$('#cuBody [data-cue]').forEach((b) => b.onclick = () => form(rows.find((x) => x.id === b.dataset.cue)));
      $$('#cuBody [data-cut]').forEach((b) => b.onclick = async () => { const x = rows.find((y) => y.id === b.dataset.cut); if (!x.code) return form(x, true);
        if (busy) return; busy = true; b.disabled = true; try { await T.auth('tnj_customer_save', { p: Object.assign({}, x, { is_active: !x.is_active }) }, { silent: true }); T.toast(x.is_active ? 'ปิดใช้งานลูกค้าแล้ว (JOB / เอกสารเดิมยังอยู่ครบ)' : 'เปิดใช้งานลูกค้าแล้ว', 'ok'); await load(); } catch (e) { cuErr(e); } finally { busy = false; } });
      // 🗑️ ลบ (RUN-36 tnj_customer_delete): ยืนยันพร้อมชื่อบริษัท · Server ตรวจสิทธิ์ ADMIN / SUPER_ADMIN + บล็อกเมื่อมี JOB / INVOICE อ้างอิง
      $$('#cuBody [data-cud]').forEach((b) => b.onclick = async () => { const x = rows.find((y) => y.id === b.dataset.cud); if (!x || busy) return;
        if (!(await T.confirm('ลบลูกค้า', `ยืนยันลบลูกค้า <b>${h(x.name)}</b>${x.code ? ` <span class="mono">(${h(x.code)})</span>` : ''} ?<div class="xs muted mt1">ลบได้เฉพาะลูกค้าที่ยังไม่มี JOB / INVOICE · ลบแล้วกู้คืนไม่ได้ (ถ้ามีประวัติให้ ⏸ ปิดใช้งานแทน)</div>`, 'ยืนยัน', 'btn-r'))) return;
        busy = true; b.disabled = true; try { await T.auth('tnj_customer_delete', { p_id: x.id }, { silent: true }); T.toast(`ลบลูกค้า ${x.name} แล้ว`, 'ok'); await load(); }
        catch (e) { b.disabled = false; if (/PGRST202|Could not find the function/.test(String((e && e.message) || e))) T.toast('ต้องติดตั้ง SQL RUN-36 ก่อนใช้งาน 🗑️ ลบลูกค้า', 'err', 6000); else T.toast(T.parseErr(e).text, 'err', 6000); } finally { busy = false; } }); };
    const cuErr = (e) => (/PGRST202|Could not find the function/.test(String((e && e.message) || e)) ? T.toast('ต้องติดตั้ง SQL RUN-33 ก่อนใช้งาน 👥 ข้อมูลลูกค้า', 'err', 6000) : T.err(e));
    const load = async () => { try { rows = await T.auth('tnj_master_list', { p_kind: 'customers', p_include_inactive: true }, { silent: true }) || []; rows.sort((a, b) => (b.is_active - a.is_active) || String(a.code || '~').localeCompare(String(b.code || '~')) || String(a.name).localeCompare(String(b.name))); M.at = 0; draw(); }
      catch (e) { const tb = $('#cuBody'); if (tb) tb.innerHTML = `<tr><td colspan="7" class="empty">${h(T.parseErr(e).text)}</td></tr>`; } };
    const form = (x, needCode) => { const f = (k, d = '') => h(x && x[k] != null ? x[k] : d);
      T.modal({ title: x ? 'แก้ไขลูกค้า' : 'เพิ่มลูกค้า', size: 'cu-m', body: `${needCode ? '<div class="alert warn mb1">ลูกค้าเดิมยังไม่มี CODE — กรุณากำหนด CODE ก่อนบันทึก</div>' : ''}<div class="cu-grid">
        <div class="field"><label>CODE ลูกค้า <span class="req">*</span></label><input class="inp" id="cu_code" maxlength="30" placeholder="เช่น C001" value="${f('code')}" autocomplete="off"></div>
        <div class="field"><label>ชื่อบริษัท <span class="req">*</span></label><input class="inp" id="cu_name" maxlength="200" value="${f('name')}"></div>
        <div class="field"><label>สาขา</label><input class="inp" id="cu_branch" maxlength="60" placeholder="เช่น 00000 หรือ สำนักงานใหญ่" value="${f('branch', '00000')}"></div>
        <div class="field"><label>เลขประจำตัวผู้เสียภาษี</label><input class="inp" id="cu_tax" maxlength="17" inputmode="numeric" value="${f('tax_id')}"></div>
        <div class="field"><label>เบอร์โทร</label><input class="inp" id="cu_phone" maxlength="60" value="${f('phone')}"></div>
        <div class="field"><label>สถานะ</label><select class="inp" id="cu_act"><option value="1" ${!x || x.is_active ? 'selected' : ''}>ACTIVE</option><option value="0" ${x && !x.is_active ? 'selected' : ''}>INACTIVE</option></select></div>
        <div class="field cu-full"><label>ที่อยู่บริษัท</label><textarea class="inp" id="cu_addr" rows="3" maxlength="500">${f('address')}</textarea></div></div><div class="alert err hidden" id="cuErr"></div>`,
        foot: '<button class="btn" data-close>ยกเลิก</button><button class="btn btn-p" id="cuGo">บันทึก</button>', onOpen: (el, close) => { const g = (id) => $('#' + id, el).value.trim(); setTimeout(() => { const i = $(needCode || !x ? '#cu_code' : '#cu_name', el); if (i) i.focus(); }, 30);
          $('#cuGo', el).onclick = async () => { const err = (m) => { const e = $('#cuErr', el); e.textContent = m ? '⚠ ' + m : ''; e.classList.toggle('hidden', !m); };
            if (!g('cu_code')) return err('กรุณาระบุ CODE ลูกค้า'); if (!g('cu_name')) return err('กรุณาระบุชื่อบริษัท');
            const tax = g('cu_tax').replace(/[^0-9]/g, ''); if (tax && tax.length !== 13) return err('เลขประจำตัวผู้เสียภาษีต้องเป็นตัวเลข 13 หลัก');
            const lc = g('cu_code').toLowerCase(); const dup = rows.find((y) => String(y.code || '').trim().toLowerCase() === lc && (!x || y.id !== x.id)); if (dup) return err(`CODE ลูกค้าซ้ำ: ${dup.code} (${dup.name})`);
            if (busy) return; busy = true; const bt = $('#cuGo', el); bt.disabled = true; err('');
            try { await T.auth('tnj_customer_save', { p: { id: x ? x.id : null, code: g('cu_code'), name: g('cu_name'), branch: g('cu_branch') || '00000', tax_id: tax, phone: g('cu_phone'), address: g('cu_addr'), is_active: $('#cu_act', el).value === '1' } }, { silent: true });
              T.toast(x ? 'แก้ไขข้อมูลลูกค้าแล้ว' : 'เพิ่มลูกค้าแล้ว', 'ok'); close(); await load(); }
            catch (e) { if (/PGRST202|Could not find the function/.test(String((e && e.message) || e))) err('ต้องติดตั้ง SQL RUN-33 ก่อนใช้งาน'); else err(T.parseErr(e).text); bt.disabled = false; } finally { busy = false; } }; } }); };
    $('#cuAdd').onclick = () => form(null); $('#cuQ').addEventListener('input', T.debounce(() => { const i = $('#cuQ'); if (!i) return; q = i.value.trim(); draw(); }, 150)); load();
  }

  /* ---------- 🧾 ตั้งค่ารายการบริการ (RUN-36 · transport_invoice_codes ของ TRANSPORT NJ · ใช้กับ SERVICE / ADVANCE · WHT 0% / 1% · ไม่มี VAT · CODE = DESCRIPTION อังกฤษตัวใหญ่) ---------- */
  const SV_RE = /^[A-Z0-9]([A-Z0-9 _.&/()-]{0,28}[A-Z0-9)])?$/; const svNorm = (v) => String(v || '').trim().replace(/\s+/g, ' ').toUpperCase();
  async function svcSettings(box) {
    if (!box) return; let rows = [], q = '', busy = false;
    const rpcErr = (e) => (/PGRST202|Could not find the function/.test(String((e && e.message) || e)) ? 'ต้องติดตั้ง SQL RUN-36 ก่อนใช้งาน 🧾 รายการบริการ' : T.parseErr(e).text);
    box.innerHTML = `<div class="card cu-card"><div class="card-h"><h3>🧾 ตั้งค่ารายการบริการ <span class="xs muted" id="svCnt"></span></h3><div class="flex"><input class="inp cu-q" id="svQ" placeholder="🔍 ค้นหา CODE / ชื่อบริการ" autocomplete="off"><button class="btn btn-p btn-sm" id="svAdd">+ เพิ่มรายการบริการ</button></div></div>
      <div class="tbl-wrap"><table class="tbl cu-tbl sv-tbl"><thead><tr><th>CODE</th><th>ชื่อบริการ</th><th>ใช้กับ</th><th class="c">WHT</th><th>สถานะ</th><th>จัดการ</th></tr></thead><tbody id="svBody"><tr><td colspan="6" class="empty">กำลังโหลด...</td></tr></tbody></table></div>
      <div class="xs muted sv-note">เชื่อมกับ 💰 สร้าง INVOICE → ③ รายการค่าใช้จ่าย (เลือกได้เฉพาะ ACTIVE) · SERVICE = ค่าบริการ · ADVANCE = เงินทดรองจ่าย (WHT 0%) · ไม่มี VAT · CODE ที่เคยใช้ใน INVOICE แล้วลบไม่ได้ (ปิดใช้งานแทน)</div></div>`;
    const draw = () => { const tb = $('#svBody'); if (!tb) return; const qq = q.toLowerCase(); const v = rows.filter((x) => !qq || [x.code, x.description].some((t) => String(t || '').toLowerCase().includes(qq)));
      $('#svCnt').textContent = `(ทั้งหมด ${rows.length} รายการ · ใช้งาน ${rows.filter((x) => x.is_active).length}${qq ? ` · พบ ${v.length}` : ''})`;
      tb.innerHTML = v.map((x) => `<tr class="${x.is_active ? '' : 'cu-off'}"><td class="b mono">${h(x.code)}</td><td>${h(x.description)}</td><td>${x.item_type === 'ADVANCE' ? '<span class="badge amber">ADVANCE</span>' : '<span class="badge blue">SERVICE</span>'}</td><td class="c">${x.wht && x.item_type !== 'ADVANCE' ? '<b>1%</b>' : '<span class="muted">0%</span>'}</td>
        <td>${x.is_active ? '<span class="badge green">ACTIVE</span>' : '<span class="badge gray">INACTIVE</span>'}</td><td class="nowrap"><button class="btn btn-sm" data-sve="${h(x.code)}">✏️ แก้ไข</button> <button class="btn btn-sm ${x.is_active ? '' : 'btn-g'}" data-svt="${h(x.code)}">${x.is_active ? '⏸ ปิดใช้งาน' : '▶ เปิดใช้งาน'}</button> <button class="btn btn-sm btn-r" data-svd="${h(x.code)}" ${x.used ? 'disabled title="CODE นี้ถูกใช้ใน INVOICE แล้ว — ลบไม่ได้ (ปิดใช้งานแทน)"' : ''}>🗑️ ลบ</button></td></tr>`).join('')
        || `<tr><td colspan="6" class="empty">${rows.length ? 'ไม่พบรายการที่ค้นหา' : 'ยังไม่มีรายการบริการ — กด + เพิ่มรายการบริการ'}</td></tr>`;
      const by = (c) => rows.find((x) => x.code === c);
      $$('#svBody [data-sve]').forEach((b) => b.onclick = () => form(by(b.dataset.sve)));
      $$('#svBody [data-svt]').forEach((b) => b.onclick = async () => { const x = by(b.dataset.svt); if (busy) return; busy = true; b.disabled = true;
        try { await T.auth('tnj_inv_code_save', { p: { code: x.code, description: x.description, item_type: x.item_type === 'ADVANCE' ? 'ADVANCE' : 'SERVICE', wht: x.wht, is_active: !x.is_active, is_new: false } }, { silent: true }); T.toast(x.is_active ? `ปิดใช้งาน ${x.code} แล้ว` : `เปิดใช้งาน ${x.code} แล้ว`, 'ok'); await load(); } catch (e) { T.toast(rpcErr(e), 'err', 6000); b.disabled = false; } finally { busy = false; } });
      $$('#svBody [data-svd]').forEach((b) => b.onclick = async () => { const x = by(b.dataset.svd); if (busy) return;
        if (!(await T.confirm('ลบรายการบริการ', `ยืนยันลบ <b class="mono">${h(x.code)}</b> ?<div class="xs muted mt1">ลบได้เฉพาะ CODE ที่ยังไม่เคยใช้ใน INVOICE</div>`, 'ยืนยัน', 'btn-r'))) return;
        busy = true; b.disabled = true; try { await T.auth('tnj_inv_code_delete', { p_code: x.code }, { silent: true }); T.toast(`ลบ ${x.code} แล้ว`, 'ok'); await load(); } catch (e) { T.toast(rpcErr(e), 'err', 6000); b.disabled = false; } finally { busy = false; } }); };
    const load = async () => { try { rows = await T.auth('tnj_inv_code_list', { p_include_inactive: true }, { silent: true }) || []; draw(); } catch (e) { const tb = $('#svBody'); if (tb) tb.innerHTML = `<tr><td colspan="6" class="empty">${h(rpcErr(e))}</td></tr>`; } };
    // ฟอร์ม 5 ช่อง: CODE* / ชื่อบริการ* (= CODE) / ใช้กับ* (SERVICE / ADVANCE) / WHT (0% / 1% · ADVANCE = 0%) / สถานะ
    const form = (x) => { const isNew = !x; const adv0 = !!x && x.item_type === 'ADVANCE';
      T.modal({ title: isNew ? 'เพิ่มรายการบริการ' : 'แก้ไขรายการบริการ', size: 'cu-m sv-m', body: `<div class="sv-grid">
        <div class="field sv-full"><label>CODE <span class="req">*</span> <span class="xs muted">รหัสบริการ</span></label><input class="inp mono sv-up" id="sv_code" maxlength="30" placeholder="เช่น TRANSPORTATION SERVICE FEE" value="${h(x ? x.code : '')}" ${isNew ? '' : 'disabled title="CODE เป็นตัวอ้างอิงในเอกสาร — แก้ไขไม่ได้"'} autocomplete="off"></div>
        <div class="field sv-full"><label>ชื่อบริการ <span class="req">*</span> <span class="xs muted">DESCRIPTION (ตรงกับ CODE)</span></label><input class="inp mono sv-up" id="sv_desc" maxlength="30" value="${h(x ? x.description : '')}" autocomplete="off"></div>
        <div class="field"><label>ใช้กับ <span class="req">*</span></label><select class="inp" id="sv_type"><option value="">— เลือก —</option><option value="SERVICE" ${x && !adv0 ? 'selected' : ''}>SERVICE</option><option value="ADVANCE" ${adv0 ? 'selected' : ''}>ADVANCE</option></select></div>
        <div class="field"><label>WHT</label><select class="inp" id="sv_wht"><option value="0" ${x && !(x.wht && !adv0) ? 'selected' : ''}>0%</option><option value="1" ${!x || (x.wht && !adv0) ? 'selected' : ''}>1%</option></select></div>
        <div class="field"><label>สถานะ</label><select class="inp" id="sv_act"><option value="1" ${!x || x.is_active ? 'selected' : ''}>ACTIVE</option><option value="0" ${x && !x.is_active ? 'selected' : ''}>INACTIVE</option></select></div></div><div class="alert err hidden" id="svErr"></div>`,
        foot: '<button class="btn" data-close>ยกเลิก</button><button class="btn btn-p" id="svGo">บันทึก</button>', onOpen: (el, close) => { const $c = $('#sv_code', el), $d = $('#sv_desc', el), $t = $('#sv_type', el), $w = $('#sv_wht', el);
          setTimeout(() => { const i = isNew ? $c : $t; if (i) i.focus(); }, 30);
          let follow = isNew; // เพิ่มใหม่: ชื่อบริการตาม CODE อัตโนมัติ
          $c.addEventListener('input', () => { const u = $c.value.toUpperCase(); if (u !== $c.value) { const p0 = $c.selectionStart; $c.value = u; $c.setSelectionRange(p0, p0); } if (follow) $d.value = svNorm($c.value); });
          $d.addEventListener('input', () => { const u = $d.value.toUpperCase(); if (u !== $d.value) { const p0 = $d.selectionStart; $d.value = u; $d.setSelectionRange(p0, p0); } follow = false; });
          const syncW = () => { const adv = $t.value === 'ADVANCE'; if (adv) $w.value = '0'; $w.disabled = adv; $w.title = adv ? 'ADVANCE ไม่หัก ณ ที่จ่าย (WHT 0%)' : ''; }; $t.addEventListener('change', syncW); syncW();
          $('#svGo', el).onclick = async () => { const err = (m) => { const e = $('#svErr', el); e.textContent = m ? '⚠ ' + m : ''; e.classList.toggle('hidden', !m); };
            const code = svNorm($c.value), desc = svNorm($d.value), type = $t.value;
            if (!code) return err('กรุณาระบุ CODE'); if (!SV_RE.test(code) || code.length > 30) return err('CODE ใช้ได้เฉพาะภาษาอังกฤษตัวใหญ่ A-Z 0-9 ช่องว่าง _ . & / ( ) - (ไม่เกิน 30 ตัว)');
            if (!desc) return err('กรุณาระบุชื่อบริการ'); if (desc !== code) return err('ชื่อบริการต้องตรงกับ CODE 100% (ภาษาอังกฤษตัวใหญ่)'); if (!type) return err('กรุณาเลือก ใช้กับ (SERVICE / ADVANCE)');
            if (isNew) { const dup = rows.find((y) => y.code === code); if (dup) return err(`CODE ซ้ำ: ${dup.code}`); }
            if (busy) return; busy = true; const bt = $('#svGo', el); bt.disabled = true; err('');
            try { await T.auth('tnj_inv_code_save', { p: { code, description: desc, item_type: type, wht: type !== 'ADVANCE' && $w.value === '1', is_active: $('#sv_act', el).value === '1', is_new: isNew } }, { silent: true }); T.toast(isNew ? `เพิ่ม ${code} แล้ว` : `แก้ไข ${code} แล้ว`, 'ok'); close(); await load(); }
            catch (e) { err(rpcErr(e)); bt.disabled = false; } finally { busy = false; } }; } }); };
    $('#svAdd').onclick = () => form(null); $('#svQ').addEventListener('input', T.debounce(() => { const i = $('#svQ'); if (!i) return; q = i.value.trim(); draw(); }, 150)); load();
  }

  let stTab = 'cust'; // เมนูย่อยที่เลือกล่าสุดของหน้า ⚙️ ตั้งค่า (จำไว้ระหว่างใช้งาน)
  async function pageSettings(page) {
    if (!T.isAdmin()) { page.innerHTML = '<div class="empty">เฉพาะผู้ดูแลระบบ</div>'; return; }
    const sa = T.session.role === 'SUPER_ADMIN'; let d; try { d = await T.auth('tnj_settings_get', {}, { silent: true }); } catch (e) { return T.err(e); }
    // ⚙️ ตั้งค่า = 2 เมนูย่อย (👥 ข้อมูลลูกค้า / 📍 ตั้งค่า GPS) · ซ่อนกรอบเวอร์ชันจากหน้าจอเท่านั้น — ระบบตรวจเวอร์ชันจริง (common.js / tnj_settings_get.release) ทำงานเหมือนเดิม
    const tab = ['gps', 'svc'].includes(stTab) ? stTab : 'cust';
    page.innerHTML = `<div class="page-head"><h1>⚙️ ตั้งค่า</h1></div>
      <div class="tabs st-tabs" id="stTabs">${[['cust', '👥 ข้อมูลลูกค้า'], ['svc', '🧾 ตั้งค่ารายการบริการ'], ['gps', '📍 ตั้งค่า GPS']].map(([k, l]) => `<button data-st="${k}" class="${k === tab ? 'active' : ''}">${l}</button>`).join('')}</div>
      <div id="stBody"></div>`;
    $$('#stTabs [data-st]').forEach((b) => b.onclick = () => { if (b.dataset.st === tab) return; stTab = b.dataset.st; pageSettings(page); });
    const body = $('#stBody');
    if (tab === 'cust') { body.innerHTML = '<div id="cuBox"></div>'; custSettings($('#cuBox')); }
    else if (tab === 'svc') { body.innerHTML = '<div id="svBox"></div>'; svcSettings($('#svBox')); } // 👥 ข้อมูลลูกค้า (RUN-33) · 🏢 ข้อมูลบริษัท = ค่าคงที่ N.J. TRANSPORT CO., LTD. (ไม่มีหน้าตั้งค่า)
    else body.innerHTML = `<div class="card card-b st-gps"><h3 class="mb1">📍 ตั้งค่า GPS</h3><div class="field"><label>ส่ง GPS ทุก (วินาที)</label><input type="number" class="inp" id="gpsInt" value="${h(d.settings.gps_interval_sec || 30)}" ${sa ? '' : 'disabled'}></div><div class="field"><label>ถือว่า GPS ขาดหายหลัง (นาที)</label><input type="number" class="inp" id="gpsStale" value="${h(d.settings.gps_stale_min || 5)}" ${sa ? '' : 'disabled'}></div>${sa ? '<button class="btn btn-p" id="gpsSave">บันทึก</button>' : ''}</div>`;
    const vg = $('#verGo'); if (vg) vg.onclick = async () => { if (!(await T.confirm('ประกาศเวอร์ชัน', `ประกาศ <b>${h(T.C.APP_VERSION)}</b> — ระบบจะเข้าสู่โหมดปรับปรุง 10 นาที ผู้ใช้ทุกคน (รวมคุณ) จะถูกออกจากระบบและต้อง Login ใหม่หลังครบเวลา`, 'ประกาศ', 'btn-r'))) return; try { const r = await T.auth('tnj_version_set', { p_version: T.C.APP_VERSION, p_maintenance_minutes: 10 }); T.showMaintenance(r); } catch (e) { T.err(e); } };
    const gs = $('#gpsSave'); if (gs) gs.onclick = async () => { try { await T.auth('tnj_settings_set', { p: { gps_interval_sec: $('#gpsInt').value, gps_stale_min: $('#gpsStale').value } }); T.toast('บันทึกแล้ว', 'ok'); } catch (e) { T.err(e); } };
  }
})();
