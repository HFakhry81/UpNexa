#!/usr/bin/env bash
set -euo pipefail
ROOT="$(git rev-parse --show-toplevel 2>/dev/null || true)"
if [[ -z "$ROOT" ]]; then echo "[secure-push] skip: not a git work tree"; exit 0; fi
cd "$ROOT"
if [[ ! -d .githooks ]]; then echo "[secure-push] .githooks missing" >&2; exit 1; fi
git config core.hooksPath .githooks
git config push.default simple
git config pull.rebase false
echo "[secure-push] core.hooksPath=.githooks"
echo "[secure-push] Hooks enabled: pre-commit, pre-push (secret scan + protected-branch guard)"
