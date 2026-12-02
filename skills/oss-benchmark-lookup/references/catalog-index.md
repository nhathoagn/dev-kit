# Catalog Tổng Hợp & Phân Loại File Agent, Rule, Skill, Docs (15 Repo)

Tài liệu phân loại toàn bộ các file cấu hình AI Agent, Rule theo ngữ cảnh, Skill, Subagent, Hook và tài liệu Kiến trúc/Convention trên 15 repo (đã loại bỏ `node_modules`, `.git`, `dist`, `build`, và thư mục code nghiệp vụ trùng tên như `src/modules/*/agents`).

---

## 1. Thống kê tổng quan

### Theo nhóm chức năng
| Nhóm | Số lượng | Định dạng chính | Vai trò |
| :--- | :---: | :--- | :--- |
| **1. Entry Agents** (`AGENTS.md`, `CLAUDE.md`, `.cursorrules`, `copilot-instructions.md`) | 266 | `.md`, `.cursorrules` | Luật gốc ở root hoặc scoped theo thư mục |
| **2. Scoped Rules** (`.cursor/rules/*.mdc`, `.github/instructions/*.instructions.md`, `cal.com/agents/rules/*.md`) | 65 | `.mdc`, `.md` | Luật chi tiết nạp theo glob đuôi file hoặc chủ đề |
| **3. Skills** (`SKILL.md`) | 461 | `.md` | Quy trình làm việc chuyên sâu nạp theo nhu cầu (on-demand) |
| **4. Subagents / Personas** (`.claude/agents/*.md`) | 12 | `.md` | Agent chuyên biệt (reviewer, debugger, test-writer, doctor) |
| **5. Hooks & Guards** (`.claude/hooks/*`, `.cursor/hooks/*`, `.agents/hooks/*`) | 11 | `.mjs`, `.sh` | Kiểm soát tự động bằng code thay vì chỉ nhắc bằng văn bản |
| **6. Tài liệu Kiến trúc / Design / Lessons** | 46 | `.md` | `ARCHITECTURE.md`, `DESIGN.md`, `CONTRIBUTING.md`, `lessons.md` |
| **7. References & Config phụ trợ trong thư mục agent** | 378 | `.md`, `.yaml`, `.json` | Reference docs, `settings.json`, `hooks.json`, `owners.yaml` |
| **8. Tài liệu sản phẩm `.mdx`** *(ngoài hệ thống agent)* | 5116 | `.mdx` | Docs website / Storybook / Mintlify / Docusaurus (0 file trong agent dirs) |

### Theo phần mở rộng (trong 7 nhóm Agent/Rule/Doc)
| Định dạng | Số file |
| :--- | :---: |
| `.md` | 1164 |
| `.yaml` | 29 |
| `.mdc` | 17 |
| `.json` | 17 |
| `.mjs` | 7 |
| `.sh` | 4 |
| `.cursorrules` | 1 |

### Phân bố theo từng Repo
| Repo | Entry (`AGENTS`/`CLAUDE`) | Rules (`.mdc`/`.instructions`/`rules`) | Skills (`SKILL.md`) | Subagents | Hooks | Arch/Lessons | `.mdx` Docs |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **AFFiNE** | 1 | 0 | 0 | 0 | 0 | 1 | 0 |
| **appsmith** | 2 | 14 | 3 | 0 | 0 | 2 | 57 |
| **backstage** | 5 | 0 | 9 | 0 | 0 | 1 | 114 |
| **bulletproof-react** | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| **cal.com** | 7 | 45 | 5 | 0 | 0 | 4 | 24 |
| **dub** | 1 | 0 | 2 | 0 | 0 | 0 | 0 |
| **excalidraw** | 3 | 0 | 0 | 0 | 0 | 1 | 33 |
| **grafana** | 18 | 0 | 3 | 0 | 0 | 3 | 118 |
| **gutenberg** | 11 | 1 | 9 | 0 | 0 | 4 | 71 |
| **kibana** | 33 | 0 | 77 | 1 | 7 | 2 | 251 |
| **mantine** | 2 | 0 | 0 | 0 | 0 | 1 | 460 |
| **plane** | 2 | 2 | 5 | 0 | 0 | 1 | 0 |
| **posthog** | 157 | 3 | 332 | 11 | 4 | 21 | 32 |
| **twenty** | 17 | 0 | 14 | 0 | 0 | 4 | 3569 |
| **ui** | 6 | 0 | 2 | 0 | 0 | 1 | 387 |

