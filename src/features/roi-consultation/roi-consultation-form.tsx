"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

const WHATSAPP_NUMBER = "919005222666";

const schema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(80),
  lastName: z.string().trim().min(1, "Last name is required").max(80),
  email: z.string().trim().email("Enter a valid email"),
  phone: z.string().trim().min(10, "Enter a valid phone number").max(15),
  city: z.string().trim().min(2, "City is required").max(100),
  investmentBudget: z.string().trim().min(1, "Enter your investment budget").max(100),
  electricityRate: z.string().trim().min(1, "Enter your electricity rate").max(100),
  setupType: z.string().min(1, "Select setup type"),
  minerInterest: z.string().trim().min(3, "Tell us which miners you're considering").max(500),
  notes: z.string().trim().max(2000).optional(),
});

type FormData = z.infer<typeof schema>;

export function RoiConsultationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { setupType: "First-time home mining setup" },
  });

  async function onSubmit(data: FormData) {
    setSubmitError(null);
    const message = [
      "ROI consultation request",
      "",
      `Phone: ${data.phone}`,
      `City: ${data.city}`,
      `Investment budget: ${data.investmentBudget}`,
      `Electricity rate: ${data.electricityRate}`,
      `Setup type: ${data.setupType}`,
      `Miners of interest: ${data.minerInterest}`,
      data.notes ? `Notes: ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const res = await fetch("/api/inquiries/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone,
          subjectLine: "ROI consultation request",
          inquiryType: "General Inquiry",
          message,
        }),
      });
      const json = await res.json();
      if (!json.success) {
        setSubmitError(json.error?.message ?? "Could not submit request.");
        return;
      }
      setSubmitted(true);
    } catch {
      setSubmitError("Network error. Please try again.");
    }
  }

  if (submitted) {
    return (
      <Card className="w-full border-slate-100 p-6 text-center shadow-2xl sm:p-10">
        <CheckCircle2 className="mx-auto h-12 w-12 text-profit-500" />
        <h3 className="mt-4 text-2xl font-semibold text-ink-950">Request received</h3>
        <p className="mx-auto mt-2 max-w-md text-base leading-7 text-ink-600">
          Our team will review your investment goals and contact you with personalized ROI recommendations.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="gap-2">
            <MessageCircle className="h-4 w-4" />
            WhatsApp us
          </Button>
          <Button href="/contact" variant="secondary">
            Contact support
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="w-full border-slate-100 p-5 shadow-2xl sm:p-8 lg:p-10">
      <h3 className="text-xl font-semibold text-ink-950 sm:text-2xl">Book an ROI consultation</h3>
      <p className="mt-2 text-base leading-7 text-ink-600">
        Share your budget, electricity rate, and mining goals. We&apos;ll provide personalized profitability guidance.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-5" noValidate>
        {submitError && (
          <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{submitError}</p>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field error={errors.firstName?.message}>
            <Input label="First name" placeholder="Rahul" {...register("firstName")} />
          </Field>
          <Field error={errors.lastName?.message}>
            <Input label="Last name" placeholder="Sharma" {...register("lastName")} />
          </Field>
          <Field error={errors.email?.message}>
            <Input label="Email" type="email" placeholder="rahul@example.com" {...register("email")} />
          </Field>
          <Field error={errors.phone?.message}>
            <Input label="Phone (WhatsApp)" placeholder="+91 98765 43210" {...register("phone")} />
          </Field>
          <Field error={errors.city?.message}>
            <Input label="City / location" placeholder="Lucknow, Uttar Pradesh" {...register("city")} />
          </Field>
          <Field error={errors.setupType?.message}>
            <Select
              label="Setup type"
              options={[
                "First-time home mining setup",
                "Individual ASIC miner investment",
                "Small mining farm (5–20 miners)",
                "Commercial mining farm (20+ miners)",
                "Expand existing mining operation",
              ]}
              {...register("setupType")}
            />
          </Field>
          <Field error={errors.investmentBudget?.message}>
            <Input label="Investment budget" placeholder="e.g. ₹5,00,000 – ₹10,00,000" {...register("investmentBudget")} />
          </Field>
          <Field error={errors.electricityRate?.message}>
            <Input label="Electricity rate" placeholder="e.g. ₹8/kWh" {...register("electricityRate")} />
          </Field>
          <div className="sm:col-span-2 lg:col-span-3">
            <label className="mb-2 block text-sm font-semibold text-ink-950">Miners you&apos;re considering</label>
            <textarea
              rows={3}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
              placeholder="e.g. Antminer S21, WhatsMiner M60S, or open to recommendations"
              {...register("minerInterest")}
            />
            {errors.minerInterest && (
              <p className="mt-1 text-xs font-medium text-red-600">{errors.minerInterest.message}</p>
            )}
          </div>
          <div className="sm:col-span-2 lg:col-span-3">
            <Input label="Additional notes (optional)" placeholder="Mining goals, timeline, infrastructure questions…" {...register("notes")} />
          </div>
        </div>

        <p className="text-sm text-ink-500">
          Need help now?{" "}
          <Link href="/contact" className="font-semibold text-brand-600 hover:underline">
            Contact us
          </Link>{" "}
          or message us on WhatsApp.
        </p>

        <div className="flex flex-wrap justify-end gap-3 border-t border-line pt-5">
          <Button href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" variant="secondary" className="gap-2">
            <MessageCircle className="h-4 w-4" />
            WhatsApp us
          </Button>
          <Button type="submit" disabled={isSubmitting} className="gap-2">
            {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            {isSubmitting ? "Submitting…" : "Request consultation"}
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
