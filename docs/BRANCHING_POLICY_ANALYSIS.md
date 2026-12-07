# Branching & Release Policy — Analysis

Date: 2026-05-07
Scope: `main` / `staging` model for the UpNexa repository.

## 1. Policy under review

```
feature branch ──PR──▶ staging ──release PR──▶ main
```

- `main`: production-ready, protected, release-only.
- `staging`: integration branch, receives feature PRs.
- Contributors sync with `origin`, branch from `staging`, and open PRs.
- Every PR runs `branch-flow` and `security-checks`.
- A release PR `staging -> main` promotes verified code to production.

## 2. Strengths

1. **Clear production boundary.** `main` only moves through a release PR, so
   production history is small, auditable, and easy to roll back.
2. **Integration risk is isolated.** Multiple features meet in `staging` before
   production, which catches cross-feature conflicts earlier than a single
   long-lived branch.
3. **Automated gates.** Branch/title policy, secret scanning, large-file
   protection, typecheck, and build run on every PR.
4. **Small, reviewable changes.** Short-lived feature branches and Conventional
   Commits keep reviews focused and the changelog derivable.
5. **Secret hygiene.** `.env*` files are ignored, history was cleaned, and
   pre-commit/pre-push hooks block common leaks.
6. **Large binaries handled.** Git LFS keeps the repository clone/push reliable.

## 3. Gaps and risks

| # | Risk | Severity | Mitigation |
| --- | --- | --- | --- |
| 1 | Branch protection may not be enabled yet (private repo plan) | High | Enable rulesets/protection on `main` and `staging`; require `branch-flow` + `security-checks`, reviews, linear history, no force push |
| 2 | Secrets already exposed must be rotated | High | Rotate DB/JWT/Supabase credentials; verify no residual copies in forks/CI logs |
| 3 | CI runs only typecheck/build; no unit/integration/E2E gate | Medium | Add `pnpm test` (Playwright) or a fast smoke suite; run migrations check |
| 4 | No dependency vulnerability gate | Medium | Enable Dependabot + `pnpm audit --audit-level=high`; add CodeQL |
| 5 | No signed commits / verified authors | Medium | Enable vigilant mode; require signed commits if the team uses GPG/SSH signing |
| 6 | No deployment environment protection | Medium | Use GitHub Environments for production with required reviewers and secrets scoped per environment |
| 7 | Secret scanner is pattern-based, not entropy-based | Medium | Add GitHub secret scanning + push protection; optionally gitleaks in CI |
| 8 | No merge queue; release PR can become stale | Low | Enable merge queue on `staging`/`main` when PR volume grows |
| 9 | LFS bandwidth/cost and clone size | Low | Keep only release artifacts in LFS; prune obsolete assets; document `git lfs pull` |
| 10 | Hotfix path can bypass `staging` | Medium | Restrict emergency merges to owners; always back-merge `main` into `staging` |
| 11 | Staging environment may not match production | Medium | Deploy `staging` to a production-like environment; run smoke tests there |
| 12 | No documented rollback/DR drill | Medium | Document rollback, test restore, keep DB backups and migration reversibility |

### 3.1 Verified platform blocker

The repository is private on a **GitHub Free** plan. The GitHub API returns
HTTP 403 for branch protection and repository rulesets:

> Upgrade to GitHub Pro or make this repository public to enable this feature.

Until the plan is upgraded (or the repository moves to a Team/Enterprise org),
GitHub cannot enforce required checks or block merges on red status. The
workflows still run and report status, but the merge gate is process-based.

Compensating controls currently in place:

- `branch-flow` and `security-checks` run on every PR and report status.
- Local `pre-push` hooks block direct pushes to `main`/`staging` for contributors
  who enable hooks.
- Process rule: maintainers must not merge a PR with red checks.
- Recommended fix: upgrade to GitHub Pro (cheapest) and run the commands in
  `docs/BRANCH_PROTECTION_SETUP.md`.

## 4. Alignment with best practices

- **GitHub Flow / trunk-based development:** short-lived branches, PR review,
  automated checks, and a protected main branch.
- **Four-eyes principle:** required approval + CODEOWNERS on sensitive paths.
- **Least privilege:** protected branches, no direct pushes, scoped tokens,
  environment-scoped secrets.
- **Defense in depth:** local hooks + CI checks + GitHub secret scanning +
  branch protection, not a single gate.
- **Supply-chain hygiene (SLSA/NIST SSDF):** pinned Actions versions, read-only
  `permissions`, dependency review, build reproducibility, SBOM as a next step.
- **OWASP SAMM / DSOMM:** security checks shifted left (pre-commit), verified in
  CI, and enforced at merge time.
- **DORA metrics:** the model supports lead time, change failure rate, and MTTR
  measurement through release PRs and tags.

## 5. Recommended operating rules

1. `main` and `staging` are protected; direct pushes and force pushes are denied.
2. PRs into `staging` require `branch-flow` + `security-checks` + 1 approval.
3. PRs into `main` require the same checks + owner approval; head must be `staging`.
4. Squash feature PRs; merge release PRs with a merge commit.
5. Rotate any secret that ever reached a remote, even after history cleanup.
6. Run `git fetch origin && git rebase origin/staging` before pushing; use
   `--force-with-lease` only on your own feature branch.
7. Delete feature branches after merge.
8. Tag releases on `main` (`vMAJOR.MINOR.PATCH`) and attach release notes.
9. Review database migrations for reversibility and backup before release.
10. Hold a quarterly restore/rollback drill.

## 6. Maturity roadmap

**Now (implemented in this change)**
- `main`/`staging` branches.
- Branch-flow and security-check workflows.
- Secret/large-file hooks and docs.
- CODEOWNERS and PR template.

**Next (1–2 sprints)**
- Enable branch protection/rulesets with required checks.
- Rotate exposed credentials.
- Add Dependabot, CodeQL, and `pnpm audit`.
- Add a smoke/E2E job and deploy `staging` to a production-like environment.

**Later (quarter)**
- Merge queue, signed commits, SBOM, environment protection rules.
- Release automation and changelog generation.
- DORA dashboards and incident/rollback drills.

## 7. Decision log

- Adopt `staging` as the integration branch and `main` as the production branch.
- Keep `main` release-only; enforce through `branch-flow`.
- Prefer squash merges for feature PRs and merge commits for releases.
- Treat secrets as compromised once pushed; rotate before/while cleaning history.
