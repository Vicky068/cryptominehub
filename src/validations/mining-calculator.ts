import { z } from "zod";

export const miningCalculatorQuerySchema = z.object({
  coin: z.enum(["btc", "ltc", "doge", "kas", "bch", "etc"]),
  hashrate: z.coerce.number().positive(),
  hashrateUnit: z.enum(["H/s", "KH/s", "MH/s", "GH/s", "TH/s", "PH/s", "EH/s"]).default("TH/s"),
  powerW: z.coerce.number().positive(),
  electricity: z.coerce.number().min(0),
  poolFee: z.coerce.number().min(0).max(25).optional().default(1),
});
