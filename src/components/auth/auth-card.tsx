import Link from "next/link";
import { Card } from "@/components/ui/card";

export function AuthCard({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-md">
      <Card className="p-8 shadow-soft">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-ink-950 text-sm font-bold text-white">CM</span>
            <span className="text-lg font-semibold text-ink-950">CryptoMineHub</span>
          </Link>
          <h1 className="mt-6 text-2xl font-semibold tracking-tight text-ink-950">{title}</h1>
          {subtitle && <p className="mt-2 text-sm text-ink-600">{subtitle}</p>}
        </div>
        {children}
        {footer && <div className="mt-6 border-t border-line pt-6 text-center text-sm text-ink-600">{footer}</div>}
      </Card>
    </div>
  );
}
