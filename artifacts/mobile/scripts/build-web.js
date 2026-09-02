const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const projectRoot = path.resolve(__dirname, "..");
const workspaceRoot = path.resolve(projectRoot, "..", "..");
const exportResult = spawnSync(
  "pnpm",
  ["exec", "expo", "export", "--platform", "web", "--output-dir", "dist-web"],
  { cwd: projectRoot, stdio: "inherit", shell: true },
);

if (exportResult.status !== 0) {
  process.exit(exportResult.status ?? 1);
}

const apkSource = process.env.FANNI_APK_PATH
  ? path.resolve(workspaceRoot, process.env.FANNI_APK_PATH)
  : path.join(workspaceRoot, "artifacts", "upnexa", "public", "fanni.apk");
const apkTarget = path.join(projectRoot, "dist-web", "fanni.apk");

if (!fs.existsSync(apkSource)) {
  throw new Error(`Fanni APK not found: ${apkSource}`);
}

fs.copyFileSync(apkSource, apkTarget);
console.log(`Copied Fanni APK (${fs.statSync(apkTarget).size} bytes)`);