---

## 2. Top 10 file đáng đọc nhất để học React Architecture & AI Rules

1. `twenty/CLAUDE.md` — Ngắn gọn (62L), đánh thẳng vào lỗi AI hay mắc + gotcha Nx
2. `kibana/AGENTS.md` — Chuẩn Enterprise: boundary plugin, scoped check, naming, Zod/DoS
3. `grafana/AGENTS.md` — Directory-scoped AGENTS.md + Human Review Gates
4. `posthog/.cursor/rules/react-typescript.mdc` — Glob-scoped React + Kea rule, cấm useState/useEffect bừa bãi
5. `cal.com/agents/rules/architecture-feature-boundaries.md` — Rule chuyên sâu về ranh giới feature trong monorepo
6. `cal.com/agents/rules/quality-avoid-barrel-imports.md` — Phân tích rõ vì sao tránh barrel imports (index.ts) ở quy mô lớn
7. `appsmith/.cursor/rules/agent-behavior.mdc` — Quy trình Plan + Self-improvement loop (.cursor/lessons.md)
8. `appsmith/.cursor/rules/quality/react-hook-best-practices.mdc` — Checklist thực chiến cho React hooks & re-render
9. `gutenberg/.agents/skills/design-system-ui-composition/SKILL.md` — Skill chuẩn cho Design System composition & API component
10. `plane/.claude/skills/react-doctor/SKILL.md` — Skill chẩn đoán & rà soát sức khỏe codebase React

---

## 3. Chi tiết Nhóm 1 — Entry Agents (`AGENTS.md`, `CLAUDE.md`, `copilot-instructions.md`, `.cursorrules`)

### AFFiNE (1)
- `packages/frontend/apps/ios/AGENTS.md`

### appsmith (2)
- `app/server/AGENTS.md`
- `deploy/helm/AGENTS.md`

### backstage (5)
- `.claude/CLAUDE.md` -> `../AGENTS.md`
- `.github/copilot-instructions.md`
- `AGENTS.md`
- `plugins/catalog-backend/AGENTS.md`
- `plugins/catalog-backend/CLAUDE.md`

### bulletproof-react (1)
- `AGENTS.md`

### cal.com (7)
- `.opencode/skill/vercel-react-best-practices/AGENTS.md`
- `AGENTS.md`
- `CLAUDE.md` -> `AGENTS.md`
- `agents/skills/vercel-react-best-practices/AGENTS.md`
- `specs/_templates/AGENTS.md`
- `specs/_templates/CLAUDE.md` -> `AGENTS.md`
- `specs/cancellation-reason-requirement/CLAUDE.md`

### dub (1)
- `packages/hubspot-app/CLAUDE.md`

### excalidraw (3)
- `.github/copilot-instructions.md`
- `AGENTS.md`
- `CLAUDE.md`

### grafana (18)
- `.github/AGENTS.md`
- `AGENTS.md`
- `CLAUDE.md`
- `docs/AGENTS.md`
- `e2e-playwright/alerting-suite/AGENTS.md`
- `e2e-playwright/dashboard-new-layouts/AGENTS.md`
- `e2e-playwright/plugin-e2e/plugin-e2e-api-tests/AGENTS.md`
- `packages/grafana-ui/AGENTS.md`
- `pkg/operators/AGENTS.md`
- `pkg/router/AGENTS.md`
- `pkg/storage/unified/AGENTS.md`
- `public/app/core/journeys/AGENTS.md`
- `public/app/features/AGENTS.md`
- `public/app/features/alerting/unified/AGENTS.md`
- `public/app/features/dashboard-scene/AGENTS.md`
- `public/app/features/expressions/components/SqlExpressions/SqlEditor/AGENTS.md`
- `public/app/plugins/panel/AGENTS.md`
- `public/app/plugins/panel/stat/v2/AGENTS.md`

