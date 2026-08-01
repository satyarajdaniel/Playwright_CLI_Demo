# Playwright CLI + Copilot Chat Workflow

This repository is set up for a Playwright CLI-first workflow using GitHub Copilot Chat. The goal is to reduce token usage compared with heavier MCP-based flows while still generating and debugging Playwright tests efficiently.

## Why this setup

- Playwright CLI is lightweight and can reduce token usage significantly.
- It works especially well with Claude Code-style agent workflows.
- The workflow here is split into three roles:
  - Planner: explore the app and produce a test plan
  - Generator: create page objects and the first test
  - Healer: diagnose and fix failing tests

## Prerequisites

Before starting, make sure you have:

- Node.js 18+
- npm
- Git
- A terminal such as PowerShell, Bash, or Command Prompt
- Optional: VS Code with GitHub Copilot Chat

## Installation

Run the following commands from the project root:

```bash
npm install -g @playwright/cli@latest
playwright-cli install-browser
npm init -y
npm install -D @playwright/test
playwright-cli install --skills
```

## Project Context

This workspace is a Playwright demo for SauceDemo with the following structure:

```text
src/
  fixtures/
  pages/
  utils/
tests/
  auth/
  data/
specs/
```

## Core Playwright CLI Commands

```bash
npx playwright test
npx playwright test --headed
npx playwright test tests/auth/standard-login.spec.js
npx playwright test --grep "@smoke"
npx playwright show-report
npx playwright codegen https://www.saucedemo.com
```

## Copilot Chat Prompts

Use these prompts directly in GitHub Copilot Chat.

### A) Planner Agent

```text
@workspace Read .claude/skills/playwright-cli/SKILL.md and understand how to use playwright-cli.

Act as the Planner from the playwright-cli test-generation skill.

Explore https://www.saucedemo.com using playwright-cli.

Cover the login flow with these scenarios:
- standard_user (successful login → inventory page)
- locked_out_user (should show error)
- Empty username submission
- Empty password submission
- Invalid credentials (username: foo, password: bar)

Password for valid users: secret_sauce

Rules:
- Read-only exploration — do NOT submit forms with real data beyond what's needed
- Do NOT write any test code
- Save the plan as a numbered Markdown file at specs/saucedemo-login.md
- Use two-part scenario numbers (1.1, 1.2, ...)
- Each scenario must have: preconditions, steps, expected assertions

Approach:
1. Use playwright-cli open with --headed so I can see the browser
2. Take snapshots to identify elements
3. Walk each scenario, noting what happens
4. Consolidate into the plan file
```

### B) Generator Agent

```text
Use scenario 1 from specs/saucedemo-login.md.

Context:
- App under test: https://www.saucedemo.com
- Credentials: load from tests/data/users.json (users.standard)
- LoginPage does not exist yet — create it at src/pages/LoginPage.js
- InventoryPage does not exist yet — create it at src/pages/InventoryPage.js

Rules:
- Import test from src/fixtures/base.ts, NOT from @playwright/test
- Both page objects must extend BasePage
- Locators: getByRole > getByLabel > getByTestId. No CSS, no XPath.
- No page.waitForTimeout
- Tag the test with @smoke @critical

Task:
1. Create the two page objects
2. Generate the test at tests/auth/standard-login.spec.js
3. Run the test and confirm it passes
4. Report the result
```

### C) Healer Agent

```text
The test at tests/auth/standard-login.spec.js is failing.

Diagnose and fix following your rules:

1. Run the test to reproduce the failure
2. Read the error output carefully
3. Open the app in a live browser to inspect the actual DOM
4. Determine root cause
5. Apply the minimum-viable fix
6. Preserve assertion intent — do NOT weaken any assertion
7. Do NOT add waitForTimeout
8. Do NOT skip the test
9. Re-run twice to confirm stability
10. Produce a final report explaining what you did and why
```

## Recommended Workflow

1. Use the Planner prompt to document the scenarios.
2. Use the Generator prompt to create the first login test.
3. Use the Healer prompt when a test fails.
4. Keep the plan file in specs/ and the test files in tests/.

## Notes

- This README is intentionally focused on the CLI-driven workflow you described.
- For this repo, the main goal is to turn browser exploration into structured Playwright tests with minimal overhead.
