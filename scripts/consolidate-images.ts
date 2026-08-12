/**
 * Organize and maintain static images under public/images/:
 *
 * public/images/
 *   site/          — favicon, hero, placeholder, regions
 *   marketing/     — about page assets
 *   brands/        — bitmain, whatsminer, goldshell, …
 *   parts/         — spare parts photos
 *   solutions/     — mining solution photos
 *   _manifests/    — import manifests
 *
 * User uploads stay in public/uploads/
 */
import path from "path";
import { access, copyFile, mkdir, readdir, readFile, rename, rm, writeFile } from "fs/promises";
import { remapImageUrl } from "../src/lib/image-paths";
import { CATALOG_FILES } from "../src/lib/catalog-paths";

const ROOT = process.cwd();
const PUBLIC_IMAGES = path.join(ROOT, "public", "images");

const SITE_FILES = new Set(["favicon.png", "hero.png", "placeholder.webp", "regions-hero.webp"]);

const BRAND_DIRS = new Set([
  "avalon",
  "bitdeer",
  "bitmain",
  "bitmain-com",
  "bombax",
  "colengine",
  "dragonball",
  "elphapex",
  "fluminer",
  "goldshell",
  "ibelink",
  "iceriver",
  "ipollo",
  "jasminer",
  "other-brand",
  "pinecone",
  "solo-miner",
  "volcminer",
  "whatsminer",
]);

async function exists(filePath: string) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function ensureDir(dir: string) {
  await mkdir(dir, { recursive: true });
}

async function copyIfMissing(src: string, dest: string) {
  if (!(await exists(src))) return false;
  await ensureDir(path.dirname(dest));
  if (await exists(dest)) return true;
  await copyFile(src, dest);
  return true;
}

async function moveIfExists(src: string, dest: string) {
  if (!(await exists(src))) return false;
  await ensureDir(path.dirname(dest));
  if (await exists(dest)) return true;
  await rename(src, dest);
  return true;
}

function remapDeep(value: unknown): unknown {
  if (typeof value === "string") return remapImageUrl(value);
  if (Array.isArray(value)) return value.map(remapDeep);
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = remapDeep(v);
    return out;
  }
  return value;
}

async function walkJsonFiles(dir: string): Promise<string[]> {
  const out: string[] = [];
  if (!(await exists(dir))) return out;
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walkJsonFiles(full)));
    else if (entry.name.endsWith(".json")) out.push(full);
  }
  return out;
}

async function updateJsonFile(filePath: string) {
  const raw = await readFile(filePath, "utf8");
  const parsed = JSON.parse(raw) as unknown;
  const next = remapDeep(parsed);
  const text = `${JSON.stringify(next, null, 2)}\n`;
  if (text !== raw) {
    await writeFile(filePath, text, "utf8");
    return true;
  }
  return false;
}

async function replaceInFile(filePath: string, replacements: Array<[string, string]>) {
  if (!(await exists(filePath))) return false;
  let text = await readFile(filePath, "utf8");
  let changed = false;
  for (const [from, to] of replacements) {
    if (text.includes(from)) {
      text = text.split(from).join(to);
      changed = true;
    }
  }
  if (changed) await writeFile(filePath, text, "utf8");
  return changed;
}

async function consolidateFilesystem() {
  await ensureDir(path.join(PUBLIC_IMAGES, "site"));
  await ensureDir(path.join(PUBLIC_IMAGES, "marketing"));
  await ensureDir(path.join(PUBLIC_IMAGES, "brands"));
  await ensureDir(path.join(PUBLIC_IMAGES, "parts"));
  await ensureDir(path.join(PUBLIC_IMAGES, "solutions"));
  await ensureDir(path.join(PUBLIC_IMAGES, "_manifests"));

  const stats = { site: 0, marketing: 0, brands: 0, parts: 0, solutions: 0, manifests: 0 };

  for (const file of SITE_FILES) {
    const moved = await moveIfExists(path.join(PUBLIC_IMAGES, file), path.join(PUBLIC_IMAGES, "site", file));
    if (moved) stats.site += 1;
  }

  await moveIfExists(path.join(PUBLIC_IMAGES, "about"), path.join(PUBLIC_IMAGES, "marketing"));
  if (await exists(path.join(PUBLIC_IMAGES, "marketing"))) stats.marketing += 1;

  for (const brand of BRAND_DIRS) {
    const pubBrand = path.join(PUBLIC_IMAGES, brand);
    const destBrand = path.join(PUBLIC_IMAGES, "brands", brand);
    if (await exists(pubBrand)) {
      await ensureDir(destBrand);
      const files = await readdir(pubBrand, { withFileTypes: true });
      for (const f of files) {
        const src = path.join(pubBrand, f.name);
        const dest = path.join(destBrand, f.name);
        if (f.isDirectory()) {
          await copyTree(src, dest);
        } else {
          await copyIfMissing(src, dest);
        }
        stats.brands += 1;
      }
    }
  }

  return stats;
}

