"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CONTACT_SUBJECTS, createContactInquirySchema } from "@/validations/inquiry";

type ContactFormData = z.infer<typeof createContactInquirySchema>;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(createContactInquirySchema),
    defaultValues: { inquiryType: CONTACT_SUBJECTS[0] },
  });

  async function onSubmit(data: ContactFormData) {
    setError(null);
    const trimmedName = data.firstName.trim();
    const spaceIndex = trimmedName.indexOf(" ");
    const firstName = spaceIndex > 0 ? trimmedName.slice(0, spaceIndex) : trimmedName;
    const lastName = spaceIndex > 0 ? trimmedName.slice(spaceIndex + 1).trim() : undefined;

    try {
      const res = await fetch("/api/inquiries/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          firstName,
          lastName,
        }),
      });
      const json = await res.json();
      if (!json.success) {
        setError(json.error?.message ?? "Could not send your message. Please try again.");
        return;
      }
      setSubmitted(true);
      reset({ inquiryType: CONTACT_SUBJECTS[0] });
    } catch {
      setError("Network error. Please try again.");
    }
  }

  if (submitted) {
    return (
      <Card className="w-full border-slate-200 p-6 text-center shadow-lg sm:p-8">
        <CheckCircle2 className="mx-auto h-12 w-12 text-profit-500" />
        <h2 className="mt-4 text-2xl font-semibold text-ink-950">Inquiry sent</h2>
        <p className="mx-auto mt-2 max-w-md text-base leading-7 text-ink-600">
          Thanks for reaching out. We aim to respond to all business inquiries within one business day.
        </p>
        <Button className="mt-6" variant="secondary" onClick={() => setSubmitted(false)}>
          Send another inquiry
        </Button>
      </Card>
    );
  }

  return (
    <Card className="w-full border-slate-200 p-6 shadow-lg sm:p-8">
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
        <input type="text" className="hidden" tabIndex={-1} autoComplete="off" {...register("companyWebsite")} />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Field label="Full Name" error={errors.firstName?.message}>
            <input type="text" className={inputClass} placeholder="Your full name" {...register("firstName")} />
          </Field>

          <Field label="Email Address" error={errors.email?.message}>
            <input type="email" className={inputClass} placeholder="you@example.com" {...register("email")} />
          </Field>

          <Field label="Phone Number" error={errors.phone?.message}>
            <input type="tel" className={inputClass} placeholder="+91 90000 00000" {...register("phone")} />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Company Name (Optional)" error={errors.companyName?.message}>
            <input type="text" className={inputClass} placeholder="Your company" {...register("companyName")} />
          </Field>

          <Field label="Subject" error={errors.subjectLine?.message}>
            <input type="text" className={inputClass} placeholder="Brief summary of your inquiry" {...register("subjectLine")} />
          </Field>
        </div>

        <Field label="Inquiry Type" error={errors.inquiryType?.message}>
          <select className={inputClass} {...register("inquiryType")}>
            {CONTACT_SUBJECTS.map((inquiryType) => (
              <option key={inquiryType} value={inquiryType}>
                {inquiryType}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Message" error={errors.message?.message}>
          <textarea
            rows={5}
            className={`${inputClass} resize-none`}
            placeholder="Tell us about your mining goals, repair needs, or consultation request..."
            {...register("message")}
          />
        </Field>

        {error && <p className="text-sm font-medium text-red-600">{error}</p>}

        <Button type="submit" className="w-full gap-3 py-4 text-base" disabled={isSubmitting}>
          {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
          {isSubmitting ? "Sending…" : "Send Inquiry"}
        </Button>
      </form>
    </Card>
  );
}

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-base outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500";

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-ink-950">{label}</label>
      {children}
      {error && <p className="text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}
