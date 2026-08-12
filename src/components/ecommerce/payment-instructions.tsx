import { Building2, Copy, Mail, Phone, QrCode } from "lucide-react";
import { PaymentQrImage } from "@/components/ui/payment-qr-image";
import type { PaymentSettingsPayload } from "@/types/api";

function CopyRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
      <div>
        <p className="text-xs text-ink-500">{label}</p>
        <p className="font-medium text-ink-950">{value}</p>
      </div>
      <button
        type="button"
        className="shrink-0 rounded-lg border border-slate-200 bg-white p-2 text-ink-500 hover:text-brand-600"
        onClick={() => navigator.clipboard.writeText(value)}
        aria-label={`Copy ${label}`}
      >
        <Copy className="h-4 w-4" />
      </button>
    </div>
  );
}

export function PaymentInstructions({
  settings,
  orderId,
  amountLabel,
}: {
  settings: PaymentSettingsPayload;
  orderId?: string;
  amountLabel?: string;
}) {
  if (!settings.isEnabled) {
    return (
      <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
        Manual payment is not configured. Please contact support to complete your order.
      </p>
    );
  }

  const hasUpi = Boolean(settings.upiId?.trim());
  const hasQr = Boolean(settings.qrCodeUrl?.trim());
  const hasBank =
    settings.bankName ||
    settings.accountName ||
    settings.accountNumber ||
    settings.ifscCode;

  return (
    <div className="space-y-6">
      {settings.instructions && (
        <p className="text-sm leading-6 text-ink-600">{settings.instructions}</p>
      )}

      {orderId && (
        <div className="rounded-xl border border-brand-200 bg-brand-50 px-4 py-3">
          <p className="text-xs font-bold uppercase tracking-wide text-brand-700">Order reference</p>
          <p className="mt-1 font-mono text-lg font-semibold text-ink-950">{orderId}</p>
          <p className="mt-1 text-xs text-ink-600">Include this ID in your UPI note or bank transfer reference.</p>
          {amountLabel && <p className="mt-2 text-sm font-semibold text-ink-950">Amount due: {amountLabel}</p>}
        </div>
      )}

      {(hasUpi || hasQr) && (
        <div>
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink-950">
            <QrCode className="h-4 w-4 text-brand-600" />
            UPI payment
          </h3>
          <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
            {hasUpi && <CopyRow label="UPI ID" value={settings.upiId!} />}
            {hasQr && settings.qrCodeUrl && (
              <div className="relative mx-auto flex h-40 w-40 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-2">
                <PaymentQrImage src={settings.qrCodeUrl} alt="UPI QR code" size={160} />
              </div>
            )}
          </div>
        </div>
      )}

      {hasBank && (
        <div>
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink-950">
            <Building2 className="h-4 w-4 text-brand-600" />
            Bank transfer
          </h3>
          <div className="grid gap-2">
            {settings.bankName && <CopyRow label="Bank" value={settings.bankName} />}
            {settings.accountName && <CopyRow label="Account name" value={settings.accountName} />}
            {settings.accountNumber && <CopyRow label="Account number" value={settings.accountNumber} />}
            {settings.ifscCode && <CopyRow label="IFSC" value={settings.ifscCode} />}
            {settings.swiftCode && <CopyRow label="SWIFT / BIC" value={settings.swiftCode} />}
          </div>
        </div>
      )}

      {(settings.supportEmail || settings.supportPhone) && (
        <div className="flex flex-wrap gap-4 text-sm text-ink-600">
          {settings.supportEmail && (
            <span className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              {settings.supportEmail}
            </span>
          )}
          {settings.supportPhone && (
            <span className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              {settings.supportPhone}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
