import { getAppOrigin } from "@/lib/server/app-origin";
import type { ApiResponse } from "@/types/api";

async function request<T>(
  path: string,
  init?: RequestInit & { params?: Record<string, string | number | boolean | undefined> },
): Promise<T> {
  const url = new URL(path, typeof window !== "undefined" ? window.location.origin : getAppOrigin());

  if (init?.params) {
    for (const [key, value] of Object.entries(init.params)) {
      if (value !== undefined) url.searchParams.set(key, String(value));
    }
  }

  const response = await fetch(url.toString(), {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
    credentials: "include",
  });

  const json = (await response.json()) as ApiResponse<T>;

  if (!json.success) {
    throw new Error(json.error.message);
  }

  return json.data;
}

export const api = {
  products: {
    list: (params?: Record<string, string | number | boolean | undefined>) =>
      request<{ items: unknown[]; meta?: unknown }>("/api/products", { params }),
    bySlug: (slug: string) => request<unknown>(`/api/products/${slug}`),
  },
  listings: {
    list: (params?: Record<string, string | number | boolean | undefined>) =>
      request<unknown[]>("/api/listings", { params }),
    create: (body: unknown) =>
      request<unknown>("/api/listings", { method: "POST", body: JSON.stringify(body) }),
    update: (id: string, body: unknown) =>
      request<unknown>(`/api/listings/${id}`, { method: "PATCH", body: JSON.stringify(body) }),
  },
  admin: {
    stats: () => request<unknown>("/api/admin/stats"),
    users: (params?: Record<string, string | number | undefined>) =>
      request<unknown[]>("/api/admin/users", { params }),
  },
  checkout: (body: unknown) =>
    request<{ url: string | null; orderId: string }>("/api/checkout", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  auth: {
    register: (body: unknown) =>
      request<unknown>("/api/auth/register", { method: "POST", body: JSON.stringify(body) }),
    forgotPassword: (email: string) =>
      request<unknown>("/api/auth/forgot-password", {
        method: "POST",
        body: JSON.stringify({ email }),
      }),
    resetPassword: (body: unknown) =>
      request<unknown>("/api/auth/reset-password", {
        method: "POST",
        body: JSON.stringify(body),
      }),
  },
};
