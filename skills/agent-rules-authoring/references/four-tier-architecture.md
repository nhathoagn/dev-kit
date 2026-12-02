# Nghiên cứu Hệ thống File Agent, Rules, Skills & Hooks trong 15 Repo ReactJS

Tài liệu phân tích cách các đội ngũ open-source hàng đầu thiết kế ngữ cảnh và "luật chơi" cho AI coding agents (`AGENTS.md`, `CLAUDE.md`, `.cursor/rules/`, `.github/instructions/`, `.agents/skills/`, `.claude/hooks/`).

---

## 1. Kiến trúc 4 tầng của hệ thống Agent & Rule hiện đại

```mermaid
flowchart TD
  T1["Tầng 1: Root Always-On (50–250 dòng)\nAGENTS.md / CLAUDE.md (symlink tránh lặp)"] --> T2["Tầng 2: Scoped Rules (Nạp theo ngữ cảnh)\nDirectory AGENTS.md, .cursor/rules/*.mdc, .github/instructions/*.md"]
  T2 --> T3["Tầng 3: On-Demand Skills & Subagents\n.agents/skills/*/SKILL.md, .claude/agents/*.md"]
  T3 --> T4["Tầng 4: Deterministic Hooks & Feedback Loop\n.claude/hooks/*.mjs, .cursor/lessons.md, DevEx feedback"]
```

- **Tầng 1 (Always-On):** Luôn nạp vào mọi phiên chat, chỉ giữ **House rules, Commands chuẩn, Gotchas**. Các repo làm tốt (`twenty` 62 dòng, `kibana` 107 dòng, `grafana` 188 dòng) cực kỳ cô đọng; dùng symlink (`cal.com`: `CLAUDE.md -> AGENTS.md`, `posthog`: `CLAUDE.md -> AGENTS.md`, `twenty`: `AGENTS.md -> CLAUDE.md`) để chỉ duy trì 1 nguồn sự thật.
- **Tầng 2 (Scoped Rules):** Chỉ kích hoạt khi agent chạm đúng thư mục hoặc đuôi file:
  - *Directory-scoped:* `grafana` đặt `AGENTS.md` riêng trong `public/app/features/alerting/unified/`, `packages/grafana-ui/`, `docs/`.
  - *Glob-scoped:* `posthog` dùng `.cursor/rules/react-typescript.mdc` (`globs: frontend/**/*.ts,frontend/**/*.tsx,...`); `plane` dùng `.github/instructions/typescript.instructions.md` (`applyTo: "**/*.{ts,tsx,mts,cts}"`).
- **Tầng 3 (On-Demand Skills & Domain Subagents):** Đưa hướng dẫn tác vụ chuyên sâu ra ngoài để không làm phình context:
  - `posthog` có tới 293 files trong `.agents/` + 32 files `.claude/agents/` (chuyên gia từng domain như `code-reviewer.md`, `access-control.md`, `pipeline-*-doctor.md`).
  - `kibana` có 111 files trong `.agents/skills/` (như `accessibility/SKILL.md` kèm references từng component).
  - `twenty` đóng gói skill thành package riêng (`packages/twenty-agent-skills/` và `packages/twenty-claude-skills/`).
- **Tầng 4 (Deterministic Hooks & Feedback Loop):**
  - `kibana` viết hook JS (`.claude/hooks/*.mjs`, `.cursor/hooks/*.mjs`) như `guard-skill-boundaries.mjs` (kèm unit test!) để kiểm soát bằng code thay vì chỉ dặn bằng chữ.
  - `appsmith` áp dụng Self-Improvement Loop (`.cursor/lessons.md`): mỗi lần user sửa sai, agent tự ghi lại pattern vào `lessons.md` để đọc lại đầu phiên sau.

---

## 2. Bảng thống kê toàn cảnh 15 repo

