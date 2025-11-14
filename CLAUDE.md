# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Playwright test automation project with integrated AI agents for test generation, healing, and planning. The project uses TypeScript and is configured to run tests on Chrome/Chromium only. It leverages Playwright's MCP (Model Context Protocol) server to enable automated test creation, debugging, and maintenance through specialized Claude Code agents.

## Commands

### Running Tests

```bash
# Run all tests
npx playwright test

# Run tests in a specific file
npx playwright test tests/example.spec.ts

# Run tests in headed mode (with browser UI)
npx playwright test --headed

# Run tests on Chrome (default and only configured browser)
npx playwright test --project=chromium

# Run a single test by name
npx playwright test -g "has title"

# Run tests in debug mode
npx playwright test --debug
```

### Viewing Reports

```bash
# Open the HTML test report
npx playwright show-report

# View trace for failed tests
npx playwright show-trace
```

### Code Generation & Test Maintenance

```bash
# Generate tests using Playwright codegen
npx playwright codegen <url>

# Update Playwright browsers
npx playwright install

# Initialize Playwright agents (already done in this project)
npx playwright init-agents --loop=claude
```

### Playwright Agents

This project has three specialized AI agents configured in `.claude/agents/`:

**Test Generator Agent** (`playwright-test-generator`)
- Creates automated browser tests using Playwright
- Interactive test generation through browser automation
- Use for: Creating new test scenarios, automating user flows, building comprehensive test suites

**Test Healer Agent** (`playwright-test-healer`)
- Debugs and fixes failing Playwright tests
- Systematically identifies root causes of test failures
- Use for: Fixing broken tests after application changes, debugging flaky tests, updating selectors

**Test Planner Agent** (`playwright-test-planner`)
- Creates comprehensive test plans by exploring web applications
- Maps user journeys and identifies test scenarios
- Use for: Planning test coverage, documenting test scenarios, exploring new features

To invoke agents, use the Task tool with the agent name or interact with them through Claude Code's agent system.

## Architecture

### Project Structure

- **Test Directory**: `tests/` - All test specifications are located here
  - `seed.spec.ts` - Template/seed test file for new test generation
  - `example.spec.ts` - Example tests demonstrating basic Playwright patterns
- **Configuration Files**:
  - `playwright.config.ts` - Playwright test runner configuration
  - `.mcp.json` - MCP server configuration for Playwright test tools
- **Agent Definitions**: `.claude/agents/` - Contains three specialized agent configurations
  - `playwright-test-generator.md` - Test generation agent
  - `playwright-test-healer.md` - Test debugging and fixing agent
  - `playwright-test-planner.md` - Test planning and exploration agent
- **Test Files**: All tests use `.spec.ts` extension and follow Playwright's test structure

### Playwright Configuration

The project is configured with:

- **Parallel Execution**: Tests run fully parallel by default (configured via `fullyParallel: true`)
- **Browser Projects**: Configured to run tests on Chromium only (Firefox and WebKit are disabled)
- **Retries**: 2 retries on CI, 0 locally (helps with flaky tests in CI environments)
- **Workers**: Single worker on CI for stability, unlimited locally for speed
- **Reporter**: HTML reporter generates visual test reports in `playwright-report/`
- **Tracing**: Enabled on first retry (`trace: 'on-first-retry'`) for debugging failed tests
- **Test Results**: Stored in `test-results/` directory

### MCP Integration

The project uses Playwright's MCP (Model Context Protocol) server to provide specialized tools for test automation:

- **Browser Control Tools**: Navigate, click, type, drag, hover, select, file upload, handle dialogs
- **Verification Tools**: Verify element visibility, text content, values, and lists
- **Generator Tools**: Setup page, read logs, write tests programmatically
- **Healer Tools**: Debug tests, run tests, capture snapshots, analyze network requests and console messages
- **Planner Tools**: Explore pages, take screenshots, navigate flows

The MCP server is configured in `.mcp.json` and runs via `npx playwright run-test-mcp-server`.

### Agent Workflows

**Generator Agent Workflow:**
1. Obtain test plan with steps and verification specs
2. Setup page using `generator_setup_page`
3. Execute each step using Playwright tools with step description as intent
4. Retrieve generator log via `generator_read_log`
5. Write test file using `generator_write_test` (single test per file, includes step comments, follows best practices)

**Healer Agent Workflow:**
1. Run tests to identify failures using `test_run`
2. Debug each failing test with `test_debug`
3. Investigate errors using snapshots, selectors, network, and console analysis
4. Determine root cause (changed selectors, timing issues, data dependencies, app changes)
5. Edit test code to fix issues (update selectors, fix assertions, improve reliability)
6. Restart test to verify fix
7. Iterate until test passes or mark as `test.fixme()` if unfixable

**Planner Agent Workflow:**
1. Setup page using `planner_setup_page`
2. Explore interface by navigating and interacting with elements
3. Map user journeys and identify critical paths
4. Design comprehensive scenarios (happy path, edge cases, error handling)
5. Create markdown documentation with executive summary, numbered steps, expected results

### Writing Tests

Tests follow Playwright's standard structure with test.describe blocks for grouping:

```typescript
import { test, expect } from '@playwright/test';

test.describe('Feature Name', () => {
  test('test scenario description', async ({ page }) => {
    // Step 1: Navigate to page
    await page.goto('url');

    // Step 2: Interact with elements
    await page.getByRole('link', { name: 'Text' }).click();

    // Step 3: Verify expected outcome
    await expect(page).toHaveTitle(/Expected Title/);
  });
});
```

Key patterns and best practices:
- **Selectors**: Prefer role-based selectors for accessibility and resilience: `page.getByRole('button', { name: 'Submit' })`
- **Comments**: Include step comments before each action describing the intent
- **Auto-waiting**: Playwright automatically waits for elements to be actionable
- **Regular Expressions**: Use regex for dynamic data in locators to improve test resilience
- **Test Organization**: Group related tests using `test.describe()` blocks
- **Seed Tests**: Reference seed test files when scenarios share setup (e.g., `// seed: tests/seed.spec.ts`)
- **Avoid Deprecated APIs**: Don't use `networkidle`, `waitForTimeout`, or other discouraged patterns

## Resources from presentation "From Hours to Minutes: Accelerating Test Automation with AI"
- VS Code: https://code.visualstudio.com/download
- Node.js: https://nodejs.org/en/download
- Claude Code: https://github.com/anthropics/claude-code
- Playwright MCP: https://github.com/microsoft/playwright-mcp
- Playwright Test Agents: https://playwright.dev/docs/test-agents
- QA Practice Website: https://www.qa-practice.com/

## Personal GitHub Repos
- https://github.com/orgs/TheTestNestMx/repositories
