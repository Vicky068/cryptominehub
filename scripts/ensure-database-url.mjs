/**
 * Ensures DATABASE_URL is set before Prisma CLI runs.
 * Builds it from DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME when missing.
 */
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

function encodePassword(password) {
  return encodeURIComponent(password);
}

function buildDatabaseUrl({ host, port, user, password, name }) {
  const encodedUser = encodeURIComponent(user);
  const auth = password ? `${encodedUser}:${encodePassword(password)}` : encodedUser;
  return `mysql://${auth}@${host}:${port}/${name}`;
}

function loadEnvFile(filePath) {
  if (!existsSync(filePath)) return;
  const text = readFileSync(filePath, "utf8");
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

const root = resolve(process.cwd());
loadEnvFile(resolve(root, ".env"));
loadEnvFile(resolve(root, ".env.local"));

const host = process.env.DB_HOST ?? "127.0.0.1";
const port = process.env.DB_PORT ?? "3307";
const user = process.env.DB_USER ?? "root";
const password = process.env.DB_PASSWORD ?? "";
const name = process.env.DB_NAME ?? "cryptominehub";

if (!process.env.DATABASE_URL?.trim()) {
  process.env.DATABASE_URL = buildDatabaseUrl({ host, port, user, password, name });
}

console.info(`[db] ${name} @ ${host}:${port} (${user})`);
