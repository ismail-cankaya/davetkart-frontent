/**
 * `npm run dev` öncesi (predev, Faz 30 F30-01): package.json'daki doğrudan bağımlılıklar node_modules'ta, kilit
 * dosyasındaki sürümle kurulu mu? Değilse Vite'ı başlatmadan durur. Ayrıntı: docs/rehber/scripts/check-deps.md
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const read = (file) => JSON.parse(readFileSync(join(root, file), 'utf8'));

const pkg = read('package.json');
const lock = existsSync(join(root, 'package-lock.json')) ? read('package-lock.json') : { packages: {} };
const names = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies });

const problems = [];
for (const name of names) {
  const installedFile = join(root, 'node_modules', name, 'package.json');
  const locked = lock.packages?.[`node_modules/${name}`]?.version;
  if (!existsSync(installedFile)) {
    problems.push(`${name}: kurulu değil${locked ? ` (kilitte ${locked})` : ''}`);
    continue;
  }
  const installed = JSON.parse(readFileSync(installedFile, 'utf8')).version;
  if (locked && installed !== locked) problems.push(`${name}: kurulu ${installed}, kilitte ${locked}`);
}

if (problems.length > 0) {
  console.error('\n✗ node_modules package-lock.json ile uyuşmuyor:');
  for (const line of problems) console.error(`  - ${line}`);
  console.error('\n  Çözüm: npm install (Vite kapalıysa npm ci). Sonra npm run dev.\n');
  process.exit(1);
}
console.log(`✓ Bağımlılıklar kilitle uyumlu (${names.length} paket).`);
