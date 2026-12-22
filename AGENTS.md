# Instructions for AI agents in this repository

This repository contains the `developer` skill. Decide which of two jobs the user wants.

## A. The user wants the skill installed in their own project

Read [AI-SETUP.md](AI-SETUP.md) and follow it. Install into the user's project, not into
this repository, and install nothing else.

## B. The user is working on this repository (a contributor or the maintainer)

- Follow [developer/SKILL.md](developer/SKILL.md) and the topic file it points to for the
  task; the skill's own rules apply to its own repository.
- Read [CONTRIBUTING.md](CONTRIBUTING.md) before changing anything.
- Run `node scripts/validate-skill.mjs` before finishing; it must pass.
- `developer/design-engine/` and `developer/security-review/` are bundled third-party tools.
  Change them only to re-vendor an upstream release, and record the change in
  [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
- Every push or merge to `main` needs a version bump in `developer/VERSION` and a dated
  `CHANGELOG.md` entry. Topic branches only add lines under `Unreleased`.
- Do not add a co-author or AI attribution line to commits or pull requests.
- Never commit, push, or tag unless the user asks.