### gutenberg (11)
- `.github/copilot-instructions.md`
- `AGENTS.md`
- `CLAUDE.md`
- `packages/components/AGENTS.md`
- `packages/components/CLAUDE.md`
- `packages/theme/AGENTS.md`
- `packages/theme/CLAUDE.md`
- `packages/theme/tokens/AGENTS.md`
- `packages/theme/tokens/CLAUDE.md`
- `packages/ui/AGENTS.md`
- `packages/ui/CLAUDE.md`

### kibana (33)
- **Phân bố theo thư mục gốc:** `(root)/`: 1, `.claude/`: 1, `src/`: 10, `x-pack/`: 21
- `.claude/CLAUDE.md` -> `../AGENTS.md`
- `AGENTS.md`
- *...và 31 directory-scoped `AGENTS.md`/`CLAUDE.md` con theo từng module/product.*

### mantine (2)
- `AGENTS.md`
- `CLAUDE.md`

### plane (2)
- `AGENTS.md`
- `packages/tailwind-config/AGENTS.md`

### posthog (157)
- **Phân bố theo thư mục gốc:** `(root)/`: 3, `common/`: 2, `ee/`: 2, `frontend/`: 10, `hog/`: 2, `packages/`: 12, `posthog/`: 20, `products/`: 92, `proto/`: 2, `rust/`: 8, `services/`: 2, `tools/`: 2
- `.cursorrules`
- `AGENTS.md`
- `CLAUDE.md` -> `AGENTS.md`
- `common/AGENTS.md`
- `common/CLAUDE.md` -> `AGENTS.md`
- `ee/AGENTS.md`
- `ee/CLAUDE.md` -> `AGENTS.md`
- `hog/AGENTS.md`
- `hog/CLAUDE.md` -> `AGENTS.md`
- `packages/quill/AGENTS.md`
- `packages/quill/CLAUDE.md` -> `AGENTS.md`
- `packages/quill/packages/blocks/AGENTS.md`
- `packages/quill/packages/blocks/CLAUDE.md` -> `AGENTS.md`
- `packages/quill/packages/charts/AGENTS.md`
- `packages/quill/packages/charts/CLAUDE.md` -> `AGENTS.md`
- *...và 142 directory-scoped `AGENTS.md`/`CLAUDE.md` con theo từng module/product.*

### twenty (17)
- `AGENTS.md` -> `CLAUDE.md`
- `CLAUDE.md`
- `packages/twenty-agent-skills/AGENTS.md`
- `packages/twenty-apps/examples/postcard/CLAUDE.md`
- `packages/twenty-apps/public/call-recorder/AGENTS.md`
- `packages/twenty-apps/public/call-recorder/CLAUDE.md`
- `packages/twenty-apps/public/companion/AGENTS.md`
- `packages/twenty-apps/public/companion/CLAUDE.md`
- `packages/twenty-apps/public/fathom/AGENTS.md`
- `packages/twenty-apps/public/fathom/CLAUDE.md`
- `packages/twenty-apps/public/granola/AGENTS.md`
- `packages/twenty-apps/public/granola/CLAUDE.md`
- `packages/twenty-apps/public/last-contact/AGENTS.md`
- `packages/twenty-apps/public/last-contact/CLAUDE.md`
- `packages/twenty-apps/public/linkedin/CLAUDE.md`
- `packages/twenty-apps/public/whatsapp/CLAUDE.md`
- `packages/twenty-cli/app-template/example/files/AGENTS.md`

### ui (6)
- `apps/v4/AGENTS.md`
- `apps/v4/CLAUDE.md`
- `templates/next-app/AGENTS.md`
- `templates/next-app/CLAUDE.md`
- `templates/next-monorepo/AGENTS.md`
- `templates/next-monorepo/CLAUDE.md`

---

## 4. Chi tiết Nhóm 2 — Scoped Rules (`.mdc`, `.instructions.md`, `cal.com/agents/rules/*.md`)

