"use client";

import { Button } from "@/components/ui/button";

export default function MinerDetailError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-lg flex-col items-center justify-center px-4 text-center">
      <h1 className="text-2xl font-semibold text-ink-950">Could not load this miner</h1>
      <p className="mt-3 text-sm leading-6 text-ink-600">
        The catalog is temporarily unavailable. This is usually a database connection issue on the
        server — try again in a moment.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button onClick={() => reset()}>Try again</Button>
        <Button href="/buy-asic-miners" variant="secondary">
          Browse miners
        </Button>
        <Button href="/" variant="ghost">
          Home
        </Button>
      </div>
    </div>
  );
}
