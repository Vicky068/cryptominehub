"use client";

import { CheckCircle2 } from "lucide-react";

export function Toast({ message }: { message: string }) {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3 text-sm font-medium text-ink-800 shadow-soft">
      <CheckCircle2 className="h-5 w-5 text-profit-500" />
      {message}
    </div>
  );
}