### appsmith (14)
- `.cursor/rules/agent-behavior.mdc`
- `.cursor/rules/backend.mdc`
- `.cursor/rules/commit/semantic-pr-validator.mdc`
- `.cursor/rules/frontend.mdc`
- `.cursor/rules/index.mdc`
- `.cursor/rules/infra.mdc`
- `.cursor/rules/playwright.mdc`
- `.cursor/rules/quality/performance-optimizer.mdc`
- `.cursor/rules/quality/react-hook-best-practices.mdc`
- `.cursor/rules/regen-helm-schema.mdc`
- `.cursor/rules/testing/test-generator.mdc`
- `.cursor/rules/verification/bug-fix-verifier.mdc`
- `.cursor/rules/verification/feature-verifier.mdc`
- `.cursor/rules/verification/workflow-validator.mdc`

### cal.com (45)
- `agents/rules/README.md`
- `agents/rules/_sections.md`
- `agents/rules/_template.md`
- `agents/rules/api-no-breaking-changes.md`
- `agents/rules/api-thin-controllers.md`
- `agents/rules/architecture-circular-dependencies.md`
- `agents/rules/architecture-feature-boundaries.md`
- `agents/rules/architecture-features-modules.md`
- `agents/rules/architecture-page-level-auth.md`
- `agents/rules/architecture-vertical-slices.md`
- `agents/rules/ci-check-failures.md`
- `agents/rules/ci-git-workflow.md`
- `agents/rules/ci-type-check-first.md`
- `agents/rules/culture-accountability.md`
- `agents/rules/culture-leverage-ai.md`
- `agents/rules/data-dto-boundaries.md`
- `agents/rules/data-prefer-select-over-include.md`
- `agents/rules/data-prisma-feature-flags.md`
- `agents/rules/data-prisma-migrations.md`
- `agents/rules/data-repository-methods.md`
- `agents/rules/data-repository-pattern.md`
- `agents/rules/patterns-app-store.md`
- `agents/rules/patterns-dependency-injection.md`
- `agents/rules/patterns-factory-pattern.md`
- `agents/rules/patterns-trigger-dev.md`
- `agents/rules/performance-avoid-quadratic.md`
- `agents/rules/performance-dayjs-usage.md`
- `agents/rules/performance-scheduling-complexity.md`
- `agents/rules/quality-avoid-barrel-imports.md`
- `agents/rules/quality-code-comments.md`
- `agents/rules/quality-code-review.md`
- `agents/rules/quality-error-handling.md`
- `agents/rules/quality-imports.md`
- `agents/rules/quality-no-followup-prs.md`
- `agents/rules/quality-pr-creation.md`
- `agents/rules/quality-review-checklist.md`
- `agents/rules/quality-simplicity.md`
- `agents/rules/quality-thorough-code-review.md`
- `agents/rules/reference-file-locations.md`
- `agents/rules/reference-local-dev.md`
- `agents/rules/testing-coverage-requirements.md`
- `agents/rules/testing-incremental.md`
- `agents/rules/testing-mocking.md`
- `agents/rules/testing-playwright.md`
- `agents/rules/testing-timezone.md`

### gutenberg (1)
- `.github/instructions/lint-suppressions.instructions.md`

### plane (2)
- `.github/instructions/bash.instructions.md`
- `.github/instructions/typescript.instructions.md`

### posthog (3)
- `.cursor/rules/django-python.mdc`
- `.cursor/rules/react-typescript.mdc`
- `.cursor/rules/rust.mdc`

---

## 5. Chi tiết Nhóm 3 — Skills (`SKILL.md`)

### appsmith (3)
- `.agents/skills/diagnose-pw-failure/SKILL.md`
- `.agents/skills/fix-pw-spec/SKILL.md`
- `.agents/skills/write-and-verify-pw-test/SKILL.md`

### backstage (9)
- `.agents/skills/add-connection-type/SKILL.md`
- `.agents/skills/backend-plugin-development/SKILL.md`
- `.agents/skills/backstage-release-notes/SKILL.md`
- `.agents/skills/catalog-db-performance/SKILL.md`
- `.agents/skills/frontend-plugin-development/SKILL.md`
- `.agents/skills/mui-to-bui-migration/SKILL.md`
- `.agents/skills/new-frontend-system-migration/SKILL.md`
- `.agents/skills/onboard-to-openapi-server/SKILL.md`
- `.agents/skills/plugin-analytics-instrumentation/SKILL.md`