async function copyTree(srcDir: string, destDir: string) {
  await ensureDir(destDir);
  const entries = await readdir(srcDir, { withFileTypes: true });
  for (const entry of entries) {
    const src = path.join(srcDir, entry.name);
    const dest = path.join(destDir, entry.name);
    if (entry.isDirectory()) await copyTree(src, dest);
    else await copyIfMissing(src, dest);
  }
}

async function updateSourceCode() {
  const replacements: Array<[string, string]> = [
    ["/images/hero.png", "/images/site/hero.png"],
    ["/images/placeholder.webp", "/images/site/placeholder.webp"],
    ["/images/favicon.png", "/images/site/favicon.png"],
    ["/images/regions-hero.webp", "/images/site/regions-hero.webp"],
    ["/images/about/", "/images/marketing/"],
    ["/images/bitmain/", "/images/brands/bitmain/"],
    ["/images/whatsminer/", "/images/brands/whatsminer/"],
    ["/images/goldshell/", "/images/brands/goldshell/"],
    ["/images/iceriver/", "/images/brands/iceriver/"],
  ];

  const srcDir = path.join(ROOT, "src");
  const files = await walkSourceFiles(srcDir);
  let changed = 0;
  for (const file of files) {
    if (await replaceInFile(file, replacements)) changed += 1;
  }
  return changed;
}

async function cleanupBrandManifestDuplicates() {
  const duplicates = [
    path.join(PUBLIC_IMAGES, "brands", "bitmain", "official-match-manifest.json"),
    path.join(PUBLIC_IMAGES, "brands", "bitmain-com", "manifest.json"),
    path.join(PUBLIC_IMAGES, "brands", "goldshell", "official", "manifest.json"),
    path.join(PUBLIC_IMAGES, "brands", "whatsminer", "official", "manifest.json"),
    path.join(PUBLIC_IMAGES, "brands", "iceriver", "manifest.json"),
  ];

  let removed = 0;
  for (const file of duplicates) {
    if (await exists(file)) {
      await rm(file, { force: true });
      removed += 1;
    }
  }

  for (const dir of [
    path.join(PUBLIC_IMAGES, "brands", "goldshell", "official"),
    path.join(PUBLIC_IMAGES, "brands", "whatsminer", "official"),
  ]) {
    if (await exists(dir)) {
      const remaining = await readdir(dir);
      if (!remaining.length) {
        await rm(dir, { recursive: true, force: true });
      }
    }
  }

  return removed;
}

async function walkSourceFiles(dir: string): Promise<string[]> {
  const out: string[] = [];
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walkSourceFiles(full)));
    else if (/\.(tsx?|css)$/.test(entry.name)) out.push(full);
  }
  return out;
}

async function main() {
  console.info("Consolidating images into public/images/ …\n");

  const fsStats = await consolidateFilesystem();
  console.info("Filesystem:", fsStats);

  const jsonTargets = [
    CATALOG_FILES.merged,
    path.join(ROOT, "data", "products.json"),
    path.join(ROOT, "data", "products.miners.json"),
    path.join(ROOT, "data", "products.parts.json"),
    path.join(ROOT, "data", "products.solutions.json"),
    path.join(ROOT, "data", "mining-solutions.json"),
    ...(await walkJsonFiles(path.join(PUBLIC_IMAGES, "_manifests"))),
  ];

  let jsonUpdated = 0;
  for (const file of jsonTargets) {
    if (await exists(file) && (await updateJsonFile(file))) jsonUpdated += 1;
  }
  console.info(`JSON files updated: ${jsonUpdated}`);

  const srcUpdated = await updateSourceCode();
  console.info(`Source files updated: ${srcUpdated}`);

  const readme = `# CryptoMineHub Images

All static images live under \`public/images/\` (single source of truth).

| Folder | Purpose |
|--------|---------|
| \`site/\` | favicon, hero, placeholder, regions |
| \`marketing/\` | About & landing page assets |
| \`brands/\` | Miner brand photos (bitmain, whatsminer, …) |
| \`parts/\` | Parts & accessories photos |
| \`solutions/\` | Mining solution photos |
| \`_manifests/\` | Import manifests (do not delete) |

User uploads: \`public/uploads/\` (listings, payment QR, mirrored catalog).

Regenerate paths: \`npm run images:consolidate\`
`;

  await writeFile(path.join(PUBLIC_IMAGES, "README.md"), readme, "utf8");

  const legacyPublicDirs = ["about", "bitmain", "goldshell", "iceriver", "whatsminer"];
  let removed = 0;
  for (const dir of legacyPublicDirs) {
    const full = path.join(PUBLIC_IMAGES, dir);
    if (await exists(full)) {
      await rm(full, { recursive: true, force: true });
      removed += 1;
    }
  }
  console.info(`Removed ${removed} legacy duplicate folders from public/images/`);

  const manifestDupes = await cleanupBrandManifestDuplicates();
  console.info(`Removed ${manifestDupes} duplicate brand manifest files (canonical: public/images/_manifests/)`);

  console.info("\nDone. See public/images/README.md");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
