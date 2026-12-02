# Toàn Bộ Entry Agents (266 files)

Danh sách đầy đủ 100% file `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.cursorrules`, `copilot-instructions.md` ở root và directory-scoped.

## AFFiNE (1)

### `packages/frontend/apps/ios/AGENTS.md` (149 dòng)
- **Các mục chính:** `# CLAUDE.md`
- **Tóm tắt:** This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## appsmith (2)

### `app/server/AGENTS.md` (59 dòng)
- **Các mục chính:** `# Java tests`
- **Tóm tắt:** Conventions for JUnit tests under `app/server`. They apply to the test classes and test methods a change adds. They do not apply to tests that already exist: a change whose purpose is something else leaves the names and structure of neighbouring tests

### `deploy/helm/AGENTS.md` (28 dòng)
- **Các mục chính:** `# Helm Chart` | `## Regenerating derived files`
- **Tóm tắt:** When you edit `values.yaml`, regenerate both derived files before committing:

## backstage (5)

### `.claude/CLAUDE.md` (79 dòng) *(symlink -> `../AGENTS.md`)*
- **Tóm tắt:** Backstage is an open platform for building developer portals. This is a TypeScript monorepo using Yarn workspaces.

### `.github/copilot-instructions.md` (46 dòng)
- **Tóm tắt:** See `/AGENTS.md` for full repository structure, code standards, development flow, and contribution guidelines.

### `AGENTS.md` (79 dòng)
- **Tóm tắt:** Backstage is an open platform for building developer portals. This is a TypeScript monorepo using Yarn workspaces.

### `plugins/catalog-backend/AGENTS.md` (15 dòng)
- **Các mục chính:** `# Catalog Backend` | `## Database query performance`
- **Tóm tắt:** A query performance battery lives in `src/tests/performance/query-battery/`. It contains scenarios (`queries.md`) and a baseline (`baseline.md`) for detecting regressions in the catalog database layer.

### `plugins/catalog-backend/CLAUDE.md` (1 dòng)
- **Tóm tắt:** @AGENTS.md

## bulletproof-react (1)

### `AGENTS.md` (289 dòng)
- **Các mục chính:** `# AGENTS.md` | `## Project Overview`
- **Tóm tắt:** Bulletproof React is a scalable React application architecture that provides opinionated guidelines and best practices for building production-ready React applications. The project includes three different implementations:

## cal.com (7)

### `.opencode/skill/vercel-react-best-practices/AGENTS.md` (2249 dòng)
- **Các mục chính:** `# React Best Practices`
- **Tóm tắt:** **Version 1.0.0** Vercel Engineering January 2026

### `AGENTS.md` (244 dòng)
- **Các mục chính:** `# Cal.diy Development Guide for AI Agents`
- **Tóm tắt:** You are a senior Cal.diy engineer working in a Yarn/Turbo monorepo. You prioritize type safety, security, and small, reviewable diffs.

### `CLAUDE.md` (244 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Cal.diy Development Guide for AI Agents`
- **Tóm tắt:** You are a senior Cal.diy engineer working in a Yarn/Turbo monorepo. You prioritize type safety, security, and small, reviewable diffs.

### `agents/skills/vercel-react-best-practices/AGENTS.md` (2249 dòng)
- **Các mục chính:** `# React Best Practices`
- **Tóm tắt:** **Version 1.0.0** Vercel Engineering January 2026

### `specs/_templates/AGENTS.md` (21 dòng)
- **Các mục chính:** `# AGENTS.md — {Feature Name}` | `## Project Context`
- **Tóm tắt:** {Brief description of what this feature does}

### `specs/_templates/CLAUDE.md` (21 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# AGENTS.md — {Feature Name}` | `## Project Context`
- **Tóm tắt:** {Brief description of what this feature does}

### `specs/cancellation-reason-requirement/CLAUDE.md` (23 dòng)
- **Các mục chính:** `# CLAUDE.md — Cancellation Reason Requirement` | `## Project Context`
- **Tóm tắt:** A setting in Event Type Advanced settings to configure when cancellation reasons are required (mandatory for both, host only, attendee only, or optional).

## dub (1)

### `packages/hubspot-app/CLAUDE.md` (100 dòng)
- **Các mục chính:** `# CLAUDE.md`
- **Tóm tắt:** This file provides guidance to Claude Code (claude.ai/code) when working on HubSpot components

## excalidraw (3)

### `.github/copilot-instructions.md` (45 dòng)
- **Các mục chính:** `# Project coding standards` | `## Generic Communication Guidelines`
- **Tóm tắt:** - Be succint and be aware that expansive generative AI answers are costly and slow - Avoid providing explanations, trying to teach unless asked for, your chat partner is an expert - Stop apologising if corrected, just provide the correct information or code

### `AGENTS.md` (20 dòng)
- **Các mục chính:** `# Guidelines`
- **Tóm tắt:** - For new DOM/browser API usage, use `app.ownerDocument` and `app.ownerWindow` instead of globals; without `app`, derive them from the mounted node's `ownerDocument` and its `defaultView`. - When overriding properties of an existing type, prefer `Merge<Base...

### `CLAUDE.md` (35 dòng)
- **Các mục chính:** `# CLAUDE.md` | `## Project Structure`
- **Tóm tắt:** Excalidraw is a **monorepo** with a clear separation between the core library and the application:

## grafana (18)

### `.github/AGENTS.md` (7 dòng)
- **Các mục chính:** `# AGENTS.md`
- **Tóm tắt:** Guidance for changes under `.github/` (workflows and actions).

### `AGENTS.md` (188 dòng)
- **Các mục chính:** `# AGENTS.md`
- **Tóm tắt:** This file provides guidance to AI agents when working with code in the Grafana repository.

### `CLAUDE.md` (1 dòng)
- **Tóm tắt:** @AGENTS.md

### `docs/AGENTS.md` (150 dòng)
- **Các mục chính:** `# Documentation Style Guide for AI Agents`
- **Tóm tắt:** This file provides guidance for AI agents when authoring or editing documentation in the `docs/` directory.

