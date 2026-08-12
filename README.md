# CryptoMineHub

B2B marketplace for ASIC mining hardware — new miners, verified used listings, and replacement parts. Built with **Next.js 15**, **PostgreSQL**, and **Prisma**.

## Features

| Area | Description |
|------|-------------|
| **New miners** | Paginated catalog with search, brand/algorithm filters, infinite scroll, and profitability-oriented sorting |
| **Parts & accessories** | Dedicated catalog and product pages (`/parts/[slug]`) with part-specific UI |
| **Used marketplace** | Seller listings with admin approval workflow |
| **Auth** | Email/password + Google OAuth; roles: `USER`, `SELLER`, `ADMIN` |
| **Seller tools** | List used hardware with photo uploads (UploadThing) |
| **Admin** | Live stats and listing moderation |
| **Cart & checkout** | Cart → manual checkout with UPI / QR / bank details (admin-configured) |

## Tech stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript  
- **Database:** PostgreSQL + Prisma 6  
- **Auth:** Auth.js / NextAuth v5 (JWT + Prisma adapter)  
- **UI:** Tailwind CSS, Framer Motion, Lucide  
- **Data fetching:** TanStack Query (client), direct Prisma (server components)  
- **Payments / files:** Stripe, UploadThing  
- **Validation:** Zod  

## Prerequisites

- Node.js 20+  
- PostgreSQL 14+  
- npm  

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env
# Edit .env — at minimum: DATABASE_URL, AUTH_SECRET, AUTH_URL

# 3. Create database and apply schema
createdb cryptominehub   # if needed
npm run db:push

# 4. Seed admin + import product catalog
npm run db:seed
# Or import only:
npm run db:import

# 5. Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Default admin (after seed)

| Field | Default |
|-------|---------|
| Email | `admin@cryptominehub.com` |
| Password | `ChangeMe123!` |

Override with `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` in `.env`.

## Environment variables

Copy `.env.example` to `.env`. Important values:

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | PostgreSQL connection string |
| `AUTH_SECRET` | Session signing — `openssl rand -base64 32` |
| `AUTH_URL` | Public app URL (`http://localhost:3000` locally) |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Optional Google sign-in (see below) |
| `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` | Admin created by `npm run create-admin` |
| `STRIPE_*` | Checkout and webhooks |
| `UPLOADTHING_TOKEN` / `UPLOADTHING_APP_ID` | Seller listing images |
| `UPSTASH_REDIS_*` | Optional API rate limiting |

**Production (e.g. Vercel):** set `DATABASE_URL`, `AUTH_URL` to your live domain, and `AUTH_SECRET`. Server components read the database directly (no loopback HTTP).

### Admin account

```bash
npm run create-admin
# or customize:
SEED_ADMIN_EMAIL=you@example.com SEED_ADMIN_PASSWORD='YourSecurePass' npm run create-admin
```

Default after seed: **admin@cryptominehub.com** / **ChangeMe123!** — sign in at `/login` with **email + password** (not Google). Change the password after first login.

### Google sign-in (optional)

If you see **“Access blocked: This app’s request is invalid”** or **“Authorization Error”** on Google’s page:

