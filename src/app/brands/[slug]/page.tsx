import { HydrationBoundary } from "@tanstack/react-query";
import { BrandMarketplace } from "@/features/brands/brand-marketplace";
import { getBrandListingDehydratedState } from "@/application/marketplace/brand-listing-prefetch";
import { resolveBrand } from "@/lib/brand-aliases";
import { getUsedMiners } from "@/lib/server/marketplace-fetch";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const { label } = resolveBrand(slug);
  return pageMetadata(
    label,
    `Browse ${label} ASIC miners, profitability data, and used marketplace listings.`,
    `/brands/${slug}`,
  );
}

export default async function BrandPage({ params }: Props) {
  const { slug } = await params;
  const resolved = resolveBrand(slug);
  const allUsed = await getUsedMiners();

  const usedMiners = allUsed.filter((miner) => {
    const brand = miner.brand.toLowerCase();
    const name = miner.name.toLowerCase();
    return resolved.usedHints.some((hint) => brand.includes(hint) || name.includes(hint));
  });

  const dehydratedState = await getBrandListingDehydratedState(resolved.brands);

  return (
    <HydrationBoundary state={dehydratedState}>
      <BrandMarketplace slug={slug} resolved={resolved} usedMiners={usedMiners} />
    </HydrationBoundary>
  );
}