### cal.com (5)
- `.opencode/skill/vercel-react-best-practices/SKILL.md`
- `.opencode/skill/web-design-guidelines/SKILL.md`
- `agents/skills/calcom-api/SKILL.md`
- `agents/skills/vercel-react-best-practices/SKILL.md`
- `agents/skills/web-design-guidelines/SKILL.md`

### dub (2)
- `.agents/skills/jobs-define-job/SKILL.md`
- `.agents/skills/playwright-api-tests/SKILL.md`

### grafana (3)
- `.claude/skills/add-e2e-selectors/SKILL.md`
- `.claude/skills/frontend-testing-strategy/SKILL.md`
- `.claude/skills/panel-testing-strategy/SKILL.md`

### gutenberg (9)
- `.agents/skills/browse/SKILL.md`
- `.agents/skills/defensive-data-design/SKILL.md`
- `.agents/skills/design-system-code-review/SKILL.md`
- `.agents/skills/design-system-contribution/SKILL.md`
- `.agents/skills/design-system-ui-composition/SKILL.md`
- `.agents/skills/design-system-ui-review/SKILL.md`
- `.agents/skills/package-runtime-compatibility/SKILL.md`
- `.agents/skills/security/SKILL.md`
- `.agents/skills/testing/SKILL.md`

### kibana (77)
- `.agents/skills/` (**39** skills): `accessibility`, `agent-builder-tool-review`, `api-authz`, `appex-pr`, `branch-readiness-checks`, `codeql`, `cypress-to-scout-migration`, `debug-oas` (+31)
- `.github/skills/` (**1** skills): `agent-builder-tool-review`
- `src/platform/` (**12** skills): `activate-connector`, `build-connector`, `create-connector`, `review-connector`, `update-connector`, `catalog-ecommerce`, `elasticsearch-onboarding`, `elasticsearch-tutorial` (+4)
- `x-pack/platform/` (**10** skills): `chat-with-agent`, `create-agent`, `test-skill`, `fleet-flaky-test-doctor`, `lens-scout-migrate-ftr`, `workflows-custom-steps`, `workflows-custom-triggers`, `workflows-managed-workflows` (+2)
- `x-pack/solutions/` (**15** skills): `nightshift-local-dev`, `entity-store`, `bug-fix`, `bug-fixer`, `bug-reproduce`, `bug-validator`, `exploratory-tester`, `file-bug` (+7)

### plane (5)
- `.claude/skills/branch-name/SKILL.md`
- `.claude/skills/create-pull-request/SKILL.md`
- `.claude/skills/react-doctor/SKILL.md`
- `.claude/skills/release-notes/SKILL.md`
- `.claude/skills/translate/SKILL.md`

