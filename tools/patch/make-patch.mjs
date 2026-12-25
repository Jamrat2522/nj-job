// สร้าง Deploy PATCH / Full Deploy ZIP
//   PATCH : node tools/patch/make-patch.mjs --base <โฟลเดอร์ Source รุ่นก่อน (จาก Open Check)> --out "Deploy PATCH local002.zip"
//   FULL  : node tools/patch/make-patch.mjs --full --out "Full Deploy local001.zip"
import { writeFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { makePatch, sha256 } from './lib.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const full = process.argv.includes('--full');
const base = arg('--base');
if (!full && !base) { console.error('ต้องระบุ --base <โฟลเดอร์รุ่นก่อน> หรือ --full'); process.exit(2); }
const { manifest, zip } = makePatch({ baseDir: full ? null : resolve(base), newDir: ROOT });
const out = resolve(arg('--out') || `${full ? 'Full Deploy' : 'Deploy PATCH'} ${manifest.target_release}.zip`);
writeFileSync(out, zip);
console.log(JSON.stringify({ file: out, kind: manifest.kind, base: manifest.base_release, target: manifest.target_release, changed: manifest.changed.length, added: manifest.added.length,
  deleted: manifest.deleted.length, migrations: manifest.migrations, dependencies_changed: manifest.dependencies.changed, bytes: zip.length, sha256: sha256(zip) }, null, 2));
if (!full) for (const [k, list] of [['แก้ไข', manifest.changed], ['เพิ่ม', manifest.added], ['ลบ', manifest.deleted]]) for (const f of list) console.log(`  ${k}: ${f.path}`);
