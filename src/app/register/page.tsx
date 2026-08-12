import { Suspense } from "react";
import { Section } from "@/components/ui/section";
import { RegisterForm } from "@/features/auth/register-form";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Create account", "Register for CryptoMineHub.");

export default function RegisterPage() {
  return (
    <Section className="flex min-h-[70vh] items-center bg-slate-50/80 py-16">
      <div className="mx-auto w-full max-w-md">
        <Suspense fallback={<p className="text-sm text-ink-500">Loading…</p>}>
          <RegisterForm />
        </Suspense>
      </div>
    </Section>
  );
}