| Repo | Root File & Symlink | Scoped Rules / Instructions | Skills & Subagents | Hooks / Lessons / Điểm đặc biệt |
| :--- | :--- | :--- | :--- | :--- |
| **twenty** | `CLAUDE.md` (62L), `AGENTS.md -> CLAUDE.md` | — | `.claude/skills/` (9 files), `packages/twenty-agent-skills/` (58 files), `packages/twenty-claude-skills/` (3 files) | Rule ngắn gọn bậc nhất; liệt kê thẳng lỗi AI hay gặp nhất + gotcha cache Nx |
| **posthog** | `AGENTS.md` (271L), `CLAUDE.md -> AGENTS.md`, `.cursorrules` (24L) | `.cursor/rules/` (`react-typescript.mdc`, `django-python.mdc`, `rust.mdc`) | `.agents/` (293 files, có `owners.yaml`, `architecture.md`), `.claude/agents/` (32 files) | Hệ thống agent/skill đồ sộ nhất trong 15 repo |
| **kibana** | `AGENTS.md` (107L), `.claude/CLAUDE.md` | — | `.agents/skills/` (111 files), `.claude/agents/` | `.claude/hooks/` & `.cursor/hooks/` (`guard-skill-boundaries.mjs`), lệnh `scripts/devex_feedback.sh` |
| **grafana** | `AGENTS.md` (188L), `CLAUDE.md` (1L) | Directory-scoped `AGENTS.md` (`grafana-ui/`, `alerting/unified/`, `docs/`) | `.claude/skills/` (`add-e2e-selectors`, `frontend-testing-strategy`, `panel-testing-strategy`) | Mục `Human Review Gates`: cấm tự ý `git push` khi chưa có xác nhận |
| **appsmith** | — | `.cursor/rules/` (17 files: `agent-behavior.mdc`, `backend.mdc`, `semantic-pr-validator.mdc`...) | `.agents/skills/` (4 files về Playwright E2E) | `.cursor/lessons.md` + chuẩn ngôn ngữ ISO 24495-1 trong `agent-behavior.mdc` |
| **plane** | `AGENTS.md` (59L) | `.github/instructions/` (`typescript.instructions.md`, `bash.instructions.md`) | `.claude/skills/` (5 files: `react-doctor`, `create-pull-request`, `branch-name`...) | Hướng dẫn chi tiết tính năng TypeScript 5.0–5.8 & `erasableSyntaxOnly` |
| **gutenberg** | `AGENTS.md` (105L), `CLAUDE.md` (1L), `.github/copilot-instructions.md` (29L) | `.github/instructions/lint-suppressions.instructions.md` | `.agents/skills/` (12 files về design system, defensive data design, browse) | Bộ skill chuyên sâu cho Design System review & UI composition |
| **backstage** | `AGENTS.md` (79L), `.claude/CLAUDE.md`, `.github/copilot-instructions.md` (46L) | — | `.agents/skills/` (23 files: `backend-plugin-development`, `catalog-db-performance`...) | Tổ chức skill kèm `references/` cho từng domain |
| **cal.com** | `AGENTS.md` (244L), `CLAUDE.md -> AGENTS.md` | `agents/` (5 items) | `.claude/settings.json` | Symlink `CLAUDE.md -> AGENTS.md` |
| **bulletproof-react** | `AGENTS.md` (289L) | — | — | Viết như bản thiết kế mẫu toàn bộ kiến trúc feature-based |
| **mantine** | `AGENTS.md` (52L), `CLAUDE.md` (85L) | — | `.claude/settings.json` | Ngắn gọn, tập trung command & component conventions |
| **excalidraw** | `AGENTS.md` (20L), `CLAUDE.md` (35L), `.github/copilot-instructions.md` (45L) | — | — | Tối giản cho repo nhỏ hơn |
| **dub** | — | — | `.agents/skills/` (`jobs-define-job`, `playwright-api-tests`) | Chỉ viết skill cho các workflow dễ sai |
| **ui (shadcn)** | — | — | `.claude/` (`launch.json`, `settings.local.json`), `.cursor-plugin/plugin.json` | Chủ yếu config IDE plugin |
| **AFFiNE** | *(không có)* | — | — | Dựa vào `docs/CONTRIBUTING.md` & `.oxlintrc.json` ép trực tiếp bằng tool |

---

## 3. Top 7 "House Rules" đắt giá nhất để trị lỗi AI hay mắc

1. **Cấm tự chế lại helper/component có sẵn:**
   - `twenty/CLAUDE.md` ghi thẳng: *"Reimplementing an existing util is the most common AI-authored defect here"* và chỉ đích danh `twenty-shared/utils`, `@sniptt/guards`, `twenty-ui/icon` (cấm import thẳng `@tabler/icons-react`).
   - `kibana/AGENTS.md`: Ưu tiên `@kbn/ui-*` hơn `@elastic/eui`; cấm đụng DOM/class nội bộ hoặc dùng `!important`.
