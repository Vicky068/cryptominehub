"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { MinerImageUpload } from "@/features/admin/miner-image-upload";
import type { MinerFormState } from "@/features/admin/miner-form-shared";

type MinerAdminFormProps = {
  form: MinerFormState;
  setForm: React.Dispatch<React.SetStateAction<MinerFormState>>;
  formError: string | null;
  saving: boolean;
  submitLabel: string;
  onSubmit: (event: React.FormEvent) => void;
  onCancel?: () => void;
  formKey?: string;
};

export function MinerAdminForm({
  form,
  setForm,
  formError,
  saving,
  submitLabel,
  onSubmit,
  onCancel,
  formKey = "miner-form",
}: MinerAdminFormProps) {
  function setField<K extends keyof MinerFormState>(key: K, value: MinerFormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      {formError && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{formError}</p>
      )}
      <div className="grid gap-4 md:grid-cols-2">
        <Input label="Name *" value={form.name} onChange={(e) => setField("name", e.target.value)} required />
        <Input label="Brand *" value={form.brand} onChange={(e) => setField("brand", e.target.value)} required />
        <Input
          label="Slug (optional)"
          placeholder="auto-generated from name"
          value={form.slug}
          onChange={(e) => setField("slug", e.target.value)}
        />
        <Input label="Price (USD)" type="number" min={0} value={form.price} onChange={(e) => setField("price", e.target.value)} />
        <Input
          label="Sale price (USD)"
          type="number"
          min={0}
          value={form.discountedPrice}
          onChange={(e) => setField("discountedPrice", e.target.value)}
        />
        <Input label="Stock" type="number" min={0} value={form.stock} onChange={(e) => setField("stock", e.target.value)} />
        <Select
          label="Stock status"
          value={form.stockStatus}
          onChange={(e) => setField("stockStatus", e.target.value as MinerFormState["stockStatus"])}
          options={["IN_STOCK", "OUT_OF_STOCK", "PREORDER"]}
        />
      </div>

      <MinerImageUpload
        key={formKey}
        images={form.images}
        primaryIndex={form.primaryImageIndex}
        onChange={(images) => {
          setForm((prev) => ({
            ...prev,
            images,
            image: images[prev.primaryImageIndex] ?? images[0] ?? "",
          }));
        }}
        onPrimaryIndexChange={(index) => {
          setForm((prev) => ({
            ...prev,
            primaryImageIndex: index,
            image: prev.images[index] ?? prev.image,
          }));
        }}
      />

      <Input
        label="Or paste image URL"
        placeholder="https://… or /uploads/products/…"
        value={form.image}
        onChange={(e) => {
          const url = e.target.value;
          setForm((prev) => {
            const images = [...prev.images];
            if (url && images.length === 0) images.push(url);
            else if (url && prev.primaryImageIndex < images.length) images[prev.primaryImageIndex] = url;
            return { ...prev, image: url, images };
          });
        }}
      />

      <Input
        label="Short description"
        value={form.shortDescription}
        onChange={(e) => setField("shortDescription", e.target.value)}
      />
      <label className="grid gap-2 text-sm font-medium text-ink-700">
        Full description
        <textarea
          className="min-h-[80px] rounded-lg border border-line px-3 py-2 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-50"
          value={form.description}
          onChange={(e) => setField("description", e.target.value)}
        />
      </label>

      <div className="border-t border-line pt-4">
        <h3 className="text-sm font-semibold text-ink-950">Specifications</h3>
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          <Input label="Algorithm" value={form.algorithm} onChange={(e) => setField("algorithm", e.target.value)} />
          <Input label="Hashrate" type="number" value={form.hashrate} onChange={(e) => setField("hashrate", e.target.value)} />
          <Input label="Hashrate unit" value={form.hashrateUnit} onChange={(e) => setField("hashrateUnit", e.target.value)} />
          <Input label="Power" placeholder="3250W" value={form.power} onChange={(e) => setField("power", e.target.value)} />
          <Input label="Efficiency" placeholder="15 J/TH" value={form.efficiency} onChange={(e) => setField("efficiency", e.target.value)} />
          <Select
            label="Cooling"
            value={form.coolingType || "—"}
            onChange={(e) => {
              const v = e.target.value;
              setField("coolingType", v === "—" ? "" : (v as MinerFormState["coolingType"]));
            }}
            options={["—", "AIR", "HYDRO", "IMMERSION"]}
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-4">
        <label className="flex items-center gap-2 text-sm font-medium text-ink-700">
          <input type="checkbox" checked={form.isActive} onChange={(e) => setField("isActive", e.target.checked)} />
          Active on storefront
        </label>
        <label className="flex items-center gap-2 text-sm font-medium text-ink-700">
          <input type="checkbox" checked={form.isFeatured} onChange={(e) => setField("isFeatured", e.target.checked)} />
          Featured
        </label>
      </div>

      <div className="flex flex-wrap gap-2 border-t border-line pt-4">
        <Button type="submit" disabled={saving}>
          {saving ? "Saving…" : submitLabel}
        </Button>
        {onCancel && (
          <Button type="button" variant="secondary" disabled={saving} onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
