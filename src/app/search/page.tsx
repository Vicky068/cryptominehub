import { Suspense } from "react";
import { SearchResults } from "@/features/search/search-results";
import { Section } from "@/components/ui/section";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Search", "Search miners, parts, and accessories.");

export default function SearchPage() {
  return (
    <Section className="bg-slate-50/80 py-16">
      <Suspense fallback={<p className="text-sm text-ink-600">Loading search…</p>}>
        <SearchResults />
      </Suspense>
    </Section>
  );
}