### posthog (332)
- `.agents/skills/` (**125** skills): `adding-activity-logging`, `adding-api-scopes`, `adding-dashboard-v2-custom-content`, `adding-dashboard-v2-panel-types`, `adding-inbound-webhooks`, `adding-inbox-sources`, `adding-ingestion-warnings`, `adding-mcp-store-servers` (+117)
- `packages/agent/` (**4** skills): `claude`, `mcp-servers`, `dynamic-workflows`, `subagent-orchestration`
- `products/access_control/` (**1** skills): `checking-member-access`
- `products/aeo/` (**3** skills): `scout`, `analyzing-ai-citations`, `setting-up-ai-visibility`
- `products/ai_observability/` (**10** skills): `analyzing-expensive-users`, `analyzing-offline-evaluations`, `creating-online-evaluations`, `exploring-ai-failures`, `exploring-llm-clusters`, `exploring-llm-costs`, `exploring-llm-evaluations`, `exploring-llm-traces` (+2)
- `products/alerts/` (**1** skills): `authoring-insight-alerts`
- `products/autoresearch/` (**1** skills): `working-with-autoresearch`
- `products/batch_exports/` (**1** skills): `downloading-batch-export-files`
- `products/billing/` (**1** skills): `understanding-billing-usage`
- `products/canvas/` (**6** skills): `building-canvases`, `building-html-canvases`, `building-react-quill-canvases`, `composing-grid-canvases`, `querying-canvas-data`, `validating-and-publishing-canvases`
- `products/context_layer/` (**3** skills): `context-layer-consolidation`, `context-layer-dreaming`, `context-layer-health-check`
- `products/customer_analytics/` (**2** skills): `adding-warehouse-person-properties`, `setting-up-warehouse-properties`
- `products/dashboards/` (**1** skills): `building-a-dashboard`
- `products/data_catalog/` (**1** skills): `setting-up-data-catalog`
- `products/data_modeling/` (**6** skills): `modeling-activation-metrics`, `modeling-conversion-metrics`, `modeling-dimension-tables`, `modeling-product-usage-metrics`, `modeling-revenue-metrics`, `modeling-warehouse-foundations`
- `products/data_quality/` (**2** skills): `authoring-data-quality-checks`, `debugging-failed-data-quality-checks`
- `products/data_warehouse/` (**1** skills): `auditing-warehouse-view-health`
- `products/desktop/` (**3** skills): `quill-code`, `storybook-stories`, `test-electron-app`
- `products/endpoints/` (**7** skills): `auditing-endpoints`, `consuming-endpoints-from-client-code`, `copying-endpoints-across-projects`, `creating-an-endpoint`, `diagnosing-endpoint-performance`, `exploring-endpoint-execution-logs`, `managing-endpoint-versions`
- `products/engineering_analytics/` (**3** skills): `diagnosing-ci-and-merge-bottlenecks`, `investigating-ci-failures`, `turning-engineering-analytics-into-insights`
- `products/error_tracking/` (**7** skills): `authoring-error-tracking-alerts`, `diagnosing-stacktrace-symbolication`, `grouping-noisy-errors`, `investigating-error-issue`, `linking-errors-to-traces`, `suppressing-noisy-errors`, `triaging-error-issues`
- `products/experiments/` (**10** skills): `analyzing-experiment-session-replays`, `configuring-experiment-analytics`, `configuring-experiment-rollout`, `creating-experiments`, `debugging-experiments`, `diagnosing-experiment-health`, `finding-experiments`, `managing-experiment-lifecycle` (+2)
- `products/feature_flags/` (**3** skills): `cleaning-up-stale-feature-flags`, `copying-flags-across-projects`, `finding-deleted-feature-flags`
- `products/growth/` (**1** skills): `diagnosing-sdk-health`
- `products/ingestion/` (**1** skills): `resolving-ingestion-warnings`
- `products/logs/` (**2** skills): `authoring-log-alerts`, `investigating-logs`
- `products/mcp_analytics/` (**5** skills): `exploring-mcp-intent-clusters`, `exploring-mcp-sessions`, `exploring-mcp-tool-original-user-motive`, `exploring-mcp-tool-quality`, `exploring-mcp-tool-usage`
- `products/messaging/` (**1** skills): `sending-transactional-emails`
- `products/metrics/` (**1** skills): `investigating-metric-anomalies`
- `products/notebooks/` (**1** skills): `building-notebook-apps`
- `products/posthog_ai/` (**4** skills): `auditing-experiments-flags`, `checking-deploy-timing`, `querying-posthog-data`, `writing-simplified-technical-english`
- `products/product_analytics/` (**6** skills): `analyzing-funnel-correlation`, `choosing-trend-or-slope-view`, `creating-box-plot-insights`, `exploring-autocapture-events`, `formatting-insight-axes`, `investigate-metric`
- `products/reminders/` (**1** skills): `managing-reminders`
- `products/replay/` (**6** skills): `diagnosing-missing-recordings`, `diagnosing-replay-capture-gaps`, `diagnosing-replay-rendering`, `finding-replay-for-issue`, `finding-sessions-to-watch`, `investigating-replay`
- `products/replay_vision/` (**3** skills): `creating-replay-vision-scanners`, `designing-replay-vision-scanners`, `exploring-replay-vision-observations`
- `products/review_hog/` (**9** skills): `review-hog-authoring`, `review-hog-blind-spots-general`, `review-hog-perspective-contracts-security`, `review-hog-perspective-logic-correctness`, `review-hog-perspective-performance-reliability`, `review-hog-resolution-criteria-gaps`, `review-hog-resolution-criteria-small`, `review-hog-resolution-criteria` (+1)
- `products/signals/` (**43** skills): `authoring-scouts`, `exploring-scouts`, `inbox-exploration`, `managing-self-driving-spend`, `prioritizing-my-inbox`, `signals-scout-ai-observability`, `signals-scout-anomaly-detection`, `signals-scout-apm` (+35)
- `products/skills/` (**2** skills): `skills-store`, `working-with-skills`
- `products/slack_app/` (**1** skills): `transcribing-slack-audio`
- `products/streamlit_apps/` (**2** skills): `managing-streamlit-apps`, `writing-streamlit-apps`
- `products/subscriptions/` (**2** skills): `creating-ai-subscription`, `managing-subscriptions`
- `products/surveys/` (**4** skills): `creating-surveys`, `debugging-surveys`, `implementing-api-surveys`, `supporting-survey-tickets`
- `products/tasks/` (**3** skills): `analyzing-task-runs`, `building-loops`, `working-with-task-comments`
- `products/tracing/` (**1** skills): `exploring-apm-traces`
- `products/visual_review/` (**1** skills): `triaging-visual-review-runs`
- `products/warehouse_sources/` (**8** skills): `auditing-warehouse-source-health`, `diagnosing-failed-warehouse-syncs`, `migrating-from-fivetran`, `setting-up-a-custom-rest-source`, `setting-up-a-data-warehouse-source`, `suggesting-data-imports`, `syncing-migrated-self-managed-tables`, `tuning-incremental-sync-config`
- `products/warehouse_suggestions/` (**1** skills): `reviewing-warehouse-suggestions`
- `products/web_analytics/` (**6** skills): `assessing-heatmaps`, `exploring-live-traffic`, `filtering-bot-traffic`, `investigating-web-vitals`, `managing-path-cleaning-rules`, `suggesting-path-cleaning-rules`
- `products/wizard/` (**2** skills): `installing-posthog-from-chat`, `installing-posthog-in-a-codebase`
- `products/workflows/` (**8** skills): `building-workflows`, `designing-email-templates`, `importing-push-tokens`, `measuring-email-performance`, `migrating-from-customer-io`, `migrating-from-email-providers`, `setting-up-an-email-domain`, `setting-up-supabase-auth-emails`
- `tools/query-performance-ai/` (**1** skills): `clickhouse-autoresearch-campaign`
- `tools/traffic-sim/` (**4** skills): `check-posthog-loading`, `simulate-new-user`, `simulate-returning-user`, `verify-posthog-instrumentation`

