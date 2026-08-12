# Database setup — CryptoMineHub

| Layer | Technology |
|-------|------------|
| **Database** | MySQL (MariaDB) |
| **ORM** | [Prisma](https://www.prisma.io/) |
| **Dashboard** | phpMyAdmin |
| **Local server** | XAMPP MySQL on port **3307** |
| **Production** | Hostinger MySQL |

---

## Architecture

```
┌─────────────────┐     Prisma      ┌──────────────────┐
│  Next.js app    │ ──────────────► │  MySQL database  │
│  (CryptoMineHub)│   DATABASE_URL  │  (cryptominehub) │
└─────────────────┘                 └──────────────────┘
                                              ▲
                                              │ browse / manage
                                    ┌─────────┴─────────┐
                                    │    phpMyAdmin     │
                                    └───────────────────┘
```

- The **app** talks to MySQL only through **Prisma** (`src/lib/db.ts`).
- **phpMyAdmin** is a web UI to view tables, run SQL, and import/export — it does not replace Prisma.

---

## Local development (XAMPP)

### 1. Start XAMPP

1. Open **XAMPP Control Panel**
2. Start **MySQL** (configured for port **3307** in `my.ini` if 3306 is in use)
3. Start **Apache** (for phpMyAdmin)

### 2. Create the database

**Option A — phpMyAdmin**

1. Open [http://localhost/phpmyadmin](http://localhost/phpmyadmin)
2. Click **New** → database name: `cryptominehub`
3. Collation: `utf8mb4_unicode_ci`

**Option B — command line**

```bash
mysql -h 127.0.0.1 -P 3307 -u root -e "CREATE DATABASE IF NOT EXISTS cryptominehub CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
```

### 3. Configure environment

Copy env templates:

```bash
cp .env.example .env
cp .env.local.example .env.local
```

Local values (`.env` or `.env.local`):

```env
DB_HOST=127.0.0.1
DB_PORT=3307
DB_USER=root
DB_PASSWORD=
DB_NAME=cryptominehub
DATABASE_URL="mysql://root@127.0.0.1:3307/cryptominehub"
```

### 4. Create tables & seed data

```bash
npm run db:push      # create / update tables from prisma/schema.prisma
npm run db:seed      # admin user + sample data
npm run db:import-products
npm run db:import-parts
npm run db:import-solutions
```

### 5. Verify connection

```bash
npm run db:check
```

### 6. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Default admin** (after seed): `admin@cryptominehub.com` / `ChangeMe123!`

---

## Production (Hostinger)

Hostinger **shared hosting** provides **MySQL + phpMyAdmin**, not PostgreSQL.

### 1. Create MySQL database in hPanel

1. **hPanel** → **Websites** → **Manage** → **Databases** → **MySQL Databases**
2. Create database (e.g. `u123456789_cryptominehub`)
3. Create user and assign it to the database
4. Note: **host**, **user**, **password**, **database name**

On the server, `DB_HOST` is usually `localhost` and port `3306`.

### 2. Set environment variables

In your **Node.js deployment** (Vercel, Hostinger Node app, etc.), set:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=u123456789_cryptomine
DB_PASSWORD=your_password
DB_NAME=u123456789_cryptominehub
DATABASE_URL="mysql://u123456789_cryptomine:your_password@localhost:3306/u123456789_cryptominehub"
AUTH_URL="https://yourdomain.com"
AUTH_SECRET="long-random-secret"
```

See `.env.production.example` for a template.

### 3. Push schema to production

From your machine (with production `DATABASE_URL`), or in a deploy hook:

```bash
npx prisma db push
npm run db:seed
npm run db:import-products
npm run db:import-parts
npm run db:import-solutions
```

Or use **phpMyAdmin** on Hostinger to confirm tables exist after deploy.

### 4. phpMyAdmin on Hostinger

**hPanel** → **Databases** → **Enter phpMyAdmin** → select your database → browse `product`, `user`, etc.

### 5. Image uploads on Hostinger

Admin and seller uploads save files to **`public/uploads/`** on the server (no UploadThing required).

| Folder | Used for |
|--------|----------|
| `public/uploads/products/` | Admin miner images |
| `public/uploads/payment/` | UPI QR code |
| `public/uploads/listings/` | Sell-miner listing photos |

After deploy, ensure folders are writable:

```bash
chmod -R 755 public/uploads
```

Uploaded images are gitignored and persist on the server. If upload fails with a permissions error, check that the Node.js process can write to `public/uploads/`.

---

## Useful commands

| Command | Description |
|---------|-------------|
| `npm run db:check` | Test MySQL connection and list table count |
| `npm run db:push` | Sync Prisma schema → MySQL tables |
| `npm run db:generate` | Regenerate Prisma client |
| `npm run db:seed` | Seed admin + catalog |
| `npm run db:import-products` | Import miners/products JSON |
| `npm run db:import-parts` | Import parts/accessories |
| `npm run db:import-solutions` | Import mining solutions |

---

## Files reference

| File | Purpose |
|------|---------|
| `prisma/schema.prisma` | Table definitions (MySQL provider) |
| `src/lib/db.ts` | Prisma client singleton |
| `src/lib/database-config.ts` | Build URL from `DB_*` variables |
| `.env` | Local secrets (gitignored) |
| `.env.local.example` | XAMPP template |
| `.env.production.example` | Hostinger template |

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| `Can't reach database server` | Start XAMPP MySQL; confirm port 3307 |
| Wrong port | Check XAMPP `my.ini` → `port=3307` |
| Access denied | Verify `DB_USER` / `DB_PASSWORD` |
| Empty site / no products | Run import scripts after `db:push` |
| Hostinger app can't connect | Use hPanel credentials; host is usually `localhost` on server |
| Upload fails on Hostinger | `chmod -R 755 public/uploads`; confirm folders exist |
