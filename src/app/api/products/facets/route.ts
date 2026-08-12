import { unstable_cache } from "next/cache";
import { success } from "@/lib/api-response";
import { withHandler } from "@/middleware/with-handler";
import { productService } from "@/application/products/product.service";

const getCachedMinerFacets = unstable_cache(
  () => productService.getMinerFacets(),
  ["product-facets", "miners"],
  { revalidate: 300, tags: ["products", "product-facets"] },
);

const getCachedPartsFacets = unstable_cache(
  () => productService.getPartsFacets(),
  ["product-facets", "parts"],
  { revalidate: 300, tags: ["products", "product-facets"] },
);

export const GET = withHandler(async (request) => {
  const type = request.nextUrl.searchParams.get("type") ?? "miners";

  if (type === "parts") {
    const facets = await getCachedPartsFacets();
    return success(facets);
  }

  const facets = await getCachedMinerFacets();
  return success(facets);
});
