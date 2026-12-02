# Ghi chú học ReactJS Open-Source: Mổ xẻ 4 Vertical Slices (Bước 3)

Tài liệu phân tích **luồng đi thực tế của 1 tính năng nhỏ từ đầu đến cuối** qua 4 đại diện tiêu biểu cho 4 cấp độ kiến trúc React: `bulletproof-react`, `posthog`, `backstage`, và `AFFiNE`.

---

## 1. `bulletproof-react` — Feature `discussions` (Feature-based SPA + React Query + Zod)

- **Các file trong lát cắt:**
  - Route Entry: `apps/react-vite/src/app/routes/app/discussions/discussions.tsx`
  - Feature UI: `apps/react-vite/src/features/discussions/components/create-discussion.tsx`
  - Feature API & Hook: `apps/react-vite/src/features/discussions/api/create-discussion.ts`

```mermaid
flowchart LR
  Route["app/routes/app/discussions/discussions.tsx\n(clientLoader + DiscussionsRoute)"] --> CreateUI["features/discussions/components/create-discussion.tsx\n(Authorization + FormDrawer + Form)"]
  Route -->|"Cầu nối prefetch sang feature comments"| CommentsAPI["features/comments/api/get-comments.ts"]
  CreateUI -->|"useCreateDiscussion + createDiscussionInputSchema"| API["features/discussions/api/create-discussion.ts\n(Zod + useMutation + invalidateQueries)"]
  API -->|"api.post('/discussions', data)"| Client["@/lib/api-client"]
```

- **Điểm đắt giá cần học:**
  - `discussions.tsx` ở tầng `app/routes/` là **cầu nối duy nhất** giữa 2 feature (`discussions` và `comments` qua prop `onDiscussionPrefetch`), giúp 2 feature tuyệt đối không phải import chéo nhau.
  - Mỗi file trong `features/discussions/api/` gom trọn 4 thứ gắn liền nhau: **Zod schema** (`createDiscussionInputSchema`) + **API call** (`createDiscussion`) + **React Query hook** (`useCreateDiscussion`) + **tự động invalidate cache** (`getDiscussionsQueryOptions().queryKey`).

---

## 2. `posthog` — Scene `cohorts` (`SceneExport` + Kea Logic Layer)

- **Các file trong lát cắt:**
  - Scene Entry: `frontend/src/scenes/cohorts/Cohort.tsx` (chỉ 25 dòng)
  - Logic Layer: `frontend/src/scenes/cohorts/cohortSceneLogic.ts`
  - Shared Model: `frontend/src/models/cohortsModel`
  - View Container: `frontend/src/scenes/cohorts/CohortEdit.tsx`

```mermaid
flowchart LR
  Entry["scenes/cohorts/Cohort.tsx\n(export scene: SceneExport)"] -->|"logic: cohortSceneLogic"| Logic["scenes/cohorts/cohortSceneLogic.ts\n(kea + props + selectors)"]
  Entry -->|"component: Cohort()"| EditUI["scenes/cohorts/CohortEdit.tsx\n(attachTo={cohortSceneLogic()})"]
  Logic -->|"Đọc dữ liệu dùng chung"| Model["models/cohortsModel.selectors"]
  Logic -->|"kea-typegen sinh type tự động"| Types["cohortSceneLogicType"]
```

- **Điểm đắt giá cần học:**
  - `Cohort.tsx` cực mỏng: chỉ export object `scene: SceneExport` gắn kết `{ component: Cohort, logic: cohortSceneLogic, paramsToProps }`.
  - Toàn bộ derived state của màn hình (`breadcrumbs`, `sidePanelContext`, `todayRecent`) nằm ngoài React trong `cohortSceneLogic.ts` và được `kea-typegen` sinh type tự động — UI chỉ việc đọc selector, không nhồi `useEffect`/`useMemo` nặng vào component.

---

## 3. `backstage` — Plugin `api-docs` (Plugin Contract + DI `ApiRef` + Lazy Extensions)

- **Các file trong lát cắt:**
  - Public Entrypoint: `plugins/api-docs/src/index.ts`
  - Plugin Definition: `plugins/api-docs/src/plugin.ts`
  - Route & Config Refs: `plugins/api-docs/src/routes.ts`, `plugins/api-docs/src/config.ts`

