"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/middleware/auth-guard";
import { productService } from "@/services/product-service";
import { createProductSchema, updateProductSchema } from "@/validations/product";

export async function createProductAction(input: unknown) {
  await requireAdmin();
  const body = createProductSchema.parse(input);
  const product = await productService.create(body);
  revalidatePath("/buy-asic-miners");
  revalidatePath("/admin");
  revalidatePath("/admin/listings");
  return product;
}

export async function updateProductAction(id: string, input: unknown) {
  await requireAdmin();
  const body = updateProductSchema.parse(input);
  const product = await productService.update(id, body);
  revalidatePath(`/miner/${product.slug}`);
  revalidatePath("/admin");
  revalidatePath("/admin/listings");
  return product;
}

export async function deleteProductAction(id: string) {
  await requireAdmin();
  const result = await productService.remove(id);
  revalidatePath("/buy-asic-miners");
  revalidatePath("/admin");
  revalidatePath("/admin/listings");
  return result;
}
