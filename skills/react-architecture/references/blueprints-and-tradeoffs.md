# Playbook Áp Dụng Kiến Trúc & Convention ReactJS (Bước 4)

Tổng hợp từ 15 repo open-source đã khảo sát (`STEP1_NOTES.md`, `STEP2_NOTES.md`, `STEP3_NOTES.md`), chuyển hóa thành **cây quyết định**, **ma trận đánh đổi** và **3 blueprint thực chiến** để áp dụng đúng mức vào dự án thật.

---

## 1. Cây quyết định chọn kiến trúc theo bài toán thực tế

```mermaid
flowchart TD
  Start["Dự án React mới / cần tái cấu trúc"] --> Q1{"Có >= 2 apps\n(web, admin, docs)\nhoặc publish SDK/UI?"}

  Q1 -->|"Không (1 app chính)"| Q2{"Logic/State nghiệp vụ\ncó nặng và đa màn hình?"}
  Q2 -->|"Vừa phải (CRUD, dashboard chuẩn)"| A1["Blueprint 1: Feature-based SPA\n(Học: bulletproof-react)"]
  Q2 -->|"Nặng (Canvas, Editor, Analytics)"| A2["Blueprint 2A: Modular + Logic Layer\n(Học: twenty, posthog, excalidraw)"]

  Q1 -->|"Có (Multi-app / SDK)"| Q3{"Nhiều team độc lập\nhoặc cho phép plugin bên thứ 3?"}
  Q3 -->|"Không (1-2 team chung)"| A3["Blueprint 2B: Feature/Layer Monorepo\n(Học: dub, cal.com, plane, mantine)"]
  Q3 -->|"Có (Platform / Multi-target)"| A4["Blueprint 3: Plugin Platform & DI\n(Học: backstage, grafana, kibana, AFFiNE)"]
```

---

## 2. Ma trận so sánh ngang 5 bài toán cốt lõi

| Bài toán | Cách giải quyết tiêu biểu (Repo mẫu) | Lợi ích lớn nhất | Đánh đổi (Chi phí) | Quy mô nên dùng |
| :--- | :--- | :--- | :--- | :--- |
| **1. Chặn import chéo & giữ ranh giới module** | ESLint `zones` (`bulletproof-react`, `grafana`), `boundaries` + `no-cycle` (`AFFiNE`), custom Oxlint rules (`twenty`) | Ngăn code spaghetti ngay lúc dev viết code, không phụ thuộc review bằng mắt | Cần thời gian cấu hình rule & giải quyết ngoại lệ (dùng `eslint-suppressions.json` như Grafana) | Mọi quy mô từ 2+ dev trở lên |
| **2. Tách Business Logic khỏi React UI** | Route + React Query (`bulletproof-react`) vs Kea `*Logic.ts` (`posthog`) vs Service/DI thuần TS (`AFFiNE`) vs Web Worker (`appsmith`) | Test logic không cần mount JSX; tái sử dụng logic giữa Web/Electron/Mobile | Thêm lớp trừu tượng (Kea typegen hoặc DI container), dev mới mất thời gian làm quen | Từ quy mô vừa–lớn (state phức tạp) |
| **3. Chống phình & tăng tốc CI** | **Oxlint** (`kibana`, `posthog`, `AFFiNE`, `twenty`, `mantine`, `plane`), **Biome** (`cal.com`), **Knip** (`grafana`, `kibana`, `twenty`), **Syncpack** (`gutenberg`, `mantine`) | Lint/format nhanh gấp nhiều lần ESLint thuần; tự phát hiện dead code & lệch version | Cần đồng bộ cấu hình IDE cho team | Monorepo hoặc codebase > 20k dòng |
| **4. Chia Workspace & TypeScript Scaling** | `pnpm` + `Turborepo` (`cal.com`, `dub`, `plane`, `posthog`, `ui`), `Nx` (`grafana`, `twenty`), TS `references: true` (`AFFiNE`, `gutenberg`) | Build/typecheck incremental theo package thay đổi | Phải quản lý `tsconfig.build.json`, `exports`, circular workspace deps | Dự án có >= 2 app hoặc > 5 packages |
| **5. Chuẩn hóa Convention cho Người & AI** | `AGENTS.md` / `CLAUDE.md` (12/15 repo), `docs/architecture-decisions/` (`backstage`), `docs/project-structure.md` (`bulletproof-react`) | Onboarding người mới và AI coding agent cực nhanh, giảm sai convention | Phải giữ docs cập nhật song song khi đổi kiến trúc | Mọi dự án nghiêm túc |

---

