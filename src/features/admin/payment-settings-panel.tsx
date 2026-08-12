"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ImageFilePickerButton } from "@/components/ui/image-file-picker-button";
import { Input } from "@/components/ui/input";
import { PaymentQrImage } from "@/components/ui/payment-qr-image";
import { AdminPageHeader } from "@/features/admin/admin-page-header";
import type { PaymentSettingsPayload } from "@/types/api";

export function PaymentSettingsPanel() {
  const [settings, setSettings] = useState<PaymentSettingsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/payment-settings", { credentials: "include" });
      const json = await res.json();
      if (json.success) setSettings(json.data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function save(event: React.FormEvent) {
    event.preventDefault();
    if (!settings) return;
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/admin/payment-settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(settings),
      });
      const json = await res.json();
      if (json.success) {
        setSettings(json.data);
        setMessage("Payment settings saved.");
      } else {
        setMessage(json.error?.message ?? "Save failed.");
      }
    } catch {
      setMessage("Save failed.");
    }
    setSaving(false);
  }

  function update<K extends keyof PaymentSettingsPayload>(key: K, value: PaymentSettingsPayload[K]) {
    setSettings((prev) => (prev ? { ...prev, [key]: value } : prev));
  }

  async function uploadLocalQr(file: File) {
    setUploading(true);
    setUploadError(null);
    setMessage(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/payment-qr", {
        method: "POST",
        credentials: "include",
        body: formData,
      });
      const json = await res.json();
      if (!json.success) {
        setUploadError(json.error?.message ?? "Upload failed.");
        return;
      }
      setSettings(json.data.settings);
      setMessage("QR code uploaded and saved.");
    } catch {
      setUploadError("Upload failed. Try again.");
    } finally {
      setUploading(false);
    }
  }

  if (loading) return <p className="text-sm text-ink-600">Loading payment settings…</p>;
  if (!settings) return <p className="text-sm text-red-600">Could not load payment settings.</p>;

  return (
    <>
      <AdminPageHeader
        title="Payment"
        description="UPI ID, QR code, and bank details shown to buyers after checkout."
      />
      <Card className="p-6">
        <form onSubmit={save} className="grid gap-5">
          <label className="flex items-center gap-3 text-sm font-medium text-ink-700">
            <input
              type="checkbox"
              checked={settings.isEnabled}
              onChange={(e) => update("isEnabled", e.target.checked)}
              className="h-4 w-4 rounded border-line"
            />
            Enable manual checkout
          </label>

          <label className="grid gap-2 text-sm font-medium text-ink-700">
            Instructions for buyers
            <textarea
              className="min-h-[100px] rounded-lg border border-line px-3 py-2 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-50"
              value={settings.instructions ?? ""}
              onChange={(e) => update("instructions", e.target.value || null)}
              placeholder="Pay via UPI or bank transfer and email your receipt…"
            />
          </label>

          <div className="grid gap-4 md:grid-cols-2">
            <Input
              label="UPI ID"
              placeholder="yourname@upi"
              value={settings.upiId ?? ""}
              onChange={(e) => update("upiId", e.target.value || null)}
            />
            <Input
              label="Support email"
              type="email"
              value={settings.supportEmail ?? ""}
              onChange={(e) => update("supportEmail", e.target.value || null)}
            />
            <Input
              label="Support phone"
              value={settings.supportPhone ?? ""}
              onChange={(e) => update("supportPhone", e.target.value || null)}
            />
          </div>

          <div>
            <p className="mb-2 text-sm font-medium text-ink-700">UPI QR code image</p>
            <p className="mb-3 text-xs text-ink-500">
              Images are saved to <code className="text-ink-600">public/uploads/payment/</code> on the server (works on
              Hostinger without extra setup).
            </p>
            <div className="flex flex-wrap items-start gap-4">
              {settings.qrCodeUrl && (
                <div className="relative h-36 w-36 overflow-hidden rounded-xl border border-line bg-white p-2">
                  <PaymentQrImage src={settings.qrCodeUrl} alt="Payment QR" className="h-full w-full object-contain" />
                </div>
              )}
              <div className="flex flex-col gap-2">
                <ImageFilePickerButton
                  label="Upload QR image"
                  loadingLabel="Uploading…"
                  loading={uploading}
                  disabled={saving}
                  onFilesSelected={(files) => {
                    const file = files[0];
                    if (file) void uploadLocalQr(file);
                  }}
                />
                {settings.qrCodeUrl && (
                  <Button
                    type="button"
                    variant="secondary"
                    disabled={uploading || saving}
                    onClick={() => update("qrCodeUrl", null)}
                  >
                    Remove QR
                  </Button>
                )}
              </div>
            </div>
            {uploadError && (
              <p className="mt-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{uploadError}</p>
            )}
          </div>

          <div className="border-t border-line pt-5">
            <h3 className="text-sm font-semibold text-ink-950">Bank account</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Input
                label="Bank name"
                value={settings.bankName ?? ""}
                onChange={(e) => update("bankName", e.target.value || null)}
              />
              <Input
                label="Account holder name"
                value={settings.accountName ?? ""}
                onChange={(e) => update("accountName", e.target.value || null)}
              />
              <Input
                label="Account number"
                value={settings.accountNumber ?? ""}
                onChange={(e) => update("accountNumber", e.target.value || null)}
              />
              <Input
                label="IFSC code"
                value={settings.ifscCode ?? ""}
                onChange={(e) => update("ifscCode", e.target.value || null)}
              />
              <Input
                label="SWIFT / BIC (optional)"
                value={settings.swiftCode ?? ""}
                onChange={(e) => update("swiftCode", e.target.value || null)}
              />
            </div>
          </div>

          {message && (
            <p className="rounded-lg border border-brand-200 bg-brand-50 px-3 py-2 text-sm text-brand-800">{message}</p>
          )}

          <Button type="submit" disabled={saving || uploading}>
            {saving ? "Saving…" : "Save payment settings"}
          </Button>
        </form>
      </Card>
    </>
  );
}
