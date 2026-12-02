# Ghi chú học ReactJS Open-Source: Bản đồ Cấu trúc & Ranh giới Module (Bước 2)

Tài liệu tổng hợp **Bước 2** (quan sát 2–3 tầng thư mục đầu, phân tách tầng Core / Shared / Feature và cổng giao tiếp module) trên cả 15 repo ReactJS open-source.

---

## 0. Sơ đồ trực quan 5 mô hình kiến trúc

### 1. Thang tiến hóa độ phức tạp của 15 repo

```mermaid
flowchart LR
  L1["1. Feature-based SPA\n(bulletproof-react, twenty, posthog)"] --> L2["2. Core-Lib + App Shell\n(excalidraw, appsmith)"]
  L2 --> L3["3. Multi-App & UI Monorepo\n(dub, cal.com, plane, mantine, ui)"]
  L3 --> L4["4. Enterprise Plugin Platform\n(grafana, backstage, kibana)"]
  L4 --> L5["5. Package-per-Capability & Local-First\n(gutenberg, AFFiNE)"]
```

### 2. Feature-based SPA & Luật chặn import chéo (`bulletproof-react`, `twenty`, `posthog`)

```mermaid
flowchart TD
  App["app/ & routes/ (Entry, Layout, Router)"]
  F1["features/auth"]
  F2["features/discussions"]
  F3["features/users"]
  Shared["shared/ (components, hooks, lib, utils)"]

  App --> F1
  App --> F2
  App --> F3
  F1 -. "Cấm import chéo (ESLint zones)" .- F2
  F2 -. "Cấm import chéo (ESLint zones)" .- F3
  F1 --> Shared
  F2 --> Shared
  F3 --> Shared
```

### 3. Multi-App SaaS Monorepo (`cal.com`, `plane`, `dub`)

```mermaid
flowchart TD
  Web["apps/web"]
  Admin["apps/admin"]
  Api["apps/api"]
  Feat["packages/features/* & packages/editor, services"]
  Base["packages/ui, types, utils"]

  Web --> Feat
  Admin --> Feat
  Api --> Feat
  Web --> Base
  Admin --> Base
  Feat --> Base
```

### 4. Enterprise Plugin Platform & Local-First Core (`kibana`, `grafana`, `backstage`, `AFFiNE`)

```mermaid
flowchart TD
  Targets["Host App / Targets (web, electron, mobile)"]
  Core["Core Runtime & DI (ApiRef, setup/start, grafana-runtime, core/modules)"]
  PA["Plugin A (index.ts / public/)"]
  PB["Plugin B (index.ts / public/)"]
  PC["Plugin C (index.ts / public/)"]

  Targets --> Core
  PA -->|Đăng ký qua contract| Core
  PB -->|Đăng ký qua contract| Core
  PC -->|Đăng ký qua contract| Core
  PA -. "Không import nội bộ nhau" .- PB
  PB -. "Không import nội bộ nhau" .- PC
```

---

## 1. Bản đồ kiến trúc 15 repo (Core / Shared / Feature / Boundary)

### Nhóm A — Feature-based SPA & Core-Lib + App Shell

1. **bulletproof-react** *(Feature-based SPA chuẩn)*
   - **Core / App:** `apps/react-vite/src/app/`
   - **Shared UI / Lib:** `apps/react-vite/src/` (`components/`, `hooks/`, `lib/`, `utils/`, `config/`, `types/`, `testing/`)
   - **Features / Domain:** `apps/react-vite/src/features/` (5 features: `auth`, `comments`, `discussions`, `teams`, `users`; bên trong mỗi feature chia `api/`, `components/`, ...)
   - **Ranh giới module:** Ép bằng ESLint `zones` (`no-restricted-paths`) — các `features/*` không được import chéo nhau trực tiếp, chỉ `app/` import từ `features/`.

