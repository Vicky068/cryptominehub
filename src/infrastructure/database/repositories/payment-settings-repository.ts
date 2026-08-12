import "server-only";

import { prisma } from "@/infrastructure/database/prisma";
import type { Prisma } from "@prisma/client";

export const PAYMENT_SETTINGS_ID = "default";

const defaults: Prisma.PaymentSettingsCreateInput = {
  id: PAYMENT_SETTINGS_ID,
  isEnabled: true,
  instructions:
    "Transfer the order total using UPI or bank transfer. Include your order ID in the payment note.",
};

export const paymentSettingsRepository = {
  async get() {
    const existing = await prisma.paymentSettings.findUnique({
      where: { id: PAYMENT_SETTINGS_ID },
    });
    if (existing) return existing;
    return prisma.paymentSettings.create({ data: defaults });
  },

  update(data: Prisma.PaymentSettingsUpdateInput) {
    return prisma.paymentSettings.upsert({
      where: { id: PAYMENT_SETTINGS_ID },
      create: { ...defaults, ...data } as Prisma.PaymentSettingsCreateInput,
      update: data,
    });
  },
};
