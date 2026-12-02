# Ghi chú học ReactJS Open-Source: Convention & Cấu trúc Module (Bước 1)

Tài liệu tổng hợp từ 15 repo đã clone tại thư mục hiện tại, tập trung vào **cách thiết lập "luật chơi" ở root** (linter, formatter, TypeScript, monorepo, boundary rules) và **lộ trình đọc codebase lớn hiệu quả**.

---

## 1. Quy trình 4 bước đọc một codebase lớn (45–60 phút / repo)

1. **Bước 1 — Đọc "Luật chơi" ở root (5–10 phút):**
   - Kiểm tra `eslint*` / `.oxlintrc*` / `biome.json` để xem các rule ép convention (`no-restricted-imports`, `no-restricted-paths`, `boundaries`, `no-cycle`, `import/order`).
   - Kiểm tra `tsconfig*.json` (`strict`, `paths`, `references`) và `package.json` (`workspaces`, `scripts`).
   - Đọc `AGENTS.md` / `CLAUDE.md` / `CONTRIBUTING.md` / `docs/architecture-decisions/` trước khi vào `src/`.
2. **Bước 2 — Vẽ bản đồ 2–3 tầng thư mục đầu (10 phút):**
   - Xác định đâu là **Core / Platform**, đâu là **Shared UI / SDK**, đâu là **Feature / Plugin / Domain**.
   - Tìm "cổng giao tiếp" giữa các module (ví dụ `index.ts` hoặc `public/`).
3. **Bước 3 — Đọc sâu 1 Vertical Slice (20–30 phút):**
   - Chọn 1 feature/plugin nhỏ nhất, lần theo 1 luồng từ đầu đến cuối: `Entry / Route -> Page / Container -> Logic / Hook / Store / Service -> API / Worker -> UI Component`.
   - Lần đọc đầu chỉ xem `types`, `interfaces`, tên hàm và `import/export`. Đọc test (`*.test.*`) hoặc story (`*.stories.*`) để nắm input/output nhanh.
4. **Bước 4 — So sánh ngang giữa các repo:**
   - Đối chiếu cùng một bài toán kiến trúc qua 2–3 repo (ví dụ: ranh giới module, tách business logic khỏi React, DI/Plugin system, Design System).
   - Luôn ghi lại theo 3 câu hỏi: *Họ làm gì? Giải quyết nỗi đau gì? Quy mô team nào mới nên áp dụng?*

---

## 2. So sánh Bước 1 ("Luật chơi" ở root) của 15 repo

| Repo | Package Manager & Monorepo | Linter / Formatter | Kiểm soát kiến trúc & chất lượng | TypeScript (`tsconfig`) | Docs Convention / AI |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **bulletproof-react** | npm / Single + multi-app | ESLint (`apps/react-vite/.eslintrc.cjs`) + Prettier | `no-restricted-paths` (`zones` chặn import chéo feature), `no-cycle`, `import/order` | `strict: true`, `paths` alias (`apps/react-vite/tsconfig.json`) | `AGENTS.md`, `docs/project-structure.md` |
| **twenty** | Yarn 4 + **Nx** | **Oxlint** + custom rules (`packages/twenty-oxlint-rules/`) + Prettier | Custom Oxlint rules nội bộ + **Knip** (`knip.json`) diệt dead code | `tsconfig.base.json` + `tsconfig.build.json` riêng từng pkg | `AGENTS.md`, `CLAUDE.md` |
| **excalidraw** | pnpm workspaces | ESLint (`.eslintrc.json`) + Prettier | `no-restricted-imports`, `no-cycle`, `import/order` | `strict: true` (`tsconfig.json`) | `AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md` |
| **cal.com** | Yarn 4 + **Turborepo** | **Biome** (`biome.json`) | Gộp lint + format trong Biome, check circular, `lint-staged` | Tách `tsconfig` theo từng app/package | `AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md` |
| **dub** | pnpm + **Turborepo** | ESLint (theo app) + Prettier (`prettier.config.js`) | Tách gọn theo workspace `apps/` & `packages/` | `paths` alias (`apps/web/tsconfig.json`) | `.agents/`, `.cursorignore` |
| **plane** | pnpm + **Turborepo** | **Oxlint** (`.oxlintrc.json`) + Prettier | Script chuẩn hóa `check:lint`, `check:format`, `check:types` | Chia sẻ config trong monorepo | `AGENTS.md`, `CONTRIBUTING.md` |
| **mantine** | Yarn 4 workspaces | **Oxlint** (`oxlint.config.mjs`) + Stylelint (`.stylelintrc.json`) | **Syncpack** (`.syncpackrc.mjs`) đồng bộ version giữa các pkg | `strict: true`, `paths` (`tsconfig.json`) | `AGENTS.md`, `CLAUDE.md` |
| **ui (shadcn)** | pnpm + **Turborepo** | ESLint (`.eslintrc.json`) + Prettier (`prettier.config.cjs`) | `registry:health:check` kiểm tra tính toàn vẹn registry component | `strict: true` (`tsconfig.json`) | `CONTRIBUTING.md`, `.claude/` |
| **kibana** | pnpm workspaces | **Oxlint** (`oxlint.config.mjs`, `.oxlint/`) + Stylelint (`.stylelintrc`) | **Knip** (`knip.jsonc`), `checkLicenses`, `quick-checks`, plugin boundary check | `strict: true`, `paths` (`tsconfig.base.json`) | `AGENTS.md`, `CONTRIBUTING.md` |
| **grafana** | pnpm + **Nx** | ESLint flat config (`eslint.config.js`) + Stylelint (`stylelint.config.js`) + Prettier (`.prettierrc.js`) | `no-restricted-paths` (`zones`), `lint:circular`, custom `@grafana` rules, **Knip** (`knip.config.ts`), `eslint-suppressions.json` | `strict: true`, `paths` (`tsconfig.json`) | `AGENTS.md`, `CLAUDE.md` |
| **backstage** | Yarn 4 workspaces | ESLint (`.eslintrc.js`) + Prettier | `lint:circular-deps`, `lint:peer-deps`, `lint:type-deps`, `lint:docs` | `tsconfig.json` | `AGENTS.md`, `CONTRIBUTING.md`, `docs/architecture-decisions/` |
| **appsmith** | npm/yarn (FE trong `app/client/`) | ESLint (`app/client/.eslintrc.base.json`) + Prettier | `no-restricted-imports`, tách `app/client/tsconfig.path.json` riêng | `strict: true` (`app/client/tsconfig.json`) | `CONTRIBUTING.md`, `.agents/`, `.cursor/` |
| **AFFiNE** | Yarn 4 workspaces | **Oxlint** (`.oxlintrc.json`) + Prettier | `boundaries`, `no-restricted-imports`, `no-cycle` | `strict: true`, `paths`, **`references: true`** (`tsconfig.json`) | `docs/CONTRIBUTING.md` |
| **posthog** | pnpm + **Turborepo** | **Oxlint** (`.oxlintrc.json`) + Stylelint (`.stylelintrc.js`) + Prettier | `no-restricted-imports`, `no-cycle`, custom rules, `tsconfig.kea-typegen.json` | `strict: true`, `paths` (`tsconfig.json`) | `AGENTS.md`, `CLAUDE.md` |
| **gutenberg** | npm workspaces + **Lerna** | ESLint (`eslint.config.mjs`) + Stylelint (`.stylelintrc.mjs`) + Prettier (`prettier.config.mjs`) | **Syncpack** (`syncpack.config.mjs`), `check:type-declarations`, `docs:check-api-docs-unstaged` | **`references: true`** (`tsconfig.json`, `tsconfig.build.json`) | `AGENTS.md`, `CLAUDE.md` |

