# WOMS Full Upgrade Plan

## Goal

Upgrade the uploaded Digital Office Management System from a demo-heavy UI/API skeleton into a usable, durable office management application that satisfies the supplied OMS checklist as far as the selected local/MySQL-compatible stack allows.

## Implementation approach

- Preserve the existing React/Vite/Express/Drizzle/MySQL-compatible stack and light-blue office UI.
- Preserve the existing email/password application session because it is already part of the submitted system; harden it rather than replacing it.
- Add a repository/service layer that uses Drizzle/MySQL when `DATABASE_URL` is configured and a deterministic in-memory adapter only for tests/demo development.
- Expand the schema and migrations for users, employees, departments, tasks, attendance, leave, documents, document versions, messages, recipients, notifications, audit logs, inventory, settings, and backups.
- Add server-side validation, permission checks, pagination, filtering, status transitions, duplicate protection, date rules, and audit events.
- Implement document upload with validated multipart handling and a storage abstraction. Local development uses a controlled uploads directory; production can select the configured object-storage adapter.
- Implement real API endpoints for each checklist workflow and connect the main frontend flows to those endpoints with loading/error states and graceful empty states.
- Replace static headline numbers with live API values where the corresponding data exists; clearly preserve only non-functional presentation placeholders where a third-party service is unavailable.
- Add API-level tests for authentication, authorization, CRUD persistence behavior, workflow transitions, validation, exports, and backup/restore safety.

## Design decisions

### Design movement
Calm civic-office software: a modern administrative workspace combining Swiss information clarity with soft blue service-design cues.

### Core principles
1. Make the next office action obvious.
2. Keep records legible, auditable, and reversible.
3. Prefer clear validation and useful empty states over silent optimism.
4. Treat permissions and ownership as visible product behavior.

### Color philosophy
Light blue is the base because it signals trust, calm coordination, and dependable public-service operations. Deep ink provides readable contrast; teal confirms successful workflow states; amber highlights attention without alarm; rose is reserved for destructive or rejected states.

### Layout paradigm
A persistent operational rail and wide task canvas. Dense records remain in responsive tables; decision context is surfaced in compact action strips and side-by-side panels rather than decorative dashboard tiles alone.

### Signature elements
- A blue operational rail with a small WOMS mark.
- Status pills that mirror real workflow states.
- Quiet panel headers with clear action controls and audit-friendly timestamps.

### Interaction and animation
Interactions should be quick and calm: subtle hover elevation, short status-color transitions, no decorative motion that delays task completion. Destructive actions use an explicit confirmation step; background refreshes show unobtrusive loading indicators.

### Typography
Use the existing readable sans-serif stack. Headings are compact and high-contrast; labels are short and sentence-case; helper text explains consequence and ownership.

### Brand essence
WOMS is a calm, accountable office workspace for teams that need everyday people, task, document, and approval operations in one place. Personality: dependable, humane, precise.

### Brand voice
Headlines state the operational outcome. CTAs use direct verbs such as “Create employee”, “Clock in”, “Submit request”, and “Review approval”. Example lines: “Keep today’s work moving.” and “Every decision leaves a clear record.”

### Wordmark and color
The existing WOMS mark remains a rounded blue operational monogram. Signature brand color: `#2e8bba`.

## Project structure

- `client/src/`: React shell, pages, forms, API client, filters, and responsive office UI.
- `server/routes/woms.ts`: HTTP contract and role-aware workflow handlers.
- `server/services/`: validation, repository access, storage, reports, audit, and backup services.
- `server/db.ts`: lazy Drizzle/MySQL connection and reusable queries.
- `drizzle/schema.ts`: canonical relational schema.
- `drizzle/*.sql`: additive migrations and constraints.
- `server/*.test.ts`: unit and API workflow tests.
- `client/public/`: route manifest, PWA manifest, service worker, and icon.

## Constraints and assumptions

- The uploaded project already has a configured MySQL-compatible database capability in its originating Webdev project, but this fresh analysis environment may not expose its credentials. Code and migrations will therefore support both configured MySQL and a deterministic test adapter.
- No payment, external email, or destructive database reset is required. Restore is implemented as an explicit, auditable operation and will not delete unknown data without confirmation.
- A real object-storage provider may be unavailable in local execution; the storage interface will make this boundary explicit rather than claiming that metadata-only upload is complete.
