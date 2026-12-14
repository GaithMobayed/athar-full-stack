# أثر | Athar

An Arabic-first learning platform designed to make Islamic studies accessible, engaging, and beautifully structured across communities.

---

## Features

- **Arabic-First & RTL Design**: Built from the ground up with Arabic typography (Tajawal font) and RTL layouts, adhering to a calm, welcoming visual identity.
- **Member-Facing App**:
  - Landing experience, authentication (`/login`, `/register`), and user profile management.
  - Book gallery with search across titles, authors, and categories.
  - Book detail view with rich metadata and secure PDF downloads (tracking download counts).
- **Admin Dashboard**:
  - Secure admin authentication (`/dashboard/login`) protected by `AdminGuard`.
  - Comprehensive Overview Statistics (total books, admins, users, most-downloaded books).
  - Books CRUD with file upload validation (PDFs and cover images stored locally with magic-byte checks).
  - Admins management (create, list, delete admins with safety guards against self-deletion and orphan states).
  - QR Code management & generator (permanent 8-character slugs, dynamic destination URL updates, PNG download and print tools, public redirect at `/qr/[slug]`).
- **Profile Settings**: Admin profile update (name, email, password).

---

## Tech Stack

- **Framework**: Next.js App Router (React 19, TypeScript)
- **Database & ODM**: MongoDB with Mongoose
- **State Management & Data Fetching**: Zustand (Auth state), TanStack React Query (Server state)
- **Styling**: Tailwind CSS v4
- **Validation**: Zod & React Hook Form
- **Authentication**: JWT access + refresh token rotation with HTTP-only cookies

---

## Project Structure

```
src/
├── app/                  # Next.js App Router routes (API handlers, pages, layouts)
├── components/           # Shared UI, auth components, layouts
├── features/             # Feature modules (user-app, dashboard-app)
├── lib/                  # Shared client utilities, store, Zod schemas
└── server/               # Backend domain services, models, and DB connection
```

---

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- MongoDB instance (local or Atlas)

### Installation

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables:
   Copy `.env.example` to `.env.local` and set your MongoDB URI and JWT secrets:
   ```env
   MONGODB_URI=mongodb://localhost:27017/athar
   JWT_ACCESS_SECRET=your_access_secret_here
   JWT_REFRESH_SECRET=your_refresh_secret_here
   ```

3. Seed the database (optional):
   ```bash
   npm run seed
   ```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run lint`: Run ESLint checks
- `npm run seed`: Seed database models
