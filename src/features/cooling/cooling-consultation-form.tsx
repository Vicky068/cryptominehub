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

const schema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(80),
  lastName: z.string().trim().min(1, "Last name is required").max(80),
  email: z.string().trim().email("Enter a valid email"),
  phone: z.string().trim().min(10, "Enter a valid phone number").max(15),
  city: z.string().trim().min(2, "City is required").max(100),
  setupType: z.string().min(1, "Select a setup type"),
  minerCount: z.coerce.number().min(1, "Enter number of miners"),
  concern: z.string().min(1, "Select your primary concern"),
  notes: z.string().trim().min(10, "Describe your setup in at least 10 characters").max(2000),
});

type FormData = z.infer<typeof schema>;

const WHATSAPP_NUMBER = "919005222666";

export function CoolingConsultationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [whatsappHref, setWhatsappHref] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { setupType: "Home mining setup", concern: "Cooling & noise", minerCount: 1 },
  });

  async function onSubmit(data: FormData) {
    setSubmitError(null);

    const message = [
      "Cooling & noise consultation request",
      "",
      `Phone: ${data.phone}`,
      `City: ${data.city}`,
      `Setup type: ${data.setupType}`,
      `Number of miners: ${data.minerCount}`,
      `Primary concern: ${data.concern}`,
      "",
      "Setup details:",
      data.notes,
    ].join("\n");

    try {
      const res = await fetch("/api/inquiries/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone,
          subject: "Cooling & Noise Solutions",
          message,
        }),
      });
      const json = await res.json();
      if (!json.success) {
        setSubmitError(json.error?.message ?? "Could not submit your request. Please try again.");
        return;
      }

      setWhatsappHref(
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
          [
            "Hi CryptoMineHub, I need cooling and noise guidance for my ASIC mining setup.",
            "",
            `Name: ${data.firstName} ${data.lastName}`,
            `City: ${data.city}`,
            `Setup: ${data.setupType}`,
            `Miners: ${data.minerCount}`,
            `Concern: ${data.concern}`,
            data.notes,
          ].join("\n"),
        )}`,
      );
      setSubmitted(true);
    } catch {
      setSubmitError("Network error. Please try again.");
    }
  }

  if (submitted) {
    return (
      <Card className="border-slate-100 p-6 text-center shadow-2xl sm:p-10">
        <CheckCircle2 className="mx-auto h-12 w-12 text-profit-500" />
        <h2 className="mt-4 text-2xl font-semibold text-ink-950">Consultation request received</h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-ink-600 sm:text-base">
          Thank you. Our team will review your setup details and recommend cooling and noise reduction options for your miners.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button href={whatsappHref} target="_blank" rel="noopener noreferrer" className="gap-2">
            <MessageCircle className="h-4 w-4" />
            Share photos on WhatsApp
          </Button>
          <Button href="/contact" variant="secondary">
            Contact support
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="border-slate-100 p-5 shadow-2xl sm:p-8 lg:p-10">
      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5" noValidate>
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
            <Input label="City" placeholder="Bengaluru, Karnataka" {...register("city")} />
          </Field>
          <Select
            label="Setup type"
            options={["Home mining setup", "Dedicated mining room", "Commercial mining farm", "Other"]}
            {...register("setupType")}
          />
          <Field error={errors.minerCount?.message}>
            <Input label="Number of miners" type="number" min={1} {...register("minerCount")} />
          </Field>
          <Select
            label="Primary concern"
            options={["Cooling & noise", "Cooling only", "Noise reduction only", "Ventilation planning"]}
            {...register("concern")}
          />
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-ink-950">Describe your setup</label>
            <textarea
              rows={4}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
              placeholder="Room size, current cooling setup, miner models, noise concerns, ventilation options..."
              {...register("notes")}
            />
            {errors.notes && <p className="mt-1 text-xs font-medium text-red-600">{errors.notes.message}</p>}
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
