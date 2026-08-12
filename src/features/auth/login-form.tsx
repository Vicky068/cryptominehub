"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { getSession, signIn } from "next-auth/react";
import { useMemo, useState } from "react";
import { AuthCard } from "@/components/auth/auth-card";
import { registerUrl } from "@/lib/checkout-auth";
import { defaultDashboardForRole } from "@/lib/dashboard-paths";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const AUTH_ERROR_MESSAGES: Record<string, string> = {
  Configuration:
    "Sign-in is misconfigured. Check AUTH_URL and Google OAuth credentials in your environment.",
  AccessDenied:
    "Google blocked sign-in. If the app is in Testing mode, add your Gmail under Google Cloud → OAuth consent screen → Test users.",
  OAuthSignin: "Could not start Google sign-in. Verify GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET.",
  OAuthCallback: "Google redirect failed. Add this redirect URI in Google Cloud: {origin}/api/auth/callback/google",
  OAuthAccountNotLinked:
    "This email is already registered with a password. Sign in with email and password instead.",
  Default: "Sign-in failed. Try email and password, or contact support.",
};

type LoginFormProps = {
  googleEnabled?: boolean;
};

export function LoginForm({ googleEnabled = false }: LoginFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl");
  const hasExplicitCallback = Boolean(callbackUrl);
  const resolvedCallbackUrl = callbackUrl ?? "/";
  const roleParam = searchParams.get("role");
  const authError = searchParams.get("error");
  const registerHref = registerUrl(
    resolvedCallbackUrl,
    roleParam === "SELLER" ? "SELLER" : "USER",
  );

  const oauthErrorMessage = useMemo(() => {
    if (!authError) return null;
    const msg = AUTH_ERROR_MESSAGES[authError] ?? AUTH_ERROR_MESSAGES.Default;
    if (authError === "OAuthCallback" && typeof window !== "undefined") {
      return msg.replace("{origin}", window.location.origin);
    }
    return msg;
  }, [authError]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError("Invalid email or password.");
      return;
    }

    const session = await getSession();
    const destination = hasExplicitCallback
      ? resolvedCallbackUrl
      : defaultDashboardForRole(session?.user?.role);

    router.push(destination);
    router.refresh();
  }

  return (
    <AuthCard
      title="Sign in"
      subtitle="Sign in to your CryptoMineHub account."
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link href={registerHref} className="font-semibold text-brand-600 hover:underline">
            Create one
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="grid gap-4">
        {oauthErrorMessage && (
          <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">{oauthErrorMessage}</p>
        )}
        {error && (
          <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
        )}
        <Input label="Email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <Input label="Password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        <div className="text-right">
          <Link href="/forgot-password" className="text-sm font-medium text-brand-600 hover:underline">
            Forgot password?
          </Link>
        </div>
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Signing in…" : "Sign in"}
        </Button>
        {googleEnabled ? (
          <>
            <p className="py-2 text-center text-xs text-ink-400">or</p>
            <Button type="button" variant="secondary" className="w-full" onClick={() => signIn("google", { callbackUrl: resolvedCallbackUrl })}>
              Continue with Google
            </Button>
            {/* <GoogleOAuthSetupHint /> */}
          </>
        ) : (
          <p className="text-center text-xs text-ink-400">
            Google sign-in is off until <code className="text-ink-500">GOOGLE_CLIENT_ID</code> and{" "}
            <code className="text-ink-500">GOOGLE_CLIENT_SECRET</code> are set in <code className="text-ink-500">.env</code>.
          </p>
        )}
      </form>
    </AuthCard>
  );
}
