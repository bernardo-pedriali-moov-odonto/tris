# Replit.md

## Current campaign

The active page is TRIS Odontologia e Harmonização's year-end campaign, replacing the legacy clinic presentation described below. All campaign configuration is in `client/src/config/siteConfig.ts`; asset filenames, supplied images and pending media are documented in root `GUIA_ASSETS.md`. The active home page renders only TRIS components.

`POST /api/leads` validates the shared campaign schema and persists in the existing PostgreSQL `inquiries` store: interest is stored in `service`, while period and contact consent metadata are stored in `message` as JSON. It never uses an ephemeral JSON file. The old `/api/inquiries` endpoint is preserved for compatibility. Run campaign regression checks using `npx tsx --test server/leads.test.ts`.

The public page now uses WhatsApp-only contact, with no registration form or testimonial section. Existing lead endpoints and stored contacts are retained, but the public page does not submit leads. Official WhatsApp, CRO, address, hours and patient-authorized media are still pending client input. Unconfigured WhatsApp links route to the contact section, which explains that the official number is pending, instead of using a fictional number. Never represent pending patient media as real published outcomes.

The remaining overview is historical context from the previous website.

## Overview

This is a one-page website for "Nuráli Odontologia" (originally spec'd as "Unionn Odontologia"), a premium dental clinic located in Sarandi, PR, Brazil. The site is a sophisticated, elegant landing page with sections for Hero, About, Treatments, Specialist, Testimonials, FAQ, Contact, and Footer. It features a contact form that submits inquiries to a PostgreSQL database, and a floating WhatsApp button as the primary CTA. The content is entirely in Brazilian Portuguese.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend

- **Framework**: React 18 with TypeScript, bundled by Vite
- **Routing**: Wouter (lightweight client-side router) — currently only two routes: Home (`/`) and a 404 catch-all
- **UI Components**: shadcn/ui (new-york style) built on Radix UI primitives with Tailwind CSS
- **Styling**: Tailwind CSS with CSS custom properties for theming. The design uses a premium palette: beige/creme background (`#F5F0E8`), dark green/moss secondary (`#3A4A3A`), gold/champagne primary (`#C9A96E`), dark footer (`#2A2A2A`)
- **Typography**: Playfair Display (serif, for headings via `--font-display`) and Inter (sans-serif, for body via `--font-sans`). Fonts loaded from Google Fonts
- **Animations**: Framer Motion for scroll-triggered fade-in animations (via `FadeIn` component)
- **Icons**: Lucide React
- **Forms**: React Hook Form with Zod validation (via `@hookform/resolvers/zod`)
- **Data Fetching**: TanStack React Query for mutations (contact form submission)
- **State Management**: No global state management — the app is a simple one-page site
- **Path Aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`, `@assets/` maps to `attached_assets/`

### Backend

- **Runtime**: Node.js with Express 5
- **Language**: TypeScript, executed via `tsx` in development
- **API Structure**: Single REST endpoint `POST /api/inquiries` for contact form submissions
- **Route Contract**: Shared route definitions in `shared/routes.ts` using Zod schemas for input validation and response typing — both client and server reference the same contract
- **Development Server**: Vite dev server runs as middleware on the Express server with HMR support
- **Production Build**: Vite builds the client to `dist/public`, esbuild bundles the server to `dist/index.cjs`
- **Static Serving**: In production, Express serves the built client files and falls back to `index.html` for SPA routing

### Data Storage

- **Database**: PostgreSQL via `DATABASE_URL` environment variable
- **ORM**: Drizzle ORM with `drizzle-zod` for automatic Zod schema generation from table definitions
- **Schema**: Single table `inquiries` with fields: `id` (serial), `name` (text), `phone` (text), `service` (text, optional), `message` (text, optional), `createdAt` (timestamp)
- **Migrations**: Managed via `drizzle-kit push` command (`npm run db:push`)
- **Connection**: `pg` Pool connecting to PostgreSQL

### Key Design Decisions

1. **Shared schema and route contracts** (`shared/` directory): Both client and server import from the same Zod schemas and route definitions, ensuring type safety across the full stack
2. **One-page SPA architecture**: All content sections are components rendered on a single Home page, with anchor-link navigation (`#hero`, `#about`, etc.)
3. **WhatsApp as primary CTA**: The floating WhatsApp button and multiple CTA buttons link to WhatsApp rather than the contact form, which serves as a fallback
4. **No authentication**: This is a public-facing marketing site with no user accounts or protected routes

## External Dependencies

- **PostgreSQL**: Required database, connection via `DATABASE_URL` environment variable. Must be provisioned before the app can start
- **Google Fonts**: Playfair Display and Inter loaded via CSS `@import` and HTML `<link>` tags
- **Unsplash**: Stock images referenced via URLs in component code (e.g., clinic interior photo in About section)
- **WhatsApp**: External link to `wa.me/5544999999999` (placeholder number) for the floating CTA and various buttons
- **Replit Plugins**: `@replit/vite-plugin-runtime-error-modal`, `@replit/vite-plugin-cartographer`, and `@replit/vite-plugin-dev-banner` used in development when running on Replit