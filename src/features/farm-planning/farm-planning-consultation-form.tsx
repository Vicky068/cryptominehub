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
  farmSize: z.string().min(1, "Select farm size"),
  powerAvailable: z.string().trim().min(1, "Enter available power").max(100),
  minerModels: z.string().trim().min(3, "List planned miner models").max(500),
  notes: z.string().trim().max(2000).optional(),
});

type FormData = z.infer<typeof schema>;

export function FarmPlanningConsultationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { farmSize: "Home mining setup (1–5 miners)" },
  });

  async function onSubmit(data: FormData) {
    setSubmitError(null);
    const message = [
      "Mining farm planning consultation",
      "",
      `Phone: ${data.phone}`,
      `City: ${data.city}`,
      `Farm size: ${data.farmSize}`,
      `Available power: ${data.powerAvailable}`,
      `Planned miners: ${data.minerModels}`,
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
          subjectLine: "Mining farm planning consultation",
          inquiryType: "Mining Farm Consultation",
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
      <Card className="border-slate-100 p-6 text-center shadow-2xl sm:p-10">
        <CheckCircle2 className="mx-auto h-12 w-12 text-profit-500" />
        <h3 className="mt-4 text-2xl font-semibold text-ink-950">Request received</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-ink-600">
          Our planning desk will review your site details and contact you with load, cooling, and layout recommendations.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="gap-2"
          >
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
      <h3 className="text-xl font-semibold text-ink-950 sm:text-2xl">Book a farm planning consultation</h3>
      <p className="mt-2 text-sm leading-6 text-ink-600">
        Share your location, available power, and miner models. We&apos;ll advise on electrical, cooling, and layout.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-5" noValidate>
        {submitError && (
          <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{submitError}</p>
        )}

        <div className="grid gap-4 md:grid-cols-2">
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
            <Input label="City / site location" placeholder="Bengaluru, Karnataka" {...register("city")} />
          </Field>
          <Field error={errors.farmSize?.message}>
            <Select
              label="Farm size"
              options={[
                "Home mining setup (1–5 miners)",
                "Small mining farm (5–20 miners)",
                "Medium commercial farm (20–100 miners)",
                "Large industrial farm (100+ miners)",
              ]}
              {...register("farmSize")}
            />
          </Field>
          <Field error={errors.powerAvailable?.message}>
            <Input
              label="Available power"
              placeholder="e.g. 32A single-phase, 63A 3-phase"
              {...register("powerAvailable")}
            />
          </Field>
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-ink-950">Planned miner models</label>
            <textarea
              rows={3}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
              placeholder="e.g. 8× Antminer S21, 4× Whatsminer M60S"
              {...register("minerModels")}
            />
            {errors.minerModels && (
              <p className="mt-1 text-xs font-medium text-red-600">{errors.minerModels.message}</p>
            )}
          </div>
          <div className="md:col-span-2">
            <Input label="Additional notes (optional)" placeholder="Room size, timeline, cooling concerns…" {...register("notes")} />
          </div>
        </div>

        <p className="text-xs text-ink-500">
          Need help now?{" "}
          <Link href="/contact" className="font-semibold text-brand-600 hover:underline">
            Contact us
          </Link>{" "}
          or message us on WhatsApp.
        </p>

        <div className="flex flex-wrap justify-end gap-3 border-t border-line pt-5">
          <Button
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            className="gap-2"
          >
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