## 3. 3 Blueprint thực chiến (Copy-paste có chọn lọc)

### Blueprint 1 — Dự án nhỏ / Startup MVP (1–3 devs, 1 app)
- **Tham chiếu chính:** `bulletproof-react`
- **Cấu trúc tối giản:**
  - `src/app/` (router, providers, layout — nơi duy nhất ghép các feature lại với nhau)
  - `src/features/<feature>/` (`api/`, `components/`, `hooks/`, `types/`)
  - `src/components/`, `src/hooks/`, `src/lib/`, `src/utils/` (tầng dùng chung)
- **Bộ tool vừa đủ:** `pnpm` + Vite/Next.js + TypeScript `strict: true` + **Biome** (hoặc ESLint `zones` + `no-cycle`) + Zod + TanStack Query.
- **Quy tắc vàng:** Feature A **không import trực tiếp** Feature B; cần ghép thì ghép ở tầng `src/app/routes/`.

### Blueprint 2 — SaaS Scale-up (4–15 devs, nhiều màn hình phức tạp hoặc 2+ apps)
- **Tham chiếu chính:** `twenty` + `posthog` + `dub` / `plane`
- **Cấu trúc nâng cấp:**
  - Nếu 1 app phức tạp (`twenty` / `posthog`): Chia `modules/<domain>/` hoặc `scenes/<domain>/` co-locate UI + Logic + Test + Stories; tách hẳn derived state ra file `*Logic.ts` hoặc `hooks/` + `states/`.
  - Nếu 2+ apps (`dub` / `plane` / `cal.com`): Dùng `pnpm` + `Turborepo` với `apps/` (`web`, `admin`) và `packages/` (`ui`, `services`, `types`, `features/`).
- **Bộ tool nên bật:** **Oxlint** (hoặc **Biome**) + **Knip** (dọn dead code định kỳ) + `AGENTS.md` ở root ghi rõ naming & import rule.

### Blueprint 3 — Enterprise Platform / Multi-Target (15+ devs, đa team hoặc plugin bên thứ 3)
- **Tham chiếu chính:** `backstage` + `grafana` + `kibana` + `AFFiNE`
- **Kiến trúc cốt lõi:**
  - Tách **Platform/SDK** (`packages/*-runtime`, `packages/*-ui`, `packages/*-data`) khỏi **Feature/Plugin** (`plugins/*` hoặc `modules/*`).
  - Mọi plugin chỉ giao tiếp qua cổng `index.ts` hoặc `public/`, đăng ký capability bằng **DI (`ApiRef` / `Framework.scope`)** và **lazy-load** theo extension.
  - Với ứng dụng rất nặng (như `appsmith`, `AFFiNE`): Tách logic tính toán/sync ra **Service thuần TS** hoặc **Web Worker**, React chỉ đóng vai trò View subscriber (`useService` + `useLiveData`).
- **Bộ tool bắt buộc:** `pnpm`/`Yarn 4` + `Nx`/`Turborepo` + `Oxlint` + `Knip` + `Syncpack` + TypeScript `references: true` + `eslint-suppressions.json` khi migrate rule mới.

---

## 4. 5 bẫy Over-Engineering cần tránh khi đọc repo lớn

1. **Tách `packages/` quá sớm khi chỉ có 1 app:** `cal.com` (61 features trong `packages/features/`) hay `gutenberg` (127 packages) giải quyết bài toán chia sẻ đa app/ecosystem. Dự án 1 app tách 20 package sẽ tốn công build/config không cần thiết.
2. **Viết DI Container kiểu `AFFiNE` / `backstage` cho app CRUD:** Nếu không có nhiều team độc lập hoặc multi-target (Web + Electron + Mobile), Custom Hooks + TanStack Query + Zustand/Context đã đủ sạch và nhanh hơn nhiều.
3. **Ép `index.ts` (barrel file) bừa bãi gây chậm bundler / circular deps:** Khi dùng barrel file (`index.ts`), phải bật kèm rule `no-cycle` (như `bulletproof-react`, `AFFiNE`, `posthog`) và chỉ export Public API của module, không tạo `index.ts` cho từng thư mục con nhỏ lẻ.
4. **Cố làm sạch 100% legacy lint trong 1 PR:** Học `grafana` dùng `eslint-suppressions.json` — khóa chặt rule cho code mới và xử lý nợ kỹ thuật dần theo từng module.
5. **Bỏ qua `AGENTS.md` / ADRs:** Khi đội ngũ mở rộng, convention không ghi ra thành file ngắn gọn ở root + không ép bằng linter thì chắc chắn sẽ vỡ sau 3–6 tháng.
