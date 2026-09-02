import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const envFiles = [
  { source: '.env.example', target: '.env.local' },
  { source: '.env.production.example', target: '.env.production' },
];

for (const { source, target } of envFiles) {
  const srcPath = path.join(rootDir, source);
  const dstPath = path.join(rootDir, target);

  if (!fs.existsSync(srcPath)) {
    console.error(`Missing template: ${source}`);
    continue;
  }

  if (!fs.existsSync(dstPath)) {
    fs.copyFileSync(srcPath, dstPath);
    console.log(`Created: ${target}`);
  } else {
    console.log(`Already exists: ${target}`);
  }
}

console.log('\nNext: fill the real values in .env.local and .env.production before starting the app.');
