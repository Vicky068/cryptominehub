import { Prisma } from "@prisma/client";
import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { AppError, ErrorCodes } from "@/lib/errors";
import type { ApiResponse } from "@/types/api";

export function success<T>(data: T, init?: ResponseInit, meta?: Record<string, unknown>) {
  const body: ApiResponse<T> = { success: true, data, ...(meta ? { meta } : {}) };
  return NextResponse.json(body, { status: 200, ...init });
}

export function created<T>(data: T) {
  const body: ApiResponse<T> = { success: true, data };
  return NextResponse.json(body, { status: 201 });
}

export function fail(
  code: string,
  message: string,
  status = 400,
  details?: unknown,
): NextResponse<ApiResponse<never>> {
  const body: ApiResponse<never> = {
    success: false,
    error: { code, message, ...(details !== undefined ? { details } : {}) },
  };
  return NextResponse.json(body, { status });
}

export function handleApiError(error: unknown): NextResponse<ApiResponse<never>> {
  if (error instanceof AppError) {
    return fail(error.code, error.message, error.statusCode, error.details);
  }

  if (error instanceof ZodError) {
    return fail(ErrorCodes.VALIDATION, "Validation failed", 422, error.flatten());
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
    return fail(ErrorCodes.NOT_FOUND, "A related record was not found. Try signing out and back in.", 404);
  }

  console.error("[API]", error);
  return fail(ErrorCodes.INTERNAL, "Internal server error", 500);
}
