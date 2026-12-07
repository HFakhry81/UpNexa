#!/usr/bin/env node
/**
 * Secret scanner for UpNexa (inspired by Sam-Harness secure push policy).
 * Scans tracked or staged text files for obvious secrets.
 * Never prints secret values, only file paths and rule IDs.
 */
import { execSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";
import path from "node:path";

const root = execSync("git rev-parse --show-toplevel", { encoding: "utf8" }).trim();
const args = new Set(process.argv.slice(2));
const stagedOnly = args.has("--staged-only=true");

const listCmd = stagedOnly
  ? "git diff --cached --name-only --diff-filter=AM -z"
  : "git ls-files -z";

let filesRaw = "";
try {
  filesRaw = execSync(listCmd, { cwd: root, encoding: "buffer" }).toString("utf8");
} catch {
  console.error("[secrets] FAIL: could not list git files.");
  process.exit(1);
}

const files = filesRaw.split("\0").filter(Boolean);

const EXAMPLE_RE = /(^|\/)\.env\.example$|\.env\..*\.example$|\.example\.env$/i;
const FORBIDDEN_ENV_RE = /(^|\/)\.env($|\.[^/]+$)|(^|\/)[^/]+\.env$/i;
const BINARY_EXT_RE = /\.(png|jpg|jpeg|gif|webp|avif|ico|pdf|apk|aab|mp4|mov|zip|gz|7z|woff|woff2|ttf|eot|exe|dll|so|dylib)$/i;

const RULES = [
  { id: "PEM_PRIVATE_KEY", re: /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/ },
  { id: "AWS_ACCESS_KEY", re: /\bAKIA[0-9A-Z]{16}\b/ },
  { id: "GITHUB_TOKEN", re: /\bgh[pousr]_[A-Za-z0-9_]{20,}\b/ },
  { id: "GENERIC_SECRET_ASSIGNMENT", re: /\b(?:JWT_SECRET|API_SECRET|CLIENT_SECRET|SECRET_KEY|PASSWORD|DB_PASSWORD|DATABASE_URL)\s*=\s*['"]?([^\s'"`#]{8,})/ },
  { id: "PRIVATE_KEY_PATH", re: /(^|\/)(id_rsa|id_ecdsa|id_ed25519)(\.|$)/i },
];

function looksLikeRealSecret(value) {
  const v = value.trim();
  if (!v) return false;
  if (/^(?:process\.env|import\.meta\.env|os\.environ|env\.|\$|\{|\(|%|your_|example|changeme|replace|<|xxx|null|false|true|undefined)/i.test(v)) return false;
  if (/[(){}[\];,?!=+*/|&<>]/.test(v)) return false;
  if (!/[A-Za-z]/.test(v)) return false;
  return /[0-9]/.test(v) || v.length >= 24;
}

const hits = [];
let scanned = 0;

for (const rel of files) {
  const abs = path.join(root, rel);
  if (FORBIDDEN_ENV_RE.test(rel) && !EXAMPLE_RE.test(rel)) {
    hits.push({ file: rel, rule: "FORBIDDEN_ENV_FILE" });
    continue;
  }
  if (BINARY_EXT_RE.test(rel)) continue;

  let st;
  try { st = statSync(abs); } catch { continue; }
  if (!st.isFile() || st.size > 1024 * 1024) continue; // skip large/non-files

  let text;
  try {
    text = readFileSync(abs, "utf8");
  } catch {
    continue;
  }
  if (text.includes("\u0000")) continue; // binary
  scanned++;

  if (EXAMPLE_RE.test(rel)) continue;

  for (const rule of RULES) {
    const m = text.match(rule.re);
    if (!m) continue;
    if (rule.id === "GENERIC_SECRET_ASSIGNMENT" && !looksLikeRealSecret(m[1])) continue;
    hits.push({ file: rel, rule: rule.id });
    break;
  }
}

if (hits.length > 0) {
  console.error(`[secrets] FAIL: found ${hits.length} potential secret issue(s).`);
  for (const hit of hits) {
    console.error(`[secrets]  - ${hit.rule}: ${hit.file}`);
  }
  console.error("[secrets] Move secrets to local .env (gitignored) and keep only *.env.example in git.");
  process.exit(1);
}

console.log(`[secrets] OK: scanned ${scanned} text file(s); no obvious secrets found.`);
