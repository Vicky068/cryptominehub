"use client";

import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { PartAdminForm } from "@/features/admin/part-admin-form";
import {
  emptyPartForm,
  partFormToPayload,
  partToForm,
  type PartFormState,
} from "@/features/admin/part-form-shared";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type AdminPartPageEditorProps = {
  productId: string;
  productName: string;
};

export function AdminPartPageEditor({ productId, productName }: AdminPartPageEditorProps) {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<PartFormState>(emptyPartForm());
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const isAdmin = session?.user?.role === "ADMIN";

  useEffect(() => {
    if (!open || !isAdmin) return;

    async function load() {
      setLoading(true);
      setFormError(null);
      try {
        const res = await fetch(`/api/admin/parts/${productId}`, { credentials: "include" });
        const json = await res.json();
        if (!json.success) {
          setFormError(json.error?.message ?? "Could not load product.");
          return;
        }
        setForm(partToForm(json.data));
      } catch {
        setFormError("Could not load product for editing.");
      } finally {
        setLoading(false);
      }
    }

    void load();
  }, [open, isAdmin, productId]);

  if (status === "loading" || !isAdmin) {
    return null;
  }

  async function saveProduct(event: React.FormEvent) {
    event.preventDefault();
    if (!form.name.trim() || !form.brand.trim()) {
      setFormError("Name and brand are required.");
      return;
    }

    setSaving(true);
    setFormError(null);
    setMessage(null);

    try {
      const res = await fetch(`/api/admin/parts/${productId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(partFormToPayload(form)),
      });
      const json = await res.json();
      if (!json.success) {
        setFormError(json.error?.message ?? "Save failed.");
        setSaving(false);
        return;
      }

      setMessage("Part updated successfully.");
      setOpen(false);
      router.refresh();
    } catch {
      setFormError("Save failed.");
    }

    setSaving(false);
  }

  return (
    <Card className="mb-8 border-brand-200 bg-brand-50/40 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Admin</p>
          <h2 className="mt-1 text-lg font-semibold text-ink-950">Edit part on this page</h2>
          <p className="mt-1 text-sm text-ink-600">
            Update catalog details for <strong>{productName}</strong> without leaving the product page.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button href="/mining-hardware-india" variant="secondary">
            Parts catalog
          </Button>
          <Button href="/admin" variant="secondary">
            Admin dashboard
          </Button>
          <Button type="button" onClick={() => setOpen((value) => !value)}>
            {open ? "Close editor" : "Edit part"}
          </Button>
        </div>
      </div>

      {message && (
        <p className="mt-4 rounded-lg border border-brand-200 bg-white px-3 py-2 text-sm text-brand-800">{message}</p>
      )}

      {open && (
        <div className="mt-5 rounded-xl border border-brand-100 bg-white p-5">
          {loading ? (
            <p className="text-sm text-ink-600">Loading part details…</p>
          ) : (
            <PartAdminForm
              form={form}
              setForm={setForm}
              formError={formError}
              saving={saving}
              submitLabel="Save changes"
              onSubmit={saveProduct}
              onCancel={() => setOpen(false)}
              formKey={productId}
            />
          )}
        </div>
      )}

      <p className="mt-4 text-xs text-ink-500">
        Edit parts and accessories directly on their storefront page from the mining hardware catalog.
      </p>
    </Card>
  );
}
