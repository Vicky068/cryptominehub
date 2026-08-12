import "server-only";

import { unstable_cache } from "next/cache";
import type { z } from "zod";
import { mapProductListItem } from "@/domain/mappers/product-mapper";
import { productRepository } from "@/infrastructure/database/repositories/product-repository";
import type { productFilterSchema } from "@/validations/product";

type Filters = z.infer<typeof productFilterSchema>;

async function listFromDb(filters: Filters) {
  const [products, total] = await productRepository.findMany(filters);
  return {
    items: products.map(mapProductListItem),
    meta: {
      page: filters.page,
      limit: filters.limit,
      total,
      totalPages: Math.ceil(total / filters.limit),
    },
  };
}

export function getCachedProductList(filters: Filters) {
  const cacheKey = JSON.stringify(filters);
  return unstable_cache(() => listFromDb(filters), ["product-list", cacheKey], {
    revalidate: 60,
    tags: ["products"],
  })();
}
