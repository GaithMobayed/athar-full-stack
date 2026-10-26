# Athar project context

## What this project is

Athar is an Arabic-first learning platform for making Islamic studies accessible to different communities. The repository contains a public landing experience, member authentication, and an admin dashboard. Keep user-facing content and layouts RTL and preserve the calm, welcoming visual identity described in [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md).

## Stack and structure

- Next.js App Router with React 19 and strict TypeScript. Route entry points live in `src/app`; route groups separate the public/member experience, dashboard pages, and dashboard login without changing their URL segments.
- `src/features/user-app` contains member-facing landing and auth features. `src/features/dashboard-app` contains admin auth, overview, admin management, and dashboard components.
- `src/components` holds shared UI, layout, auth, and provider components. Reuse these before creating page-specific equivalents.
- This repository is one Next.js modular monolith with three logical parts: the member-facing app, the admin dashboard, and the backend. The member and admin frontends live in `src/features/user-app` and `src/features/dashboard-app`; the backend is exposed through Next.js route handlers in `src/app/api`.
- Backend-only code lives in `src/server`, organized by domain and responsibility: `auth` and `admin` services, `db` connection/seeding, `models`, and shared `api` response/cookie helpers. Keep route handlers thin: parse and validate HTTP input, call a server service, and translate results into HTTP responses. Put database access and domain/business logic in server services, not in route handlers or frontend features.
- Client-side HTTP, auth state, and shared Zod schemas live in `src/lib`. Feature-specific API clients and hooks stay with their feature. Frontend code must call API routes rather than importing server modules.
- Keep API routes aligned with product domains (`/api/auth`, `/api/admin`, and future domain routes). Add a `src/server/<domain>` service when a feature gains persisted/server-side behavior; do not scaffold unused backend modules for UI-only placeholders.
- Use the `@server/*` alias for `src/server`. Never import server modules into `src/components`, `src/features`, or client-side `src/lib` modules; ESLint enforces this boundary.
- MongoDB is accessed through Mongoose. Authentication uses email/password credentials, custom access/refresh tokens, and an HTTP-only refresh-token cookie; preserve the distinction between user and admin roles and the shared refresh behavior. Google OAuth and NextAuth have been removed and are not part of the supported auth flow.
- React Query is provided at the app root for server data and mutations. Zustand's auth store holds client authentication state; avoid duplicating that state elsewhere.

## Implementation conventions

- Keep App Router pages and layouts server-rendered unless they need browser state or event handlers; mark client components with `"use client"` only when needed.
- Keep frontend behavior in the relevant feature and backend business logic in `src/server` rather than growing route and page components. Use the existing API client, server response/cookie helpers, shared Zod schemas, auth utilities, and Mongoose connection/model patterns.
- Validate request data at API boundaries and return errors using the existing response helpers. Do not expose password or refresh-token fields in user responses.
- Use the `@/` alias for `src/features`, `@server/` for `src/server`, `@@/` for `src`, and `@/lib/` for shared/client libraries. Follow nearby files for imports and naming.
- Preserve strict typing; prefer explicit types and guards over type assertions. Keep changes focused and update directly related documentation when behavior or conventions change.
- Follow the Arabic-first RTL, Tajawal typography, shared semantic tokens, and shared UI patterns in [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md). Retain accessible labels, focus states, and responsive behavior.

## Local development and checks

- Install dependencies with `npm install`.
- Run the development server with `npm run dev`; production commands are `npm run build` and `npm run start`.
- Run ESLint with `npm run lint`.
- There is no test script currently defined in `package.json`; do not assume a test runner is configured.
- Local database-backed features require `MONGODB_URI` in `.env.local`; token authentication requires the access- and refresh-token secrets. Never commit secrets or local environment files.
- Some dashboard screens are UI-only placeholders and use mock or browser-local data. Do not treat them as persistent backend features; when persistence is requested, define the domain model and storage requirements, then add matching API routes and `src/server/<domain>` services.
