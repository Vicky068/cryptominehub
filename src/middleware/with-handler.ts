import type { NextRequest } from "next/server";
import { handleApiError } from "@/lib/api-response";
import { rateLimit } from "@/lib/rate-limit";

type RouteContext = { params: Promise<Record<string, string>> };

type Handler = (
  request: NextRequest,
  context: RouteContext,
) => Promise<Response>;

type HandlerOptions = {
  rateLimit?: boolean;
  limit?: number;
};

export function withHandler(handler: Handler, options: HandlerOptions = {}): Handler {
  return async (request, context) => {
    try {
      const skipRateLimit =
        options.rateLimit === false || request.nextUrl.pathname.startsWith("/api/admin/");

      if (!skipRateLimit) {
        const ip =
          request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
          request.headers.get("x-real-ip") ??
          "anonymous";
        await rateLimit(`${request.method}:${request.nextUrl.pathname}:${ip}`, {
          limit: options.limit,
        });
      }

      return await handler(request, context);
    } catch (error) {
      return handleApiError(error);
    }
  };
}
