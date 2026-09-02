import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const exportDir = path.join(rootDir, 'release', 'github-export');

const ignoreNames = new Set([
  '.git',
  'node_modules',
  '.pnpm-store',
  '.expo',
  '.next',
  'dist',
  'build',
  'coverage',
  'playwright-report',
  'test-results',
  '.cache',
  '.local',
  'tmp',
  'out',
  '.turbo',
  '.idea',
  '.vscode',
  '.env',
  '.env.local',
  '.env.development.local',
  '.env.production.local',
  '.env.test.local',
  '*.key',
  '*.pem',
  '*.p12',
  '*.p8',
  '*.jks',
]);

function shouldSkip(name) {
  if (ignoreNames.has(name)) return true;
  if (name.startsWith('.env.') && name !== '.env.example' && name !== '.env.production.example') return true;
  return false;
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (shouldSkip(entry.name)) continue;

    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
      continue;
    }

    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    fs.copyFileSync(srcPath, destPath);
  }
}

const buildResult = spawnSync('node ./scripts/build-release.mjs', {
  cwd: rootDir,
  stdio: 'inherit',
  shell: true,
});

if (buildResult.status !== 0) {
  console.error('Build failed before exporting GitHub-safe package.');
  process.exit(buildResult.status ?? 1);
}

fs.rmSync(exportDir, { recursive: true, force: true });
copyDir(rootDir, exportDir);

const docs = path.join(exportDir, 'release', 'README.md');
fs.mkdirSync(path.dirname(docs), { recursive: true });
fs.writeFileSync(
  docs,
  '# Safe GitHub export\n\nThis package contains the source project without sensitive local or deployment secrets. Keep real values in .env.local or .env.production only on the host machine.\n',
  'utf8',
);

console.log(`\nClean export created at: ${exportDir}`);
console.log('Includes environment templates but excludes secret files and build artifacts.');
