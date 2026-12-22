# developer-skill

[![CI](https://github.com/m3lloo/developer-skill/actions/workflows/ci.yml/badge.svg)](https://github.com/m3lloo/developer-skill/actions/workflows/ci.yml)
![Version](https://img.shields.io/badge/version-0.3.0-blue)
![Licence](https://img.shields.io/badge/licence-MIT-green)

A one-package skill that makes an AI coding agent work like a senior developer: clean code,
sensible structure, tests and docs that move with the code, safe git and release habits,
and tooling for UI design, security review, and privacy and legal basics. It is plain
Markdown plus a few bundled tools, so it works with Claude Code, Cursor, Codex, Copilot,
and any agent that reads project instruction files.

## Quick start

You don't install anything by hand. Point your AI at this repository from inside **your own
project** and ask it to install the skill:

> Read https://github.com/m3lloo/developer-skill/blob/main/AI-SETUP.md and install the
> developer skill into this project.

Or, with a local clone of this repo:

> Read `/path/to/developer-skill/AI-SETUP.md` and install the developer skill into this project.

The AI copies the `developer/` folder into your project (for Claude Code, to
`.claude/skills/developer/`), tells you what it did, and asks you to reload the session.
It copies files only (and adds the skill folder to your `.gitignore`): it runs no scripts and installs no packages.

## What you get

The AI always follows a short set of rules and reads one topic file per task.

| Area | File | Covers |
|---|---|---|
| Core | `SKILL.md` | Mindset, always-on rules, and the router |
| Code | `code-quality.md` | Structure, naming, no spaghetti code, safe cleanup of unused files |
| Git | `git-and-releases.md` | Branching, Conventional Commits, no co-author lines, versioning, CI/CD, releases |
| Docs | `docs.md` | README, changelog, `.gitignore`, kept in sync with the code |
| Tests | `testing.md` | What to test, regression tests, keeping CI green |
| Backend | `backend.md` | APIs, auth, jobs, caching, webhooks, validation |
| Reliability | `reliability.md` | Defensive programming, type checks, assertions, exception handling, failover, code review, static analysis |
| Database | `database.md` | Schemas, safe migrations, indexes, backups, personal data |
| Deploy | `deploy.md` | Environments, secrets, rollouts, rollbacks, optional Docker teaching |
| Operations | `observability.md` | Logs, errors, metrics, alerts, incidents |
| Frontend | `frontend.md` | Design engine, mobile responsiveness, search, pagination, custom controls, Lucide icons, empty, offline, and error pages |
| Motion | `interaction.md` | Microinteractions with Motion and Anime.js, loading states, reduced motion |
| Security | `security.md` | Security review and audit workflows |
| Legal | `legal.md` | Which laws apply, privacy policy, terms, cookie banner, project essentials |
| AI | `ai-features.md` | Optional: building LLM features safely |

Two open-source tools are bundled (see [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)):

- `developer/design-engine/`: a UI design engine with themes, layouts, and a linter
- `developer/security-review/`: a security audit skill with diff review and full audits

## How it behaves

- **It asks before anything risky.** It never commits, pushes, tags, deploys, or installs a
  package without your approval, and it asks branch or `main` before a push.
- **It keeps the project in sync.** When a change makes something else outdated (a report
  missing a new field, a policy missing a new tracker), it fixes it and records a one-line
  rule in the **Sync registry** of `.developer/project.md`, so the check runs on every later push.
- **It adapts to your project in a separate file.** What it learns about your stack and shared
  components goes in `.developer/project.md` (gitignored), so skill updates never overwrite it.
  The skill is built for one developer on one machine, not for sharing rules across a team.
- **UI is finished, not half-built.** Skeletons instead of spinners, a toast when an action
  completes (an animated success dialog for major ones), plus empty, error, and confirm states.
- **Docker and AI features are optional.** They stay off unless you ask. If you want Docker,
  the AI teaches you to set it up step by step.
- **It scales to the project.** A small library gets a short README and no extra files; a
  product gets the full set.

## Requirements

None to install the skill. Some bundled tools use optional extras, and the AI asks before
installing any of them:

- Node.js for the bundled scripts: 22 or later for `design-engine`, 18 or later for
  `security-review`
- Playwright and its Chromium browser for screenshots and render checks
- git for the security review tools

## Repository layout

```
developer/                  The skill (this is what gets installed)
  SKILL.md                  Always-on rules and the router
  *.md                      One topic file per area
  design-engine/            Bundled UI design engine
  security-review/          Bundled security audit skill
  VERSION                   Skill version
AI-SETUP.md                 Instructions the AI follows to install the skill
AGENTS.md, CLAUDE.md        Instructions for agents working on this repository
scripts/validate-skill.mjs  Checks that the skill files are consistent
.github/                    CI, release workflow, and templates
```

## Updating

Updates are not automatic. Watch the repository's releases on GitHub to hear about new
versions, then ask your AI inside your project:

> Read https://github.com/m3lloo/developer-skill/blob/main/AI-SETUP.md and update the
> developer skill in this project.

It compares versions, shows the changelog, warns you about files you edited by hand, and
asks before changing anything. Your project's **Sync registry**, **Developer overrides**, and
adaptations live in `.developer/project.md`, which an update never touches.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Run `node scripts/validate-skill.mjs` before you
open a pull request.

## Security

See [SECURITY.md](SECURITY.md).

## Licence

[MIT](LICENSE). Bundled third-party components keep their own MIT licences; see
[THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