1. [Google Cloud Console](https://console.cloud.google.com/) → APIs & Services → **OAuth consent screen**
   - If **Publishing status** is **Testing**, add your Gmail under **Test users**, or publish the app.
2. **Credentials** → OAuth 2.0 Client ID (Web application):
   - **Authorized JavaScript origins:** `http://localhost:3000` (and your production URL)
   - **Authorized redirect URIs:** `http://localhost:3000/api/auth/callback/google` (and `https://your-domain.com/api/auth/callback/google`)
   - If you use both `localhost` and `127.0.0.1`, register **both** origins and redirect URIs.
3. Copy Client ID and Secret into `.env` as `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`.
4. Set `AUTH_URL` to the exact origin you use in the browser (must match redirect URI host — e.g. don’t set `localhost` if you open `http://127.0.0.1:3000`).
5. Restart `npm run dev`.

Locally, Google is hidden until both env vars are set.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Generate Prisma client + production build |
| `npm run start` | Run production server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm run db:push` | Push Prisma schema to database |
| `npm run db:migrate` | Create/apply migrations |
| `npm run db:seed` | Seed admin + import `data/merged-products.json` |
| `npm run db:import` | Import catalog from `data/products.json` |
| `npm run db:build-merged` | Regenerate `data/merged-products.json` from catalog sources |

## Product catalog

All catalog JSON lives under `data/`:

| File | Purpose |
|------|---------|
| `data/products.json` | Main product catalog (import via `db:import`) |
| `data/merged-products.json` | Unified catalog for seed (`db:seed`) — miners, parts, solutions |
| `data/products.miners.json` | Miners-only split (export / targeted import) |
| `data/products.parts.json` | Parts-only split |
| `data/products.solutions.json` | Solution products split |
| `data/mining-solutions.json` | Mining solution records |
| `data/schema.catalog.json` | Schema reference |

Import is **upsert-by-slug**:

```bash
npm run db:seed
# or import only:
npm run db:import
# custom file:
npx tsx scripts/import-products.ts data/merged-products.json
```

## Project structure

```
src/
├── app/                 # Routes (pages + API)
│   ├── api/             # REST handlers (products, listings, auth, checkout, …)
│   ├── miner/[slug]/    # New ASIC miner detail
│   ├── parts/[slug]/    # Parts & accessories detail
│   └── used-miner/[slug]/
├── components/          # UI, marketplace cards, ecommerce
├── features/            # Page-level feature modules
├── lib/                 # DB, auth, mappers, server fetch helpers
├── repositories/        # Prisma data access
├── services/            # Business logic
└── validations/         # Zod schemas
prisma/
├── schema.prisma
└── seed.ts
```

## Main routes

| Path | Description |
|------|-------------|
| `/buy-asic-miners` | New miner marketplace |
| `/mining/hardware` | Parts & accessories grid |
| `/parts/[slug]` | Part / accessory detail |
| `/miner/[slug]` | Miner detail (redirects parts to `/parts/…`) |
| `/used-asic-miners` | Used listings |
| `/sell-miner` | Create used listing (auth required) |
| `/seller` | Seller dashboard |
| `/admin` | Admin overview (stats) |
| `/admin/miners` | CRUD for catalog miners (admin only) |
| `/admin/listings` | Approve seller listings |
| `/admin/orders` | Manage orders & mark paid |
| `/admin/payment` | UPI, QR code, bank details |
| `/checkout` | Place order (sign-in required) |
| `/orders/[id]` | Payment instructions after checkout |
| `/login`, `/register` | Authentication |

## API overview

- `GET /api/products` — list/filter products (`category`, `productTypeIn`, `search`, `sort`, …)  
- `GET /api/products/[slug]` — product detail  
- `GET|POST /api/listings` — used listings (`?mine=true` for current seller)  
- `POST /api/auth/register`, forgot/reset password  
- `GET /api/admin/stats`, `GET|PATCH /api/admin/listings`  
- `POST /api/checkout` — Stripe session (when configured)  

## Auth & roles

- **USER** — browse, cart, inquiries  
- **SELLER** — create used listings, seller dashboard  
- **ADMIN** — moderate listings, view platform stats  

Middleware protects `/admin/*` and `/seller/*`.

## Deployment notes

1. Provision PostgreSQL and set `DATABASE_URL`.  
2. Run `npm run db:push` (or migrations) and `npm run db:import` on the production DB once.  
3. Set `AUTH_URL` to your production origin.  
4. Configure UploadThing and Stripe for full seller/checkout flows.  
5. Edge middleware uses a slim auth config (no Prisma) to stay under platform size limits.

## Manual payments (admin)

1. Sign in as **admin** → `/admin/payment`  
2. Set UPI ID, upload QR image, bank account fields, and buyer instructions  
3. Save — buyers see these on `/orders/[id]` after checkout  
4. **Orders** tab → mark transfers as **Paid** after verification  

Stripe can be enabled later via env vars; checkout currently uses `paymentProvider: manual`.

## Roadmap

- [ ] Stripe checkout (optional, alongside manual)  
- [ ] Buyer order history page  
- [ ] Inquiry/contact form backend  
- [ ] Razorpay (optional, India)  
- [ ] Retire remaining static `lib/data.ts` usage on marketing pages  

## License

Private — all rights reserved unless otherwise specified by the repository owner.
