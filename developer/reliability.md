# Reliability and defensive programming

> Part of the `developer` skill. Read this file when you write or change code that takes input,
> can fail, or calls something external, and when asked to harden a project or review its
> reliability. It is stack-agnostic: use the project's own language, tools, and libraries.
> Honour the `## Developer overrides` section of `.developer/project.md` (rules the developer waived).

Expect things to go wrong and code for it.

## 1. How to apply it to a project

- **New or changed code:** apply what fits the change. A script does not need a circuit breaker.
- **Hardening or review request:** go through sections 2 and 3, report each gap with the file,
  the failure it allows, and the fix, ordered by impact. Change nothing until the developer agrees.
- Ask before adding a dependency, service, or infrastructure (`SKILL.md`, "Boundaries").

## 2. Rules defined here

**Defensive programming**
- Check preconditions at the start of a function and return or fail early.
- Handle the unexpected branch: unknown enum value, missing record, empty result, `null`.
- Do not trust data from another service, a file, a cache, or an old database row without checking it.
- Close files, connections, and locks on every path (`finally`, context managers, `defer`, `using`).

**Type checking**
- Type new code (type hints, TypeScript, or the language's equivalent) and run the project's
  checker (mypy, Pyright, `tsc`, or similar) locally and in CI.
- Don't silence it with `any`, casts, or ignore comments without a one-line reason.
- In an untyped project, offer to add checking gradually; don't convert it unasked.

**Assertions**
- Assert what must always be true if the code is correct (an impossible state, a broken invariant).
- Never use them for user input, permissions, or expected failures: some runtimes strip them
  (`python -O`). Raise a real error there.
- Assert expressions have no side effects.

**Exception handling**
- Catch only what you can handle, add context to, or translate; let the rest reach the global handler.
- Catch specific types. No bare `except:`, empty `catch`, or catch that only hides the failure.
- Keep the original cause when rethrowing.

**Redundancy, failover, and disaster recovery** (only where downtime justifies the cost)
- List the single points of failure and say which the developer is accepting.
- Define how failover is triggered, what data can be lost, and how to fail back; rehearse it.
- A disaster recovery plan covers restoring the whole service (data, config, secrets,
  infrastructure), not only the database, and lives in the runbook.

**Code review**
- Before reporting work as done, review your own diff for correctness, edge cases, failure
  paths, security, and leftovers.
- For risky changes (auth, payments, data, migrations), recommend that another person reviews
  it; don't request a reviewer or post comments unless asked.

**Linting and static analysis**
- Run the project's linter and analysers, and fix findings at the cause.
- If there is none, offer the stack's usual linter and static analyser and add them to CI
  once approved.

## 3. Covered elsewhere (read there; don't restate here)

| Technique | Where |
|---|---|
| Input validation and sanitization | `backend.md` §3; `SKILL.md` "Security and reliability" |
| Database constraints | `database.md` §1 |
| Custom exceptions, one global error handler (for example Flask's `@app.errorhandler`) | `backend.md` §3 |
| Clear error responses without internal details | `backend.md` §2; `frontend.md` "System states and pages" |
| Retries with backoff, timeouts, circuit breakers, fallbacks, graceful degradation | `backend.md` §3 |
| Backups and restore tests | `database.md` §5 |
| Transactions, rollbacks, concurrency control | `database.md` §4 |
| Idempotency | `backend.md` §2 and §5 |
| Rate limiting | `backend.md` §9 |
| Authentication, authorization, security | `backend.md` §4; `security.md` |
| Logging, metrics, alerting, tracing, health checks, incidents | `observability.md` |
| Debugging and root cause analysis | `SKILL.md` "Debugging"; `testing.md` §6 |
| Testing: unit, integration, end-to-end, load, security | `testing.md` §2 |
| CI/CD | `git-and-releases.md` |
| Safe deployment and rollback | `deploy.md` §4 |

## 4. Sync rules to record

- When a new external call or dependency is added → also give it a timeout, error handling,
  and a fallback or a stated reason for none.
- When a new enum value, status, or type variant is added → also update every branch that
  handles it.
