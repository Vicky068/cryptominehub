import { Section } from "@/components/ui/section";
import { CheckoutForm } from "@/features/checkout/checkout-form";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Checkout", "Complete your CryptoMineHub order.");

export default function CheckoutPage() {
  return (
    <Section className="bg-slate-50/80 py-12 lg:py-16" eyebrow="Checkout" title="Complete your order">
      <CheckoutForm />
    </Section>
  );
}
