import { z } from "zod";
import { CRYPTO_SYMBOLS } from "@/lib/crypto/assets";

const assetSymbolSchema = z
  .string()
  .trim()
  .toUpperCase()
  .refine((s) => (CRYPTO_SYMBOLS as readonly string[]).includes(s), "Unsupported asset");

const govtIdTypes = ["PAN", "AADHAAR", "PASSPORT", "NATIONAL_ID", "OTHER"] as const;

function normalizePersonName(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

const tradeContactBaseSchema = z.object({
  name: z.string().trim().min(2, "Full legal name is required").max(100),
  email: z.string().trim().email(),
  phone: z.string().trim().max(30).optional(),
  notes: z.string().trim().max(2000).optional(),
  govtIdType: z.enum(govtIdTypes, { message: "Select a government ID type" }),
  govtIdNumber: z.string().trim().min(4, "Enter your government ID number").max(40),
  bankAccountHolder: z.string().trim().min(2, "Account holder name is required").max(100),
  bankAccountNumber: z.string().trim().min(6, "Enter a valid bank account number").max(34),
  bankName: z.string().trim().min(2, "Bank name is required").max(120),
  bankIfsc: z.string().trim().max(20).optional(),
  idBankMatchConfirmed: z.boolean().refine((v) => v === true, {
    message: "Confirm that your government ID and bank account belong to the same person",
  }),
});

export const cryptoTradeContactSchema = tradeContactBaseSchema.refine(
  (data) => normalizePersonName(data.name) === normalizePersonName(data.bankAccountHolder),
  {
    message: "Full name must match the name on your bank account and government ID",
    path: ["bankAccountHolder"],
  },
);

export const createCryptoTradeRequestSchema = tradeContactBaseSchema
  .extend({
    mode: z.enum(["BUY", "SELL"]),
    assetSymbol: assetSymbolSchema,
    fiatCurrency: z.enum(["USD", "EUR", "GBP"]).default("USD"),
    fiatAmount: z.coerce.number().positive("Amount must be greater than zero"),
    cryptoAmount: z.coerce.number().positive().optional(),
    unitPriceUsd: z.coerce.number().positive().optional(),
  })
  .refine(
    (data) => normalizePersonName(data.name) === normalizePersonName(data.bankAccountHolder),
    {
      message: "Full name must match the name on your bank account and government ID",
      path: ["bankAccountHolder"],
    },
  );

export const CRYPTO_GOVT_ID_TYPES = govtIdTypes;

export const updateCryptoTradeRequestStatusSchema = z.object({
  requestId: z.string().cuid(),
  status: z.enum(["PENDING", "CONTACTED", "CLOSED"]),
});
