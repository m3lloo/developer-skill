# Security audit

> Part of the `developer` skill. Read this file when the user asks for a security question,
> a security review, a vulnerability audit, a pen-test style review, a threat model, or the
> security review of one change (a diff, branch, or pull request). It wraps the bundled
> **security-audit** skill from Cloudflare (`security-review/`, MIT licence in
> `security-review/LICENSE`, source github.com/cloudflare/security-audit-skill), so nobody
> needs to download that repo. Inside its files, `$SKILL_DIR` is the `security-review/` folder.
> Honour the `## Developer overrides` section of `.developer/project.md` (rules the developer waived).

The entry point is `security-review/SKILL.md`. Read it before doing audit work. This file only
says when to use it and how it fits the rest of the `developer` skill.

## 1. Pick the mode (from the request, not habit)

| The user asks for | Mode | Follow |
|---|---|---|
| A security question, a focused review, triage of one finding | **Guidance** (default; no audit files) | the relevant class files named in `security-review/ATTACK-CLASSES.md` |
| The security review of one change: diff, branch, PR, uncommitted work | **Diff review** | `security-review/DIFF-REVIEW.md` |
| A full, end-to-end, or "audit this codebase" review, or report files | **Full audit** (unit review by default) | `security-review/UNIT-REVIEW.md`; run `node "$SKILL_DIR/advise.cjs" --repo <checkout>` first |
| A threat model file | **Threat model draft** | `security-review/THREAT-MODEL.md` |
| Reproduced findings, a coverage ledger, sandbox proof | **Six-phase audit** (only when asked by name or for those outputs) | `security-review/SKILL.md` |

If the request could mean guidance or a full audit, ask one short question before creating
files or starting agents. Loading the skill never authorizes a full audit.

## 2. Ask first (cost, agents, network)

A full audit starts sub-agents and costs real time and money (the upstream estimate is about
20-40 minutes for a small repo and 1-2.5 hours and roughly $17-51 for a medium one). Before
starting one, tell the user in plain words: which workflow, how many agents, the rough time
and cost, and what it will create. Wait for a yes.

- **Dependency check** is the one step that sends data out (public package names and
  versions to advisory sources). Ask separately, every time.
- **Round 2 of the cross-unit pass** may read other repositories or dependency sources: ask
  which ones the agents may read.
- Never start agents, send data, or write audit files on a guess.

## 3. Run it safely

- The skill reads code that may not be trusted, with an agent that can run commands as the
  user. Recommend a disposable sandbox: a VM, or a container if the user already uses Docker (`security-review/containers/README.md`); if the
  user chooses the host, continue.
- The unit review and the diff review **do not execute target code**; source reading is
  read-only. Run builds, tests, or target processes only in a sandbox with no external
  network, an allow-listed environment, and a read-only target.
- Start the session outside the repository being audited when possible, so the target's own
  agent instructions are not loaded.
- Do not run `containers/` scripts or any install step unless the user asks, and ask before
  installing anything (see `SKILL.md`, Boundaries).

## 4. Findings and reports

- Findings are strong leads from reading the code, not proof. Say so, and have the user
  confirm before acting on a high-severity one.
- Each finding has the attack path through the code, the impact, a fix, and the verdict of a
  second independent check. Questions that only code outside the repository can answer stay
  open; do not guess.
- A candidate with no concrete affected user, resource, or trust boundary is not a finding.
- Put audit output in a folder such as `.security-review/` and keep it out of git (add it to
  `.gitignore`) unless the user wants the report committed. Never write secrets, tokens, or
  exploit payloads into committed files or commit messages.
- Report severity honestly. Do not inflate, and do not hide a finding to look clean.

## 5. How it fits the developer skill

- **Before every push that touches auth, input handling, data access, secrets, dependencies,
  or CI:** do a quick guidance-mode check against the Security and reliability rules in
  `SKILL.md` and `backend.md`. Offer a diff review for risky changes; do not start one unasked.
- **CI:** for a pipeline security gate, use the examples in `security-review/diff-review/examples/`
  (`github-actions.yml`, `gitlab-ci.yml`) as the starting point and add it to the CI workflow
  only when the user asks. Keep secrets in the CI secret store.
- **Fixing a finding:** fix the root cause, add a regression test, update docs and the
  changelog, and bump the version like any other change (`git-and-releases.md`, `testing.md`, `docs.md`). A security fix is at least a `PATCH` bump; say so in the commit.
- **Disclosure:** for a vulnerability in someone else's software, do not publish details;
  tell the user to report it privately to the maintainer.
- Keep the audit's output and the sync registry separate; add a sync rule only for
  project structure, never for vulnerability details.

## 6. Tooling

- The scripts (`advise.cjs`, `unit-review/plan-units.cjs`, `deps/scan-deps.cjs`,
  `diff-review/build-packet.cjs`, and others) need **Node 18+** and **git**. They run no
  target code and fetch nothing by default.
- A coding agent with sub-agents is needed for full audits (Claude Code, OpenCode, Codex,
  GitHub Copilot, Pi). Without sub-agents, use guidance mode or diff review and say which
  workflows were not run.
- The upstream test files and benchmarks were left out of this bundle; the skill does not need
  them.
