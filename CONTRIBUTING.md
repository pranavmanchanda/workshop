# Contributing

This document describes the day-to-day workflow for contributing to this project. Every commit and push is guarded by automated quality checks. Read this once before you start.

---

## Branch Strategy

```
main        ← protected; PRs only; no direct push
  └── develop  ← integration branch; CI runs on every push
        └── feat/your-feature
        └── fix/your-bugfix
        └── chore/your-task
```

---

## Daily Workflow

### 1. Create a feature branch from develop

Always branch from `develop`, not `main`.

```bash
git checkout develop
git pull origin develop
git checkout -b feat/YOUR_FEATURE_NAME
```

Branch naming: `feat/`, `fix/`, `chore/`, `docs/`, `refactor/` — use lowercase kebab-case.

---

### 2. Write code and commit

Stage your changes, then commit. The **pre-commit hook fires automatically** and runs:

| Check                       | Scope                       | Time   |
| --------------------------- | --------------------------- | ------ |
| ESLint (`--max-warnings=0`) | staged `*.ts`/`*.tsx` files | ~2–5s  |
| Prettier (`--check`)        | staged files                | ~1–2s  |
| TypeScript (`tsc --noEmit`) | whole project               | ~3–8s  |
| Jest (`--coverage --bail`)  | full suite                  | ~5–15s |

```bash
git add src/components/MyFeature.tsx src/tests/MyFeature.test.tsx
git commit -m "feat: add MyFeature component"
```

If the hook fails, it prints the failed check and the exact fix command. Fix and re-commit.

**Pre-commit performance note:** `--bail` stops Jest on the first failure. Coverage adds ~5s overhead. If the suite grows large, consider moving `pnpm jest` out of pre-commit into CI only, keeping only lint-staged in the hook.

---

### 3. Push the branch

The **pre-push hook fires automatically** and runs the full quality suite (max 3 minutes):

1. `pnpm type-check` — TypeScript errors
2. `pnpm lint` — ESLint zero warnings
3. `pnpm format:check` — Prettier format
4. `pnpm test:coverage` — Jest + 80% coverage threshold
5. `pnpm build` — Next.js production build
6. `pnpm audit:check` — No high-severity vulnerabilities

```bash
git push origin feat/YOUR_FEATURE_NAME
```

If any step fails, the push is aborted. The hook prints the failed step name and the fix command. Fix, commit, push again.

---

### 4. Open a PR against main

Use the GitHub CLI to create the PR from your feature branch targeting `main`. The PR template is pre-populated automatically.

```bash
gh pr create \
  --base main \
  --title "feat: YOUR_FEATURE" \
  --body "$(cat .github/pull_request_template.md)"
```

Or open a PR manually through the GitHub UI.

---

### 5. CI runs automatically

Opening or updating a PR triggers 6 parallel GitHub Actions jobs:

| Job            | What it checks                                                             |
| -------------- | -------------------------------------------------------------------------- |
| `type-check`   | `tsc --noEmit` — TypeScript errors annotated inline on the diff            |
| `lint`         | `eslint . --max-warnings=0 --format=compact` — violations annotated inline |
| `format-check` | `prettier --check .` — prints `pnpm format` fix command on failure         |
| `test`         | Jest + 80% coverage threshold — posts a coverage table comment on the PR   |
| `build`        | `pnpm build` — full Next.js production build                               |
| `audit`        | `pnpm audit --audit-level=high` — fails on high-severity vulnerabilities   |

After all 6 complete, a `quality-gate` job posts a final ✅ or ❌ summary comment on the PR.

All 6 checks are required status checks on `main`. GitHub will block merging until every check is green.

---

### 6. Get a review and merge

- Request at least 1 reviewer.
- Address review comments with new commits (the pre-commit hook runs on each one).
- Once approved and all CI checks are green, **merge using "Squash and merge"**.

**Why squash and merge?**

- Keeps the `main` branch history linear — one commit per feature.
- Makes `git log --oneline` on `main` readable and bisectable.
- Removes noisy "WIP", "fix typo" commits from the permanent history.
- Write a clear squash commit message: `feat: add MyFeature component (#42)`.

---

## Running All Checks Locally

Before opening a PR, you can run the exact same suite that CI runs:

```bash
pnpm quality
```

This runs: `type-check → lint → format:check → test:coverage → build → audit:check` — sequentially, stopping on the first failure.

To auto-fix lint and format issues:

```bash
pnpm quality:fix
```

---

## Adding Secrets for CI

The build job uses `FIGMA_ACCESS_TOKEN`. Add it as a repository secret:

> GitHub repo → Settings → Secrets and Variables → Actions → New repository secret
> Name: `FIGMA_ACCESS_TOKEN`
> Value: your Figma personal access token

`GITHUB_TOKEN` is provided automatically by GitHub Actions.
