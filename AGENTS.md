# Athar project context

## What this project is

Athar is an Arabic-first learning platform for making Islamic studies accessible to different communities. The repository contains a public landing experience, member authentication, and an admin dashboard. Keep user-facing content and layouts RTL and preserve the calm, welcoming visual identity described in [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md).

## Stack and structure

- Next.js App Router with React 19 and strict TypeScript. Route entry points live in `src/app`; route groups separate the public/member experience, dashboard pages, and dashboard login without changing their URL segments.
- `src/features/user-app` contains member-facing landing and auth features. `src/features/dashboard-app` contains admin auth, overview, admin management, QR management, profile, and dashboard components.
- `src/components` holds shared UI, layout, auth, and provider components. Reuse these before creating page-specific equivalents.
- This repository is one Next.js modular monolith with three logical parts: the member-facing app, the admin dashboard, and the backend. The member and admin frontends live in `src/features/user-app` and `src/features/dashboard-app`; the backend is exposed through Next.js route handlers in `src/app/api`.
- Backend-only code lives in `src/server`, organized by domain and responsibility: `auth` and `admin` services, `db` connection/seeding, `models`, and shared `api` response/cookie helpers, plus `books`, `qr`, and `stats` domain services. Keep route handlers thin: parse and validate HTTP input, call a server service, and translate results into HTTP responses. Put database access and domain/business logic in server services, not in route handlers or frontend features.
- Client-side HTTP, auth state, and shared Zod schemas live in `src/lib`. Feature-specific API clients and hooks stay with their feature. Frontend code must call API routes rather than importing server modules.
- Keep API routes aligned with product domains (`/api/auth`, `/api/admin`, and future domain routes). Add a `src/server/<domain>` service when a feature gains persisted/server-side behavior; do not scaffold unused backend modules for UI-only placeholders.
- Use the `@server/*` alias for `src/server`. Never import server modules into `src/components`, `src/features`, or client-side `src/lib` modules; ESLint enforces this boundary.
- MongoDB is accessed through Mongoose. Authentication uses email/password credentials, custom access/refresh tokens, and an HTTP-only refresh-token cookie; preserve the distinction between user and admin roles and the shared refresh behavior. Google OAuth and NextAuth have been removed and are not part of the supported auth flow.
- React Query is provided at the app root for server data and mutations. Zustand's auth store holds client authentication state; avoid duplicating that state elsewhere.

## Route group layout

```
src/app/
├── layout.tsx                  ← root: html lang="ar" dir="rtl", Tajawal font, QueryProvider, AuthBootstrap
├── (user)/
│   ├── (member)/               ← public user-facing pages (Navbar + Footer layout)
│   │   ├── layout.tsx          ← renders Navbar with AuthEntryControl + Footer
│   │   ├── page.tsx            ← landing page (/)
│   │   ├── books/
│   │   │   ├── page.tsx        ← /books — book gallery
│   │   │   └── [id]/page.tsx   ← /books/[id] — book detail
│   ├── login/page.tsx          ← /login  (no Navbar — standalone auth card)
│   └── register/page.tsx       ← /register
├── (dashboard)/
│   ├── layout.tsx              ← AdminGuard + Sidebar
│   └── dashboard/
│       ├── page.tsx            ← redirects to /dashboard/overview
│       ├── overview/page.tsx
│       ├── books/page.tsx
│       ├── admins/page.tsx
│       ├── qr-videos/page.tsx
│       ├── profile/page.tsx
│       └── series/page.tsx     ← redirects to /dashboard/overview (series removed)
├── (dashboard-auth)/
│   └── dashboard/login/page.tsx  ← /dashboard/login (no AdminGuard)
├── api/                        ← all route handlers
└── qr/[slug]/route.ts          ← public QR redirect
```

## Shared auth components

All live in `src/components/auth/` and are consumed by layouts and pages — never re-implement their logic elsewhere.

| Component | Location | Purpose |
|---|---|---|
| `AuthBootstrap` | `components/auth/AuthBootstrap` | Mounted at the root layout. Calls `POST /api/auth/refresh` on app load to silently restore a session from the HTTP-only cookie. Sets `status → authenticated` on success, `status → guest` on failure. Must wrap all children. |
| `AdminGuard` | `components/auth/AdminGuard` | Used by the `(dashboard)` layout. Reads Zustand status; redirects to `/dashboard/login` if not authenticated as admin. Shows a spinner while `status === "checking"`. |
| `AuthPageGuard` | `components/auth/AuthPageGuard` | Wraps login and register pages. Redirects already-authenticated users away (default: `/`). Accepts an optional `redirectTo` map keyed by role (e.g. `{ admin: "/dashboard/overview" }`). Shows a spinner while checking. |
| `AuthEntryControl` | `components/auth/AuthEntryControl` | Rendered inside the user Navbar. Shows a "تسجيل الدخول" button for guests, `<ProfileMenu>` for authenticated users, and nothing while `status === "checking"`. |
| `ProfileMenu` | `components/auth/ProfileMenu` | Dropdown menu shown in the Navbar for authenticated users. |

## Auth store (`src/lib/store/`)

`config.ts` defines the canonical types — import these when you need them:

```ts
type authStatusType = "checking" | "authenticated" | "guest";

type authUserType = {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
};
```

`authStore.ts` (`useAuthStore`) holds `status`, `accessToken`, `expiresAt`, `lastEmail`, and `user`. Use `setSession(token, user)` and `clearSession()` to mutate it. Never write to the store directly from a component; always call these two actions.

## Implemented features

