#!/usr/bin/env bash
# Enforce UpNexa branch flow (inspired by Sam-Harness).
# feature/* -> staging (integration) -> main (production release).
set -euo pipefail

BASE_REF="${BASE_REF:-}"
HEAD_REF="${HEAD_REF:-}"
PR_TITLE="${PR_TITLE:-}"

if [[ -z "$BASE_REF" || -z "$HEAD_REF" ]]; then
  echo "[branch-flow] ERROR: BASE_REF and HEAD_REF are required." >&2
  exit 1
fi

allowed='^(feat|fix|chore|docs|refactor|test|ci|build|perf|style|hotfix|cursor|sync|dependabot)/.+$'
conventional='^(feat|fix|chore|docs|refactor|test|ci|build|perf|style|revert)(\([^)]+\))?!?: .+$'
release='^(Release|release)([: ]).+$'

fail=0

case "$BASE_REF" in
  main)
    if [[ "$HEAD_REF" != "staging" ]]; then
      echo "[branch-flow] FAIL: PRs into 'main' must come from 'staging' (release only)." >&2
      echo "  Got head branch: $HEAD_REF" >&2
      fail=1
    fi
    if [[ ! "$PR_TITLE" =~ $release && ! "$PR_TITLE" =~ $conventional ]]; then
      echo "[branch-flow] FAIL: Release PR title must be 'Release: ...' or Conventional Commits." >&2
      fail=1
    fi
    ;;
  staging)
    if [[ ! "$HEAD_REF" =~ $allowed ]]; then
      echo "[branch-flow] FAIL: PRs into 'staging' must use an allowed feature branch." >&2
      echo "  Allowed: feat/ fix/ chore/ docs/ refactor/ test/ ci/ build/ perf/ style/ hotfix/" >&2
      fail=1
    fi
    if [[ ! "$PR_TITLE" =~ $conventional ]]; then
      echo "[branch-flow] FAIL: PR title must follow Conventional Commits (e.g. 'feat: ...')." >&2
      fail=1
    fi
    ;;
  *)
    echo "[branch-flow] FAIL: Unsupported base branch '$BASE_REF'." >&2
    fail=1
    ;;
esac

if [[ "$fail" -ne 0 ]]; then
  echo "[branch-flow] See CONTRIBUTING.md and docs/GIT_WORKFLOW.md." >&2
  exit 1
fi

echo "[branch-flow] OK: $HEAD_REF -> $BASE_REF"
