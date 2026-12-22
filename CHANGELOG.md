# Changelog

All notable changes to this project are documented in this file. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.4.0] - 2026-12-22

### Added

- The validator checks that references to sections in topic files resolve, and that `SKILL.md`
  stays under a word limit.

### Changed

- `SKILL.md` is about a quarter shorter: repeated rules are stated once.
- A project's existing icon set is kept; Lucide is the default only when there is none.
- A missing README or changelog is offered instead of created without asking.
- `.developer/project.md` is created only once the AI may change files, not while planning.

### Fixed

- `frontend.md` no longer tells the AI to add project patterns to the skill's own file.
- `testing.md` no longer suggests `git stash`, which could sweep up unfinished work.
- References to sections that did not exist in `docs.md`, `interaction.md`, and `SKILL.md`.

## [0.3.0] - 2026-12-22

### Added

- `reliability.md`: defensive programming, type checking, assertions, exception handling,
  failover and disaster recovery, code review, and static analysis, with pointers to the topic
  files that already cover the other error, resilience, and quality techniques.

### Changed

- Answers use short, simple sentences and common words.
- The version is bumped and tagged only when a change reaches `main`; topic-branch pushes stay
  under `Unreleased`.
- A toast is the default success feedback; the success dialog is kept for major actions.
- Cleanup of existing files needs the developer's confirmation.
- A developer's explicit waiver also overrides the design engine's Floor.

### Fixed

- Updates fetch the installed version's tag, so local edits can be detected from a shallow clone.
- `AGENTS.md` installs say that the referenced files are local and may be missing.
- `interaction.md` examples use tokens and no longer animate `width`.
- The validator checks for co-author lines and the README version badge.
- Stated Node versions, and a leftover "Powered by Together AI" line.

## [0.2.0] - 2026-12-19

### Added

- UI rules: skeletons replace spinners and "Loading…" text, a success dialog (shown only after
  the action truly completed) animated with Motion and Anime.js, and a checklist of additional
  UI patterns (empty, error, confirm, toast, busy button, offline, 404).
- `.developer/project.md`: a gitignored file, outside the skill folder, where the AI records
  what it adapts to the project. Setup creates it and updates never touch it.

### Changed

- The Sync registry and Developer overrides moved out of `SKILL.md` into
  `.developer/project.md`, so updates can no longer lose them. Updates migrate existing
  entries once, unchanged.
- Updating an `AGENTS.md` or Cursor install now refreshes the skill section instead of skipping it.
- The closing status note is now a checklist with one item per line instead of one line.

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
