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

If you are not sure which agent you are, ask the user.

What the folder contains (all of it is copied):

- `SKILL.md`: rules that always apply, the router, and the **Sync registry** the skill edits
- topic files: `git-and-releases.md`, `docs.md`, `testing.md`, `code-quality.md`,
  `backend.md`, `database.md`, `deploy.md`, `observability.md`, `frontend.md`,
  `interaction.md`, `security.md`, `legal.md`, `ai-features.md`
- bundled tools: `design-engine/` (UI design engine) and `security-review/` (security audit
  skill)
- `VERSION`

## 4. If it is already installed (update)

1. Read the installed `developer/VERSION` and the source `developer/VERSION`.
2. Same version: tell the user it is up to date and stop.
3. Older: tell the user what changed (read this repo's `CHANGELOG.md`) and ask before
   updating. To update, replace every file **except** the installed `SKILL.md`'s
   `## Sync registry` section, which holds rules learned for that project. Copy the new
   `SKILL.md`, then put the user's existing registry entries back under the new
   `## Sync registry` heading. Never discard their entries.
4. If the destination exists and is **not** this skill, ask the user before overwriting.
   For `AGENTS.md`, never replace the file; only append, and skip if a
   `## Developer skill` section already exists.

## 5. Rules while installing

- Only copy or write files. **Do not run any script, installer, or package manager** and
  install nothing (no Playwright, Docker, or libraries). Those need the user's approval
  later, when a task needs them.
- Do not modify this repo or the source folder.
- Do not commit, push, or tag in the user's project unless they ask.
- The user may want the installed files kept out of version control or committed; ask once
  if the project is a git repository, and follow the answer.

## 6. Finish

Tell the user, briefly:

- the destination path and what was copied (and the skill version from `VERSION`);
- that they should restart or reload the session so the skill is picked up;
- how it works: `SKILL.md` is read first and points to one topic file per task; Docker and
  AI features stay off unless they ask for them; nothing is installed or pushed without
  their approval;
- one example prompt to try, such as "add a feature and commit it".
