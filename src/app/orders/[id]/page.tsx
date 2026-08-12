import { Section } from "@/components/ui/section";
import { OrderDetail } from "@/features/orders/order-detail";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  return pageMetadata("Order confirmation", `Order ${id.slice(0, 8)}…`);
}

export default async function OrderPage({ params }: Props) {
  const { id } = await params;
  return (
    <Section className="bg-slate-50/80 py-12 lg:py-16" eyebrow="Order" title="Payment & confirmation">
      <OrderDetail orderId={id} />
    </Section>
  );
}
