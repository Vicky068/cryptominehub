import { success } from "@/lib/api-response";
import { paymentService } from "@/services/payment-service";

export async function POST(request: Request) {
  try {
    const signature = request.headers.get("stripe-signature");
    if (!signature) {
      return new Response("Missing stripe-signature", { status: 400 });
    }

    const rawBody = await request.text();
    const result = await paymentService.handleStripeWebhook(rawBody, signature);
    return success(result);
  } catch (error) {
    console.error("[stripe-webhook]", error);
    return new Response("Webhook error", { status: 400 });
  }
}