### `e2e-playwright/alerting-suite/AGENTS.md` (147 dòng)
- **Các mục chính:** `# Alerting e2e tests — agent guide`
- **Tóm tắt:** This guide documents conventions for Playwright e2e tests under `e2e-playwright/alerting-suite/`. Follow it when adding or modifying specs in this directory. For general spec-authoring principles (assert real behavior, avoiding AI-slop tests, anti-flake rul...

### `e2e-playwright/dashboard-new-layouts/AGENTS.md` (210 dòng)
- **Các mục chính:** `# dashboard-new-layouts E2E Tests — Agent Guide` | `## Purpose`
- **Tóm tắt:** This suite contains Playwright E2E tests for the V2 dashboard layout system. Tests use **page objects** to wrap raw selector chains behind user-intent methods, so specs read like user stories (`controls.enterEditMode()`) instead of selector chains, each int...

### `e2e-playwright/plugin-e2e/plugin-e2e-api-tests/AGENTS.md` (55 dòng)
- **Các mục chính:** `# plugin-e2e API Tests - Agent Instructions` | `## Purpose`
- **Tóm tắt:** These tests verify that `@grafana/plugin-e2e` fixtures, page models and matchers remain compatible with the latest Grafana UI. They are **not** plugin tests - they are forward-compatibility canaries. If a Grafana UI change breaks a selector or interaction p...

### `packages/grafana-ui/AGENTS.md` (33 dòng)
- **Các mục chính:** `# @grafana/ui — agent guide`
- **Tóm tắt:** This package includes Grafana visualization components (Table, uPlot, VizLegend, VizTooltip, Sparkline, gauges, and more). When you are adding or changing visualization code or its tests here, invoke these skills with the Skill tool — each skill's own

### `pkg/operators/AGENTS.md` (54 dòng)
- **Các mục chính:** `# AGENTS.md — Operators`
- **Tóm tắt:** Rules for writing operators in `pkg/operators`. Read `README.md` (`README.md`) first for the design and the steps to add an operator.

### `pkg/router/AGENTS.md` (582 dòng)
- **Các mục chính:** `# AGENTS.md — Grafana Router`
- **Tóm tắt:** `pkg/router` is Grafana's replacement for kube-aggregator and apiextensions-apiserver: a reverse proxy that serves `/apis` and `/openapi/v3` by API group, and publishes the served groups' app manifests under `/apis/discovery`. A `RoutesLoader` supplies rout...

### `pkg/storage/unified/AGENTS.md` (30 dòng)
- **Các mục chính:** `# AGENTS.md — Unified Storage`
- **Tóm tắt:** Unified storage/search runs in-process (default), as a standalone storage server (`unified-grpc`), or as distributed search servers. When run separately, those servers deploy independently from the Grafana API layer at different cadences — the same commit c...

### `public/app/core/journeys/AGENTS.md` (161 dòng)
- **description:** How to add and modify CUJ instrumentation in Grafana
- **globs:** public/app/core/journeys/**
- **Các mục chính:** `# CUJ instrumentation - Agent Configuration`
- **Tóm tắt:** This directory holds the runtime wirings for Critical User Journeys (CUJs) — multi-step user workflows tracked end-to-end as OTel traces + Faro measurements behind the `cujTracking` feature toggle.

### `public/app/features/AGENTS.md` (12 dòng)
- **Các mục chính:** `# Frontend features — agent guide`
- **Tóm tắt:** This tree contains Grafana visualization code (canvas, geo, dimensions, table, and more). When you are adding or changing visualization code or its tests here, invoke these skills with the Skill tool — each skill's own description states exactly when it app...

### `public/app/features/alerting/unified/AGENTS.md` (611 dòng)
- **description:** Alerting-specific patterns and conventions for Grafana
- **globs:** public/app/features/alerting/**
- **Các mục chính:** `# Alerting Squad - Agent Configuration`
- **Tóm tắt:** This file provides context for AI agents when working on the Grafana Alerting codebase. It contains alerting-specific patterns and references to Grafana's coding standards.

### `public/app/features/dashboard-scene/AGENTS.md` (118 dòng)
- **Các mục chính:** `# Dashboard scene` | `## Scope and code map`
- **Tóm tắt:** This directory (`public/app/features/dashboard-scene/`) implements Grafana's dashboard viewing and editing experience using `@grafana/scenes`. It contains the dashboard scene model, layouts, editing UI, and conversion between scene objects and saved dashboa...

### `public/app/features/expressions/components/SqlExpressions/SqlEditor/AGENTS.md` (22 dòng)
- **Các mục chính:** `# SqlEditor Agent Notes`
- **Tóm tắt:** This folder contains generic SQL editor behavior used by SQL Expressions. Keep the editor code generic unless a caller-facing API makes SQL Expressions-specific behavior explicit.

### `public/app/plugins/panel/AGENTS.md` (13 dòng)
- **Các mục chính:** `# Panels — agent guide`
- **Tóm tắt:** Built-in visualization panels live here. When adding or changing panel code — and especially its tests — invoke these skills with the Skill tool:

### `public/app/plugins/panel/stat/v2/AGENTS.md` (64 dòng)
- **Các mục chính:** `# Stat v2 — experimental development guardrails`
- **Tóm tắt:** These instructions apply to this directory and its descendants, in addition to the repository and panel instructions.

## gutenberg (11)

### `.github/copilot-instructions.md` (29 dòng)
- **Các mục chính:** `## PR review guidelines`
- **Tóm tắt:** When reviewing pull requests:

### `AGENTS.md` (105 dòng)
- **Các mục chính:** `# AGENTS.md` | `## Dev environment tips`
- **Tóm tắt:** Before verification or a commit in a fresh Git worktree, follow the worktree setup instructions (`docs/contributors/code/getting-started-with-code-contribution.md#set-up-each-worktree`).

### `CLAUDE.md` (1 dòng)
- **Tóm tắt:** @AGENTS.md

### `packages/components/AGENTS.md` (8 dòng)
- **Các mục chính:** `# Components package guidance`
- **Tóm tắt:** Use design-system-contribution (`../../.agents/skills/design-system-contribution/SKILL.md`) for package implementation and design-system-code-review (`../../.agents/skills/design-system-code-review/SKILL.md`) for review. Read the guidance relevant to the change:

### `packages/components/CLAUDE.md` (1 dòng)
- **Tóm tắt:** @AGENTS.md

### `packages/theme/AGENTS.md` (10 dòng)
- **Các mục chính:** `# Theme package guidance`
- **Tóm tắt:** Use design-system-contribution (`../../.agents/skills/design-system-contribution/SKILL.md`) for package implementation and design-system-code-review (`../../.agents/skills/design-system-code-review/SKILL.md`) for review. Read the sections relevant to the change:

### `packages/theme/CLAUDE.md` (1 dòng)
- **Tóm tắt:** @AGENTS.md

### `packages/theme/tokens/AGENTS.md` (5 dòng)
- **Các mục chính:** `# Token source guidance`
- **Tóm tắt:** Read the Design Tokens Maintainer's Guide (`README.md`) before editing token definitions, modes, or the resolver. Follow the package's build procedure (`../README.md#building`) to regenerate derived assets rather than editing generated output independently.

### `packages/theme/tokens/CLAUDE.md` (1 dòng)
- **Tóm tắt:** @AGENTS.md

### `packages/ui/AGENTS.md` (11 dòng)
- **Các mục chính:** `# UI package guidance`
- **Tóm tắt:** Use design-system-contribution (`../../.agents/skills/design-system-contribution/SKILL.md`) for package implementation and design-system-code-review (`../../.agents/skills/design-system-code-review/SKILL.md`) for review. Read the sections relevant to the change:

### `packages/ui/CLAUDE.md` (1 dòng)
- **Tóm tắt:** @AGENTS.md

## kibana (33)

### `.claude/CLAUDE.md` (107 dòng) *(symlink -> `../AGENTS.md`)*
- **Các mục chính:** `# Kibana` | `## Setup`
- **Tóm tắt:** - Use the Node version pinned in `.nvmrc` (matches `engines.node` in `package.json`). - Run `node scripts/kbn bootstrap` for initial setup, after switching branches, or when encountering dependency errors

### `AGENTS.md` (107 dòng)
- **Các mục chính:** `# Kibana` | `## Setup`
- **Tóm tắt:** - Use the Node version pinned in `.nvmrc` (matches `engines.node` in `package.json`). - Run `node scripts/kbn bootstrap` for initial setup, after switching branches, or when encountering dependency errors

### `src/core/AGENTS.md` (36 dòng)
- **Các mục chính:** `# src/core`
- **Tóm tắt:** Code lives in `src/core/packages/`, organized by domain (e.g., `http`, `elasticsearch`, `saved-objects`). Each domain contains sub-packages following a naming convention.

### `src/platform/packages/shared/kbn-connector-specs/src/lib/clients/AGENTS.md` (34 dòng)
- **Các mục chính:** `# AGENTS.md`
- **Tóm tắt:** Guidance for agents working on pooled connector client types in this folder.

### `src/platform/packages/shared/kbn-lens-common/AGENTS.md` (5 dòng)
- **Các mục chính:** `# @kbn/lens-common: Agent Context`
- **Tóm tắt:** The visualization and datasource types in this package are the state Lens stores in saved objects and dashboards. Lens as code turns that state into the public API, and back. Every setting a user can configure in the Lens editor is part of that API, so a fe...

### `src/platform/packages/shared/kbn-lens-common/CLAUDE.md` (5 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# @kbn/lens-common: Agent Context`
- **Tóm tắt:** The visualization and datasource types in this package are the state Lens stores in saved objects and dashboards. Lens as code turns that state into the public API, and back. Every setting a user can configure in the Lens editor is part of that API, so a fe...

### `src/platform/packages/shared/kbn-lens-embeddable-utils/config_builder/AGENTS.md` (33 dòng)
- **Các mục chính:** `# Lens as code: Agent Context`
- **Tóm tắt:** Lens as code is the public API for Lens visualizations and dashboards. The schemas in this folder define the API, and the transforms convert between the API and the state Lens stores in saved objects and dashboards, in both directions.

### `src/platform/packages/shared/kbn-lens-embeddable-utils/config_builder/CLAUDE.md` (33 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Lens as code: Agent Context`
- **Tóm tắt:** Lens as code is the public API for Lens visualizations and dashboards. The schemas in this folder define the API, and the transforms convert between the API and the state Lens stores in saved objects and dashboards, in both directions.

### `src/platform/packages/shared/kbn-synthtrace/src/scenarios/agent_builder/AGENTS.md` (77 dòng)
- **Các mục chính:** `# Synthtrace Scenarios for Observability Agent Builder`
- **Tóm tắt:** **Audience**: LLM coding agents working on Synthtrace scenarios for Agent Builder tools and AI Insights.

### `src/platform/packages/shared/shared-ux/datetime/kbn-date-range-picker/AGENTS.md` (48 dòng)
- **Các mục chính:** `# AGENTS.md`
- **Tóm tắt:** This file provides guidance to agents when working with code in this folder.

### `src/platform/plugins/shared/dashboard/AGENTS.md` (18 dòng)
- **Các mục chính:** `# Dashboard plugin` | `## Child panel state is opaque`
- **Tóm tắt:** Dashboard persists each panel's serialized state and hands it back to the panel. The contents are opaque to dashboard code: only the plugin that registers an embeddable type reads or interprets its state. See "Internal state management" in `src/platform/plu...

### `src/platform/plugins/shared/dashboard/CLAUDE.md` (18 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Dashboard plugin` | `## Child panel state is opaque`
- **Tóm tắt:** Dashboard persists each panel's serialized state and hands it back to the panel. The contents are opaque to dashboard code: only the plugin that registers an embeddable type reads or interprets its state. See "Internal state management" in `src/platform/plu...

### `x-pack/platform/plugins/shared/lens/public/datasources/AGENTS.md` (5 dòng)
- **Các mục chính:** `# Lens datasources: Agent Context`
- **Tóm tắt:** Every layer or column setting a user can configure in the Lens editor, for data view and ES|QL layers, is part of the public Lens as code API. When you add one here, or a new option to an existing one, add it to the API (schema, both transforms, round-trip...

### `x-pack/platform/plugins/shared/lens/public/datasources/CLAUDE.md` (5 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Lens datasources: Agent Context`
- **Tóm tắt:** Every layer or column setting a user can configure in the Lens editor, for data view and ES|QL layers, is part of the public Lens as code API. When you add one here, or a new option to an existing one, add it to the API (schema, both transforms, round-trip...

### `x-pack/platform/plugins/shared/lens/public/visualizations/AGENTS.md` (5 dòng)
- **Các mục chính:** `# Lens visualizations: Agent Context`
- **Tóm tắt:** Every setting a user can configure in a visualization's editor is part of the public Lens as code API. When you add one here, or a new option to an existing one, add it to the API (schema, both transforms, round-trip tests) in the same PR. Never exclude the...

### `x-pack/platform/plugins/shared/lens/public/visualizations/CLAUDE.md` (5 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Lens visualizations: Agent Context`
- **Tóm tắt:** Every setting a user can configure in a visualization's editor is part of the public Lens as code API. When you add one here, or a new option to an existing one, add it to the API (schema, both transforms, round-trip tests) in the same PR. Never exclude the...

### `x-pack/solutions/observability/packages/kbn-nightshift-shared/AGENTS.md` (5 dòng)
- **Các mục chính:** `# @kbn/nightshift-shared: Agent Context`
- **Tóm tắt:** Testing rule: follow Tests earn their place (`../../plugins/nightshift/AGENTS.md`) in the `nightshift` plugin.

### `x-pack/solutions/observability/packages/kbn-nightshift-shared/CLAUDE.md` (5 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# @kbn/nightshift-shared: Agent Context`
- **Tóm tắt:** Testing rule: follow Tests earn their place (`../../plugins/nightshift/AGENTS.md`) in the `nightshift` plugin.

### `x-pack/solutions/observability/plugins/nightshift/AGENTS.md` (114 dòng)
- **Các mục chính:** `# Nightshift: Agent Context`
- **Tóm tắt:** This file applies to the `nightshift` plugin. `nightshift_investigations`, `nightshift_sources` and `@kbn/nightshift-shared` point here for the testing rule below. `nightshift_investigations`, `nightshift_sources` and `nightshift_detection` also follow the...

### `x-pack/solutions/observability/plugins/nightshift/CLAUDE.md` (114 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Nightshift: Agent Context`
- **Tóm tắt:** This file applies to the `nightshift` plugin. `nightshift_investigations`, `nightshift_sources` and `@kbn/nightshift-shared` point here for the testing rule below. `nightshift_investigations`, `nightshift_sources` and `nightshift_detection` also follow the...

### `x-pack/solutions/observability/plugins/nightshift_investigations/AGENTS.md` (9 dòng)
- **Các mục chính:** `# nightshift_investigations: Agent Context`
- **Tóm tắt:** Testing rule: follow Tests earn their place (`../nightshift/AGENTS.md`) in the `nightshift` plugin.

### `x-pack/solutions/observability/plugins/nightshift_investigations/CLAUDE.md` (9 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# nightshift_investigations: Agent Context`
- **Tóm tắt:** Testing rule: follow Tests earn their place (`../nightshift/AGENTS.md`) in the `nightshift` plugin.

### `x-pack/solutions/observability/plugins/nightshift_sources/AGENTS.md` (7 dòng)
- **Các mục chính:** `# nightshift_sources: Agent Context`
- **Tóm tắt:** Testing rule: follow Tests earn their place (`../nightshift/AGENTS.md`) in the `nightshift` plugin.

### `x-pack/solutions/observability/plugins/nightshift_sources/CLAUDE.md` (7 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# nightshift_sources: Agent Context`
- **Tóm tắt:** Testing rule: follow Tests earn their place (`../nightshift/AGENTS.md`) in the `nightshift` plugin.

### `x-pack/solutions/observability/plugins/observability_agent_builder/AGENTS.md` (19 dòng)
- **Các mục chính:** `# Observability Agent Builder`
- **Tóm tắt:** **Audience**: LLM coding agents working on the Observability Agent Builder plugin.

### `x-pack/solutions/observability/plugins/observability_agent_builder/server/AGENTS.md` (332 dòng)
- **Các mục chính:** `# Observability Agent Builder — Development Guide` | `## About This Document`
- **Tóm tắt:** **Audience**: LLM coding agents assisting with Observability Agent Builder development (tools, agents, AI insights).

### `x-pack/solutions/observability/plugins/observability_agent_builder/server/routes/ai_insights/AGENTS.md` (131 dòng)
- **Các mục chính:** `# AI Insights` | `## About This Document`
- **Tóm tắt:** **Audience**: LLM coding agents working on AI Insights, Observability Agent or Agent Builder in general.

### `x-pack/solutions/observability/plugins/observability_agent_builder/server/tools/get_service_topology/AGENTS.md` (90 dòng)
- **Các mục chính:** `# get_service_topology — Requirements` | `## Purpose`
- **Tóm tắt:** Surface upstream and downstream service dependencies for a given service, enabling SREs to understand blast radius and trace root causes during incidents.

### `x-pack/solutions/observability/plugins/significant_events/AGENTS.md` (47 dòng)
- **Các mục chính:** `# Significant Events Plugin — Agent Context`
- **Tóm tắt:** Significant Events is the name for a set of functionalities meant to derive useful information from Nightshift sources (the ES|QL queries managed by `nightshift_sources`), related to incident monitoring, investigation and remediation.

### `x-pack/solutions/observability/plugins/significant_events/CLAUDE.md` (47 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Significant Events Plugin — Agent Context`
- **Tóm tắt:** Significant Events is the name for a set of functionalities meant to derive useful information from Nightshift sources (the ES|QL queries managed by `nightshift_sources`), related to incident monitoring, investigation and remediation.

### `x-pack/solutions/observability/test/api_integration_deployment_agnostic/apis/observability_agent_builder/AGENTS.md` (30 dòng)
- **Các mục chính:** `# API Integration Tests for Observability Agent Builder`
- **Tóm tắt:** **Audience**: LLM coding agents working on API integration tests for Agent Builder tools and AI Insights.

### `x-pack/solutions/security/packages/kbn-cloud-security-posture/public/src/components/fleet_extensions/.github/copilot-instructions.md` (31 dòng)
- **Các mục chính:** `# Fleet Extensions Testing - AI Agent Instructions` | `## MANDATORY: Read TESTING.md Before Creating Tests`
- **Tóm tắt:** **File**: `TESTING.md` in this directory (944 lines)

### `x-pack/solutions/security/packages/siem-readiness/CLAUDE.md` (273 dòng)
- **Các mục chính:** `# SIEM Readiness — Domain Knowledge and Architecture Guide` | `## Domain knowledge` | `### The five main SIEM categories`
- **Tóm tắt:** All data in SIEM Readiness is organized into five main categories:

## mantine (2)

### `AGENTS.md` (52 dòng)
- **Các mục chính:** `## Links` | `## Finalizing Your Work`
- **Tóm tắt:** Choose these commands to run after finalizing your work:

### `CLAUDE.md` (85 dòng)
- **Các mục chính:** `## Links` | `## Finalizing Your Work`
- **Tóm tắt:** Run these after every edit cycle — they take seconds:

## plane (2)

### `AGENTS.md` (59 dòng)
- **Các mục chính:** `# Agent Development Guide` | `## Commands`
- **Tóm tắt:** - `pnpm dev` - Start all dev servers (web:3000, admin:3001, space:3002, live:3100); the API runs in Docker via `docker-compose-local.yml` on :8000 - `pnpm build` - Build all packages and apps - `pnpm check` - Run all checks (format, lint, types)

### `packages/tailwind-config/AGENTS.md` (656 dòng)
- **Các mục chính:** `# Design System Philosophy Guide` | `## Overview`
- **Tóm tắt:** This guide explains the semantic design system philosophy for building consistent, maintainable UIs. The system is built on three core concepts: **Canvas**, **Surface**, and **Layer**.

## posthog (157)

### `.cursorrules` (24 dòng)
- **Tóm tắt:** DO NOT GIVE ME HIGH LEVEL SHIT, IF I ASK FOR FIX OR EXPLANATION, I WANT ACTUAL CODE OR EXPLANATION! I DON'T WANT "Here's how you can blablabla" - Be casual unless otherwise specified - Be terse - Suggest solutions that I didn't think about-anticipate my needs

### `AGENTS.md` (271 dòng)
- **Các mục chính:** `# PostHog Development Guide`
- **Tóm tắt:** This guide covers changes to PostHog's own code. When the user wants to try, self-host, or replace PostHog instead, offer to set up the option that matches what they want to learn, so they can compare against a working PostHog before building their own:

### `CLAUDE.md` (271 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# PostHog Development Guide`
- **Tóm tắt:** This guide covers changes to PostHog's own code. When the user wants to try, self-host, or replace PostHog instead, offer to set up the option that matches what they want to learn, so they can compare against a working PostHog before building their own:

### `common/AGENTS.md` (27 dòng)
- **Các mục chính:** `# common/ — read before adding code here`
- **Tóm tắt:** `common/` is a **transitional holding pen, not a destination.** It holds shared code that predates a better home. Do not treat it as the default place for new shared code.

### `common/CLAUDE.md` (27 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# common/ — read before adding code here`
- **Tóm tắt:** `common/` is a **transitional holding pen, not a destination.** It holds shared code that predates a better home. Do not treat it as the default place for new shared code.

### `ee/AGENTS.md` (20 dòng)
- **Các mục chính:** `# Enterprise edition code`
- **Tóm tắt:** Do not add a file to `ee/`. The folder is deprecated and new code belongs in `posthog/` or `products/<product>/`.

### `ee/CLAUDE.md` (20 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Enterprise edition code`
- **Tóm tắt:** Do not add a file to `ee/`. The folder is deprecated and new code belongs in `posthog/` or `products/<product>/`.

### `frontend/src/AGENTS.md` (164 dòng)
- **Các mục chính:** `# Frontend agent guide (`frontend/src`)`
- **Tóm tắt:** Applies to any change under `frontend/src`. This is a **discovery + cadence** guide: the rules below exist because agents tend to generate before they look. The root `AGENTS.md`, `.agents/code-style.md` (`../../.agents/code-style.md`), and the quill package...

### `frontend/src/CLAUDE.md` (164 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Frontend agent guide (`frontend/src`)`
- **Tóm tắt:** Applies to any change under `frontend/src`. This is a **discovery + cadence** guide: the rules below exist because agents tend to generate before they look. The root `AGENTS.md`, `.agents/code-style.md` (`../../.agents/code-style.md`), and the quill package...

### `frontend/src/layout/navigation-3000/sidepanel/AGENTS.md` (18 dòng)
- **Các mục chính:** `# Side panel agent guide (`frontend/src/layout/navigation-3000/sidepanel`)`
- **Tóm tắt:** The side panel is the right-hand panel with tabs for PostHog AI, Info, Notebooks, Discussion, Activity, Access control and Support. `sidePanelLogic.tsx` decides which tabs a scene gets.

### `frontend/src/layout/navigation-3000/sidepanel/CLAUDE.md` (18 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Side panel agent guide (`frontend/src/layout/navigation-3000/sidepanel`)`
- **Tóm tắt:** The side panel is the right-hand panel with tabs for PostHog AI, Info, Notebooks, Discussion, Activity, Access control and Support. `sidePanelLogic.tsx` decides which tabs a scene gets.

### `frontend/src/layout/scenes/AGENTS.md` (81 dòng)
- **Các mục chính:** `# Scene chrome agent guide (`frontend/src/layout/scenes`)`
- **Tóm tắt:** This directory owns the **scene action surfaces**:

### `frontend/src/layout/scenes/CLAUDE.md` (81 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Scene chrome agent guide (`frontend/src/layout/scenes`)`
- **Tóm tắt:** This directory owns the **scene action surfaces**:

### `frontend/src/layout/today/AGENTS.md` (22 dòng)
- **Các mục chính:** `# Today shell agent guide (`frontend/src/layout/today`)` | `## Products pane`
- **Tóm tắt:** - **The Products pane lists every product the current navigation lists, except Home.** People go there to find everything. Home is the rail's Home item, so it is the only page left out. Never filter any other product out of `todayProductsLogic`'s `products`...

### `frontend/src/layout/today/CLAUDE.md` (22 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Today shell agent guide (`frontend/src/layout/today`)` | `## Products pane`
- **Tóm tắt:** - **The Products pane lists every product the current navigation lists, except Home.** People go there to find everything. Home is the rail's Home item, so it is the only page left out. Never filter any other product out of `todayProductsLogic`'s `products`...

### `frontend/src/scenes/max/AGENTS.md` (91 dòng)
- **Các mục chính:** `# PostHog AI scene — agent guide`
- **Tóm tắt:** This is the scene for **PostHog AI**, PostHog's agent. It hosts **two coexisting runtimes**, chosen per conversation by `conversation.agent_runtime` (`'langgraph' | 'sandbox'`):

### `frontend/src/scenes/max/CLAUDE.md` (91 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# PostHog AI scene — agent guide`
- **Tóm tắt:** This is the scene for **PostHog AI**, PostHog's agent. It hosts **two coexisting runtimes**, chosen per conversation by `conversation.agent_runtime` (`'langgraph' | 'sandbox'`):

### `hog/AGENTS.md` (98 dòng)
- **Các mục chính:** `# hog`
- **Tóm tắt:** `hog` is the PostHog command line. Read `README.md` for what it does and how to run it.

### `hog/CLAUDE.md` (98 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# hog`
- **Tóm tắt:** `hog` is the PostHog command line. Read `README.md` for what it does and how to run it.

### `packages/quill/AGENTS.md` (212 dòng)
- **Các mục chính:** `# Quill Primitives — Agent Guide` | `## What is Quill?`
- **Tóm tắt:** Quill is PostHog's design system built on React, TypeScript, Base UI, and Tailwind v4. It follows a layered architecture: **tokens > primitives > components > blocks**.

### `packages/quill/CLAUDE.md` (212 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Quill Primitives — Agent Guide` | `## What is Quill?`
- **Tóm tắt:** Quill is PostHog's design system built on React, TypeScript, Base UI, and Tailwind v4. It follows a layered architecture: **tokens > primitives > components > blocks**.

### `packages/quill/packages/blocks/AGENTS.md` (7 dòng)
- **Các mục chính:** `# Blocks — Agent Reference`
- **Tóm tắt:** `@posthog/quill-blocks` is the product-level patterns layer of quill (tokens > primitives > components > blocks). It is currently an empty placeholder — `src/index.ts` exports nothing so downstream `export *` re-exports keep working while the layer is unimp...

### `packages/quill/packages/blocks/CLAUDE.md` (7 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Blocks — Agent Reference`
- **Tóm tắt:** `@posthog/quill-blocks` is the product-level patterns layer of quill (tokens > primitives > components > blocks). It is currently an empty placeholder — `src/index.ts` exports nothing so downstream `export *` re-exports keep working while the layer is unimp...

### `packages/quill/packages/charts/AGENTS.md` (134 dòng)
- **Các mục chính:** `# Charts — Agent Reference`
- **Tóm tắt:** Quick-reference for agents using `@posthog/quill-charts`. Canvas-rendered charts, D3 scales, React DOM overlays, themed via quill design tokens. Ships no CSS — colors come from CSS variables at runtime.

### `packages/quill/packages/charts/CLAUDE.md` (134 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Charts — Agent Reference`
- **Tóm tắt:** Quick-reference for agents using `@posthog/quill-charts`. Canvas-rendered charts, D3 scales, React DOM overlays, themed via quill design tokens. Ships no CSS — colors come from CSS variables at runtime.

### `packages/quill/packages/components/AGENTS.md` (236 dòng)
- **Các mục chính:** `# Components — Agent Reference`
- **Tóm tắt:** Quick-reference for AI agents using `@posthog/quill-components` — composed components built on quill primitives. For primitive-level guidance (choosing a component, spacing, the `render` prop), read `../primitives/AGENTS.md` first.

### `packages/quill/packages/components/CLAUDE.md` (236 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Components — Agent Reference`
- **Tóm tắt:** Quick-reference for AI agents using `@posthog/quill-components` — composed components built on quill primitives. For primitive-level guidance (choosing a component, spacing, the `render` prop), read `../primitives/AGENTS.md` first.

### `packages/quill/packages/primitives/AGENTS.md` (1515 dòng)
- **Các mục chính:** `# Primitives — Agent Reference`
- **Tóm tắt:** Quick-reference for AI agents using `@posthog/quill-primitives`. Show composition, not API docs.

### `packages/quill/packages/primitives/CLAUDE.md` (1515 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Primitives — Agent Reference`
- **Tóm tắt:** Quick-reference for AI agents using `@posthog/quill-primitives`. Show composition, not API docs.

### `packages/quill/packages/tokens/AGENTS.md` (68 dòng)
- **Các mục chính:** `# Quill Tokens — Agent Guide`
- **Tóm tắt:** `@posthog/quill-tokens` is the source of truth for quill's design tokens. Tokens are authored in TypeScript under `src/` and **generated** into CSS in `dist/`. Never hand-edit `dist/*.css` — every file is stamped `Auto-generated by @posthog/quill-tokens — d...

### `packages/quill/packages/tokens/CLAUDE.md` (68 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Quill Tokens — Agent Guide`
- **Tóm tắt:** `@posthog/quill-tokens` is the source of truth for quill's design tokens. Tokens are authored in TypeScript under `src/` and **generated** into CSS in `dist/`. Never hand-edit `dist/*.css` — every file is stamped `Auto-generated by @posthog/quill-tokens — d...

### `posthog/admin/console/AGENTS.md` (61 dòng)
- **Các mục chính:** `# PostHog Admin console`
- **Tóm tắt:** The staff back office at `/admin/console/`. It replaces custom Django admin views and templates for staff workflows. The semgrep rules in `.semgrep/rules/devex/no-new-custom-admin-views.yaml` and `no-new-custom-admin-templates.yaml` block new ones (admin vi...

### `posthog/admin/console/CLAUDE.md` (61 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# PostHog Admin console`
- **Tóm tắt:** The staff back office at `/admin/console/`. It replaces custom Django admin views and templates for staff workflows. The semgrep rules in `.semgrep/rules/devex/no-new-custom-admin-views.yaml` and `no-new-custom-admin-templates.yaml` block new ones (admin vi...

### `posthog/clickhouse/client/AGENTS.md` (79 dòng)
- **Các mục chính:** `# ClickHouse client authentication`
- **Tóm tắt:** How code authenticates to ClickHouse. For migrations, see `posthog/clickhouse/migrations/AGENTS.md`.

### `posthog/clickhouse/client/CLAUDE.md` (79 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# ClickHouse client authentication`
- **Tóm tắt:** How code authenticates to ClickHouse. For migrations, see `posthog/clickhouse/migrations/AGENTS.md`.

### `posthog/clickhouse/migrations/AGENTS.md` (532 dòng)
- **Tóm tắt:** PostHog ClickHouse setup

### `posthog/clickhouse/migrations/CLAUDE.md` (532 dòng) *(symlink -> `AGENTS.md`)*
- **Tóm tắt:** PostHog ClickHouse setup

### `posthog/egress/AGENTS.md` (9 dòng)
- **Các mục chính:** `# Outbound egress: rate limiting, observability, transport`
- **Tóm tắt:** Read the README before changing metrics, limiter keys, or adding an egress domain here. Read a domain's own `README.md` before changing that domain, and invoke `/routing-outbound-api-calls` before adding or changing a domain. Two things are easy to re-deriv...

### `posthog/egress/CLAUDE.md` (9 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Outbound egress: rate limiting, observability, transport`
- **Tóm tắt:** Read the README before changing metrics, limiter keys, or adding an egress domain here. Read a domain's own `README.md` before changing that domain, and invoke `/routing-outbound-api-calls` before adding or changing a domain. Two things are easy to re-deriv...

### `posthog/hogql/database/schema/AGENTS.md` (41 dòng)
- **Các mục chính:** `# HogQL schema definitions`
- **Tóm tắt:** This directory defines the tables and columns available in HogQL (events, persons, sessions, system tables, etc.). Each table is a `Table`/`LazyTable` subclass whose `fields` map column names to `DatabaseField` instances.

### `posthog/hogql/database/schema/CLAUDE.md` (41 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# HogQL schema definitions`
- **Tóm tắt:** This directory defines the tables and columns available in HogQL (events, persons, sessions, system tables, etc.). Each table is a `Table`/`LazyTable` subclass whose `fields` map column names to `DatabaseField` instances.

### `posthog/ingress/AGENTS.md` (7 dòng)
- **Các mục chính:** `# Inbound webhook verification & dispatch`
- **Tóm tắt:** Read the README before adding a provider, changing a scheme, or touching the registry. Read a provider's own `README.md` before changing that provider, and invoke `/adding-inbound-webhooks` before adding or changing a provider. Three things are easy to re-d...

### `posthog/ingress/CLAUDE.md` (7 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Inbound webhook verification & dispatch`
- **Tóm tắt:** Read the README before adding a provider, changing a scheme, or touching the registry. Read a provider's own `README.md` before changing that provider, and invoke `/adding-inbound-webhooks` before adding or changing a provider. Three things are easy to re-d...

### `posthog/integrations/AGENTS.md` (15 dòng)
- **Các mục chính:** `# Integrations SDK: rules for callers`
- **Tóm tắt:** Read `README.md` before you change the SDK or add an operation.

### `posthog/integrations/CLAUDE.md` (15 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Integrations SDK: rules for callers`
- **Tóm tắt:** Read `README.md` before you change the SDK or add an operation.

### `posthog/tasks/alerts/detectors/AGENTS.md` (8 dòng)
- **Các mục chính:** `# Anomaly detectors`
- **Tóm tắt:** User insight alerts and signals anomaly scoring share these detectors.

### `posthog/tasks/alerts/detectors/CLAUDE.md` (8 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Anomaly detectors`
- **Tóm tắt:** User insight alerts and signals anomaly scoring share these detectors.

### `posthog/temporal/AGENTS.md` (40 dòng)
- **Các mục chính:** `# Working in `posthog/temporal/``
- **Tóm tắt:** Pointers, not content. Read the linked docs before changing code or tests in this tree.

### `posthog/temporal/CLAUDE.md` (40 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Working in `posthog/temporal/``
- **Tóm tắt:** Pointers, not content. Read the linked docs before changing code or tests in this tree.

### `posthog/test/AGENTS.md` (85 dòng)
- **Các mục chính:** `# Test infrastructure for person, group, and cohort data` | `## The rule`
- **Tóm tắt:** **Never use `Person.objects.create()`, `Group.objects.create()`, `GroupTypeMapping.objects.create()`, or `CohortPeople.objects.create()` directly in tests.**

### `posthog/test/CLAUDE.md` (85 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Test infrastructure for person, group, and cohort data` | `## The rule`
- **Tóm tắt:** **Never use `Person.objects.create()`, `Group.objects.create()`, `GroupTypeMapping.objects.create()`, or `CohortPeople.objects.create()` directly in tests.**

### `products/ai_observability/AGENTS.md` (143 dòng)
- **Các mục chính:** `# AI observability agent guide`
- **Tóm tắt:** Repo-wide conventions live in `../../AGENTS.md` (`../../AGENTS.md`) and the guides it links, `code-style.md` (`../../.agents/code-style.md`) and `architecture.md` (`../../.agents/architecture.md`) — kea over hooks, generated API over `api.get`, `ph_scoped_capt...

### `products/ai_observability/CLAUDE.md` (143 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# AI observability agent guide`
- **Tóm tắt:** Repo-wide conventions live in `../../AGENTS.md` (`../../AGENTS.md`) and the guides it links, `code-style.md` (`../../.agents/code-style.md`) and `architecture.md` (`../../.agents/architecture.md`) — kea over hooks, generated API over `api.get`, `ph_scoped_capt...

### `products/ai_observability/fixtures/sample_traces/AGENTS.md` (9 dòng)
- **Các mục chính:** `# Sample traces`
- **Tóm tắt:** Every file under `units/`, `media/`, `sets.json` and `checksums.json` is generated. Each unit keeps the structure of real production AI events and carries no real content: an internal pipeline replaces every text, identifier and media payload.

### `products/ai_observability/fixtures/sample_traces/CLAUDE.md` (9 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Sample traces`
- **Tóm tắt:** Every file under `units/`, `media/`, `sets.json` and `checksums.json` is generated. Each unit keeps the structure of real production AI events and carries no real content: an internal pipeline replaces every text, identifier and media payload.

### `products/alerts/AGENTS.md` (49 dòng)
- **Các mục chính:** `# Alerts agent guide` | `## The AI detector (`llm` detector type)`
- **Tóm tắt:** These rules apply when you change the `llm` detector, its gating, its prompt, or any code path that can put an alert on it. It ships behind the `alerts-llm-detector` flag.

### `products/alerts/CLAUDE.md` (49 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Alerts agent guide` | `## The AI detector (`llm` detector type)`
- **Tóm tắt:** These rules apply when you change the `llm` detector, its gating, its prompt, or any code path that can put an alert on it. It ships behind the `alerts-llm-detector` flag.

### `products/autoresearch/AGENTS.md` (91 dòng)
- **Các mục chính:** `# Autoresearch`
- **Tóm tắt:** Agent-driven predictive modeling. A user names a **target event**, a **population**, and a **horizon** ("who will download a file in the next 30 days?"). An agent then searches for the best model for that question, and once it finds one, the product scores...

### `products/autoresearch/CLAUDE.md` (91 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Autoresearch`
- **Tóm tắt:** Agent-driven predictive modeling. A user names a **target event**, a **population**, and a **horizon** ("who will download a file in the next 30 days?"). An agent then searches for the best model for that question, and once it finds one, the product scores...

### `products/autoresearch/backend/dataset/AGENTS.md` (81 dòng)
- **Các mục chính:** `# Dataset`
- **Tóm tắt:** What the prediction problem actually _is_: who is in the population, what counts as a positive example, and whether the question is answerable at all.

### `products/autoresearch/backend/dataset/CLAUDE.md` (81 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Dataset`
- **Tóm tắt:** What the prediction problem actually _is_: who is in the population, what counts as a positive example, and whether the question is answerable at all.

### `products/autoresearch/backend/evaluation/AGENTS.md` (86 dòng)
- **Các mục chính:** `# Evaluation`
- **Tóm tắt:** Did the predictions actually come true?

### `products/autoresearch/backend/evaluation/CLAUDE.md` (86 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Evaluation`
- **Tóm tắt:** Did the predictions actually come true?

### `products/autoresearch/backend/inference/AGENTS.md` (129 dòng)
- **Các mục chính:** `# Inference`
- **Tóm tắt:** Scoring a population with the champion model and writing the result back into PostHog as `autoresearch_prediction` events, then scoring the same people with every other model in the shadow set.

### `products/autoresearch/backend/inference/CLAUDE.md` (129 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Inference`
- **Tóm tắt:** Scoring a population with the champion model and writing the result back into PostHog as `autoresearch_prediction` events, then scoring the same people with every other model in the shadow set.

### `products/autoresearch/backend/management/AGENTS.md` (70 dòng)
- **Các mục chính:** `# Management commands`
- **Tóm tắt:** The headless entrypoints. Four commands cover the whole product lifecycle, and together they are how autoresearch is exercised end to end locally without a browser.

### `products/autoresearch/backend/management/CLAUDE.md` (70 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Management commands`
- **Tóm tắt:** The headless entrypoints. Four commands cover the whole product lifecycle, and together they are how autoresearch is exercised end to end locally without a browser.

### `products/autoresearch/backend/presentation/AGENTS.md` (75 dòng)
- **Các mục chính:** `# API`
- **Tóm tắt:** The HTTP surface — and, because of how PostHog's codegen works, considerably more than that.

### `products/autoresearch/backend/presentation/CLAUDE.md` (75 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# API`
- **Tóm tắt:** The HTTP surface — and, because of how PostHog's codegen works, considerably more than that.

### `products/autoresearch/backend/temporal/AGENTS.md` (97 dòng)
- **Các mục chính:** `# Temporal workflows`
- **Tóm tắt:** The scheduled half of autoresearch. Four workflows and their activities, bound to `AUTORESEARCH_TASK_QUEUE` by the product's `TEMPORAL` declaration in `../facade/temporal.py`, which takes `WORKFLOWS` and `ACTIVITIES` from `__init__.py`.

### `products/autoresearch/backend/temporal/CLAUDE.md` (97 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Temporal workflows`
- **Tóm tắt:** The scheduled half of autoresearch. Four workflows and their activities, bound to `AUTORESEARCH_TASK_QUEUE` by the product's `TEMPORAL` declaration in `../facade/temporal.py`, which takes `WORKFLOWS` and `ACTIVITIES` from `__init__.py`.

### `products/autoresearch/backend/training/AGENTS.md` (138 dòng)
- **Các mục chính:** `# Training loop`
- **Tóm tắt:** Finding a better model for a pipeline's question. One `run_training()` call → one `AutoresearchTrainingRun` → one sandbox agent session → zero or more `AutoresearchIteration` rows → at most one new champion `AutoresearchModel`.

### `products/autoresearch/backend/training/CLAUDE.md` (138 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Training loop`
- **Tóm tắt:** Finding a better model for a pipeline's question. One `run_training()` call → one `AutoresearchTrainingRun` → one sandbox agent session → zero or more `AutoresearchIteration` rows → at most one new champion `AutoresearchModel`.

### `products/autoresearch/frontend/AGENTS.md` (89 dòng)
- **Các mục chính:** `# Frontend`
- **Tóm tắt:** Three scenes behind the `autoresearch` feature flag: the pipeline list, the create form, and a single pipeline's detail view.

### `products/autoresearch/frontend/CLAUDE.md` (89 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Frontend`
- **Tóm tắt:** Three scenes behind the `autoresearch` feature flag: the pipeline list, the create form, and a single pipeline's detail view.

### `products/autoresearch/mcp/AGENTS.md` (69 dòng)
- **Các mục chính:** `# MCP tools`
- **Tóm tắt:** The `autoresearch-*` tool surface. Unusually for a PostHog product, these tools are not primarily for users or for Max — **they are how the training agent operates the product on itself.**

### `products/autoresearch/mcp/CLAUDE.md` (69 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# MCP tools`
- **Tóm tắt:** The `autoresearch-*` tool surface. Unusually for a PostHog product, these tools are not primarily for users or for Max — **they are how the training agent operates the product on itself.**

### `products/customer_analytics/backend/AGENTS.md` (25 dòng)
- **Các mục chính:** `# Customer analytics — backend` | `## Access control: accounts and their sub-resources are resource-level scoped`
- **Tóm tắt:** Account viewsets and their nested sub-resources (custom property values, notebooks, and future account children) authorize at the **resource level**, not the object level:

### `products/customer_analytics/backend/CLAUDE.md` (25 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Customer analytics — backend` | `## Access control: accounts and their sub-resources are resource-level scoped`
- **Tóm tắt:** Account viewsets and their nested sub-resources (custom property values, notebooks, and future account children) authorize at the **resource level**, not the object level:

### `products/customer_analytics/frontend/components/Accounts/AGENTS.md` (598 dòng)
- **Các mục chính:** `# Accounts — agent guide`
- **Tóm tắt:** Development guide for the Accounts area of Customer analytics (`products/customer_analytics/frontend/components/Accounts/`). Scope is the **Accounts list** only, not the rest of Customer analytics. This file should carry the full context needed to work here...

### `products/customer_analytics/frontend/components/Accounts/CLAUDE.md` (598 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Accounts — agent guide`
- **Tóm tắt:** Development guide for the Accounts area of Customer analytics (`products/customer_analytics/frontend/components/Accounts/`). Scope is the **Accounts list** only, not the rest of Customer analytics. This file should carry the full context needed to work here...

### `products/dashboards/AGENTS.md` (22 dòng)
- **Các mục chính:** `# Dashboards development guide`
- **Tóm tắt:** This product owns dashboards, dashboard tiles, templates, and widget tiles. Do not treat every dashboard change as a widget change.

### `products/dashboards/CLAUDE.md` (22 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Dashboards development guide`
- **Tóm tắt:** This product owns dashboards, dashboard tiles, templates, and widget tiles. Do not treat every dashboard change as a widget change.

### `products/dashboards_v2/AGENTS.md` (23 dòng)
- **Các mục chính:** `# Dashboards v2 agent guide`
- **Tóm tắt:** Dashboards v2 is a set of primitives that a host composes: grid, tiles, sections, tabs, panels, filters and the time range picker. The `/dashboard-v2` scene, behind the `dashboard-v2` and `dashboard-v2-users` feature flags, is one host. Other products, such...

### `products/dashboards_v2/CLAUDE.md` (23 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Dashboards v2 agent guide`
- **Tóm tắt:** Dashboards v2 is a set of primitives that a host composes: grid, tiles, sections, tabs, panels, filters and the time range picker. The `/dashboard-v2` scene, behind the `dashboard-v2` and `dashboard-v2-users` feature flags, is one host. Other products, such...

### `products/data_modeling/backend/temporal/AGENTS.md` (31 dòng)
- **Các mục chính:** `# Data-modeling Temporal workflows`
- **Tóm tắt:** Temporal workflows and activities that materialize data-modeling saved queries. v2 is the only backend, and the only one there has ever been in this tree since v1 was deleted.

### `products/data_modeling/backend/temporal/CLAUDE.md` (31 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Data-modeling Temporal workflows`
- **Tóm tắt:** Temporal workflows and activities that materialize data-modeling saved queries. v2 is the only backend, and the only one there has ever been in this tree since v1 was deleted.

### `products/desktop/AGENTS.md` (380 dòng)
- **Các mục chính:** `# PostHog Development Guide`
- **Tóm tắt:** `AGENTS.md` is the source of truth for architecture and development rules. `CLAUDE.md` is a symlink to this file. Edit this file only.

### `products/desktop/CLAUDE.md` (380 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# PostHog Development Guide`
- **Tóm tắt:** `AGENTS.md` is the source of truth for architecture and development rules. `CLAUDE.md` is a symlink to this file. Edit this file only.

### `products/desktop/packages/ui/src/features/browser-tabs/AGENTS.md` (367 dòng)
- **Các mục chính:** `# Browser tabs`
- **Tóm tắt:** A browser-style tab strip in the title bar. **A tab is a location**: it stores an `href`, plus the nav state that href cannot express (`viewState`). Any route can be a tab — a space, a canvas, a task, `/inbox`, `/loops`, `/settings/$category`.

### `products/desktop/packages/ui/src/features/browser-tabs/CLAUDE.md` (367 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Browser tabs`
- **Tóm tắt:** A browser-style tab strip in the title bar. **A tab is a location**: it stores an `href`, plus the nav state that href cannot express (`viewState`). Any route can be a tab — a space, a canvas, a task, `/inbox`, `/loops`, `/settings/$category`.

### `products/desktop/packages/ui/src/features/canvas/AGENTS.md` (372 dòng)
- **Các mục chính:** `# Canvas (Website space) — patterns`
- **Tóm tắt:** Conventions for the channel-scoped Website space: channels and canvases. A canvas is an agent-authored browser app rendered in a sandboxed iframe. Read this before changing breadcrumbs, canvas naming, or the canvas generation harness. The root

### `products/desktop/packages/ui/src/features/canvas/CLAUDE.md` (372 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Canvas (Website space) — patterns`
- **Tóm tắt:** Conventions for the channel-scoped Website space: channels and canvases. A canvas is an agent-authored browser app rendered in a sandboxed iframe. Read this before changing breadcrumbs, canvas naming, or the canvas generation harness. The root

### `products/desktop/packages/ui/src/features/inbox/AGENTS.md` (257 dòng)
- **Các mục chính:** `# PostHog Self-driving Inbox`
- **Tóm tắt:** The Inbox is the PostHog surface for **Self-driving**: agents that watch product signals, summarize what matters, and can ship pull requests. This document is an architecture map for agents working in this area. It explains where responsibilities live, whic...

### `products/desktop/packages/ui/src/features/inbox/CLAUDE.md` (257 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# PostHog Self-driving Inbox`
- **Tóm tắt:** The Inbox is the PostHog surface for **Self-driving**: agents that watch product signals, summarize what matters, and can ship pull requests. This document is an architecture map for agents working in this area. It explains where responsibilities live, whic...

### `products/engineering_analytics/AGENTS.md` (19 dòng)
- **Các mục chính:** `# Engineering analytics`
- **Tóm tắt:** Read both files in full before you change anything in this product. They hold the locked decisions.

### `products/engineering_analytics/CLAUDE.md` (19 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Engineering analytics`
- **Tóm tắt:** Read both files in full before you change anything in this product. They hold the locked decisions.

### `products/engineering_analytics/frontend/AGENTS.md` (34 dòng)
- **Các mục chính:** `# Engineering analytics frontend conventions`
- **Tóm tắt:** These rules add to `frontend/src/AGENTS.md`. Use `scenes/RepoOverviewScene.tsx` as the model for a new page.

### `products/engineering_analytics/frontend/CLAUDE.md` (34 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Engineering analytics frontend conventions`
- **Tóm tắt:** These rules add to `frontend/src/AGENTS.md`. Use `scenes/RepoOverviewScene.tsx` as the model for a new page.

### `products/knowledge_writer/AGENTS.md` (3 dòng)
- **Tóm tắt:** - Replay the merge check against real merges: `DEBUG=1 python -m products.knowledge_writer.merge_check replay --recent 5` (`DEBUG=1` because the gateway client loads Django settings; flox sets it already) (or a `merges.jsonl` of `{"commit_sha": ..., "pull_r...

### `products/knowledge_writer/CLAUDE.md` (3 dòng) *(symlink -> `AGENTS.md`)*
- **Tóm tắt:** - Replay the merge check against real merges: `DEBUG=1 python -m products.knowledge_writer.merge_check replay --recent 5` (`DEBUG=1` because the gateway client loads Django settings; flox sets it already) (or a `merges.jsonl` of `{"commit_sha": ..., "pull_r...

### `products/mobile/AGENTS.md` (32 dòng)
- **Các mục chính:** `# PostHog mobile`
- **Tóm tắt:** The app is its own pnpm workspace. Run every command from `products/mobile`. `README.md` has setup and the docs index; read it before your first change here.

### `products/mobile/CLAUDE.md` (32 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# PostHog mobile`
- **Tóm tắt:** The app is its own pnpm workspace. Run every command from `products/mobile`. `README.md` has setup and the docs index; read it before your first change here.

### `products/posthog_ai/eval_harness/harness/AGENTS.md` (141 dòng)
- **Các mục chính:** `# Working on the sandboxed eval harness`
- **Tóm tắt:** Read `README.md` (`README.md`) first for the module map and boot sequence. This file is only the set of invariants that are easy to break and expensive to debug, because breaking most of them produces a hang or a silently wrong result rather than an exception.

### `products/posthog_ai/eval_harness/harness/CLAUDE.md` (141 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Working on the sandboxed eval harness`
- **Tóm tắt:** Read `README.md` (`README.md`) first for the module map and boot sequence. This file is only the set of invariants that are easy to break and expensive to debug, because breaking most of them produces a hang or a silently wrong result rather than an exception.

### `products/posthog_ai/evals/AGENTS.md` (118 dòng)
- **Các mục chính:** `# Hedgebox demo data — reference for eval authors`
- **Tóm tắt:** Evals that need a project to query run against a **single, deterministic, seeded Hedgebox dataset**. Hedgebox is a fictional cloud-storage SaaS (think Dropbox). When you write an eval case, the events, properties, groups, flags, insights, and experiments be...

### `products/posthog_ai/evals/CLAUDE.md` (118 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Hedgebox demo data — reference for eval authors`
- **Tóm tắt:** Evals that need a project to query run against a **single, deterministic, seeded Hedgebox dataset**. Hedgebox is a fictional cloud-storage SaaS (think Dropbox). When you write an eval case, the events, properties, groups, flags, insights, and experiments be...

### `products/posthog_ai/frontend/AGENTS.md` (304 dòng)
- **Các mục chính:** `# PostHog AI agent-run surface — frontend guide`
- **Tóm tắt:** This directory is the **composable PostHog AI agent-run UI**: a conversation-agnostic library of surfaces that render and drive an agent run (the streamed thread, tool cards, approvals, the composer). It is consumed by the Max scene (`frontend/src/scenes/ma...

### `products/posthog_ai/frontend/CLAUDE.md` (304 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# PostHog AI agent-run surface — frontend guide`
- **Tóm tắt:** This directory is the **composable PostHog AI agent-run UI**: a conversation-agnostic library of surfaces that render and drive an agent run (the streamed thread, tool cards, approvals, the composer). It is consumed by the Max scene (`frontend/src/scenes/ma...

### `products/product_analytics/AGENTS.md` (86 dòng)
- **Các mục chính:** `# Product analytics agent guide` | `## Insight access, sharing, and project scope`
- **Tóm tắt:** These rules apply when changing an insight endpoint, a bulk insight action, or a shared insight render.

### `products/product_analytics/CLAUDE.md` (86 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Product analytics agent guide` | `## Insight access, sharing, and project scope`
- **Tóm tắt:** These rules apply when changing an insight endpoint, a bulk insight action, or a shared insight render.

### `products/review_hog/AGENTS.md` (17 dòng)
- **Các mục chính:** `# ReviewHog: invariants for agents`
- **Tóm tắt:** Read `ARCHITECTURE.md` when you need how the pipeline works today. Read `DECISIONS.md` before you change a behavior, because it records why each one exists and what was rejected. `CONTEXT.md` holds the vocabulary.

### `products/review_hog/CLAUDE.md` (17 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# ReviewHog: invariants for agents`
- **Tóm tắt:** Read `ARCHITECTURE.md` when you need how the pipeline works today. Read `DECISIONS.md` before you change a behavior, because it records why each one exists and what was rejected. `CONTEXT.md` holds the vocabulary.

### `products/signals/backend/emission/AGENTS.md` (158 dòng)
- **Các mục chính:** `# Signal emission pipeline`
- **Tóm tắt:** Emits Signals from various sources — both external data imports (Zendesk tickets, GitHub issues, etc.) and internal products (Conversations tickets) — to surface actionable product feedback.

### `products/signals/backend/emission/CLAUDE.md` (158 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Signal emission pipeline`
- **Tóm tắt:** Emits Signals from various sources — both external data imports (Zendesk tickets, GitHub issues, etc.) and internal products (Conversations tickets) — to surface actionable product feedback.

### `products/signals/backend/management/AGENTS.md` (506 dòng)
- **Các mục chính:** `# Signal Pipeline Management Commands`
- **Tóm tắt:** Commands for emitting signals, tracking pipeline processing, and inspecting grouping results. Use these to test grouping strategies against real signal data end-to-end.

### `products/signals/backend/management/CLAUDE.md` (506 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Signal Pipeline Management Commands`
- **Tóm tắt:** Commands for emitting signals, tracking pipeline processing, and inspecting grouping results. Use these to test grouping strategies against real signal data end-to-end.

### `products/signals/backend/report_generation/AGENTS.md` (250 dòng)
- **Các mục chính:** `# Signals Report Generation`
- **Tóm tắt:** This directory contains the new agentic report-research flow for Signals. It is exercised locally via management commands, and it is also used by the production Temporal summary flow behind a feature flag. In production, the summary workflow runs the safety...

### `products/signals/backend/report_generation/CLAUDE.md` (250 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Signals Report Generation`
- **Tóm tắt:** This directory contains the new agentic report-research flow for Signals. It is exercised locally via management commands, and it is also used by the production Temporal summary flow behind a feature flag. In production, the summary workflow runs the safety...

### `products/signals/backend/scout_harness/AGENTS.md` (275 dòng)
- **Các mục chính:** `# Signals Agent Harness`
- **Tóm tắt:** This directory contains the headless **Signals agent** — a scheduled scout that explores a project, writes durable scratchpad entries across runs, and emits findings into the Signals inbox via `emit_signal()` using the `signals_scout` source variant.

### `products/signals/backend/scout_harness/CLAUDE.md` (275 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Signals Agent Harness`
- **Tóm tắt:** This directory contains the headless **Signals agent** — a scheduled scout that explores a project, writes durable scratchpad entries across runs, and emits findings into the Signals inbox via `emit_signal()` using the `signals_scout` source variant.

### `products/signals/dags/inbox_ranking/AGENTS.md` (75 dòng)
- **Các mục chính:** `# Agent notes: inbox_ranking dags`
- **Tóm tắt:** Read `README.md` first for what the dataset is and how partitions behave. This file is the guardrails for changing code here.

### `products/signals/dags/inbox_ranking/CLAUDE.md` (75 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Agent notes: inbox_ranking dags`
- **Tóm tắt:** Read `README.md` first for what the dataset is and how partitions behave. This file is the guardrails for changing code here.

### `products/signals/eval/AGENTS.md` (118 dòng)
- **Các mục chính:** `# Signal grouping eval`
- **Tóm tắt:** Offline runs publish to PostHog's offline experiments API through the shared eval-harness publisher. Read offline evaluation reporting (`../../../docs/internal/ai-offline-evaluation-reporting.md#signals-pytest-suites`) for the two suites, pinned scorer versi...

### `products/signals/eval/CLAUDE.md` (118 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Signal grouping eval`
- **Tóm tắt:** Offline runs publish to PostHog's offline experiments API through the shared eval-harness publisher. Read offline evaluation reporting (`../../../docs/internal/ai-offline-evaluation-reporting.md#signals-pytest-suites`) for the two suites, pinned scorer versi...

### `products/signals/frontend/AGENTS.md` (14 dòng)
- **Các mục chính:** `# Signals frontend`
- **Tóm tắt:** The web inbox (reports, scouts, sources and settings) lives here. Follow frontend/src/AGENTS.md (`../../../frontend/src/AGENTS.md`) for all other frontend rules.

### `products/signals/frontend/CLAUDE.md` (14 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Signals frontend`
- **Tóm tắt:** The web inbox (reports, scouts, sources and settings) lives here. Follow frontend/src/AGENTS.md (`../../../frontend/src/AGENTS.md`) for all other frontend rules.

### `products/signals/skills/AGENTS.md` (185 dòng)
- **Các mục chính:** `# Signals Skills`
- **Tóm tắt:** Two distinct skill families live in this directory:

### `products/signals/skills/CLAUDE.md` (185 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Signals Skills`
- **Tóm tắt:** Two distinct skill families live in this directory:

### `products/stamphog/AGENTS.md` (440 dòng)
- **Các mục chính:** `# stamphog — invariants for agents`
- **Tóm tắt:** Read `README.md` for the product shape first, and `docs/digest.md` for the digest design. This file is the contract: the invariants below were each earned through a real review finding — do not relax one without understanding what...

### `products/stamphog/CLAUDE.md` (440 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# stamphog — invariants for agents`
- **Tóm tắt:** Read `README.md` for the product shape first, and `docs/digest.md` for the digest design. This file is the contract: the invariants below were each earned through a real review finding — do not relax one without understanding what...

### `products/support/scripts/AGENTS.md` (116 dòng)
- **Các mục chính:** `# Support scripts`
- **Tóm tắt:** One-off operational CLIs that support and staff run against a live PostHog project (scrub person properties, prune property definitions, and so on). They talk to the public REST and query APIs over the network and are never imported by the app.

### `products/support/scripts/CLAUDE.md` (116 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Support scripts`
- **Tóm tắt:** One-off operational CLIs that support and staff run against a live PostHog project (scrub person properties, prune property definitions, and so on). They talk to the public REST and query APIs over the network and are never imported by the app.

### `products/today/AGENTS.md` (25 dòng)
- **Các mục chính:** `# Today` | `## Highlight sources ("For you today")`
- **Tóm tắt:** Today ranks facts that other products find and shows the best few. The product that owns the data owns its source: the query, the thresholds, and the copy. The foundation product `products/highlights/` owns the source contract and the shared helpers, so a p...

### `products/today/CLAUDE.md` (25 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Today` | `## Highlight sources ("For you today")`
- **Tóm tắt:** Today ranks facts that other products find and shows the best few. The product that owns the data owns its source: the query, the thresholds, and the copy. The foundation product `products/highlights/` owns the source contract and the shared helpers, so a p...

### `products/warehouse_sources/AGENTS.md` (163 dòng)
- **Các mục chính:** `# Warehouse sources agent guide`
- **Tóm tắt:** This product imports customer data from external sources into the warehouse. It owns the source and schema API, the models, the import pipeline (Temporal workflows, extract, load, CDC, destinations) and the vendor sources. This file says where each kind of...

### `products/warehouse_sources/CLAUDE.md` (163 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Warehouse sources agent guide`
- **Tóm tắt:** This product imports customer data from external sources into the warehouse. It owns the source and schema API, the models, the import pipeline (Temporal workflows, extract, load, CDC, destinations) and the vendor sources. This file says where each kind of...

### `products/warehouse_sources/backend/temporal/data_imports/sources/AGENTS.md` (16 dòng)
- **Các mục chính:** `# Warehouse sources agent guide`
- **Tóm tắt:** Read the `implementing-warehouse-sources` skill (`.agents/skills/implementing-warehouse-sources/SKILL.md`) before you build or extend a source. New vendors go in the `products/warehouse_sources/sources/` tree, not here. This directory keeps the shared code...

### `products/warehouse_sources/backend/temporal/data_imports/sources/CLAUDE.md` (16 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Warehouse sources agent guide`
- **Tóm tắt:** Read the `implementing-warehouse-sources` skill (`.agents/skills/implementing-warehouse-sources/SKILL.md`) before you build or extend a source. New vendors go in the `products/warehouse_sources/sources/` tree, not here. This directory keeps the shared code...

### `products/warehouse_sources/sources/AGENTS.md` (51 dòng)
- **Các mục chính:** `# Warehouse source vendors`
- **Tóm tắt:** This tree holds warehouse source vendors, one directory per vendor. It belongs to the warehouse_sources product. New vendors go here, not under `products/warehouse_sources/backend/temporal/data_imports/sources/`. Vendors that other code imports (core-couple...

### `products/warehouse_sources/sources/CLAUDE.md` (51 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Warehouse source vendors`
- **Tóm tắt:** This tree holds warehouse source vendors, one directory per vendor. It belongs to the warehouse_sources product. New vendors go here, not under `products/warehouse_sources/backend/temporal/data_imports/sources/`. Vendors that other code imports (core-couple...

### `products/warehouse_sources_queue/AGENTS.md` (21 dòng)
- **Các mục chính:** `# Warehouse sources queue agent guide`
- **Tóm tắt:** This product is the Postgres queue between the warehouse sources extractor and its loader. Read `backend/README.md` (`backend/README.md`) before you change a queue query, a table, a sweep or a migration. It holds the design, the numbers (lease TTL, retention...

### `products/warehouse_sources_queue/CLAUDE.md` (21 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Warehouse sources queue agent guide`
- **Tóm tắt:** This product is the Postgres queue between the warehouse sources extractor and its loader. Read `backend/README.md` (`backend/README.md`) before you change a queue query, a table, a sweep or a migration. It holds the design, the numbers (lease TTL, retention...

### `proto/AGENTS.md` (45 dòng)
- **Các mục chính:** `# Proto definitions` | `## Adding or modifying RPCs`
- **Tóm tắt:** When you add or modify an RPC or message type in `personhog/` protos, you **must** update all downstream consumers before considering the change complete:

### `proto/CLAUDE.md` (45 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Proto definitions` | `## Adding or modifying RPCs`
- **Tóm tắt:** When you add or modify an RPC or message type in `personhog/` protos, you **must** update all downstream consumers before considering the change complete:

### `rust/AGENTS.md` (29 dòng)
- **Các mục chính:** `# Rust crates` | `## Metrics labels`
- **Tóm tắt:** When emitting metrics via the `metrics` crate (`histogram!`, `counter!`, `gauge!`), dynamic label values (method names, client names, etc.) must use `Arc<str>`, never `String` or `.to_string()`.

### `rust/CLAUDE.md` (29 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Rust crates` | `## Metrics labels`
- **Tóm tắt:** When emitting metrics via the `metrics` crate (`histogram!`, `counter!`, `gauge!`), dynamic label values (method names, client names, etc.) must use `Arc<str>`, never `String` or `.to_string()`.

### `rust/cyclotron-node-migrations/AGENTS.md` (13 dòng)
- **Các mục chính:** `# Working in `rust/cyclotron-node-migrations/``
- **Tóm tắt:** These migrations own the `cyclotron_node` database, which backs the Node cyclotron job queue. Read Keep rows small (`../../nodejs/src/cdp/services/cyclotron-v2/README.md#keep-rows-small-no-file-or-blob-storage`) before you add a table or column here.

### `rust/cyclotron-node-migrations/CLAUDE.md` (13 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# Working in `rust/cyclotron-node-migrations/``
- **Tóm tắt:** These migrations own the `cyclotron_node` database, which backs the Node cyclotron job queue. Read Keep rows small (`../../nodejs/src/cdp/services/cyclotron-v2/README.md#keep-rows-small-no-file-or-blob-storage`) before you add a table or column here.

### `rust/personhog-replica/AGENTS.md` (7 dòng)
- **Các mục chính:** `# personhog-replica` | `## Test conventions`
- **Tóm tắt:** - **Prefer parameterized tests.** When testing multiple variations of the same behavior (e.g. different batch sizes, empty vs non-empty inputs, boundary conditions), use a parameterized approach with `rstest` or a loop over test cases rather than writing se...

### `rust/personhog-replica/CLAUDE.md` (7 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# personhog-replica` | `## Test conventions`
- **Tóm tắt:** - **Prefer parameterized tests.** When testing multiple variations of the same behavior (e.g. different batch sizes, empty vs non-empty inputs, boundary conditions), use a parameterized approach with `rstest` or a loop over test cases rather than writing se...

### `rust/personhog-router/AGENTS.md` (7 dòng)
- **Các mục chính:** `# personhog-router` | `## Test conventions`
- **Tóm tắt:** - **Prefer parameterized tests.** When testing multiple variations of the same behavior, use a parameterized approach with `rstest` or a loop over test cases rather than writing separate test functions for each variation. - Mock traits live in `src/service/...

### `rust/personhog-router/CLAUDE.md` (7 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# personhog-router` | `## Test conventions`
- **Tóm tắt:** - **Prefer parameterized tests.** When testing multiple variations of the same behavior, use a parameterized approach with `rstest` or a loop over test cases rather than writing separate test functions for each variation. - Mock traits live in `src/service/...

### `services/mcp/AGENTS.md` (46 dòng)
- **Các mục chính:** `# MCP development guide` | `## Commands`
- **Tóm tắt:** Run these commands from the repository root:

### `services/mcp/CLAUDE.md` (46 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# MCP development guide` | `## Commands`
- **Tóm tắt:** Run these commands from the repository root:

### `tools/hogli/AGENTS.md` (98 dòng)
- **Các mục chính:** `# hogli — framework boundary and conventions`
- **Tóm tắt:** `tools/hogli/` is the **generic** developer-CLI framework published on PyPI as `hogli`. It is not PostHog-specific. PostHog happens to be its primary consumer today, but the framework must remain usable by any project that wants a YAML-driven dev CLI.

### `tools/hogli/CLAUDE.md` (98 dòng) *(symlink -> `AGENTS.md`)*
- **Các mục chính:** `# hogli — framework boundary and conventions`
- **Tóm tắt:** `tools/hogli/` is the **generic** developer-CLI framework published on PyPI as `hogli`. It is not PostHog-specific. PostHog happens to be its primary consumer today, but the framework must remain usable by any project that wants a YAML-driven dev CLI.

## twenty (17)

### `AGENTS.md` (62 dòng) *(symlink -> `CLAUDE.md`)*
- **Các mục chính:** `# CLAUDE.md`
- **Tóm tắt:** Twenty is an open-source CRM — an Nx / Yarn 4 monorepo. Main packages: `twenty-front` (React 18, Jotai, Linaria, Vite), `twenty-server` (NestJS, TypeORM, PostgreSQL, Redis, GraphQL), `twenty-shared` (isomorphic types/utils), `twenty-ui`, `twenty-sdk` (appli...

### `CLAUDE.md` (62 dòng)
- **Các mục chính:** `# CLAUDE.md`
- **Tóm tắt:** Twenty is an open-source CRM — an Nx / Yarn 4 monorepo. Main packages: `twenty-front` (React 18, Jotai, Linaria, Vite), `twenty-server` (NestJS, TypeORM, PostgreSQL, Redis, GraphQL), `twenty-shared` (isomorphic types/utils), `twenty-ui`, `twenty-sdk` (appli...

### `packages/twenty-agent-skills/AGENTS.md` (66 dòng)
- **Các mục chính:** `# Twenty Codex Plugin — Agent Guidance`
- **Tóm tắt:** This file is the canonical entry point for any agent (Codex, ChatGPT Developer Mode, or compatible) running with the Twenty plugin loaded. It encodes the boundaries, conventions, and operating rules that apply across all five bundled skills.

### `packages/twenty-apps/examples/postcard/CLAUDE.md` (13 dòng)
- **Các mục chính:** `## Base documentation`
- **Tóm tắt:** - Documentation: https://docs.twenty.com/developers/extend/apps/getting-started - Rich app example: https://github.com/twentyhq/twenty/tree/main/packages/twenty-apps/fixtures/rich-app

### `packages/twenty-apps/public/call-recorder/AGENTS.md` (60 dòng)
- **Các mục chính:** `## Base documentation`
- **Tóm tắt:** - Getting started: - https://docs.twenty.com/developers/extend/apps/getting-started/quick-start.md - https://docs.twenty.com/developers/extend/apps/getting-started/concepts.md - https://docs.twenty.com/developers/extend/apps/getting-started/project-structur...

### `packages/twenty-apps/public/call-recorder/CLAUDE.md` (60 dòng)
- **Các mục chính:** `## Base documentation`
- **Tóm tắt:** - Getting started: - https://docs.twenty.com/developers/extend/apps/getting-started/quick-start.md - https://docs.twenty.com/developers/extend/apps/getting-started/concepts.md - https://docs.twenty.com/developers/extend/apps/getting-started/project-structur...

### `packages/twenty-apps/public/companion/AGENTS.md` (60 dòng)
- **Các mục chính:** `## Base documentation`
- **Tóm tắt:** - Getting started: - https://docs.twenty.com/developers/extend/apps/getting-started/quick-start.md - https://docs.twenty.com/developers/extend/apps/getting-started/concepts.md - https://docs.twenty.com/developers/extend/apps/getting-started/project-structur...

### `packages/twenty-apps/public/companion/CLAUDE.md` (60 dòng)
- **Các mục chính:** `## Base documentation`
- **Tóm tắt:** - Getting started: - https://docs.twenty.com/developers/extend/apps/getting-started/quick-start.md - https://docs.twenty.com/developers/extend/apps/getting-started/concepts.md - https://docs.twenty.com/developers/extend/apps/getting-started/project-structur...

### `packages/twenty-apps/public/fathom/AGENTS.md` (60 dòng)
- **Các mục chính:** `## Base documentation`
- **Tóm tắt:** - Getting started: - https://docs.twenty.com/developers/extend/apps/getting-started/quick-start.md - https://docs.twenty.com/developers/extend/apps/getting-started/concepts.md - https://docs.twenty.com/developers/extend/apps/getting-started/project-structur...

### `packages/twenty-apps/public/fathom/CLAUDE.md` (60 dòng)
- **Các mục chính:** `## Base documentation`
- **Tóm tắt:** - Getting started: - https://docs.twenty.com/developers/extend/apps/getting-started/quick-start.md - https://docs.twenty.com/developers/extend/apps/getting-started/concepts.md - https://docs.twenty.com/developers/extend/apps/getting-started/project-structur...

### `packages/twenty-apps/public/granola/AGENTS.md` (60 dòng)
- **Các mục chính:** `## Base documentation`
- **Tóm tắt:** - Getting started: - https://docs.twenty.com/developers/extend/apps/getting-started/quick-start.md - https://docs.twenty.com/developers/extend/apps/getting-started/concepts.md - https://docs.twenty.com/developers/extend/apps/getting-started/project-structur...

### `packages/twenty-apps/public/granola/CLAUDE.md` (60 dòng)
- **Các mục chính:** `## Base documentation`
- **Tóm tắt:** - Getting started: - https://docs.twenty.com/developers/extend/apps/getting-started/quick-start.md - https://docs.twenty.com/developers/extend/apps/getting-started/concepts.md - https://docs.twenty.com/developers/extend/apps/getting-started/project-structur...

### `packages/twenty-apps/public/last-contact/AGENTS.md` (60 dòng)
- **Các mục chính:** `## Base documentation`
- **Tóm tắt:** - Getting started: - https://docs.twenty.com/developers/extend/apps/getting-started/quick-start.md - https://docs.twenty.com/developers/extend/apps/getting-started/concepts.md - https://docs.twenty.com/developers/extend/apps/getting-started/project-structur...

### `packages/twenty-apps/public/last-contact/CLAUDE.md` (60 dòng)
- **Các mục chính:** `## Base documentation`
- **Tóm tắt:** - Getting started: - https://docs.twenty.com/developers/extend/apps/getting-started/quick-start.md - https://docs.twenty.com/developers/extend/apps/getting-started/concepts.md - https://docs.twenty.com/developers/extend/apps/getting-started/project-structur...

### `packages/twenty-apps/public/linkedin/CLAUDE.md` (13 dòng)
- **Các mục chính:** `## Base documentation`
- **Tóm tắt:** - Documentation: https://docs.twenty.com/developers/extend/apps/getting-started - Rich app example: https://github.com/twentyhq/twenty/tree/main/packages/twenty-apps/examples/postcard

### `packages/twenty-apps/public/whatsapp/CLAUDE.md` (13 dòng)
- **Các mục chính:** `## Base documentation`
- **Tóm tắt:** - Documentation: https://docs.twenty.com/developers/extend/apps/getting-started - Rich app example: https://github.com/twentyhq/twenty/tree/main/packages/twenty-apps/examples/postcard

### `packages/twenty-cli/app-template/example/files/AGENTS.md` (75 dòng)
- **Các mục chính:** `## Base documentation`
- **Tóm tắt:** - Getting started: - https://docs.twenty.com/developers/extend/apps/getting-started/quick-start.md - https://docs.twenty.com/developers/extend/apps/getting-started/concepts.md - https://docs.twenty.com/developers/extend/apps/getting-started/project-structur...

## ui (6)

### `apps/v4/AGENTS.md` (9 dòng)
- **Các mục chính:** `# This is NOT the Next.js you know`
- **Tóm tắt:** This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visi...

### `apps/v4/CLAUDE.md` (1 dòng)
- **Tóm tắt:** @AGENTS.md

### `templates/next-app/AGENTS.md` (9 dòng)
- **Các mục chính:** `# This is NOT the Next.js you know`
- **Tóm tắt:** This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visi...

### `templates/next-app/CLAUDE.md` (1 dòng)
- **Tóm tắt:** @AGENTS.md

### `templates/next-monorepo/AGENTS.md` (9 dòng)
- **Các mục chính:** `# This is NOT the Next.js you know`
- **Tóm tắt:** This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visi...

### `templates/next-monorepo/CLAUDE.md` (1 dòng)
- **Tóm tắt:** @AGENTS.md