### twenty (14)
- `.claude/skills/qa-scout/SKILL.md`
- `.claude/skills/syncable-entity-builder-and-validation/SKILL.md`
- `.claude/skills/syncable-entity-cache-and-transform/SKILL.md`
- `.claude/skills/syncable-entity-integration/SKILL.md`
- `.claude/skills/syncable-entity-runner-and-actions/SKILL.md`
- `.claude/skills/syncable-entity-testing/SKILL.md`
- `.claude/skills/syncable-entity-types-and-constants/SKILL.md`
- `.claude/skills/ui-design/SKILL.md`
- `packages/twenty-agent-skills/skills/create-app/SKILL.md`
- `packages/twenty-agent-skills/skills/develop-app/SKILL.md`
- `packages/twenty-agent-skills/skills/manage-app/SKILL.md`
- `packages/twenty-agent-skills/skills/publish-app/SKILL.md`
- `packages/twenty-agent-skills/skills/use-twenty-mcp/SKILL.md`
- `packages/twenty-claude-skills/skills/twenty-record-presentation/SKILL.md`

### ui (2)
- `skills/migrate-radix-to-base/SKILL.md`
- `skills/shadcn/SKILL.md`

---

## 6. Chi tiết Nhóm 4 & 5 — Subagents & Hooks

