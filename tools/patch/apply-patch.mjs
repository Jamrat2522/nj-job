// ใช้ PATCH ZIP กับ Repo (เรียกโดย GitHub Actions หรือทดสอบในเครื่อง)
//   node tools/patch/apply-patch.mjs <ไฟล์ zip> [--root <โฟลเดอร์ repo>] [--dry-run]
// ตรวจ: Project · รุ่นฐาน · รุ่น PATCH · ไม่ซ้ำ · Base Commit · Checksum ทุกไฟล์ · ความปลอดภัยของ Path · ผลรวมหลังรวมไฟล์
import { readFileSync, appendFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { applyPatch } from './lib.mjs';

const zipPath = process.argv[2];
const i = process.argv.indexOf('--root');
const root = resolve(i > 0 ? process.argv[i + 1] : join(dirname(fileURLToPath(import.meta.url)), '..', '..'));
if (!zipPath) { console.error('ต้องระบุไฟล์ ZIP'); process.exit(2); }
try {
  const s = applyPatch({ root, zip: readFileSync(resolve(zipPath)), dryRun: process.argv.includes('--dry-run') });
  console.log(`PATCH OK: ${s.base || '(ติดตั้งใหม่)'} → ${s.release} · แก้ไข ${s.changed} · เพิ่ม ${s.added} · ลบ ${s.deleted} · ${s.bytes} bytes · SHA-256 ${s.patch_sha256}`);
  if (s.migrations.length) console.log(`มี Database Migration ที่ต้องรันแยก (ไม่รันอัตโนมัติ): ${s.migrations.join(', ')}`);
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `release=${s.release}\nbase=${s.base || ''}\nmigrations=${s.migrations.join(',')}\n`);
} catch (e) {
  console.error(`PATCH ถูกปฏิเสธ — ${e.message}`); // หยุดทันที ไม่มีไฟล์ใดถูกเขียน
  process.exit(1);
}
