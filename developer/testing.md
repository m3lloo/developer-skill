# Testing and a green workflow

> Part of the `developer` skill. Read this file when you add or change a feature, fix a
> bug, touch CI, or see a failing test. Tests are part of the change, just like docs. No
> feature or fix is done without them.
> Honour the `## Developer overrides` section of `.developer/project.md` (rules the developer waived).

## 1. Rules that always apply

- **New feature:** add tests for it (happy path, edge cases, failure cases).
- **Changed behavior:** update the existing tests that cover it. Never leave a test that
  asserts the old behavior.
- **Bug fix:** add a regression test that fails before the fix and passes after. Prove it:
  write the test first and see it fail, then fix and see it pass. If the fix came first, undo
  only your own fix by hand, see the test fail, and put it back. Don't use `git stash` or
  `git checkout` for this: they can sweep up the developer's unfinished work.
- **Removed feature:** delete its tests, fixtures, and mocks.
- Update test data, fixtures, snapshots, and mocks when models or APIs change.
- Follow the project's test framework and layout. Don't introduce a second one.
- Before a push run what the project has: the tests (the affected subset is fine while
  working; the full suite and the checks CI runs before the push), linter, type checker, and
  build. If one doesn't exist, say so instead of skipping silently. Fix
  failures at the root; never skip, delete, or loosen a test just to make it pass.
- Keep the CI workflow in sync with the project: when you add a new tool, test type (unit,
  integration, e2e), env var, service, or build step, update the workflow files too
  (`.github/workflows/`), so CI runs it and stays green.
- If CI fails, read the logs, fix the cause, and say what failed and why. A push that breaks
  the workflow is not done.
- Flaky tests are bugs: fix or quarantine them with a note to the user, don't ignore them.

## 2. What to test, at which level

Use a pyramid: many fast tests at the bottom, few slow ones at the top.

| Level | Tests | Notes |
|---|---|---|
| **Unit** (most) | Pure logic, validation, calculations, helpers, state machines | Milliseconds, no network or disk; mock only true boundaries |
| **Integration** | Routes plus the real database, queues, cache, and your own services together | Use a test database or containers; reset state per test |
| **Contract** | The shape of an API or event between services or with the frontend | Keep schemas (OpenAPI/JSON Schema) as the source of truth |
| **End-to-end** (few) | The critical user journeys: sign up, log in, the main task, checkout | Playwright; run on every push; keep to a small, stable set |
| **Non-functional** (as needed) | Accessibility (axe), security checks, performance and load, visual regression | Add when the product needs them |

Also test the states people forget: empty, loading, error, offline, 404, permission denied,
very long text, many items, slow network, and a phone-sized viewport.

## 3. How to write good tests

- Test behavior and outcomes, not implementation details. A refactor should not break tests.
- One reason to fail per test. Name tests by what they prove (`rejects expired tokens`).
- Arrange, act, assert. Keep the setup small; use factories or builders for test data, not
  copied JSON blobs.
- Be deterministic: control time, randomness, IDs, and network (fake clock, seeded random,
  recorded or stubbed HTTP). No sleeping; wait for a condition.
- Keep tests independent and order-free; each cleans up after itself.
- Mock at the edges (HTTP, payment, email, clock), not your own internals. Prefer a real
  database for data-access tests over mocks.
- Snapshots only for small, stable output, and review every snapshot change.
- Never test with real user data or real third-party accounts; use fixtures and sandboxes.
- Keep the suite fast: if it is slow, parallelise or move slow tests to a separate job.

## 4. End-to-end and responsive tests

- Use the project's e2e tool; Playwright is the default for web (`ask before installing`).
- Run the critical journeys on a desktop viewport and at least one phone viewport
  (for example 390x844) and test touch behavior where it matters.
- Use stable selectors (roles, labels, `data-testid`), not CSS classes or text that changes.
- Retry only the browser step that is flaky, never the whole assertion; fix the cause.
- Save traces, screenshots, and videos on failure as CI artifacts.

## 5. Coverage and quality gates

- Coverage is a signal, not a goal. Aim for strong coverage of changed code and critical
  paths (a sensible floor is 80% on new code) rather than chasing a project-wide number.
- Fail CI on lint errors, type errors, failing tests, and a broken build. Add a dependency
  and secret scan when the project has the tooling.
- Mutation testing and property-based tests are good for core logic; add them when asked or
  when bugs keep slipping through.

## 6. Debugging a failing test or CI run

1. Reproduce locally with the same command CI runs.
2. Read the first failure, not the last; fix one thing at a time.
3. Decide whether the test, the code, or the environment is wrong. Never weaken a test to
   hide a real bug.
4. After the fix, rerun the whole suite, then say what failed and why.

## 7. Sync rules to record

- When an API, model, or event shape changes → also update contract tests, fixtures, factories,
  mocks, snapshots, and OpenAPI docs.
- When a user journey or screen changes → also update the e2e tests and their selectors.
- When a new env var, service, or tool is added → also update the CI workflow and `.env.example`.