### Subagents / Personas
- **[kibana]** `.claude/agents/backport-branch-worker.md`
- **[posthog]** `.claude/agents/access-control.md`
- **[posthog]** `.claude/agents/activity-log-expert.md`
- **[posthog]** `.claude/agents/code-reviewer.md`
- **[posthog]** `.claude/agents/ingestion/pipeline-composition-doctor.md`
- **[posthog]** `.claude/agents/ingestion/pipeline-result-doctor.md`
- **[posthog]** `.claude/agents/ingestion/pipeline-step-doctor.md`
- **[posthog]** `.claude/agents/ingestion/pipeline-testing-doctor.md`
- **[posthog]** `.claude/agents/prompt-engineer.md`
- **[posthog]** `.claude/agents/resource-duplication.md`
- **[posthog]** `.claude/agents/systematic-debugger.md`
- **[posthog]** `.claude/agents/test-writer.md`

### Deterministic Hooks & Setup Scripts
- **[kibana]** `.agents/hooks/guard-skill-boundaries.mjs`
- **[kibana]** `.agents/hooks/guard-skill-boundaries.test.mjs`
- **[kibana]** `.agents/hooks/strip-review-event.mjs`
- **[kibana]** `.claude/hooks/strip-review-event.mjs`
- **[kibana]** `.claude/hooks/warn-github-mcp.mjs`
- **[kibana]** `.cursor/hooks/guard-skill-boundaries.mjs`
- **[kibana]** `.cursor/hooks/strip-review-event.mjs`
- **[posthog]** `.claude/hooks/install-tool-versions.sh`
- **[posthog]** `.claude/hooks/setup-cloud.sh`
- **[posthog]** `.claude/hooks/setup-code-signing.sh`
- **[posthog]** `.claude/hooks/setup-flox.sh`

---

## 7. Chi tiết Nhóm 6 — Tài liệu Kiến trúc, Design & Lessons

- **AFFiNE**: `docs/CONTRIBUTING.md`
- **appsmith**: `.cursor/lessons.md`, `CONTRIBUTING.md`
- **backstage**: `CONTRIBUTING.md`
- **cal.com**: `CONTRIBUTING.md`, `agents/commands.md`, `agents/knowledge-base.md`, `packages/app-store/CONTRIBUTING.md`
- **excalidraw**: `CONTRIBUTING.md`
- **grafana**: `CONTRIBUTING.md`, `packages/grafana-o11y-ds-frontend/CONTRIBUTING.md`, `packages/grafana-sql/CONTRIBUTING.md`
- **gutenberg**: `CONTRIBUTING.md`, `packages/components/CONTRIBUTING.md`, `packages/style-engine/CONTRIBUTING.md`, `packages/ui/CONTRIBUTING.md`
- **kibana**: `.agents/skills/pr-babysit/references/ci.md`, `CONTRIBUTING.md`
- **mantine**: `CONTRIBUTING.md`
- **plane**: `CONTRIBUTING.md`
- **posthog**: `.agents/agent-automation.md`, `.agents/architecture.md`, `.agents/ci.md`, `.agents/code-style.md`, `.agents/skills/adding-product-alerting/references/architecture.md`, `.agents/skills/manage-dashboard-widgets/references/architecture.md`, `.agents/skills/modifying-taxonomic-filter/references/architecture.md`, `CONTRIBUTING.md`, `cli/CONTRIBUTING.md`, `common/hogql_parser/CONTRIBUTING.md`, `products/aeo/ARCHITECTURE.md`, `products/dashboards/CONTRIBUTING.md`, `products/desktop/CONTRIBUTING.md`, `products/product_tours/ARCHITECTURE.md`, `products/review_hog/ARCHITECTURE.md`, `products/signals/ARCHITECTURE.md`, `products/workflows/CONTRIBUTING.md`, `rust/kafka-assigner/ARCHITECTURE.md`, `rust/pgcollector/DESIGN.md`, `services/mcp/ARCHITECTURE.md`, `services/mcp/CONTRIBUTING.md`
- **twenty**: `.github/CONTRIBUTING.md`, `DESIGN.md`, `packages/twenty-agent-skills/CONTRIBUTING.md`, `packages/twenty-cli/CONTRIBUTING.md`
- **ui**: `CONTRIBUTING.md`
