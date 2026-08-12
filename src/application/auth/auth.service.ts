import "server-only";

import { hash } from "bcryptjs";
import { randomBytes } from "crypto";
import { AppError, ErrorCodes } from "@/lib/errors";
import { prisma } from "@/infrastructure/database/prisma";
import { userRepository } from "@/infrastructure/database/repositories/user-repository";
import type { forgotPasswordSchema, registerSchema, resetPasswordSchema } from "@/validations/auth";
import type { z } from "zod";

type RegisterInput = z.infer<typeof registerSchema>;

export const authService = {
  async register(input: RegisterInput) {
    const email = input.email.toLowerCase();
    const existing = await userRepository.findByEmail(email);
    if (existing) {
      throw new AppError(ErrorCodes.CONFLICT, "Email already registered", 409);
    }

    const passwordHash = await hash(input.password, 12);
    const user = await userRepository.create({
      name: input.name,
      email,
      passwordHash,
      role: input.role,
    });

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    };
  },

  async requestPasswordReset(input: z.infer<typeof forgotPasswordSchema>) {
    const email = input.email.toLowerCase();
    const user = await userRepository.findByEmail(email);

    if (!user) {
      return { message: "If the email exists, a reset link will be sent." };
    }

    const token = randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000);

    await prisma.passwordResetToken.create({
      data: { userId: user.id, token, expiresAt },
    });

    const resetUrl = `${process.env.AUTH_URL}/reset-password?token=${token}`;

    if (process.env.NODE_ENV === "development") {
      console.info("[password-reset]", resetUrl);
    }

    return { message: "If the email exists, a reset link will be sent." };
  },

  async resetPassword(input: z.infer<typeof resetPasswordSchema>) {
    const record = await prisma.passwordResetToken.findUnique({
      where: { token: input.token },
    });

    if (!record || record.usedAt || record.expiresAt < new Date()) {
      throw new AppError(ErrorCodes.VALIDATION, "Invalid or expired reset token", 400);
    }

    const passwordHash = await hash(input.password, 12);

    await prisma.$transaction([
      prisma.user.update({
        where: { id: record.userId },
        data: { passwordHash },
      }),
      prisma.passwordResetToken.update({
        where: { id: record.id },
        data: { usedAt: new Date() },
      }),
    ]);

    return { message: "Password updated successfully" };
  },
};
