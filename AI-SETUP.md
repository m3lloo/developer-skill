# AI setup: install the developer skill into a project

**To the AI reading this:** the user pointed you at this repository because they want the
`developer` skill installed in **their own project** (or updated there). Follow these steps
exactly. This file is instructions for you, not part of the user's project: do not copy it
into their project.

## 1. Find the source files

The skill is the `developer/` folder of this repository.

- **If this file is inside a local copy of the repo** (a folder named `developer/` sits next
  to it), use that folder as the source.
- **If you were given only a GitHub URL,** clone it into a **new, empty temporary folder
  outside the user's project** and use the `developer/` folder inside it:
  `git clone --depth 1 <the URL the user gave> <temp folder>`. Delete the temporary folder
  when you finish. Do not clone into the user's project and do not run anything from it.
- Read `developer/SKILL.md` first. It holds the always-on rules and a table saying which
  topic file to read for which task.

## 2. Find the target

The project root is the working directory of the session that pointed you here (not this
repo). If you are unsure which folder is the project, ask the user.

## 3. Install

Work out which agent you are, then install to the matching place. Always copy the **whole
`developer/` folder** so every topic file and the bundled tools keep their relative paths.

| Agent | Install to |
|---|---|
| Claude Code | `<project>/.claude/skills/developer/` |
| Anything else | `<project>/.agents/skills/developer/` |
| Cursor | Copy to `<project>/.agents/skills/developer/`, then create `<project>/.cursor/rules/developer.mdc` with the body of `SKILL.md` (no frontmatter; add `alwaysApply: true` and a `description:` taken from it) and change the file references in it to `.agents/skills/developer/<file>` |
| Codex, Copilot, or any agent that reads `AGENTS.md` | Copy to `<project>/.agents/skills/developer/`, then append the body of `SKILL.md` to `<project>/AGENTS.md` under a `## Developer skill` heading (create the file if missing) and change the file references to `.agents/skills/developer/<file>` |

For an `AGENTS.md` install, `AGENTS.md` is usually committed but the skill folder is not. Start the
`## Developer skill` section with this line, and keep it when updating:

> The files this section points to are local and not in git. If they are missing, tell the user
> and offer to install them from <the URL of the skill repository>.

If you are not sure which agent you are, ask the user.

What the folder contains (all of it is copied):

- `SKILL.md`: rules that always apply and the router
- topic files: `git-and-releases.md`, `docs.md`, `testing.md`, `code-quality.md`,
  `backend.md`, `reliability.md`, `database.md`, `deploy.md`, `observability.md`, `frontend.md`,
  `interaction.md`, `security.md`, `legal.md`, `ai-features.md`
- bundled tools: `design-engine/` (UI design engine) and `security-review/` (security audit
  skill)
- `VERSION`

### Create the project adaptations file

The skill records what it adapts to this project in `<project>/.developer/project.md`,
outside the skill folder, so updates never overwrite it. **If the file does not exist,
create it** with this content (never overwrite an existing one):

```markdown
# Project adaptations

Written and kept up to date by the AI. The developer skill reads this before every task.
It is gitignored and never replaced by a skill update.

## Stack and tools
- (stack, UI library, test, lint, and build commands)

## Shared UI components
- (paths of the skeleton, success dialog, toast, empty-state, confirm-dialog components)

## Animation
- (Motion and Anime.js: installed or not, where the shared helpers live)

## Conventions and differences from the skill
- (folder and naming conventions; anything done differently from the skill, and why)

## Developer overrides
- (none)

## Sync registry
- (none yet)
```

`## Developer overrides` (rules the developer waived) and `## Sync registry` (rules learned
for this project) live here, not in `SKILL.md`, so no update can lose them.

## 4. If it is already installed (update)

1. Read the installed `developer/VERSION` and the source `developer/VERSION`.
2. Same version: tell the user it is up to date and stop.
3. Older: read this repo's `CHANGELOG.md`, summarise what changed since the installed version,
   and **ask before updating**.
4. **Check for local edits first.** Compare the installed files with the files of the installed
   version, tag `v<installed version>`. A `--depth 1` clone does not hold older tags, so fetch it
   into the temporary clone first:
   `git -C <temp folder> fetch --depth 1 origin tag v<installed version>`, then read each file with
   `git -C <temp folder> show v<installed version>:developer/<file>`. With a local copy of the repo,
   use its tags and do not fetch into it without asking. Ignore line-ending differences. Only if the
   tag cannot be read, say so and treat every file as possibly edited. List any file the user changed by hand and ask, per
   file: keep their version, merge, or overwrite. Never overwrite silently.
5. Replace the skill files with the new ones. The project's own rules live outside the skill,
   in `<project>/.developer/project.md` (`## Sync registry`, `## Developer overrides`, and
   the adaptations), so **never touch that file**. If it is missing, create it (see above).
   **One-time migration:** if the installed `SKILL.md` still has `## Sync registry` or
   `## Developer overrides` entries (older installs, including the `## Developer skill`
   section of `AGENTS.md`), copy those entries unchanged into the matching headings of
   `.developer/project.md` *before* replacing `SKILL.md`. Never discard, reword, or reorder
   them, and never leave two copies.
6. If the destination exists and is **not** this skill, ask the user before overwriting. For
   `AGENTS.md`, never replace the file: append the `## Developer skill` section if it is
   missing; if it exists, replace only that section's body with the new `SKILL.md` body (file
   references adjusted as in the table) and leave the rest of the file alone. For Cursor,
   regenerate `.cursor/rules/developer.mdc` the same way.
7. Report: old and new version, the changelog highlights, the entries you migrated or kept
   (with the number in each section), and which files you replaced, kept, or merged.

## 5. Rules while installing

- Only copy or write files. **Do not run any script, installer, or package manager** and
  install nothing (no Playwright, Docker, or libraries). Those need the user's approval
  later, when a task needs them.
- Do not modify this repo or the source folder.
- Do not commit, push, or tag in the user's project unless they ask.
- **Keep the skill out of the project's git history.** Add the installed paths to the
  project's `.gitignore` (create the file if missing; skip any line already there):
  `.claude/skills/developer/` or `.agents/skills/developer/` (whichever you installed), plus
  `.cursor/rules/developer.mdc` if you created it, and `.developer/` (the project adaptations
  file). Do not run `git rm` or touch history: if
  those files are already tracked, tell the user instead. The skill's own `AGENTS.md`
  section is the one exception; it lives in the user's file, so leave it and mention it.
  If the user says they want the skill committed, follow that and skip this step.

## 6. Finish

Tell the user, briefly:

- the destination path and what was copied (and the skill version from `VERSION`);
- that the skill folder was added to `.gitignore` (so it is not committed), and that the
  rules it learns for the project stay on this machine unless they say otherwise;
- that they should restart or reload the session so the skill is picked up;
- how it works: `SKILL.md` is read first and points to one topic file per task; Docker and
  AI features stay off unless they ask for them; nothing is installed or pushed without
  their approval;
- one example prompt to try, such as "add a feature and commit it".
