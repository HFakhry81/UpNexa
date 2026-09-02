import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const mode = (process.argv[2] || 'local').toLowerCase();
const target = (process.argv[3] || 'all').toLowerCase();
const extraArgs = process.argv.slice(4);

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {};

  const env = {};
  const text = fs.readFileSync(filePath, 'utf8');

  for (const line of text.split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const idx = line.indexOf('=');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1).trim();
    env[key] = value.replace(/^['"]|['"]$/g, '');
  }

  return env;
}

const envCandidates =
  mode === 'production'
    ? ['.env.production', '.env', '.env.production.example']
    : ['.env.local', '.env', '.env.example'];

const envMap = {};
for (const name of envCandidates) {
  const targetPath = path.join(rootDir, name);
  Object.assign(envMap, loadEnvFile(targetPath));
}

const defaultCommands = {
  api: 'pnpm --filter @workspace/api-server run dev',
  web: 'pnpm --filter @workspace/upnexa run dev',
  mobile: 'pnpm --filter @workspace/mobile run dev:web',
  all: 'pnpm run dev:api',
};

const commandLine = extraArgs.join(' ') || defaultCommands[target] || defaultCommands.all;

const child = spawn(commandLine, {
  cwd: rootDir,
  stdio: 'inherit',
  shell: true,
  env: {
    ...process.env,
    ...envMap,
    NODE_ENV: mode === 'production' ? 'production' : 'development',
    APP_ENV: mode,
  },
});

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 0);
});

child.on('error', (error) => {
  console.error('Workspace runner failed:', error);
  process.exit(1);
});
