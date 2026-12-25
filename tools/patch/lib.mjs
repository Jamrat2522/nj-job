// SMART DEPLOY PATCH — แกนกลาง: สแกน Source, คำนวณ Checksum, สร้าง/ตรวจ/ใช้ PATCH ZIP พร้อม Manifest
// ใช้ได้ตั้งแต่ 1 ไฟล์ถึงหลายพันไฟล์ (ไม่จำกัดที่ 100 ไฟล์) · ไม่มีส่วนใดเชื่อมต่อระบบภายนอก
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync, mkdirSync, rmSync, lstatSync } from 'node:fs';
import { join, dirname, posix } from 'node:path';
import { zipSync, unzipSync } from 'fflate';

export const FORMAT = 1;
export const MANIFEST = 'patch-manifest.json';
export const STATE = 'release-state.json';
// ส่วนที่นับเป็น Source ของระบบ (อย่างอื่น เช่น node_modules / dist / releases / deploy-inbox ไม่เกี่ยวกับ PATCH)
export const TRACKED_ROOTS = ['src', 'sql', 'tools', 'tests', 'docs', 'config', 'public', '.github'];
export const TRACKED_FILES = ['index.html', 'vite.config.js', 'package.json', 'package-lock.json', 'release.json', 'README.md', '.gitignore'];
const LIMITS = { files: 5000, bytes: 200 * 1024 * 1024 };

export const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');
export const relNum = (r) => { const m = /^local(\d{3,})$/.exec(r || ''); return m ? Number(m[1]) : NaN; };
const fail = (code, msg) => { throw Object.assign(new Error(`${code}: ${msg}`), { code }); };

function walk(root, rel, out) {
  for (const name of readdirSync(join(root, rel)).sort()) {
    const r = rel ? `${rel}/${name}` : name;
    const st = lstatSync(join(root, r));
    if (st.isSymbolicLink()) continue;
    if (st.isDirectory()) walk(root, r, out); else out.push(r);
  }
}
// รายการไฟล์ Source ทั้งหมด → { path: sha256 }
export function scanTree(root) {
  const files = [];
  for (const d of TRACKED_ROOTS) if (existsSync(join(root, d))) walk(root, d, files);
  for (const f of TRACKED_FILES) if (existsSync(join(root, f))) files.push(f);
  const tree = {};
  for (const f of files.sort()) tree[f] = sha256(readFileSync(join(root, f)));
  return tree;
}
// "Base Commit" แบบอิงเนื้อหา: แฮชของรายการ path:sha256 ทั้งต้นไม้ (ไฟล์ใดเปลี่ยนแม้ 1 ไบต์ ค่าเปลี่ยน)
export const treeHash = (tree) => sha256(Object.keys(tree).sort().map((p) => `${p}:${tree[p]}`).join('\n'));
export const isTracked = (p) => TRACKED_FILES.includes(p) || TRACKED_ROOTS.some((d) => p.startsWith(`${d}/`));

export function safePath(p) {
  if (typeof p !== 'string' || !p || p.length > 300) fail('UNSAFE_PATH', String(p));
  if (p.includes('\\') || p.includes('\0') || p.startsWith('/') || /^[A-Za-z]:/.test(p)) fail('UNSAFE_PATH', p);
  const n = posix.normalize(p);
  if (n !== p || n.startsWith('..') || n.split('/').some((s) => s === '..' || s === '.' || s === '')) fail('UNSAFE_PATH', p);
  if (!isTracked(p)) fail('PATH_NOT_ALLOWED', p);
  return p;
}
export const readState = (root) => (existsSync(join(root, STATE)) ? JSON.parse(readFileSync(join(root, STATE), 'utf8')) : { project: null, release: null, tree_sha256: null, history: [] });
export const readRelease = (root) => JSON.parse(readFileSync(join(root, 'release.json'), 'utf8'));

