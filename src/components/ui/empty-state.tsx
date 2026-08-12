import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-xl border border-dashed border-line bg-white p-10 text-center">
      <SearchX className="mx-auto h-10 w-10 text-ink-500" />
      <h3 className="mt-4 text-lg font-semibold text-ink-950">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-ink-600">{description}</p>
      <Button className="mt-5" href="/buy-asic-miners">Browse miners</Button>
    </div>
  );
}
