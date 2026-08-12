"use client";

import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { PartAdminForm } from "@/features/admin/part-admin-form";
import { emptyPartForm, partFormToPayload } from "@/features/admin/part-form-shared";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

type CatalogAddPartProps = {
  onCreated?: () => void;
};

export function CatalogAddPart({ onCreated }: CatalogAddPartProps) {
  const router = useRouter();
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(emptyPartForm());
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  if (session?.user?.role !== "ADMIN") {
    return null;
  }

  function closeModal() {
    if (saving) return;
    setOpen(false);
    setFormError(null);
    setForm(emptyPartForm());
  }

  function openModal() {
    setForm(emptyPartForm());
    setFormError(null);
    setOpen(true);
  }

  async function savePart(event: React.FormEvent) {
    event.preventDefault();
    if (!form.name.trim() || !form.brand.trim()) {
      setFormError("Name and brand are required.");
      return;
    }

    setSaving(true);
    setFormError(null);

    try {
      const res = await fetch("/api/admin/parts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(partFormToPayload(form)),
      });
      const json = await res.json();
      if (!json.success) {
        setFormError(json.error?.message ?? "Could not create part.");
        setSaving(false);
        return;
      }

      closeModal();
      onCreated?.();
      const slug = json.data?.slug as string | undefined;
      if (slug) {
        router.push(`/parts/${slug}`);
        router.refresh();
      } else {
        router.refresh();
      }
    } catch {
      setFormError("Could not create part.");
    }

    setSaving(false);
  }

  return (
    <>
      <Button type="button" onClick={openModal}>
        Add part
      </Button>

      <Modal
        open={open}
        onClose={closeModal}
        preventClose={saving}
        title="Add new part or accessory"
        description="Create a new listing for the parts and accessories catalog."
        className="max-w-4xl"
      >
        <PartAdminForm
          form={form}
          setForm={setForm}
          formError={formError}
          saving={saving}
          submitLabel="Create part"
          onSubmit={savePart}
          onCancel={closeModal}
          formKey="catalog-new-part"
        />
      </Modal>
    </>
  );
}