2. **twenty** *(Pure React SPA + Strict Modular Monorepo)*
   - **Core / App:** `packages/twenty-front/src/pages/`, `packages/twenty-front/src/modules/app/`
   - **Shared UI / SDK:** `packages/twenty-ui/`, `packages/twenty-shared/`, `packages/twenty-sdk/`, `packages/twenty-client-sdk/`
   - **Features / Domain:** `packages/twenty-front/src/modules/` (72 modules theo domain; ví dụ `auth/` gồm `components`, `constants`, `contexts`, `effect-components`, `graphql`, `hooks`, `sign-in-up`, `states`, `types`, `utils`)
   - **Ranh giới module:** Chia module theo domain trong `modules/<domain>/` và kiểm soát bằng custom Oxlint rules (`packages/twenty-oxlint-rules/`).

3. **excalidraw** *(Core Library + Thin App Shell)*
   - **Core / Library:** `packages/` (8 packages: `excalidraw`, `element`, `common`, `math`, `history`, `fractional-indexing`, `laser-pointer`, `utils`)
   - **App Shell:** `excalidraw-app/` (`collab`, `components`, `data`, `share`, `app-language`, `tests`)
   - **Ranh giới module:** Tách toàn bộ lõi vẽ/canvas/editor thành các package độc lập trong `packages/`; app production (`excalidraw-app/`) chỉ là lớp vỏ mỏng bổ sung collaboration, storage và routing.

---

### Nhóm B — SaaS Monorepo & Component Library / Registry

4. **cal.com** *(Next.js Fullstack Feature Monorepo)*
   - **Apps:** `apps/` (`web`, `api`, `docs`)
   - **Shared UI / Lib:** `packages/` (20 dirs: `coss-ui`, `lib`, `prisma`, `kysely`, `i18n`, `emails`, `embeds`, `dayjs`, ...)
   - **Features / Domain:** `packages/features/` (61 features: `auth`, `availability`, `bookings`, `booking-audit`, `calendar-subscription`, ...) + `packages/app-store/`
   - **Ranh giới module:** Đẩy toàn bộ domain features ra ngoài `apps/web/` vào `packages/features/*` để dùng chung giữa web, API và embeds.

5. **dub** *(Modern Next.js SaaS Monorepo)*
   - **Apps:** `apps/web/` (UI theo nghiệp vụ đặt trong `apps/web/ui/` — 19 dirs: `analytics`, `auth`, `customers`, `domains`, `folders`, `integrations`, `links`, `modals`, `shared`, ...)
   - **Shared UI / Lib:** `packages/` (10 dirs: `ui`, `utils`, `email`, `tinybird`, `workers`, `tailwind-config`, `tsconfig`, ...)
   - **Ranh giới module:** Gọn nhẹ — primitives UI dùng chung nằm ở `packages/ui/`, còn UI gắn với domain sản phẩm nằm ở `apps/web/ui/<domain>/`.

6. **plane** *(Multi-App SaaS Monorepo)*
   - **Apps:** `apps/` (6 apps: `web`, `admin`, `space`, `live`, `proxy`, `api`; trong `apps/web/` có `app/`, `components/`, `helpers/`, `hooks/`, ...)
   - **Shared UI / SDK:** `packages/` (14 dirs: `blocks`, `editor`, `services`, `shared-state`, `hooks`, `i18n`, `types`, `utils`, `decorators`, `constants`, ...)
   - **Ranh giới module:** Tách các tầng ngang (`editor`, `services`, `shared-state`, `hooks`, `types`) thành workspace packages dùng chung cho nhiều frontend apps (`web`, `admin`, `space`).

7. **mantine** *(Scoped Component Library Monorepo)*
   - **Core / UI Packages:** `packages/@mantine/` (21 scoped packages: `core`, `hooks`, `form`, `dates`, `charts`, `carousel`, `code-highlight`, `dropzone`, `modals`, `notifications`, ...)
   - **Docs / Apps:** `apps/` (`mantine.dev`, `help.mantine.dev`)
   - **Ranh giới module:** Mỗi nhóm capability UI là một npm package `@mantine/*` độc lập, giao tiếp thông qua public exports và đồng bộ version bằng Syncpack.

8. **ui (shadcn)** *(Registry & CLI Monorepo)*
   - **Apps:** `apps/v4/` (docs + showcase registry)
   - **Packages:** `packages/` (5 dirs: `shadcn` CLI, `registry`, `react`, `helpers`, `tests`)
   - **Ranh giới module:** Tách phần định nghĩa component registry (`packages/registry/`) khỏi công cụ CLI phân phối (`packages/shadcn/`).