2. **Kiểm soát chặt `useEffect` và `useState`:**
   - `twenty/CLAUDE.md`: Ưu tiên event handlers thay cho `useEffect` để cập nhật state.
   - `posthog/.cursor/rules/react-typescript.mdc`: *"Don't use `useState` or `useEffect` to store local state. It's false convenience."* — ép đưa vào Kea `*logic.ts` (trừ UI primitives nhỏ trong `lib/`).
3. **Cấm comment rác & cấm lách lỗi bằng directive:**
   - `twenty/CLAUDE.md`: Chỉ dùng `//`, cấm JSDoc block dài, trần tối đa **5 dòng**, chỉ giải thích **WHY** chứ không tường thuật **WHAT**.
   - `kibana/AGENTS.md`: Cấm `@ts-ignore`, `@ts-expect-error`, `eslint-disable` / `oxlint-disable`; phải sửa tận gốc.
   - `grafana/AGENTS.md`: Cấm dán link Slack/GitHub/Jira vào code comment.
4. **Cảnh báo file auto-generated & lỗi sai do cache:**
   - `posthog`: Cấm agent sửa file `*logicType.ts` và dặn chờ `kea-typegen` chạy xong trước khi sửa lỗi TypeScript.
   - `twenty`: Cảnh báo `nx typecheck` có thể trả pass giả do cache -> chạy `npx tsgo -p tsconfig.json --noEmit` để verify thật; cấm commit `locales/*.po` khi không làm task i18n.
5. **Chống chạy lệnh toàn repo (tránh treo/tốn thời gian):**
   - `kibana/AGENTS.md`: Luôn truyền `--project` khi chạy `scripts/type_check`, và chỉ truyền các file vừa đổi cho `scripts/lint` / `scripts/oxfmt` (vì không truyền path sẽ quét cả repo khổng lồ).
6. **Khóa chặt Naming, Exports & TypeScript idioms:**
   - `twenty` & `posthog`: **Named exports only** (tránh default export), Functional components only, `Props` suffix (`DashboardMenuProps`), tránh viết tắt (`fieldMetadata`, không `fm`), tránh tên file chung chung `index.ts` / `styles.css` (`posthog`).
   - `kibana`: Tên file mới phải dùng `snake_case`, dùng `import type`, `readonly` / `as const`, luôn bound độ dài string/array ở HTTP schema (`maxLength`/`maxSize`) để chống DoS.
   - `plane`: Ưu tiên `satisfies`, `const` type parameters, `NoInfer<T>`, `verbatimModuleSyntax`, `using`, tránh `enum` nếu bật `erasableSyntaxOnly`.
7. **Human Review Gates & Vòng lặp tự học:**
   - `grafana/AGENTS.md`: Tách riêng PR frontend/backend; bắt buộc dừng chờ con người duyệt trước khi `git push`.
   - `appsmith/.cursor/rules/agent-behavior.mdc`: Mọi task >= 3 bước đều phải lập plan trước, và ghi lại sai sót vào `.cursor/lessons.md`.

---

## 4. Template `AGENTS.md` chuẩn (khoảng 45 dòng) để copy dùng ngay

```markdown
# AGENTS.md

## Architecture & Boundaries
- Feature-based layout: `src/app/` -> `src/features/<domain>/` -> `src/components/`, `src/lib/`, `src/utils/`.
- Never cross-import directly between features; compose shared flows in `src/app/`.
- Never edit generated files (`*.gen.ts`, `locales/generated/*`).

## House Rules (TypeScript & React)
- Functional components and named exports only (except route files if required by router).
- Use `type` over `interface`, union literals over `enum`, `import type` for type-only imports; never use `any`, `@ts-ignore`, or `eslint-disable`.
- Prefer event handlers or derived values over `useEffect` for state updates.
- Reuse helpers in `src/utils/` and UI primitives in `src/components/ui/` before creating new ones.
- Comment only non-obvious WHY (max 5 lines, `//` style); never narrate WHAT.

## Commands (run scoped checks after edits)
- Typecheck: `pnpm typecheck`
- Lint & format: `pnpm lint <changed-files>`
- Single unit test: `pnpm test <path/to/file.test.tsx>`

## Testing & Review Gates
- Test user-visible behavior via Testing Library (`getByRole`, `user-event`), not internal state.
- Stop and summarize changes before running `git push` or destructive database commands.
```
