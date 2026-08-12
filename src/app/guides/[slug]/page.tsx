import { notFound } from "next/navigation";
import { hasDedicatedGuidePage } from "@/lib/guides";

type Props = { params: Promise<{ slug: string }> };

/**
 * Fallback route only — every published guide has a dedicated page under
 * src/app/guides/<slug>/page.tsx. If a guide shows a plain placeholder on
 * production, redeploy with the full guides folder and run npm run build.
 */
export default async function GuideFallbackPage({ params }: Props) {
  const { slug } = await params;

  if (hasDedicatedGuidePage(slug)) {
    notFound();
  }

  notFound();
}

export function generateStaticParams() {
  return [];
}
