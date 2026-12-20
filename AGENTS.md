# AGENTS.md

## Project Overview
Playwright 1.66 + TypeScript (ESM) E2E suite for the tool-shop web app (`BASE_URL`) and its REST API (`API_BASE_URL`). Page Object Model + layered fixtures; faker for test data; `testIdAttribute` is `data-test`.

## Quick Start
- Install: `make setup` (needs `.env` with `BASE_URL`, `API_BASE_URL`, `customerUsername`, `customerPassword`)
- Test: `make test` · one area: `make test-auth`, `make test-search` · extra flags: `make test ARGS="--headed"`
- Lint: `make lint` (ESLint + eslint-plugin-playwright + tsc) · auto-fix: `make lint-fix`
- Full verification: `make check` (lint + all tests) — ask the user before running it; see Verification for what each change needs
- Run `make` alone to list all targets

## Hard Constraints
- Specs import `{ test, expect }` only from `lib/fixtures/setup.fixtures.ts`.
- No selectors in specs: locator names go in `lib/locators/<page>.loc.ts`, locators are `readonly` properties on the page class, assigned in its constructor after `super(page)` (not in field initializers), and new pages are registered in `lib/fixtures/pages.ts`.
- Use Playwright's own locator methods: prefer `page.getByTestId` (`data-test`) and `page.getByRole`; no CSS/XPath selectors. Don't add wrappers for them to `BasePage`.
- Test data comes from `generateUserData(overrides)`; convert to API shape with `apiUserData`. UI types are camelCase (`lib/interfaces`), API types are snake_case (`lib/types`).
- Set state up through the API (`authSetup`, `registerNewUser`); only drive login/registration through the UI when that flow is what's being tested.
- New API helpers wrap the `api` fixture in `lib/fixtures/api.ts`; reusable flows go in `lib/fixtures/helpers.ts`.
- Sync on the network with `waitForResponse({ url, method, status })`, started before the action. No `waitForTimeout`.
- Credentials only from env vars; never commit `.env` or hard-code users.
- Test titles describe intent: `"Happy Path - …"` / `"Negative Path - …"`.
- No `.only`; `make lint` must report 0 errors.

## Work Rules
- One feature at a time. A feature is one item from `PROGRESS.md` → To do (e.g. one spec area like cart, or one fix like the `MyAccountPage` locators), together with the page objects, locators, fixtures, and data it needs.
- Don't start the next feature until the current one passes end-to-end verification:
  1. its own specs pass (`make test ARGS="tests/<area>"` or `make test-<area>`), ideally run more than once to rule out flakiness;
  2. the checks for that kind of change pass (see Verification);
  3. `PROGRESS.md` is updated (moved to Done, or the reason it's blocked).
- Stay in scope: don't refactor, rename, or "fix while I'm here" code that belongs to another feature (other specs, page objects, or `PROGRESS.md` items). Note it in `PROGRESS.md` → To do instead.
- Shared code (`lib/fixtures`, `BasePage`, `lib/interfaces`, `lib/types`) changes only as much as the current feature needs, and must not break other specs.

## Verification
Run only what the change needs:

| Change | Run |
|---|---|
| Docs only | Nothing |
| One spec, or a page object/locator only it uses | `make lint` + that area's tests |
| Shared code (`lib/fixtures`, `BasePage`, `lib/interfaces`, `lib/types`), `playwright.config.ts`, dependencies, Node | `make lint` + the affected areas' tests, then ask about a full run |

- Never run the full suite (`make check`, or `make test` without a path) without asking the user first. Say why it's worth running and wait for a yes.
- If the user declines, finish with the smaller checks and report that the full suite was not run.
- Passing means lint has 0 errors and tests are green except the known failures below.

## Known State
- 4 registration tests already fail on `main` (Required Fields, Password Policy, Phone, Duplicate Email) — see `PROGRESS.md`.

## Topic Docs
- Architecture Map (`lib/ARCHITECTURE.md`) — Required reading before adding pages, fixtures, or specs
- Progress (`PROGRESS.md`) — Current state and to-do; update it when you finish a task
- Playwright CLI skill (`.claude/skills/playwright-cli/`) — Exploring the app and generating tests
- Trace analyst agent (`playwright-trace-analyst`) — Reading `trace.zip` from failed runs
