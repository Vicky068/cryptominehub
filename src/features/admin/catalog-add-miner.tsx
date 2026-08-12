"use client";

import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { MinerAdminForm } from "@/features/admin/miner-admin-form";
import { emptyMinerForm, minerFormToPayload } from "@/features/admin/miner-form-shared";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

type CatalogAddMinerProps = {
  onCreated?: () => void;
};

export function CatalogAddMiner({ onCreated }: CatalogAddMinerProps) {
  const router = useRouter();
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(emptyMinerForm());
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  if (session?.user?.role !== "ADMIN") {
    return null;
  }

  function closeModal() {
    if (saving) return;
    setOpen(false);
    setFormError(null);
    setForm(emptyMinerForm());
  }

  function openModal() {
    setForm(emptyMinerForm());
    setFormError(null);
    setOpen(true);
  }

  async function saveMiner(event: React.FormEvent) {
    event.preventDefault();
    if (!form.name.trim() || !form.brand.trim()) {
      setFormError("Name and brand are required.");
      return;
    }

    setSaving(true);
    setFormError(null);

    try {
      const res = await fetch("/api/admin/miners", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(minerFormToPayload(form)),
      });
      const json = await res.json();
      if (!json.success) {
        setFormError(json.error?.message ?? "Could not create miner.");
        setSaving(false);
        return;
      }

      closeModal();
      onCreated?.();
      const slug = json.data?.slug as string | undefined;
      if (slug) {
        router.push(`/miner/${slug}`);
        router.refresh();
      } else {
        router.refresh();
      }
    } catch {
      setFormError("Could not create miner.");
    }

    setSaving(false);
  }

  return (
    <>
      <Button type="button" onClick={openModal}>
        Add miner
      </Button>

      <Modal
        open={open}
        onClose={closeModal}
        preventClose={saving}
        title="Add new miner"
        description="Create a new ASIC miner listing for the buy catalog."
        className="max-w-4xl"
      >
        <MinerAdminForm
          form={form}
          setForm={setForm}
          formError={formError}
          saving={saving}
          submitLabel="Create miner"
          onSubmit={saveMiner}
          onCancel={closeModal}
          formKey="catalog-new-miner"
        />
      </Modal>
    </>
  );
}
