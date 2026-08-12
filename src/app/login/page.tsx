import { Suspense } from "react";
import { Section } from "@/components/ui/section";
import { LoginForm } from "@/features/auth/login-form";
import { isGoogleAuthConfigured } from "@/lib/auth.edge.config";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Sign in", "Sign in to CryptoMineHub.");

export default function LoginPage() {
  return (
    <Section className="flex min-h-[70vh] items-center bg-slate-50/80 py-16">
      <div className="mx-auto w-full max-w-md">
        <Suspense fallback={<p className="text-sm text-ink-500">Loading…</p>}>
          <LoginForm googleEnabled={isGoogleAuthConfigured} />
        </Suspense>
      </div>
    </Section>
  );
}
