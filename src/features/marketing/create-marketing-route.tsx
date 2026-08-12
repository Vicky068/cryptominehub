import { MarketingPage } from "@/features/marketing/marketing-page";
import { marketingPages, type MarketingPageSlug } from "@/lib/marketing-pages";
import { pageMetadata } from "@/lib/seo";

export function createMarketingRoute(slug: MarketingPageSlug) {
  const content = marketingPages[slug];

  return {
    metadata: pageMetadata(content.title, content.metaDescription, content.path),
    Page: function MarketingRoutePage() {
      return <MarketingPage content={content} />;
    },
  };
}
