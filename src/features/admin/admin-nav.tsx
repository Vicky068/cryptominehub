"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links: { href: string; label: string; exact?: boolean }[] = [
  { href: "/admin", label: "Overview", exact: true },
  { href: "/admin/listings", label: "Listings" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/users", label: "Buyers & sellers" },
  { href: "/admin/payment", label: "Payment" },
  { href: "/admin/crypto-trades", label: "Crypto trades" },
  { href: "/admin/inquiries", label: "Inquiries" },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="mb-8 flex flex-wrap gap-2 border-b border-line pb-6" aria-label="Admin">
      {links.map(({ href, label, exact }) => {
        const active = exact ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              "rounded-lg px-4 py-2 text-sm font-semibold transition-colors",
              active ? "bg-brand-600 text-white" : "bg-white text-ink-700 ring-1 ring-line hover:bg-slate-50",
            )}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
