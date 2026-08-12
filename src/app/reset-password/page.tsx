import { Suspense } from "react";
import { Section } from "@/components/ui/section";
import { ResetPasswordForm } from "@/features/auth/reset-password-form";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Reset password", "Set a new password for your account.");

export default function ResetPasswordPage() {
  return (
    <Section className="flex min-h-[70vh] items-center bg-slate-50/80 py-16">
      <Suspense fallback={<p className="mx-auto text-sm text-ink-500">Loading…</p>}>
        <ResetPasswordForm />
      </Suspense>
    </Section>
  );
}
