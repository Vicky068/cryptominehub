"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { createProductInquirySchema } from "@/validations/inquiry";

type InquiryData = z.infer<typeof createProductInquirySchema>;

export function InquiryForm({
  title = "Inquiry form",
  buttonLabel = "Submit inquiry",
  productId,
  listingId,
  contextTitle,
}: {
  title?: string;
  buttonLabel?: string;
  productId?: string;
  listingId?: string;
  contextTitle?: string;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryData>({
    resolver: zodResolver(createProductInquirySchema),
    defaultValues: {
      quantity: 1,
      productId,
      listingId,
      contextTitle,
    },
  });

  async function onSubmit(data: InquiryData) {
    setError(null);
    try {
      const res = await fetch("/api/inquiries/product", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          productId: productId ?? data.productId,
          listingId: listingId ?? data.listingId,
          contextTitle: contextTitle ?? data.contextTitle,
        }),
      });
      const json = await res.json();
      if (!json.success) {
        setError(json.error?.message ?? "Could not submit inquiry. Please try again.");
        return;
      }
      setSubmitted(true);
      reset({ quantity: 1, productId, listingId, contextTitle });
    } catch {
      setError("Network error. Please try again.");
    }
  }

  if (submitted) {
    return (
      <Card className="p-8 text-center">
        <CheckCircle2 className="mx-auto h-11 w-11 text-profit-500" />
        <h3 className="mt-4 text-xl font-semibold text-ink-950">Inquiry submitted</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-ink-600">
          Our procurement desk will follow up at your email with availability, lead time, and shipping
          options for your destination.
        </p>
        <Button className="mt-5" variant="secondary" onClick={() => setSubmitted(false)}>
          Send another inquiry
        </Button>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <h2 className="mb-5 text-xl font-semibold text-ink-950">{title}</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 md:grid-cols-2" noValidate>
        <input type="text" className="hidden" tabIndex={-1} autoComplete="off" {...register("companyWebsite")} />

        <Field error={errors.name?.message}>
          <Input label="Name" placeholder="Procurement contact" {...register("name")} />
        </Field>
        <Field error={errors.email?.message}>
          <Input label="Work email" placeholder="you@company.com" type="email" {...register("email")} />
        </Field>
        <Field error={errors.quantity?.message}>
          <Input label="Quantity" placeholder="10" type="number" {...register("quantity")} />
        </Field>
        <Field error={errors.destination?.message}>
          <Input label="Destination" placeholder="India, Nepal, Bangladesh…" {...register("destination")} />
        </Field>
        <div className="md:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-ink-700">Notes (optional)</label>
          <textarea
            rows={3}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 resize-none"
            placeholder="Voltage, hosting site, delivery window…"
            {...register("message")}
          />
        </div>
        {error && (
          <p className="md:col-span-2 text-sm font-medium text-red-600">{error}</p>
        )}
        <div className="md:col-span-2">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            {isSubmitting ? "Submitting…" : buttonLabel}
          </Button>
        </div>
      </form>
    </Card>
  );
}

function Field({ children, error }: { children: React.ReactNode; error?: string }) {
  return (
    <div>
      {children}
      {error && <p className="mt-1 text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}
