import {
  ADMIN_DASHBOARD_PATH,
  BUYER_DASHBOARD_PATH,
  SELLER_DASHBOARD_PATH,
} from "@/lib/dashboard-paths";

export type HeaderDashboardLink = {
  href: string;
  label: string;
};

export function getHeaderDashboardLinks(role?: string | null): HeaderDashboardLink[] {
  if (!role) return [];

  if (role === "ADMIN") {
    return [{ href: ADMIN_DASHBOARD_PATH, label: "Dashboard" }];
  }

  if (role === "SELLER") {
    return [{ href: SELLER_DASHBOARD_PATH, label: "Dashboard" }];
  }

  return [{ href: BUYER_DASHBOARD_PATH, label: "Dashboard" }];
}
