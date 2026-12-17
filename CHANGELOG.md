# Changelog

All notable changes to this project are documented in this file. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.1.2] - 2026-12-17

### Changed

- `AI-SETUP.md` now adds the installed skill folder to the project's `.gitignore` by default
  instead of asking whether to commit it. It never rewrites git history, and it skips this
  if the user wants the skill committed.

## [0.1.1] - 2026-12-17

### Fixed

- `AI-SETUP.md` update steps now keep both the Sync registry and the Developer overrides
  sections of the installed `SKILL.md`, warn about files edited by hand before replacing
  anything, and report what was kept, merged, or replaced.

### Changed

- README explains how to check for and apply updates.

## [0.1.0] - 2026-12-17

### Added

- The `developer` skill: core rules and router (`SKILL.md`) with topic files for code quality,
  git and releases, documentation, testing, backend, database, deployment, observability,
  frontend, interaction design, security, legal and privacy, and optional AI features.
- Bundled design engine (`design-engine/`, from Hallmark) with Playwright support and without
  image generation.
- Bundled security review skill (`security-review/`, from Cloudflare's security-audit skill).
- Mandatory-rules clause: every rule always applies unless the developer explicitly waives
  that specific rule; permanent waivers are recorded in a Developer overrides section.
- Plan-first rule: the AI explores read-only and presents a short plan for non-trivial
  work, then waits for approval before changing files.
- A one-line closing status note (version, test and build results, README, changelog,
  `.gitignore`, CI, and safety checks) that the AI ends every work answer with.
- `AI-SETUP.md`: instructions an AI follows to install or update the skill in a project.
- `scripts/validate-skill.mjs`, CI and release workflows, and repository files (licence,
  security policy, contributing guide, code of conduct, issue and pull request templates).
