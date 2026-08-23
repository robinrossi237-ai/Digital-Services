# Replit.md

## Overview

This is a **French-language developer group portfolio platform** called "DigitalServices." It features a public-facing website (vitrine) showcasing the group's projects, team members, blog articles, and services, along with a protected admin dashboard for content management. The platform is built as a full-stack TypeScript application with a React frontend and Express backend, using SQLite for data persistence.

The site serves two audiences:
1. **Public visitors** — can browse the homepage, projects, team, blog, and contact pages
2. **Admin users** — can log in to manage members, projects, articles, messages, and services via a dashboard

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend (React + Vite)
- **Location:** `client/` directory
- **Framework:** React 18 with TypeScript, bundled by Vite
- **Routing:** `wouter` (lightweight client-side router) — routes defined in `client/src/App.tsx`
- **State/Data Fetching:** `@tanstack/react-query` for server state management. Custom hooks in `client/src/hooks/` wrap API calls (e.g., `use-auth.ts`, `use-content.ts`)
- **UI Components:** shadcn/ui (new-york style) with Radix UI primitives, located in `client/src/components/ui/`. Configuration in `components.json`
- **Styling:** Tailwind CSS with CSS variables for theming (professional blue & white theme). Custom fonts: Outfit (display) and Inter (body). Styles in `client/src/index.css`
- **Animations:** `framer-motion` for page transitions and scroll animations, `react-simple-typewriter` for hero typing effect
- **Forms:** `react-hook-form` with `zod` validation via `@hookform/resolvers`
- **Path aliases:** `@/` maps to `client/src/`, `@shared/` maps to `shared/`, `@assets/` maps to `attached_assets/`

### Pages
- `/` — Home (hero section with typewriter, services, featured projects)
- `/projects` — Project portfolio with tech filtering and search
- `/team` — Team members grid
- `/blog` — Blog articles with search/tag filtering
- `/contact` — Contact form (sends messages to backend)
- `/login` — Admin login page
- `/admin` — Protected admin dashboard (tabbed interface for managing messages, projects, articles, members)

### Backend (Express 5)
- **Location:** `server/` directory
- **Runtime:** Node.js with `tsx` for TypeScript execution
- **Entry point:** `server/index.ts` creates an HTTP server with Express
- **API routes:** Defined in `server/routes.ts`, all prefixed with `/api/`
- **Route contracts:** `shared/routes.ts` defines API route shapes (paths, input schemas, response schemas) using Zod — shared between frontend and backend
- **Authentication:** Session-based auth using `express-session` with `memorystore`. Sessions stored in memory (not persistent across restarts). Simple username/password check (plain text, no hashing — development only). Admin credentials: `admin` / `admin123`
- **Static serving:** In production, `server/static.ts` serves the built Vite output from `dist/public/` with SPA fallback
- **Dev server:** `server/vite.ts` sets up Vite dev middleware with HMR

### Data Layer
- **Database:** SQLite (local file), configured via `DATABASE_URL` (defaults to `file:./sqlite.db`)
- **ORM:** Drizzle ORM with `drizzle-orm/libsql`
- **Schema:** Defined in `shared/schema.ts` using Drizzle's `sqliteTable` definitions
- **Tables:** `users`, `members`, `projects`, `articles`, `messages`, `services`, `media`
- **Schema validation:** `drizzle-zod` generates Zod schemas from Drizzle table definitions for input validation
- **Migrations:** Managed via `drizzle-kit push` (schema push approach, not migration files). Config in `drizzle.config.ts`
- **Storage layer:** `server/storage.ts` defines an `IStorage` interface and `DatabaseStorage` class implementing CRUD operations for all entities

### Shared Code
- **Location:** `shared/` directory
- **`shared/schema.ts`** — Database table definitions and insert schemas (used by both server and client types)
- **`shared/routes.ts`** — API route contract definitions with Zod schemas (paths, methods, input/output types)

### Build Process
- **Dev:** `npm run dev` runs `tsx server/index.ts` with Vite dev middleware
- **Build:** `npm run build` runs `script/build.ts` which:
  1. Builds the client with Vite (output to `dist/public/`)
  2. Bundles the server with esbuild (output to `dist/index.cjs`)
  3. Selectively bundles server dependencies from an allowlist to reduce cold start syscalls
- **Production:** `npm start` runs `node dist/index.cjs`
- **Type checking:** `npm run check` runs `tsc` with no emit
- **DB sync:** `npm run db:push` pushes schema to database

## External Dependencies

### Database
- **SQLite** — Primary local data store (`sqlite.db` by default)
- **Driver:** `@libsql/client` via Drizzle `libsql` adapter

### Key NPM Packages
- **Frontend:** React, wouter, @tanstack/react-query, framer-motion, react-simple-typewriter, react-hook-form, zod, recharts, embla-carousel-react, react-day-picker, vaul, cmdk, input-otp
- **UI:** shadcn/ui component system (Radix UI primitives, Tailwind CSS, class-variance-authority, clsx, tailwind-merge, lucide-react icons)
- **Backend:** Express 5, express-session, memorystore, drizzle-orm, drizzle-zod, drizzle-kit
- **Build tools:** Vite, esbuild, tsx, TypeScript, PostCSS, autoprefixer
- **Replit plugins:** @replit/vite-plugin-runtime-error-modal, @replit/vite-plugin-cartographer, @replit/vite-plugin-dev-banner

### Environment Variables
- `DATABASE_URL` — Optional DB URL (default: `file:./sqlite.db`)
- `SESSION_SECRET` — Session encryption secret (falls back to `"dev-secret"`)
- `NODE_ENV` — Controls production vs development behavior

### Static Assets
- Logo image at `attached_assets/Logo-comunaute-V2_1771414329793.png`

## Data Migration

### Import from PostgreSQL JSON export to SQLite
- Command: `npm run db:import -- ./path/to/export.json`
- Append mode (no cleanup): `npm run db:import -- ./path/to/export.json --append`

Accepted JSON shapes:
1. Root object keyed by table names
   - Example: `{ "users": [...], "members": [...], "projects": [...] }`
2. Root object with `tables`
   - Example: `{ "tables": { "users": [...], "members": [...] } }`
3. Array of table descriptors
   - Example: `[ { "table": "users", "rows": [...] }, { "table": "members", "rows": [...] } ]`

Notes:
- Table keys can include schema prefixes (e.g. `public.users`).
- Date strings/numbers are converted to Date objects for SQLite timestamp fields.
- PostgreSQL array string formats like `"{a,b,c}"` are converted to JSON arrays for SQLite.
