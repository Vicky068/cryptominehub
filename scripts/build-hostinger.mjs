/**
 * Production build helper for Hostinger.
 * Ensures DATABASE_URL exists before prisma generate (no live DB needed).
 */
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const require = createRequire(import.meta.url);
const nextBin = require.resolve("next/dist/bin/next");
const prismaBin = join(root, "node_modules", "prisma", "build", "index.js");

function run(command, args, options = {}) {
  console.info(`[build] ${command} ${args.join(" ")}`);
  const result = spawnSync(command, args, {
    stdio: "inherit",
    cwd: root,
    shell: false,
    ...options,
  });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

run(process.execPath, [join(root, "scripts", "ensure-database-url.mjs")]);
run(process.execPath, [prismaBin, "generate"]);
run(process.execPath, [nextBin, "build"], {
  env: { ...process.env, NODE_ENV: "production" },
});

if (!existsSync(join(root, ".next", "BUILD_ID"))) {
  console.error("[build] Build finished but .next/BUILD_ID is missing.");
  process.exit(1);
}

console.info("[build] Production build ready.");
