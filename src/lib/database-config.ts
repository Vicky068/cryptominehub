/**
 * Database stack: MySQL + Prisma.
 * Prisma reads DATABASE_URL; DB_* vars are the source of truth for local (XAMPP) and Hostinger.
 */
export type DatabaseEnvironment = "local" | "production";

export type DatabaseConfig = {
  environment: DatabaseEnvironment;
  host: string;
  port: number;
  user: string;
  password: string;
  name: string;
  url: string;
  dashboard: "phpMyAdmin";
};

function encodePassword(password: string): string {
  return encodeURIComponent(password);
}

/** Build a Prisma-compatible MySQL connection URL from parts. */
export function buildDatabaseUrl(parts: {
  host: string;
  port: number | string;
  user: string;
  password?: string;
  name: string;
}): string {
  const port = String(parts.port);
  const host = parts.host === "localhost" ? "127.0.0.1" : parts.host;
  const user = encodeURIComponent(parts.user);
  const password = parts.password ? encodePassword(parts.password) : "";
  const auth = password ? `${user}:${password}` : user;
  return `mysql://${auth}@${host}:${port}/${parts.name}`;
}

/**
 * Ensure Prisma can connect at runtime.
 * Hostinger panels often set DB_* correctly but DATABASE_URL is missing or truncated — DB_* wins.
 */
export function ensureDatabaseUrl(env: NodeJS.ProcessEnv = process.env): void {
  env.DATABASE_URL = getDatabaseConfig(env).url;
}

/** Read DB_* from env and return a normalized config object. */
export function getDatabaseConfig(env: NodeJS.ProcessEnv = process.env): DatabaseConfig {
  const environment: DatabaseEnvironment =
    env.NODE_ENV === "production" ? "production" : "local";

  const host = env.DB_HOST ?? (environment === "production" ? "localhost" : "127.0.0.1");
  const port = Number(env.DB_PORT ?? (environment === "local" ? "3307" : "3306"));
  const user = env.DB_USER ?? "root";
  const password = env.DB_PASSWORD ?? "";
  const name = env.DB_NAME ?? "cryptominehub";

  const hasDbParts = Boolean(env.DB_USER?.trim() && env.DB_NAME?.trim());
  const url = hasDbParts
    ? buildDatabaseUrl({ host, port, user, password, name })
    : env.DATABASE_URL?.trim() || buildDatabaseUrl({ host, port, user, password, name });

  return {
    environment,
    host: host === "localhost" ? "127.0.0.1" : host,
    port,
    user,
    password,
    name,
    url,
    dashboard: "phpMyAdmin",
  };
}
