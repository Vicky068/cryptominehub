"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { useEffect, useMemo, useState } from "react";
import { AuthCard } from "@/components/auth/auth-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BUYER_DASHBOARD_PATH, SELLER_LIST_PATH } from "@/lib/dashboard-paths";

export function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl");
  const roleParam = searchParams.get("role");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(roleParam === "SELLER" ? "SELLER" : "USER");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (roleParam === "SELLER") setRole("SELLER");
  }, [roleParam]);

  const redirectAfter = useMemo(() => {
    if (callbackUrl) return callbackUrl;
    return role === "SELLER" ? SELLER_LIST_PATH : BUYER_DASHBOARD_PATH;
  }, [callbackUrl, role]);

  const loginHref = useMemo(() => {
    if (!callbackUrl) return "/login";
    const params = new URLSearchParams({ callbackUrl });
    if (role === "SELLER") params.set("role", "SELLER");
    return `/login?${params.toString()}`;
  }, [callbackUrl, role]);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
          role: role === "SELLER" ? "SELLER" : "USER",
        }),
      });

      const json = await response.json();
      if (!json.success) {
        setError(json.error?.message ?? "Registration failed.");
        setLoading(false);
        return;
      }

      const signInResult = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      setLoading(false);

      if (signInResult?.error) {
        router.push("/login");
        return;
      }

      router.push(redirectAfter);
      router.refresh();
    } catch {
      setLoading(false);
      setError("Something went wrong. Please try again.");
    }
  }

  return (
    <AuthCard
      title="Create account"
      subtitle="Buy hardware, sell used miners, or manage procurement."
      footer={
        <>
          Already have an account?{" "}
          <Link href={loginHref} className="font-semibold text-brand-600 hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="grid gap-4">
        {error && (
          <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
        )}
        <Input label="Full name" required value={name} onChange={(e) => setName(e.target.value)} />
        <Input label="Email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <Input label="Password" type="password" autoComplete="new-password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} />
        <label className="grid gap-2 text-sm font-medium text-ink-700">
          Account type
          <select
            className="h-11 rounded-lg border border-line bg-white px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-50"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="USER">Buyer</option>
            <option value="SELLER">Seller (list used miners)</option>
          </select>
        </label>
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Creating account…" : "Create account"}
        </Button>
      </form>
    </AuthCard>
  );
}
