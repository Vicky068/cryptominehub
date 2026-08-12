import { ProductCard } from "@/components/marketplace/product-card";
import { EmptyState } from "@/components/ui/empty-state";
import { Section } from "@/components/ui/section";
import { getMiners } from "@/lib/server/marketplace-fetch";
import { categories } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

function categorySlug(category: string) {
  return category.toLowerCase().replaceAll("/", "-").replaceAll(" ", "-");
}

function labelFromSlug(slug: string) {
  return categories.find((category) => categorySlug(category) === slug) ?? slug.replaceAll("-", " ");
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const label = labelFromSlug(slug);
  return pageMetadata(label, `Browse ${label} with profitability, ROI, hashrate, and power specifications.`, `/categories/${slug}`);
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const label = labelFromSlug(slug);
  const miners = await getMiners();
  const categoryMiners = miners.filter(
    (miner) =>
      miner.category.toLowerCase() === label.toLowerCase() ||
      label.toLowerCase().includes(miner.category.toLowerCase()),
  );

  return (
    <>
      <Section className="bg-slate-50" eyebrow="Mining category" title={label} description={`Purpose-built procurement view for ${label}, including specification and profitability data.`} />
      <Section>
        {categoryMiners.length ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categoryMiners.map((miner) => <ProductCard key={miner.slug} miner={miner} />)}
          </div>
        ) : (
          <EmptyState title="No matching miners listed" description="Inventory changes quickly. Use the inquiry desk to source a specific miner category." />
        )}
      </Section>
    </>
  );
}
