import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type AuthPromptCardProps = {
  title: string;
  description: string;
  callbackUrl: string;
  role?: "USER" | "SELLER";
  signInLabel?: string;
  signUpLabel?: string;
};

export function AuthPromptCard({
  title,
  description,
  callbackUrl,
  role = "USER",
  signInLabel = "Sign in",
  signUpLabel = "Create account",
}: AuthPromptCardProps) {
  const loginHref = `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`;
  const registerParams = new URLSearchParams({ callbackUrl, role });
  const registerHref = `/register?${registerParams.toString()}`;

  return (
    <Card className="p-8 text-center">
      <h2 className="text-xl font-semibold text-ink-950">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-ink-600">{description}</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Button href={loginHref}>{signInLabel}</Button>
        <Button href={registerHref} variant="secondary">
          {signUpLabel}
        </Button>
      </div>
      <p className="mt-4 text-xs text-ink-500">
        {role === "SELLER" ? "Seller accounts can list used miners after verification." : "Buyer accounts can save orders and track checkout."}
      </p>
    </Card>
  );
}
