// ตรวจชุดเว็บก่อน Deploy: ทุกไฟล์ที่ index.html อ้างถึงต้องมีจริง · release.json ถูกต้อง · (--production) config ต้องชี้ Supabase ส่วนกลาง NJL ที่กำหนดที่ตั้งค่าแล้ว
import { readFileSync, existsSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const dir = resolve(process.argv[2] || 'dist');
const strict = process.argv.includes('--production');
const problems = [];
const html = readFileSync(join(dir, 'index.html'), 'utf8');
for (const m of html.matchAll(/(?:src|href)="\.\/([^"]+)"/g)) if (!existsSync(join(dir, m[1]))) problems.push(`index.html อ้างถึงไฟล์ที่ไม่มี: ${m[1]}`);
const rel = JSON.parse(readFileSync(join(dir, 'release.json'), 'utf8'));
if (rel.project !== 'njl-masserger-new' || !/^local\d{3,}$/.test(rel.release)) problems.push('release.json ไม่ถูกต้อง');
const cfg = JSON.parse(readFileSync(join(dir, 'config.json'), 'utf8'));
if (strict) {
  if (cfg.env !== 'production') problems.push(`config.json env = ${cfg.env} (ต้องเป็น production)`);
  if (!/^https:\/\/[a-z0-9]{20}\.supabase\.co$/.test(cfg.apiUrl || '') || !cfg.apiKey) problems.push('config.json ยังไม่ได้ตั้งค่า apiUrl / apiKey ของ Supabase ส่วนกลาง NJL — ห้าม Deploy');
  else {
    const allow = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'config', 'forbidden-hashes.json'), 'utf8')).allowed_project_sha256;
    if (createHash('sha256').update(cfg.apiUrl.slice(8, 28)).digest('hex') !== allow) problems.push('config.json: apiUrl ไม่ใช่ Supabase ส่วนกลางของ NJL ที่กำหนดไว้ — ห้าม Deploy');
    if (!/^sb_publishable_/.test(cfg.apiKey)) problems.push('config.json: apiKey ต้องเป็น Publishable key เท่านั้น (ห้าม Secret / Service Role) — ห้าม Deploy');
  }
}
console.log(`predeploy-check ${rel.release} [${cfg.env}]: ${problems.length ? 'ไม่ผ่าน' : 'ผ่าน'}`);
for (const p of problems) console.log(`  ERROR ${p}`);
process.exit(problems.length ? 1 : 0);