// สร้าง PATCH (หรือ FULL เมื่อ baseDir = null) จากความต่างระหว่างรุ่นฐานกับรุ่นปัจจุบัน
export function makePatch({ baseDir, newDir, migrations = [] }) {
  const rel = readRelease(newDir);
  const next = scanTree(newDir);
  const base = baseDir ? scanTree(baseDir) : {};
  const baseRel = baseDir ? readRelease(baseDir) : null;
  if (baseRel && baseRel.project !== rel.project) fail('WRONG_PROJECT', 'รุ่นฐานเป็นคนละ Project');
  if (baseRel && !(relNum(rel.release) > relNum(baseRel.release))) fail('BAD_TARGET', `${rel.release} ต้องใหม่กว่า ${baseRel.release}`);
  const changed = []; const added = []; const deleted = [];
  for (const [p, h] of Object.entries(next)) {
    if (!(p in base)) added.push({ path: p, sha256: h });
    else if (base[p] !== h) changed.push({ path: p, sha256: h, base_sha256: base[p] });
  }
  for (const [p, h] of Object.entries(base)) if (!(p in next)) deleted.push({ path: p, base_sha256: h });
  const manifest = {
    format: FORMAT, project: rel.project, kind: baseDir ? 'patch' : 'full', base_release: baseRel ? baseRel.release : null, target_release: rel.release,
    base_commit: baseDir ? treeHash(base) : null, tree_sha256: treeHash(next), created_at: new Date().toISOString(), changed, added, deleted,
    dependencies: { package_lock_sha256: next['package-lock.json'] || null, changed: !baseDir || base['package-lock.json'] !== next['package-lock.json'] || base['package.json'] !== next['package.json'] },
    migrations: migrations.length ? migrations : [...added, ...changed].map((f) => f.path).filter((p) => /^sql\/\d{3}_.*\.sql$/.test(p)),
  };
  const entries = { [MANIFEST]: Buffer.from(JSON.stringify(manifest, null, 2)) };
  for (const f of [...changed, ...added]) entries[`files/${f.path}`] = readFileSync(join(newDir, f.path));
  return { manifest, zip: Buffer.from(zipSync(entries, { level: 9 })) };
}

// ตรวจ ZIP + Manifest กับสถานะปัจจุบันของ Repo ทุกข้อ — ยังไม่เขียนไฟล์ใด ๆ
export function verifyPatch({ root, zip }) {
  let entries;
  try { entries = unzipSync(new Uint8Array(zip)); } catch (e) { fail('BAD_ZIP', e.message); }
  const names = Object.keys(entries).filter((n) => !n.endsWith('/'));
  if (names.length > LIMITS.files) fail('ZIP_TOO_MANY_FILES', String(names.length));
  if (names.reduce((n, k) => n + entries[k].length, 0) > LIMITS.bytes) fail('ZIP_TOO_LARGE', '');
  if (!entries[MANIFEST]) fail('NO_MANIFEST', 'ไม่พบ patch-manifest.json');
  let m;
  try { m = JSON.parse(Buffer.from(entries[MANIFEST]).toString('utf8')); } catch { fail('BAD_MANIFEST', 'อ่าน Manifest ไม่ได้'); }
  if (m.format !== FORMAT || !['full', 'patch'].includes(m.kind)) fail('BAD_MANIFEST', 'format / kind');
  for (const k of ['changed', 'added', 'deleted']) if (!Array.isArray(m[k])) fail('BAD_MANIFEST', k);
  const state = readState(root);
  const project = existsSync(join(root, 'release.json')) ? readRelease(root).project : state.project;
  if (project && m.project !== project) fail('WRONG_PROJECT', `PATCH ของ ${m.project} ใช้กับ ${project} ไม่ได้`);
  if (!Number.isFinite(relNum(m.target_release))) fail('BAD_TARGET', m.target_release);
  if (state.history.some((h) => h.release === m.target_release)) fail('ALREADY_APPLIED', `${m.target_release} ถูกติดตั้งไปแล้ว`);
  const cur = scanTree(root);
  if (m.kind === 'full') {
    if (state.release) fail('FULL_ON_EXISTING', `Repo นี้อยู่ที่ ${state.release} แล้ว — ใช้ Deploy PATCH เท่านั้น`);
    if (m.changed.length || m.deleted.length) fail('BAD_MANIFEST', 'FULL ต้องมีเฉพาะ added');
  } else {
    if (state.release !== m.base_release) fail('WRONG_BASE', `ระบบปัจจุบัน ${state.release || '(ยังไม่ติดตั้ง)'} ไม่ตรงกับ BASE ${m.base_release}`);
    if (!(relNum(m.target_release) > relNum(m.base_release))) fail('BAD_TARGET', 'TARGET ต้องใหม่กว่า BASE');
    if (treeHash(cur) !== m.base_commit) fail('BASE_MODIFIED', 'Source ปัจจุบันถูกแก้ไขหลังรุ่นฐาน (Base Commit ไม่ตรง) — ห้ามเขียนทับ');
  }
  const want = new Map();
  for (const f of m.changed) { safePath(f.path); if (cur[f.path] !== f.base_sha256) fail('FILE_NEWER', `${f.path} ไม่ตรงกับรุ่นฐาน`); want.set(f.path, f.sha256); }
  for (const f of m.added) {
    safePath(f.path);
    if (m.kind === 'patch' && f.path in cur) fail('FILE_EXISTS', f.path);
    if (m.kind === 'full' && f.path in cur && cur[f.path] !== f.sha256 && !['package.json', 'package-lock.json'].includes(f.path) && !f.path.startsWith('tools/patch/') && !f.path.startsWith('.github/')) fail('FILE_EXISTS', f.path);
    want.set(f.path, f.sha256);
  }
  for (const f of m.deleted) { safePath(f.path); if (cur[f.path] !== f.base_sha256) fail('FILE_NEWER', `${f.path} (ลบ) ไม่ตรงกับรุ่นฐาน`); if (want.has(f.path)) fail('BAD_MANIFEST', f.path); }
  const files = new Map();
  for (const n of names) {
    if (n === MANIFEST) continue;
    if (!n.startsWith('files/')) fail('UNSAFE_PATH', n);
    const p = safePath(n.slice(6));
    if (!want.has(p)) fail('UNLISTED_FILE', `${p} ไม่อยู่ใน Manifest`);
    if (sha256(entries[n]) !== want.get(p)) fail('CHECKSUM', `${p} Checksum ไม่ตรง`);
    files.set(p, Buffer.from(entries[n]));
  }
  for (const p of want.keys()) if (!files.has(p)) fail('MISSING_FILE', `${p} อยู่ใน Manifest แต่ไม่มีใน ZIP`);
  // ผลลัพธ์หลังรวมต้องตรงกับต้นไม้เป้าหมายทุกไฟล์ (กันไฟล์ครึ่งรุ่น)
  const after = { ...cur };
  for (const [p, b] of files) after[p] = sha256(b);
  for (const f of m.deleted) delete after[f.path];
  if (treeHash(after) !== m.tree_sha256) fail('TREE_MISMATCH', 'ผลรวมหลัง PATCH ไม่ตรงกับรุ่นเป้าหมาย');
  const rel = files.get('release.json');
  if (!rel || JSON.parse(rel.toString('utf8')).release !== m.target_release) fail('BAD_TARGET', 'release.json ไม่ตรงกับ TARGET');
  return { manifest: m, files, state, after };
}

