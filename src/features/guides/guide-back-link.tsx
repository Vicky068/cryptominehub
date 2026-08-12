import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function GuideBackLink() {
  return (
    <Link
      href="/guides"
      className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white/90 transition hover:bg-white/20 hover:text-white"
    >
      <ArrowLeft className="h-4 w-4" />
      Back to Guides
    </Link>
  );
}
