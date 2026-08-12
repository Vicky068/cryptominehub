import "server-only";

import type { CryptoTradeRequest } from "@prisma/client";
import { prisma } from "@/infrastructure/database/prisma";
import type { CryptoTradeRequestPayload } from "@/types/crypto";
import type { createCryptoTradeRequestSchema, updateCryptoTradeRequestStatusSchema } from "@/validations/crypto";
import type { z } from "zod";

type CreateInput = z.infer<typeof createCryptoTradeRequestSchema>;
type UpdateStatusInput = z.infer<typeof updateCryptoTradeRequestStatusSchema>;

function mapTradeRequest(row: CryptoTradeRequest): CryptoTradeRequestPayload {
  return {
    id: row.id,
    mode: row.mode,
    assetSymbol: row.assetSymbol,
    fiatCurrency: row.fiatCurrency,
    fiatAmount: Number(row.fiatAmount),
    cryptoAmount: row.cryptoAmount != null ? Number(row.cryptoAmount) : null,
    name: row.name,
    email: row.email,
    phone: row.phone,
    govtIdType: row.govtIdType,
    govtIdNumber: row.govtIdNumber,
    bankAccountHolder: row.bankAccountHolder,
    bankAccountNumber: row.bankAccountNumber,
    bankName: row.bankName,
    bankIfsc: row.bankIfsc,
    status: row.status,
    createdAt: row.createdAt.toISOString(),
  };
}

export const cryptoTradeService = {
  async create(input: CreateInput, userId?: string) {
    const row = await prisma.cryptoTradeRequest.create({
      data: {
        mode: input.mode,
        assetSymbol: input.assetSymbol,
        fiatCurrency: input.fiatCurrency,
        fiatAmount: input.fiatAmount,
        cryptoAmount: input.cryptoAmount,
        unitPriceUsd: input.unitPriceUsd,
        name: input.name,
        email: input.email.toLowerCase(),
        phone: input.phone,
        notes: input.notes,
        govtIdType: input.govtIdType,
        govtIdNumber: input.govtIdNumber,
        bankAccountHolder: input.bankAccountHolder,
        bankAccountNumber: input.bankAccountNumber,
        bankName: input.bankName,
        bankIfsc: input.bankIfsc,
        userId,
      },
    });
    return mapTradeRequest(row);
  },

  async listForAdmin(limit = 50) {
    const rows = await prisma.cryptoTradeRequest.findMany({
      orderBy: { createdAt: "desc" },
      take: limit,
    });
    return rows.map(mapTradeRequest);
  },

  async updateStatus(input: UpdateStatusInput) {
    const row = await prisma.cryptoTradeRequest.update({
      where: { id: input.requestId },
      data: { status: input.status },
    });
    return mapTradeRequest(row);
  },
};
