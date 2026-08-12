"use client";

import { Button } from "@/components/ui/button";

export default function UsedMinerDetailError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-lg flex-col items-center justify-center px-4 text-center">
      <h1 className="text-2xl font-semibold text-ink-950">Could not load this listing</h1>
      <p className="mt-3 text-sm leading-6 text-ink-600">
        The listing could not be loaded from the database. Try again or browse used miners.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button onClick={() => reset()}>Try again</Button>
        <Button href="/used-asic-miners" variant="secondary">
          Browse used miners
        </Button>
      </div>
    </div>
  );
}
