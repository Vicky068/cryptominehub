export const CHECKOUT_PATH = "/checkout";
export { SELLER_LIST_PATH } from "@/lib/dashboard-paths";

export function loginUrl(callbackUrl: string, role?: "USER" | "SELLER") {
  const params = new URLSearchParams({ callbackUrl });
  if (role) params.set("role", role);
  return `/login?${params.toString()}`;
}

export function registerUrl(callbackUrl: string, role: "USER" | "SELLER" = "USER") {
  const params = new URLSearchParams({ callbackUrl, role });
  return `/register?${params.toString()}`;
}
