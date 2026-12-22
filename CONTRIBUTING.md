# Contributing

Thank you for helping improve the skill. Small, focused changes are easiest to review.

## What to change

- **Topic files** (`developer/*.md`): keep them short, specific, and stack-agnostic. A rule
  should say what to do and why, and avoid duplicating another file. Update the router
  table in `developer/SKILL.md` and the file list in `AI-SETUP.md` if you add or rename a file.
- **Always-on rules** live in `developer/SKILL.md`. Add to it sparingly; it loads on every task.
- **Bundled tools** (`developer/design-engine/`, `developer/security-review/`) are third-party.
  Change them only to re-vendor an upstream release, and record the change in
  [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

## Before you open a pull request

1. Run `node scripts/validate-skill.mjs`. It must pass.
2. Test the change by installing the skill into a throwaway project (follow
   [AI-SETUP.md](AI-SETUP.md)) and giving an AI a real task that exercises it.
3. Update `CHANGELOG.md` under `## [Unreleased]`.
4. Keep the diff scoped to one logical change.

## Commits and releases

- Use Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `ci:`).
- Write a short body explaining what changed and why.
- Do not add co-author or AI attribution lines.
- Contributors leave the version alone. Maintainers bump `developer/VERSION`, date the
  changelog, and tag when the change reaches `main`.
  A minor or major version creates a GitHub Release automatically once CI passes.

## Reporting problems

Use the issue templates. For security problems, see [SECURITY.md](SECURITY.md).
By participating you agree to the [Code of Conduct](CODE_OF_CONDUCT.md).
