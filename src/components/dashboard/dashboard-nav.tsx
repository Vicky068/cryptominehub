"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { cn } from "@/lib/utils";
import { BUYER_DASHBOARD_PATH, SELLER_DASHBOARD_PATH } from "@/lib/dashboard-paths";

const links = [
  { href: BUYER_DASHBOARD_PATH, label: "Dashboard", roles: new Set(["USER"]) },
  { href: SELLER_DASHBOARD_PATH, label: "Dashboard", roles: new Set(["SELLER", "ADMIN"]) },
];

export function DashboardNav() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const role = session?.user?.role ?? "USER";

  const visibleLinks = links.filter((link) => link.roles.has(role));

  if (visibleLinks.length <= 1) {
    return null;
  }

  return (
    <nav className="mb-8 flex flex-wrap gap-2 border-b border-line pb-6" aria-label="Account dashboard">
      {visibleLinks.map(({ href, label }) => {
        const active = pathname === href || pathname.startsWith(`${href}/`);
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
