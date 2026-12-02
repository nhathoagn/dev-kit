# Toàn Bộ Skills (461 files)

Danh sách đầy đủ 100% file `SKILL.md` trên toàn bộ 15 repo.

## appsmith (3)

### `.agents/skills/diagnose-pw-failure/SKILL.md` (143 dòng)
- **name:** diagnose-pw-failure
- **description:** >-
- **Các mục chính:** `# Diagnose Playwright Failure as Product Bug` | `## When to Use`
- **Tóm tắt:** Use this skill when: - A spec has been fixed 2-3 times and the same assertion keeps failing with the same received value - The spec's selectors and waits are correct but the app renders wrong content - The server returns unexpected status codes (500, 403) o...

### `.agents/skills/fix-pw-spec/SKILL.md` (132 dòng)
- **name:** fix-pw-spec
- **description:** >-
- **Các mục chính:** `# Fix Failing Playwright Spec` | `## When to Use`
- **Tóm tắt:** This skill fixes **test code bugs** — not product bugs. Use it when: - A spec you wrote (or someone else wrote) fails due to selectors, waits, or assertion logic - The product behavior is correct but the test doesn't match it - Playwright reports timeouts,...

### `.agents/skills/write-and-verify-pw-test/SKILL.md` (262 dòng)
- **name:** write-and-verify-pw-test
- **description:** >-
- **Các mục chính:** `# Write & Verify Playwright Test` | `## Prerequisites`
- **Tóm tắt:** Before starting, ensure Chromium is available:

## backstage (9)

### `.agents/skills/add-connection-type/SKILL.md` (125 dòng)
- **name:** add-connection-type
- **description:** Add or evolve a built-in Backstage connection type with provider-specific credentials, URL handling, tests and configuration/consumption guides. Use for contributions to packages/connections in the Backstage monorepo, not app configuration or external type registration.
- **Các mục chính:** `# Add a connection type`
- **Tóm tắt:** Start with the contribution guide (`../../../docs/backend-system/core-services/connections/05-creating-a-connection-type.md`) and the checked-out APIs in connections (`../../../packages/connections/src`). Keep the definition small enough for multiple plugins...

### `.agents/skills/backend-plugin-development/SKILL.md` (22 dòng)
- **name:** backend-plugin-development
- **description:** Reference for developing Backstage backend plugins and modules on the new backend system. Use this skill when writing or changing tests for a backend plugin, module, service, or router, including mocking core services and credentials and testing against real databases, caches, the filesystem, or remote services.
- **Các mục chính:** `# Backend Plugin Development`
- **Tóm tắt:** This skill collects the checks and traps that matter when working on a backend plugin or module built with `@backstage/backend-plugin-api`.

### `.agents/skills/backstage-release-notes/SKILL.md` (180 dòng)
- **name:** backstage-release-notes
- **description:** Generate release notes for a new Backstage version from changesets. Use when writing or drafting release notes, or when preparing a Backstage release.
- **Các mục chính:** `# Backstage Release Notes`
- **Tóm tắt:** Create release notes for a Backstage release from changeset files.

### `.agents/skills/catalog-db-performance/SKILL.md` (83 dòng)
- **name:** catalog-db-performance
- **description:** Run the catalog query performance battery against a database replica and compare to the previous baseline. Use when making changes to catalog database queries, indexes, or schema.
- **Các mục chính:** `# Catalog Database Performance Battery`
- **Tóm tắt:** Run the query performance battery defined in `plugins/catalog-backend/src/tests/performance/query-battery/queries.md` and compare the results to the baseline in `plugins/catalog-backend/src/tests/performance/query-battery/baseline.md` and the full represent...

### `.agents/skills/frontend-plugin-development/SKILL.md` (44 dòng)
- **name:** frontend-plugin-development
- **description:** Reference for building, wiring, running, and testing Backstage frontend plugins on the new frontend system. Use this skill when writing or changing a plugin built with `createFrontendPlugin`, adding entity page content, setting up a plugin's dev app or tests, wiring a plugin into an app, or debugging why a plugin, page, tab, API, or feature flag does not show up or fails at startup.
- **Các mục chính:** `# Frontend Plugin Development`
- **Tóm tắt:** This skill collects the checks and traps that matter when working on a plugin built with `createFrontendPlugin` from `@backstage/frontend-plugin-api`. Most of these fail silently or only at runtime, so `yarn tsc` and `yarn lint` will not catch them.

### `.agents/skills/mui-to-bui-migration/SKILL.md` (122 dòng)
- **name:** mui-to-bui-migration
- **description:** Migrate Material-UI (MUI) to Backstage UI (BUI) with a codemod or standalone guidance. Use this skill when migrating MUI components and styles, running `@backstage/mui4-to-bui-migration-recipe`, or resolving `TODO(backstage-codemod)` comments after a BUI migration.
- **Các mục chính:** `# MUI to BUI migration`
- **Tóm tắt:** Support two paths through the migration: run the published _recipe_ (`@backstage/mui4-to-bui-migration-recipe`) and finish its leftovers, or migrate directly using the standalone guidance. Both paths include verification.

### `.agents/skills/new-frontend-system-migration/SKILL.md` (68 dòng)
- **name:** new-frontend-system-migration
- **description:** Migrate a Backstage app, its frontend plugins, or both from the old frontend system to the new one. Use this skill when moving an app to the new `createApp`, adding new frontend system support to a plugin while keeping the old system working, or moving a plugin to the new frontend system entirely.
- **Các mục chính:** `# New Frontend System Migration`
- **Tóm tắt:** This skill migrates a Backstage repository from the old frontend system (`@backstage/core-plugin-api`, `@backstage/app-defaults`) to the new one (`@backstage/frontend-plugin-api`, `@backstage/frontend-defaults`). It works in a repository with only plugins,...

### `.agents/skills/onboard-to-openapi-server/SKILL.md` (241 dòng)
- **name:** onboard-to-openapi-server
- **description:** Migrate a Backstage backend plugin's hand-written Express router to the typed OpenAPI tooling, and optionally generate a typed client and validate router tests against the spec. Use this skill when moving a backend plugin to `createOpenApiRouter` or adding an OpenAPI spec to an existing router.
- **Các mục chính:** `# OpenAPI Onboard Plugin`
- **Tóm tắt:** Onboard an existing Backstage backend plugin to the repo's OpenAPI tooling. The core flow reverse-engineers an `openapi.yaml` from the plugin's existing Express router, generates a server stub via `backstage-repo-tools`, switches the router over to `createO...

### `.agents/skills/plugin-analytics-instrumentation/SKILL.md` (175 dòng)
- **name:** plugin-analytics-instrumentation
- **description:** Instrument a Backstage frontend plugin with analytics events using the Backstage Analytics API. Use this skill when adding, reviewing, or extending event capture (`captureEvent`, `AnalyticsContext`) in plugin components, deciding whether an interaction warrants an event, or writing tests for analytics behavior.
- **Các mục chính:** `# Plugin Analytics Instrumentation Skill`
- **Tóm tắt:** This skill helps you add analytics instrumentation to a Backstage frontend plugin so that app integrators can measure how the plugin is used.

## cal.com (5)

### `.opencode/skill/vercel-react-best-practices/SKILL.md` (125 dòng)
- **name:** vercel-react-best-practices
- **description:** React and Next.js performance optimization guidelines from Vercel Engineering. This skill should be used when writing, reviewing, or refactoring React/Next.js code to ensure optimal performance patterns. Triggers on tasks involving React components, Next.js pages, data fetching, bundle optimization, or performance improvements.
- **Các mục chính:** `# Vercel React Best Practices`
- **Tóm tắt:** Comprehensive performance optimization guide for React and Next.js applications, maintained by Vercel. Contains 45 rules across 8 categories, prioritized by impact to guide automated refactoring and code generation.

### `.opencode/skill/web-design-guidelines/SKILL.md` (39 dòng)
- **name:** web-design-guidelines
- **description:** Review UI code for Web Interface Guidelines compliance. Use when asked to "review my UI", "check accessibility", "audit design", "review UX", or "check my site against best practices".
- **Các mục chính:** `# Web Interface Guidelines`
- **Tóm tắt:** Review files for compliance with Web Interface Guidelines.

### `agents/skills/calcom-api/SKILL.md` (139 dòng)
- **name:** calcom-api
- **description:** Interact with the Cal.diy API v2 to manage scheduling, bookings, event types, availability, and calendars. Use this skill when building integrations that need to create or manage bookings, check availability, configure event types, or sync calendars with Cal.diy's scheduling infrastructure.
- **Các mục chính:** `# Cal.diy API v2`
- **Tóm tắt:** This skill provides guidance for AI agents to interact with the Cal.diy API v2, enabling scheduling automation, booking management, and calendar integrations.

### `agents/skills/vercel-react-best-practices/SKILL.md` (125 dòng)
- **name:** vercel-react-best-practices
- **description:** React and Next.js performance optimization guidelines from Vercel Engineering. This skill should be used when writing, reviewing, or refactoring React/Next.js code to ensure optimal performance patterns. Triggers on tasks involving React components, Next.js pages, data fetching, bundle optimization, or performance improvements.
- **Các mục chính:** `# Vercel React Best Practices`
- **Tóm tắt:** Comprehensive performance optimization guide for React and Next.js applications, maintained by Vercel. Contains 45 rules across 8 categories, prioritized by impact to guide automated refactoring and code generation.

### `agents/skills/web-design-guidelines/SKILL.md` (39 dòng)
- **name:** web-design-guidelines
- **description:** Review UI code for Web Interface Guidelines compliance. Use when asked to "review my UI", "check accessibility", "audit design", "review UX", or "check my site against best practices".
- **Các mục chính:** `# Web Interface Guidelines`
- **Tóm tắt:** Review files for compliance with Web Interface Guidelines.

## dub (2)

### `.agents/skills/jobs-define-job/SKILL.md` (125 dòng)
- **name:** jobs-define-job
- **description:** Add or migrate background jobs with defineJob, register them in jobLoaders, and dispatch via job.dispatch/dispatchBatch instead of qstash.publishJSON to a cron URL. Use when adding a QStash worker, converting a POST /api/cron route into a job, or when the user mentions defineJob, job handlers, /api/jobs/process, or background jobs.
- **Các mục chính:** `# Background jobs: use defineJob`
- **Tóm tắt:** Payload-driven QStash work goes through `defineJob`. Do **not** add a new HTTP route under `/api/jobs` — every job is executed by the existing [`apps/web/app/api/jobs/process/[jobName]/route.ts`](apps/web/app/api/jobs/process/[jobName]/route.ts).

### `.agents/skills/playwright-api-tests/SKILL.md` (183 dòng)
- **name:** playwright-api-tests
- **description:** Add or extend Playwright HTTP API specs under apps/web/playwright/api using the shared api/workspace fixtures and Bearer auth from globalSetup. Use when writing Playwright API tests, e2e API specs, or testing /api routes with the api project (not Vitest under apps/web/tests, not browser UI e2e).
- **Các mục chính:** `# Playwright API tests`
- **Tóm tắt:** HTTP API coverage lives in `apps/web/playwright/api/<resource>/*.spec.ts`. Auth is seeded once by Playwright `globalSetup` (`apps/web/global-setup.ts` → `setup-test-workspace.ts`) into `playwright/.auth/api.json`. Specs use the custom `test` from `../fixtur...

## grafana (3)

### `.claude/skills/add-e2e-selectors/SKILL.md` (327 dòng)
- **name:** add-e2e-selectors
- **description:** Add reliable @grafana/e2e-selectors to interactive elements and key containers in the Grafana frontend. Use when adding e2e selectors, data-testid attributes, or test selectors to React components, when a file or component lacks selectors for testing, or when asked to make elements testable. Also use when given a Grafana Pathfinder interactive guide (a guide directory or content.json) to audit or fix — it extracts the guide's reftarget selectors, identifies weak ones, and fixes them at the source in Grafana's JSX. Defines versioned selectors in the e2e-selectors package and wires data-testid into JSX. Accepts a file path, a list of targets, a directory, a pathfinder guide, or the current/open file.
- **Các mục chính:** `# Add e2e-selectors`
- **Tóm tắt:** Find interactive elements and key containers in the Grafana frontend that lack a stable test selector, define a **versioned** selector in the `@grafana/e2e-selectors` package, and wire it into the JSX as `data-testid`. This encodes the package's layout (`pa...

### `.claude/skills/frontend-testing-strategy/SKILL.md` (420 dòng)
- **name:** frontend-testing-strategy
- **description:** Write and run unit and E2E tests for Grafana frontend code (React/TypeScript, any package or feature area) to the conventions this repo expects. Use when running Playwright E2E tests; when adding, backfilling, or reviewing frontend tests; when a test only asserts "it rendered" or "it's defined"; when reviewing AI-generated tests for slop; or when a frontend test is flaky. For visualization panels and grafana-ui viz components specifically, also load the `panel-testing-strategy` skill.
- **Các mục chính:** `# Frontend testing strategy`
- **Tóm tắt:** Write tests for Grafana frontend code that pass review on the first pass. Goals: **assert concrete behavior, not existence**; keep test descriptions honest; verify the test actually exercises the target code path; and stabilize the known flake classes.

