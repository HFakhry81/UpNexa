# Branch Protection Setup

The repository currently cannot enable GitHub branch protection or repository
rulesets because it is **private on a GitHub Free plan**. The API returns:

> Upgrade to GitHub Pro or make this repository public to enable this feature.

Choose one:

1. **Upgrade the account to GitHub Pro** (cheapest; keeps the repo private).
2. **Move the repository to a GitHub Team/Enterprise organization.**
3. Make the repository public (not recommended for private product code).

After the plan supports protection, run the commands below.

## Required status checks

The workflows expose these stable check names:

- `branch-flow`
- `security-checks`

## Protect `main`

```bash
gh api -X PUT repos/HFakhry81/UpNexa/branches/main/protection \
  -H "Accept: application/vnd.github+json" \
  -f required_status_checks='{"strict":true,"contexts":["branch-flow","security-checks"]}' \
  -F enforce_admins=false \
  -f required_pull_request_reviews='{"dismiss_stale_reviews":true,"require_code_owner_reviews":false,"required_approving_review_count":1}' \
  -F restrictions=null \
  -F allow_force_pushes=false \
  -F allow_deletions=false \
  -F required_conversation_resolution=true \
  -F required_linear_history=true
```

## Protect `staging`

```bash
gh api -X PUT repos/HFakhry81/UpNexa/branches/staging/protection \
  -H "Accept: application/vnd.github+json" \
  -f required_status_checks='{"strict":true,"contexts":["branch-flow","security-checks"]}' \
  -F enforce_admins=false \
  -f required_pull_request_reviews='{"dismiss_stale_reviews":true,"require_code_owner_reviews":false,"required_approving_review_count":1}' \
  -F restrictions=null \
  -F allow_force_pushes=false \
  -F allow_deletions=false \
  -F required_conversation_resolution=true \
  -F required_linear_history=true
```

Notes:

- `enforce_admins=false` prevents a solo owner from being locked out. Set it to
  `true` once at least two maintainers can review.
- `require_code_owner_reviews` is `false` because a solo owner cannot approve
  their own PR. Enable it when the team has multiple maintainers.
- `strict: true` requires the PR branch to be up to date with the base branch
  before merging.

## Repository rulesets (alternative)

If you prefer rulesets over classic branch protection:

```bash
gh api -X POST repos/HFakhry81/UpNexa/rulesets \
  -H "Accept: application/vnd.github+json" \
  -f name="protect-main-and-staging" \
  -f target="branch" \
  -f enforcement="active" \
  -f conditions='{"ref_name":{"include":["refs/heads/main","refs/heads/staging"],"exclude":[]}}' \
  -f rules='[
    {"type":"pull_request","parameters":{"required_approving_review_count":1,"dismiss_stale_reviews_on_push":true,"require_code_owner_review":false,"require_last_push_approval":false,"required_review_thread_resolution":true}},
    {"type":"required_status_checks","parameters":{"strict_required_status_checks_policy":true,"required_status_checks":[{"context":"branch-flow"},{"context":"security-checks"}]}},
    {"type":"non_fast_forward"},
    {"type":"deletion"}
  ]'
```

## Verify

```bash
gh api repos/HFakhry81/UpNexa/branches/main/protection
gh api repos/HFakhry81/UpNexa/branches/staging/protection
```

Both calls should return the protection configuration instead of HTTP 403.