---

### Nhóm C — Enterprise Plugin Platform & Frontend Engine

9. **kibana** *(Enterprise Plugin Platform)*
   - **Core / Platform:** `src/core/packages/`, `src/platform/packages/`, `src/platform/kbn-ui/`
   - **Features / Plugins:** `src/platform/plugins/shared/` (56 shared plugins: `dashboard`, `charts`, `controls`, `data`, `console`, `content_management`, ...) và `x-pack/platform/`
   - **Ranh giới module:** Kiến trúc Core / Plugin Platform nghiêm ngặt; mỗi plugin tách rạch ròi `public/` (frontend), `server/`, `common/` và chỉ tương tác qua contract khai báo sẵn.

10. **grafana** *(Enterprise SDK + Feature Monorepo)*
    - **Core / SDK Packages:** `packages/` (18 packages: `grafana-runtime`, `grafana-data`, `grafana-alerting`, `grafana-api-clients`, `grafana-i18n`, `grafana-schema`, `grafana-sql`, ...)
    - **App Core:** `public/app/` (`core/`, `store/`, `routes/`, `extensions/`, `plugins/`, `api/`, `types/`)
    - **Features / Domain:** `public/app/features/` (60 features: `dashboard`, `alerting`, `admin`, `actions`, `bookmarks`, `canvas`, ...)
    - **Ranh giới module:** Tách SDK công khai cho cả core & plugin bên thứ 3 vào `packages/grafana-*`; nghiệp vụ app đặt tại `public/app/features/*` và kiểm soát import bằng ESLint `zones`.

11. **backstage** *(Plugin Ecosystem + DI Framework)*
    - **Core / Framework:** `packages/` (78 packages: `app`, `app-defaults`, `backend-plugin-api`, `catalog-client`, `catalog-model`, ...)
    - **Features / Plugins:** `plugins/` (161 plugins: `api-docs`, `auth`, `app`, ...; ví dụ `plugins/api-docs/src/` gồm `index.ts`, `plugin.ts`, `routes.ts`, `components/`, `config.ts`, `translation.ts`)
    - **Ranh giới module:** Mỗi plugin là 1 package độc lập, chỉ export public API qua `src/index.ts`, đăng ký extension và dependency injection (`ApiRef`) qua `src/plugin.ts`.

12. **appsmith** *(CE/EE Layered Client + Internal Packages)*
    - **Internal Packages:** `app/client/packages/` (9 packages: `design-system`, `ast`, `dsl`, `rts`, `icons`, `utils`, `eslint-plugin`, `mcp`, `storybook`)
    - **App Client Core & Domain:** `app/client/src/` (37 dirs: `IDE`, `WidgetProvider`, `Datasource`, `PluginActionEditor`, `entities`, `actions`, `api`, `ce/`, `ee/`, `enterprise/`, ...)
    - **Ranh giới module:** Tách engine thuần JS (`ast`, `dsl`, `rts`) & `design-system` ra `app/client/packages/`, đồng thời tách rạch ròi code Community (`ce/`) và Enterprise (`ee/`) ngay trong `src/`.

13. **AFFiNE** *(Local-First Multi-Target + Modular Core)*
    - **Top-level Layers:** `packages/` (`backend/`, `common/`, `frontend/`)
    - **Frontend Targets & Shared UI:** `packages/frontend/` (11 dirs: `apps/`, `component/`, `core/`, `i18n/`, `routes/`, `electron-api/`, `mobile-native/`, `native/`, `track/`, ...)
    - **Core Modules:** `packages/frontend/core/src/modules/` (70 modules: `ai-button`, `app-sidebar`, `backup`, `blob-management`, `cloud`, `collection`, `comment`, `db`, ...) cùng `bootstrap/`, `commands/`, `components/`, `desktop/`, `mobile/`
    - **Ranh giới module:** Tách shell theo nền tảng (`apps/`) khỏi toàn bộ domain/service lõi (`core/src/modules/`), ép ranh giới bằng `.oxlintrc.json` (`boundaries` + `no-cycle`).

