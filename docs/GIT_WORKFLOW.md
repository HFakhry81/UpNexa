# Git Workflow

## Branches

| Branch | Purpose | Who writes | Protection |
| --- | --- | --- | --- |
| `main` | Production-ready code | Release PRs from `staging` only | Required PR, checks, reviews |
| `staging` | Integration and verification | PRs from feature branches | Required PR, checks, reviews |
| `feat/*`, `fix/*`, ... | Short-lived work | Contributors | None (deleted after merge) |

## Why this model

- `main` stays deployable: nothing reaches it without passing the same checks that run on `staging`.
- `staging` absorbs integration risk: multiple features meet there before a release.
- Short-lived branches reduce merge conflicts and keep reviews small.
- Release PRs (`staging -> main`) create a clear, auditable production boundary.

## Required checks

| Check | Purpose |
| --- | --- |
| `branch-flow` | Enforces base/head branch and PR title rules |
| `security-checks` | Secret scan, oversized-file guard, typecheck, build |

## Local hooks

`scripts/git/setup-hooks.ps1` (Windows) or `scripts/git/setup-hooks.sh` (Unix) sets
`core.hooksPath=.githooks`.

- `pre-commit`: blocks secret files and obvious secret patterns.
- `pre-push`: blocks direct pushes to protected branches, secret files, and
  non-LFS files over 50 MB.

## Merge strategy

- Prefer **squash merge** for feature PRs into `staging` to keep history readable.
- Use **merge commit** (or fast-forward) for release PRs `staging -> main` so the
  release boundary is explicit.
- Enable **linear history** on protected branches.
- Never rewrite shared history after a release. If history cleanup is required,
  coordinate a force-push window and notify all collaborators.

## Sync rules for contributors

Before starting or updating work:

```bash
git fetch origin
git checkout staging
git pull --ff-only origin staging
```

Then rebase the feature branch:

```bash
git checkout feat/my-change
git rebase origin/staging
```

If the remote `staging` moved, resolve conflicts locally, re-run the checks, and
push with `--force-with-lease` (never plain `--force`).

## Release checklist

- [ ] `staging` is green (`branch-flow`, `security-checks`).
- [ ] Changelog / release notes updated.
- [ ] Database migrations reviewed and reversible.
- [ ] Environment variables documented in `.env.example` (no real values).
- [ ] Release PR `staging -> main` approved.
- [ ] Tag created after merge, deploy from `main`.
- [ ] Rollback plan confirmed.

## Emergency hotfix

1. Branch from `main`: `hotfix/<issue>`.
2. Apply the smallest safe fix and add a regression test.
3. Open a PR into `staging`; if production is down, the owner may approve an
   emergency PR into `main` and follow up by merging `main` back into `staging`.
4. Tag and deploy immediately, then complete the post-incident review.
