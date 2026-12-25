// หลัง Build ผ่าน: เก็บชุด Production Build ของรุ่นนี้ไว้ใน releases/<รุ่น>/site (จุดย้อนกลับ) + บันทึกประวัติ
//   stage   : node tools/patch/stage-release.mjs stage            → dist → releases/<รุ่น>/site
//   assemble: node tools/patch/stage-release.mjs assemble <รุ่น>  → _site (รวม assets ของรุ่นก่อนหน้า 1 รุ่น กันไฟล์เก่า 404 ระหว่างเปลี่ยนรุ่น)
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync, rmSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { relNum, sha256 } from './lib.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const REL = join(ROOT, 'releases');
const indexFile = join(REL, 'index.json');
const readIndex = () => (existsSync(indexFile) ? JSON.parse(readFileSync(indexFile, 'utf8')) : { builds: [] });
const [cmd, which] = process.argv.slice(2);

if (cmd === 'stage') {
  const rel = JSON.parse(readFileSync(join(ROOT, 'release.json'), 'utf8')).release;
  const built = JSON.parse(readFileSync(join(ROOT, 'dist', 'release.json'), 'utf8'));
  if (built.release !== rel) throw new Error(`dist เป็นรุ่น ${built.release} ไม่ตรงกับ ${rel}`);
  const dest = join(REL, rel, 'site');
  rmSync(dest, { recursive: true, force: true }); mkdirSync(dest, { recursive: true });
  cpSync(join(ROOT, 'dist'), dest, { recursive: true });
  const idx = readIndex();
  idx.builds = [...idx.builds.filter((b) => b.release !== rel), { release: rel, staged_at: new Date().toISOString(), index_sha256: sha256(readFileSync(join(dest, 'index.html'))), files: readdirSync(join(dest, 'assets')).length + 4 }]
    .sort((a, b) => relNum(a.release) - relNum(b.release));
  writeFileSync(indexFile, JSON.stringify(idx, null, 2));
  console.log(`เก็บ Build ${rel} ไว้ที่ releases/${rel}/site`);
} else if (cmd === 'assemble') {
  const idx = readIndex();
  const cur = idx.builds.find((b) => b.release === which);
  if (!cur) throw new Error(`ไม่พบ Build ของ ${which} — รุ่นที่มี: ${idx.builds.map((b) => b.release).join(', ') || '-'}`);
  const out = join(ROOT, '_site');
  rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
  const prev = idx.builds.filter((b) => relNum(b.release) < relNum(which)).pop();
  if (prev && existsSync(join(REL, prev.release, 'site', 'assets'))) cpSync(join(REL, prev.release, 'site', 'assets'), join(out, 'assets'), { recursive: true });
  cpSync(join(REL, which, 'site'), out, { recursive: true }); // ไฟล์ของรุ่นเป้าหมายทับเสมอ → index.html / release.json / config.json เป็นของรุ่นเดียว
  writeFileSync(join(out, '.nojekyll'), '');
  console.log(`ประกอบ _site สำหรับ ${which}${prev ? ` (+ assets ของ ${prev.release})` : ''}`);
} else { console.error('ใช้: stage | assemble <รุ่น>'); process.exit(2); }
