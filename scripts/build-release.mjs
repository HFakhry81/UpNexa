import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const releaseDir = path.join(rootDir, 'release', 'production-build');

const steps = [
  ['pnpm --filter @workspace/api-server run build', 'API build'],
  ['pnpm --filter @workspace/upnexa run build', 'Web build'],
];

for (const [command, label] of steps) {
  console.log(`\n==> ${label}`);
  const result = spawnSync(command, {
    cwd: rootDir,
    stdio: 'inherit',
    shell: true,
  });

  if (result.status !== 0) {
    console.error(`${label} failed with exit code ${result.status}`);
    process.exit(result.status ?? 1);
  }
}

fs.rmSync(releaseDir, { recursive: true, force: true });
fs.mkdirSync(releaseDir, { recursive: true });

const artifactPaths = [
  path.join(rootDir, 'artifacts', 'api-server', 'dist'),
  path.join(rootDir, 'artifacts', 'upnexa', 'dist'),
  path.join(rootDir, 'package.json'),
  path.join(rootDir, 'pnpm-workspace.yaml'),
  path.join(rootDir, '.env.example'),
  path.join(rootDir, '.env.production.example'),
  path.join(rootDir, 'replit.md'),
];

for (const source of artifactPaths) {
  if (!fs.existsSync(source)) continue;
  const relative = path.relative(rootDir, source);
  const target = path.join(releaseDir, relative);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.cpSync(source, target, { recursive: true, force: true });
}

console.log(`\nProduction-ready output created at: ${releaseDir}`);
