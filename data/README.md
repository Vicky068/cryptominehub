# Catalog data

All product and catalog JSON files live here (not in the project root).

| File | Purpose |
|------|---------|
| `products.json` | Main catalog — `npm run db:import` |
| `merged-products.json` | Unified catalog for seed — `npm run db:seed` |
| `products.miners.json` | Miners-only export/split |
| `products.parts.json` | Parts-only export/split |
| `products.solutions.json` | Solution products split |
| `mining-solutions.json` | Mining solution records |
| `schema.catalog.json` | Schema and counts reference |

Static images: `public/images/` (not under `data/`).

Regenerate merged catalog: `npm run db:build-merged`
