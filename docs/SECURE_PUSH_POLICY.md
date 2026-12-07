# Secure Push Policy (UpNexa)

This repository uses a secure push policy inspired by the Sam-Harness workflow.

## Goals
- Never sync secrets to remote (`.env`, keys, credentials).
- Keep remote history clean and safe.
- Allow teammates to work locally and push safely.

## Local Setup (required once per clone)
```powershell
powershell -ExecutionPolicy Bypass -File scripts/git/setup-hooks.ps1
git lfs install
```

## Rules
- Do not commit real secrets. Use `.env.example` templates only.
- Real env files (`.env`, `.env.production`, `.env.local`, etc.) are ignored.
- Pre-commit blocks secret files and obvious secret patterns.
- Pre-push blocks secret files and pushes containing files > 50MB unless tracked by Git LFS.
- Protected branches (`main`, `master`, `staging`, `production`) should be updated via feature branch + Pull Request.

## Recommended Flow
```powershell
git fetch origin
git checkout staging
git pull --ff-only origin staging
git checkout -b feat/my-change
# work locally
git add -A
git commit -m "feat: describe change"
git push -u origin feat/my-change
# open PR into staging; after checks, release PR staging -> main
```

## If a Secret Was Committed
1. Rotate/revoke the secret immediately.
2. Remove the file from tracking and history.
3. Force-push cleaned history.
4. Ask all collaborators to re-clone or hard-reset to the cleaned branch.

## Large Files
Large binaries (`.apk`, `.mp4`, `.mov`, `.zip`, `.aab`, `.psd`) are tracked with Git LFS via `.gitattributes`.
