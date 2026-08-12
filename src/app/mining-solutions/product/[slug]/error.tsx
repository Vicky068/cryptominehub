"use client";

import { Button } from "@/components/ui/button";

export default function MiningSolutionProductError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-lg flex-col items-center justify-center px-4 text-center">
      <h1 className="text-2xl font-semibold text-ink-950">Could not load this solution</h1>
      <p className="mt-3 text-sm leading-6 text-ink-600">
        Mining solution data could not be loaded. Try again or return to the catalog.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button onClick={() => reset()}>Try again</Button>
        <Button href="/mining-solutions" variant="secondary">
          Mining solutions
        </Button>
      </div>
    </div>
  );
}
