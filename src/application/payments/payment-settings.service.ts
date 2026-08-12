import "server-only";

import { paymentSettingsRepository } from "@/infrastructure/database/repositories/payment-settings-repository";
import type { updatePaymentSettingsSchema } from "@/validations/payment-settings";
import type { z } from "zod";

export type PaymentSettingsPayload = {
  isEnabled: boolean;
  instructions: string | null;
  upiId: string | null;
  qrCodeUrl: string | null;
  bankName: string | null;
  accountName: string | null;
  accountNumber: string | null;
  ifscCode: string | null;
  swiftCode: string | null;
  supportEmail: string | null;
  supportPhone: string | null;
};

function map(row: Awaited<ReturnType<typeof paymentSettingsRepository.get>>): PaymentSettingsPayload {
  return {
    isEnabled: row.isEnabled,
    instructions: row.instructions,
    upiId: row.upiId,
    qrCodeUrl: row.qrCodeUrl,
    bankName: row.bankName,
    accountName: row.accountName,
    accountNumber: row.accountNumber,
    ifscCode: row.ifscCode,
    swiftCode: row.swiftCode,
    supportEmail: row.supportEmail,
    supportPhone: row.supportPhone,
  };
}

export const paymentSettingsService = {
  async getPublic() {
    const settings = await paymentSettingsRepository.get();
    return map(settings);
  },

  async update(input: z.infer<typeof updatePaymentSettingsSchema>) {
    const settings = await paymentSettingsRepository.update({
      ...(input.isEnabled !== undefined && { isEnabled: input.isEnabled }),
      ...(input.instructions !== undefined && { instructions: input.instructions }),
      ...(input.upiId !== undefined && { upiId: input.upiId }),
      ...(input.qrCodeUrl !== undefined && { qrCodeUrl: input.qrCodeUrl }),
      ...(input.bankName !== undefined && { bankName: input.bankName }),
      ...(input.accountName !== undefined && { accountName: input.accountName }),
      ...(input.accountNumber !== undefined && { accountNumber: input.accountNumber }),
      ...(input.ifscCode !== undefined && { ifscCode: input.ifscCode }),
      ...(input.swiftCode !== undefined && { swiftCode: input.swiftCode }),
      ...(input.supportEmail !== undefined && { supportEmail: input.supportEmail }),
      ...(input.supportPhone !== undefined && { supportPhone: input.supportPhone }),
    });
    return map(settings);
  },
};
