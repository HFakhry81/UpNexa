#!/usr/bin/env bash
# Fail when a tracked file is larger than the limit and not tracked by Git LFS.
set -euo pipefail

LIMIT="${MAX_FILE_BYTES:-52428800}" # 50 MiB
fail=0

while IFS= read -r -d '' f; do
  [[ -f "$f" ]] || continue
  size=$(wc -c < "$f" | tr -d ' ')
  [[ "$size" -le "$LIMIT" ]] && continue

  attr=$(git check-attr filter -- "$f" 2>/dev/null || true)
  if [[ "$attr" == *"filter: lfs"* ]]; then
    continue
  fi

  echo "[large-files] FAIL: $f is $size bytes (> $LIMIT) and not tracked by Git LFS." >&2
  fail=1
done < <(git ls-files -z)

if [[ "$fail" -ne 0 ]]; then
  echo "[large-files] Move large assets to Git LFS (see .gitattributes)." >&2
  exit 1
fi

echo "[large-files] OK: no oversized non-LFS files tracked."
