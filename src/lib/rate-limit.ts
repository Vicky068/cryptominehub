import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { AppError, ErrorCodes } from "@/lib/errors";

const memoryStore = new Map<string, { count: number; resetAt: number }>();

function memoryRateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const entry = memoryStore.get(key);

  if (!entry || entry.resetAt < now) {
    memoryStore.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (entry.count >= limit) {
    return false;
  }

  entry.count += 1;
  return true;
}

let upstashLimiter: Ratelimit | null = null;

function getUpstashLimiter(limit: number, window: `${number} ${"s" | "m" | "h" | "d"}`) {
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
    return null;
  }

  if (!upstashLimiter) {
    const redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    });
    upstashLimiter = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(limit, window),
      analytics: true,
    });
  }

  return upstashLimiter;
}

export async function rateLimit(
  identifier: string,
  options: { limit?: number; windowMs?: number } = {},
): Promise<void> {
  const limit = options.limit ?? 60;
  const windowMs = options.windowMs ?? 60_000;

  const upstash = getUpstashLimiter(limit, "1 m");
  if (upstash) {
    const result = await Promise.race([
      upstash.limit(identifier),
      new Promise<{ success: true }>((resolve) => setTimeout(() => resolve({ success: true }), 2500)),
    ]);
    if (!result.success) {
      throw new AppError(ErrorCodes.RATE_LIMIT, "Too many requests", 429);
    }
    return;
  }

  if (!memoryRateLimit(identifier, limit, windowMs)) {
    throw new AppError(ErrorCodes.RATE_LIMIT, "Too many requests", 429);
  }
}
