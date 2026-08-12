# Architecture — CryptoMineHub

Enterprise-oriented **clean architecture** for Next.js 15 + TypeScript + Prisma + MySQL.

## Layer overview

```
┌─────────────────────────────────────────────────────────────┐
│  app/          Routing only (pages, layouts, API routes)  │
├─────────────────────────────────────────────────────────────┤
│  features/     Feature UI (components, hooks per domain)  │
├─────────────────────────────────────────────────────────────┤
│  components/   Shared design system                         │
├─────────────────────────────────────────────────────────────┤
│  application/  Use cases & orchestration (services)         │
├─────────────────────────────────────────────────────────────┤
│  domain/       Pure transforms (mappers, future entities)   │
├─────────────────────────────────────────────────────────────┤
│  infrastructure/  Database, Prisma, repositories            │
├─────────────────────────────────────────────────────────────┤
│  lib/          Pure utilities (slug, seo, decimal, etc.)   │
└─────────────────────────────────────────────────────────────┘
```

## Dependency rules

| Layer | May import from | Must NOT import |
|-------|-----------------|-----------------|
| `app/` | `application`, `features`, `components`, `lib` | `infrastructure` directly, Prisma |
| `application/` | `domain`, `infrastructure`, `lib` | React, client hooks |
| `domain/` | `lib` (pure utils), `types` | Prisma, React |
| `infrastructure/` | `lib`, Prisma | React, `features` |
| `features/` | `components`, `hooks`, `lib`, client APIs | `application`, Prisma |
| Client hooks | `/api/*` via `marketplace-client` | `application`, `infrastructure` |

All `application/` and `infrastructure/` modules use `import "server-only"`.

## Folder reference

### `src/application/`

Business use cases grouped by domain:

| Module | Responsibility |
|--------|----------------|
| `products/` | Catalog CRUD, facets, cached list queries |
| `listings/` | Used marketplace listings |
| `orders/` | Checkout and order lifecycle |
| `payments/` | Stripe + payment settings |
| `auth/` | Registration, password reset |
| `admin/` | Dashboard aggregates |
| `inquiries/` | Product & contact inquiries |
| `crypto/` | Prices + OTC trade requests |
| `mining/` | Profitability calculator |
| `mining-solutions/` | Solution catalog + import |
| `catalog/` | JSON import pipelines |
| `marketplace/` | Server-side catalog queries for RSC |
| `wishlist/` | User wishlists |
| `reviews/` | Product reviews |

Barrel export: `@/application` or `@/application/index`

### `src/infrastructure/database/`

| Module | Responsibility |
|--------|----------------|
| `prisma.ts` | Prisma client singleton |
| `repositories/*.ts` | One repository per aggregate — only layer that calls Prisma |

Barrel export: `@/infrastructure`

### `src/domain/`

| Module | Responsibility |
|--------|----------------|
| `mappers/` | Prisma/API ↔ DTO ↔ UI model transforms |

### `src/lib/`

Pure utilities only — no Prisma, no React. Legacy paths (`lib/db.ts`, `lib/mappers/*`, `services/*`) re-export from new layers for backward compatibility.

## Data flow

### Server Component page

```
page.tsx → application/marketplace.queries → application/products → repository → Prisma
```

### Client Component (marketplace grid)

```
feature hook → marketplace-client → /api/products → application → repository → Prisma
```

### API route

```
route.ts → withHandler → application/*.service → repository → Prisma
```

## Backward compatibility

These paths still work but delegate to the new layers:

- `@/lib/db` → `@/infrastructure/database/prisma`
- `@/repositories/*` → `@/infrastructure/database/repositories/*`
- `@/lib/mappers/*` → `@/domain/mappers/*`
- `@/services/*` → `@/application/*`
- `@/lib/server/marketplace-fetch` → `@/application/marketplace/marketplace.queries`

Prefer importing from `@/application` and `@/infrastructure` in new code.

## Scripts

`scripts/` remain thin CLI wrappers around `application/catalog` and `application/mining-solutions` import services.

## Next steps (optional)

1. Add repositories for `inquiry`, `admin` aggregates, and import services
2. Route groups in `app/` — `(marketing)`, `(shop)`, `(admin)`
3. Retire `lib/data.ts` static catalog from runtime paths
4. Consolidate client `fetch()` calls into extended `api-client.ts`
