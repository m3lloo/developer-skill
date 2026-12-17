# Security policy

## Reporting a vulnerability

Please report security problems **privately**. Use GitHub's "Report a vulnerability" button
on the repository's Security tab (private security advisories). Do not open a public issue
for a vulnerability.

Include what you found, where (file and line), how to reproduce it, and the impact. We aim to
acknowledge a report within 7 days and to agree on a fix and disclosure timeline with you.

## Scope

In scope: the Markdown instructions, the scripts in `scripts/`, the workflows in `.github/`,
and our changes to the bundled tools. Examples: an instruction that could make an AI agent
run something unsafe, leak secrets, or act without the user's approval; a script that
executes untrusted input.

Out of scope: vulnerabilities in the bundled third-party tools themselves
(`developer/design-engine/`, `developer/security-review/`). Report those upstream; see
[THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) for the sources.

## Supported versions

Only the latest release receives fixes.

## Safe use

The skill makes an AI agent more careful, but it is not a guarantee. Review what the agent
does, run security audits in a disposable sandbox, and never give an agent secrets it does
not need.
