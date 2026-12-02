# Ghi chú chuyên sâu: Top 10 File Agent, Rule & Skill Đáng Học Nhất

Tổng hợp các bài học thực chiến rút trực tiếp từ 10+ file cấu hình Agent, Rule và Skill tiêu biểu nhất trong bộ 15 repo ReactJS open-source.

---

## 1. `cal.com/agents/rules/architecture-vertical-slices.md` — Chia theo Vertical Slices
- **Nguyên tắc:** Tổ chức code theo **domain nghiệp vụ** (`packages/features/bookings/`, `packages/features/availability/`), không chia dàn trải theo tầng kỹ thuật (`controllers/`, `services/`, `repositories/`).
- **Cấu trúc mỗi slice:** Gom đủ `services/`, `repositories/`, `components/`, `tests/` và DTOs của riêng domain đó vào một thư mục duy nhất.
- **Lợi ích:** Sửa 1 tính năng chỉ chạm 1 thư mục, team ít giẫm chân nhau, dễ đọc toàn bộ luồng nghiệp vụ từ đầu đến cuối.

## 2. `cal.com/agents/rules/architecture-feature-boundaries.md` — Ranh giới Feature qua Public API
- **Nguyên tắc:** Feature A cần dữ liệu từ Feature B phải import qua Public API (`@calcom/features/availability`), **cấm** chọc sâu vào file nội bộ (`.../services/internal/slotCalculator` hay `.../lib/cache`).
- **Đặt code dùng chung đúng chỗ:**
  - Logic xuyên suốt không gắn domain (auth, logging): `packages/lib`
  - UI primitives dùng chung: `packages/ui`
- **Ép bằng máy:** Linter tự động chặn mọi import chéo vào `internal/` của feature khác.

## 3. `cal.com/agents/rules/quality-avoid-barrel-imports.md` — Tránh Barrel Imports (`index.ts`)
- **Nguyên tắc:** Tránh import qua barrel `index.ts` re-export hàng loạt (`import { Button } from "@calcom/ui"` hoặc `import { BookingService } from "./services"`), vì dễ làm hỏng **tree-shaking** và phình kích thước bundle.
- **Cách đúng:** Import thẳng đường dẫn file nguồn (`import { Button } from "@calcom/ui/components/button"`, `import { BookingService } from "./services/BookingService"`).
- **Bài học kết hợp mục 2 & 3:** Public API boundary không nhất thiết phải dồn hết qua 1 file `index.ts` khổng lồ — có thể định nghĩa Public API qua `package.json#exports` theo từng subpath.

## 4. `twenty/CLAUDE.md` — File Rule Mẫu Cô Đọng (62 dòng)
- **Nguyên tắc cốt lõi:** File lân cận trong thư mục đang sửa thắng mọi rule viết sẵn (*"Match the surrounding code"*); riêng UI mới ưu tiên `DESIGN.md`.
- **Chống lỗi AI hay gặp nhất:**
  - Cấm tự viết lại helper có sẵn — chỉ đích danh `twenty-shared/utils`, `@sniptt/guards`, `twenty-ui/icon` (cấm import trực tiếp `@tabler/icons-react`).
  - `type` thay `interface`, union literal thay `enum`, **named exports & functional components only**, ưu tiên event handlers thay `useEffect` để update state.
  - Comment kiểu `//` (cấm JSDoc block), chỉ giải thích **WHY**, trần tối đa **5 dòng**.
- **Gotchas thực chiến:** Cảnh báo `nx typecheck` có thể trả pass giả do cache -> verify bằng `npx tsgo -p tsconfig.json --noEmit`; cấm commit `locales/*.po` khi không làm task i18n; cấm AI co-author trailer trong commit message.

## 5. `kibana/AGENTS.md` — Chuẩn Enterprise & Bảo mật (107 dòng)
- **Kiến trúc & Performance:** Plugin server entry (`server/index.ts`) chỉ được `import type` và lazy `await import('./plugin')` để tránh Node parse plugin bị tắt — ép bằng rule `@kbn/eslint/no_sync_import_from_plugin`.
- **Tránh treo lệnh monorepo:** Luôn truyền `--project` khi chạy `scripts/type_check`, và chỉ truyền danh sách file thay đổi cho `scripts/lint` / `scripts/oxfmt`.
- **Kỷ luật TypeScript & UI:** Cấm `@ts-ignore`, `@ts-expect-error`, `eslint-disable` / `oxlint-disable`; ưu tiên `@kbn/ui-*` hơn `@elastic/eui`; cấm target DOM/class nội bộ hoặc dùng `!important`.
- **Bảo mật HTTP Input:** Mọi string/array trong `@kbn/config-schema` hoặc `zod` đều phải giới hạn độ dài (`maxLength` / `maxSize` / `.max()`) để chống DoS.

## 6. `grafana/AGENTS.md` — Directory-Scoped `AGENTS.md` & Human Review Gates
- **Phân tầng rule theo thư mục:** Thay vì nhồi 1 file khổng lồ ở root, đặt `AGENTS.md` riêng cho từng khu vực chuyên sâu (`packages/grafana-ui/AGENTS.md`, `public/app/features/alerting/unified/AGENTS.md`, `public/app/core/journeys/AGENTS.md`...).
- **Kỷ luật PR & Review:** Tách riêng PR frontend và backend (do nhịp deploy khác nhau); cấm dán link Slack/GitHub/Jira vào comment code.
- **Human Review Gates:** Bắt buộc dừng lại tóm tắt thay đổi và chờ con người duyệt trước khi `git push`.