### Admin dashboard
- **Authentication** — email/password login, logout, JWT access + refresh token rotation, `AdminGuard` client guard.
- **Books CRUD** — create, read, update, delete books with PDF and optional cover image. Files stored in `storage/books/` on disk. Full validation (magic-byte checks, size limits). Download count tracked per book (`downloadCount` field, incremented atomically on each PDF download).
- **Admins management** — list admins, create admin, delete admin (cannot self-delete; prevents deleting the last admin).
- **Overview statistics** — live stats fetched from `GET /api/admin/stats`: total books, total admins, total registered users, most-downloaded book with its count.
- **QR codes** — full CRUD at `GET/POST /api/admin/qr` and `PATCH/DELETE /api/admin/qr/[id]`. Each QR has a permanent 8-character slug. Admins can update the destination URL at any time without changing the slug or re-printing the QR. Public redirect at `GET /qr/[slug]` performs a server-side 302 to the stored destination URL. Dashboard UI includes a QR image generator (client-side, via the `qrcode` library) with download-PNG and print actions.
- **Profile** — admin can view and update their name, email, and password at `/dashboard/profile`.

### User app
- **Landing page** — Hero, Problem, Solution, CTA sections; all use design system tokens.
- **Auth** — register (`POST /api/auth/register`), login (`POST /api/auth/user-signin`), logout, silent refresh via `AuthBootstrap`. `AuthPageGuard` wraps `/login` and `/register` to redirect already-authenticated users.
- **Books gallery** (`/books`) — lists all books with search by title, author, and category. Download counts shown per card.
- **Book detail page** (`/books/[id]`) — metadata (author, category, added date, file size, download count), PDF download button.
- **Navigation** — `AuthEntryControl` in the Navbar shows login button for guests and `ProfileMenu` for authenticated users.

## Data models

- **User** (`src/server/models/User.ts`) — name, email, password (bcrypt, `select:false`), role (`user`|`admin`), refreshTokens (`select:false`).
- **Book** (`src/server/models/Book.ts`) — title, description, author, category, coverFileName, coverStorageName, coverContentType, pdfFileName, pdfStorageName, pdfSize, downloadCount (default 0).
- **QrCode** (`src/server/models/QrCode.ts`) — slug (permanent, unique, 8 lowercase alphanumeric), label, destinationUrl. Slug is generated once on creation and never updated.

## API surface

| Method | Route | Auth | Purpose |
|--------|-------|------|---------|
| POST | `/api/auth/register` | — | Register user |
| POST | `/api/auth/user-signin` | — | User login |
| POST | `/api/auth/admin-signin` | — | Admin login |
| POST | `/api/auth/refresh` | cookie | Refresh tokens (used by `AuthBootstrap`) |
| POST | `/api/auth/logout` | — | Logout |
| GET | `/api/books` | — | List all books (public) |
| GET | `/api/books/[id]` | — | Get single book (public) |
| GET | `/api/books/[id]/cover` | — | Serve cover image |
| GET | `/api/books/[id]/download` | user | Download PDF (auth required; increments `downloadCount`) |
| GET | `/api/admin/me` | admin | Get own profile |
| PATCH | `/api/admin/me` | admin | Update own profile (name, email, password) |
| GET | `/api/admin/books` | admin | List books |
| POST | `/api/admin/books` | admin | Create book |
| GET | `/api/admin/books/[id]` | admin | Get book |
| PATCH | `/api/admin/books/[id]` | admin | Update book |
| DELETE | `/api/admin/books/[id]` | admin | Delete book |
| GET | `/api/admin/users` | admin | List admins |
| POST | `/api/admin/users` | admin | Create admin |
| DELETE | `/api/admin/users/[id]` | admin | Delete admin |
| GET | `/api/admin/stats` | admin | Platform statistics |
| GET | `/api/admin/qr` | admin | List QR codes |
| POST | `/api/admin/qr` | admin | Create QR code |
| PATCH | `/api/admin/qr/[id]` | admin | Update QR label/URL |
| DELETE | `/api/admin/qr/[id]` | admin | Delete QR code |
| GET | `/qr/[slug]` | — | Public QR redirect (302) |

## Cancelled / not implemented

- **Series** — removed from scope. The `/dashboard/series` route redirects to `/dashboard/overview`. Do not implement without explicit request.

## Implementation conventions

- Keep App Router pages and layouts server-rendered unless they need browser state or event handlers; mark client components with `"use client"` only when needed.
- Keep frontend behavior in the relevant feature and backend business logic in `src/server` rather than growing route and page components. Use the existing API client, server response/cookie helpers, shared Zod schemas, auth utilities, and Mongoose connection/model patterns.
- Validate request data at API boundaries and return errors using the existing response helpers. Do not expose password or refresh-token fields in user responses.
- Use the `@/` alias for `src/features`, `@server/` for `src/server`, `@@/` for `src`, and `@/lib/` for shared/client libraries. Follow nearby files for imports and naming.
- Preserve strict typing; prefer explicit types and guards over type assertions. Keep changes focused and update directly related documentation when behavior or conventions change.
- Follow the Arabic-first RTL, Tajawal typography, shared semantic tokens, and shared UI patterns in [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md). All UI must use design system tokens (`bg-brand`, `text-ink`, `border-line`, etc.). Do not use raw hex values, `--color-athar-*` CSS variables, or Tailwind color utilities outside the design system palette in new or updated code. Retain accessible labels, focus states, and responsive behavior.

## Local development and checks

- Install dependencies with `npm install`.
- Run the development server with `npm run dev`; production commands are `npm run build` and `npm run start`.
- Run ESLint with `npm run lint`.
- There is no test script currently defined in `package.json`; do not assume a test runner is configured.
- Local database-backed features require `MONGODB_URI` in `.env.local`; token authentication requires the access- and refresh-token secrets. Never commit secrets or local environment files.
- File storage for books lives in `storage/books/` at the project root; this directory is created automatically on first book upload.
