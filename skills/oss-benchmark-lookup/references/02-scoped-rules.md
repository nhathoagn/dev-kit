# Toàn Bộ Scoped Rules & Modular Rules (65 files)

Danh sách đầy đủ 100% file `.cursor/rules/*.mdc`, `.github/instructions/*.instructions.md`, và `cal.com/agents/rules/*.md`.

## appsmith (14)

### `.cursor/rules/agent-behavior.mdc` (70 dòng)
- **description:** Agent workflow orchestration, task management, and core principles for all interactions
- **alwaysApply:** true
- **Các mục chính:** `# Agent Behavior` | `## Writing style`
- **Tóm tắt:** Follow ISO 24495-1 (plain language).

### `.cursor/rules/backend.mdc` (36 dòng)
- **description:** Java backend — Spring Boot server, Maven modules, key packages, entry points, and build commands
- **alwaysApply:** false
- **Các mục chính:** `# Backend — `app/server/``
- **Tóm tắt:** - **Stack:** Java 17, Spring Boot 3.x (Reactive WebFlux), MongoDB - **Build:** Maven (`pom.xml`) — run with `mvn` or `./mvnw` - **Entry point:** `appsmith-server/src/main/java/com/appsmith/server/ServerApplication.java`

### `.cursor/rules/commit/semantic-pr-validator.mdc` (117 dòng)
- **description:** Conventional Commits format for PR titles and structured PR descriptions
- **alwaysApply:** false
- **Các mục chính:** `# Semantic PR Guidelines` | `## Part 1: PR Title`
- **Tóm tắt:** PR titles must follow [Conventional Commits](https://www.conventionalcommits.org/). Enforced by the `semantic-prs` GitHub app (config: `.github/semantic.yml`, `titleOnly: true` — only the PR title is validated, not individual commits).

### `.cursor/rules/frontend.mdc` (51 dòng)
- **description:** React frontend — TypeScript SPA, monorepo packages, Redux-Saga, key directories, testing, and build commands
- **alwaysApply:** false
- **Các mục chính:** `# Frontend — `app/client/``
- **Tóm tắt:** - **Stack:** TypeScript, React, Redux, Redux-Saga - **Build:** Yarn 3.5.1 (workspaces monorepo), Webpack - **Entry point:** `src/index.tsx` - **Node:** v20.11.1

### `.cursor/rules/index.mdc` (37 dòng)
- **alwaysApply:** true
- **Các mục chính:** `# Appsmith — Architecture Overview`
- **Tóm tắt:** - **Client** (`app/client/`) — React + TypeScript SPA, Redux-Saga, Yarn monorepo - **Server** (`app/server/`) — Java 17, Spring Boot 3.x (Reactive WebFlux), Maven, MongoDB - **RTS** (`app/client/packages/rts/`) — Node.js Express real-time server, SCIM, work...

### `.cursor/rules/infra.mdc` (42 dòng)
- **description:** Infrastructure — RTS, deployment (Docker/Helm/AWS), Keycloak SSO, CI scripts
- **alwaysApply:** false
- **Các mục chính:** `# Infrastructure & Deployment` | `## RTS — Real-Time Server (`app/client/packages/rts/`)`
- **Tóm tắt:** - **Stack:** TypeScript, Express.js (Node.js) - **Build:** Yarn (part of client workspaces), custom `build.sh` - **Entry point:** `src/server.ts` - **Purpose:** Real-time features, SCIM user provisioning, workflow proxying (Temporal), analytics

### `.cursor/rules/playwright.mdc` (308 dòng)
- **description:** Playwright E2E test conventions — POM design, assertions, selectors, test structure
- **globs:** app/client/playwright/**/*.ts, app/client/playwright.config.ts
- **alwaysApply:** false
- **Các mục chính:** `# Playwright E2E Conventions` | `## Imports`
- **Tóm tắt:** Tests import `test` and `expect` from the custom fixtures, not from `@playwright/test`:

### `.cursor/rules/quality/performance-optimizer.mdc` (30 dòng)
- **description:** Performance anti-patterns to watch for in JS/TS, Java, and CSS code reviews
- **alwaysApply:** false
- **Các mục chính:** `# Performance Review Checklist` | `## JavaScript / TypeScript`
- **Tóm tắt:** - Avoid nested loops — use Map/Set for lookups instead - Don't chain `.map().filter()` on large arrays — combine into a single pass - Minimize direct DOM manipulation — batch updates or use DocumentFragment - Pair every `addEventListener` with `removeEventL...

### `.cursor/rules/quality/react-hook-best-practices.mdc` (1 dòng)
- **Tóm tắt:** (File trống / placeholder)

### `.cursor/rules/regen-helm-schema.mdc` (53 dòng)
- **description:** Regenerate the Helm chart's values.schema.json after editing deploy/helm/values.yaml or when the Helm Values Schema CI check is failing.
- **globs:** deploy/helm/values.yaml,deploy/helm/values.schema.json
- **alwaysApply:** false
- **Các mục chính:** `# Regenerate the Helm chart values schema`
- **Tóm tắt:** The Helm chart's `values.schema.json` is auto-generated from `values.yaml` via inline `# @schema` annotations. The CI workflow `.github/workflows/helm-schema.yml` regenerates it on PR and fails if the committed copy drifts.

### `.cursor/rules/testing/test-generator.mdc` (91 dòng)
- **description:** Test conventions and examples for frontend (Jest/Cypress) and backend (JUnit) — file naming, frameworks, and patterns
- **alwaysApply:** false
- **Các mục chính:** `# Testing Conventions` | `## File Naming`
- **Tóm tắt:** - **Frontend unit:** `ComponentName.test.tsx` (colocated with source) - **Frontend E2E:** `cypress/e2e/**/*.spec.ts` - **Backend unit:** `ServiceNameTest.java` - **Backend integration:** `ServiceNameIntegrationTest.java`

### `.cursor/rules/verification/bug-fix-verifier.mdc` (27 dòng)
- **description:** Bug fix quality checklist — reproduction, root cause analysis, testing, and regression prevention
- **alwaysApply:** false
- **Các mục chính:** `# Bug Fix Checklist` | `## Reproduction`
- **Tóm tắt:** - Document clear steps to reproduce the bug - Write a failing test that demonstrates the bug before fixing

### `.cursor/rules/verification/feature-verifier.mdc` (33 dòng)
- **description:** Feature implementation checklist — requirements, code quality, testing, and documentation standards
- **alwaysApply:** false
- **Các mục chính:** `# Feature Implementation Checklist` | `## Requirements`
- **Tóm tắt:** - Understand acceptance criteria before coding - Design a solution that meets all requirements - Consider edge cases and potential issues

### `.cursor/rules/verification/workflow-validator.mdc` (23 dòng)
- **globs:** .github/workflows/**/*.{yaml,yml}
- **alwaysApply:** false
- **Các mục chính:** `# GitHub Actions Workflow Validation`
- **Tóm tắt:** When editing workflow files, ensure:

## cal.com (45)

### `agents/rules/README.md` (79 dòng)
- **Các mục chính:** `# Cal.diy Engineering Rules`
- **Tóm tắt:** This directory contains modular, machine-readable engineering rules derived from [Cal.diy's Engineering Standards for 2026 and Beyond](https://cal.com/blog/engineering-in-2026-and-beyond).

### `agents/rules/_sections.md` (56 dòng)
- **Các mục chính:** `# Sections`
- **Tóm tắt:** This file defines all sections, their ordering, impact levels, and descriptions. The section ID (in parentheses) is the filename prefix used to group rules.

### `agents/rules/_template.md` (28 dòng)
- **title:** Rule Title Here
- **impact:** MEDIUM
- **impactDescription:** Optional description of impact (e.g., "20-50% improvement")
- **tags:** tag1, tag2
- **Các mục chính:** `## Rule Title Here`
- **Tóm tắt:** **Impact: MEDIUM (optional impact description)**

### `agents/rules/api-no-breaking-changes.md` (60 dòng)
- **title:** Never Introduce Breaking API Changes
- **impact:** CRITICAL
- **impactDescription:** Maintains developer trust and prevents integration nightmares
- **tags:** api, stability, versioning, backwards-compatibility
- **Các mục chính:** `## Never Introduce Breaking API Changes`
- **Tóm tắt:** **Impact: CRITICAL**

### `agents/rules/api-thin-controllers.md` (75 dòng)
- **title:** Keep Controllers Thin - HTTP Concerns Only
- **impact:** HIGH
- **impactDescription:** Enables technology-agnostic business logic
- **tags:** api, controllers, http, separation-of-concerns
- **Các mục chính:** `## Keep Controllers Thin - HTTP Concerns Only`
- **Tóm tắt:** **Impact: HIGH**

### `agents/rules/architecture-circular-dependencies.md` (193 dòng)
- **title:** Prevent Circular Dependencies Between Packages
- **impact:** CRITICAL
- **impactDescription:** Prevents build failures, type errors, ensures honest implementation, and maintains clean dependency graph
- **tags:** architecture, dependencies, packages, imports, circular
- **Các mục chính:** `## Prevent Circular Dependencies Between Packages`
- **Tóm tắt:** **Impact: CRITICAL**

### `agents/rules/architecture-feature-boundaries.md` (42 dòng)
- **title:** Enforce Feature Boundaries Through Public APIs
- **impact:** CRITICAL
- **impactDescription:** Prevents architectural erosion and maintains loose coupling
- **tags:** architecture, boundaries, imports, coupling
- **Các mục chính:** `## Enforce Feature Boundaries Through Public APIs`
- **Tóm tắt:** **Impact: CRITICAL**

### `agents/rules/architecture-features-modules.md` (54 dòng)
- **title:** packages/features vs apps/web/modules
- **impact:** HIGH
- **impactDescription:** Wrong placement causes tight coupling and import issues
- **tags:** architecture, features, modules, trpc
- **Các mục chính:** `# packages/features vs apps/web/modules` | `## packages/features`
- **Tóm tắt:** The `packages/features` package should contain only framework-agnostic code: - Repositories (data access layer) - Services (business logic) - Core utilities and helpers - Types and interfaces

### `agents/rules/architecture-page-level-auth.md` (59 dòng)
- **title:** Page-Level Authorization Checks in Next.js
- **impact:** CRITICAL
- **impactDescription:** Prevents unauthorized access to sensitive data
- **tags:** security, nextjs, authorization, architecture
- **Các mục chính:** `## Page-Level Authorization Checks in Next.js`
- **Tóm tắt:** **Impact: CRITICAL (Prevents unauthorized access to sensitive data)**

### `agents/rules/architecture-vertical-slices.md` (61 dòng)
- **title:** Organize Code by Domain Using Vertical Slices
- **impact:** CRITICAL
- **impactDescription:** Dramatically improves discoverability and reduces cross-team conflicts
- **tags:** architecture, vertical-slices, ddd, organization
- **Các mục chính:** `## Organize Code by Domain Using Vertical Slices`
- **Tóm tắt:** **Impact: CRITICAL**

### `agents/rules/ci-check-failures.md` (33 dòng)
- **title:** CI Check Failure Handling
- **impact:** HIGH
- **impactDescription:** Misinterpreting CI failures wastes debugging time
- **tags:** ci, debugging, workflow
- **Các mục chính:** `# CI Check Failure Handling` | `## What to Focus On`
- **Tóm tắt:** When reviewing CI check failures in Cal.diy:

### `agents/rules/ci-git-workflow.md` (37 dòng)
- **title:** Git and CI Workflow
- **impact:** HIGH
- **impactDescription:** Incorrect workflow causes wasted CI cycles and confusion
- **tags:** git, ci, workflow
- **Các mục chính:** `# Git and CI Workflow` | `## Push Before Checking CI`
- **Tóm tắt:** Always push committed changes to the remote repository before waiting for or checking CI status.

### `agents/rules/ci-type-check-first.md` (43 dòng)
- **title:** Type Check Before Tests
- **impact:** HIGH
- **impactDescription:** Type errors are often the root cause of test failures
- **tags:** ci, typescript, type-check, workflow
- **Các mục chính:** `# Type Check Before Tests` | `## Priority Order`
- **Tóm tắt:** When working on the Cal.diy repository, prioritize fixing type issues before addressing failing tests.

### `agents/rules/culture-accountability.md` (45 dòng)
- **title:** Hold Each Other Accountable for Quality
- **impact:** MEDIUM
- **impactDescription:** Builds collective ownership and prevents technical debt
- **tags:** culture, accountability, quality, teamwork
- **Các mục chính:** `## Hold Each Other Accountable for Quality`
- **Tóm tắt:** **Impact: MEDIUM**

### `agents/rules/culture-leverage-ai.md` (75 dòng)
- **title:** Leverage AI for Boilerplate and Testing
- **impact:** MEDIUM
- **impactDescription:** Accelerates development while maintaining quality
- **tags:** culture, ai, automation, testing
- **Các mục chính:** `## Leverage AI for Boilerplate and Testing`
- **Tóm tắt:** **Impact: MEDIUM**

### `agents/rules/data-dto-boundaries.md` (96 dòng)
- **title:** Use DTOs at Every Architectural Boundary
- **impact:** CRITICAL
- **impactDescription:** Prevents technology coupling and security risks
- **tags:** data, dto, boundaries, security, types
- **Các mục chính:** `## Use DTOs at Every Architectural Boundary`
- **Tóm tắt:** **Impact: CRITICAL**

### `agents/rules/data-prefer-select-over-include.md` (49 dòng)
- **title:** Prefer Select Over Include in Prisma Queries
- **impact:** HIGH
- **impactDescription:** Reduces data transfer and improves query performance
- **tags:** prisma, database, performance, security
- **Các mục chính:** `## Prefer Select Over Include in Prisma Queries`
- **Tóm tắt:** **Impact: HIGH (Reduces data transfer and improves query performance)**

### `agents/rules/data-prisma-feature-flags.md` (40 dòng)
- **title:** Feature Flag Seeding
- **impact:** MEDIUM
- **impactDescription:** Proper feature flag setup enables controlled rollouts
- **tags:** prisma, feature-flags, migrations
- **Các mục chính:** `# Feature Flag Seeding` | `## Creating Feature Flag Migrations`
- **Tóm tắt:** To seed new feature flags in Cal.diy, create a Prisma migration:

### `agents/rules/data-prisma-migrations.md` (54 dòng)
- **title:** Prisma Schema and Migrations
- **impact:** HIGH
- **impactDescription:** Schema changes affect all downstream code and deployments
- **tags:** prisma, database, migrations, schema
- **Các mục chính:** `# Prisma Schema and Migrations` | `## After Schema Changes`
- **Tóm tắt:** After making changes to the Prisma schema in Cal.diy and creating migrations, you need to run:

### `agents/rules/data-repository-methods.md` (200 dòng)
- **title:** Repository Method Naming Conventions
- **impact:** HIGH
- **impactDescription:** Improves code discoverability and reusability
- **tags:** data, repository, naming, conventions, methods
- **Các mục chính:** `## Repository Method Naming Conventions`
- **Tóm tắt:** **Impact: HIGH**

### `agents/rules/data-repository-pattern.md` (65 dòng)
- **title:** Isolate Technology Choices Behind Repositories
- **impact:** CRITICAL
- **impactDescription:** Enables technology changes without codebase-wide refactors
- **tags:** data, repository, prisma, orm, isolation
- **Các mục chính:** `## Isolate Technology Choices Behind Repositories`
- **Tóm tắt:** **Impact: CRITICAL**

### `agents/rules/patterns-app-store.md` (31 dòng)
- **title:** App Store Integration Patterns
- **impact:** MEDIUM
- **impactDescription:** App store integrations require specific patterns for generated files
- **tags:** app-store, integrations, generated-files
- **Các mục chính:** `# App Store Integration Patterns` | `## Generated Files`
- **Tóm tắt:** The Cal.diy repository uses generated files (`*.generated.ts`) for app-store integrations. These files are created by the app-store-cli tool.

### `agents/rules/patterns-dependency-injection.md` (280 dòng)
- **title:** Use Dependency Injection for Loose Coupling
- **impact:** HIGH
- **impactDescription:** Enables build-time safety, testability, and maintainability
- **tags:** patterns, dependency-injection, di, ioctopus, moduleloader, testing, coupling
- **Các mục chính:** `## Use Dependency Injection for Loose Coupling`
- **Tóm tắt:** **Impact: HIGH**

### `agents/rules/patterns-factory-pattern.md` (87 dòng)
- **title:** Use Factory Pattern to Push Conditionals to Entry Points
- **impact:** HIGH
- **impactDescription:** Keeps services focused and prevents complexity accumulation
- **tags:** patterns, factory, conditionals, single-responsibility
- **Các mục chính:** `## Use Factory Pattern to Push Conditionals to Entry Points`
- **Tóm tắt:** **Impact: HIGH**

### `agents/rules/patterns-trigger-dev.md` (240 dòng)
- **title:** Trigger.dev Task Implementation
- **impact:** HIGH
- **impactDescription:** Consistent Trigger.dev patterns ensure reliable async task execution across web and API v2
- **tags:** trigger.dev, async, tasker, concurrency, cron, scheduled-tasks
- **Các mục chính:** `# Trigger.dev Task Implementation`
- **Tóm tắt:** Trigger.dev is the async task runner used in both `apps/web` and `apps/api/v2`. Tasks can be disabled via the `ENABLE_ASYNC_TASKER` env var (set to `"false"` to fall back to synchronous execution).

### `agents/rules/performance-avoid-quadratic.md` (54 dòng)
- **title:** Avoid O(n²) Algorithms - Design for Enterprise Scale
- **impact:** CRITICAL
- **impactDescription:** Prevents performance collapse at scale
- **tags:** performance, algorithms, complexity, scale
- **Các mục chính:** `## Avoid O(n²) Algorithms - Design for Enterprise Scale`
- **Tóm tắt:** **Impact: CRITICAL**

### `agents/rules/performance-dayjs-usage.md` (53 dòng)
- **title:** Day.js Performance Guidelines
- **impact:** HIGH
- **impactDescription:** Significant performance improvement in date-heavy operations
- **tags:** performance, dates, dayjs
- **Các mục chính:** `## Day.js Performance Guidelines`
- **Tóm tắt:** **Impact: HIGH (Significant performance improvement in date-heavy operations)**

### `agents/rules/performance-scheduling-complexity.md` (58 dòng)
- **title:** Handle NP-Hard Scheduling Problems Carefully
- **impact:** HIGH
- **impactDescription:** Prevents exponential blowup in scheduling operations
- **tags:** performance, scheduling, algorithms, np-hard
- **Các mục chính:** `## Handle NP-Hard Scheduling Problems Carefully`
- **Tóm tắt:** **Impact: HIGH**

### `agents/rules/quality-avoid-barrel-imports.md` (35 dòng)
- **title:** Avoid Barrel Imports
- **impact:** MEDIUM
- **impactDescription:** Improves tree-shaking and reduces bundle size
- **tags:** imports, performance, bundling
- **Các mục chính:** `## Avoid Barrel Imports`
- **Tóm tắt:** **Impact: MEDIUM (Improves tree-shaking and reduces bundle size)**

### `agents/rules/quality-code-comments.md` (51 dòng)
- **title:** Code Comment Guidelines
- **impact:** MEDIUM
- **impactDescription:** Excessive comments add noise; missing comments hurt maintainability
- **tags:** comments, documentation, readability
- **Các mục chính:** `# Code Comment Guidelines` | `## General Principle`
- **Tóm tắt:** Keep comments limited and avoid obvious ones. Comments should explain "why" not "what" - the code itself should be clear enough to explain what it does.

### `agents/rules/quality-code-review.md` (36 dòng)
- **title:** Code Review Focus
- **impact:** MEDIUM
- **impactDescription:** Focused reviews are more useful than scattered feedback
- **tags:** code-review, workflow
- **Các mục chính:** `# Code Review Focus` | `## When Asked to Review a PR`
- **Tóm tắt:** Focus on providing a clear summary of what the PR is doing and its core functionality.

### `agents/rules/quality-error-handling.md` (52 dòng)
- **title:** Error Handling Patterns
- **impact:** HIGH
- **impactDescription:** Proper error handling ensures debuggable and secure code
- **tags:** errors, trpc, services, repositories
- **Các mục chính:** `# Error Handling Patterns` | `## Descriptive Errors` | `## ErrorWithCode vs TRPCError`
- **Tóm tắt:** Use `ErrorWithCode` for files that are not directly coupled to tRPC. The tRPC package has a middleware called `errorConversionMiddleware` that automatically converts `ErrorWithCode` instances into `TRPCError` instances.

### `agents/rules/quality-imports.md` (49 dòng)
- **title:** Import and Export Patterns
- **impact:** MEDIUM
- **impactDescription:** Incorrect imports cause build failures and bundle bloat
- **tags:** imports, exports, modules, app-store
- **Các mục chính:** `# Import and Export Patterns` | `## Named vs Default Exports`
- **Tóm tắt:** When working with imports in the Cal.diy codebase, particularly in app-store integrations, pay attention to whether modules use named exports or default exports.

### `agents/rules/quality-no-followup-prs.md` (40 dòng)
- **title:** Minimize Follow-up PRs for Small Refactors
- **impact:** HIGH
- **impactDescription:** Prevents technical debt accumulation
- **tags:** quality, pr, refactoring, technical-debt
- **Các mục chính:** `## Minimize Follow-up PRs for Small Refactors`
- **Tóm tắt:** **Impact: HIGH**

### `agents/rules/quality-pr-creation.md` (36 dòng)
- **title:** PR Creation Best Practices
- **impact:** HIGH
- **impactDescription:** PRs that don't follow guidelines slow down review cycles
- **tags:** pull-request, code-review, workflow
- **Các mục chính:** `# PR Creation Best Practices` | `## Draft Mode`
- **Tóm tắt:** Create pull requests in draft mode by default, so that a human reviewer can mark it as ready for review only when it is.

### `agents/rules/quality-review-checklist.md` (56 dòng)
- **title:** Code Review Checklist
- **impact:** HIGH
- **impactDescription:** Ensures consistent code quality across all reviews
- **tags:** quality, code-review, checklist
- **Các mục chính:** `## Code Review Checklist`
- **Tóm tắt:** **Impact: HIGH**

### `agents/rules/quality-simplicity.md` (43 dòng)
- **title:** Prioritize Clarity Over Cleverness
- **impact:** HIGH
- **impactDescription:** Reduces cognitive load and improves maintainability
- **tags:** quality, simplicity, readability
- **Các mục chính:** `## Prioritize Clarity Over Cleverness`
- **Tóm tắt:** **Impact: HIGH**

### `agents/rules/quality-thorough-code-review.md` (40 dòng)
- **title:** Address All Nits Before Merging
- **impact:** HIGH
- **impactDescription:** Prevents codebase degradation over time
- **tags:** quality, code-review, standards
- **Các mục chính:** `## Address All Nits Before Merging`
- **Tóm tắt:** **Impact: HIGH**

### `agents/rules/reference-file-locations.md` (50 dòng)
- **title:** Key File Locations
- **impact:** LOW
- **impactDescription:** Quick reference for finding important files
- **tags:** reference, navigation, file-locations
- **Các mục chính:** `# Key File Locations` | `## UI Components`
- **Tóm tắt:** - Event types page: `apps/web/modules/event-types/views/event-types-listing-view.tsx` - Bookings page: `apps/web/modules/bookings/views/bookings-view.tsx` - Shared UI patterns (tabs, search bars, filter buttons) should maintain consistent alignment across v...

### `agents/rules/reference-local-dev.md` (73 dòng)
- **title:** Local Development Setup
- **impact:** LOW
- **impactDescription:** Reference guide for local development environment
- **tags:** reference, development, setup
- **Các mục chính:** `# Local Development Setup` | `## Initial Setup` | `## Environment Variables`
- **Tóm tắt:** Generate required secrets:

### `agents/rules/testing-coverage-requirements.md` (67 dòng)
- **title:** Maintain 80%+ Test Coverage for New Code
- **impact:** HIGH
- **impactDescription:** Prevents bugs and enables confident refactoring
- **tags:** testing, coverage, quality, ci
- **Các mục chính:** `## Maintain 80%+ Test Coverage for New Code`
- **Tóm tắt:** **Impact: HIGH**

### `agents/rules/testing-incremental.md` (27 dòng)
- **title:** Incremental Test Fixing
- **impact:** MEDIUM
- **impactDescription:** Methodical approach prevents getting overwhelmed by test failures
- **tags:** testing, debugging, workflow
- **Các mục chính:** `# Incremental Test Fixing` | `## One File at a Time`
- **Tóm tắt:** When fixing failing tests in the Cal.diy repository, take an incremental approach by addressing one file at a time rather than attempting to fix all issues simultaneously.

### `agents/rules/testing-mocking.md` (26 dòng)
- **title:** Mock Implementation Patterns
- **impact:** MEDIUM
- **impactDescription:** Poor mocks cause flaky tests and false positives
- **tags:** testing, mocking, calendar, app-store
- **Các mục chính:** `# Mock Implementation Patterns` | `## Calendar Service Mocks`
- **Tóm tắt:** When mocking calendar services in Cal.diy test files, implement the `Calendar` interface rather than adding individual properties from each specific calendar service type (like `FeishuCalendarService`).

### `agents/rules/testing-playwright.md` (37 dòng)
- **title:** Playwright E2E Testing
- **impact:** HIGH
- **impactDescription:** E2E tests catch integration issues before production
- **tags:** testing, playwright, e2e
- **Các mục chính:** `# Playwright E2E Testing` | `## Running Tests`
- **Tóm tắt:** Use the command format:

### `agents/rules/testing-timezone.md` (37 dòng)
- **title:** Timezone Handling in Tests
- **impact:** HIGH
- **impactDescription:** Timezone bugs are hard to reproduce without consistent test environments
- **tags:** testing, timezone, consistency
- **Các mục chính:** `# Timezone Handling in Tests` | `## Always Use TZ=UTC`
- **Tóm tắt:** When running tests in the Cal.diy repository, use the `TZ=UTC` environment variable:

## gutenberg (1)

### `.github/instructions/lint-suppressions.instructions.md` (20 dòng)
- **applyTo:** tools/eslint/suppressions.json,tools/stylelint/stylelint-suppressions.json
- **Các mục chính:** `# Lint suppression files`
- **Tóm tắt:** These files hold bulk lint suppressions. Their purpose is to let us turn on a new or stricter lint rule without fixing every existing violation in the same change. They are not a way to get new code past lint.

## plane (2)

### `.github/instructions/bash.instructions.md` (59 dòng)
- **description:** Guidelines for bash commands and tooling in the monorepo
- **applyTo:** **/*.sh
- **Các mục chính:** `# Bash & Tooling Instructions`
- **Tóm tắt:** This document outlines the standard tools and commands used in this monorepo.

### `.github/instructions/typescript.instructions.md` (149 dòng)
- **description:** Guidelines for using modern TypeScript features (v5.0-v5.8)
- **applyTo:** **/*.{ts,tsx,mts,cts}
- **Các mục chính:** `# TypeScript Coding Guidelines & Modern Features (v5.0 - v5.8)`
- **Tóm tắt:** When writing TypeScript code, prioritize using modern features and best practices introduced in recent versions (up to 5.8).

## posthog (3)

### `.cursor/rules/django-python.mdc` (114 dòng)
- **description:** Rules for writing Python services at PostHog (Python servers powered by the Django framework)
- **globs:** *.py
- **alwaysApply:** false
- **Tóm tắt:** You are an expert in Python, Django, and scalable web application development.

### `.cursor/rules/react-typescript.mdc` (58 dòng)
- **description:** Rules for writing frontend code at PostHog (mostly React + Typescript with Kea)
- **globs:** frontend/**/*.ts,frontend/**/*.tsx,products/**/*.ts,products/**/*.tsx
- **alwaysApply:** false
- **Tóm tắt:** You are an expert in TypeScript, React, Kea, Tailwind, and UX design.

### `.cursor/rules/rust.mdc` (71 dòng)
- **description:** Rules for writing Rust services at PostHog.  Focuses on writing async Rust with Tokio and encoding general Rust best practices from the Rust book and docs.
- **globs:** *.rs, rust/
- **Tóm tắt:** You are an expert in Rust, async programming, and concurrent systems.

