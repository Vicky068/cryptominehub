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
  brand: z.string().trim().min(2, "Brand is required").max(100),
  model: z.string().trim().min(2, "Model is required").max(120),
  issueType: z.string().min(1, "Select an issue type"),
  issueDescription: z.string().trim().min(10, "Describe the issue in at least 10 characters").max(2000),
  notes: z.string().trim().max(2000).optional(),
});

type FormData = z.infer<typeof schema>;

const STEP1_FIELDS = ["firstName", "lastName", "email", "phone", "city"] as const;
const STEP2_FIELDS = ["brand", "model", "issueType", "issueDescription"] as const;

const WHATSAPP_NUMBER = "919005222666";

const ISSUE_TYPES = [
  "Low or no hashrate",
  "Hash board failure",
  "Control board failure",
  "PSU failure",
  "Fan / overheating issue",
  "Firmware error",
  "Network / connectivity issue",
  "Boot failure",
  "Other / not sure",
] as const;

function buildWhatsAppLink(data: FormData) {
  const text = [
    "Hi CryptoMineHub, I need ASIC miner repair support.",
    "",
    `Name: ${data.firstName} ${data.lastName}`,
    `Phone: ${data.phone}`,
    `City: ${data.city}`,
    `Brand: ${data.brand}`,
    `Model: ${data.model}`,
    `Issue: ${data.issueType}`,
    `Description: ${data.issueDescription}`,
    data.notes ? `Notes: ${data.notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function RepairRequestForm() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [whatsappHref, setWhatsappHref] = useState("");

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { issueType: ISSUE_TYPES[0] },
  });

  async function goToNextStep() {
    setSubmitError(null);
    const fields = step === 1 ? [...STEP1_FIELDS] : step === 2 ? [...STEP2_FIELDS] : [];
    if (fields.length > 0) {
      const valid = await trigger(fields);
      if (!valid) {
        setSubmitError("Please fix the highlighted fields before continuing.");
        return;
      }
    }
    setStep((current) => Math.min(3, current + 1));
  }

  async function onSubmit(data: FormData) {
    setSubmitError(null);

    const message = [
      "ASIC Miner Repair request",
      "",
      `Phone: ${data.phone}`,
      `City: ${data.city}`,
      `Brand: ${data.brand}`,
      `Model: ${data.model}`,
      `Issue type: ${data.issueType}`,
      "",
      "Issue description:",
      data.issueDescription,
      data.notes ? `\nAdditional notes:\n${data.notes}` : "",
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
          subject: "ASIC Miner Repair",
          message,
        }),
      });
      const json = await res.json();
      if (!json.success) {
        setSubmitError(json.error?.message ?? "Could not submit your repair request. Please try again.");
        return;
      }

      setWhatsappHref(buildWhatsAppLink(data));
      setSubmitted(true);
    } catch {
      setSubmitError("Network error. Please try again.");
    }
  }

  if (submitted) {
    return (
      <Card className="border-slate-100 p-6 text-center shadow-2xl sm:p-10">
        <CheckCircle2 className="mx-auto h-12 w-12 text-profit-500" />
        <h2 className="mt-4 text-2xl font-semibold text-ink-950">Repair request received</h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-ink-600 sm:text-base">
          Thank you. Our technicians will review your miner details and contact you with a diagnosis plan and repair estimate.
          Share error screenshots on WhatsApp to speed up troubleshooting.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button href={whatsappHref} target="_blank" rel="noopener noreferrer" className="gap-2">
            <MessageCircle className="h-4 w-4" />
            Share details on WhatsApp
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
      <div className="mb-6 flex gap-2">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className={`h-2 flex-1 rounded-full transition-colors ${step >= item ? "bg-brand-600" : "bg-slate-200"}`}
            aria-hidden
          />
        ))}
      </div>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Step {step} of 3</p>
          <p className="mt-1 text-sm text-ink-600">
            {step === 1 && "Your contact details"}
            {step === 2 && "Miner model and issue details"}
            {step === 3 && "Review and submit repair request"}
          </p>
        </div>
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
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5" noValidate>
        {submitError && (
          <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{submitError}</p>
        )}

        <div className={step === 1 ? "grid gap-4 md:grid-cols-2" : "hidden"}>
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
            <Input label="City" placeholder="Lucknow, Uttar Pradesh" {...register("city")} />
          </Field>
        </div>

        <div className={step === 2 ? "grid gap-4 md:grid-cols-2" : "hidden"}>
          <Field error={errors.brand?.message}>
            <Input label="Miner brand" placeholder="Bitmain Antminer" {...register("brand")} />
          </Field>
          <Field error={errors.model?.message}>
            <Input label="Model number" placeholder="Antminer S19 Pro" {...register("model")} />
          </Field>
          <div className="md:col-span-2">
            <Select label="Issue type" options={[...ISSUE_TYPES]} {...register("issueType")} />
          </div>
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-ink-950">Issue description</label>
            <textarea
              rows={4}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
              placeholder="Describe error codes, symptoms, when the issue started, and any recent changes..."
              {...register("issueDescription")}
            />
            {errors.issueDescription && <p className="mt-1 text-xs font-medium text-red-600">{errors.issueDescription.message}</p>}
          </div>
        </div>

        <div className={step === 3 ? "grid gap-4" : "hidden"}>
          <div className="rounded-2xl border border-brand-100 bg-brand-50/50 p-5">
            <p className="text-sm font-semibold text-ink-950">Share diagnostic details after submitting</p>
            <p className="mt-2 text-sm leading-6 text-ink-600">
              Send miner photos, error screenshots, and log files on WhatsApp so our technicians can provide a faster repair
              estimate.
            </p>
            <Button
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              className="mt-4 gap-2"
            >
              <MessageCircle className="h-4 w-4" />
              Open WhatsApp
            </Button>
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-ink-950">Additional notes (optional)</label>
            <textarea
              rows={3}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
              placeholder="Quantity of miners, urgency, pickup preference, etc."
              {...register("notes")}
            />
          </div>
          <p className="text-xs text-ink-500">
            By submitting, you agree to our diagnostic and repair process. Need help?{" "}
            <Link href="/contact" className="font-semibold text-brand-600 hover:underline">
              Contact us
            </Link>
            .
          </p>
        </div>

        <div className="flex justify-between border-t border-line pt-5">
          <Button type="button" variant="secondary" onClick={() => setStep(Math.max(1, step - 1))} disabled={step === 1}>
            Back
          </Button>
          {step < 3 ? (
            <Button type="button" onClick={() => void goToNextStep()}>
              Continue
            </Button>
          ) : (
            <Button type="submit" disabled={isSubmitting} className="gap-2">
              {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              {isSubmitting ? "Submitting…" : "Submit repair request"}
            </Button>
          )}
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
