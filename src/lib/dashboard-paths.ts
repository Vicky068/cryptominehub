export const BUYER_DASHBOARD_PATH = "/buyer";
export const SELLER_DASHBOARD_PATH = "/seller";
export const SELLER_LIST_PATH = "/seller/list";
export const ADMIN_DASHBOARD_PATH = "/admin";

export function defaultDashboardForRole(role?: string | null) {
  if (role === "ADMIN") return ADMIN_DASHBOARD_PATH;
  if (role === "SELLER") return SELLER_DASHBOARD_PATH;
  return BUYER_DASHBOARD_PATH;
}
