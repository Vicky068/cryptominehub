/**
 * Hostinger / production start helper.
 * - Verifies a production build exists
 * - Binds to 0.0.0.0 on the platform PORT
 */
import { existsSync } from "node:fs";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const buildIdPath = join(root, ".next", "BUILD_ID");

if (!existsSync(buildIdPath)) {
  console.error("[start] Missing production build (.next/BUILD_ID).");
  console.error("[start] Build failed or was not run. Check Hostinger deploy logs.");
  process.exit(1);
}

const port = process.env.PORT || "3000";
const hostname = process.env.HOSTNAME || "0.0.0.0";

const require = createRequire(import.meta.url);
const nextBin = require.resolve("next/dist/bin/next");

console.info(`[start] Next.js → http://${hostname}:${port}`);

const child = spawn(process.execPath, [nextBin, "start", "-p", port, "-H", hostname], {
  cwd: root,
  stdio: "inherit",
  env: { ...process.env, NODE_ENV: "production" },
});

child.on("exit", (code) => {
  process.exit(code ?? 1);
});
