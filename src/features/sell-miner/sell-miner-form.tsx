"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import type { FieldErrors } from "react-hook-form";
import { z } from "zod";
import { AuthPromptCard } from "@/components/auth/auth-prompt-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { ImageUploadGrid, type PendingImage } from "@/components/ui/image-upload-grid";
import { Toast } from "@/components/ui/toast";
import { SELLER_DASHBOARD_PATH, SELLER_LIST_PATH } from "@/lib/dashboard-paths";
import type { ProductListItem } from "@/types/api";

const schema = z.object({
  productId: z.string().min(1, "Select a miner model from the catalog"),
  quantity: z.coerce.number().min(1, "Quantity must be at least 1"),
  condition: z.string().min(1, "Select a condition"),
  hashboardStatus: z.string().min(2, "Describe hashboard status"),
  psuStatus: z.string().min(2, "Describe PSU status"),
  runtimeStatus: z.string().min(2, "Describe runtime status"),
  expectedPrice: z.coerce.number().min(1000, "Price must be at least ₹1,000"),
  location: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const CONDITION_MAP: Record<string, "NEW" | "USED" | "REFURBISHED"> = {
  Excellent: "USED",
  Good: "USED",
  Refurbished: "REFURBISHED",
  "Parts only": "USED",
};

const STEP1_FIELDS = ["productId", "quantity", "condition", "expectedPrice"] as const;
const STEP2_FIELDS = ["hashboardStatus", "psuStatus", "runtimeStatus"] as const;

function firstErrorStep(errors: FieldErrors<FormData>): number {
  if (STEP1_FIELDS.some((key) => errors[key])) return 1;
  if (STEP2_FIELDS.some((key) => errors[key])) return 2;
  return 3;
}

export function SellMinerForm() {
  const router = useRouter();
  const { data: session, status, update } = useSession();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [pendingImages, setPendingImages] = useState<PendingImage[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<ProductListItem | null>(null);
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState<ProductListItem[]>([]);
  const [searching, setSearching] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [upgrading, setUpgrading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    trigger,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { condition: "Excellent", quantity: 1 },
    shouldUnregister: false,
  });

  const productId = watch("productId");

  useEffect(() => {
    if (search.length < 2) {
      setProducts([]);
      return;
    }

    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const url = new URL("/api/products", window.location.origin);
        url.searchParams.set("search", search);
        url.searchParams.set("category", "MINER");
        url.searchParams.set("limit", "20");
        url.searchParams.set("isActive", "true");
        const res = await fetch(url.toString());
        const json = await res.json();
        if (json.success) setProducts(json.data);
      } finally {
        setSearching(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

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
    if (step === 1 && !selectedProduct) {
      setSubmitError("Select a miner model from the search results.");
      return;
    }
    setStep((s) => Math.min(3, s + 1));
  }

  function onInvalid(formErrors: FieldErrors<FormData>) {
    const targetStep = firstErrorStep(formErrors);
    setStep(targetStep);
    setSubmitError("Please complete all required fields before submitting.");
  }

  async function onSubmit(data: FormData) {
    if (!session?.user) return;

    if (pendingImages.length === 0) {
      setStep(3);
      setSubmitError("Add at least one photo of the hardware.");
      return;
    }

    const product = selectedProduct;
    if (!product || product.id !== data.productId) {
      setStep(1);
      setSubmitError("Select a miner model from the catalog search.");
      return;
    }

    setSubmitError(null);
    setSubmitting(true);

    const description = [
      `Quantity: ${data.quantity}`,
      `Hashboards: ${data.hashboardStatus}`,
      `PSU: ${data.psuStatus}`,
      `Runtime: ${data.runtimeStatus}`,
    ].join("\n");

    try {
      const formData = new FormData();
      formData.append(
        "data",
        JSON.stringify({
          productId: data.productId,
          title: `${product.name} — ${data.condition}`,
          description,
          condition: CONDITION_MAP[data.condition] ?? "USED",
          price: data.expectedPrice,
          location: data.location || undefined,
        }),
      );
      pendingImages.forEach((img) => formData.append("images", img.file));

      const response = await fetch("/api/listings", {
        method: "POST",
        credentials: "include",
        body: formData,
      });

      const json = await response.json();
      if (!json.success) {
        setSubmitError(json.error?.message ?? "Could not submit listing.");
        setSubmitting(false);
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitError("Network error. Please try again.");
    }

    setSubmitting(false);
  }

  async function becomeSeller() {
    setSubmitError(null);
    setUpgrading(true);

    try {
      const response = await fetch("/api/auth/become-seller", {
        method: "POST",
        credentials: "include",
      });
      const json = await response.json();
      if (!json.success) {
        setSubmitError(json.error?.message ?? "Could not upgrade your account.");
        return;
      }

      await update({ role: "SELLER" });
      router.refresh();
    } catch {
      setSubmitError("Network error. Please try again.");
    } finally {
      setUpgrading(false);
    }
  }

  if (status === "loading") {
    return <Card className="p-8 text-center text-sm text-ink-600">Loading account…</Card>;
  }

  if (!session?.user) {
    return (
      <AuthPromptCard
        title="Sign in to list your miner"
        description="Create a seller account or sign in to submit your used miner. After admin approval, your listing appears on the used miners marketplace."
        callbackUrl={SELLER_LIST_PATH}
        role="SELLER"
        signInLabel="Sign in"
        signUpLabel="Create seller account"
      />
    );
  }

  const userRole = session.user.role;

  if (userRole === "USER") {
    return (
      <Card className="p-8 text-center">
        <h2 className="text-xl font-semibold text-ink-950">Upgrade to seller account</h2>
        <p className="mt-2 text-sm leading-6 text-ink-600">
          You are signed in as a buyer. Upgrade to a seller account to list your used miner with full hardware details.
        </p>
        {submitError && (
          <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{submitError}</p>
        )}
        <Button className="mt-6" onClick={() => void becomeSeller()} disabled={upgrading}>
          {upgrading ? "Upgrading…" : "Become a seller"}
        </Button>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      {submitted && <Toast message="Listing submitted for verification" />}
      <div className="mb-6 flex gap-2">
        {[1, 2, 3].map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setStep(item)}
            className={`h-2 flex-1 rounded-full ${step >= item ? "bg-brand-600" : "bg-slate-200"}`}
            aria-label={`Step ${item}`}
          />
        ))}
      </div>
      {submitted ? (
        <div className="py-14 text-center">
          <CheckCircle2 className="mx-auto h-12 w-12 text-profit-500" />
          <h2 className="mt-4 text-2xl font-semibold text-ink-950">Your listing is pending verification</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-ink-600">
            The marketplace team will review model details, media, condition notes, and pricing before publishing.
          </p>
          <Button href={SELLER_DASHBOARD_PATH} className="mt-6">
            Open seller dashboard
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit, onInvalid)} className="grid gap-5" noValidate>
          {submitError && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{submitError}</p>
          )}

          <div className={step === 1 ? "grid gap-4" : "hidden"}>
            <Input
              label="Search miner model"
              placeholder="Antminer S21, Whatsminer M60…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {searching && <p className="text-xs text-ink-500">Searching catalog…</p>}
            {products.length > 0 && (
              <ul className="max-h-48 overflow-y-auto rounded-lg border border-line bg-slate-50">
                {products.map((product) => (
                  <li key={product.id}>
                    <button
                      type="button"
                      className={`w-full px-4 py-3 text-left text-sm hover:bg-white ${productId === product.id ? "bg-brand-50 font-semibold text-brand-700" : "text-ink-800"}`}
                      onClick={() => {
                        setSelectedProduct(product);
                        setValue("productId", product.id, { shouldValidate: true });
                        setSearch(product.name);
                      }}
                    >
                      {product.name}
                      <span className="ml-2 text-ink-400">{product.brand}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <input type="hidden" {...register("productId")} />
            {errors.productId && <p className="text-xs font-medium text-red-600">{errors.productId.message}</p>}
            {selectedProduct && (
              <p className="rounded-lg bg-brand-50 px-3 py-2 text-sm text-brand-800">
                Selected: <strong>{selectedProduct.name}</strong>
              </p>
            )}
            <div className="grid gap-4 md:grid-cols-2">
              <Field error={errors.quantity?.message}>
                <Input label="Quantity" type="number" min={1} {...register("quantity")} />
              </Field>
              <Select label="Condition" options={["Excellent", "Good", "Refurbished", "Parts only"]} {...register("condition")} />
              <Field error={errors.expectedPrice?.message}>
                <Input label="Expected unit price (INR)" type="number" min={1000} {...register("expectedPrice")} />
              </Field>
              <Input label="Location (optional)" placeholder="Mumbai, Maharashtra" {...register("location")} />
            </div>
          </div>

          <div className={step === 2 ? "grid gap-4 md:grid-cols-2" : "hidden"}>
            <Field error={errors.hashboardStatus?.message}>
              <Input label="Hashboard status" placeholder="All boards verified" {...register("hashboardStatus")} />
            </Field>
            <Field error={errors.psuStatus?.message}>
              <Input label="PSU status" placeholder="Included and tested" {...register("psuStatus")} />
            </Field>
            <Field error={errors.runtimeStatus?.message}>
              <Input label="Runtime status" placeholder="6 months in cooled facility" {...register("runtimeStatus")} />
            </Field>
          </div>

          <div className={step === 3 ? "block" : "hidden"}>
            <p className="mb-1 text-sm font-medium text-ink-700">Photos (required)</p>
            <p className="mb-4 text-xs text-ink-500">
              Add up to 12 images. Photos upload when you submit the listing.
            </p>
            <ImageUploadGrid images={pendingImages} onChange={setPendingImages} max={12} />
          </div>

          <div className="flex justify-between border-t border-line pt-5">
            <Button type="button" variant="secondary" onClick={() => setStep(Math.max(1, step - 1))}>
              Back
            </Button>
            {step < 3 ? (
              <Button type="button" onClick={() => void goToNextStep()}>
                Continue
              </Button>
            ) : (
              <Button type="submit" disabled={submitting}>
                {submitting ? "Uploading & submitting…" : "Submit listing"}
              </Button>
            )}
          </div>
        </form>
      )}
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