// ใช้ PATCH: เขียนไฟล์จริงหลังตรวจผ่านครบทุกข้อเท่านั้น · ลบเฉพาะไฟล์ที่ระบุใน Manifest · บันทึกประวัติ
export function applyPatch({ root, zip, dryRun = false }) {
  const v = verifyPatch({ root, zip });
  const m = v.manifest;
  const summary = { release: m.target_release, base: m.base_release, kind: m.kind, changed: m.changed.length, added: m.added.length, deleted: m.deleted.length,
    migrations: m.migrations, dependencies_changed: m.dependencies.changed, patch_sha256: sha256(zip), bytes: zip.length };
  if (dryRun) return summary;
  for (const [p, buf] of v.files) { mkdirSync(dirname(join(root, p)), { recursive: true }); writeFileSync(join(root, p), buf); }
  for (const f of m.deleted) rmSync(join(root, f.path), { force: true });
  if (treeHash(scanTree(root)) !== m.tree_sha256) fail('TREE_MISMATCH', 'หลังเขียนไฟล์แล้วไม่ตรงรุ่นเป้าหมาย');
  const state = { project: m.project, release: m.target_release, tree_sha256: m.tree_sha256,
    history: [...v.state.history, { release: m.target_release, base: m.base_release, kind: m.kind, applied_at: new Date().toISOString(),
      changed: m.changed.map((f) => f.path), added: m.kind === 'full' ? m.added.length : m.added.map((f) => f.path), deleted: m.deleted.map((f) => f.path),
      migrations: m.migrations, patch_sha256: summary.patch_sha256 }] };
  writeFileSync(join(root, STATE), JSON.stringify(state, null, 2));
  return summary;
}
export { statSync };