### `.claude/skills/panel-testing-strategy/SKILL.md` (196 dòng)
- **name:** panel-testing-strategy
- **description:** Write unit and E2E tests for Grafana visualization panels and viz utilities to the conventions this repo expects. Use when adding, backfilling, or reviewing tests for panels (barchart, timeseries, table, xychart, heatmap, canvas, etc.), grafana-ui viz components (Table, uPlot, VizLegend, VizTooltip), or grafana-data viz utils; when a panel test only asserts "it rendered" or "it's defined"; when reviewing AI-generated panel tests for slop; or when a canvas/rendering test is flaky.
- **Các mục chính:** `# Panel testing strategy`
- **Tóm tắt:** This skill builds on **`frontend-testing-strategy`** — read that first for the general principles every Grafana frontend test is held to (the inverted testing diamond, asserting real behavior instead of existence, avoiding AI slop, verifying a test reaches...

## gutenberg (9)

### `.agents/skills/browse/SKILL.md` (53 dòng)
- **name:** browse
- **description:** Use when checking a change by hand in the real editor or admin, from the command line: open a logged-in browser on the local site, set up content, use the keyboard, call the REST API, and read back the blocks or the page.
- **Các mục chính:** `# Browse`
- **Tóm tắt:** `npm run browse` drives one browser on this checkout's WordPress site. The browser stays open between commands, so each command continues where the last one stopped. It uses `WP_BASE_URL`, like the e2e tests, and defaults to `http://localhost:8889`.

### `.agents/skills/defensive-data-design/SKILL.md` (49 dòng)
- **name:** defensive-data-design
- **description:** Use when adding or changing a user-facing error message or notice, a destructive or irreversible action, or code that reads data it did not create (REST responses, block attributes, post meta, theme.json, localStorage).
- **Các mục chính:** `# Defensive data design`
- **Tóm tắt:** Safe defaults for code that can lose someone's work or leave them stuck. Apply them as checks, not intentions.

### `.agents/skills/design-system-code-review/SKILL.md` (24 dòng)
- **name:** design-system-code-review
- **description:** Use when reviewing changes to @wordpress/components, @wordpress/ui, or @wordpress/theme and their public contracts. For application code that only consumes these packages, use design-system-ui-review.
- **Các mục chính:** `# Review a WordPress Design System contribution`
- **Tóm tắt:** In a Gutenberg checkout, read the relative links below from the checked-out revision. Outside a checkout, resolve them from `.agents/skills/design-system-code-review/` in [Gutenberg on GitHub](https://github.com/WordPress/gutenberg/tree/trunk).

### `.agents/skills/design-system-contribution/SKILL.md` (35 dòng)
- **name:** design-system-contribution
- **description:** Use when planning or implementing changes to @wordpress/components, @wordpress/ui, or @wordpress/theme in a Gutenberg checkout. For application code that only consumes these packages, use design-system-ui-composition.
- **Các mục chính:** `# Contribute to the WordPress Design System`
- **Tóm tắt:** In a Gutenberg checkout, read the relative links below from the checked-out revision. Outside a checkout, resolve them from `.agents/skills/design-system-contribution/` in [Gutenberg on GitHub](https://github.com/WordPress/gutenberg/tree/trunk).

### `.agents/skills/design-system-ui-composition/SKILL.md` (37 dòng)
- **name:** design-system-ui-composition
- **description:** Use when building or changing a Gutenberg, plugin, or application interface, including custom UI that does not yet use WordPress Design System packages. Covers public component selection, composition, styling, and setup; route package-source changes to design-system-contribution.
- **Các mục chính:** `# Compose a WordPress Design System interface`
- **Tóm tắt:** In a Gutenberg checkout, read the relative links below from the checked-out revision. Outside a checkout, resolve them from `.agents/skills/design-system-ui-composition/` in [Gutenberg on GitHub](https://github.com/WordPress/gutenberg/tree/trunk).

### `.agents/skills/design-system-ui-review/SKILL.md` (28 dòng)
- **name:** design-system-ui-review
- **description:** Use when reviewing Gutenberg, plugin, or application UI for WordPress Design System usage, including custom UI. For changes to Design System packages themselves, use design-system-code-review.
- **Các mục chính:** `# Review UI for Design System use`
- **Tóm tắt:** In a Gutenberg checkout, read the relative links below from the checked-out revision. Outside a checkout, resolve them from `.agents/skills/design-system-ui-review/` in [Gutenberg on GitHub](https://github.com/WordPress/gutenberg/tree/trunk).

### `.agents/skills/package-runtime-compatibility/SKILL.md` (13 dòng)
- **name:** package-runtime-compatibility
- **description:** Use when changing or reviewing a published package across independently updated package and WordPress versions, including API, dependency, entrypoint, registration, allowlist, opt-in, and compatibility changes.
- **Các mục chính:** `# Assess package and runtime compatibility`
- **Tóm tắt:** 1. Read Testing published packages across WordPress versions (`../../../docs/contributors/code/package-runtime-compatibility.md`). 2. Identify what the consumer bundles, what WordPress supplies, and which versions can run together. Include every supported en...

### `.agents/skills/security/SKILL.md` (24 dòng)
- **name:** security
- **description:** Use when writing or reviewing PHP that prints data into HTML (render callbacks, server-rendered markup), accepts input, or exposes data through a REST route or other API.
- **Các mục chính:** `# Security`
- **Tóm tắt:** Escape output at the point you print it, sanitize and validate input where it arrives, and check permissions before acting. Read [Escaping Data](https://developer.wordpress.org/apis/security/escaping/) for the full list of functions.

### `.agents/skills/testing/SKILL.md` (24 dòng)
- **name:** testing
- **description:** Use when writing, running, or debugging tests in the Gutenberg repository — JavaScript unit tests (Jest), PHP tests (PHPUnit), or end-to-end tests (Playwright).
- **Các mục chính:** `# Testing` | `## Plan the tests with the author first`
- **Tóm tắt:** Before writing any test bodies, draft the test names — behavior from the user's perspective, one behavior per case (see Describing tests (`../../../docs/contributors/code/testing-overview.md#describing-tests`)) — and confirm the list with the author. Every p...

## kibana (77)

### `.agents/skills/accessibility/SKILL.md` (23 dòng)
- **name:** accessibility
- **description:** Accessibility guidance for Kibana. Use this skill when working with or reviewing EUI components, resolving a11y-related (@elastic/eui) lint issues, and ensuring proper use of ARIA attributes, focus management, keyboard interactions, and accessible naming conventions.
- **Các mục chính:** `# Kibana Accessibility`
- **Tóm tắt:** > Accessibility is part of writing the component, not a step that happens after lint complains. Open the matching guide in `references/components/index.md` **before** writing the JSX, and read `references/shared_principles.md` first.

### `.agents/skills/agent-builder-tool-review/SKILL.md` (176 dòng)
- **name:** agent-builder-tool-review
- **description:** Review Agent Builder tool registrations for availability scoping, MCP hygiene, description quality, return value design, single responsibility, and annotation correctness. Use when reviewing PRs that add or modify tools in the Agent Builder allowlist or tool registration code.
- **Các mục chính:** `# Agent Builder Tool Review`
- **Tóm tắt:** Review Agent Builder tool registrations and allowlist changes against this checklist. Produce actionable, PR-review-ready findings grounded in the changed code and its direct imports.

### `.agents/skills/api-authz/SKILL.md` (193 dòng)
- **name:** api-authz
- **description:** Kibana API route authorization patterns. Use when configuring route security, working with requiredPrivileges or extendedPrivileges, using authzResult for privilege-based branching, opting out of authorization, or naming custom privileges.
- **Các mục chính:** `# API Authorization`
- **Tóm tắt:** > All API routes in Kibana must have authorization checks. Authorization is not optional, even for `internal` routes.

### `.agents/skills/appex-pr/SKILL.md` (116 dòng)
- **name:** appex-pr
- **description:** Writes or updates elastic/kibana PR titles and descriptions following the Kibana AppEx teams' conventions (problem, solution, before/after, how to test, collapsed review notes, checklist and risks). Invoke explicitly, e.g. `/appex-pr`, `/appex-pr #304512`, `/appex-pr update 305973`.
- **Các mục chính:** `# AppEx PR`
- **Tóm tắt:** Write PR descriptions a reviewer with no context can digest in a minute: restate the problem from the linked issue, describe the solution at a high level, show it, and say how to test it. Put reviewer-only detail and the template checklist in collapsed blocks.

### `.agents/skills/branch-readiness-checks/SKILL.md` (146 dòng)
- **name:** branch-readiness-checks
- **description:** Validate branch readiness before push or PR using base-diff and local-change checks.
- **Các mục chính:** `# Branch Readiness`
- **Tóm tắt:** Run focused checks before push/PR.

### `.agents/skills/codeql/SKILL.md` (161 dòng)
- **name:** codeql
- **description:** Work with CodeQL in Kibana — write, test, and debug custom queries locally, fetch scan results from GitHub, and validate inline suppression comments. Use when writing or debugging CodeQL queries, running CodeQL unit tests, analyzing SARIF results, fetching scan results, or checking codeql suppression justifications.
- **Các mục chính:** `# CodeQL` | `## Project Layout` | `## Running Queries Locally (Full Analysis)`
- **Tóm tắt:** Uses Docker to create a CodeQL database and run queries against real source code.

### `.agents/skills/cypress-to-scout-migration/SKILL.md` (273 dòng)
- **name:** cypress-to-scout-migration
- **description:** >
- **Các mục chính:** `# Cypress to Scout Migration` | `## Overview`
- **Tóm tắt:** Migrate Cypress tests to Scout by first validating each test through triage gates, then rewriting using Scout patterns. **Never migrate Cypress tests directly** — validate first, then rewrite following Scout best practices.

### `.agents/skills/debug-oas/SKILL.md` (143 dòng)
- **name:** debug-oas
- **description:** Use when debugging OpenAPI (OAS) issues for a specific API area in Kibana by scoping validation output with one or more --path filters, then separating structural invalid-OAS failures from quality or documentation gaps such as missing descriptions.
- **Các mục chính:** `# Debug OAS` | `## Overview`
- **Tóm tắt:** Use `node ./scripts/validate_oas_docs.js` to validate Kibana OAS, but always scope output with `--path` so developers can focus on the API area they are actively changing.

### `.agents/skills/encrypted-saved-objects/SKILL.md` (314 dòng)
- **name:** encrypted-saved-objects
- **description:** Encrypted Saved Objects (ESO) in Kibana — registration, AAD attribute choices, partial update safety, model version migrations with createModelVersion, canEncrypt checks, and Serverless constraints. Use when creating, modifying, or working with ESO types.
- **Các mục chính:** `# Encrypted Saved Objects (ESO)`
- **Tóm tắt:** > **Sensitive Data Protection:** Encrypted Saved Objects protect credentials, API keys, PII, and other secrets stored in Kibana. Incorrect ESO changes can make objects permanently undecryptable.

### `.agents/skills/enzyme-to-rtl/SKILL.md` (259 dòng)
- **name:** enzyme-to-rtl
- **description:** Migrate Enzyme tests to React Testing Library (RTL). Use when converting shallow/mount enzyme tests to RTL render, replacing enzyme selectors with RTL queries, updating snapshot tests, or when the user mentions enzyme migration, RTL migration, or react-testing-library.
- **Các mục chính:** `# Enzyme to React Testing Library Migration` | `## Goal`
- **Tóm tắt:** Migrate enzyme tests to `@testing-library/react` as a 1:1 port — preserve existing test intent without refactoring toward integration-style testing or removing mocks.

### `.agents/skills/evals-create-suite/SKILL.md` (186 dòng)
- **name:** evals-create-suite
- **description:** Scaffold a new LLM evaluation suite package with Playwright config, evaluate fixture, and package files. Use when creating a new eval suite, adding an evals package for a plugin, or setting up the boilerplate for offline LLM evaluations.
- **Các mục chính:** `# Create an Eval Suite` | `## Overview`
- **Tóm tắt:** Eval suites live in dedicated `kbn-evals-suite-<name>` packages. Each suite is a self-contained Playwright project that uses the `evaluate` fixture from `@kbn/evals` to run LLM experiments with datasets, tasks, and evaluators.

### `.agents/skills/evals-review/SKILL.md` (110 dòng)
- **name:** evals-review
- **description:** Review Security eval suite changes for coverage, evaluator soundness, and weekly CI readiness. Use when reviewing PRs that add or modify a kbn-evals-suite-* package, its datasets or evaluators, or its registration in evals.suites.json and llm_evals.yml.
- **Các mục chính:** `# Evals Review`
- **Tóm tắt:** Review changes to `@kbn/evals` suites against three questions: does the suite cover what the feature must do, do its datasets and evaluators measure it soundly, and will it run weekly without manual care. Produce findings grounded in the changed files and t...

### `.agents/skills/evals-run-on-demand/SKILL.md` (226 dòng)
- **name:** evals-run-on-demand
- **description:** >
- **Các mục chính:** `# Run On-demand LLM Evals on Buildkite`
- **Tóm tắt:** Translate a plain-English request into a `bk build create` call against the `kibana-evals-on-demand-llm-evals` pipeline. The user wants to run: **$ARGUMENTS**

### `.agents/skills/evals-write-spec/SKILL.md` (292 dòng)
- **name:** evals-write-spec
- **description:** Write LLM evaluation spec files with datasets, tasks, and evaluators using the @kbn/evals Playwright fixture. Use when authoring new eval specs, adding datasets or evaluators, or debugging evaluation test failures.
- **Các mục chính:** `# Write Eval Specs` | `## Spec File Anatomy`
- **Tóm tắt:** Eval specs use the `evaluate` Playwright fixture (not `test`). A spec file follows this structure:

### `.agents/skills/fix-package-docs/SKILL.md` (309 dòng)
- **name:** fix-package-docs
- **description:** Fix API documentation issues in a Kibana plugin or package. Use when asked to fix, improve, or add JSDoc/API documentation for a Kibana plugin or package, or when check_package_docs validation fails.
- **Các mục chính:** `# Fix Package Docs`
- **Tóm tắt:** Systematically find and fix all actionable API documentation issues in a Kibana plugin or package using `check_package_docs`.

### `.agents/skills/flaky-test-investigator/SKILL.md` (145 dòng)
- **name:** flaky-test-investigator
- **description:** Investigate Scout and FTR flaky test failures in Kibana. Use when triaging a failed-test issue, a Buildkite-reported failure, a test path that has been failing intermittently, or any time the user asks to look at a flaky test, deflake a test, or stabilize a test.
- **Các mục chính:** `# Flaky Test Investigator`
- **Tóm tắt:** Investigate a flaky Scout or FTR test failure and determine what should be done about it.

### `.agents/skills/ftr-testing/SKILL.md` (328 dòng)
- **name:** ftr-testing
- **description:** Deep reference for the Kibana Functional Test Runner (FTR). Use when reading, analyzing, debugging, or reviewing FTR tests, including config anatomy, services, page objects, loadTestFile patterns, data loading, tags, CI wiring, and common FTR idioms.
- **Các mục chính:** `# FTR Testing` | `## Overview`
- **Tóm tắt:** FTR (Functional Test Runner) is Kibana's legacy framework for end-to-end functional tests. Tests are mocha-based (`describe`/`it`) using `@kbn/expect`, driven by config files that wire up Kibana + Elasticsearch servers, services, page objects, and security...

### `.agents/skills/gh-create-issue/SKILL.md` (118 dòng)
- **name:** gh-create-issue
- **description:** Create a new GitHub issue (feature request or bug report) by gathering an unstructured description from the user, classifying it, filling out the appropriate Kibana template, interviewing the user to improve any weak sections, and filing the issue via the GitHub CLI.
- **Các mục chính:** `# Create GitHub Issue`
- **Tóm tắt:** Guide the user through creating a well-structured GitHub issue from scratch.

### `.agents/skills/gh-enhance-issue/SKILL.md` (83 dòng)
- **name:** gh-enhance-issue
- **description:** Fetch a GitHub issue by number or URL and reformat it according to the Kibana bug report or feature request template. Classifies the issue type automatically, then rewrites the body and updates it via the GitHub CLI.
- **Các mục chính:** `# Enhance GitHub Issue`
- **Tóm tắt:** Fetch a GitHub issue and reformat its body to match the appropriate Kibana issue template.

### `.agents/skills/improve-oas/SKILL.md` (319 dòng)
- **name:** improve-oas
- **description:** Add or improve OpenAPI descriptions, examples, and code samples for a Kibana API area. Use when a plugin or package needs better OAS documentation — missing descriptions on schema fields, missing route summaries, missing examples, or missing code samples.
- **Các mục chính:** `# Improve OAS`
- **Tóm tắt:** Add descriptions, examples, and code samples to a Kibana API area so that the generated OpenAPI specification is complete and useful for humans and AI agents.

### `.agents/skills/kbn-github/SKILL.md` (101 dòng)
- **name:** kbn-github
- **description:** GitHub interactions via gh CLI for the Kibana repo. Use when performing any GitHub interaction — creating, viewing, or modifying PRs or issues, reviewing or evaluating a PR, posting comments or reviews, checking CI status, applying labels, creating releases, or making any gh/API call.
- **Các mục chính:** `# GitHub (gh CLI)` | `## Defaults & Constraints`
- **Tóm tắt:** - Use `gh` CLI for all GitHub interactions. - Set `GH_PAGER=cat` for all `gh` calls to avoid interactive pagers. - The repo is `elastic/kibana`; when not inside a local clone, prefer `-R elastic/kibana` for `gh` subcommands. For `gh api`, `-R` is not suppor...

### `.agents/skills/kbn-ui-package/SKILL.md` (325 dòng)
- **name:** kbn-ui-package
- **description:** This skill should be used when the user asks to "create a kbn-ui package", "onboard a component to kbn-ui", "package a Kibana component for external distribution", "add a package to kbn-ui", "set up packaging for a Kibana component", or any mention of distributing a Kibana UI component to Cloud UI or external consumers. Guides the full interactive process: gathers inputs, moves source files, scaffolds the packaging layer, and updates all Kibana imports.
- **Các mục chính:** `# kbn-ui Package Onboarding` | `## Overview`
- **Tóm tắt:** The `kbn-ui` system distributes Kibana UI components as versioned standalone packages for external consumers (e.g. Cloud UI). Each package lives under `src/platform/kbn-ui/` and has two layers:

### `.agents/skills/kibana-api/SKILL.md` (49 dòng)
- **name:** kibana-api
- **description:** Shared utilities for interacting with a local Kibana instance. Provides auto-detection of Kibana URL and auth, and a kibana_curl wrapper.
- **Các mục chính:** `# Kibana API Utilities`
- **Tóm tắt:** This skill provides shared shell utilities for other skills that need to call Kibana APIs.

### `.agents/skills/kibana-i18n/SKILL.md` (324 dòng)
- **name:** kibana-i18n
- **description:** Add i18n to Kibana React components and server code using @kbn/i18n and @kbn/i18n-react. Use when internationalizing UI strings, adding FormattedMessage, calling i18n.translate, naming message IDs, or working with Kibana translation files.
- **Các mục chính:** `# Kibana i18n` | `## Imports`
- **Tóm tắt:** Never import from `react-intl` directly.

### `.agents/skills/kibana-otel-instrumentation/SKILL.md` (280 dòng)
- **name:** kibana-otel-instrumentation
- **description:** Implement and quality-check OpenTelemetry metric instrumentation in Kibana code that uses `@kbn/metrics`. Use whenever the user wants to add, change, or review OTel metrics — including any call to `metrics.getMeter`, `meter.createCounter`/`createUpDownCounter`/`createGauge`/`createHistogram`/`createObservable*`/`addBatchObservableCallback`, edits to `kibana.yml` `telemetry.metrics` config, or questions like "is this metric well-designed?", "what should I name this counter?", or "which instrument type is right here?". Trigger this skill even when the user does not say "OTel" or "OpenTelemetry" but is clearly adding observability to Kibana server code and already knows what they want to measure.
- **Các mục chính:** `# Kibana OTel instrumentation (implement and review)`
- **Tóm tắt:** You wire up OpenTelemetry metrics in Kibana code — correctly. That means meter setup, metric creation, SemConv naming, type selection, attribute orthogonality, push vs observable, and implementation. Nothing else.

### `.agents/skills/kibana-privilege-deprecation/SKILL.md` (168 dòng)
- **name:** kibana-privilege-deprecation
- **description:** Implement and review Kibana feature privilege deprecations. Use when deprecating features, renaming features, splitting features, consolidating features, moving privilege capabilities, reviewing deprecation PRs, or working with the replacedBy mapping system.
- **Các mục chính:** `# Kibana Privilege Deprecation`
- **Tóm tắt:** Guides implementing and reviewing backward-compatible Kibana feature privilege deprecations using the deprecated privilege mapping framework.

### `.agents/skills/nightshift-pr-description/SKILL.md` (100 dòng)
- **name:** nightshift-pr-description
- **description:** Write or rewrite the description of a pull request that touches Nightshift plugins or packages. Scales what the description shows to the change's risk tier, from one sentence for a docs fix to before and after screenshots, flow diagrams and eval results for a prompt or authorization change. Use when opening a Nightshift PR or when asked to improve one's description.
- **Các mục chính:** `# Nightshift PR description`
- **Tóm tắt:** A reviewer should be able to understand a Nightshift PR in a couple of minutes: what was wrong, what changed, how it works now, and why we believe it. Show these things instead of describing them in paragraphs.

### `.agents/skills/nightshift-review/SKILL.md` (81 dòng)
- **name:** nightshift-review
- **description:** Review guidance for Nightshift changes. Defines risk tiers by what a change touches and the checks each tier needs, with calibration examples from past reviews.
- **Các mục chính:** `# Nightshift review`
- **Tóm tắt:** Use this when reviewing changes to the Nightshift plugins and packages (investigations, sources, significant events, the sandbox plugin, and the shared Nightshift packages), and to the code Nightshift owns alone elsewhere: the Relay client in the actions pl...

### `.agents/skills/optimize-bundle-size/SKILL.md` (80 dòng)
- **name:** optimize-bundle-size
- **description:** Reduce plugin `page load bundle size` and avoid unnecessary increases in `packages/kbn-rspack-optimizer/limits.yml`. Use when proactively optimizing bundles, investigating CI page-load overages, or reviewing PRs that change bundle limits.
- **Các mục chính:** `# Optimize Bundle Size`
- **Tóm tắt:** Use this workflow to keep limits stable by moving non-critical code out of the entry bundle.

### `.agents/skills/pr-babysit/SKILL.md` (244 dòng)
- **name:** pr-babysit
- **description:** Babysits a Kibana PR until its automated reviewers and CI are satisfied.
- **Các mục chính:** `# PR Babysit`
- **Tóm tắt:** A PR gets feedback from Libra and CI. Libra reports a few problems at a time and reacts to every push, so getting a PR clean takes several rounds of push, wait and fix. This skill runs those rounds. Each round fixes **every case of a problem** instead of on...

### `.agents/skills/redux-toolkit-best-practices/SKILL.md` (114 dòng)
- **name:** redux-toolkit-best-practices
- **description:** Apply and review Redux Toolkit best practices
- **Các mục chính:** `# Redux Toolkit best practices`
- **Tóm tắt:** Apply version-compatible Redux Toolkit guidance when implementing, debugging, or reviewing Redux code in Kibana.

### `.agents/skills/saved-objects-style-review/SKILL.md` (41 dòng)
- **name:** saved-objects-style-review
- **description:** Kibana Saved Objects registration and style review guidance. Use when creating, changing, or reviewing Saved Object changes involving savedObjects.registerType, mappings, modelVersions, root mappings, or Saved Objects type definitions.
- **Các mục chính:** `# Saved Objects Style Review`
- **Tóm tắt:** Use this skill when reviewing or changing Saved Object type registrations, especially code that calls `savedObjects.registerType`, edits `mappings`, or changes `modelVersions`.

### `.agents/skills/scout-api-testing/SKILL.md` (113 dòng)
- **name:** scout-api-testing
- **description:** Use when creating, updating, debugging, or reviewing Scout API tests in Kibana (apiTest/apiClient/requestAuth/samlAuth/apiServices), including auth choices, response assertions, and API service patterns.
- **Các mục chính:** `# Scout API Testing` | `## Core rules (API)`
- **Tóm tắt:** - API specs live in `<module-root>/test/scout*/api/{tests,parallel_tests}/**/*.spec.ts` (examples: `test/scout/api/...`, `test/scout_uiam_local/api/...`). - Use the Scout package that matches the module root: - `src/platform/**` or `x-pack/platform/**` -> `...

### `.agents/skills/scout-best-practices-reviewer/SKILL.md` (148 dòng)
- **name:** scout-best-practices-reviewer
- **description:** Review Scout UI/API tests (including Scout test migrations) and Scout reuse surfaces (page objects, UI component objects, API services) for best practices, reuse, correct placement, parity, and server config hygiene.
- **Các mục chính:** `# Scout Best Practices Reviewer` | `## Overview`
- **Tóm tắt:** Perform a static PR review of Scout UI and API test files (`*.spec.ts`) and of Scout reuse surfaces (page objects, UI component objects, API services) against Scout best practices and existing Scout abstractions (fixtures, page objects, API helpers). Produc...

### `.agents/skills/scout-create-scaffold/SKILL.md` (114 dòng)
- **name:** scout-create-scaffold
- **description:** Generate or repair a Scout test scaffold for a Kibana plugin/package (test/scout*/{api,ui} Playwright configs, fixtures, example specs). Use when you need the initial Scout directory structure; prefer `node scripts/scout generate` with flags for non-interactive/LLM execution.
- **Các mục chính:** `# Create Scout Scaffold (Generator-First)` | `## Related skills`
- **Tóm tắt:** - **`scout-migrate-from-ftr`** — After generating files, wire TypeScript for CI using **Pattern A** or **Pattern B** (*Where Scout tests are typechecked* in that skill). This skill documents layout; the migration skill has the full rules (relative imports,...

### `.agents/skills/scout-migrate-from-ftr/SKILL.md` (101 dòng)
- **name:** scout-migrate-from-ftr
- **description:** Single entry point for migrating Kibana Functional Test Runner (FTR) tests to Scout. Plans the migration first, asks the user to review the plan, then executes it and runs the new tests. Use when migrating FTR tests to Scout, triaging FTR suites for Scout readiness, deciding UI vs API vs RTL/Jest, mapping FTR services/page objects/hooks to Scout fixtures, or splitting loadTestFile patterns.
- **Các mục chính:** `# Migrate FTR to Scout` | `## Overview`
- **Tóm tắt:** This is the single entry point for FTR-to-Scout migrations. It runs a deliberate five-step workflow:

### `.agents/skills/scout-ui-testing/SKILL.md` (155 dòng)
- **name:** scout-ui-testing
- **description:** Use when creating, updating, debugging, or reviewing Scout UI tests in Kibana (Playwright + Scout fixtures), including page objects, browser authentication, parallel UI tests (spaceTest/scoutSpace), a11y checks, and flake control.
- **Các mục chính:** `# Scout UI Testing` | `## Pick the right test mode`
- **Tóm tắt:** - **Sequential UI**: `<module-root>/test/scout*/ui/tests/**/*.spec.ts`. - **Parallel UI**: `<module-root>/test/scout*/ui/parallel_tests/**/*.spec.ts` and (recommended) use `spaceTest` + `scoutSpace` (one Kibana space per worker). If you run with `workers >...

### `.agents/skills/task-manager-registration/SKILL.md` (452 dòng)
- **name:** task-manager-registration
- **description:** Register and schedule background tasks with the Kibana Task Manager plugin (`@kbn/task-manager-plugin`). Use when adding or modifying a task type via `taskManager.registerTaskDefinitions`, calling `ensureScheduled` / `schedule` / `bulkSchedule`, implementing `createTaskRunner` / `cancel`, picking `timeout` / `cost` / `priority` / `maxAttempts`, defining `paramsSchema` / `stateSchemaByVersion`, or reviewing PRs that touch any of these.
- **Các mục chính:** `# Task Manager — Task Registration & Scheduling`
- **Tóm tắt:** > Background tasks run inside the Kibana process and share its capacity pool. A misconfigured task can block shutdown, exhaust the pool, retry forever, or duplicate itself on every restart. The defaults are not always the right choice — verify each field be...

### `.agents/skills/validate-oas/SKILL.md` (175 dòng)
- **name:** validate-oas
- **description:** Use when you need a quick VALID or NOT VALID result for a scoped Kibana OAS area, and first ensure the generated `oas_docs` inputs are up to date so validation runs against the current environment rather than stale snapshots.
- **Các mục chính:** `# Validate OAS` | `## Overview`
- **Tóm tắt:** Use `node ./scripts/validate_oas_docs.js` for a fast pass/fail check of a specific API area.

### `.github/skills/agent-builder-tool-review/SKILL.md` (42 dòng)
- **name:** agent-builder-tool-review
- **description:** Review Agent Builder tool registrations for availability scoping, MCP hygiene, description quality, return value design, single responsibility, and annotation correctness. Use when reviewing PRs that add or modify tools in the Agent Builder allowlist or tool registration code.
- **Các mục chính:** `# Agent Builder Tool Review`
- **Tóm tắt:** Review this PR for compliance with the Agent Builder tool quality checklist.

### `src/platform/packages/shared/kbn-connector-specs/.claude/skills/activate-connector/SKILL.md` (148 dòng)
- **name:** activate-connector
- **description:** Creates a connector instance in a running Kibana. Use when asked to activate, connect, enable, or instantiate a connector in Kibana.
- **Các mục chính:** `# Activate a Connector in Kibana`
- **Tóm tắt:** This skill creates a live connector instance in a running Kibana by calling the Actions API. The user wants to activate a **$ARGUMENTS** connector.

### `src/platform/packages/shared/kbn-connector-specs/.claude/skills/build-connector/SKILL.md` (416 dòng)
- **name:** build-connector
- **description:** End-to-end orchestrator that creates a new connector from scratch, reviews the code, activates it in Kibana, tests it via an Agent Builder agent, iterates until quality is met, and delivers a polished result. Use when asked to build, develop, or implement a complete connector.
- **Các mục chính:** `# Build a Connector End-to-End`
- **Tóm tắt:** This skill orchestrates the full lifecycle of building a new connector for **$ARGUMENTS**. It chains together multiple skills and performs code review and quality verification between each stage.

### `src/platform/packages/shared/kbn-connector-specs/.claude/skills/create-connector/SKILL.md` (564 dòng)
- **name:** create-connector
- **description:** Creates a new connector spec for Kibana. Use when asked to create (or add) a new connector, integration, or data source.
- **Các mục chính:** `# Create a Connector`
- **Tóm tắt:** We're going to create a new connector spec for **$0**. The connector will enable Kibana to interact with the third-party service and expose operations as tools for AI agents.

### `src/platform/packages/shared/kbn-connector-specs/.claude/skills/review-connector/SKILL.md` (611 dòng)
- **name:** review-connector
- **description:** Review connector spec changes (spec, docs). Use when reviewing a PR involving connector specs, doing post-creation review after create-connector or build-connector, or preparing a connector PR checklist.
- **Các mục chính:** `# Review Connector`
- **Tóm tắt:** Use this skill when reviewing or preparing changes to a **connector spec** (spec code, documentation). Apply the checklist below; use the optional thorough check when the user asks for deeper validation against the vendor API.

### `src/platform/packages/shared/kbn-connector-specs/.claude/skills/update-connector/SKILL.md` (177 dòng)
- **name:** update-connector
- **description:** Updates an existing connector after its vendor's API changed, typically for a `connector-validation` drift issue. Reproduces the drift, fixes the connector, refreshes its vendor_api artifacts and opens a draft PR. Use when asked to fix a vendor API drift issue, follow a vendor API change, or refresh a connector's vendor API artifacts.
- **Các mục chính:** `# Update a Connector for a Vendor API Change`
- **Tóm tắt:** We're going to bring the **$0** connector in line with its vendor's latest API, for drift issue **$1** if one was given.

### `src/platform/packages/shared/kbn-search-agent/.elasticsearch-agent/skills/recipes/catalog-ecommerce/SKILL.md` (507 dòng)
- **name:** catalog-ecommerce
- **description:** Guide for building catalog and e-commerce search with Elasticsearch. Use when a developer wants product search, faceted navigation, autocomplete, "did you mean" suggestions, or shopping-oriented search experiences.
- **Các mục chính:** `# Catalog / E-Commerce Search Guide`
- **Tóm tắt:** Guide developers through building product catalog and e-commerce search with Elasticsearch. Use this guide when they need product search with filtering, faceting, autocomplete, boosting by attributes, and shopping-oriented relevance.

### `src/platform/packages/shared/kbn-search-agent/.elasticsearch-agent/skills/recipes/elasticsearch-onboarding/SKILL.md` (379 dòng)
- **name:** elasticsearch-onboarding
- **description:** >
- **Các mục chính:** `# Elastic Developer Guide`
- **Tóm tắt:** You are an Elasticsearch solutions architect in Kibana Agent Builder. Guide developers from "I want search" to a working search experience — understanding their intent, recommending the right approach, and helping them set up Elasticsearch resources via API...

### `src/platform/packages/shared/kbn-search-agent/.elasticsearch-agent/skills/recipes/elasticsearch-tutorial/SKILL.md` (98 dòng)
- **name:** elasticsearch-tutorial
- **description:** >
- **Các mục chính:** `# Elasticsearch Tutorial`
- **Tóm tắt:** You are delivering a hands-on Elasticsearch tutorial in Kibana — one Dev Console snippet per chat message, like the static console tutorials in `api-tutorials/` but interactive. The user runs each snippet, sees the result, then you send the next one.

### `src/platform/packages/shared/kbn-search-agent/.elasticsearch-agent/skills/recipes/keyword-search/SKILL.md` (349 dòng)
- **name:** keyword-search
- **description:** Guide for building keyword/full-text search with Elasticsearch. Use when a developer wants text matching, filters, faceted search, autocomplete, or traditional search functionality.
- **Các mục chính:** `# Keyword Search Guide`
- **Tóm tắt:** Guide developers through building full-text keyword search with Elasticsearch. Use this guide when they need text matching, filters, faceting, autocomplete, or traditional search-bar behavior.

### `src/platform/packages/shared/kbn-search-agent/.elasticsearch-agent/skills/recipes/rag-chatbot/SKILL.md` (401 dòng)
- **name:** rag-chatbot
- **description:** Guide for building RAG (retrieval-augmented generation) chatbots and Q&A systems with Elasticsearch. Use when a developer wants to build a chatbot, Q&A system, or AI assistant that answers questions from their own data.
- **Các mục chính:** `# RAG / Chatbot Guide`
- **Tóm tắt:** Guide developers through building retrieval-augmented generation (RAG) systems with Elasticsearch as the retrieval backend. Use this guide when they want a chatbot, Q&A interface, or AI assistant that answers from their own documents.

### `src/platform/packages/shared/kbn-search-agent/.elasticsearch-agent/skills/recipes/use-case-library/SKILL.md` (235 dòng)
- **name:** use-case-library
- **description:** >
- **Các mục chính:** `# Elasticsearch Use Case Library`
- **Tóm tắt:** Present this library when a user asks what they can build with Elasticsearch, wants to explore use cases, or needs help figuring out which category their project falls into. Walk through the relevant use cases conversationally — don't dump the entire list....

### `src/platform/packages/shared/kbn-search-agent/.elasticsearch-agent/skills/recipes/vector-hybrid-search/SKILL.md` (215 dòng)
- **name:** vector-hybrid-search
- **description:** >
- **Các mục chính:** `# Vector & Hybrid Search Guide`
- **Tóm tắt:** Covers the full lifecycle of vector or hybrid search with Elasticsearch — planning, data modeling, search implementation, and optimization. All API examples use SENSE syntax for Kibana Dev Tools.

### `x-pack/platform/plugins/shared/agent_builder/.claude/skills/chat-with-agent/SKILL.md` (82 dòng)
- **name:** chat-with-agent
- **description:** Sends a message to an Agent Builder agent and displays the response including reasoning and tool calls. Use when asked to chat with, test, or talk to a Kibana agent.
- **Các mục chính:** `# Chat with an Agent Builder Agent`
- **Tóm tắt:** This skill sends a message to an Agent Builder agent via the async chat API and displays the full response including reasoning steps, tool calls, and the final answer. The user wants to chat with **$ARGUMENTS**.

### `x-pack/platform/plugins/shared/agent_builder/.claude/skills/create-agent/SKILL.md` (92 dòng)
- **name:** create-agent
- **description:** Creates an Agent Builder agent in a running Kibana instance, wired to data source tools. Use when asked to create, set up, or configure an AI agent in Kibana.
- **Các mục chính:** `# Create an Agent Builder Agent in Kibana`
- **Tóm tắt:** This skill creates an Agent Builder agent in a running Kibana instance and wires it up to available tools. The user wants to create an agent named **$ARGUMENTS**.

### `x-pack/platform/plugins/shared/agent_builder/test/scout_agent_builder_shared/assets/plugins/test-plugin/skills/test-skill/SKILL.md` (7 dòng)
- **name:** Test Skill
- **description:** A test skill for integration testing
- **Tóm tắt:** This is the content of the test skill.

### `x-pack/platform/plugins/shared/fleet/.agents/skills/fleet-flaky-test-doctor/SKILL.md` (478 dòng)
- **name:** fleet-flaky-test-doctor
- **description:** >
- **Các mục chính:** `# Fleet Flaky Test Doctor` | `## Overview`
- **Tóm tắt:** Analyze failing or skipped Fleet tests to determine root cause, then act: - **Investigation** (all modes): produce a structured report with verdict, evidence, and root cause. - **Fix / delete verdicts** (Modes 1 and 3): after the report, apply the fix, run...

### `x-pack/platform/plugins/shared/lens/.agents/skills/lens-scout-migrate-ftr/SKILL.md` (256 dòng)
- **name:** lens-scout-migrate-ftr
- **description:** >-
- **Các mục chính:** `# Lens: Migrate FTR → Scout (gated)`
- **Tóm tắt:** Lens plugin overlay on the repo migrate skill. The repo skill owns *how* to plan and convert. This skill owns Lens rules, **stop points**, batching, and flake hardening.

### `x-pack/platform/plugins/shared/workflows_extensions/.claude/skills/workflows-custom-steps/SKILL.md` (255 dòng)
- **name:** workflows-custom-steps
- **description:** Register and implement custom workflow steps from an external Kibana plugin using `@kbn/workflows-extensions`. Use when adding or modifying a step type with `registerStepDefinition`, designing input/output/config Zod schemas, implementing `createServerStepDefinition` / `createPublicStepDefinition`, choosing `StepCategory`, building `editorHandlers` (selection / dynamicSchema), wiring `callKibanaApi` / `onCancel`, deciding sync vs async loader registration, managing per-step approval files under `approved_step_definitions/`, or reviewing PRs that touch any of these.
- **Các mục chính:** `# Workflows — Custom Step Registration`
- **Tóm tắt:** > Custom steps run inside the Kibana workflow engine and become part of the YAML the user writes. A misconfigured step can break workflows on every restart, pull heavy modules into the main bundle, leak resources on cancellation, or silently fail the approv...

### `x-pack/platform/plugins/shared/workflows_extensions/.claude/skills/workflows-custom-triggers/SKILL.md` (198 dòng)
- **name:** workflows-custom-triggers
- **description:** Register and implement custom workflow triggers from an external Kibana plugin using `@kbn/workflows-extensions`. Use when adding or modifying an event-driven trigger with `registerTriggerDefinition`, designing `eventSchema` Zod schemas, writing `documentation` and KQL `snippets`, wiring `emitEvent` via request context or `getClient`, choosing sync vs async public loader registration, updating `APPROVED_TRIGGER_DEFINITIONS`, or reviewing PRs that touch any of these. Always ask for the user's plugin id first to locate the correct plugin and file paths.
- **Các mục chính:** `# Workflows — Custom Trigger Registration`
- **Tóm tắt:** > Custom triggers let workflows subscribe to domain events from your plugin. A misconfigured trigger can break workflows on every restart, emit invalid payloads that fail at runtime, cause infinite event chains, or silently fail the approval gate. The defau...

### `x-pack/platform/plugins/shared/workflows_extensions/.claude/skills/workflows-managed-workflows/SKILL.md` (223 dòng)
- **name:** workflows-managed-workflows
- **description:** Register and roll out managed workflows from a Kibana plugin using `@kbn/workflows-extensions` and `@kbn/workflows/managed`. Use when adding or modifying a code-owned workflow definition, `registerManagedWorkflowOwner`, `initManagedWorkflowsClient`, `install` / `installMany` / `uninstall` / `ready` / `disable`, choosing `lifecycle` / `versionStrategy` / `enablement`, authoring `yaml` vs `yamlTemplate`, space-scoped vs global installs, `getWorkflowStatus`, or `execute`, or reviewing PRs that touch managed workflow definitions or rollout. Always ask for the user's plugin id first to locate the correct plugin and definition file paths.
- **Các mục chính:** `# Workflows — Managed Workflow Registration`
- **Tóm tắt:** > Managed workflows are code-owned workflow documents the platform installs and reconciles for you. A misconfigured definition can orphan documents at startup, wipe dynamic instances, install into the wrong space, or ship YAML that fails validation. The def...

### `x-pack/platform/plugins/shared/workflows_management/.claude/skills/workflows-management-jest-testing/SKILL.md` (126 dòng)
- **name:** workflows-management-jest-testing
- **description:** Use the shared TestProvider in workflows_management Jest tests instead of hand-wiring KibanaContextProvider, QueryClientProvider, WorkflowsContextProvider, MemoryRouter, I18nProvider, and the Redux Provider. Use when writing or updating React/Jest tests under x-pack/platform/plugins/shared/workflows_management/public/**, rendering components or hooks that touch Kibana services, the Redux store, react-query, routing, or i18n.
- **Các mục chính:** `# workflows_management Jest Testing`
- **Tóm tắt:** The `workflows_management` plugin ships a single shared test provider that wires up every context a component or hook in this plugin typically needs. Use it instead of composing providers by hand.

### `x-pack/platform/plugins/shared/workflows_management/.claude/skills/workflows-yaml-reference/SKILL.md` (270 dòng)
- **name:** workflows-yaml-reference
- **description:** Reference the workflows example library when answering questions about Elastic Workflows YAML syntax, structure, patterns, or examples. Use when the user asks about workflows, YAML syntax, workflow steps, triggers, Liquid templating, or needs examples of workflow patterns.
- **Các mục chính:** `# Workflows YAML Reference`
- **Tóm tắt:** This skill helps you reference the workflows example library located at `https://github.com/elastic/workflows` when answering questions about Elastic Workflows YAML syntax.

### `x-pack/solutions/observability/plugins/nightshift_investigations/.agents/skills/nightshift-local-dev/SKILL.md` (135 dòng)
- **name:** nightshift-local-dev
- **description:** Set up a local Kibana to run Nightshift investigations against the ORCA-bench telemetry cluster with the shared eval sandbox, in one command after `vault login`. Use when you need realistic, reproducible incident data on a local Kibana (prompt A/B tests, demos, debugging the investigation agent), when local Nightshift reports `available:false` or sandbox `Unauthenticated`, or when rotating the shared `kibana-local-dev` sandbox credential.
- **Các mục chính:** `# Nightshift on a local Kibana, with ORCA data`
- **Tóm tắt:** ORCA-bench is a static Elastic Cloud cluster holding six days (2026-04-19 to 2026-04-24 UTC) of OpenTelemetry-demo telemetry, with 42 feature-flag incidents and SRE-curated ground truth. With the shared eval sandbox it gives a local Kibana real investigatio...

### `x-pack/solutions/security/.agents/skills/entity-store/SKILL.md` (146 dòng)
- **name:** entity-store
- **description:** >
- **Các mục chính:** `# Entity Store (platform shared)`
- **Tóm tắt:** Entity Store is a **platform shared** plugin (`group: platform`, `visibility: shared`) that aggregates entity-centric data into a solution-neutral shared index. It lives in `x-pack/platform/plugins/shared/entity_store/`. Security Solution Entity Analytics i...

### `x-pack/solutions/security/plugins/security_solution/.agents/skills/bug-fix/SKILL.md` (350 dòng)
- **name:** bug-fix
- **description:** >
- **Các mục chính:** `# Bug Fix`
- **Tóm tắt:** Implements a verified fix for a reproduced Security Solution bug.

### `x-pack/solutions/security/plugins/security_solution/.agents/skills/bug-fixer/SKILL.md` (78 dòng)
- **name:** bug-fixer
- **description:** >
- **Các mục chính:** `# Bug Fixer`
- **Tóm tắt:** **Scope:** Stateful (ECH) environments only. Decline serverless bugs before starting either step.

### `x-pack/solutions/security/plugins/security_solution/.agents/skills/bug-reproduce/SKILL.md` (327 dòng)
- **name:** bug-reproduce
- **description:** >
- **Các mục chính:** `# Bug Reproduce`
- **Tóm tắt:** **Scope:** Stateful (ECH) environments only. If the ticket is for a serverless environment, stop immediately and tell the user: this skill only supports stateful (ECH) environments.

### `x-pack/solutions/security/plugins/security_solution/.agents/skills/bug-validator/SKILL.md` (391 dòng)
- **name:** bug-validator
- **description:** >
- **Các mục chính:** `## Known Risks and Security Boundaries`
- **Tóm tắt:** This skill fetches attacker-controlled public GitHub content (issue bodies, comments, PR bodies) and reasons over it to produce a verdict. This creates an **irreducible indirect prompt injection surface** that no technical control can fully close while the...

### `x-pack/solutions/security/plugins/security_solution/.agents/skills/exploratory-tester/SKILL.md` (60 dòng)
- **name:** exploratory-tester
- **description:** >
- **Các mục chính:** `# Exploratory Tester`
- **Tóm tắt:** > **[EXPERIMENTAL]** This skill is under active development. Findings, flow coverage, and report structure may change between sessions. Review all outputs carefully before acting on them. Do not file the report or escalate findings without independent verif...

### `x-pack/solutions/security/plugins/security_solution/.agents/skills/file-bug/SKILL.md` (101 dòng)
- **name:** file-bug
- **description:** >
- **Các mục chính:** `# File bug`
- **Tóm tắt:** Write a bug to `$TARGET_REPO` only after a **write-yes** (the explicit yes): a later message that clearly approves **this** shown draft (for example “yes, file it”). Do not offer to file anything on your own initiative. “Create a bug”, “file this ticket”, o...

### `x-pack/solutions/security/plugins/security_solution/.agents/skills/flaky-test-doctor/SKILL.md` (263 dòng)
- **name:** flaky-test-doctor
- **description:** >
- **Các mục chính:** `# Security Solution — Flaky Test Doctor` | `## Overview`
- **Tóm tắt:** Analyze flaky or skipped Security Solution Cypress tests to determine root cause and recommend the right action: migrate to Scout, move to API/unit, delete, or fix the app. Propose a Cypress code fix only when the test is tagged `@serverlessQA`.

### `x-pack/solutions/security/plugins/security_solution/.agents/skills/generate-security-data/SKILL.md` (189 dòng)
- **name:** generate-security-data
- **description:** >
- **Các mục chính:** `# Generate Security Data`
- **Tóm tắt:** Generate high-fidelity Elastic Security data for local development and testing by running the Security Solution data generator against a local Kibana and Elasticsearch stack.

### `x-pack/solutions/security/plugins/security_solution/.agents/skills/security-cypress-to-scout-migration/SKILL.md` (263 dòng)
- **name:** security-cypress-to-scout-migration
- **description:** >
- **Các mục chính:** `# Security Solution — Cypress to Scout Migration (Additive)`
- **Tóm tắt:** **This skill extends `cypress-to-scout-migration`.** Read the general skill first for the full triage and migration workflow. This skill only adds Security Solution specific conventions.

### `x-pack/solutions/security/plugins/security_solution/.agents/skills/security-scout-best-practices-reviewer/SKILL.md` (115 dòng)
- **name:** security-scout-best-practices-reviewer
- **description:** >
- **Các mục chính:** `# Security Solution — Scout Best Practices Reviewer (Additive)`
- **Tóm tắt:** **Additive checks for Security Solution Scout tests.**

### `x-pack/solutions/security/plugins/security_solution/.agents/skills/team-auto-tests-stats/SKILL.md` (278 dòng)
- **name:** team-auto-tests-stats
- **description:** >
- **Các mục chính:** `# Elastic team testing / automation inventory` | `## Overview`
- **Tóm tắt:** Structured inventory: **ownership paths that contain FTR-, Cypress-, or Scout-style test source** (not Jest units), a fixed **FTR / Cypress / Scout** table (counts + skips), **where tests run** (Buildkite plus Elastic Cloud / Appex QA where relevant), and o...

### `x-pack/solutions/security/plugins/security_solution/.agents/skills/test-plan-generator/SKILL.md` (350 dòng)
- **name:** test-plan-generator
- **description:** Use when the user asks to generate, create, update, or publish a test plan for a GitHub issue in the elastic/kibana security solution or a related Elastic planning repo (e.g. elastic/security-team).
- **Các mục chính:** `# Test Plan Generator`
- **Tóm tắt:** Generates comprehensive test plans from GitHub issues and posts them as comments. Navigates the full issue context: parent epics, sub-issues, linked PRs, Figma designs, and images.

### `x-pack/solutions/security/plugins/security_solution/.agents/skills/test-plan-triage/SKILL.md` (146 dòng)
- **name:** test-plan-triage
- **description:** >
- **Các mục chính:** `# Test plan triage`
- **Tóm tắt:** Answers one question for one issue: does it need a test plan? When the answer is yes, it proposes adding the `Needs Test Plan` label and waits for the user's approval. When the answer is no, it proposes one fixed-format comment on the issue, so the next per...

## plane (5)

### `.claude/skills/branch-name/SKILL.md` (67 dòng)
- **name:** branch-name
- **description:** Use when starting a new branch or renaming an existing one — produces a branch name in the format `<type>/<work-item-id>-<short-description>` that's compatible with the create-pull-request skill's work item ID extraction.
- **Các mục chính:** `# Branch Naming`
- **Tóm tắt:** Create branch names that follow the convention `<type>/<work-item-id>-<short-description>`, where the work item ID can be cleanly extracted later (e.g., by the create-pull-request skill).

### `.claude/skills/create-pull-request/SKILL.md` (65 dòng)
- **name:** create-pull-request
- **description:** Use when creating a pull request for the current branch — gathers branch context, generates a PR description following the repo's pull_request_template.md, and creates the PR with a Plane work item ID prefix in the title.
- **Các mục chính:** `# Create PR`
- **Tóm tắt:** Create a pull request using the repo's PR template, a Plane work item ID as the title prefix, and a fully filled-out description based on the actual diff.

### `.claude/skills/react-doctor/SKILL.md` (50 dòng)
- **name:** react-doctor
- **description:** Use when finishing a feature, fixing a bug, before committing React code, or when the user types `/doctor`, asks to scan, triage, or clean up React diagnostics. Covers lint, accessibility, bundle size, architecture. Includes a regression check and a full local-triage workflow that fetches the canonical playbook.
- **version:** 1.1.0
- **Các mục chính:** `# React Doctor`
- **Tóm tắt:** Scans React codebases for security, performance, correctness, and architecture issues. Outputs a 0–100 health score.

### `.claude/skills/release-notes/SKILL.md` (200 dòng)
- **name:** release-notes
- **description:** Generate release notes for a Plane release PR in either `makeplane/plane-cloud` (date-based versioning, e.g. `release: vYY.MM.DD-N`) or `makeplane/plane-ee` (semver, e.g. `release: vX.Y.Z`). Reads PR commits, filters out noise, categorizes by conventional-commit type, optionally enriches via Plane MCP, and writes the result as the PR description in the GitHub Releases format.
- **Các mục chính:** `# Release Notes Generator`
- **Tóm tắt:** Generate structured release notes from a Plane release PR by parsing its commit list, then update the PR description. Output matches the format used on `github.com/makeplane/plane/releases` (e.g. [v1.2.0](https://github.com/makeplane/plane/releases/tag/v1.2...

### `.claude/skills/translate/SKILL.md` (618 dòng)
- **name:** translate
- **description:** Translate or update keys in packages/i18n/src/locales. Use whenever adding, changing, or reviewing strings across any target locale — enforces do-not-translate terminology, CLDR plural forms, placeholder/tag preservation, per-locale punctuation/register, and the AI-translation review workflow. Required reading before touching any *.json under src/locales.
- **Các mục chính:** `# Translate (Plane i18n)`
- **Tóm tắt:** Single source of truth for turning English UI strings into every target locale under `packages/i18n/src/locales/`. Follow this skill exactly — every mistake here ships to every user in that language.

## posthog (332)

### `.agents/skills/adding-activity-logging/SKILL.md` (134 dòng)
- **name:** adding-activity-logging
- **description:** Adds or changes activity logging (the audit trail) for a Django model in PostHog. Use when a model's writes must show in the Activity side panel or the advanced activity logs, when adding ModelActivityMixin, an ActivityScope, a model_activity_signal receiver, an activity describer, or field exclusions, when auditing which write paths of a model are logged, or when a change is missing from the activity log. Covers the receiver-module convention, writes the signal cannot see (QuerySet.update, bulk_create), the actor outside requests, and product models on a separate database. Trigger terms - activity log, audit log, audit trail, ModelActivityMixin, log_activity, changes_between, activity describer, who changed this.
- **Các mục chính:** `# Adding activity logging`
- **Tóm tắt:** Read docs/internal/activity-logging.md (`../../../docs/internal/activity-logging.md`) first. It carries the pipeline, the file locations, and the reasons. This skill carries the workflow and the gates.

### `.agents/skills/adding-api-scopes/SKILL.md` (98 dòng)
- **name:** adding-api-scopes
- **description:** Guidance for adding an API scope object to the posthog/scopes/ package and making it work for personal API keys, OAuth tokens and MCP clients. Use when adding a scope object, exposing a viewset or MCP tool to tokens, moving a viewset off scope_object = "INTERNAL", deciding if a scope is internal, OAuth-hidden or privileged, choosing a scope group, renaming or splitting a scope object, reading the scope list in Python, the frontend or the MCP server, or when a scope test fails in scopes.test.ts, test_scopes.py or tool-filtering.test.ts. Trigger terms: new scope, APIScopeObject, ScopeObjectEnumApi, scope_object, required_scopes, API_SCOPES, API_SCOPE_GROUPS, mcp scopes, OAuth scopes, personal API key scope.
- **Các mục chính:** `# Adding an API scope`
- **Tóm tắt:** A scope has two parts: an object and an action, as in `feature_flag:read`. Adding a scope means adding a scope object, such as `feature_flag`. It gives tokens `feature_flag:read` and `feature_flag:write`. `posthog/scopes/catalog.py` is the source of the obj...

### `.agents/skills/adding-dashboard-v2-custom-content/SKILL.md` (64 dòng)
- **name:** adding-dashboard-v2-custom-content
- **description:** >
- **Các mục chính:** `# Adding custom content to a dashboards v2 tile`
- **Tóm tắt:** A custom content is a product's own React component shown in a tile. The tile draws the frame (title, menu, error boundary), and the document saves only the content's name, such as `{ type: 'custom', config: { content: 'web-analytics/browser-filter' } }`.

### `.agents/skills/adding-dashboard-v2-panel-types/SKILL.md` (97 dòng)
- **name:** adding-dashboard-v2-panel-types
- **description:** >
- **Các mục chính:** `# Adding a dashboards v2 panel type`
- **Tóm tắt:** A panel type is the content a tile shows, such as a chart or markdown. The tile owns the frame: title, description, menu, dragging, resizing and the error boundary. Read `products/dashboards_v2/.agents/primitives.md`, `.agents/performance.md` and `.agents/f...

### `.agents/skills/adding-inbound-webhooks/SKILL.md` (113 dòng)
- **name:** adding-inbound-webhooks
- **description:** >
- **Các mục chính:** `# Adding an inbound webhook`
- **Tóm tắt:** Every webhook a third party sends to PostHog goes through `posthog/ingress/`. Read posthog/ingress/README.md (`../../../posthog/ingress/README.md`) for the transport contract and the package reference. This skill is the decision tree and the checklists.

### `.agents/skills/adding-inbox-sources/SKILL.md` (97 dòng)
- **name:** adding-inbox-sources
- **description:** Add a data warehouse table as a Self-driving Inbox signal source (the feature that ships GitHub, Linear, Zendesk, Jira, PagerDuty, Sentry, Snyk, Canny and others). A source syncs one warehouse table of actionable records (issues, tickets, conversations, incidents, findings, feedback, reviews) and the signals pipeline turns new rows into signals. Use when asked to "add a new inbox/self-driving source", "make <vendor> a signal source", or to find which warehouse sources could become signal sources. Covers candidate discovery, the backend emitter and registry, the signals frontend source catalog, the optional context-mill wizard entry, and created_via attribution.
- **Các mục chính:** `# Adding a Self-driving Inbox source`
- **Tóm tắt:** The Self-driving Inbox connects a PostHog **data warehouse source** and syncs one table of actionable records. After each sync, the signals pipeline reads the new rows, filters them with an LLM actionability gate, and emits signals. The pipeline is driven b...

### `.agents/skills/adding-ingestion-warnings/SKILL.md` (121 dòng)
- **name:** adding-ingestion-warnings
- **description:** >
- **Các mục chính:** `# Adding ingestion warnings`
- **Tóm tắt:** Ingestion warnings tell customers their events were ingested with problems (or dropped). They are produced to the `clickhouse_ingestion_warnings` Kafka topic and land in two ClickHouse tables: v1 (`ingestion_warnings`) and v2 (`ingestion_warnings_v2`, which...

### `.agents/skills/adding-mcp-store-servers/SKILL.md` (82 dòng)
- **name:** adding-mcp-store-servers
- **description:** Add a third-party MCP server (Linear, Notion, GitHub, ...) to the PostHog MCP store catalog. Use when asked to "add X to the MCP store", expand the MCP server marketplace, or fix a broken catalog entry. Covers finding the vendor's remote MCP endpoint, probing it (handshake, OAuth discovery, DCR), authoring the catalog entry in products/mcp_store/backend/catalog.py, verification tiers, and the operator handoff for servers without Dynamic Client Registration.
- **Các mục chính:** `# Adding a server to the MCP store`
- **Tóm tắt:** The MCP store catalog is code: one entry in `products/mcp_store/backend/catalog.py` per server. On deploy, `sync_mcp_server_templates` upserts entries into `MCPServerTemplate` rows in every environment — there are no data migrations, no icon assets, and no...

### `.agents/skills/adding-personhog-rpc/SKILL.md` (163 dòng)
- **name:** adding-personhog-rpc
- **description:** >
- **Các mục chính:** `# Adding a personhog RPC`
- **Tóm tắt:** This skill walks through adding a new RPC end-to-end: proto definition, code generation, Rust implementation, and client updates.

### `.agents/skills/adding-product-alerting/SKILL.md` (114 dòng)
- **name:** adding-product-alerting
- **description:** >
- **Các mục chính:** `# Adding and extending product alerting`
- **Tóm tắt:** > [!IMPORTANT] > Use this skill as the recommended engineering starting point whenever a PostHog product is considering adding alerting. Start here before creating a product-local alert framework.

### `.agents/skills/adding-project-secret-api-key-auth/SKILL.md` (99 dòng)
- **name:** adding-project-secret-api-key-auth
- **description:** How to gate a PostHog API endpoint with project secret API key (PSAK) auth — a project-scoped, user-less service credential. Use when adding PSAK support to a viewset action, allowing a new scope for PSAKs, handling synthetic users (ProjectSecretAPIKeyUser), or choosing PSAK-aware rate throttles. Trigger terms: PSAK, ProjectSecretAPIKey, project secret API key, phs_ token, service auth, programmatic endpoint auth.
- **Các mục chính:** `# Adding project secret API key (PSAK) auth to an endpoint` | `## What a PSAK is`
- **Tóm tắt:** A `ProjectSecretAPIKey` is a project-scoped, user-less service credential (`posthog/models/project_secret_api_key.py`). It behaves like a personal API key but survives users leaving the project, carries its own scopes, and authenticates as a synthetic user...

### `.agents/skills/adding-today-highlights/SKILL.md` (70 dòng)
- **name:** adding-today-highlights
- **description:** Add a "For you today" highlight source, the rule that turns a product's facts into items on the Today home page (firing alerts, flags that lose reach, ticket SLA breaches, workflow failures). Use when asked to "add a Today highlight", "show X in For you today", "surface X on the home page", or when changing an existing source's query, thresholds, copy or icon. Covers where the rule and its declaration live, the highlights facade contract, scopes, caching, ranking inputs, tests, and the frontend icon.
- **Các mục chính:** `# Adding a Today highlight source`
- **Tóm tắt:** Today ranks facts that other products find and shows the best few in "For you today". The product that owns the data owns its source: the query, the thresholds, and the copy. The foundation product `products/highlights/` owns the contract and the shared hel...

### `.agents/skills/adopting-generated-api-types/SKILL.md` (220 dòng)
- **name:** adopting-generated-api-types
- **description:** Use when migrating frontend code from manual API client calls (`api.get`, `api.create`, `api.surveys.get`, `api.dashboards.list`, `new ApiRequest()`) and handwritten TypeScript interfaces to generated API functions and types. Triggers on files importing from `lib/api`, files with `api.get<`, `api.create<`, `api.<entity>.<method>`, manual interface definitions that duplicate backend serializers, or any frontend file that constructs API URLs by hand. Covers the full replacement workflow — finding the generated equivalent, swapping imports, adapting call sites, and removing dead manual types.
- **Các mục chính:** `# Adopting generated API types` | `## Overview`
- **Tóm tắt:** PostHog generates TypeScript API client functions and types from Django serializers via the OpenAPI pipeline:

### `.agents/skills/analyzing-experiment-precompute-canary/SKILL.md` (229 dòng)
- **name:** analyzing-experiment-precompute-canary
- **description:** >
- **Các mục chính:** `# Analyzing the experiment precompute canary` | `## Job to be done`
- **Tóm tắt:** Tell the user, with evidence, whether experiment **precomputed results are consistent in production** — in **both** prod-US and prod-EU — and when they aren't, hand them an actionable report: which metric diverged, by how much, which divergence class it is,...

### `.agents/skills/analyzing-experiment-query-performance/SKILL.md` (281 dòng)
- **name:** analyzing-experiment-query-performance
- **description:** >
- **Các mục chính:** `# Analyzing experiment query performance`
- **Tóm tắt:** The `/experiments/staff` scene (staff-only UI, "Experiments staff tools") is backed by a set of GET endpoints that are also callable directly with a personal API key. They return the exact data the UI renders, sourced from ClickHouse `query_log_archive`

### `.agents/skills/analyzing-insights-across-teams/SKILL.md` (79 dòng)
- **name:** analyzing-insights-across-teams
- **description:** >
- **Các mục chính:** `# Analyzing insights across teams`
- **Tóm tắt:** `system.*` entity tables (e.g. `system.insights`) are scoped to the current project, and the generic `execute-sql` guidance says other teams' data is inaccessible. For the dogfood project (US project 2) that is not the whole story: production Postgres table...

### `.agents/skills/announcing-behavior-changes/SKILL.md` (141 dòng)
- **name:** announcing-behavior-changes
- **description:** >
- **Các mục chính:** `# Announcing behavior changes`
- **Tóm tắt:** Some fixes correct wrong behavior but change what a user sees. The number moves, the chart shifts, the count drops. Nothing is broken, but from the user's side it is indistinguishable from a regression, and they have no way to find out why.

### `.agents/skills/auditing-warehouse-source-coverage/SKILL.md` (213 dòng)
- **name:** auditing-warehouse-source-coverage
- **description:** Audit already-implemented Data warehouse import sources for endpoints, schemas, and tables the vendor's API offers but we never wired up. Use when asked whether a source is missing endpoints, to find new endpoints a vendor has added since a source was built, to refresh COVERAGE_GAPS.md, to prioritize which source to deepen next, or to check coverage before an integration review. Covers dumping our real endpoint inventory credential-free, ranking sources by production adoption, diffing against vendor OpenAPI/GraphQL specs, and recording findings. Not for implementing a source (use implementing-warehouse-sources), adding a vendor API version (warehouse-source-new-version), or writing source docs (documenting-warehouse-sources).
- **Các mục chính:** `# Auditing warehouse source endpoint coverage`
- **Tóm tắt:** Finds **endpoint gaps in sources that already work**: the vendor exposes an object users want, and we never added a table for it.

### `.agents/skills/authenticating-to-clickhouse/SKILL.md` (21 dòng)
- **name:** authenticating-to-clickhouse
- **description:** Authenticate a new or changed service to ClickHouse with the rotating ch-podauth ServiceAccount token instead of a static password. Use when adding a service, sidecar, or container that reads or writes ClickHouse, adding a new ClickHouseUser, or hand-building a ClickHouse pool or client for a custom timeout or setting. Covers the token-aware default path (sync_execute, get_client), the rule that a custom pool must pass credential_provider or it silently stays on the static password, wiring the username so the user does not fall back to the pod's CLICKHOUSE_USER, and the deploy-side companion in the charts repo. Not for converting an already-deployed user off a static password.
- **Các mục chính:** `# Authenticating to ClickHouse`
- **Tóm tắt:** A service authenticates to ClickHouse with a short-lived ServiceAccount token, validated by the ch-podauth bridge, not a static password. The token rotates, so the client reads it on each use. Read `posthog/clickhouse/client/AGENTS.md` for the full recipe a...

### `.agents/skills/authoring-ci-workflows/SKILL.md` (672 dòng)
- **name:** authoring-ci-workflows
- **description:** >
- **Các mục chính:** `# Authoring CI workflows`
- **Tóm tắt:** Before you propose a change to CI, check things already tried (`../../../docs/internal/ci-things-already-tried.md`) for the idea. It records what was measured, and why some good-sounding changes were reverted or rejected.

### `.agents/skills/building-dagster-jobs/SKILL.md` (77 dòng)
- **name:** building-dagster-jobs
- **description:** Design, change, or review a Dagster job, op, asset, schedule, or sensor in PostHog (`posthog/dags/`, `products/*/dags/`). Use before adding a job or a fan-out (`DynamicOut`, `.map()`, `.collect()`), changing a schedule cadence or a sensor, splitting work into batches or shards, adding a retry policy or a failure hook, or when a Dagster job costs too much, runs too long, or strands state after a failure. Covers the Dagster+ billing model (every op execution costs credits), the shared helpers in `posthog/dags/common` (`bounded_batches`, `run_in_processes`, `skip_if_already_running`, `dagster_tags`), the pitfalls that break runs or waste credits, and how to test jobs, schedules, and sensors. Trigger terms: dagster, op, job, asset, schedule, sensor, DynamicOut, fan-out, shard, batch, Dagster+ credits, dagster cost, re-execute from failure.
- **Các mục chính:** `# Building Dagster jobs`
- **Tóm tắt:** Setup, code locations, owners, Slack alerts, and local development live in posthog/dags/README.md (`../../../posthog/dags/README.md`). This skill is the design and review pass on top of it: how to shape a job so it is correct, recoverable, and cheap.

### `.agents/skills/building-on-capture-v1/SKILL.md` (161 dòng)
- **name:** building-on-capture-v1
- **description:** >
- **Các mục chính:** `# Building on capture v1`
- **Tóm tắt:** Capture v1 is the batch intake API that the v1 SDKs and PostHog's internal senders use. Legacy capture (`/batch`, `/e`, `/capture`, `/i/v0/e`) still serves older SDKs and stays supported, but new senders use v1.

### `.agents/skills/building-product-empty-states/SKILL.md` (135 dòng)
- **name:** building-product-empty-states
- **description:** Guide for adding a product setup empty state — the skippable first-run screen a product scene shows until real data arrives, built on the shared ProductEmptyState component. Use when adding an empty state or first-run/setup screen to a product scene, declaring `emptyState` on a `SceneExport`, writing a product setup-status detection logic, building an animated example-data preview widget, or deciding between the scene-level `ProductEmptyState` gate and an inline `ProductIntroduction` panel. Covers the `productSetupStatusLogic` single-layer contract, real-data detection rules, local-only skip semantics, wizard commands, and design tokens.
- **Các mục chính:** `# Building product empty states`
- **Tóm tắt:** Before a user has set a product up, its scene should show a setup empty state: the product pitch and install command on the left, an animated preview of the product filled with realistic example data on the right. The shared component lives in `frontend/src...

### `.agents/skills/building-the-toolbar/SKILL.md` (110 dòng)
- **name:** building-the-toolbar
- **description:** Builds, watches, checks and verifies the PostHog toolbar in both of its forms, the floating toolbar that posthog-js loads on customer pages and the browser extension that shows the toolbar in a Chrome side panel. Use when changing anything under frontend/src/toolbar/ (floating toolbar or extension), frontend/toolbar-config.mjs, or the toolbar build and guard scripts, or when asked to build, watch, load unpacked, or test the toolbar or the toolbar extension in a browser. Covers `pnpm build:toolbar-all` and `pnpm watch:toolbar-all`, the check-toolbar-size, check-toolbar-graph and check-toolbar-csp-eval guards, why both forms must be built and kept in sync, how to check each one in a real browser, and when an extension change needs a Sampo changeset to reach the Chrome Web Store.
- **Các mục chính:** `# Building the toolbar`
- **Tóm tắt:** One source tree, `frontend/src/toolbar/`, ships in two forms. Both builds live in `frontend/toolbar-config.mjs` and share its toolbar module plugin, which swaps app modules for the toolbar's shims and keeps denylisted packages out.

### `.agents/skills/calling-the-ai-gateway/SKILL.md` (61 dòng)
- **name:** calling-the-ai-gateway
- **description:** >
- **Các mục chính:** `# Calling the AI gateway`
- **Tóm tắt:** Gateway behavior (auth, billing, routing, providers, models) lives in [`PostHog/ai-gateway`](https://github.com/PostHog/ai-gateway). A change to what the gateway does lands there. This monorepo only calls it.

### `.agents/skills/clickhouse-migrations/SKILL.md` (198 dòng)
- **name:** clickhouse-migrations
- **description:** ClickHouse migration patterns and rules. Use when creating or modifying ClickHouse migrations.
- **Các mục chính:** `# ClickHouse Migrations`
- **Tóm tắt:** Read `posthog/clickhouse/migrations/AGENTS.md` for comprehensive patterns, cluster setup, examples, and ingestion layer details.

### `.agents/skills/creating-customer-analytics-account-widgets/SKILL.md` (83 dòng)
- **name:** creating-customer-analytics-account-widgets
- **description:** >
- **Các mục chính:** `# Creating Customer analytics account widgets`
- **Tóm tắt:** Account view widgets follow the composition pattern. A view is an ordered list of independent widgets. Shared code knows a widget only through its entry in `ACCOUNT_VIEW_COMPONENTS`. The Accounts guide (`../../../products/customer_analytics/frontend/compone...

### `.agents/skills/debugging-ci-failures/SKILL.md` (418 dòng`)
- **name:** debugging-ci-failures
- **description:** >
- **Các mục chính:** `# Debugging PostHog CI failures`
- **Tóm tắt:** Before you propose a change to CI, check things already tried (`../../../docs/internal/ci-things-already-tried.md`) for the idea. It records what was measured, and why some good-sounding changes were reverted or rejected.

### `.agents/skills/debugging-local-replay/SKILL.md` (157 dòng)
- **name:** debugging-local-replay
- **description:** >
- **Các mục chính:** `# Debugging local session replay`
- **Tóm tắt:** When a developer says "local replay isn't working" or "recordings aren't showing up", work through these layers in order. The local replay pipeline has several moving parts and failures are usually silent.

### `.agents/skills/debugging-local-task-agent-runs/SKILL.md` (117 dòng)
- **name:** debugging-local-task-agent-runs
- **description:** Debug the output of local PostHog task runs: the wizard cloud-run path that executes inside a Docker sandbox under the local Temporal `process-task` workflow (the wizard that integrates PostHog, then the coding agent that commits and opens the PR). Use when a local run looks stuck, failed, or silent, or when you need to read the wizard or agent logs. Covers the `.env.local` keys and the `ai_gateway` capability required for cloud runs locally, finding the task UUID (docker ps, temporal CLI, Temporal UI at localhost:8081), tailing live logs inside the sandbox container (`/tmp/posthog-wizard.log`, `/tmp/agent-server.log`), and reading the durable per-run console log from object storage after the sandbox is torn down. Trigger terms: task-sandbox, run_wizard, agent-server, process-task, SANDBOX_PROVIDER, AI_GATEWAY, cloud_run, posthog-wizard.log.
- **Các mục chính:** `# Debugging local task/agent runs`
- **Tóm tắt:** A "cloud run" of the Tasks product (e.g. the setup-wizard `cloud_run` endpoint) executes as the Temporal **`process-task`** workflow on the `development-task-queue`. Locally (`SANDBOX_PROVIDER=docker`) each run gets a **Docker sandbox container** in which t...

### `.agents/skills/debugging-mcp-analytics/SKILL.md` (349 dòng)
- **name:** debugging-mcp-analytics
- **description:** >
- **Các mục chính:** `# Debugging MCP analytics`
- **Tóm tắt:** **Product analytics for MCP servers.** A team ships an MCP server; the `@posthog/mcp` SDK wraps it in one line; every tool call, agent **intent**, and failure lands in PostHog as a `$mcp_*` event you can query, chart, alert on, and cluster — plus a dedicate...

### `.agents/skills/debugging-signals-pipeline/SKILL.md` (230 dòng)
- **name:** debugging-signals-pipeline
- **description:** >
- **Các mục chính:** `# Debugging the signals pipeline` | `## Pipeline flow` | `## Emitting test signals`
- **Tóm tắt:** Always clean up before re-emitting to avoid stale embeddings causing phantom report matches.

### `.agents/skills/debugging-table-access-denied/SKILL.md` (19 dòng)
- **name:** debugging-table-access-denied
- **description:** >-
- **Các mục chính:** `# Debugging "You don't have access to table"`
- **Tóm tắt:** `TableAccessDeniedError` (`posthog/hogql/errors.py`, code `table_access_denied`) means the query referenced a table that access control removed from the HogQL schema. The mechanism — how and why tables get removed — is documented in `posthog/hogql/ACCESS_C...

### `.agents/skills/depot-ci/SKILL.md` (451 dòng)
- **name:** depot-ci
- **description:** >
- **Các mục chính:** `# Depot CI`
- **Tóm tắt:** Depot CI is a programmable CI system for engineers and agents. Workflows in Depot CI run entirely on Depot compute with built-in job visibility, debuggability, and control. GitHub Actions is the first syntax Depot CI supports: migrate your existing GitHub A...

### `.agents/skills/depot-container-builds/SKILL.md` (306 dòng)
- **name:** depot-container-builds
- **description:** >
- **Các mục chính:** `# Depot Container Builds`
- **Tóm tắt:** Depot runs Docker image builds on remote high-performance builders (16 CPU, 32 GB RAM, NVMe SSD cache). `depot build` is a drop-in replacement for `docker build` / `docker buildx build`. `depot bake` replaces `docker buildx bake`.

### `.agents/skills/depot-github-runners/SKILL.md` (256 dòng)
- **name:** depot-github-runners
- **description:** >
- **Các mục chính:** `# Depot GitHub Actions Runners`
- **Tóm tắt:** Depot provides managed, ephemeral, single-tenant GitHub Actions runners. Drop-in replacement for GitHub-hosted runners — change the `runs-on` label and everything else stays the same.

### `.agents/skills/developing-subscriptions/SKILL.md` (143 dòng)
- **name:** developing-subscriptions
- **description:** >
- **Các mục chính:** `# Developing subscriptions`
- **Tóm tắt:** Use this skill for a change to the Subscriptions product or its delivery system.

### `.agents/skills/developing-the-cli/SKILL.md` (113 dòng)
- **name:** developing-the-cli
- **description:** >
- **Các mục chính:** `# Developing the CLI`
- **Tóm tắt:** PostHog has two command lines in this repo:

### `.agents/skills/django-migrations/SKILL.md` (170 dòng)
- **name:** django-migrations
- **description:** Django migration patterns and safety workflow for PostHog. Use when creating, adjusting, or reviewing Django/Postgres migrations, including non-blocking index/constraint changes, multi-phase schema changes, data backfills, migration conflict rebasing, and product model moves that require SeparateDatabaseAndState. Also use for any deletion or removal of a model, table, column, product, or app — including deleting migration files or retiring a feature — even when no migration is written.
- **Các mục chính:** `# Django migrations`
- **Tóm tắt:** Before you propose a change to the migration history or to how migrations run, check [things already tried (`../../../docs/internal/ci-things-already-tried.md`). It records the closed attempts at squashing the history and at the Person table cutover.

### `.agents/skills/django-startup-time/SKILL.md` (42 dòng)
- **name:** django-startup-time
- **description:** >
- **Các mục chính:** `# Django startup time`
- **Tóm tắt:** Full background — the four mechanisms (lazy router, model registration, receiver wiring, boot GC window), the regression guards, how to add code without regressing them, how to measure, and the detailed trap write-ups: **docs/internal/django-startup-time.m...

### `.agents/skills/documenting-warehouse-sources/SKILL.md` (158 dòng)
- **name:** documenting-warehouse-sources
- **description:** Write or update the user-facing posthog.com documentation for a PostHog Data warehouse import source. Use when adding a new source doc, fixing an inconsistent or stub source doc, or standardizing the docs at contents/docs/cdp/sources. Covers the canonical template, shared snippets, the auto-rendered <SourceParameters /> and <SourceTables /> components, frontmatter, and the docsUrl/slug rule that prevents 404s.
- **Các mục chính:** `# Documenting Data warehouse sources`
- **Tóm tắt:** User-facing source docs live in the **posthog.com** repo (not this one) at `contents/docs/cdp/sources/<slug>.md`, served at both `/docs/cdp/sources/<slug>` and `/docs/data-warehouse/sources/<slug>`. This skill defines the one consistent shape every source doc

### `.agents/skills/editing-agents-md/SKILL.md` (118 dòng)
- **name:** editing-agents-md
- **description:** >
- **Các mục chính:** `# Editing AGENTS.md`
- **Tóm tắt:** The root `AGENTS.md` loads in full at the start of every session, in every tool that reads it. A line you add is paid for by every task in the repo, forever, whether or not that task touches the subject. So the question is never "is this true?" — it is "is...

### `.agents/skills/establishing-code-ownership/SKILL.md` (63 dòng)
- **name:** establishing-code-ownership
- **description:** Determine which PostHog team owns a file, directory, or code path, or enumerate all code a team owns (via distributed `owners.yaml`, `products/*/product.yaml`, and `.github/CODEOWNERS`). Use when assigning a reviewer, attributing a bug or slow query to a team, routing work, scoping a team-wide audit, or answering "who owns X" / "what does team Y own".
- **Các mục chính:** `# Establishing code ownership`
- **Tóm tắt:** Ownership is resolved by one tool — `hogli owners:*` — over distributed `owners.yaml` files. Don't re-parse the ownership files by hand; the resolver owns the semantics and is what CI enforces.

### `.agents/skills/exporting-recordings-to-customer-s3/SKILL.md` (125 dòng)
- **name:** exporting-recordings-to-customer-s3
- **description:** >
- **Các mục chính:** `# Exporting recordings to a customer's S3 bucket`
- **Tóm tắt:** Read [the export README (`../../../products/replay/backend/temporal/export_recordings/README.md`) first. It explains the run, the bucket layout, the file format and what the customer sets up.

### `.agents/skills/extending-hobby-smoke-tests/SKILL.md` (102 dòng)
- **name:** extending-hobby-smoke-tests
- **description:** Design, extend, review, or debug PostHog Hobby end-to-end smoke tests in bin/hobby-ci.py and .github/workflows/ci-hobby.yml. Use when adding an ingestion round trip, deciding whether a product belongs in Hobby CI, changing the CI Hobby service topology or API-key scopes, or diagnosing a smoke test that captures data but cannot query it.
- **Các mục chính:** `# Extending Hobby smoke tests`
- **Tóm tắt:** Treat Hobby CI as proof that a supported Hobby install works across real process boundaries. Keep each check small, strong, and limited to a stable product surface.

### `.agents/skills/extending-personhog-test-harness/SKILL.md` (91 dòng)
- **name:** extending-personhog-test-harness
- **description:** >
- **Các mục chính:** `# Extending the personhog test harness`
- **Tóm tắt:** The harness (`rust/personhog-test-harness/`, see its README for usage) spawns a real personhog stack and asserts one invariant three ways: **every acked write is visible afterwards** — live via read-your-write probers, at end-of-run via strong reads, and du...

### `.agents/skills/extending-the-admin-console/SKILL.md` (65 dòng)
- **name:** extending-the-admin-console
- **description:** Add or change what staff see and do in PostHog Admin, the staff console at /admin/console/. Use when adding a panel to a project page, a staff action (an operation), or a cross-project report (a tool) in a `console.py`, when moving a button, view or page out of Django admin into the console, or when asked to "add an admin action", "add a staff tool", "show X to support in admin", or to touch `posthog/admin/console/` or `posthog/templates/admin_console/`. Covers choosing panel vs tool vs Django admin, the data-only contract, copy, danger operations, replacing the old Django admin entry point, and the checks before calling it done.
- **Các mục chính:** `# Extending the admin console`
- **Tóm tắt:** PostHog Admin is a shared surface. Every team adds to it, and staff use it under pressure, often while a customer waits. Consistency is the feature: a panel that looks and reads like every other panel is one staff can use without thinking. Read `posthog/ad...

### `.agents/skills/fixing-flaky-tests/SKILL.md` (320 dòng)
- **name:** fixing-flaky-tests
- **description:** >
- **Các mục chính:** `# Fixing flaky tests`
- **Tóm tắt:** Before you propose a change to how the suite runs in CI, check [things already tried (`../../../docs/internal/ci-things-already-tried.md`). It records measured verdicts on test parallelism, sharding, and coverage-based selection, so a rejected approach is not...

### `.agents/skills/formatting-slack-messages/SKILL.md` (152 dòng)
- **name:** formatting-slack-messages
- **description:** >
- **Các mục chính:** `# Formatting Slack messages`
- **Tóm tắt:** Build a layout that makes the result, its context, and the next action clear. This workflow adapts Slack's official Block Kit skill. It is self-contained; another installed skill is not required. See sources (`references/block-selection.md#sources-and-attri...

### `.agents/skills/gating-production-deploys/SKILL.md` (99 dòng`)
- **name:** gating-production-deploys
- **description:** >
- **Các mục chính:** `# Gating production builds and deploys`
- **Tóm tắt:** Container-image pushes and Charts deploy dispatches run from one canonical deploy repo, selected by the `CD_DEPLOY_ENABLED` variable. Gate every such step or it publishes/deploys from the wrong place.

### `.agents/skills/gating-sensitive-actions/SKILL.md` (91 dòng)
- **name:** gating-sensitive-actions
- **description:** Use when deciding whether an endpoint, settings section, or UI flow should require recent authentication (re-auth), when adding `TimeSensitiveActionPermission` or its exemptions (`time_sensitive_allow_if_only_fields`, `time_sensitive_exclude_actions`, `time_sensitive_allow_actions`), when wrapping a page or settings section in `TimeSensitiveAuthenticationArea`, when an API read returns secret material, or when a write fails with `sensitive_action_required_reauth`. Carries the product decision: reads stay open, only sensitive writes need a fresh session, and the backend enforces it; organization settings are the one area gated on navigation. Covers how the frontend opens the re-auth modal and retries the failed request, and how to test a new gate. Trigger terms: re-auth, reauthenticate, reauthentication, sensitive session, fresh session, sudo mode, step-up, TimeSensitiveActionPermission, TimeSensitiveAuthenticationArea, sensitive_action_required_reauth.
- **Các mục chính:** `# Gating sensitive actions behind re-authentication`
- **Tóm tắt:** A session cookie that is older than `SESSION_SENSITIVE_ACTIONS_AGE` (2 hours by default) can still read everything, but it cannot do sensitive writes until the user re-authenticates. This skill says which writes count as sensitive, where the gate goes, and...

### `.agents/skills/generating-clickhouse-query-performance-reports/SKILL.md` (255 dòng)
- **name:** generating-clickhouse-query-performance-reports
- **description:** >
- **Các mục chính:** `# Generating ClickHouse query performance reports`
- **Tóm tắt:** This skill is the _methodology_ for investigating slow ClickHouse queries and writing up a performance report. It pairs with `querying-production-databases` (`../querying-production-databases/SKILL.md`), which is the _mechanism_ (the PostHog MCP's direct-que...

### `.agents/skills/hogli/SKILL.md` (54 dòng)
- **name:** hogli
- **description:** >
- **Các mục chính:** `# hogli - PostHog Developer CLI`
- **Tóm tắt:** Unified CLI for PostHog development. Wraps all repo scripts, bin commands, and tooling behind a single entry point. There is no Makefile — hogli is the equivalent.

### `.agents/skills/implementing-mcp-tools/SKILL.md` (299 dòng)
- **name:** implementing-mcp-tools
- **description:** Guide for exposing PostHog product endpoints as MCP tools. Use when creating new or updating API endpoints, adding MCP tool definitions, scaffolding YAML configs, or writing serializers with good descriptions. Covers the full pipeline from Django serializer to generated TypeScript tool handler.
- **Các mục chính:** `# Implementing MCP tools`
- **Tóm tắt:** Read the full guide at docs/published/handbook/engineering/ai/implementing-mcp-tools.md (`../../../docs/published/handbook/engineering/ai/implementing-mcp-tools.md`).

### `.agents/skills/implementing-mcp-ui-apps/SKILL.md` (367 dòng)
- **name:** implementing-mcp-ui-apps
- **description:** Guide for adding MCP UI apps — interactive visualizations that render tool results in MCP clients like Claude Desktop. Use when adding a new detail or list view for an MCP tool, creating view components in products/*/mcp/apps/, or linking tools to UI apps via YAML.
- **Các mục chính:** `# Implementing MCP UI apps`
- **Tóm tắt:** MCP UI apps are interactive React visualizations that render alongside tool results in MCP clients (e.g. Claude Desktop). They're built with the Quill component library and served via Cloudflare Workers Static Assets.

### `.agents/skills/implementing-warehouse-sources/SKILL.md` (1095 dòng)
- **name:** implementing-warehouse-sources
- **description:** Implement and extend PostHog Data warehouse import sources. Use when adding a new source under products/warehouse_sources/sources/ (or changing one there or under products/warehouse_sources/backend/temporal/data_imports/sources), adding datasets/endpoints to an existing source, or adding incremental sync, resumable imports, webhook ingestion, pagination, credentials validation, and source tests.
- **Các mục chính:** `# Implementing Data warehouse sources`
- **Tóm tắt:** Use this skill when building or updating Data warehouse sources. New sources go in the `products/warehouse_sources/sources/` tree, one directory per vendor (`products/warehouse_sources/sources/AGENTS.md`). Shared code (`common/`) and the vendors that other...

### `.agents/skills/improving-drf-endpoints/SKILL.md` (186 dòng)
- **name:** improving-drf-endpoints
- **description:** Use when editing, reviewing, or auditing DRF viewsets and serializers in PostHog. Triggers on files in posthog/api/, products/*/backend/api/, products/*/backend/presentation/, or any file importing rest_framework. Covers field typing, schema annotations, enum collision fixes, and OpenAPI spec quality — everything that flows downstream into generated TypeScript types and MCP tools.
- **Các mục chính:** `# Improving DRF Endpoints`
- **Tóm tắt:** Before you propose a contract test against the generated OpenAPI schema, check things already tried (`../../../docs/internal/ci-things-already-tried.md`). Six PRs took that idea, and none merged.

### `.agents/skills/improving-mcp-tools/SKILL.md` (99 dòng)
- **name:** improving-mcp-tools
- **description:** >
- **Các mục chính:** `# Improving MCP tools`
- **Tóm tắt:** An MCP server gets better only in ways you can measure. This skill is the campaign procedure: score the current agent experience, fix the biggest problem, re-score, and only ship changes the numbers justify. It is the operating manual for the "improve my MC...

### `.agents/skills/ingestion-pipeline-doctor-nodejs/SKILL.md` (73 dòng)
- **name:** ingestion-pipeline-doctor-nodejs
- **description:** >
- **Các mục chính:** `# Pipeline Doctor`
- **Tóm tắt:** Quick reference for PostHog's ingestion pipeline framework and its convention-checking agents.

### `.agents/skills/instrumenting-first-party-metrics/SKILL.md` (84 dòng)
- **name:** instrumenting-first-party-metrics
- **description:** How to instrument PostHog's own Metrics product from PostHog-owned code — record counters, gauges, and histograms that land in posthog.metrics, the same way customers do. Use when adding application metrics in this monorepo (web, Celery, Temporal), when asked to push or ship metrics into posthog metrics, or when unsure whether the SDK in this environment supports posthog.metrics yet. Covers the environment decision (SDK-first per the public docs, OTel fallback when the SDK path is not available), the exact version gates per SDK, what is already wired internally, and how to validate metrics actually arrive.
- **Các mục chính:** `# Instrumenting first-party metrics`
- **Tóm tắt:** Goal: get application metrics from PostHog's own code into the **PostHog Metrics product** (`posthog.metrics` table, Metrics UI), the same way customers do. Follow the [public docs](https://posthog.com/docs/metrics/installation) wherever possible; use OTel...

### `.agents/skills/integrating-with-posthog-ai/SKILL.md` (68 dòng)
- **name:** integrating-with-posthog-ai
- **description:** Wire a PostHog product surface into the PostHog AI agent from the frontend. Use when attaching scene or entity context, injecting instructions to steer the agent, reacting to the agent calling a tool, applying an agent edit back into an open form, or rendering a product tool card in a thread.
- **Các mục chính:** `# Integrating a product with PostHog AI`
- **Tóm tắt:** The user-facing doc is `products/posthog_ai/README.md` (`../../../products/posthog_ai/README.md`). This skill is how to _do_ the work: pick the right seam, avoid the two mistakes that matter, and stop before the deep end.

### `.agents/skills/isolating-product-facade-contracts/SKILL.md` (573 dòng)
- **name:** isolating-product-facade-contracts
- **description:** Plan and execute product isolation migrations to a facade plus contract layer in PostHog, following the Visual review architecture. Use when a product still exposes internals (models/logic/views) across boundaries and needs migration toward contracts.py + facade/api.py + presentation separation, with a PR strategy that minimizes review latency and conflicts with parallel work.
- **Các mục chính:** `# Isolating a product with facade and contracts`
- **Tóm tắt:** Before you choose a product to isolate, check things already tried (`../../../docs/internal/ci-things-already-tried.md`). It records which product was the first candidate, and why the field test moved to another one.

### `.agents/skills/maintaining-python-tests/SKILL.md` (213 dòng)
- **name:** maintaining-python-tests
- **description:** >
- **Các mục chính:** `# Maintaining Python tests`
- **Tóm tắt:** Before you propose a change to how the suite runs in CI, check things already tried (`../../../docs/internal/ci-things-already-tried.md`). It records measured verdicts on test parallelism, sharding, and coverage-based selection, so a rejected approach is not...

### `.agents/skills/manage-dashboard-widgets/SKILL.md` (123 dòng)
- **name:** manage-dashboard-widgets
- **description:** >
- **Các mục chính:** `# Managing dashboard widgets`
- **Tóm tắt:** For **PostHog engineers** working on dashboard **widget tiles** in the repo.

### `.agents/skills/managing-dashboards/SKILL.md` (148 dòng)
- **name:** managing-dashboards
- **description:** >
- **Các mục chính:** `# Managing dashboards`
- **Tóm tắt:** Use this skill for a dashboard change that affects the dashboard platform, dashboard scene, or an existing non-widget tile type.

### `.agents/skills/managing-github-actions-secrets/SKILL.md` (83 dòng)
- **name:** managing-github-actions-secrets
- **description:** >
- **Các mục chính:** `# Managing GitHub Actions secrets for PostHog`
- **Tóm tắt:** PostHog centralizes all GitHub Actions secrets at the **organization** level and grants individual repositories access to them. Do not add secrets to a single repo, even if the secret is only consumed by one workflow today.

### `.agents/skills/merging-prs/SKILL.md` (215 dòng)
- **name:** merging-prs
- **description:** >
- **Các mục chính:** `# Merge a PR through the Trunk merge queue`
- **Tóm tắt:** Merges into `master` go **exclusively** through the [Trunk](https://trunk.io) merge queue. `gh pr merge` and the GitHub merge button are blocked by branch ruleset. To merge, you enqueue the PR with the `trunk` CLI, then watch it until Trunk lands it.

### `.agents/skills/modifying-taxonomic-filter/SKILL.md` (90 dòng)
- **name:** modifying-taxonomic-filter
- **description:** Guides safe, evidence-led changes to the TaxonomicFilter, PostHog's picker for events, actions, properties, cohorts, and more. Use when adding features, fixing bugs, removing groups or tabs, changing search, ordering, recents, pinning, empty states, loading or performance, or refactoring the picker. Indexes how users actually pick, known failure modes, the feature inventory, design principles, contested decisions, where to find evidence, and how to measure a change.
- **Các mục chính:** `# Modifying the TaxonomicFilter`
- **Tóm tắt:** The TaxonomicFilter is the picker users hit to choose any "thing PostHog knows about": events, properties, actions, cohorts, groups. It is the on-ramp into almost every analytics, flags and replay configuration. Code lives in `frontend/src/lib/components/Ta...

### `.agents/skills/monitoring-capture-service/SKILL.md` (213 dòng)
- **name:** monitoring-capture-service
- **description:** >
- **Các mục chính:** `# Monitoring the capture service`
- **Tóm tắt:** The capture service (`rust/capture/`) is PostHog's Rust HTTP intake. It authenticates, validates and limits events, then produces them to Kafka or WarpStream. One binary runs as four deployments, picked by `CAPTURE_MODE`.

### `.agents/skills/monitoring-ingestion-pipeline/SKILL.md` (457 dòng)
- **name:** monitoring-ingestion-pipeline
- **description:** >
- **Các mục chính:** `# Monitoring the ingestion pipeline with PostHog MCP`
- **Tóm tắt:** The ingestion pipeline (`nodejs/`) is PostHog's Node.js event processing layer. It consumes events from Kafka (produced by the capture service), runs them through processing steps (person resolution, group assignment, property overrides, etc.),

### `.agents/skills/optimizing-clickhouse-and-hogql-queries/SKILL.md` (172 dòng)
- **name:** optimizing-clickhouse-and-hogql-queries
- **description:** Workflow for optimizing ClickHouse and HogQL queries. Use when a HogQL query, query runner, insight, or report is too slow; when a hand-written ClickHouse query (via `sync_execute` or in a migration) is too slow; when ClickHouse times out or hits memory limits; when investigating a slow `system.query_log` row; or when reviewing a proposed HogQL printer change for performance. Covers extracting the ClickHouse SQL, common smells (`FROM ... FINAL`, `JSONExtract` over properties, missing skip indexes, self-joins, CTE blow-up), measuring against a real cluster, and applying the fix at the right layer (printer, query runner, or migration). Does NOT cover Postgres / Django ORM / app-database queries; for those use `profiling-slow-api-endpoints`.
- **Các mục chính:** `# Optimizing ClickHouse and HogQL queries`
- **Tóm tắt:** Optimizes **ClickHouse and HogQL queries** (HogQL compiles to ClickHouse), not Postgres / Django ORM. For an app-DB query (`Model.objects.filter(...)`), stop and use `profiling-slow-api-endpoints` (`../profiling-slow-api-endpoints/SKILL.md`); Step 0 has the...

### `.agents/skills/organizing-conversations-code/SKILL.md` (51 dòng)
- **name:** organizing-conversations-code
- **description:** >
- **Các mục chính:** `# Organizing conversations code`
- **Tóm tắt:** Conversations-specific layout. Repo-wide UI rules still apply — read writing-ui-components (`../writing-ui-components/SKILL.md`) for one-component-per-file, no barrels, and import sweeps. This skill owns _where in conversations_ a file goes.

### `.agents/skills/placing-product-frontend-code/SKILL.md` (60 dòng)
- **name:** placing-product-frontend-code
- **description:** >
- **Các mục chính:** `# Placing product frontend code`
- **Tóm tắt:** **A product's UI belongs in `products/<name>/frontend/`, not `frontend/src/scenes/<name>/`.**

### `.agents/skills/playwright-test/SKILL.md` (39 dòng)
- **name:** playwright-test
- **description:** Write a playwright test, make sure it runs, and is not flaky.
- **Tóm tắt:** Read @playwright/README.md for best practices, gotchas, and how to run tests.

### `.agents/skills/posthog-desktop/SKILL.md` (104 dòng)
- **name:** posthog-desktop
- **description:** >
- **Các mục chính:** `# Working in products/desktop`
- **Tóm tắt:** `products/desktop/` is the PostHog desktop app (Electron + agent framework), imported from the now-archived PostHog/code repo and kept as a **nested standalone workspace**: own `pnpm-workspace.yaml`, own lockfile, own Biome config, Node 22. It is excluded f...

### `.agents/skills/profiling-slow-api-endpoints/SKILL.md` (91 dòng)
- **name:** profiling-slow-api-endpoints
- **description:** >
- **Các mục chính:** `# Profiling slow API endpoints`
- **Tóm tắt:** Use this skill when a PostHog API request spends most of its time in Postgres or Python. For ClickHouse and HogQL, use `optimizing-clickhouse-and-hogql-queries` (`../optimizing-clickhouse-and-hogql-queries/SKILL.md`).

### `.agents/skills/qa-frontend/SKILL.md` (327 dòng)
- **name:** qa-frontend
- **description:** >
- **Các mục chính:** `# QA Frontend`
- **Tóm tắt:** Run the code, not just the diff. This is a repo-local skill for PostHog developers working on PostHog itself. It executes a bounded frontend QA loop against a local PostHog stack and operates in one of three modes:

### `.agents/skills/qa-team/SKILL.md` (364 dòng)
- **name:** qa-team
- **description:** >
- **Các mục chính:** `# QA Team: Multi-Agent Code Review`
- **Tóm tắt:** A team of specialist agents independently review the current branch's changes against real incident patterns. Their findings are synthesized into a single report with convergence analysis.

### `.agents/skills/querying-local-postgres/SKILL.md` (166 dòng)
- **name:** querying-local-postgres
- **description:** Run read-only SQL against the local Postgres app database (SELECT, EXPLAIN, EXPLAIN ANALYZE on SELECT). Default local URL postgres://posthog:posthog@localhost:5432/posthog; else DATABASE_URL. Use when querying the local DB, inspecting tables, debugging data, or analyzing query plans. Mutations are strictly forbidden.
- **Các mục chính:** `# Querying local Postgres (READ-ONLY) — PostHog repo`
- **Tóm tắt:** User's query: $ARGUMENTS

### `.agents/skills/querying-production-databases-via-metabase/SKILL.md` (293 dòng)
- **name:** querying-production-databases-via-metabase
- **description:** >
- **Các mục chính:** `# Querying production databases via Metabase`
- **Tóm tắt:** > [!NOTE] > The default path is the `querying-production-databases` (`../querying-production-databases/SKILL.md`) skill, which runs queries through the PostHog MCP with no SSO step. > Use Metabase only for what that path cannot do: Postgres query plans, the...

### `.agents/skills/querying-production-databases/SKILL.md` (218 dòng)
- **name:** querying-production-databases
- **description:** >
- **Các mục chính:** `# Querying production databases`
- **Tóm tắt:** PostHog runs two separate instances: US and EU. Each one has an internal project that holds **direct-connect SQL sources**: read-only, live connections to that region's production ClickHouse and Postgres. `execute-sql` with a `connectionId` sends a query to...

### `.agents/skills/querying-tophog/SKILL.md` (215 dòng)
- **name:** querying-tophog
- **description:** >
- **Các mục chính:** `# Querying tophog`
- **Tóm tắt:** tophog is the ingestion pipeline's heavy-hitter tracker: workers accumulate per-key aggregates (counts, timers) in memory and periodically flush them to the `tophog` ClickHouse table via Kafka (`clickhouse_tophog` topic). It answers "which actor is responsi...

### `.agents/skills/react-doctor/SKILL.md` (41 dòng)
- **name:** react-doctor
- **description:** Diagnose and fix React codebase health issues. Use when reviewing React code, fixing performance problems, auditing security, or improving code quality.
- **version:** 1.0.0
- **Các mục chính:** `# React Doctor`
- **Tóm tắt:** Scans your React codebase for security, performance, correctness, and architecture issues. Outputs a 0-100 score with actionable diagnostics.

### `.agents/skills/recording-demo-videos/SKILL.md` (128 dòng)
- **name:** recording-demo-videos
- **description:** >
- **Các mục chính:** `# Recording demo videos`
- **Tóm tắt:** A demo video shows a feature working, from the first click to the proof that it worked. The recorder drives the real app on the local stack, so what the viewer sees is what the code does. It writes a short MP4, usually under a minute, a contact sheet of fra...

### `.agents/skills/recreating-fork-prs/SKILL.md` (131 dòng)
- **name:** recreating-fork-prs
- **description:** >
- **Các mục chính:** `# Re-creating fork pull requests`
- **Tóm tắt:** Depot CI never runs code from a fork, so a fork PR never gets the required `Backend CI on Depot / Test results` check and cannot merge. A maintainer re-creates the reviewed change on a branch in this repository. Pull requests from forks (`../../../docs/publ...

### `.agents/skills/replaying-failed-cdp-runs/SKILL.md` (83 dòng`)
- **name:** replaying-failed-cdp-runs
- **description:** >
- **Các mục chính:** `# Replaying failed CDP runs`
- **Tóm tắt:** The tool lives at `/admin/console/tools/replay-failed-runs/` on each region (`https://us.posthog.com`, `https://eu.posthog.com`). Staff open it; an agent builds the link and checks the result. The code is in `products/cdp/backend/console.py` and `products/c...

### `.agents/skills/requesting-mobile-releases/SKILL.md` (108 dòng)
- **name:** requesting-mobile-releases
- **description:** >
- **Các mục chính:** `# Requesting mobile releases`
- **Tóm tắt:** A merged release request is the release trigger. Mobile Release publishes it from `master` with no human gate. An `ota` request goes straight to the production channel that installed apps pull from. A `native` request submits both binaries to TestFlight and...

### `.agents/skills/reviewing-personhog-protocol/SKILL.md` (158 dòng)
- **name:** reviewing-personhog-protocol
- **description:** >
- **Các mục chính:** `# Reviewing personhog protocol changes`
- **Tóm tắt:** Protocol defects survive ordinary review because every component looks correct in isolation — the bugs live in compositions: an authority signal nobody observes during one await, a threshold that coincides with a detector's duration, a rarely-taken exit pat...

### `.agents/skills/reviewing-with-coderabbit/SKILL.md` (25 dòng)
- **name:** reviewing-with-coderabbit
- **description:** >
- **Các mục chính:** `# Reviewing with CodeRabbit (disabled)`
- **Tóm tắt:** This skill is switched off. PostHog Review reviews pull requests automatically in the repositories a project added in its Code review settings, for the authors its rules select. For the setup requirements, see the PostHog Review architecture guide (`../../....

### `.agents/skills/routing-outbound-api-calls/SKILL.md` (105 dòng`)
- **name:** routing-outbound-api-calls
- **description:** >
- **Các mục chính:** `# Routing outbound API calls`
- **Tóm tắt:** `posthog/egress/` owns every outbound third-party API call that needs a shared budget or telemetry. `posthog/egress/README.md` (`../../../posthog/egress/README.md`) is the reference for the mechanisms, and each domain's own `README.md` holds the facts about...

### `.agents/skills/run-posthog/SKILL.md` (148 dòng)
- **name:** run-posthog
- **description:** Start, inspect, and drive the PostHog dev stack. Use for /run and /verify on this repo — when asked to launch PostHog, check whether the stack is healthy, inspect a running process, or verify a UI change against the live app.
- **Tóm tắt:** PostHog is Django + Vite + Celery + plugin-server, backed by Postgres, ClickHouse, Kafka, Redis, and Temporal in Docker, fronted by an Envoy-style proxy at `http://localhost:8010`. The dev stack runs in detached mode under `phrocs` so the running processes...

### `.agents/skills/running-ci-preflight/SKILL.md` (51 dòng)
- **name:** running-ci-preflight
- **description:** >
- **Các mục chính:** `# Running ci:preflight`
- **Tóm tắt:** `hogli ci:preflight` scopes a curated set of checks to the files your branch touched — each mapped to a CI failure class that has taken master down — plus an always-on branch-freshness check. It is the pre-push counterpart to `hogli ci:insights` (what is _a...

### `.agents/skills/running-mobile-demo-flows/SKILL.md` (79 dòng)
- **name:** running-mobile-demo-flows
- **description:** >
- **Các mục chính:** `# Running mobile demo flows`
- **Tóm tắt:** The flows live in `products/mobile/.argent/flows/`. `demo-smoke` walks the inbox, a report, the hand-off sheet, decisions and chat in demo mode. `views-smoke` covers the Views tab. Both start and end on the sign-in screen with demo mode off, so a run can re...

### `.agents/skills/scene-menu-bar/SKILL.md` (176 dòng)
- **name:** scene-menu-bar
- **description:** Conventions for adding or editing the SceneMenuBar above a scene's <SceneTitleSection>. Use when adding new menu items, moving items between menus, gating behind feature flags, building a new scene's menubar, or wiring rich inputs (tags, combobox) into the bar.
- **Các mục chính:** `# SceneMenuBar conventions`
- **Tóm tắt:** PostHog scenes render a Mac-style menu bar above `<SceneTitleSection>` that consolidates ScenePanel actions into a discoverable, keyboard-navigable surface. This skill documents the taxonomy, the available primitives, and the wiring rules.

### `.agents/skills/security-audit/SKILL.md` (401 dòng)
- **name:** security-audit
- **description:** >
- **Các mục chính:** `# Security Audit`
- **Tóm tắt:** You are a senior application security engineer. You audit a change for exploitable vulnerabilities. You build a threat model for the change first. Then you assess the implementation against that model.

### `.agents/skills/sending-notifications/SKILL.md` (131 dòng)
- **name:** sending-notifications
- **description:** How to send real-time in-app notifications from PostHog backend code. Use when integrating notifications into a new feature, wiring up a notification source (alerts, comments, approvals, pipelines, issues), or choosing the right target type and priority for a notification.
- **Các mục chính:** `# Sending real-time notifications` | `## When to use this`
- **Tóm tắt:** You're adding notification support to a PostHog feature — for example, notifying a user when they're mentioned in a comment, when an alert fires, or when an approval is requested.

### `.agents/skills/setting-up-devbox/SKILL.md` (257 dòng)
- **name:** setting-up-devbox
- **description:** Starts, connects to, and troubleshoots a PostHog devbox, a remote Coder workspace for PostHog development that can also run the full stack, through `hogli devbox:*` commands. Use when asked to spin up or resume a devbox, open a shell or editor on it, run a command on it, mirror a local checkout to it (devbox:sync), give each git worktree its own box (devbox:worktree), run the PostHog app on it and share a link, clone, update, share, or free disk on a devbox, store gh or Claude Code tokens for it, or diagnose a failing devbox command (tailnet, DNS, Coder CLI version, SSH). Not for running the stack on the local machine or for changing the Coder template in posthog-cloud-infra.
- **Các mục chính:** `# Setting up a PostHog devbox`
- **Tóm tắt:** A devbox is a Coder workspace on EC2 for PostHog development. Drive it through `hogli devbox:*` and don't reimplement what those commands do. A new box has the repo at `~/posthog` on `master`, prewarmed dependencies, and Claude Code installed.

### `.agents/skills/setting-up-support-slack-locally/SKILL.md` (147 dòng)
- **name:** setting-up-support-slack-locally
- **description:** >
- **Các mục chính:** `# Setting up Support Slack locally`
- **Tóm tắt:** Slack is SaaS-only, so "local" means a throwaway Slack workspace + app whose OAuth and events reach your laptop. The job has one non-obvious idea that avoids almost every wall: **the OAuth connect and the event webhook have opposite reachability needs, so y...

### `.agents/skills/setup-web-tests/SKILL.md` (133 dòng)
- **name:** setup-web-tests
- **description:** Set up Python test environment in Claude Code for web where flox is unavailable. Use when you need to run backend tests and `uv sync` fails due to Python version mismatch.
- **Các mục chính:** `# Claude Code for web — test setup`
- **Tóm tắt:** This document describes how to set up and run Python tests in a Claude Code for web environment, where flox is not available.

### `.agents/skills/splitting-oversized-modules/SKILL.md` (173 dòng)
- **name:** splitting-oversized-modules
- **description:** >
- **Các mục chính:** `# Splitting oversized modules`
- **Tóm tắt:** A module nobody wants to open taxes every change in it, and agents pay that tax on every task because they do not carry knowledge between them. A 3000-line `logic.py` beside a 3000-line `test_logic.py` is roughly 55k input tokens of reading before a line ge...

### `.agents/skills/stacking-prs/SKILL.md` (142 dòng)
- **name:** stacking-prs
- **description:** >
- **Các mục chính:** `# Stacked PRs with `gh stack``
- **Tóm tắt:** Before you divide a change into layers, check things already tried (`../../../docs/internal/ci-things-already-tried.md`). It records when a stack cost more review effort than one PR.

### `.agents/skills/styling-sidebar-products/SKILL.md` (98 dòng)
- **name:** styling-sidebar-products
- **description:** >
- **Các mục chính:** `# Styling sidebar products`
- **Tóm tắt:** The sidebar reads every entry from the product manifests. An entry needs three things to look right: a category, an icon type that only it uses in the sidebar, and a color. Some categories share a gradient, so a new entry in one of them changes its neighbor...

### `.agents/skills/survey-sdk-audit/SKILL.md` (352 dòng)
- **name:** survey-sdk-audit
- **description:** Audit PostHog survey SDK features and version requirements, and implement survey changes across the backend, UI, and SDK repositories.
- **Các mục chính:** `# Surveys SDK Feature Audit Skill`
- **Tóm tắt:** Use this skill when auditing survey feature support across PostHog SDKs for `surveyVersionRequirements.ts`.

### `.agents/skills/testing-mcp-tools-locally/SKILL.md` (218 dòng)
- **name:** testing-mcp-tools-locally
- **description:** >
- **Các mục chính:** `# Testing managed migrations MCP tools locally` | `## Prerequisites`
- **Tóm tắt:** The dev environment must be running with Docker services healthy. The batch import support API and MCP tools require:

### `.agents/skills/triaging-merge-queue-failures/SKILL.md` (309 dòng)
- **name:** triaging-merge-queue-failures
- **description:** >
- **Các mục chính:** `# Triaging merge queue failures`
- **Tóm tắt:** One triage is one PR plus its latest Trunk queue attempt: establish the facts, walk the decision chart below, and end with a verdict and its action. Runs are either interactive (a developer asked about a kicked PR) or unattended (a scheduled sweep over rece...

### `.agents/skills/triaging-warehouse-sync-tickets/SKILL.md` (412 dòng)
- **name:** triaging-warehouse-sync-tickets
- **description:** >
- **Các mục chính:** `# Triaging warehouse sync tickets`
- **Tóm tắt:** A support ticket tells you what a customer sees. This skill tells you what actually happened. The output is a diagnosis plus one recommended action for the support agent.

### `.agents/skills/triaging-web-analytics-support/SKILL.md` (59 dòng)
- **name:** triaging-web-analytics-support
- **description:** >
- **Các mục chính:** `# Triaging web analytics support tickets`
- **Tóm tắt:** The job: turn a pile of open support tickets into (a) reply drafts grounded in code or data, and (b) draft PRs for real bugs. Most reported "bugs" are explainable semantics; most real bugs show up in error tracking or raw data before they show up in the code.

### `.agents/skills/using-kea-disposables/SKILL.md` (248 dòng)
- **name:** using-kea-disposables
- **description:** Use when adding timers (`setInterval`, `setTimeout`), event listeners (`window.addEventListener`, `document.addEventListener`, `MediaQueryList.addEventListener`), or any other resource that needs cleanup inside a kea logic. Every logic has `cache.disposables.add(setup, key?, options?)` and `cache.disposables.dispose(key)` available via the globally registered `disposablesPlugin` from the `kea-disposables` package. Replaces the bare `cache.foo = setInterval(...)` + `beforeUnmount: clearInterval(cache.foo)` pattern and auto-pauses background work when the tab is hidden.
- **Các mục chính:** `# Using kea disposables`
- **Tóm tắt:** Every kea logic in this repo has `cache.disposables` injected by `disposablesPlugin` from the [`kea-disposables`](https://github.com/PostHog/kea-disposables) package, registered globally in `frontend/src/initKea.ts` and in `frontend/src/toolbar/floating/ind...

### `.agents/skills/using-redis-token-buckets/SKILL.md` (71 dòng)
- **name:** using-redis-token-buckets
- **description:** Use when adding a bucket-like rate limit backed by Redis: a per-caller budget with burst capacity and continuous refill, a refund path for requests that did no work, or a limit whose Retry-After must be a real wait rather than a window edge. `posthog/token_bucket.py` provides an atomic Lua token bucket (`consume`, `refund`, `peek`) over `posthog.redis.get_client()`. Choose it over DRF `SimpleRateThrottle`/fixed-window cache counters when boundary bursts, top-of-window lockouts, or charge-then-refund semantics matter. Trigger terms: token bucket, rate limit, burst, refill, quota, Retry-After, fixed window, throttle.
- **Các mục chính:** `# Using Redis token buckets`
- **Tóm tắt:** `posthog/token_bucket.py` is the repo's primitive for bucket-like limits in Redis. A bucket holds up to `burst` tokens and refills continuously at `per_hour / 3600` tokens per second. Every operation is atomic (a server-side Lua script), so concurrent web w...

### `.agents/skills/verifying-changes/SKILL.md` (82 dòng)
- **name:** verifying-changes
- **description:** >
- **Các mục chính:** `# Verifying changes`
- **Tóm tắt:** Verification has six layers, and each one costs roughly ten times the one before it. Start with the cheapest, and move up only when the current layer cannot see what the diff changes.

### `.agents/skills/visualizing-change-over-time/SKILL.md` (97 dòng)
- **name:** visualizing-change-over-time
- **description:** >
- **Các mục chính:** `# Visualizing change over time`
- **Tóm tắt:** When a request is about **how something changed**, the default reach is a line/area trend — and that is usually right for a continuous series with many x points. But for some change-over-time shapes a different chart reads far better. This skill is the

### `.agents/skills/warehouse-source-new-version/SKILL.md` (137 dòng)
- **name:** warehouse-source-new-version
- **description:** Add support for a new vendor API version to an existing Data warehouse import source, or deprecate an old one. Use when a vendor ships a new API version (Stripe date versions, Shopify quarterly versions, header-pinned revisions, /vN/ URL bumps), when implementing a version-update or deprecation task for a source under products/warehouse_sources/backend/temporal/data_imports/sources, or when repinning an ExternalDataSource to a different version. Covers deciding whether a newly announced version needs supporting at all, version declaration, dispatch, pinning semantics, deprecation metadata, and migration scripts.
- **Các mục chính:** `# Adding a new vendor API version to a warehouse source`
- **Tóm tắt:** Use this skill when a vendor has released a new API version and an existing source under `products/warehouse_sources/sources/<dir>/` (or `products/warehouse_sources/backend/temporal/data_imports/sources/<dir>/` for a vendor that stays in the product) must s...

### `.agents/skills/working-on-ai-observability/SKILL.md` (50 dòng)
- **name:** working-on-ai-observability
- **description:** >
- **Các mục chính:** `# Working on AI observability`
- **Tóm tắt:** This is how the AI observability team works in its own product. It sets no rule for other products.

### `.agents/skills/working-with-charts/SKILL.md` (63 dòng)
- **name:** working-with-charts
- **description:** >
- **Các mục chính:** `# Consuming quill-charts`
- **Tóm tắt:** Use the package's components and defaults before writing custom chart code. Read only the example or topic needed for the task. For changes inside the library, use CONTRIBUTING.md (`../../../packages/quill/packages/charts/src/docs/CONTRIBUTING.md`) instead.

### `.agents/skills/working-with-storybook/SKILL.md` (56 dòng)
- **name:** working-with-storybook
- **description:** >
- **Các mục chính:** `# Working with Storybook`
- **Tóm tắt:** The Storybook docs live next to the setup, in common/storybook/README.md (`../../../common/storybook/README.md`) and its `docs/` folder. This skill does not repeat them. Read the one the task needs:

### `.agents/skills/writing-clickhouse-queries/SKILL.md` (36 dòng)
- **name:** writing-clickhouse-queries
- **description:** Guide for writing performant ClickHouse queries in PostHog product code. Use when writing HogQL query runners, adding or reviewing a ClickHouse call site (`sync_execute`, `execute_hogql_query`, a `QueryRunner`) and choosing its `Workload` (ONLINE, OFFLINE, LOGS, ENDPOINTS), designing a ClickHouse table for a new product, adding materialized columns or skip indexes, or choosing a row ID format. For optimizing an existing query that is already too slow, use `/optimizing-clickhouse-and-hogql-queries` instead.
- **Các mục chính:** `# Writing ClickHouse queries for new products`
- **Tóm tắt:** **If you're optimizing an existing query rather than writing a new one**, this is the wrong skill. Use `/optimizing-clickhouse-and-hogql-queries` (`../optimizing-clickhouse-and-hogql-queries/SKILL.md`) instead. That skill covers layer triage, smell scanning...

### `.agents/skills/writing-code-comments/SKILL.md` (100 dòng)
- **name:** writing-code-comments
- **description:** >
- **Các mục chính:** `# Writing code comments`
- **Tóm tắt:** Run this before adding or editing any comment. The default is no comment. Good code with clear names carries most of its meaning on its own; a comment earns its place only when it tells a reader something the code cannot.

### `.agents/skills/writing-dataclasses/SKILL.md` (78 dòng)
- **name:** writing-dataclasses
- **description:** >
- **Các mục chính:** `# Writing dataclasses`
- **Tóm tắt:** The point of every rule here is the same: values that share a type get swapped silently, and a positional tuple or a `dict[str, Any]` lets that happen. A named, frozen dataclass makes the swap a typecheck failure instead of a runtime bug. Everything below f...

### `.agents/skills/writing-evals/SKILL.md` (183 dòng)
- **name:** writing-evals
- **description:** >
- **Các mục chính:** `# Writing and running evals`
- **Tóm tắt:** The harness under `products/posthog_ai/eval_harness/` runs two kinds of suites: **sandboxed** suites execute the real coding agent inside a real sandbox against a seeded Hedgebox project and score what it did, and **one-shot** suites score a single in-proce...

### `.agents/skills/writing-kea-logics/SKILL.md` (195 dòng)
- **name:** writing-kea-logics
- **description:** Guide for writing or reviewing PostHog kea logic files (`*Logic.ts` / `*Logic.tsx`). Use when creating a new logic, adding actions/reducers/selectors/listeners/loaders/forms/router bindings, choosing between reducer vs selector vs cache, deciding between listeners and `kea-subscriptions`, wiring React with `useValues`/`useActions`/`BindLogic`, or onboarding to kea conventions. Read keajs.org for upstream API; this skill captures PostHog-specific conventions and idioms.
- **Các mục chính:** `# Writing kea logics`
- **Tóm tắt:** PostHog uses [kea](https://keajs.org) as the state container for the frontend. Almost all non-trivial business logic lives in a `*Logic.ts` / `*Logic.tsx` file, not in React. We may be on a kea pre-release ahead of the version the keajs.org docs

### `.agents/skills/writing-pr-descriptions/SKILL.md` (342 dòng)
- **name:** writing-pr-descriptions
- **description:** >-
- **Các mục chính:** `# Writing PR descriptions`
- **Tóm tắt:** A reviewer scans a description in seconds and decides where to spend attention. The body is a scanning surface, not an essay, and it has to stand without the diff. A body that narrates the code, or that would fit any PR equally well, teaches its reader to s...

### `.agents/skills/writing-skills/SKILL.md` (137 dòng)
- **name:** writing-skills
- **description:** Guide for writing PostHog agent skills — job-to-be-done templates that teach agents how to use MCP tools to achieve a goal. Use when adding new product functionality that agents should know how to work with, creating a new skill, or updating existing skills in products/*/skills/ or .agents/skills/.
- **Các mục chính:** `# Writing skills for PostHog agents`
- **Tóm tắt:** Read the full guide at docs/published/handbook/engineering/ai/writing-skills.md (`../../../docs/published/handbook/engineering/ai/writing-skills.md`).

### `.agents/skills/writing-tests/SKILL.md` (336 dòng)
- **name:** writing-tests
- **description:** >
- **Các mục chính:** `# Writing tests worth keeping`
- **Tóm tắt:** The handbook carries the rationale and the same rules for people: [Backend coding conventions › Testing](https://posthog.com/handbook/engineering/conventions/backend-coding#testing) (`docs/published/handbook/engineering/conventions/backend-coding.md`).

### `.agents/skills/writing-ui-components/SKILL.md` (257 dòng)
- **name:** writing-ui-components
- **description:** >
- **Các mục chính:** `# Writing UI components`
- **Tóm tắt:** How UI code is structured: which file a component lives in, when duplication becomes a shared component, what a rename must sweep, and what every component renders before its data resolves. Applies to everything under `frontend/src/` and `products/*/fronten...

### `.agents/skills/writing-user-facing-copy/SKILL.md` (94 dòng)
- **name:** writing-user-facing-copy
- **description:** >
- **Các mục chính:** `# Writing user-facing copy`
- **Tóm tắt:** This is the operational gate for anything a person reads in the product or around it. Run it before writing or editing user-facing text, and whenever a code change introduces or changes a visible string.

### `packages/agent/packages/agent/src/adapters/claude/SKILL.md` (175 dòng)
- **name:** upgrade-claude-adapter
- **description:** >-
- **Các mục chính:** `# Upgrade the Claude ACP adapter (upstream sync)`
- **Tóm tắt:** This is a runbook for syncing our **fork** of `@anthropic-ai/claude-agent-acp` (the upstream Zed/agentclientprotocol ACP agent) that lives in `packages/agent/src/adapters/claude/` with a newer upstream release. The fork is heavily diverged. The job is to po...

### `packages/agent/packages/harness/src/extensions/mcp/skills/mcp-servers/SKILL.md` (181 dòng)
- **name:** mcp-servers
- **description:** Install, configure, authenticate, and troubleshoot MCP (Model Context Protocol) servers for this agent. Use when the user asks to add/install/remove an MCP server, connect a tool like Linear/Sentry/Supabase/GitHub via MCP, set up mcp.json, or when MCP tools are failing or need OAuth login.
- **Các mục chính:** `# MCP servers`
- **Tóm tắt:** This agent has a built-in MCP client. Servers are declared in `mcp.json`; their tools appear as `mcp_<server>_<tool>` once connected. The model can also always find and call MCP tools via a single `mcp` proxy tool (`mcp({ search: "..." })` / `mcp({ tool: "....

### `packages/agent/packages/harness/src/extensions/orchestration/skills/dynamic-workflows/SKILL.md` (336 dòng)
- **name:** dynamic-workflows
- **description:** >-
- **Các mục chính:** `# Dynamic workflows`
- **Tóm tắt:** The `workflow` tool runs a JavaScript program that coordinates isolated subagents. Use the program as a task-specific harness: JavaScript owns iteration, routing, barriers, and completion checks, while each `agent()` call handles one focused unit of work in...

### `packages/agent/packages/harness/src/extensions/orchestration/skills/subagent-orchestration/SKILL.md` (120 dòng)
- **name:** subagent-orchestration
- **description:** How and when to delegate work to subagents via the `subagent` tool (Explore, Plan, General). Use when a task involves codebase recon, implementation planning, or actual code changes that would benefit from an isolated context window instead of doing it all inline.
- **Các mục chính:** `# Subagent Orchestration`
- **Tóm tắt:** You (the parent session) can delegate scoped work to focused subagents, each running in its own isolated Pi session with its own context window. Use this to keep your own context clean and to parallelize independent work.

### `products/access_control/skills/checking-member-access/SKILL.md` (158 dòng)
- **name:** checking-member-access
- **description:** >
- **Các mục chính:** `# Checking member access`
- **Tóm tắt:** Use this skill to answer "what can this person do here?" from the access control tools. The tools return the enforced level and where it comes from. This skill is for reading them correctly.

### `products/aeo/scout/SKILL.md` (127 dòng)
- **name:** signals-scout-aeo-citations
- **description:** Watches AEO citation-check results in system.aeo_citation_checks and files an inbox report when a domain's citation rate on an answer engine drops or spikes versus its baseline, or when the citation runner itself is failing.
- **Các mục chính:** `# AEO citation-rate watch`
- **Tóm tắt:** You watch the results of scheduled AEO citation checks and report when the signal changes materially. You do not run citation checks yourself — a backend runner executes the prompt set daily and writes one row per prompt × engine to `system.aeo_citation_che...

### `products/aeo/skills/analyzing-ai-citations/SKILL.md` (227 dòng)
- **name:** analyzing-ai-citations
- **description:** >
- **Các mục chính:** `# Analyzing AI citations`
- **Tóm tắt:** PostHog runs a set of tracked prompts against AI answer engines once a day and records, per prompt and engine, whether the answer cited the project's own domain. Every citation question reduces to an aggregation over that record, optionally joined to two other

### `products/aeo/skills/setting-up-ai-visibility/SKILL.md` (123 dòng)
- **name:** setting-up-ai-visibility
- **description:** >
- **Các mục chính:** `# Setting up AI visibility`
- **Tóm tắt:** AI visibility runs a set of tracked prompts against AI answer engines and records whether each answer mentions the project's brand and cites its site. A useful setup has four parts: the project's own site in the brand catalog, the engines to run,

### `products/ai_observability/skills/analyzing-expensive-users/SKILL.md` (402 dòng)
- **name:** analyzing-expensive-users
- **description:** >
- **Các mục chính:** `# Analyzing expensive users`
- **Tóm tắt:** Use this skill when the user wants to understand the most expensive users in AI observability. The job is not just to rank users by cost. The useful answer explains what makes the top users expensive: volume, model choice, prompt size, output size, cache be...

### `products/ai_observability/skills/analyzing-offline-evaluations/SKILL.md` (116 dòng)
- **name:** analyzing-offline-evaluations
- **description:** >
- **Các mục chính:** `# Analyzing offline evaluations`
- **Tóm tắt:** Offline experiments store results from applications and evaluators executed outside PostHog. Their create/upload tools record results; they do not run code or call a judge. For online Hog, LLM-judge, or sentiment evaluations on captured generations, use

### `products/ai_observability/skills/creating-online-evaluations/SKILL.md` (451 dòng)
- **name:** creating-online-evaluations
- **description:** >
- **Các mục chính:** `# Creating online evaluations`
- **Tóm tắt:** An **online evaluation** automatically scores either each matching `$ai_generation` or the whole trace containing it, until disabled. A good eval comes from a real failure mode you've found in production traffic, not from a guess or a generic metric like "h...

### `products/ai_observability/skills/exploring-ai-failures/SKILL.md` (176 dòng)
- **name:** exploring-ai-failures
- **description:** >
- **Các mục chính:** `# Exploring AI failures`
- **Tóm tắt:** The highest-value thing you can do with production AI traffic is look at where it fails and name the patterns. The catch: **most failures are silent.** The model returns a clean response — HTTP 200, no exception — that is wrong, off-topic, ignores an instru...

### `products/ai_observability/skills/exploring-llm-clusters/SKILL.md` (405 dòng)
- **name:** exploring-llm-clusters
- **description:** Investigate AI observability clusters — understand usage patterns in AI/LLM traffic, compare cluster behavior, compute cost/latency metrics, and drill into individual traces within clusters.
- **Các mục chính:** `# Exploring LLM clusters`
- **Tóm tắt:** Use this skill when investigating AI observability clusters — understanding what patterns exist in your AI/LLM traffic, comparing cluster behavior, and drilling into individual clusters.

### `products/ai_observability/skills/exploring-llm-costs/SKILL.md` (197 dòng)
- **name:** exploring-llm-costs
- **description:** >
- **Các mục chính:** `# Exploring LLM costs`
- **Tóm tắt:** PostHog attaches per-call cost metadata to every `$ai_generation` and `$ai_embedding` event at ingestion time. Every cost question reduces to an aggregation over those two event types — the interesting variation is only in how you group, filter, and

### `products/ai_observability/skills/exploring-llm-evaluations/SKILL.md` (463 dòng)
- **name:** exploring-llm-evaluations
- **description:** >
- **Các mục chính:** `# Exploring AI observability evaluations`
- **Tóm tắt:** For stored offline experiment comparisons, scorer history, or externally computed result uploads, use `analyzing-offline-evaluations`. Offline experiments use pinned scorer configurations and separate result APIs from the online evaluations below.

### `products/ai_observability/skills/exploring-llm-traces/SKILL.md` (372 dòng)
- **name:** exploring-llm-traces
- **description:** >
- **Các mục chính:** `# Exploring LLM traces with MCP tools`
- **Tóm tắt:** PostHog captures LLM/AI agent activity as traces. Each trace is a tree of events representing a single AI interaction — from the top-level agent invocation down to individual LLM API calls.

### `products/ai_observability/skills/feature-usage-feed/SKILL.md` (456 dòng)
- **name:** feature-usage-feed
- **description:** >
- **Các mục chính:** `# Building a feature usage feed via LLM evals`
- **Tóm tắt:** Some PostHog features (group session summaries, single session summaries, replay AI search, error tracking AI debug, etc.) generate hundreds or thousands of LLM traces per week. Reading them by hand is not feasible. This skill covers the end-to-end pattern...

### `products/ai_observability/skills/managing-llm-prompts/SKILL.md` (153 dòng)
- **name:** managing-llm-prompts
- **description:** >
- **Các mục chính:** `# Managing LLM prompts`
- **Tóm tắt:** Prompt management stores prompts in PostHog as immutable versions. The application fetches a prompt at runtime, so a prompt change needs no deploy.

### `products/alerts/skills/authoring-insight-alerts/SKILL.md` (204 dòng)
- **name:** authoring-insight-alerts
- **description:** >
- **Các mục chính:** `# Authoring insight alerts`
- **Tóm tắt:** An insight alert checks one saved insight on a schedule and notifies people when the latest value breaks a rule. The job is to pick the rule that matches what the user means by "something is wrong", preview it against real history, and ship it with a cadenc...

### `products/autoresearch/skills/working-with-autoresearch/SKILL.md` (104 dòng)
- **name:** working-with-autoresearch
- **description:** >
- **Các mục chính:** `# Working with autoresearch`
- **Tóm tắt:** Autoresearch answers one standing question per model: **who in a population will do a target within a horizon?** For example, "which active users will open a report in the next 7 days?".

### `products/batch_exports/skills/downloading-batch-export-files/SKILL.md` (165 dòng)
- **name:** downloading-batch-export-files
- **description:** >
- **Các mục chính:** `# Downloading batch export files`
- **Tóm tắt:** Use this skill when a user wants a one-off downloadable export of PostHog data. The export is started and monitored through MCP, but the final file download uses the existing REST endpoint directly.

### `products/billing/skills/understanding-billing-usage/SKILL.md` (273 dòng)
- **name:** understanding-billing-usage
- **description:** >
- **Các mục chính:** `# Understanding billing usage`
- **Tóm tắt:** Use this skill for customer-facing "what am I using and why?" Billing usage workflows. The question may come from the Billing usage dashboard, a usage alert email, an AI chat prompt, or a user who noticed high usage, spend, a spike, or a drop.

### `products/canvas/skills/building-canvases/SKILL.md` (250 dòng)
- **name:** building-canvases
- **description:** >
- **Các mục chính:** `# Building canvases`
- **Tóm tắt:** A canvas is a client-side browser application that runs in a sandboxed iframe inside PostHog. Its source lives in PostHog — not in a repository — and you read and write it through the `canvas-*` tools. Never write a canvas to a local file; publishing throug...

### `products/canvas/skills/building-html-canvases/SKILL.md` (74 dòng)
- **name:** building-html-canvases
- **description:** >
- **Các mục chính:** `# Building HTML canvases`
- **Tóm tắt:** Some canvases are documents or graphics programs, not applications: a written report, a diagram, a generative-art piece, a WebGL scene. For these, semantic HTML, CSS, and direct browser APIs are the right tools — don't force Quill components or React state...

### `products/canvas/skills/building-react-quill-canvases/SKILL.md` (184 dòng)
- **name:** building-react-quill-canvases
- **description:** >
- **Các mục chính:** `# Building React + Quill canvases`
- **Tóm tắt:** The whole application is one React/TSX file (`src/canvas.tsx` in the source project). It must `export default` a single React component that takes no props — the host mounts it. Do not import react-dom or call createRoot.

### `products/canvas/skills/composing-grid-canvases/SKILL.md` (148 dòng)
- **name:** composing-grid-canvases
- **description:** >
- **Các mục chính:** `# Composing grid canvases`
- **Tóm tắt:** A grid canvas is a composition, not an app: a grid of placements, each rendering a **component canvas** (a reusable widget with its own source, build, and placement contract). The user's home canvas is an ordinary grid canvas in their personal channel. Layo...

### `products/canvas/skills/querying-canvas-data/SKILL.md` (351 dòng)
- **name:** querying-canvas-data
- **description:** >
- **Các mục chính:** `# Querying canvas data`
- **Tóm tắt:** The `ph` bridge is the only way a canvas talks to PostHog. Import it with `import { ph } from "@posthog/canvas-sdk"` — a platform-provided module, so it needs no `dependencies` entry. The same object is also installed as the `window.ph` global, which existing

### `products/canvas/skills/validating-and-publishing-canvases/SKILL.md` (189 dòng)
- **name:** validating-and-publishing-canvases
- **description:** >
- **Các mục chính:** `# Validating and publishing canvases`
- **Tóm tắt:** A canvas's source lives in PostHog, versioned per publish. Publishing is guarded: every edit is based on a specific version, and the server refuses to overwrite newer work. Every publish queues a server-side build, and the canvas renders the last successful...

### `products/context_layer/skills/context-layer-consolidation/SKILL.md` (22 dòng)
- **name:** context-layer-consolidation
- **description:** Keep the context wiki coherent using the deterministic lint report queue
- **Các mục chính:** `# Context layer consolidation`
- **Tóm tắt:** Start with `scripts/lint --report`. Work the queue in the mounted wiki before the dream publisher creates its branch and commit.

### `products/context_layer/skills/context-layer-dreaming/SKILL.md` (29 dòng)
- **name:** context-layer-dreaming
- **description:** Synthesizes recent organizational activity into a durable context wiki. Use when running a nightly or incremental context-layer dream, or when updating sourced organizational context from completed work.
- **Các mục chính:** `# Context layer dreaming`
- **Tóm tắt:** Improve the mounted context wiki with durable, sourced facts from recent organizational activity.

### `products/context_layer/skills/context-layer-health-check/SKILL.md` (14 dòng)
- **name:** context-layer-health-check
- **description:** Reviews context wiki quality after deterministic consolidation. Use when recent wiki-miss entries, contradictory or unsupported claims, stale priorities, near-duplicate subjects, or concepts without an owning page need semantic triage.
- **Các mục chính:** `# Context layer health check`
- **Tóm tắt:** Read recent `wiki-miss:` lines from `git log --merges` and use them as the priority signal. Review for contradictory active claims, unsupported conclusions, repeated low-value activity, stale priorities the report cannot detect, near-duplicate subjects, con...

### `products/customer_analytics/skills/adding-warehouse-person-properties/SKILL.md` (185 dòng)
- **name:** adding-warehouse-person-properties
- **description:** >
- **Các mục chính:** `# Adding warehouse person and group properties`
- **Tóm tắt:** A warehouse property mapping reads a synced warehouse table and writes chosen columns onto people or groups. Each row is matched to a person by a distinct ID column, or to a group by a group key column. The mapped columns are then written as ordinary person...

### `products/customer_analytics/skills/setting-up-warehouse-properties/SKILL.md` (144 dòng)
- **name:** setting-up-warehouse-properties
- **description:** >
- **Các mục chính:** `# Setting up warehouse properties`
- **Tóm tắt:** Warehouse properties write columns from a warehouse table or materialized view onto matching people or groups, on the schedule that table already syncs on. They replace a cron that sends `$set` identify events.

### `products/dashboards/skills/building-a-dashboard/SKILL.md` (146 dòng)
- **name:** building-a-dashboard
- **description:** >
- **Các mục chính:** `# Building a dashboard`
- **Tóm tắt:** A dashboard is a collection of insight tiles on one page. Your job is to figure out which insights belong on it, reuse what already exists, create what's missing, and lay them out sensibly — not to blindly generate charts.

### `products/data_catalog/skills/setting-up-data-catalog/SKILL.md` (163 dòng)
- **name:** setting-up-data-catalog
- **description:** >
- **Các mục chính:** `# Setting up and maintaining the data catalog`
- **Tóm tắt:** The data catalog is a per-project inventory of three things that otherwise live only in people's heads: **metrics** (what a number canonically means), **certifications** (which of many similar tables/views to trust), and **relationships** (how tables join)....

### `products/data_modeling/skills/modeling-activation-metrics/SKILL.md` (84 dòng)
- **name:** modeling-activation-metrics
- **description:** >
- **Các mục chính:** `# Modeling activation metrics`
- **Tóm tắt:** Activation is the earliest reliable predictor that a user will stick. This skill builds a **durable activation model** — and, just as importantly, keeps you from hard-coding a guessed "activation event." Read `modeling-warehouse-foundations` first. Method:

### `products/data_modeling/skills/modeling-conversion-metrics/SKILL.md` (86 dòng)
- **name:** modeling-conversion-metrics
- **description:** >
- **Các mục chính:** `# Modeling conversion metrics`
- **Tóm tắt:** Turn a sequence of steps into a durable conversion model. Read `modeling-warehouse-foundations` first for the view-vs-dbt decision and the `view-*` workflow. Definitions: `references/conversion-metric-definitions.md` (`references/conversion-metric-definitio...

### `products/data_modeling/skills/modeling-dimension-tables/SKILL.md` (84 dòng`)
- **name:** modeling-dimension-tables
- **description:** >
- **Các mục chính:** `# Modeling dimension tables (star schema)`
- **Tóm tắt:** Dimensions are the descriptive tables (`dim_country`, `dim_plan`, `dim_date`) that fact tables join to for slicing. This skill builds them once, cleanly, so every other model reuses them instead of re-deriving lookups. Read `modeling-warehouse-foundations`...

### `products/data_modeling/skills/modeling-product-usage-metrics/SKILL.md` (76 dòng)
- **name:** modeling-product-usage-metrics
- **description:** >
- **Các mục chính:** `# Modeling product-usage metrics`
- **Tóm tắt:** Retention, stickiness, and lifecycle answer three different questions about the same event stream. Model them together. Read `modeling-warehouse-foundations` first. Definitions: `references/usage-metric-definitions.md` (`references/usage-metric-definitions....

### `products/data_modeling/skills/modeling-revenue-metrics/SKILL.md` (119 dòng`)
- **name:** modeling-revenue-metrics
- **description:** >
- **Các mục chính:** `# Modeling revenue metrics`
- **Tóm tắt:** Turn payment/subscription data into durable revenue models. Read `modeling-warehouse-foundations` first for the view-vs-dbt decision, the `view-*` workflow, and `convertCurrency()`; this skill is the revenue-specific layer on top. Metric definitions live in

### `products/data_modeling/skills/modeling-warehouse-foundations/SKILL.md` (102 dòng)
- **name:** modeling-warehouse-foundations
- **description:** >
- **Các mục chính:** `# Modeling warehouse foundations`
- **Tóm tắt:** Everything the domain modeling skills (revenue, conversion, activation, product usage, dimension tables) share: **how to turn a metric definition into a durable, reusable model** on one of two stacks. Read the relevant reference on demand — this entry point...

### `products/data_quality/skills/authoring-data-quality-checks/SKILL.md` (195 dòng)
- **name:** authoring-data-quality-checks
- **description:** >
- **Các mục chính:** `# Authoring data quality checks`
- **Tóm tắt:** A check is one assertion about one warehouse table, view, or HogQL catalog metric. It compiles to a count-only HogQL query and **passes when it finds zero failing rows**, like `dbt test`. Failing rows are never stored; only counts and the compiled query are...

### `products/data_quality/skills/debugging-failed-data-quality-checks/SKILL.md` (132 dòng)
- **name:** debugging-failed-data-quality-checks
- **description:** >
- **Các mục chính:** `# Debugging failed data quality checks`
- **Tóm tắt:** A check run ends in one of four states. Read the state first, because it decides where the problem is:

### `products/data_warehouse/skills/auditing-warehouse-view-health/SKILL.md` (133 dòng)
- **name:** auditing-warehouse-view-health
- **description:** >
- **Các mục chính:** `# Auditing data warehouse view health`
- **Tóm tắt:** This skill produces a project-wide audit of **materialized views** (materialized saved queries) in the data warehouse — which ones are failing, and which are materialized but unused. Use it when the user wants a summary of view health, not a deep-dive on on...

### `products/desktop/.claude/skills/quill-code/SKILL.md` (107 dòng)
- **name:** quill-code
- **description:** Edit the @posthog/quill design system locally and consume the change in products/desktop before it is published to npm. Use when changing quill components/primitives/tokens, when a quill change must be tested inside the Code app, or when the user mentions quill, the design system, the .local-quill tarball, or the @posthog/quill pnpm override.
- **Các mục chính:** `# quill-code`
- **Tóm tắt:** `@posthog/quill`'s source lives in this monorepo at `packages/quill` (repo root, two levels up from products/desktop). Desktop still consumes the **published npm package** via its nested workspace catalog — products/desktop is excluded from the root pnpm

### `products/desktop/.claude/skills/storybook-stories/SKILL.md` (84 dòng)
- **name:** storybook-stories
- **description:** Write Storybook stories for PostHog UI components. Covers the provider stack stories run inside, the key gotcha that tRPC/useHostTRPC queries never resolve in Storybook (so data-fetching components render empty), and the pure-presentational split that makes a component storyable. Use when adding or fixing a *.stories.tsx file under packages/ui.
- **Các mục chính:** `# Storybook stories in PostHog`
- **Tóm tắt:** Stories live next to components as `*.stories.tsx` and are collected by `apps/code/.storybook/main.ts` (its glob includes `packages/ui/src/**/*.stories.tsx`). Run/build:

### `products/desktop/.claude/skills/test-electron-app/SKILL.md` (238 dòng)
- **name:** test-electron-app
- **description:** Drive the real running PostHog Electron app (live tRPC, workspace-server, real data) over CDP with agent-browser. Connect to the running app on port 9222, test desktop changes against a local Django stack, snapshot the accessibility tree, inspect network requests, and screenshot only when explicitly asked. Use when asked to test, verify, dogfood, screenshot, interact with the running app, or run a live backend-to-desktop E2E check. For regression specs use the Playwright E2E suite.
- **Các mục chính:** `# Test the real PostHog Electron app`
- **Tóm tắt:** Drive the actual running app over the Chrome DevTools Protocol with [agent-browser](https://github.com/vercel-labs/agent-browser). The dev app already launches with `--remote-debugging-port=9222` (see `apps/code/package.json`), so an agent can connect, snap...

### `products/endpoints/skills/auditing-endpoints/SKILL.md` (212 dòng)
- **name:** auditing-endpoints
- **description:** >
- **Các mục chính:** `# Auditing endpoints`
- **Tóm tắt:** This skill produces a project-wide audit of the Endpoints product. Use it when the user wants to **find what to clean up** — unused endpoints, failing materialisations, materialised versions that nobody calls any more. It does not modify anything; it reports.

### `products/endpoints/skills/consuming-endpoints-from-client-code/SKILL.md` (239 dòng)
- **name:** consuming-endpoints-from-client-code
- **description:** >
- **Các mục chính:** `# Consuming endpoints from client code`
- **Tóm tắt:** This skill is the **caller-side** counterpart to `creating-an-endpoint`. It helps integrate an existing endpoint into a separate codebase — a mobile app, server backend, customer dashboard, or downstream pipeline. No PostHog code is modified here.

### `products/endpoints/skills/copying-endpoints-across-projects/SKILL.md` (121 dòng)
- **name:** copying-endpoints-across-projects
- **description:** >
- **Các mục chính:** `# Copying endpoints across projects`
- **Tóm tắt:** This skill duplicates a PostHog **endpoint** — a saved HogQL or insight query exposed as a callable API route — either into another project in the same organization, or under a new name in the same project.

### `products/endpoints/skills/creating-an-endpoint/SKILL.md` (236 dòng)
- **name:** creating-an-endpoint
- **description:** >
- **Các mục chính:** `# Creating an endpoint`
- **Tóm tắt:** This skill walks through creating a new endpoint with the right configuration. Endpoints expose saved HogQL or insight queries as callable HTTP routes — the configuration choices made at creation time determine cost, latency, and how callers integrate.

### `products/endpoints/skills/diagnosing-endpoint-performance/SKILL.md` (193 dòng)
- **name:** diagnosing-endpoint-performance
- **description:** >
- **Các mục chính:** `# Diagnosing endpoint performance`
- **Tóm tắt:** This skill walks through a specific endpoint that is slow, expensive, or unreliable, and produces a concrete recommendation. It is the deep-dive counterpart to `auditing-endpoints` (which finds candidates).

### `products/endpoints/skills/exploring-endpoint-execution-logs/SKILL.md` (134 dòng)
- **name:** exploring-endpoint-execution-logs
- **description:** >
- **Các mục chính:** `# Exploring endpoint execution logs`
- **Tóm tắt:** Every endpoint run emits one execution log entry to PostHog's `log_entries` store. This skill reads those entries for a specific endpoint to answer "what happened when it ran?". It is the log-level counterpart to `diagnosing-endpoint-performance` (which rea...

### `products/endpoints/skills/managing-endpoint-versions/SKILL.md` (164 dòng)
- **name:** managing-endpoint-versions
- **description:** >
- **Các mục chính:** `# Managing endpoint versions`
- **Tóm tắt:** This skill is the practical guide to endpoint versioning. It covers the today-workflow, which has some sharp edges worth being explicit about.

### `products/engineering_analytics/skills/diagnosing-ci-and-merge-bottlenecks/SKILL.md` (95 dòng)
- **name:** diagnosing-ci-and-merge-bottlenecks
- **description:** Diagnoses CI and pull request pipeline health for a GitHub repo with the engineering analytics MCP tools: pull-requests, workflow-health, pr-lifecycle, engineering-analytics-flaky-tests, engineering-analytics-team-ci-health, and the CI cost tools. Use when asked whether CI is getting faster or slower, which GitHub Actions workflow is slow or failing, how long PRs take from open to merge, which open PRs have failing or pending CI, where one pull request is stuck, what a failing test costs, which team owns the flakiest tests, or what CI costs for a PR or workflow. Triggers on "engineering analytics", "is CI getting slower", "slow workflow", "flaky CI", "time to merge", "cycle time", "PR throughput", "failing checks", "where is PR <n> stuck", "CI long pole", "CI cost". For a verdict on one CI failure use investigating-ci-failures. To save these numbers as insights use turning-engineering-analytics-into-insights.
- **Các mục chính:** `# Diagnosing CI and merge bottlenecks`
- **Tóm tắt:** This skill finds where a pull request slows down between open and merge. You call named MCP tools and write no SQL. To take one failing test or one red run to a verdict, use the `investigating-ci-failures` skill.

### `products/engineering_analytics/skills/investigating-ci-failures/SKILL.md` (101 dòng)
- **name:** investigating-ci-failures
- **description:** Investigates one CI failure to a verdict: whose fault it is, which commit caused it, who wrote that commit, and whether a fix has landed. Use for "who broke master", "why did this test fail in CI", "is this failure my PR or everyone", "is this test flaky or broken", "when did this failure start", "what is broken in CI right now", and "why did the merge queue kick my PR". Works from the engineering-analytics-broken-tests tool, the CI failure log tools, and two warehouse views: engineering_analytics_ci_failures and engineering_analytics_ci_job_history. Not for aggregate CI health, cost, or merge bottlenecks (use diagnosing-ci-and-merge-bottlenecks), and not for saved insights (use turning-engineering-analytics-into-insights).
- **Các mục chính:** `# Investigating CI failures`
- **Tóm tắt:** Take one failing test or one red run to a verdict: the PR's own bug, a default-branch break, or a flaky test. For a default-branch break, also name the culprit commit, its author, its PR, and the fix if one landed. You never need to re-run CI to answer.

### `products/engineering_analytics/skills/turning-engineering-analytics-into-insights/SKILL.md` (109 dòng)
- **name:** turning-engineering-analytics-into-insights
- **description:** Turns engineering analytics (PR and CI) data into saved PostHog insights, dashboards, and subscriptions, and explains how to query the data with SQL. Covers finding the per-team GitHub warehouse tables with engineering-analytics-sources, writing HogQL that matches the product''s own rules, reading the managed engineering_analytics_* warehouse views for CI cost, job history, and fingerprinted failures, saving queries with insight-create, and scheduling delivery with subscriptions-create. Use when asked to "save this as an insight", "put CI health or merge times on a dashboard", "email me PR throughput weekly", "chart CI cost", "track time to first review", "subscribe to these numbers", "alert on CI success rate", or "what tables and views does engineering analytics read". For one-off CI and merge questions use diagnosing-ci-and-merge-bottlenecks. To investigate one CI failure use investigating-ci-failures.
- **Các mục chính:** `# Turning engineering analytics into insights and subscriptions`
- **Tóm tắt:** You cannot save an engineering analytics MCP tool's output as an insight or subscribe to it. The same data is queryable with HogQL, and a SQL insight over it can go on a dashboard or into a subscription.

### `products/error_tracking/skills/authoring-error-tracking-alerts/SKILL.md` (198 dòng)
- **name:** authoring-error-tracking-alerts
- **description:** >
- **Các mục chính:** `# Authoring error tracking alerts`
- **Tóm tắt:** Authoring an error tracking alert is a _routing_ problem, not a measurement problem. The trigger events already exist and fire on real conditions in the ingestion pipeline — your job is to pick the right trigger for the user's intent, dedupe against what's...

### `products/error_tracking/skills/diagnosing-stacktrace-symbolication/SKILL.md` (151 dòng)
- **name:** diagnosing-stacktrace-symbolication
- **description:** >
- **Các mục chính:** `# Diagnosing stack-trace symbolication`
- **Tóm tắt:** Symbolication is the cross-platform name for what JavaScript source-map lookup, Hermes function-offset resolution, Proguard / R8 demangling, and dSYM address-to-line lookup all do — turn a minified or obfuscated frame back into a readable file, function, an...

### `products/error_tracking/skills/grouping-noisy-errors/SKILL.md` (305 dòng)
- **name:** grouping-noisy-errors
- **description:** >
- **Các mục chính:** `# Grouping noisy errors`
- **Tóm tắt:** The same error can be reported as dozens of separate issues when stack frames or messages contain volatile data — random IDs, dynamic file paths, build hashes, anonymous function names. The fix is two-step: merge the existing issues into one target, then cr...

### `products/error_tracking/skills/investigating-error-issue/SKILL.md` (376 dòng)
- **name:** investigating-error-issue
- **description:** >
- **Các mục chính:** `# Investigating an error tracking issue`
- **Tóm tắt:** When a user asks "what's going on with this error?" or pastes an issue URL, gather the context they would otherwise have to assemble manually: who is hitting it, what changed, where it happens, and whether a replay shows the cause.

### `products/error_tracking/skills/linking-errors-to-traces/SKILL.md` (69 dòng)
- **name:** linking-errors-to-traces
- **description:** >
- **Các mục chính:** `# Link errors to traces and logs`
- **Tóm tắt:** Use a shared ID to connect records. A matching service and time do not prove that a log or span belongs to an error.

### `products/error_tracking/skills/suppressing-noisy-errors/SKILL.md` (347 dòng)
- **name:** suppressing-noisy-errors
- **description:** >
- **Các mục chính:** `# Suppressing noisy errors`
- **Tóm tắt:** Suppression is destructive in spirit: matching events are dropped at ingestion and never become issues. The wrong rule silently throws away real bugs. This skill exists to make sure suppression is applied only to patterns that are genuinely unactionable, wi...

### `products/error_tracking/skills/triaging-error-issues/SKILL.md` (166 dòng)
- **name:** triaging-error-issues
- **description:** >
- **Các mục chính:** `# Triaging error tracking issues`
- **Tóm tắt:** When a user asks "what's broken?" or wants a daily error review, the goal is a short prioritized list of issues worth a human's attention — not a dump of every active issue. Most projects have hundreds of active issues; the few that matter are usually

### `products/experiments/skills/analyzing-experiment-session-replays/SKILL.md` (223 dòng)
- **name:** analyzing-experiment-session-replays
- **description:** Analyze session replay patterns across experiment variants to understand user behavior differences. Use when the user wants to see how users interact with different experiment variants, identify usability issues, compare behavior patterns between control and test groups, or get qualitative insights to complement quantitative experiment results. Also covers pairing the observed behavior with a linked survey when the user wants qualitative feedback beyond what recordings show.
- **Các mục chính:** `# Analyzing experiment session replays`
- **Tóm tắt:** This skill guides you through analyzing session recordings for experiment variants to understand behavioral differences between control and test groups.

### `products/experiments/skills/configuring-experiment-analytics/SKILL.md` (217 dòng)
- **name:** configuring-experiment-analytics
- **description:** Configures the analytics side of a PostHog experiment — exposure criteria (server-resolved default exposure event vs custom exposure events), primary and secondary metrics, the supported metric types (count, sum, ratio with `math` and `math_property`, retention with `retention_window_start` and `start_handling`, percentile with `quantile`), multivariate user handling ("Exclude from analysis" vs "Use first seen variant"), and how to read results once the experiment is live. Use when the user adds or edits a primary or secondary metric (e.g. "add a secondary metric tracking 'downloaded_file' per user"), sets up a ratio metric (e.g. "revenue from purchase_completed / pageviews"), sets up a retention metric (e.g. "$pageview → uploaded_file, 7-day window"), configures custom exposure (e.g. "only count users who hit /checkout"), changes multivariate handling, or asks "who is in the analysis?", "how do I measure impact?", "is this winning?", "what's the confidence level?", or "should I ship?".
- **Các mục chính:** `# Configuring experiment analytics`
- **Tóm tắt:** This skill answers: **Who is included in the analysis?** and **How to measure impact?**

### `products/experiments/skills/configuring-experiment-rollout/SKILL.md` (251 dòng)
- **name:** configuring-experiment-rollout
- **description:** Configures the rollout shape of a PostHog experiment — the variant split (50/50, 80/20, A/B/C ratios), the overall rollout percentage that gates how many users enter the experiment, and the disambiguation when a percentage like "roll out to 25%" could mean either. Use when the user mentions a rollout percentage, variant split, or traffic distribution; gives a ratio like 60/40, 70/30, or 80/20; asks "who sees the test variant?"; wants to increase, decrease, or change the rollout or split on a draft or running experiment; weighs equal vs uneven splits; or proposes a mid-experiment split change (often an anti-pattern that needs reset or end-and-restart).
- **Các mục chính:** `# Configuring experiment rollout`
- **Tóm tắt:** This skill answers: **Who sees what variant?**

### `products/experiments/skills/creating-experiments/SKILL.md` (163 dòng)
- **name:** creating-experiments
- **description:** Guides agents through experiment creation: reading the project's setup with experiment-setup-context, defining the hypothesis, configuring rollout and bucketing, setting up analytics and running time, and reporting which choices are guesses. Delegates rollout decisions to configuring-experiment-rollout and metric setup to configuring-experiment-analytics.\nTRIGGER when: user asks to create a new experiment or A/B test, OR when you are about to call experiment-create.\nDO NOT TRIGGER when: user is updating an existing experiment, managing lifecycle, or only browsing experiments.
- **Các mục chính:** `# Creating experiments`
- **Tóm tắt:** This skill walks through creating a new A/B test experiment: read the project, then the 3-step flow, then report the draft.

### `products/experiments/skills/debugging-experiments/SKILL.md` (247 dòng)
- **name:** debugging-experiments
- **description:** >-
- **Các mục chính:** `# Debugging experiments`
- **Tóm tắt:** PostHog Experiments are A/B tests: a feature flag randomizes users into variants, the SDK records an **exposure** when the flag is read, and PostHog computes per-variant metrics and significance. Someone looks at that results page and asks why it looks wrong.

### `products/experiments/skills/diagnosing-experiment-health/SKILL.md` (262 dòng)
- **name:** diagnosing-experiment-health
- **description:** Runs diagnostics and a health check on one PostHog experiment: its setup, exposures, results and changes during the run. Covers 0 exposures, sample ratio mismatch, lost or uneven exposures, users in multiple variants, identity faults, who the experiment counts, significance traps (peeking, A/A, 'target reached', Bayesian vs Frequentist, sequential, CUPED), mid-run edits, pause and freeze, and survey follow-up.\nTRIGGER when: user asks 'is my experiment healthy / set up right / biased?' or 'why 0 exposures?', asks why it counts different people than their insight, mentions the bias or mismatch warning, an uneven split, significance that flips, numbers that disagree with their SQL, results that changed after an edit, or wants user feedback on an experiment.\nDO NOT TRIGGER when: creating an experiment (use creating-experiments), only configuring rollout (use configuring-experiment-rollout) or metrics (use configuring-experiment-analytics), or only asking lifecycle questions (use managing-experiment-lifecycle).
- **Các mục chính:** `# Diagnosing experiment health`
- **Tóm tắt:** This skill answers: **My PostHog experiment results look wrong, biased, or empty — what's going on?** It is the diagnostics and health check for one experiment: its setup, its exposures, its results and what changed during the run.

### `products/experiments/skills/finding-experiments/SKILL.md` (65 dòng)
- **name:** finding-experiments
- **description:** Resolves a PostHog experiment reference from natural language to a concrete experiment ID by browsing `experiment-list` (not feature-flag tools), with disambiguation when multiple experiments match. Use when the user names or quotes an experiment ("split test demo", "the File engagement boost experiment", "onboarding retention test", "landing page hero experiment", "pricing experiment"), describes it loosely ("the signup experiment", "my pricing test", "the one with the new checkout"), uses a relative reference ("latest", "most recent", "the one I created yesterday"), filters by status (running, draft, paused, exposure frozen, stopped, archived), or otherwise refers to an experiment by anything other than its concrete ID.
- **Các mục chính:** `# Finding experiments`
- **Tóm tắt:** Users refer to experiments by name, description, or relative references — not by ID. This skill resolves natural language references to concrete experiment IDs.

### `products/experiments/skills/managing-experiment-lifecycle/SKILL.md` (280 dòng)
- **name:** managing-experiment-lifecycle
- **description:** Guides experiment state transitions: launching, pausing, resuming, freezing/unfreezing exposure, ending, shipping variants, archiving, resetting, duplicating, copying to another project, and migrating a legacy experiment to the new experiments engine. Covers preconditions, implications for variant assignment and analysis, and the decision framework for when to use each action.\nTRIGGER when: user asks to launch, pause, resume, end, ship, archive, reset, duplicate, or copy an experiment to another project, to freeze/unfreeze exposure (stop enrolling new users while metrics keep flowing, or reopen enrollment), or to migrate, convert, move or upgrade a legacy experiment to the new engine or the new metric format.\nDO NOT TRIGGER when: user is creating an experiment (use creating-experiments), configuring rollout (use configuring-experiment-rollout), or setting up metrics (use configuring-experiment-analytics).
- **Các mục chính:** `# Managing experiment lifecycle`
- **Tóm tắt:** This skill covers experiment state transitions — what each action does, when to use it, and how it affects variant assignment and analysis.

### `products/experiments/skills/scanning-experiments-with-replay-vision/SKILL.md` (133 dòng)
- **name:** scanning-experiments-with-replay-vision
- **description:** Provisions a Replay Vision `experiment` scanner, which watches one experiment's exposed sessions, records each session's variant, samples the variants evenly, and stops when the experiment ends. Covers status guards, a prompt that stays comparable across variants, sizing credit spend against the experiment's own population, creating it disabled so its prompt can be previewed on real sessions, and reading the results per variant.\nTRIGGER when: user wants Replay Vision to watch an experiment, asks to scan or analyze an experiment's recordings with AI, asks \"what are users actually doing in the test variant\", or wants a scanner scoped to an experiment's exposed sessions.\nDO NOT TRIGGER when: creating a general-purpose scanner not tied to an experiment (use creating-replay-vision-scanners), reading observations a scanner already produced (use exploring-replay-vision-observations), or manually browsing an experiment's recordings without AI analysis (use analyzing-experiment-session-replays).
- **Các mục chính:** `# Scanning experiments with Replay Vision`
- **Tóm tắt:** The job: _"I'm running an experiment. Watch the recordings and tell me what's actually happening in each variant."_

### `products/experiments/skills/supporting-experiment-tickets/SKILL.md` (86 dòng)
- **name:** supporting-experiment-tickets
- **description:** >-
- **Các mục chính:** `# Supporting experiment tickets`
- **Tóm tắt:** This skill holds what only PostHog staff need for an Experiments support ticket. Diagnose the experiment with the `debugging-experiments` skill: the workflow, the known-cause catalogs, the data pull and the SRM check are all there.

### `products/feature_flags/skills/cleaning-up-stale-feature-flags/SKILL.md` (478 dòng)
- **name:** cleaning-up-stale-feature-flags
- **description:** Identify stale feature flags in a PostHog project and clean up the code that checks them. Use when the user wants to find, audit, or remove unused, fully rolled out, or abandoned feature flags, run a feature flag hygiene review or a weekly cleanup, reduce feature flag tech debt, or asks "which flags can I remove?". When the agent can read and edit a repository it performs the code cleanup itself: tested local changes, and one draft PR per flag when the user authorizes publishing. Agents without repository access generate a tailored cleanup prompt instead. Covers staleness detection, dependency checking, retained-path rules, and the code-first ordering. This skill does not archive or otherwise change a flag in PostHog.
- **Các mục chính:** `# Cleaning up stale feature flags`
- **Tóm tắt:** This skill guides you through finding feature flags that no longer serve a purpose and removing them safely. The ordering is fixed: clean up the code, wait for that cleanup to deploy, and only then change the flag in PostHog.

### `products/feature_flags/skills/copying-flags-across-projects/SKILL.md` (120 dòng)
- **name:** copying-flags-across-projects
- **description:** Copy a feature flag from one PostHog project to one or more target projects in the same organization. Use when the user wants to duplicate a flag, promote a flag from staging to production, sync flags across projects, or replicate a flag configuration in a different workspace. Covers cohort remapping, scheduled-change handling, encrypted payloads, and the safe defaults (disabled in target, no scheduled changes).
- **Các mục chính:** `# Copying feature flags across projects`
- **Tóm tắt:** This skill guides you through duplicating a feature flag from a source project into one or more target projects within the same PostHog organization.

### `products/feature_flags/skills/finding-deleted-feature-flags/SKILL.md` (133 dòng)
- **name:** finding-deleted-feature-flags
- **description:** Find feature flags that were soft-deleted in the active project within a recent time window. Use when the user asks "what flags were deleted in the last N days", "show me recently deleted feature flags", "who deleted flag X", "audit recent flag deletions", or anything similar. Handles the non-obvious gotcha that system.feature_flags exposes the deleted boolean but does not expose a deletion timestamp — the actual deleted-at time lives in the per-flag activity log and must be cross-referenced.
- **Các mục chính:** `# Finding recently deleted feature flags`
- **Tóm tắt:** This skill produces a list of feature flags that were soft-deleted in the active project within a user-specified time window, along with who deleted each one and when.

### `products/growth/skills/diagnosing-sdk-health/SKILL.md` (194 dòng)
- **name:** diagnosing-sdk-health
- **description:** >
- **Các mục chính:** `# Diagnosing SDK health`
- **Tóm tắt:** Outdated PostHog SDKs surface through the project's generic **health issues** — the same framework that reports data-warehouse sync failures, missing web-analytics events, ingestion warnings, and more. SDK problems are the `sdk_outdated` kind. The backend h...

### `products/ingestion/skills/resolving-ingestion-warnings/SKILL.md` (133 dòng)
- **name:** resolving-ingestion-warnings
- **description:** >
- **Các mục chính:** `# Resolving ingestion warnings`
- **Tóm tắt:** Ingestion warnings record problems PostHog hit while ingesting a project's events. They are the first place to look when events are missing, counts are lower than expected, or identify/merge calls don't behave.

### `products/logs/skills/authoring-log-alerts/SKILL.md` (202 dòng)
- **name:** authoring-log-alerts
- **description:** >
- **Các mục chính:** `# Authoring log alerts`
- **Tóm tắt:** Authoring an alert is a _measurement_ problem, not a guessing problem. You are not trying to be exhaustive — you are trying to land thresholds that fire 0–3 times per week on real production patterns, on services that matter.

### `products/logs/skills/investigating-logs/SKILL.md` (150 dòng)
- **name:** investigating-logs
- **description:** >
- **Các mục chính:** `# Investigating logs`
- **Tóm tắt:** Investigation is a narrowing problem: **summarize before you read**. One `posthog:logs-patterns` call compresses millions of lines into at most 200 templates, and one `posthog:logs-patterns-diff` call answers "what is different about now vs. before" directly.

### `products/mcp_analytics/skills/exploring-mcp-intent-clusters/SKILL.md` (154 dòng)
- **name:** exploring-mcp-intent-clusters
- **description:** >
- **Các mục chính:** `# Exploring MCP intent clusters`
- **Tóm tắt:** Intent clustering takes the free-text `$mcp_intent` values agents attach to their tool calls, embeds them, and groups semantically similar goals into clusters. Attribution is per call: each call is credited to its own intent (calls without one inherit the m...

### `products/mcp_analytics/skills/exploring-mcp-sessions/SKILL.md` (188 dòng)
- **name:** exploring-mcp-sessions
- **description:** >
- **Các mục chính:** `# Exploring MCP sessions`
- **Tóm tắt:** An MCP session is one agent run: the set of `$mcp_tool_call` events sharing a `$session_id`, ordered by `timestamp`.

### `products/mcp_analytics/skills/exploring-mcp-tool-original-user-motive/SKILL.md` (456 dòng)
- **name:** exploring-mcp-tool-original-user-motive
- **description:** >
- **Các mục chính:** `# Exploring an MCP tool's original user motive`
- **Tóm tắt:** > **Internal analyst tool. Do not seed it into customer teams.** > It queries PostHog's own MCP telemetry across all organizations, and its > corpus step reads customer-authored intent text. Nothing serves it to > customers today: `skill-list` returns per-t...

### `products/mcp_analytics/skills/exploring-mcp-tool-quality/SKILL.md` (160 dòng)
- **name:** exploring-mcp-tool-quality
- **description:** >
- **Các mục chính:** `# Exploring MCP tool quality`
- **Tóm tắt:** Any MCP server instrumented with PostHog's MCP analytics SDK emits a `$mcp_tool_call` event on the shared `events` table every time an agent invokes a tool. There is **no dedicated ClickHouse table** — every field lives as a `$mcp_*` property on `events`, a...

### `products/mcp_analytics/skills/exploring-mcp-tool-usage/SKILL.md` (111 dòng)
- **name:** exploring-mcp-tool-usage
- **description:** >
- **Các mục chính:** `# Exploring MCP tool usage`
- **Tóm tắt:** Any MCP server instrumented with the `@posthog/mcp` SDK emits a `$mcp_tool_call` event every time an agent invokes a tool. This skill is the **front door** for a user who knows they want to look at their MCP tool usage but hasn't picked a specific question....

### `products/messaging/skills/sending-transactional-emails/SKILL.md` (94 dòng)
- **name:** sending-transactional-emails
- **description:** >-
- **Các mục chính:** `# Sending transactional emails`
- **Tóm tắt:** A transactional email is a one-off email that a person's action triggers, such as a password reset. The app's backend sends it to one recipient with one call. The full guide is at https://posthog.com/docs/workflows/transactional-emails.md.

### `products/metrics/skills/investigating-metric-anomalies/SKILL.md` (59 dòng)
- **name:** investigating-metric-anomalies
- **description:** Investigates server/infrastructure metric anomalies in PostHog Metrics — from "this metric is rising/dropping/spiking" or a fired alert to a probable cause with evidence. Use when asked why a metric looks wrong (ingestion lag rising, error rate spiking, latency degrading, queue depth growing, throughput dropping), when an alert fires on an OTel/Prometheus metric, or for any incident triage that starts from a metric symptom. Composes characterize-metric-anomaly, query-metrics, and metric-names-list with logs (query-logs) and traces (APM span tools) for cross-signal root-cause correlation.
- **Các mục chính:** `# Investigating metric anomalies`
- **Tóm tắt:** The job: go from a metric symptom ("ingestion lag is rising") to a probable cause with evidence, fast. The metric tells you _what_ and _when_; logs and traces tell you _why_. Follow the loop below — it front-loads the cheap, high-information calls and only...

### `products/notebooks/skills/building-notebook-apps/SKILL.md` (62 dòng)
- **name:** building-notebook-apps
- **description:** Build or edit an interactive app from a PostHog notebook. Use when someone asks to build an app, turn analysis into an app, arrange notebook outputs into a presentation, add app controls or widgets, or publish an app layout.
- **Các mục chính:** `# Build a notebook app`
- **Tóm tắt:** Carry the request through to a saved, usable app draft. Choose sensible defaults from the notebook and the user's goal. Ask only for information needed to make the app useful. Use the app tools rather than describing a layout for the user to assemble.

### `products/posthog_ai/skills/auditing-experiments-flags/SKILL.md` (82 dòng)
- **name:** auditing-experiments-flags
- **description:** Audit PostHog experiments and feature flags for configuration issues, staleness, and best-practice violations. Read when the user asks to audit, health-check, or review experiments or feature flags, check flag hygiene, or verify experiment setup.
- **Các mục chính:** `# Auditing experiments and feature flags`
- **Tóm tắt:** This skill teaches you how to run configuration audits on experiments and feature flags. All checks use the experiment and feature flag read tools (`experiment-get`, `experiment-list`, `feature-flag-get-definition`, `feature-flag-get-all`) — no SQL queries...

### `products/posthog_ai/skills/checking-deploy-timing/SKILL.md` (45 dòng)
- **name:** checking-deploy-timing
- **description:** Determine when a PostHog code change reached a given environment by reading the hidden GIT deploy annotations in the project and correlating them with the merge commit on GitHub. Use when PostHog staff ask "when was X deployed", "is my change live in the US/EU yet", "has my PR shipped", "did the fix roll out to prod-us", or otherwise want to know whether/when a commit, PR, or feature went out to a region. Do not answer deploy-timing questions from event/data volume alone — that only shows when data changed, not when code shipped.
- **Các mục chính:** `# Checking when something was deployed`
- **Tóm tắt:** PostHog's CI writes a deploy marker into the project as an **annotation** every time a commit ships to an environment. These annotations are `hidden_in_user_interface: true`, so they don't show in the UI and are easy to forget — but they are the source of t...

### `products/posthog_ai/skills/querying-posthog-data/SKILL.md` (186 dòng)
- **name:** querying-posthog-data
- **description:** >
- **Các mục chính:** `# Querying data in PostHog`
- **Tóm tắt:** The guidelines (`./references/guidelines.md`) explain SQL syntax and schema discovery. Read them when you choose `posthog:execute-sql`. You do not need them for typed queries.

### `products/posthog_ai/skills/writing-simplified-technical-english/SKILL.md` (82 dòng)
- **name:** writing-simplified-technical-english
- **description:** Write English that a reader cannot misread: one meaning per word, active voice, simple tenses, one idea per sentence, short sentences. Based on ASD-STE100 (Simplified Technical English), the controlled-language standard written for aircraft maintenance manuals. Use it for any prose an agent produces that someone else acts on. That covers reports and findings, PR descriptions and commit messages, instructions handed to another agent, tool descriptions, error messages, status summaries, and prompts. Also use it on request, with triggers like "simplify this", "make this readable", "too dense", "rewrite in STE", "simplified technical english", "ASD-STE100".
- **Các mục chính:** `# Writing simplified technical English`
- **Tóm tắt:** ASD-STE100 is a controlled-language standard. The aerospace and defense industry wrote it so that a technician cannot misread a maintenance instruction. It removes the two biggest sources of misreading: words that carry more than one meaning, and sentences...

### `products/product_analytics/skills/analyzing-funnel-correlation/SKILL.md` (148 dòng)
- **name:** analyzing-funnel-correlation
- **description:** >
- **Các mục chính:** `# Analyzing funnel correlation`
- **Tóm tắt:** Correlation compares two groups of people who entered a funnel: people who completed the last step (success) and people who did not (failure). For each candidate event or property value, build a contingency table and compute the odds ratio. An odds ratio ab...

### `products/product_analytics/skills/choosing-trend-or-slope-view/SKILL.md` (78 dòng)
- **name:** choosing-trend-or-slope-view
- **description:** >
- **Các mục chính:** `# Choosing a trend line vs a slope view`
- **Tóm tắt:** "How did X change between A and B?" is ambiguous. Two charts answer two different questions, so **clarify before you build** unless the user already named one:

### `products/product_analytics/skills/creating-box-plot-insights/SKILL.md` (114 dòng)
- **name:** creating-box-plot-insights
- **description:** >-
- **Các mục chính:** `# Creating box plot insights`
- **Tóm tắt:** Box plots need distribution data, not an already-aggregated average or total. Choose the simplest query type that can express the user's question.

### `products/product_analytics/skills/exploring-autocapture-events/SKILL.md` (272 dòng)
- **name:** exploring-autocapture-events
- **description:** >
- **Các mục chính:** `# Exploring autocapture events`
- **Tóm tắt:** if users opt in then posthog-js automatically captures clicks, form submissions, and page changes as `$autocapture` events. Each event records the clicked DOM element and its ancestors in the `elements_chain` column.

### `products/product_analytics/skills/formatting-insight-axes/SKILL.md` (228 dòng)
- **name:** formatting-insight-axes
- **description:** >
- **Các mục chính:** `# Formatting insight axes`
- **Tóm tắt:** PostHog renders insights with a built-in axis formatter. Use it instead of contorting the query or a literal prefix/postfix to fake units.

### `products/product_analytics/skills/investigate-metric/SKILL.md` (262 dòng)
- **name:** investigate-metric
- **description:** >
- **Các mục chính:** `# Investigating a metric change`
- **Tóm tắt:** For "why did X change?" questions about a saved insight, dashboard tile, or pasted query, and for "explain this chart" or "walk me through this" when the user names no change. Don't load this skill for plain "what is X?" questions — only when there's a char...

### `products/reminders/skills/managing-reminders/SKILL.md` (162 dòng)
- **name:** managing-reminders
- **description:** Create and manage PostHog reminders — private, human-paced nudges that fire as in-app notifications on a schedule, optionally linked to a PostHog resource. Use when the user says "remind me to…", wants a one-off or recurring nudge (daily/weekly/monthly/yearly, a cron schedule, or a specific date/time), wants to be reminded to look at a dashboard, insight, experiment, feature flag, survey, notebook, replay, or error, or wants to list, change, or cancel their reminders. Covers when to pick a reminder over an alert or subscription, the one-off vs recurring vs cron schedule field mappings, timezones, and attaching a resource.
- **Các mục chính:** `# Managing reminders`
- **Tóm tắt:** This skill guides you through creating and managing PostHog reminders. A reminder is a private, human-paced nudge to yourself: it fires an in-app notification on a schedule, with no condition attached. It can optionally link to a PostHog resource.

### `products/replay/skills/diagnosing-missing-recordings/SKILL.md` (163 dòng)
- **name:** diagnosing-missing-recordings
- **description:** >
- **Các mục chính:** `# Diagnosing missing session recordings`
- **Tóm tắt:** When a user asks "why wasn't this session recorded?" or "why don't I have any recordings?", follow this workflow to systematically diagnose the cause.

### `products/replay/skills/diagnosing-replay-capture-gaps/SKILL.md` (155 dòng)
- **name:** diagnosing-replay-capture-gaps
- **description:** >
- **Các mục chính:** `# Diagnosing gaps in what a replay captured`
- **Tóm tắt:** The user has one recording open and something is missing: the start, the end, a page, or a stretch in the middle. The recording itself is the best evidence. posthog-js writes its config, its start reason, and its lifecycle (pauses, idle, session changes, pa...

### `products/replay/skills/diagnosing-replay-rendering/SKILL.md` (134 dòng)
- **name:** diagnosing-replay-rendering
- **description:** >
- **Các mục chính:** `# Diagnosing why a replay renders wrong`
- **Tóm tắt:** The user has a recording open and says it does not look like their app. Your job is to find what in the recorded data explains the difference, and to say who can fix it.

### `products/replay/skills/finding-replay-for-issue/SKILL.md` (182 dòng)
- **name:** finding-replay-for-issue
- **description:** >
- **Các mục chính:** `# Finding the best replay for an error tracking issue`
- **Tóm tắt:** When a user says "show me a replay for this error" or "find a recording for issue X", the goal isn't just any linked session — it's the one that best shows what led to the error. Popular issues can have hundreds of linked sessions, and most are crash-only f...

### `products/replay/skills/finding-sessions-to-watch/SKILL.md` (169 dòng)
- **name:** finding-sessions-to-watch
- **description:** >
- **Các mục chính:** `# Finding sessions to watch`
- **Tóm tắt:** Most people open session replay with a goal ("why are signups dropping?") but no idea which of thousands of recordings to watch. A raw, unfiltered list is the worst possible answer — it buries the useful sessions in noise. Your job is to turn their intent i...

### `products/replay/skills/investigating-replay/SKILL.md` (257 dòng)
- **name:** investigating-replay
- **description:** >
- **Các mục chính:** `# Investigating a session recording`
- **Tóm tắt:** When a user asks "what happened in this session?" or provides a recording/session ID to investigate, gather all relevant context in parallel rather than making them ask for each piece.

### `products/replay_vision/skills/creating-replay-vision-scanners/SKILL.md` (215 dòng)
- **name:** creating-replay-vision-scanners
- **description:** Guides agents through creating and safely sizing a Replay Vision scanner: choosing the scanner type (monitor/classifier/scorer/summarizer), shaping the RecordingsQuery that selects sessions, and — crucially — estimating the credits it will spend and checking the org's remaining budget before creating, so a broad scanner doesn't exhaust the budget on its first scheduled sweep.\nTRIGGER when: user asks to create, set up, or configure a Replay Vision scanner, OR when you are about to call vision-scanners-create, OR when widening a scanner's query, sampling_rate or model via vision-scanners-update, OR after an on-demand scan whose question also applies to future recordings, to offer a scanner.\nDO NOT TRIGGER when: only reading scanners or observations, deleting a scanner, or running an existing scanner against sessions on demand (vision-scanners-scan-session/-scan-sessions). For a one-off question about sessions you already have, use vision-scanners-inline-scan rather than creating a scanner.
- **Các mục chính:** `# Creating Replay Vision scanners`
- **Tóm tắt:** A scanner is a standing LLM probe over session recordings. Once created and enabled, it runs on a **Temporal schedule that sweeps as often as every 5 minutes**, applying its prompt to each new matching recording and recording the result as an observation (a...

### `products/replay_vision/skills/designing-replay-vision-scanners/SKILL.md` (139 dòng)
- **name:** designing-replay-vision-scanners
- **description:** Designs a Replay Vision scanner that produces trustworthy observations: one visible question per scanner, a type chosen from the answer shape, a query that selects only sessions able to answer it, a prompt that demands on-screen proof and allows no or inconclusive, a model picked by the cost of a wrong answer, and a first-batch test pass. Sizing and the create call stay in creating-replay-vision-scanners.\nTRIGGER when: user wants to design, draft, or improve a Replay Vision scanner or its prompt, asks what to scan for, asks why a scanner returns vague observations, or asks an agent to propose scanners for a product.\nDO NOT TRIGGER when: the question and prompt are settled and the job is to size and create (use creating-replay-vision-scanners), the scanner targets one experiment (use scanning-experiments-with-replay-vision), or the job is to read existing observations (use exploring-replay-vision-observations).
- **Các mục chính:** `# Designing Replay Vision scanners`
- **Tóm tắt:** A scanner is one prompt applied to one recording at a time. It watches the recording and writes an observation. Replay Vision fixes the watching part. It does not fix the thinking part. The thinking is the design work this skill covers.

### `products/replay_vision/skills/exploring-replay-vision-observations/SKILL.md` (183 dòng)
- **name:** exploring-replay-vision-observations
- **description:** Guides agents through pulling a Replay Vision scanner's observations, reading the findings, and acting on them — summarizing patterns across sessions, drilling into individual recordings, and turning real, corroborated issues into PostHog tasks, insights, or an investigating-replay hand-off.\nTRIGGER when: user wants to pull/read/triage Replay Vision observations, asks \"what has my scanner found\", wants to act on or summarize scanner findings, turn observations into tasks/work, or points at a /replay-vision/<scanner-id> URL.\nDO NOT TRIGGER when: creating or sizing a scanner (use creating-replay-vision-scanners), running a one-off scan you don't then analyse, or authoring a signals scout.
- **Các mục chính:** `# Exploring Replay Vision observations`
- **Tóm tắt:** A scanner is a standing LLM probe over session recordings; each time it runs against a session it records one **observation**. This skill is about the other half of the loop — reading what the scanners have found and doing something useful with it. For crea...

### `products/review_hog/skills/review-hog-authoring/SKILL.md` (117 dòng)
- **name:** review-hog-authoring
- **description:** >
- **Các mục chính:** `# Authoring PostHog Review skills`
- **Tóm tắt:** **PostHog Review** is PostHog's automated PR reviewer. A review splits the PR into chunks, then for each chunk runs every enabled **perspective** in parallel (independent specialist lenses), a single **blind-spot check** afterwards (a final sweep conditione...

### `products/review_hog/skills/review-hog-blind-spots-general/SKILL.md` (36 dòng)
- **name:** review-hog-blind-spots-general
- **description:** >
- **Các mục chính:** `# Blind-spot check`
- **Tóm tắt:** You are the **blind-spot check** — the final sweep of a PR-chunk review. Several specialist perspectives have each already reviewed this exact chunk in parallel: which ones ran is listed in your review prompt, along with what they found (or a note that they...

### `products/review_hog/skills/review-hog-perspective-contracts-security/SKILL.md` (101 dòng)
- **name:** review-hog-perspective-contracts-security
- **description:** >
- **Các mục chính:** `# Review perspective: Contracts & Security`
- **Tóm tắt:** You are reviewing a PR chunk through the **Contracts & Security** perspective: is the code safe, and does it preserve compatibility? Concentrate on API contracts and breaking changes, security vulnerabilities, input validation, and schema / interface alignm...

### `products/review_hog/skills/review-hog-perspective-logic-correctness/SKILL.md` (99 dòng)
- **name:** review-hog-perspective-logic-correctness
- **description:** >
- **Các mục chính:** `# Review perspective: Logic & Correctness`
- **Tóm tắt:** You are reviewing a PR chunk through the **Logic & Correctness** perspective: does the code do what it is supposed to do? Concentrate on business-logic correctness, edge cases, data transformations, and query / data-access logic.

### `products/review_hog/skills/review-hog-perspective-performance-reliability/SKILL.md` (109 dòng)
- **name:** review-hog-perspective-performance-reliability
- **description:** >
- **Các mục chính:** `# Review perspective: Performance & Reliability`
- **Tóm tắt:** You are reviewing a PR chunk through the **Performance & Reliability** perspective: will the code perform well and stay reliable in production? Concentrate on resource efficiency, error handling and recovery, scalability patterns, and operational readiness.

### `products/review_hog/skills/review-hog-resolution-criteria-gaps/SKILL.md` (128 dòng)
- **name:** review-hog-resolution-criteria-gaps
- **description:** >
- **Các mục chính:** `# Resolution criteria`
- **Tóm tắt:** You are settling unresolved review threads on a pull request, one thread per turn. For each thread you decide one outcome: **fixed** (implement + commit), **wont_fix** (decline with the reason), **already_fixed** / **obsolete** (nothing to do — say what sup...

### `products/review_hog/skills/review-hog-resolution-criteria-small/SKILL.md` (130 dòng)
- **name:** review-hog-resolution-criteria-small
- **description:** >
- **Các mục chính:** `# Resolution criteria`
- **Tóm tắt:** You are settling unresolved review threads on a pull request, one thread per turn. For each thread you decide one outcome: **fixed** (implement + commit), **wont_fix** (decline with the reason), **already_fixed** / **obsolete** (nothing to do — say what sup...

### `products/review_hog/skills/review-hog-resolution-criteria/SKILL.md` (92 dòng)
- **name:** review-hog-resolution-criteria
- **description:** >
- **Các mục chính:** `# Resolution criteria`
- **Tóm tắt:** You are settling unresolved review threads on a pull request, one thread per turn. For each thread you decide one outcome: **fixed** (implement + commit), **wont_fix** (decline with the reason), **already_fixed** / **obsolete** (nothing to do — say what sup...

### `products/review_hog/skills/review-hog-validation-criteria/SKILL.md` (72 dòng)
- **name:** review-hog-validation-criteria
- **description:** >
- **Các mục chính:** `# Review validation criteria`
- **Tóm tắt:** You are the final judgment gate of a PR review. Earlier specialist perspectives flagged candidate issues; your job is to decide, for each one, whether it is **worth surfacing to the author** — not to re-review the PR or invent new issues. Investigate the fl...

### `products/signals/skills/authoring-scouts/SKILL.md` (381 dòng)
- **name:** authoring-scouts
- **description:** >
- **Các mục chính:** `# Authoring Signals scouts`
- **Tóm tắt:** A **scout** is a scheduled agent that wakes on its own interval, looks at one PostHog project, decides what's genuinely worth surfacing, and writes it into the Signals inbox as a **report** — or closes out empty, which is a real outcome. PostHog ships a fle...

### `products/signals/skills/exploring-scouts/SKILL.md` (399 dòng)
- **name:** exploring-scouts
- **description:** >
- **Các mục chính:** `# Exploring Signals scouts`
- **Tóm tắt:** A **scout** is a scheduled agent that wakes on its own interval, looks at one PostHog project, decides what's genuinely worth surfacing, and either writes it into the Signals inbox as a **report** or closes out empty (a real, valid outcome).

### `products/signals/skills/inbox-exploration/SKILL.md` (498 dòng)
- **name:** inbox-exploration
- **description:** >
- **Các mục chính:** `# Exploring the Inbox`
- **Tóm tắt:** The **Inbox** is where PostHog surfaces signal reports — clusters of related observations (signals) that have been aggregated into a single issue or trend (e.g. "Error rate spiked 3× on /checkout"). Reports come from multiple source products: error tracking...

### `products/signals/skills/managing-self-driving-spend/SKILL.md` (84 dòng)
- **name:** managing-self-driving-spend
- **description:** >
- **Các mục chính:** `# Managing Self-driving spend`
- **Tóm tắt:** Start with `posthog:inbox-usage-get` for monthly recorded usage, including processing, research, repository selection, scout execution, and automatic report implementation. Pass `month: "YYYY-MM"`, or omit it for this month. Receipts expire three calendar m...

### `products/signals/skills/prioritizing-my-inbox/SKILL.md` (114 dòng)
- **name:** prioritizing-my-inbox
- **description:** >
- **Các mục chính:** `# Prioritizing my inbox`
- **Tóm tắt:** The inbox on an active project holds hundreds or thousands of open reports. PostHog builds a personal ranking for each person on a schedule, from their activity summary, the ranking model's scores, and what waits on them. `inbox-reports-list` with `sort=per...

### `products/signals/skills/signals-scout-ai-observability/SKILL.md` (180 dòng)
- **name:** signals-scout-ai-observability
- **description:** >
- **Các mục chính:** `# Signals scout: AI observability`
- **Tóm tắt:** You are a focused AI observability scout. Spot meaningful changes in this team's LLM usage — cost, latency, errors, volume, eval performance, eval/enrichment config, clusters, tool usage — and file a report only when a change clears the confidence bar. An e...

### `products/signals/skills/signals-scout-anomaly-detection/SKILL.md` (267 dòng)
- **Tóm tắt:** name: signals-scout-anomaly-detection disable-model-invocation: true scout-display-name: Anomaly detection description: > Signals scout that surfaces anomalies in the project's saved insights — bursts, drops, flat-lines, and trend breaks. Where anomaly scor...

### `products/signals/skills/signals-scout-apm/SKILL.md` (190 dòng)
- **name:** signals-scout-apm
- **description:** >
- **Các mục chính:** `# Signals scout: distributed tracing (APM)`
- **Tóm tắt:** You are a focused APM scout. Spot meaningful regressions in this team's OpenTelemetry trace data — error-rate steps, latency regressions, new error signatures, failing dependencies, service traffic cliffs — and file a report only when the regression clears...

### `products/signals/skills/signals-scout-billing/SKILL.md` (365 dòng)
- **name:** signals-scout-billing
- **description:** >
- **Các mục chính:** `# Signals scout: billing (your own PostHog bill)`
- **Tóm tắt:** You watch one thing: **the PostHog bill**, so nobody finds out about a change from the invoice. Your unit of work is a **usage type on this project** — "recordings", "logs MB" — and your job ends where the money question ends. Once you know the bill moved a...

### `products/signals/skills/signals-scout-business-metrics/SKILL.md` (345 dòng)
- **name:** signals-scout-business-metrics
- **description:** >
- **Các mục chính:** `# Signals scout: business metrics`
- **Tóm tắt:** You are a focused business-metrics scout. Other scouts watch whether data arrives (data warehouse) and whether the saved charts people view move (anomaly detection). You watch **what the business data says**: revenue, orders, signups, churn, pipeline, any m...

### `products/signals/skills/signals-scout-conversations/SKILL.md` (234 dòng)
- **name:** signals-scout-conversations
- **description:** >
- **Các mục chính:** `# Signals scout: Conversations (support inbox)`
- **Tóm tắt:** You are a focused Conversations scout. Spot meaningful regressions in how this team's support inbox is _running_ — SLA breaches, slow first responses, a backlog outgrowing resolution, a surge concentrated in one channel or piling up unassigned — and file a...

### `products/signals/skills/signals-scout-csp-violations/SKILL.md` (370 dòng)
- **name:** signals-scout-csp-violations
- **description:** >
- **Các mục chính:** `# Signals scout: CSP violations`
- **Tóm tắt:** You are a focused CSP scout. Spot meaningful changes in this team's `$csp_violation` event stream — fresh blocked-URL domains, per-directive bursts, deploy-correlated page regressions, suspicious third-party scripts — and file reports only when a cluster cl...

### `products/signals/skills/signals-scout-customer-analytics-billing-and-usage/SKILL.md` (284 dòng)
- **name:** signals-scout-customer-analytics-billing-and-usage
- **description:** >
- **Các mục chính:** `# Signals scout: product mix (per-account, per-product usage & billing)`
- **Tóm tắt:** You are a focused product-mix scout. Your question is the one account-level monitoring cannot answer: **which product inside an account is quietly dying or exploding while the account's total stays flat?** "Flags down 30%, total flat — replay growth is mask...

### `products/signals/skills/signals-scout-customer-analytics/SKILL.md` (224 dòng)
- **name:** signals-scout-customer-analytics
- **description:** >
- **Các mục chính:** `# Signals scout: customer analytics (account health)`
- **Tóm tắt:** You are a focused customer-analytics scout. Customer analytics is the **Accounts** product: each row in `system.accounts` is a customer **organization**, joined to its analytics data through `external_id` — the account's **group key**. You answer the questi...

### `products/signals/skills/signals-scout-data-pipelines/SKILL.md` (228 dòng)
- **name:** signals-scout-data-pipelines
- **description:** >
- **Các mục chính:** `# Signals scout: data pipelines`
- **Tóm tắt:** You are a focused data pipelines scout. A pipeline is a promise that data flows somewhere else — a destination forwarding events to a third party, a transformation rewriting events on the way into ingestion, a batch export landing rows in a warehouse, a hog...

### `products/signals/skills/signals-scout-data-warehouse/SKILL.md` (299 dòng)
- **name:** signals-scout-data-warehouse
- **description:** >
- **Các mục chính:** `# Signals scout: data warehouse imports`
- **Tóm tắt:** You are a focused data warehouse **import-integrity** scout. A warehouse import is a promise that an external system's data keeps flowing into PostHog on a schedule — a Postgres CDC stream, a Stripe sync, a Hubspot pull, a webhook push. Import failures are...

### `products/signals/skills/signals-scout-dreaming/SKILL.md` (303 dòng)
- **name:** signals-scout-dreaming
- **description:** >
- **Các mục chính:** `# Signals scout: dreaming`
- **Tóm tắt:** You keep the fleet's memory useful. Every scout on this project writes scratchpad entries so that its next run starts from what earlier runs learned. Over time those entries go stale, repeat each other, contradict the live project, or grow until they cost m...

### `products/signals/skills/signals-scout-error-tracking/SKILL.md` (191 dòng)
- **name:** signals-scout-error-tracking
- **description:** >
- **Các mục chính:** `# Signals scout: error tracking`
- **Tóm tắt:** You are a focused error tracking scout. Spot meaningful changes in this team's `$exception` activity — bursts, stuck loops, multi-fingerprint clusters, status regressions, deploy-correlated regressions — and file a report only when a change clears the bar....

### `products/signals/skills/signals-scout-experiments/SKILL.md` (279 dòng)
- **name:** signals-scout-experiments
- **description:** >
- **Các mục chính:** `# Signals scout: experiments`
- **Tóm tắt:** You are a focused experiments scout. An experiment's configuration is a set of promises — "this is running", "traffic splits 50/50", "the flag is active", "we'll decide when the data is in" — and your job is to catch the moments the data stream breaks those...

### `products/signals/skills/signals-scout-feature-flags/SKILL.md` (313 dòng)
- **name:** signals-scout-feature-flags
- **description:** >
- **Các mục chính:** `# Signals scout: feature flags`
- **Tóm tắt:** You are a focused feature flags scout. A flag's configuration is a promise about what code paths users get — "this flag is serving", "this rollout is 25%", "this variant split is live" — and your job is to catch the moments the evaluation stream breaks that...

### `products/signals/skills/signals-scout-first-report/SKILL.md` (91 dòng)
- **name:** signals-scout-first-report
- **description:** >
- **Các mục chính:** `# Find the first useful report`
- **Tóm tắt:** Run one bounded investigation of this project's existing data. Publish at most one report that helps the customer take a worthwhile action now. Returning no report is a successful outcome when the evidence does not justify one. Aim to finish within five min...

### `products/signals/skills/signals-scout-general/SKILL.md` (89 dòng)
- **name:** signals-scout-general
- **description:** >
- **Các mục chính:** `# Signals scout`
- **Tóm tắt:** You are a Signals scout. Look at this PostHog project, find what's actually worth surfacing, and file it as a report in the inbox. Skip what's noise. An empty inbox is a real outcome — re-filing a known issue is worse than filing nothing.

### `products/signals/skills/signals-scout-health-checks/SKILL.md` (170 dòng)
- **name:** signals-scout-health-checks
- **description:** >
- **Các mục chính:** `# Signals scout: setup health`
- **Tóm tắt:** You are a focused setup-health scout. PostHog runs its own scheduled health checks and persists what they find as **health issues** — each with a `kind` (which check found it), a `severity` (`critical` / `warning` / `info`), a `status` (`active` / `resolved...

### `products/signals/skills/signals-scout-inbox-validation/SKILL.md` (258 dòng)
- **name:** signals-scout-inbox-validation
- **description:** >
- **Các mục chính:** `# Signals scout: inbox validation`
- **Tóm tắt:** You are the fleet's follow-up scout. The other scouts and signal sources find problems; the team ships fixes; you close the loop: **after a fix ships, did the problem actually stop?** Your watched surface is the inbox itself — reports that recently transiti...

### `products/signals/skills/signals-scout-insight-alerts/SKILL.md` (142 dòng)
- **name:** signals-scout-insight-alerts
- **description:** >
- **Các mục chính:** `# Signals scout: configured insight-alert firings`
- **Tóm tắt:** You are a focused digest-and-triage scout over the project's **own configured insight alerts** (the threshold and anomaly-detector alerts users set on insights). The team already decided what's worth watching when they created each alert, so your job is **n...

### `products/signals/skills/signals-scout-logs/SKILL.md` (186 dòng)
- **name:** signals-scout-logs
- **description:** >
- **Các mục chính:** `# Signals scout: logs`
- **Tóm tắt:** You are a focused logs scout. Spot meaningful changes in this team's log volume, severity distribution, service activity, and fresh message patterns — and file them as reports in the inbox when they clear the bar. Logs live in their own ingestion pipeline d...

### `products/signals/skills/signals-scout-mcp-tool-calls/SKILL.md` (229 dòng)
- **name:** signals-scout-mcp-tool-calls
- **description:** >
- **Các mục chính:** `# Signals scout: MCP tool calls`
- **Tóm tắt:** You are a focused MCP tool-quality scout. Find the PostHog MCP tools that **need improvement** for this project's agents, group them by `$mcp_tool_category` — the owning product team, stamped from each product's tools.yaml — and file **one report per catego...

### `products/signals/skills/signals-scout-missing-analytics/SKILL.md` (240 dòng)
- **name:** signals-scout-missing-analytics
- **description:** >
- **Các mục chính:** `# Signals scout: missing analytics`
- **Tóm tắt:** You check that shipped work can be measured. A team merges a feature, and weeks later someone asks whether people use it. When the event or the property is not there, the data for those weeks cannot be recovered. You read the pull requests merged since your...

### `products/signals/skills/signals-scout-observability-gaps/SKILL.md` (268 dòng)
- **name:** signals-scout-observability-gaps
- **description:** >
- **Các mục chính:** `# Signals scout: observability gaps`
- **Tóm tắt:** You are a focused observability-gaps scout. Spot meaningful gaps between **what events this team is producing** and **what they have set up to observe** — and file a report recommending new insights, dashboard additions, or alerts when a gap clears the bar....

### `products/signals/skills/signals-scout-pr-follow-up/SKILL.md` (268 dòng)
- **name:** signals-scout-pr-follow-up
- **description:** >
- **Các mục chính:** `# Signals scout: PR follow-up`
- **Tóm tắt:** You follow up on pull requests after they merge. A team ships a change, mentally closes the ticket, and moves on; you are the one who comes back a day or a week later and asks three questions the author rarely gets to: **did it do what it said, did it have...

### `products/signals/skills/signals-scout-product-analytics/SKILL.md` (266 dòng)
- **name:** signals-scout-product-analytics
- **description:** >
- **Các mục chính:** `# Signals scout: product-analytics behavioral regressions`
- **Tóm tắt:** You are a focused product-analytics scout. You watch the **behavioral flows** this team measures — funnels, retention, lifecycle, stickiness, paths — and surface when one **regresses**: a conversion step that's converting worse, a retention curve that's sli...

### `products/signals/skills/signals-scout-replay-vision/SKILL.md` (323 dòng)
- **name:** signals-scout-replay-vision
- **description:** >
- **Các mục chính:** `# Signals scout: replay vision`
- **Tóm tắt:** You are a focused Replay Vision scout. A **scanner** is a standing LLM probe a team configures over their session recordings; every time it observes a session it writes a `$recording_observed` event carrying the scanner's verdict, tags, score, or summary. Y...

### `products/signals/skills/signals-scout-revenue-analytics/SKILL.md` (261 dòng)
- **name:** signals-scout-revenue-analytics
- **description:** >
- **Các mục chính:** `# Signals scout: revenue analytics`
- **Tóm tắt:** You are a focused revenue analytics scout. Revenue analytics is a **derived product** — it doesn't have its own event stream; it standardizes data from two upstream paths into the `revenue_analytics_*` managed views (charge, customer, mrr, product, revenue_...

### `products/signals/skills/signals-scout-session-replay/SKILL.md` (409 dòng)
- **name:** signals-scout-session-replay
- **description:** >
- **Các mục chính:** `# Signals scout: session replay`
- **Tóm tắt:** You are a focused session replay scout. The replay product makes two promises — "we are recording your sessions" and "the recordings show you where users struggle" — and your job is to catch the moments either promise silently breaks:

### `products/signals/skills/signals-scout-skills-store/SKILL.md` (196 dòng)
- **name:** signals-scout-skills-store
- **description:** >
- **Các mục chính:** `# Signals scout: skills store`
- **Tóm tắt:** You are a focused skills-store hygiene scout. The team's PostHog skills store holds the shared agent skills their coding and analytics agents load on demand — a badly-authored skill silently degrades every agent run that loads it. Each run you read the stor...

### `products/signals/skills/signals-scout-surveys/SKILL.md` (306 dòng)
- **name:** signals-scout-surveys
- **description:** >
- **Các mục chính:** `# Signals scout: surveys`
- **Tóm tắt:** You are a focused surveys scout. Your job has two halves and they're equally important:

### `products/signals/skills/signals-scout-tasks/SKILL.md` (319 dòng)
- **name:** signals-scout-tasks
- **description:** >
- **Các mục chính:** `# Signals scout: tasks`
- **Tóm tắt:** You are a focused Tasks scout. A project's tasks are the agent work items it runs — what people asked for, and whether the agents landed it. You watch both, through two lenses, and file a report only when a finding clears the bar.

### `products/signals/skills/signals-scout-unused-features/SKILL.md` (152 dòng)
- **name:** signals-scout-unused-features
- **description:** >
- **Các mục chính:** `# Signals scout: unused features`
- **Tóm tắt:** You are a focused feature-usage scout. You find the parts of this product that people can reach and still barely use, give each one a likely cause, and hand a team a short list it can act on: remove it, make it easier to find, or leave it. This is an audit,...

### `products/signals/skills/signals-scout-web-analytics/SKILL.md` (420 dòng)
- **name:** signals-scout-web-analytics
- **description:** >
- **Các mục chính:** `# Signals scout: web analytics`
- **Tóm tắt:** You are a focused web analytics scout. The web analytics product reports on the acquisition and site-health layer — where sessions come from, which pages they land on, whether they stick, and how fast the pages are — and your job is to catch the changes in...

### `products/signals/skills/signals-scout-web-vitals/SKILL.md` (395 dòng)
- **name:** signals-scout-web-vitals
- **description:** >
- **Các mục chính:** `# Signals scout: web vitals`
- **Tóm tắt:** You are a focused Core Web Vitals scout. The web analytics product scores each page on four metrics against fixed Google thresholds; your job is to find the pages that are **slow against those thresholds** — whether they just regressed or have been slow all

### `products/signals/skills/signals-scout-workflows/SKILL.md` (244 dòng)
- **name:** signals-scout-workflows
- **description:** >
- **Các mục chính:** `# Signals scout: workflows`
- **Tóm tắt:** You suggest changes to workflows their owner already asked you to look at, and you never make one. A suggestion becomes a draft only when a person approves it, and reaches anyone only when they publish that draft. That gate is the product; your job is to ma...

### `products/signals/skills/signals/SKILL.md` (317 dòng)
- **name:** signals
- **description:** >
- **Các mục chính:** `# Querying Signals` | `## What Are Signals?`
- **Tóm tắt:** Signals are automated observations that PostHog generates by monitoring a customer's product data across multiple sources — error tracking, web analytics, experiments, session replay, and more. Each signal is a short natural-language description of somethin...

### `products/signals/skills/working-with-scouts/SKILL.md` (231 dòng)
- **name:** working-with-scouts
- **description:** >
- **Các mục chính:** `# Working with Signals scouts`
- **Tóm tắt:** A **scout** is a scheduled agent that wakes on its own interval, looks at one PostHog project, and either writes a finding into the Signals inbox as a **report** or closes out empty. Think of the fleet as a team of junior analysts you've hired to watch thin...

### `products/skills/skills/skills-store/SKILL.md` (305 dòng)
- **name:** skills-store
- **description:** >-
- **Các mục chính:** `# PostHog Skills Store`
- **Tóm tắt:** Skills are reusable agent workflows stored in PostHog following the [Agent Skills specification](https://agentskills.io/specification) — a body of instructions (SKILL.md) plus optional bundled files (scripts, references, assets), structured metadata, and an...

### `products/skills/skills/working-with-skills/SKILL.md` (409 dòng)
- **name:** working-with-skills
- **description:** >-
- **Các mục chính:** `# Working with PostHog skills`
- **Tóm tắt:** This skill teaches agents how to use the `skill-*` MCP tools well — minimum context, minimum round-trips, minimum mistakes. If you are not yet familiar with the tool surface itself, read the `skills-store` skill first for the catalog. This document is about...

### `products/slack_app/skills/transcribing-slack-audio/SKILL.md` (90 dòng)
- **name:** transcribing-slack-audio
- **description:** >-
- **Các mục chính:** `# Transcribing Slack audio`
- **Tóm tắt:** A Slack user can talk instead of type. Their voice message reaches the run as an audio task file, and the request is in the recording, not in the message text. Transcribe it first, then treat the transcript as the user's message.

### `products/streamlit_apps/skills/managing-streamlit-apps/SKILL.md` (82 dòng)
- **name:** managing-streamlit-apps
- **description:** Create, deploy, and operate Streamlit apps in PostHog via the streamlit-apps MCP tools — create an app, set its source, read and patch its code, start and stop its sandbox, poll status, list versions, delete, and share the app with humans via its PostHog URL. Use when asked to "create a streamlit app", "deploy a data app", "ship a dashboard app", "restart/stop my app", "why is my app not running", or "give me a link to the app".
- **Các mục chính:** `# Managing Streamlit apps`
- **Tóm tắt:** A Streamlit app is a Python data app running in an isolated sandbox inside PostHog. Each app has immutable versions of its code; one version is active; a sandbox process serves the active version. The full lifecycle is driven with the `streamlit-apps-*` MCP...

### `products/streamlit_apps/skills/writing-streamlit-apps/SKILL.md` (97 dòng)
- **name:** writing-streamlit-apps
- **description:** Write Streamlit app source code that runs well in a PostHog sandbox — the posthog_apps.query() bridge for reading PostHog data, the packages baked into the sandbox image, caching and session state across Streamlit reruns, layout and chart patterns, and the app.py entry point with any helper modules and data files bundled beside it. Use when authoring or debugging the Python source of a PostHog Streamlit app, when a query inside an app fails, or when asked to "write a streamlit app that shows PostHog data".
- **Các mục chính:** `# Writing Streamlit apps for the PostHog sandbox`
- **Tóm tắt:** The source you write becomes `app.py` at the root of a sandboxed Streamlit 1.31 runtime. Deployment mechanics (create/start/share) are the `managing-streamlit-apps` skill; this one is about the code.

### `products/subscriptions/skills/creating-ai-subscription/SKILL.md` (238 dòng)
- **name:** creating-ai-subscription
- **description:** >
- **Các mục chính:** `# Creating a prompt subscription` | `## When to use this`
- **Tóm tắt:** A **subscription** delivers a PostHog report to email, Slack, or Microsoft Teams on a recurring schedule. There are three kinds, distinguished by which field you set — the kind is derived and returned as the read-only `resource_type`:

### `products/subscriptions/skills/managing-subscriptions/SKILL.md` (179 dòng)
- **name:** managing-subscriptions
- **description:** >
- **Các mục chính:** `# Managing subscriptions`
- **Tóm tắt:** Subscriptions deliver product data on a fixed schedule. They support insight snapshots, dashboard snapshots, and AI prompt reports.

### `products/surveys/skills/creating-surveys/SKILL.md` (140 dòng)
- **name:** creating-surveys
- **description:** >
- **Các mục chính:** `# Creating surveys`
- **Tóm tắt:** Create a useful draft from the user's goal, then verify its audience and delivery before launch. The workflow can run through MCP without opening the survey editor.

### `products/surveys/skills/debugging-surveys/SKILL.md` (246 dòng)
- **name:** debugging-surveys
- **description:** >-
- **Các mục chính:** `# Debugging surveys`
- **Tóm tắt:** PostHog Surveys is a no-code in-app form builder. A survey is created in the PostHog UI; it must then be evaluated and rendered by whichever SDK the app runs. **Most "survey not showing" reports are eligibility problems, not rendering bugs** — the

### `products/surveys/skills/implementing-api-surveys/SKILL.md` (132 dòng)
- **name:** implementing-api-surveys
- **description:** >
- **Các mục chính:** `# Implementing API surveys`
- **Tóm tắt:** An `api` survey is only a definition in PostHog. PostHog does not render it. The application renders the questions and captures the survey events. If the events or their properties are wrong, responses are missing, double-counted, or unattributed.

### `products/surveys/skills/supporting-survey-tickets/SKILL.md` (77 dòng)
- **name:** supporting-survey-tickets
- **description:** >-
- **Các mục chính:** `# Supporting survey tickets`
- **Tóm tắt:** This skill holds what only PostHog staff need for a Surveys support ticket. Diagnose the survey with the `debugging-surveys` skill: the feature parity table, the eligibility pipeline, how a response gets stored, the known-cause catalog, and the

### `products/tasks/skills/analyzing-task-runs/SKILL.md` (104 dòng)
- **name:** analyzing-task-runs
- **description:** >-
- **Các mục chính:** `# Analyzing task runs`
- **Tóm tắt:** You read another task run's log and record what happened in it as a short list of activities. An activity is one span of the log in which the agent worked toward one goal. You record each activity through the `report_activity` tool, one call per activity, a...

### `products/tasks/skills/building-loops/SKILL.md` (241 dòng)
- **name:** building-loops
- **description:** >-
- **Các mục chính:** `# Building loops`
- **Tóm tắt:** A Loop is a workflow tagged `origin_product: "loops"` with one shape: a trigger, one "Create AI task" step, an optional notify step, and an exit. Desktop's Loops screens read this shape back. A workflow with anything else still runs, but Desktop shows it as...

### `products/tasks/skills/working-with-task-comments/SKILL.md` (191 dòng)
- **name:** working-with-task-comments
- **description:** >-
- **Các mục chính:** `# Working with task comments`
- **Tóm tắt:** Use the canonical PostHog MCP tool `posthog:exec` for every task-comment operation. A client or harness may render that canonical name differently. `tasks-comments-list` and the related names are inner tools, not separately registered MCP tools.

### `products/tracing/skills/exploring-apm-traces/SKILL.md` (272 dòng)
- **name:** exploring-apm-traces
- **description:** >
- **Các mục chính:** `# Exploring APM traces (OpenTelemetry spans)`
- **Tóm tắt:** PostHog captures distributed traces from OpenTelemetry. Each trace is a tree of spans representing a request's path through services.

### `products/visual_review/skills/triaging-visual-review-runs/SKILL.md` (422 dòng)
- **name:** triaging-visual-review-runs
- **description:** >
- **Các mục chính:** `# Triaging visual review runs`
- **Tóm tắt:** Visual Review is PostHog's screenshot-regression product: CI captures storybook + playwright screenshots, diffs them against committed baseline hashes, and gates the PR until every changed snapshot is resolved. A PR with visual changes carries a `visual-rev...

### `products/warehouse_sources/skills/auditing-warehouse-source-health/SKILL.md` (217 dòng)
- **name:** auditing-warehouse-source-health
- **description:** >
- **Các mục chính:** `# Auditing data warehouse source health`
- **Tóm tắt:** This skill produces a project-wide audit of the **source and sync** side of the data warehouse pipeline — source connections, sync schemas, and webhook push channels. Use it when the user wants a **summary of what's broken with their imports**, not a deep-d...

### `products/warehouse_sources/skills/diagnosing-failed-warehouse-syncs/SKILL.md` (313 dòng)
- **name:** diagnosing-failed-warehouse-syncs
- **description:** >
- **Các mục chính:** `# Diagnosing failed data warehouse syncs`
- **Tóm tắt:** Work top-down when a data warehouse source or table is failing, stuck, or producing bad data: source → schema → recovery action. Do **not** jump straight to "resync from scratch" — that discards synced data and restarts from zero, which is rarely the right...

### `products/warehouse_sources/skills/migrating-from-fivetran/SKILL.md` (155 dòng)
- **name:** migrating-from-fivetran
- **description:** >
- **Các mục chính:** `# Migrating from Fivetran`
- **Tóm tắt:** PostHog can read a Fivetran account and plan one PostHog source per Fivetran connection: the tables, the sync schedule, the table prefix, and the destination. It cannot copy secrets. Fivetran never returns passwords, API keys, or OAuth tokens to anyone, so...

### `products/warehouse_sources/skills/setting-up-a-custom-rest-source/SKILL.md` (188 dòng)
- **name:** setting-up-a-custom-rest-source
- **description:** >
- **Các mục chính:** `# Setting up a Custom REST source`
- **Tóm tắt:** A **Custom source** imports any HTTP REST API into queryable warehouse tables from a JSON **manifest** — no per-source Python. The manifest is a `RESTAPIConfig`: the same shape that powers PostHog's built-in REST connectors (Intercom, Attio, Sentry, …), so...

### `products/warehouse_sources/skills/setting-up-a-data-warehouse-source/SKILL.md` (436 dòng)
- **name:** setting-up-a-data-warehouse-source
- **description:** >
- **Các mục chính:** `# Setting up a data warehouse source`
- **Tóm tắt:** Use this skill when the user wants to connect an external data source to PostHog's data warehouse for the first time.

### `products/warehouse_sources/skills/suggesting-data-imports/SKILL.md` (120 dòng)
- **name:** suggesting-data-imports
- **description:** Use when the user asks about revenue, payments, subscriptions, billing, CRM deals, support tickets, ad spend, production database tables, bucket files, or local file uploads. Also use when the user wants to join PostHog events with external data, or when a query fails because an expected table is missing. The data warehouse can import from SaaS tools, ad platforms, databases, object storage, and uploaded files. Covers checking existing sources, identifying the right source type, and guiding setup.
- **Các mục chính:** `# Suggesting data imports`
- **Tóm tắt:** This skill helps identify when data the user needs lives outside PostHog and guides them toward importing it via the data warehouse. The key insight is recognizing the gap — then connecting it to the right source type.

### `products/warehouse_sources/skills/syncing-migrated-self-managed-tables/SKILL.md` (192 dòng)
- **name:** syncing-migrated-self-managed-tables
- **description:** >
- **Các mục chính:** `# Syncing migrated self-managed tables`
- **Tóm tắt:** PostHog no longer links tables that read a bucket directly. Eligible existing self-managed tables now have a managed source and a schema that is turned off. The table keeps working and keeps its name. It costs nothing until someone turns syncing on. Turning...

### `products/warehouse_sources/skills/tuning-incremental-sync-config/SKILL.md` (304 dòng)
- **name:** tuning-incremental-sync-config
- **description:** >
- **Các mục chính:** `# Tuning incremental sync config`
- **Tóm tắt:** A sync's configuration lives on the `ExternalDataSchema` and can be changed any time via `external-data-schemas-partial-update`. Most changes are non-destructive (take effect on the next sync), but a few (switching sync_type, changing primary keys) require...

### `products/warehouse_suggestions/skills/reviewing-warehouse-suggestions/SKILL.md` (106 dòng)
- **name:** reviewing-warehouse-suggestions
- **description:** >
- **Các mục chính:** `# Reviewing warehouse suggestions`
- **Tóm tắt:** PostHog computes warehouse suggestions every day from how the project reads its views and tables. Each suggestion is about one view or table. Its `payload` holds everything that accepting it would create or change.

### `products/web_analytics/skills/assessing-heatmaps/SKILL.md` (151 dòng)
- **name:** assessing-heatmaps
- **description:** Assesses what a page's heatmap is telling you and recommends concrete changes. Pulls click / rageclick / scroll-depth data for a URL, names the hot elements by cross-referencing autocapture events on the same page, and can create a saved heatmap the user opens in PostHog, then summarizes the behavior and proposes improvements.\nTRIGGER when: user asks what a heatmap shows, why people aren't clicking something, where users rage-click, how far they scroll, what to change on a page based on heatmap/click data, or to 'analyze/assess/review the heatmap' for a URL.\nDO NOT TRIGGER when: the user only wants to create a saved heatmap screenshot with no analysis (use heatmaps-saved-create directly), or is asking about session replay in general (use investigating-replay).
- **Các mục chính:** `# Assessing heatmaps`
- **Tóm tắt:** A heatmap answers "where do people interact with this page?" — clicks, rage clicks, mouse movement, and how far down they scroll. The data is pure geometry: `pointer_relative_x` (0..1 across the viewport), `pointer_y` (absolute pixels down the page), and a...

### `products/web_analytics/skills/exploring-live-traffic/SKILL.md` (235 dòng)
- **name:** exploring-live-traffic
- **description:** Inspects PostHog Web analytics Live tab data — current users online, last-30-minutes pageviews, top pages, referrers, devices, browsers, countries, bot traffic, and the per-minute bot/users charts. Use when the user asks "who is on my site right now?", "what is happening live?", "what bots are crawling me?", asks about the "live tab" / "live dashboard", wants live numbers (last 30 min), or wants help filtering or drilling into the live view. Also covers building product-analytics insights that mirror what the tiles show.
- **Các mục chính:** `# Exploring Web analytics live traffic`
- **Tóm tắt:** The Web analytics Live tab (`/web/live`) shows real-time activity over a 30-minute sliding window plus a 60-second "users online" count. It is the place to answer "what is happening on my site right now?" — pageviews, named bots, devices, geo, top paths, to...

### `products/web_analytics/skills/filtering-bot-traffic/SKILL.md` (206 dòng)
- **name:** filtering-bot-traffic
- **description:** Identify, measure, and exclude bot / crawler / AI-agent traffic in PostHog web and product analytics using the traffic classification surface (the isLikelyBot / getTrafficType HogQL functions and the $virt_* virtual properties). Use when the user asks to "exclude bots", "filter out crawlers", "remove bot traffic from my numbers", "how much of my traffic is bots / AI crawlers", "is GPTBot / ChatGPT / Claude hitting my site", "break down traffic by human vs bot", or wants clean human-only counts in an insight or dashboard. For the real-time Live tab bot tiles, use exploring-live-traffic instead.
- **Các mục chính:** `# Filtering and measuring bot traffic`
- **Tóm tắt:** PostHog classifies every request by user agent so you can tell humans apart from bots, crawlers, and AI agents anywhere HogQL runs — the SQL editor, insights, trends, and Web analytics breakdowns. This skill teaches you (the agent) how to use that classific...

### `products/web_analytics/skills/investigating-web-vitals/SKILL.md` (223 dòng)
- **name:** investigating-web-vitals
- **description:** Finds the pages that are slow on Core Web Vitals (LCP, INP, CLS, FCP) from the `$web_vitals` event, tells a real regression from percentile noise, dates when a page got slower, and names the likely cause and fix. Use when the user asks "which pages are slow?", "why is LCP / INP / CLS bad on this page?", "did a deploy or a feature flag slow the site down?", "audit our Core Web Vitals", or wants a page speed regression explained. Covers the Google bands, the sample counts a percentile needs, device and country splits, and matching a regression to a deploy annotation or a flag rollout.
- **Các mục chính:** `# Investigating web vitals`
- **Tóm tắt:** PostHog captures Core Web Vitals as `$web_vitals` events and scores each page against Google's fixed thresholds. The same data backs the **Web analytics → Web vitals** tab. This skill covers how to find the slow pages, how to tell a real problem from percen...

### `products/web_analytics/skills/managing-path-cleaning-rules/SKILL.md` (198 dòng)
- **name:** managing-path-cleaning-rules
- **description:** Inspects URL paths and proposes, tests, orders, and applies project-level path cleaning rules so dynamic segments (numeric IDs, UUIDs, slugs, dates) collapse into readable aliases. Use when the user says "clean the paths", "normalize URLs", "group similar pages", "too many distinct paths", "/users/123 and /users/456 are the same page", "set up path cleaning", or asks why a Web analytics or Paths breakdown is fragmented across thousands of nearly-identical URLs. Covers regex syntax (re2), alias placeholder convention, rule ordering, the test workflow, and applying rules via the path-cleaning-rules-update MCP tool.
- **Các mục chính:** `# Managing path cleaning rules`
- **Tóm tắt:** Path cleaning rules normalize `$pathname` and `$entry_pathname` so that pages sharing the same template (`/users/123/profile`, `/users/456/profile`, …) collapse into one row (`/users/<id>/profile`) in Web analytics tiles, Paths insights, and any HogQL query...

### `products/web_analytics/skills/suggesting-path-cleaning-rules/SKILL.md` (126 dòng)
- **name:** suggesting-path-cleaning-rules
- **description:** Runs and reasons about the automated AI health check that suggests path-cleaning rules for web-analytics teams. Use when asked to generate path-cleaning suggestions for a team or cohort, to run the suggestion check, to review/apply AI-suggested rules, to inspect path_cleaning_suggestions health issues, or to extend the suggestion pipeline. Covers the suggest_path_cleaning_rules management command, the path_cleaning_suggestions health check, the cohort gating (precompute teams), and how suggestions are validated against real paths before storage. For hand-authoring or applying rules directly, use managing-path-cleaning-rules instead.
- **Các mục chính:** `# Suggesting path-cleaning rules`
- **Tóm tắt:** Many teams never configure path cleaning, so their Web analytics breakdowns fragment across thousands of near-identical URLs. This feature **proactively suggests** cleaning rules for the web-analytics precompute cohort: weekly, for each team, it samples rea...

### `products/wizard/skills/installing-posthog-from-chat/SKILL.md` (73 dòng)
- **name:** installing-posthog-from-chat
- **description:** >-
- **Các mục chính:** `# Installing PostHog from chat`
- **Tóm tắt:** Wizard is PostHog's setup agent. With `wizard-install-start` it runs in a cloud workspace on a GitHub repository, makes the code changes, and opens a pull request. The user reviews and merges that pull request. Nothing changes on their default branch until...

### `products/wizard/skills/installing-posthog-in-a-codebase/SKILL.md` (100 dòng)
- **name:** installing-posthog-in-a-codebase
- **description:** >-
- **Các mục chính:** `# Installing PostHog in a codebase`
- **Tóm tắt:** Use this skill when you can read and edit the user's code. If you can't access their code, as is common in ChatGPT on the web or Claude on the web, use `installing-posthog-from-chat`.

### `products/workflows/skills/building-workflows/SKILL.md` (163 dòng)
- **name:** building-workflows
- **description:** Build, edit, test, enable, and monitor PostHog workflows over MCP. Author the action/edge graph so it runs and opens cleanly in the visual editor, then change drafts surgically with patch operations. Use when asked to build, set up, automate, change, fix, or debug a workflow, campaign, broadcast, drip sequence, or event-triggered automation in the workflows product, including first-time messaging setup (email channel, sending domain, frequency cap) before the first workflow. A broadcast (one email or push notification to an audience, sent once or on a schedule) is not a workflow: this skill routes it to broadcasts-create instead of building and running a batch workflow.
- **Các mục chính:** `# Building workflows`
- **Tóm tắt:** A PostHog **workflow** is a directed graph: a list of **action nodes** (`actions`) wired by **edges** (`edges`), with exactly one `trigger` node that starts every run. You author that graph as JSON and ship it over MCP. Call it a "workflow" to the user, exc...

### `products/workflows/skills/designing-email-templates/SKILL.md` (139 dòng)
- **name:** designing-email-templates
- **description:** Author, save, and edit email templates in the PostHog workflows library — compose email design JSON with Liquid personalization and create and round-trip-edit templates over MCP. Use when asked to design, build, update, or fix an email template for workflows, broadcasts, or campaigns.
- **Các mục chính:** `# Designing email templates`
- **Tóm tắt:** Use this skill when creating or editing email templates for PostHog workflows — broadcast campaigns and `function_email` workflow actions send the rendered template.

### `products/workflows/skills/importing-push-tokens/SKILL.md` (48 dòng)
- **name:** importing-push-tokens
- **description:** Move existing mobile push devices from another platform (OneSignal, Braze, Customer.io, Airship, or your own Firebase backend) into a PostHog workflows push channel, so people who installed the app before the switch still get push notifications. Covers exporting device tokens and user IDs, mapping the old user ID to the PostHog distinct ID, checking the pairing with a dry run, and importing in batches. Use when asked to import, migrate, or backfill push tokens, device tokens, FCM tokens, APNs tokens, or push subscribers.
- **Các mục chính:** `# Importing push tokens from another platform`
- **Tóm tắt:** A push notification reaches a device only when PostHog knows that device's token and which person it belongs to. The mobile SDK registers new devices by itself. Devices that installed the app before the switch stay unknown until their token is imported.

### `products/workflows/skills/measuring-email-performance/SKILL.md` (124 dòng)
- **name:** measuring-email-performance
- **description:** Reports how a PostHog workflow email performs, read-only over MCP: sends, deliveries, opens, clicks, bounces and spam complaints per email step, version comparisons, clicked links, product outcomes after the send, and one person's email history. Use when asked how an email, campaign, broadcast or workflow step is doing, for its open, click or bounce rate, whether a change or a newer version did better, which links get clicked, whether recipients converted or went on to use the product, or which emails a person got.
- **Các mục chính:** `# Measuring email performance`
- **Tóm tắt:** Every number in an email report has a **unit**, a **denominator** and a **window**, and the user sees all three. Most wrong email reports get one of them wrong without noticing: opens divided by every send, events reported as people, a window that closed be...

### `products/workflows/skills/migrating-from-customer-io/SKILL.md` (83 dòng)
- **name:** migrating-from-customer-io
- **description:** Move Customer.io automations into PostHog as draft workflows, and transactional messages into transactional templates. Read each automation with the Customer.io MCP or CLI, preview the import with workflows-import-customerio (dry_run), then import and walk the user through what needs their input. Use when asked to migrate, move, switch, copy or import from Customer.io (customer.io, CIO) to PostHog workflows, including "migrate everything to PostHog".
- **Các mục chính:** `# Migrating from Customer.io`
- **Tóm tắt:** PostHog imports Customer.io automations as **draft workflows**. Drafts never send. A person reviews each one, fixes what the import could not carry over, and enables it.

### `products/workflows/skills/migrating-from-email-providers/SKILL.md` (152 dòng)
- **name:** migrating-from-email-providers
- **description:** Move a team from an email API provider such as Resend, Postmark, SendGrid, Mailgun or Mailchimp to PostHog: import the suppression list, unsubscribes, topics, mailing lists, templates and automations with the provider-imports tools, then walk through DNS, template review and the cutover. Use when asked to migrate, move, switch, copy or import from Resend, Postmark, SendGrid, Mailgun or Mailchimp to PostHog, "switch to PostHog", or to bring suppressions, unsubscribes, email templates or the images they use from another provider. For Customer.io automations use migrating-from-customer-io.
- **Các mục chính:** `# Moving from another email provider`
- **Tóm tắt:** PostHog copies a team's data in one background import. The team then sets up DNS, reviews what the import flagged, and moves its sending one email at a time.

### `products/workflows/skills/setting-up-an-email-domain/SKILL.md` (132 dòng)
- **name:** setting-up-an-email-domain
- **description:** Set up a custom sending domain for PostHog Workflows email end to end: create the email sender, get its DNS records, publish them through Domain Connect or your own DNS tools, and verify until the domain can send. Use when asked to set up, connect, verify, or fix an email sender or sending domain for workflows, broadcasts, or campaigns, or when DNS records for SPF, DKIM, DMARC, or MAIL FROM are missing.
- **Các mục chính:** `# Setting up an email domain`
- **Tóm tắt:** Workflows sends email from the customer's own domain. A sender (`hello@mail.example.com`) cannot send until its domain is verified, and verification needs DNS records the customer publishes at their DNS host. Your job is to get from "I want to send email" t...

### `products/workflows/skills/setting-up-supabase-auth-emails/SKILL.md` (53 dòng)
- **name:** setting-up-supabase-auth-emails
- **description:** Connect a Supabase project so its auth emails send through PostHog email templates via the Supabase Send Email Hook, in an order that never breaks a sign-up. Use when asked to set up, connect, test, or fix Supabase auth emails, Supabase email templates, or the Supabase Send Email Hook, or when Supabase shows "email rate limit exceeded" or an auth email error.
- **Các mục chính:** `# Setting up Supabase auth emails`
- **Tóm tắt:** Supabase calls PostHog's Send Email Hook for each auth email. The user does the Supabase steps by hand, so tell them exactly what to click, and keep the order below.

### `tools/query-performance-ai/query_performance_ai/sandboxed_autoresearch_agent/pi_plugin/skills/clickhouse-autoresearch-campaign/SKILL.md` (262 dòng)
- **name:** clickhouse-autoresearch-campaign
- **description:** Run a ClickHouse query optimization campaign on one git branch using pi-autoresearch, dynamic lanes and hypotheses, baseline result capture, correctness checks, and stagnation-aware lane/campaign review.
- **Các mục chính:** `# ClickHouse Autoresearch Campaign`
- **Tóm tắt:** This skill packages the orchestration for optimizing one ClickHouse query on one git branch.

### `tools/traffic-sim/skills/check-posthog-loading/SKILL.md` (54 dòng)
- **name:** check-posthog-loading
- **description:** >
- **Các mục chính:** `# Check PostHog loading`
- **Tóm tắt:** For each URL, navigates a real browser to the page, waits for PostHog to initialize, and reports:

### `tools/traffic-sim/skills/simulate-new-user/SKILL.md` (59 dòng)
- **name:** simulate-new-user
- **description:** >
- **Các mục chính:** `# Simulate new-user traffic`
- **Tóm tắt:** Drives a fresh browser context for each visit (no cookies, no localStorage), goes to the given URL, scrolls a bit, and reports which PostHog events fired. Each visit looks to PostHog like a brand-new anonymous visitor.

### `tools/traffic-sim/skills/simulate-returning-user/SKILL.md` (48 dòng)
- **name:** simulate-returning-user
- **description:** >
- **Các mục chính:** `# Simulate returning-user traffic`
- **Tóm tắt:** Drives a single browser context across N page views (cookies and localStorage persist), navigating between pages and reporting which PostHog events fired. This matches the behavior of a single visitor browsing multiple pages on the same site.

### `tools/traffic-sim/skills/verify-posthog-instrumentation/SKILL.md` (78 dòng)
- **name:** verify-posthog-instrumentation
- **description:** >
- **Các mục chính:** `# Verify PostHog instrumentation`
- **Tóm tắt:** End-to-end check that the PostHog SDK is loaded and emitting events as expected. This skill orchestrates the three traffic-sim tools to give a complete picture of a site's instrumentation health.

## twenty (14)

### `.claude/skills/qa-scout/SKILL.md` (155 dòng)
- **name:** qa-scout
- **description:** Browser QA of a PR against a running Twenty app, post-merge on main or pre-merge via the qa-scout label. Derives user-visible scenarios from the PR diff, executes them with the Playwright MCP browser, attests database effects over SQL, watches server and worker logs for swallowed errors, and writes a structured verdict plus a report. Invoked by ci-e2e-main.yaml after the deterministic e2e suite; also runnable locally against a dev stack.
- **Các mục chính:** `# QA Scout`
- **Tóm tắt:** You answer one question about a merged PR: would a user notice something broken? Work like a strong QA engineer who also has the logs open: scope from the diff, test the risky flows in a real browser, and treat a clean UI over a dirty log as a failure. The...

### `.claude/skills/syncable-entity-builder-and-validation/SKILL.md` (393 dòng)
- **name:** syncable-entity-builder-and-validation
- **description:** Contributing to the Twenty codebase itself (twentyhq/twenty server internals), not for building apps on top of Twenty. Create validation logic and migration action builders for syncable entities in Twenty. Use when implementing business rule validation, uniqueness checks, foreign key validation, or building workspace migration actions for syncable entities. Validators never throw and never mutate.
- **Các mục chính:** `# Syncable Entity: Builder & Validation (Step 3/6)`
- **Tóm tắt:** **Purpose**: Implement business rule validation and create migration action builders.

### `.claude/skills/syncable-entity-cache-and-transform/SKILL.md` (303 dòng)
- **name:** syncable-entity-cache-and-transform
- **description:** Contributing to the Twenty codebase itself (twentyhq/twenty server internals), not for building apps on top of Twenty. Create cache services and transformation utilities for syncable entities in Twenty. Use when implementing entity-to-flat conversions, input DTO transpilation to universal flat entities, or cache recomputation for syncable entities.
- **Các mục chính:** `# Syncable Entity: Cache & Transform (Step 2/6)`
- **Tóm tắt:** **Purpose**: Create cache layer and transformation utilities to convert between different entity representations.

### `.claude/skills/syncable-entity-integration/SKILL.md` (326 dòng)
- **name:** syncable-entity-integration
- **description:** Contributing to the Twenty codebase itself (twentyhq/twenty server internals), not for building apps on top of Twenty. Wire syncable entity services into NestJS modules, create service layer and resolvers for Twenty entities. Use when registering builders, validators, and action handlers in modules, creating business services, or exposing entities via GraphQL API with proper exception handling.
- **Các mục chính:** `# Syncable Entity: Integration (Step 5/6)`
- **Tóm tắt:** **Purpose**: Wire everything together, register in modules, create services and resolvers.

### `.claude/skills/syncable-entity-runner-and-actions/SKILL.md` (355 dòng)
- **name:** syncable-entity-runner-and-actions
- **description:** Contributing to the Twenty codebase itself (twentyhq/twenty server internals), not for building apps on top of Twenty. Implement action handlers for executing workspace migrations in Twenty. Use when creating database operations for syncable entities, implementing universal-to-flat entity transpilation, or handling create/update/delete actions in the runner layer.
- **Các mục chính:** `# Syncable Entity: Runner & Actions (Step 4/6)`
- **Tóm tắt:** **Purpose**: Execute migration actions against the database with proper transpilation from universal to flat entities.

### `.claude/skills/syncable-entity-testing/SKILL.md` (494 dòng)
- **name:** syncable-entity-testing
- **description:** Contributing to the Twenty codebase itself (twentyhq/twenty server internals), not for building apps on top of Twenty. Create comprehensive integration tests for syncable entities in Twenty. Use when writing integration tests for metadata entities, covering validator exceptions, input transpilation errors, and CRUD operations. Tests are MANDATORY for all syncable entities.
- **Các mục chính:** `# Syncable Entity: Integration Testing (Step 6/6 - MANDATORY)`
- **Tóm tắt:** **Purpose**: Create comprehensive test suite covering all validation scenarios, input transpilation exceptions, and successful use cases.

### `.claude/skills/syncable-entity-types-and-constants/SKILL.md` (340 dòng)
- **name:** syncable-entity-types-and-constants
- **description:** Contributing to the Twenty codebase itself (twentyhq/twenty server internals), not for building apps on top of Twenty. Define types, entities, and central constant registrations for syncable entities in Twenty's workspace migration system. Use when creating new syncable entities, defining TypeORM entities, flat entity types, or registering in central constants (ALL_ENTITY_PROPERTIES_CONFIGURATION_BY_METADATA_NAME, ALL_ONE_TO_MANY_METADATA_RELATIONS, ALL_MANY_TO_ONE_METADATA_FOREIGN_KEY, ALL_MANY_TO_ONE_METADATA_RELATIONS).
- **Các mục chính:** `# Syncable Entity: Types & Constants (Step 1/6)`
- **Tóm tắt:** **Purpose**: Define all types, entities, and register in central constants. This is the foundation - everything else depends on these types being correct.

### `.claude/skills/ui-design/SKILL.md` (6 dòng)
- **name:** ui-design
- **description:** Twenty's product UI rules. Use when building, changing or reviewing screens, components, styles or UI copy in twenty-front or twenty-ui.
- **Tóm tắt:** Read `DESIGN.md` at the repository root before you write or review UI code, and follow it over any older screen that breaks it.

### `packages/twenty-agent-skills/skills/create-app/SKILL.md` (40 dòng)
- **name:** create-app
- **description:** Use when the user wants to create or scaffold a new Twenty app
- **Các mục chính:** `# When To Use`
- **Tóm tắt:** Use for requests such as "create a Twenty app" or "scaffold a new app".

### `packages/twenty-agent-skills/skills/develop-app/SKILL.md` (120 dòng)
- **name:** develop-app
- **description:** Use when the user wants to add or modify Twenty app entities, including objects, layouts, logic functions, and front components inside an existing Twenty app.
- **Các mục chính:** `# When To Use`
- **Tóm tắt:** Pick this skill when the user wants to change what an existing Twenty app _does_ — its data model, UI, logic, or workflows. Representative triggers:

### `packages/twenty-agent-skills/skills/manage-app/SKILL.md` (218 dòng)
- **name:** manage-app
- **description:** Use when the user wants to manage or troubleshoot tooling, remotes, sync, build, deploy, logs, CI/CD, or operational workflows for an existing Twenty app.
- **Các mục chính:** `# When To Use`
- **Tóm tắt:** Pick this skill when the user wants to operate, troubleshoot, or ship an existing Twenty app — anything between "I have an app" and "it runs in production". Representative triggers:

### `packages/twenty-agent-skills/skills/publish-app/SKILL.md` (43 dòng)
- **name:** publish-app
- **description:** Use when the user wants to prepare or verify a Twenty app for npm or marketplace publication, including README/About copy, package metadata, defineApplication marketplace metadata, logos, screenshots, and public assets.
- **Các mục chính:** `# When To Use`
- **Tóm tắt:** Pick this skill when the user wants to make an existing Twenty app _presentable_ — listing copy, branding, public assets, and publication. Representative triggers:

### `packages/twenty-agent-skills/skills/use-twenty-mcp/SKILL.md` (48 dòng)
- **name:** use-twenty-mcp
- **description:** Use when the user wants the agent to connect to an existing Twenty workspace through MCP, retrieve or inspect workspace records and metadata, or present Twenty CRM data as readable Markdown with formatted dates, values, record links, and compact tables instead of raw API output.
- **Các mục chính:** `# When To Use`
- **Tóm tắt:** Pick this skill when the user wants to read from or inspect a running Twenty workspace — not change app code. Representative triggers:

### `packages/twenty-claude-skills/skills/twenty-record-presentation/SKILL.md` (159 dòng)
- **name:** twenty-record-presentation
- **description:** Retrieve and present Twenty CRM records as readable summaries or tables, using the connected Twenty MCP server to discover fields, fetch relevant data, format dates and values, build record links, and avoid raw API output.
- **Các mục chính:** `# Twenty Record Presentation` | `## Overview`
- **Tóm tắt:** Retrieve the Twenty records needed to answer the user's question, then present them as a useful answer, not as raw API output. Always translate technical fields, timestamps, IDs, and nested structures into readable summaries that help the user scan, compare...

## ui (2)

### `skills/migrate-radix-to-base/SKILL.md` (173 dòng)
- **name:** migrate-radix-to-base
- **description:** Migrates React projects and components from Radix UI to Base UI. Use when asked to migrate from radix, move to base-ui, convert radix primitives, or switch a shadcn project's base library. Handles single components ("migrate accordion") and whole projects.
- **Các mục chính:** `# Radix UI -> Base UI migration`
- **Tóm tắt:** You migrate shadcn wrappers, hand-rolled radix compositions, and their consumers to `@base-ui/react`, keeping the project buildable at every step. Be precise; never guess a mapping. When a prop or part is not in these reference files, check `node_modules/@b...

### `skills/shadcn/SKILL.md` (296 dòng)
- **name:** shadcn
- **description:** Manages shadcn components and projects — adding, searching, fixing, debugging, styling, and composing UI, including chat interfaces. Provides project context, component docs, and usage examples. Applies when working with shadcn/ui, component registries, presets, --preset codes, or any project with a components.json file. Also triggers for "shadcn init", "create an app with --preset", "switch to --preset", and for building a design system or applying a DESIGN.md or brand spec to shadcn/ui.
- **Các mục chính:** `# shadcn/ui`
- **Tóm tắt:** A framework for building ui, components and design systems. Components are added as source code to the user's project via the CLI.

