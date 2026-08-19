# MyTo_DoApp_with_Playwright

End-to-end UI test automation for the [React TodoMVC](https://todomvc.com/examples/react/dist/) application, built with **Playwright** and **TypeScript**.

![Playwright Tests](https://github.com/MWKushan/MyTo_DoApp_with_Playwright/actions/workflows/playwright.yml/badge.svg)

---

## Tech Stack

| Tool | Version |
|---|---|
| [Playwright](https://playwright.dev/) | ^1.61.1 |
| TypeScript | ^6.0.3 |
| Node.js | 20+ |

---

## Project Structure

```
├── .github/workflows/
│   └── playwright.yml        # GitHub Actions CI pipeline
├── pages/
│   └── TodoPage.ts           # Page Object Model — selectors + actions
├── tests/
│   ├── fixtures/
│   │   └── todo.fixture.ts   # Typed Playwright fixtures (pre-configured app states)
│   └── specs/
│       ├── todo-add.spec.ts
│       ├── todo-complete.spec.ts
│       ├── todo-edit.spec.ts
│       ├── todo-delete.spec.ts
│       ├── todo-filter.spec.ts
│       ├── todo-clear.spec.ts
│       └── todo-persistence.spec.ts
├── test-data/
│   └── testData.ts           # Typed test data constants
├── utils/
│   └── helpers.ts            # Shared utility functions
├── playwright.config.ts      # Playwright configuration
└── tsconfig.json             # TypeScript configuration
```

---

## Architecture

The framework uses the **Page Object Model (POM)** pattern:

```
tests/specs/       ← Test specs — declarative, no selectors
      │
tests/fixtures/    ← Typed fixtures — pre-configured app states
      │
pages/             ← Page Object — selectors + reusable actions
      │
test-data/         ← Typed TypeScript constants (no external dependencies)
```

### Fixtures

Three pre-configured fixtures are available in every spec:

| Fixture | App state |
|---|---|
| `todoPage` | Fresh page, no todos |
| `todoPageWithItems` | Pre-populated with all `TODO_ITEMS` |
| `todoPageWithMixedItems` | 3 items added, first one completed |

---

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Install Playwright browser
```bash
npx playwright install chromium
```

### 3. Run all tests
```bash
npm test
```

---

## Available Commands

| Command | Description |
|---|---|
| `npm test` | Run all tests headless |
| `npm run test:headed` | Run with a visible browser |
| `npm run test:ui` | Open interactive Playwright UI runner |
| `npm run test:debug` | Step-through debugging (Playwright Inspector) |
| `npm run report` | Open the last HTML report |
| `npm run typecheck` | TypeScript type-check only (no run) |

### Run a single feature
```bash
npm run test:add
npm run test:complete
npm run test:edit
npm run test:delete
npm run test:filter
npm run test:clear
npm run test:persistence
```

### Run a single spec directly
```bash
npx playwright test tests/specs/todo-add.spec.ts --reporter=list
```

---

## Test Coverage

| Feature | Spec file |
|---|---|
| Add todos | `todo-add.spec.ts` |
| Complete todos | `todo-complete.spec.ts` |
| Edit todos | `todo-edit.spec.ts` |
| Delete todos | `todo-delete.spec.ts` |
| Filter todos | `todo-filter.spec.ts` |
| Clear completed | `todo-clear.spec.ts` |
| Persistence & routing | `todo-persistence.spec.ts` |

---

## CI/CD

GitHub Actions automatically runs the full test suite on every push and pull request to `main`:

1. TypeScript type-check
2. Install Chromium
3. Run all Playwright tests
4. Upload HTML report as artifact

See [`.github/workflows/playwright.yml`](.github/workflows/playwright.yml) for the full pipeline configuration.

---

## Configuration

Key settings in [`playwright.config.ts`](playwright.config.ts):

| Setting | Value |
|---|---|
| Base URL | `https://todomvc.com` |
| Browser | Chromium (Firefox, WebKit, Mobile ready) |
| Retries | 0 local / 2 on CI |
| Screenshots | On failure only |
| Video | Retained on failure |
| Trace | Retained on failure |
| Reporters | List + HTML + JUnit |