---

## 3. 5 bài học cốt lõi rút ra từ Bước 1

1. **Dịch chuyển mạnh sang Linter viết bằng Rust (`Oxlint` / `Biome`):**
   - 6/15 repo (`kibana`, `posthog`, `AFFiNE`, `twenty`, `mantine`, `plane`) dùng **Oxlint**; `cal.com` dùng **Biome** để đạt tốc độ lint/format nhanh trên monorepo lớn.
2. **Ép kiến trúc module bằng máy (Architecture-as-Lint):**
   - Các repo giữ kiến trúc sạch đều chặn import sai tầng/chéo feature bằng lint rule: `bulletproof-react` & `grafana` dùng `no-restricted-paths` (`zones`), `AFFiNE` dùng `boundaries` + `no-cycle`, `backstage` kiểm tra cả `circular-deps`, `peer-deps`, `type-deps`.
   - `grafana` sử dụng `eslint-suppressions.json` để áp luật mới cho code mới mà không phải sửa ngay hàng nghìn file legacy.
3. **Công cụ chống phình codebase ở quy mô Enterprise:**
   - **Knip** (`grafana`, `kibana`, `twenty`): tìm file thừa, export thừa và dependency không dùng.
   - **Syncpack** (`gutenberg`, `mantine`): đồng bộ version dependency giữa hàng chục package con.
4. **Chuẩn hóa Monorepo & TypeScript Project References:**
   - **pnpm** (7 repo) và **Yarn 4** (5 repo) chiếm đa số trong nhóm dự án lớn.
   - `AFFiNE` và `gutenberg` bật `references: true` trong `tsconfig.json` để typecheck theo từng project nhỏ (incremental) thay vì check toàn repo.
5. **Đọc `AGENTS.md` / `CLAUDE.md` trước khi vào code:**
   - 12/15 repo có `AGENTS.md` hoặc `CLAUDE.md` ở root — đây là bản tóm tắt ngắn gọn nhất về cấu trúc thư mục, naming convention, lệnh kiểm tra và các quy tắc bắt buộc của team.

---

## 4. 4 file cấu hình nên mở đọc đầu tiên

1. `bulletproof-react/apps/react-vite/.eslintrc.cjs` — Mẫu ngắn gọn nhất về `zones` chặn import chéo feature.
2. `grafana/eslint.config.js` — Mẫu Enterprise cho flat config, custom rules & boundary nhiều module.
3. `AFFiNE/.oxlintrc.json` — Mẫu Oxlint kết hợp `boundaries` + `no-cycle`.
4. `posthog/.oxlintrc.json` — Mẫu Oxlint + custom rules cho SaaS quy mô lớn.

---

## 5. Lộ trình đọc gợi ý (từ dễ đến khó)

1. **Nền tảng (Feature-based chuẩn):** `bulletproof-react` -> `twenty` (`packages/twenty-front/src/modules/`)
2. **Tách Business Logic quy mô lớn:** `posthog` (`frontend/src/scenes/`) -> `appsmith` (`app/client/src/`)
3. **Enterprise Plugin & Dependency Injection:** `backstage` (`packages/core-plugin-api/`) -> `grafana` (`public/app/features/`, `packages/grafana-runtime/`) -> `kibana` (`src/core/public/`, `src/plugins/`)
4. **Kiến trúc chuyên biệt (Local-first / Editor):** `AFFiNE` (`packages/frontend/core/`) -> `gutenberg` (`packages/data/`)
