# Contributing to UpNexa

## Branch model

```
feature branch  ──PR──▶  staging  ──release PR──▶  main
(feat/*, fix/*, ...)     (integration)            (production)
```

- `main` is production-ready at all times. It only receives release PRs from `staging`.
- `staging` is the integration branch. It receives PRs from feature branches only.
- Never push directly to `main` or `staging`.
- Keep history linear: rebase your feature branch on `staging` before opening/updating a PR.

## Daily workflow

```bash
# 1) Sync with the remote integration branch
git fetch origin
git checkout staging
git pull --ff-only origin staging

# 2) Create a short-lived feature branch
git checkout -b feat/my-change

# 3) Work, commit with Conventional Commits
git add -A
git commit -m "feat: describe the change"

# 4) Rebase before pushing
git fetch origin
git rebase origin/staging

# 5) Push and open a PR into staging
git push -u origin feat/my-change
```

Open the PR with base `staging`. The `branch-flow` and `security-checks` checks must pass.

## PR rules

- Base branch:
  - `staging` for feature/fix/chore/docs/refactor/test/ci/build/perf/style/hotfix.
  - `main` only from `staging` (release PR).
- Title: Conventional Commits, e.g. `feat(ui): add pricing card`.
- Required checks:
  - `branch-flow`
  - `security-checks` (secret scan, large-file guard, typecheck, build)
- At least 1 approval and resolved conversations.
- No force pushes and no branch deletion on protected branches.

## Security rules

- Never commit `.env`, `.env.*`, keys, certificates, tokens, or credentials.
  Use `.env.example` templates and local, gitignored files.
- If a secret is exposed: rotate it immediately, then clean history and notify the team.
- Large binaries must be tracked with Git LFS (`.apk`, `.aab`, `.mp4`, `.mov`, `.zip`, `.psd`).
- Enable local hooks once per clone:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/git/setup-hooks.ps1
git lfs install
```

## Release flow

1. Merge approved feature PRs into `staging`.
2. Wait for `security-checks` to pass on `staging`.
3. Open a PR `staging -> main` titled `Release: <summary>`.
4. Require approval + green checks, then merge.
5. Tag the release and deploy from `main`.

## Hotfix flow

1. Branch from `main`: `git checkout -b hotfix/<issue> main`.
2. Fix, test, and open a PR into `staging` (or directly to `main` only for an emergency, with an owner approval).
3. After verification, open the release PR `staging -> main`.

See [docs/GIT_WORKFLOW.md](docs/GIT_WORKFLOW.md) for details.
