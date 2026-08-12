import { Section } from "@/components/ui/section";
import { ForgotPasswordForm } from "@/features/auth/forgot-password-form";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Forgot password", "Reset your CryptoMineHub password.");

export default function ForgotPasswordPage() {
  return (
    <Section className="flex min-h-[70vh] items-center bg-slate-50/80 py-16">
      <ForgotPasswordForm />
    </Section>
  );
}