14. **posthog** *(Scene-based Analytics Architecture)*
    - **App Shell & Shared:** `frontend/src/` (15 dirs: `layout/`, `lib/` với 20 subdirs gồm `lemon-ui`, `components`, `hooks`, `logic`, `charts`; `queries/`, `models/`, `styles/`, `toolbar/`)
    - **Features / Scenes:** `frontend/src/scenes/` (58 scenes: `analytics`, `cohorts`, `dashboard`, `billing`, `activity`, ...; ví dụ `scenes/cohorts/` đặt co-located `*.tsx`, `*Logic.ts`, `*.test.tsx`, `*.stories.tsx`, `*.scss`)
    - **Ranh giới module:** Dùng mô hình **Scenes** (UI + Kea `*Logic.ts` + test/story đi liền nhau trong 1 folder), còn UI kit (`lemon-ui`) và hạ tầng dùng chung gom vào `frontend/src/lib/`.

15. **gutenberg** *(Pure Package-per-Capability Monorepo)*
    - **Packages:** `packages/` (127 packages: `block-editor`, `block-library`, `blocks`, `data`, `components`, `hooks`, `i18n`, `api-fetch`, `admin-ui`, ...)
    - **Ranh giới module:** Không gom vào một thư mục `src/` khổng lồ duy nhất — mọi capability là một npm package độc lập trong `packages/*`, liên kết qua `package.json` dependencies và TypeScript project references.

---

## 2. 5 mô hình tổ chức thư mục lớn nhất rút ra từ 15 repo

| Mô hình | Đại diện tiêu biểu | Đặc trưng chính | Phù hợp khi nào? |
| :--- | :--- | :--- | :--- |
| **1. Feature-based trong 1 app** | `bulletproof-react`, `twenty` (`modules/`), `posthog` (`scenes/`) | Gom component, hook/logic, API, test theo từng feature/domain | 1 app React chính, 1–5 team làm song song |
| **2. Core Library + Thin App Shell** | `excalidraw`, `appsmith` (`ast`/`dsl` + `src/`) | Tách lõi xử lý phức tạp ra `packages/`, app chính chỉ bọc shell/UI/collab | Core editor, canvas, engine có thể nhúng lại |
| **3. Workspace-per-Feature / Layer Monorepo** | `cal.com`, `plane`, `dub`, `mantine`, `ui` | Chia workspace theo feature (`packages/features/*`) hoặc tầng ngang (`editor`, `ui`, `services`) | Có từ 2 app trở lên (web, admin, docs, mobile) hoặc publish SDK/UI kit |
| **4. Enterprise Core + Plugin Platform** | `kibana`, `grafana`, `backstage` | Tách khung runtime/SDK khỏi hàng chục–hàng trăm plugin độc lập với lifecycle & DI | Nền tảng cực lớn, nhiều team độc lập hoặc hỗ trợ plugin bên thứ 3 |
| **5. Pure Package-per-Capability + Local-First Core** | `gutenberg`, `AFFiNE` | Hàng chục–hơn trăm module/package độc lập kết nối bằng DI/TS project references | Multi-target (Web/Electron/Mobile) hoặc hệ sinh thái block/editor mở rộng sâu |

---

## 3. Checklist 4 câu hỏi khi chọn cấu trúc cho dự án thật

1. **Có bao nhiêu frontend app thực sự?** Nếu chỉ có 1 app SPA/Next.js -> ưu tiên `bulletproof-react` hoặc `twenty` (`modules/`), chưa cần tách 20 workspace packages như `cal.com` hay `plane`.
2. **Logic nghiệp vụ có đủ nặng để tách khỏi React không?** Nếu state/flow đơn giản -> custom hooks theo feature; nếu phức tạp đa màn hình -> xem `posthog` (`*Logic.ts`) hoặc `AFFiNE` (`core/src/modules/`).
3. **Làm sao chặn spaghetti import khi codebase lớn dần?** Dùng cổng `index.ts` (hoặc `public/`) kết hợp lint `zones` / `boundaries` / `no-cycle` ngay từ sớm.
4. **Phần nào là SDK/UI dùng chung, phần nào là nghiệp vụ?** Luôn tách UI primitives (`components/` hoặc `packages/ui`) khỏi feature nghiệp vụ (`features/` hoặc `modules/`), tuyệt đối không để Shared UI import ngược vào Feature.