```mermaid
flowchart LR
  Host["Host App / Entity Page"] -->|"Chỉ import public API"| Index["plugins/api-docs/src/index.ts"]
  Index -->|"Export plugin & extensions"| Plugin["plugins/api-docs/src/plugin.ts\n(createPlugin + createApiFactory)"]
  Plugin -->|"apiDocsPlugin.provide(createRoutableExtension)"| LazyPage["lazy import('./components/ApiExplorerPage')"]
  Plugin -->|"apiDocsPlugin.provide(createComponentExtension)"| LazyCards["lazy import('./components/ApiDefinitionCard' / ApisCards)"]
  Plugin -->|"Đăng ký DI qua apiDocsConfigRef"| DI["config.ts (ApiRef)"]
```

- **Điểm đắt giá cần học:**
  - Host app không import thẳng component nội bộ của plugin; mọi thứ đi qua cổng `src/index.ts`.
  - Plugin khai báo tập trung tại `createPlugin({ id, routes, apis, externalRoutes })` — trong đó `apis` đăng ký implementation mặc định cho `apiDocsConfigRef` qua `createApiFactory` (có thể bị Host app override bằng DI).
  - Tất cả trang và card (`ApiExplorerPage`, `EntityApiDefinitionCard`, `EntityConsumedApisCard`...) đều được bọc bằng `apiDocsPlugin.provide(...)` để **code-split (lazy load)** và gắn metadata route tự động.

---

## 4. `AFFiNE` — Module `tag` (Clean Architecture / DI Container + Reactive `LiveData`)

- **Các file trong lát cắt:**
  - Module Wiring (DI): `packages/frontend/core/src/modules/tag/index.ts`
  - Pure TS Service: `packages/frontend/core/src/modules/tag/service/tag.ts`
  - Entities & Store: `entities/tag-list.ts`, `entities/tag.ts`, `stores/tag.ts`
  - React View Bridge: `packages/frontend/core/src/modules/tag/view/delete-tag-modal.tsx`

```mermaid
flowchart LR
  DI["modules/tag/index.ts\n(configureTagModule(framework))"] -->|"scope(WorkspaceScope)"| Service["service/tag.ts\n(TagService extends Service)"]
  DI --> Store["stores/tag.ts\n(TagStore <- WorkspaceService)"]
  DI --> Entities["entities/tag-list.ts & tag.ts\n(TagList, Tag <- TagStore, DocsService)"]
  Service -->|"framework.createEntity(TagList)"| Entities
  View["view/delete-tag-modal.tsx\n(useDeleteTagConfirmModal)"] -->|"useService(TagService) & useLiveData(tags$)"| Service
```

- **Điểm đắt giá cần học:**
  - Tầng `service/`, `entities/`, `stores/` viết bằng **TypeScript thuần 100%, không import React**.
  - Hàm `configureTagModule(framework)` trong `index.ts` đóng vai trò **Composition Root / DI wiring**, khai báo rõ `WorkspaceScope` và dependency giữa `TagStore`, `TagList`, `Tag`, `TagService` (kể cả phụ thuộc sang module `doc` và `workspace`).
  - React View (`delete-tag-modal.tsx`) chỉ chạm vào lõi qua đúng 2 bridge hooks từ `@toeverything/infra`: `useService(TagService)` để gọi hành động và `useLiveData(tagService.tagList.tags$)` để subscribe stream dữ liệu.

---

## 5. Bảng so sánh nhanh 4 cách nối Vertical Slice

| Tiêu chí | `bulletproof-react` | `posthog` | `backstage` | `AFFiNE` |
| :--- | :--- | :--- | :--- | :--- |
| **Tầng Entry** | Route file (`app/routes/...`) | `SceneExport` (`Cohort.tsx`) | `createPlugin` + `index.ts` | `configure*Module(framework)` |
| **Nơi đặt Business Logic** | `features/*/api/` + Custom Hooks | Kea `*Logic.ts` + `models/` | `ApiFactory` + Plugin components | `Service` / `Entity` / `Store` (TS thuần) |
| **Cách nối vào React** | React Query hooks (`useMutation`, `useQuery`) | `attachTo={logic()}` + selectors | `plugin.provide(...)` (Lazy Extensions) | `useService()` + `useLiveData()` |
| **Điểm đắt giá nhất** | Route làm cầu nối giữa 2 feature, giữ `features/` độc lập | Tách hoàn toàn derived state & typegen ra khỏi JSX | DI (`ApiRef`) + lazy-load từng widget/page | Lõi nghiệp vụ 0% phụ thuộc React, dễ test & đa nền tảng |
| **Phù hợp quy mô nào** | App React vừa–lớn (1–5 team) | SaaS nhiều màn hình state phức tạp | Nền tảng plugin cho nhiều team | App cực nặng (Local-first, Web/Desktop/Mobile) |
