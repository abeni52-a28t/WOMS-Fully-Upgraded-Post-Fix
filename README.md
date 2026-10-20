# Digital Office Management System (WOMS)

WOMS is a responsive React + TypeScript office operations workspace backed by Node.js/Express REST endpoints. It uses a calm light-blue visual system, real login, role-aware navigation, durable records, workflow status controls, document upload validation, audit trails, reports, and recovery snapshots.

## Stack

- **Frontend:** React 19, TypeScript, Vite, Lucide icons, responsive light-blue office UI.
- **Backend:** Node.js, Express, RESTful JSON APIs, signed HTTP-only application sessions, role middleware.
- **Data:** Durable repository persisted to `WOMS_DATA_FILE` (defaults to `data/woms.json`) with the existing MySQL-compatible Drizzle schema and migrations under `drizzle/` available for managed database deployment.
- **Files:** Manus storage adapter when configured; otherwise controlled local uploads under `WOMS_UPLOAD_DIR` or `data/uploads`.
- **PWA:** `client/public/manifest.webmanifest`, `client/public/sw.js`, and `client/public/manus-routes.json`.

## Run locally

```bash
pnpm install
cp .env.example .env
# pnpm db:migrate       # when DATABASE_URL is configured
pnpm dev
```

The development server listens on `0.0.0.0:3000` by default. Check readiness at `GET /api/health`.

## Demo accounts

All demo accounts use password `WomsDemo!24`:

| Email | Role |
|---|---|
| `amina@woms.local` | Administrator |
| `mekdes@woms.local` | Manager |
| `dawit@woms.local` | HR Officer |
| `sara@woms.local` | Employee |
| `yonas@woms.local` | Auditor |

The application starts at a real login screen. The session contract is implemented at `/api/auth/login`, `/api/auth/logout`, and `/api/auth/me`, with bcrypt cost 12 password verification, signed HTTP-only `webdev_app_session` cookies, a five-attempt lockout, 30-minute expiry, and role middleware. In production, `WOMS_SESSION_SECRET` is required.

## Completed workflow coverage

- **Authentication:** login, logout, account creation, duplicate-email protection, password hashing, inactive accounts, failed-attempt lockout, expiry, and protected endpoints.
- **RBAC:** Administrator, Manager, HR Officer, Employee, and Auditor roles with server-side permissions and role-aware navigation.
- **Employees:** searchable directory, department/job fields, add/update workflow, status and history fields, and pagination-ready API responses.
- **Attendance:** clock-in/out, duplicate prevention, timestamp recording, calculated working hours, late detection, history, filtering, and authorized correction.
- **Leave:** leave type, date range, reason, automatic duration, balance, employee submission, HR/manager decisions, comments, notifications, and history.
- **Tasks:** assignment, description, priority, deadline, ownership filtering, validated status transitions, completion timestamps, and assignment notifications.
- **Documents:** real browser upload payloads, file type/size validation, title/category/department/confidentiality/tags, authorized search, approval/rejection, deletion, and versions.
- **Messaging:** private sender/recipient history, subject/body, recipient selection, unread state, and new-message notifications.
- **Notifications:** generated task/leave/message events, unread filtering, and mark-read actions.
- **Reports:** live rows and CSV exports for employees, attendance, leave, tasks, documents, and audit data.
- **Audit:** actor, action, affected table/record, timestamp, IP field, and old/new snapshots.
- **Administration:** user/role management, policy settings, inventory, health status, backups, restore preview, and explicit restore confirmation.

## Persistence and files

By default, records are written atomically to `data/woms.json`. Set these variables for a deployment:

```env
WOMS_SESSION_SECRET=replace-with-a-long-random-secret
WOMS_DATA_FILE=/var/lib/woms/woms.json
WOMS_UPLOAD_DIR=/var/lib/woms/uploads
```

When Manus storage variables are available, document bytes use the configured storage adapter. Otherwise the application serves controlled local uploads at `/uploads/*`. Do not use an ephemeral container filesystem for production records; use durable storage or the managed database adapter.

## Backup and recovery

`GET /api/backups/:id/download` exports a complete application snapshot. `POST /api/backups/restore-preview` shows the confirmation contract. `POST /api/backups/restore` requires `{ "confirm": true, "snapshot": <verified snapshot> }`, validates the snapshot shape, replaces the repository, and writes an audit event. The system does not silently reset data.

## Tests and production build

```bash
pnpm check
pnpm test
pnpm build
pnpm start
```

The test suite covers platform compatibility plus WOMS login, password rules, duplicate account protection, leave duration validation, task ownership, and status transitions. Do not commit `.env`, secrets, generated `data/`, or uploaded files.


## Completion update

The current build includes the remaining checklist completion work and has passed the final automated and production smoke validation:

- Account activation and email-verification state with a one-time activation token endpoint (`GET /api/auth/activate/:token`). In production, connect this token to the organization's email provider.
- Optional MySQL state synchronization through `DATABASE_URL`; the `woms_state` table is created automatically and the local JSON repository remains a safe fallback for development.
- Native report downloads: CSV, Excel-compatible `.xls`, and PDF (`/api/reports/:type/export?format=csv|xls|pdf`).
- Unified scoped search (`GET /api/search?q=...`) across employees, tasks, documents, and messages.
- Document download and version-history controls in the UI.
- Attendance month and employee filters, role-correct navigation, task assignee directory selection, and employee self-service profile editing.
- Backups now include available local document bytes and restore them with safe filenames; restore still requires administrator confirmation.

### Activation flow

1. An administrator creates a user in **System settings**.
2. WOMS creates the account as **Inactive** and displays the activation token in the administrator confirmation.
3. The organization's email adapter should send the link `/api/auth/activate/<token>` to the new user.
4. The user activates the account and can then sign in.

For MySQL, copy `.env.example`, set `DATABASE_URL` and a long random `WOMS_SESSION_SECRET`, then run `pnpm db:migrate` followed by `pnpm build && pnpm start`.


For the evidence-based checklist recheck and deployment-dependent items, see `WOMS-checklist-final-update.md` in the handoff bundle.


The latest post-fix checklist validation is included in `OMS-checklist-post-fix.md`.