## 7. `posthog/.cursor/rules/react-typescript.mdc` — Glob-Scoped React + Kea Rule
- **Phạm vi nạp:** Chỉ kích hoạt cho `frontend/**/*.ts,tsx` và `products/**/*.ts,tsx`.
- **Kiến trúc 2 tầng:** Kea (`*logic.ts`) giữ toàn bộ data/state -> React (`*.tsx`) chỉ lo hiển thị.
  - *"Don't use `useState` or `useEffect` to store local state. It's false convenience."* — ép đưa vào Kea logic (trừ UI primitives nhỏ trong `lib/`).
  - Cảnh báo chờ `kea-typegen` chạy xong trước khi sửa lỗi TypeScript và **cấm sửa** file `*logicType.ts`.
- **Naming & UI Copy:** Named exports only; đặt tên file khớp export chính (`DashboardMenu.tsx`, `dashboardLogic.ts`); tránh tên chung chung `index.ts` hoặc `styles.css`; text UI & tên sản phẩm dùng **Sentence casing** (`Save as view`, không `Save As View`).

## 8. `appsmith/.cursor/rules/agent-behavior.mdc` & `frontend.mdc` — Quy trình & Self-Improvement Loop
- **Workflow Orchestration (`agent-behavior.mdc`):**
  - Bắt buộc lập plan trước cho mọi task >= 3 bước hoặc có quyết định kiến trúc; tracking vào `.cursor/todo.md`.
  - **Self-Improvement Loop:** Sau mỗi lần bị user sửa sai, tự ghi pattern vào `.cursor/lessons.md` để đọc lại đầu phiên sau.
  - **Verification Before Done:** Không đánh dấu xong nếu chưa chạy test/log chứng minh chạy đúng.
  - Áp chuẩn ngôn ngữ rõ ràng **ISO 24495-1** (câu ngắn, chủ động, giữ nguyên tên API/type).
- **Bản đồ FE (`frontend.mdc`):** Tách rõ `app/client/packages/` (`design-system`, `ast`, `dsl`, `icons`, `utils`) và mô hình `ce/` vs `ee/` / `enterprise/` trong `src/`.
- *(Lưu ý kiểm chứng thực tế: file `appsmith/.cursor/rules/quality/react-hook-best-practices.mdc` trong repo hiện đang để trống như một placeholder.)*

## 9. `gutenberg/.agents/skills/design-system-ui-composition/SKILL.md` — Chuẩn Design System UI
- **Chọn Component & Token có kỷ luật:** Tra MCP/docs (`get_components`, `get_design_tokens`) trước khi viết UI mới; ưu tiên props có sẵn của component trước khi custom CSS.
- **Semantic Tokens:** Chọn token `--wpds-*` theo **mục đích & trạng thái** phần tử, không thay thế cơ học mọi CSS literal thành token.
- **Không tự phát minh lại UI:** Không tự viết Button/Dialog mới nếu public component đã đáp ứng; nếu dùng overlay/portal phải kiểm tra `ownerDocument`, style delivery, inherited tokens và focus.
- **Test hợp lý:** Tận dụng test sẵn của package phụ thuộc; chỉ viết thêm test local khi integration mới thực sự tạo rủi ro regression.

## 10. `backstage/.../frontend-plugin-development/SKILL.md` & `plane/.../react-doctor/SKILL.md` — 2 Mẫu Thiết Kế Skill Xuất Sắc
- **Backstage (`frontend-plugin-development/SKILL.md`) — Mẫu Reference Hub:**
  - Không nhồi mọi thứ vào 1 file dài; chia bảng **Read / When** dẫn tới 6 file `references/*.md` (`plugin-packaging.md`, `app-integration.md`, `entity-content.md`, `dev-app.md`, `testing.md`, `troubleshooting.md`) để agent chỉ đọc đúng phần mình cần.
  - Nhấn mạnh lỗi plugin wiring thường **chỉ lộ lúc runtime** (`yarn tsc` và `yarn lint` không bắt được), nên bắt buộc bật `dev` app kiểm tra console không có `App startup encountered warnings:`.
- **Plane (`react-doctor/SKILL.md`) — Mẫu Automated Quality Gate:**
  - Dùng `npx react-doctor@latest --verbose --diff` sau mỗi thay đổi React để quét lint, accessibility, bundle size, architecture và chấm điểm sức khỏe 0–100; nếu điểm tụt phải sửa trước khi commit.

---

## Bảng tổng hợp: Nếu chỉ áp dụng 6 điều ngay cho dự án của bạn

| STT | Quy tắc nên lấy ngay | Nguồn học |
| :---: | :--- | :--- |
| 1 | Chỉ giữ 1 file gốc ngắn (~60–120 dòng) + symlink `CLAUDE.md -> AGENTS.md` | `twenty`, `cal.com`, `kibana` |
| 2 | Chia code theo Vertical Slice (`features/<domain>/`) và chặn import vào `internal/` | `cal.com`, `bulletproof-react` |
| 3 | Cấm tự viết lại helper/UI primitive đã có; liệt kê rõ thư mục & package dùng chung | `twenty`, `kibana`, `gutenberg` |
| 4 | Tách rule chi tiết vào `.cursor/rules/*.mdc` hoặc `AGENTS.md` theo từng thư mục | `posthog`, `grafana` |
| 5 | Viết sẵn Gotchas (file auto-gen, lệnh test/typecheck scoped, cache traps) | `twenty`, `kibana`, `posthog` |
| 6 | Đặt Gate kiểm tra trước khi commit (`react-doctor --diff`, `lessons.md`, Human Review Gate) | `plane`, `appsmith`, `grafana` |
