"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowDownUp, CheckCircle2, Info, ShieldCheck, Wallet } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { CRYPTO_SYMBOLS } from "@/lib/crypto/assets";
import { formatUsdPrice } from "@/lib/crypto/format";
import type { CryptoMarketPrice } from "@/types/crypto";
import { CRYPTO_GOVT_ID_TYPES, cryptoTradeContactSchema } from "@/validations/crypto";
import type { z } from "zod";

type ContactData = z.infer<typeof cryptoTradeContactSchema>;

type Props = {
  initialPrices: CryptoMarketPrice[];
};

export function CryptoTradeWidget({ initialPrices }: Props) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [prices, setPrices] = useState(initialPrices);
  const [mode, setMode] = useState<"buy" | "sell">(
    searchParams.get("mode") === "sell" ? "sell" : "buy",
  );
  const [currency, setCurrency] = useState(() => {
    const sym = searchParams.get("symbol")?.toUpperCase();
    return sym && (CRYPTO_SYMBOLS as readonly string[]).includes(sym) ? sym : "BTC";
  });
  const [fiatCurrency, setFiatCurrency] = useState<"USD" | "EUR" | "GBP">("USD");
  const [amount, setAmount] = useState("");
  const [step, setStep] = useState<"quote" | "contact" | "done">("quote");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactData>({
    resolver: zodResolver(cryptoTradeContactSchema),
    defaultValues: {
      idBankMatchConfirmed: false,
      govtIdType: "PAN",
    },
  });

  useEffect(() => {
    if (initialPrices.length > 0) return;
    fetch("/api/crypto/prices")
      .then((r) => r.json())
      .then((json) => {
        if (json.success) setPrices(json.data);
      })
      .catch(() => undefined);
  }, [initialPrices.length]);

  const asset = useMemo(
    () => prices.find((p) => p.symbol === currency),
    [prices, currency],
  );

  const unitPrice = asset?.priceUsd ?? 0;
  const fiatAmount = Number(amount) || 0;
  const cryptoAmount = unitPrice > 0 ? fiatAmount / unitPrice : 0;

  async function onContactSubmit(data: ContactData) {
    if (!fiatAmount || !unitPrice) {
      setError("Enter a valid amount to trade.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/crypto/trade-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: mode.toUpperCase(),
          assetSymbol: currency,
          fiatCurrency,
          fiatAmount,
          cryptoAmount,
          unitPriceUsd: unitPrice,
          ...data,
        }),
      });
      const json = await res.json();
      if (!json.success) {
        setError(json.error?.message ?? "Could not submit request.");
        return;
      }
      setStep("done");
      reset();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (step === "done") {
    return (
      <Card className="p-8 text-center shadow-xl lg:p-10">
        <CheckCircle2 className="mx-auto h-12 w-12 text-profit-500" />
        <h2 className="mt-4 text-2xl font-semibold text-ink-950">Request received</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-ink-600">
          Our desk will verify your government ID and bank account, then contact you to complete this {mode}{" "}
          order for {currency}. This is an OTC lead — not instant on-chain settlement.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button type="button" onClick={() => setStep("quote")}>
            New request
          </Button>
          <Button type="button" variant="secondary" href="/crypto/prices">
            View prices
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Card className="p-6 shadow-xl lg:p-8">
        <div className="mb-6 flex gap-1 rounded-xl bg-slate-100 p-1">
          {(["buy", "sell"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMode(m);
                router.replace(`/crypto/buy-sell?symbol=${currency}&mode=${m}`, { scroll: false });
              }}
              className={`flex-1 rounded-lg py-2.5 text-sm font-semibold capitalize transition ${
                mode === m ? "bg-white text-ink-950 shadow-sm" : "text-ink-500 hover:text-ink-700"
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        {step === "quote" ? (
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-ink-500">
                You {mode === "buy" ? "pay" : "receive"} (fiat)
              </label>
              <div className="mt-2 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-brand-500 focus-within:ring-1 focus-within:ring-brand-500">
                <input
                  type="number"
                  min="0"
                  step="any"
                  placeholder="0.00"
                  className="w-full bg-transparent text-xl font-semibold text-ink-950 outline-none placeholder:text-ink-300"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
                <select
                  className="bg-transparent font-semibold text-ink-950 outline-none"
                  value={fiatCurrency}
                  onChange={(e) => setFiatCurrency(e.target.value as "USD" | "EUR" | "GBP")}
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                </select>
              </div>
            </div>

            <div className="flex justify-center">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-slate-100 bg-white text-brand-600 shadow-md">
                <ArrowDownUp className="h-5 w-5" />
              </span>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-ink-500">
                You {mode === "buy" ? "receive" : "send"} (crypto)
              </label>
              <div className="mt-2 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <input
                  type="text"
                  readOnly
                  className="w-full bg-transparent text-xl font-semibold text-ink-950 outline-none"
                  value={cryptoAmount > 0 ? cryptoAmount.toFixed(8).replace(/\.?0+$/, "") : ""}
                  placeholder="0.00"
                />
                <select
                  className="bg-transparent font-semibold text-ink-950 outline-none"
                  value={currency}
                  onChange={(e) => {
                    setCurrency(e.target.value);
                    router.replace(`/crypto/buy-sell?symbol=${e.target.value}&mode=${mode}`, {
                      scroll: false,
                    });
                  }}
                >
                  {(CRYPTO_SYMBOLS as readonly string[]).map((sym) => (
                    <option key={sym} value={sym}>
                      {sym}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="rounded-xl bg-brand-50 p-4">
              <div className="flex justify-between text-sm">
                <span className="text-brand-700">Indicative rate</span>
                <span className="font-medium text-brand-900">
                  {unitPrice > 0 ? `1 ${currency} = ${formatUsdPrice(unitPrice)}` : "Loading…"}
                </span>
              </div>
              <p className="mt-2 text-xs text-brand-700">
                Final quote confirmed by desk. {fiatCurrency !== "USD" && "Non-USD amounts quoted at checkout."}
              </p>
            </div>

            <Button
              type="button"
              className="w-full py-6 text-lg"
              disabled={!fiatAmount || !unitPrice}
              onClick={() => setStep("contact")}
            >
              Continue — {mode === "buy" ? "Buy" : "Sell"} {currency}
            </Button>

            <p className="flex items-center justify-center gap-2 text-center text-xs text-ink-400">
              <ShieldCheck className="h-3.5 w-3.5" /> OTC desk — human verification before settlement
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onContactSubmit)} className="space-y-4">
            <p className="text-sm text-ink-600">
              {mode === "buy" ? "Buy" : "Sell"} ~{cryptoAmount.toFixed(6)} {currency} for {fiatCurrency}{" "}
              {fiatAmount.toLocaleString()}
            </p>
            <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-900">
              OTC trades require a valid government ID and a bank account in the <strong>same legal name</strong>. Our
              desk will verify both before settlement.
            </p>
            {error && (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
            )}
            <Input label="Full legal name (as on ID)" {...register("name")} />
            {errors.name && <p className="text-xs text-red-600">{errors.name.message}</p>}
            <Input label="Email" type="email" {...register("email")} />
            {errors.email && <p className="text-xs text-red-600">{errors.email.message}</p>}
            <Input label="Phone (optional)" {...register("phone")} />

            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-ink-500">Government ID</p>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-ink-700">ID type</label>
                <select
                  className="h-11 w-full rounded-lg border border-line bg-white px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-50"
                  {...register("govtIdType")}
                >
                  {CRYPTO_GOVT_ID_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type === "AADHAAR"
                        ? "Aadhaar"
                        : type === "NATIONAL_ID"
                          ? "National ID"
                          : type.charAt(0) + type.slice(1).toLowerCase()}
                    </option>
                  ))}
                </select>
                {errors.govtIdType && <p className="mt-1 text-xs text-red-600">{errors.govtIdType.message}</p>}
              </div>
              <Input label="Government ID number" placeholder="As shown on your ID" {...register("govtIdNumber")} />
              {errors.govtIdNumber && <p className="text-xs text-red-600">{errors.govtIdNumber.message}</p>}
            </div>

            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-ink-500">Bank account (must match ID)</p>
              <Input
                label="Account holder name"
                placeholder="Exactly as on bank account"
                {...register("bankAccountHolder")}
              />
              {errors.bankAccountHolder && (
                <p className="text-xs text-red-600">{errors.bankAccountHolder.message}</p>
              )}
              <Input label="Bank name" {...register("bankName")} />
              {errors.bankName && <p className="text-xs text-red-600">{errors.bankName.message}</p>}
              <Input label="Account number" autoComplete="off" {...register("bankAccountNumber")} />
              {errors.bankAccountNumber && (
                <p className="text-xs text-red-600">{errors.bankAccountNumber.message}</p>
              )}
              <Input label="IFSC / routing (optional)" {...register("bankIfsc")} />
            </div>

            <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-line bg-white p-3 text-sm text-ink-700">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                {...register("idBankMatchConfirmed")}
              />
              <span>
                I confirm this government ID and bank account are mine, the account holder name matches my legal name,
                and I authorize verification before this trade is processed.
              </span>
            </label>
            {errors.idBankMatchConfirmed && (
              <p className="text-xs text-red-600">{errors.idBankMatchConfirmed.message}</p>
            )}

            <Input label="Notes (optional)" {...register("notes")} />
            <div className="flex gap-2">
              <Button type="button" variant="secondary" onClick={() => setStep("quote")}>
                Back
              </Button>
              <Button type="submit" className="flex-1" disabled={submitting}>
                {submitting ? "Submitting…" : "Submit trade request"}
              </Button>
            </div>
          </form>
        )}
      </Card>

      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-profit-50 text-profit-600">
              <Wallet className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-ink-950">Desk trading</h3>
              <p className="text-sm text-ink-500">
                Submit a request with government ID and matching bank details; our team verifies before settlement.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-ink-950">Mining-focused assets</h3>
              <p className="text-sm text-ink-500">BTC, KAS, LTC, and other coins miners actually hold.</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-brand-100 bg-brand-50/50 p-6">
          <h4 className="flex items-center gap-2 text-sm font-bold text-brand-900">
            <Info className="h-4 w-4" /> How it works
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-brand-800">
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-500" />
              Live rates from market data; final price confirmed by desk.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-500" />
              Government ID + bank account in the same name required; settlement after desk verification.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-500" />
              <Link href="/crypto/prices" className="font-semibold underline">
                View all live prices
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
