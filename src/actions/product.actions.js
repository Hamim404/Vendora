"use server";

import { revalidatePath } from "next/cache";
import { apiFetch } from "@/lib/api-client";
import { validateProductInput } from "@/lib/validators";

export async function createVendorProductAction(_vendorId, formData) {
  const check = validateProductInput(formData);
  if (!check.valid) return { success: false, errors: check.errors };

  const res = await apiFetch("/vendor/products", {
    method: "POST",
    body: JSON.stringify(formData),
  });

  if (!res.ok || !res.success) {
    return {
      success: false,
      message: res.message || "Failed to create product.",
    };
  }

  revalidatePath("/vendor/products");
  revalidatePath("/vendor/dashboard");
  revalidatePath("/shop");
  revalidatePath("/");
  return { success: true, product: res.product };
}

export async function updateVendorProductAction(
  _vendorId,
  productId,
  formData,
) {
  const check = validateProductInput(formData);
  if (!check.valid) return { success: false, errors: check.errors };

  const res = await apiFetch(
    `/vendor/products/${encodeURIComponent(productId)}`,
    {
      method: "PATCH",
      body: JSON.stringify(formData),
    },
  );

  if (!res.ok || !res.success) {
    return {
      success: false,
      message: res.message || "Failed to update product.",
    };
  }

  revalidatePath("/vendor/products");
  revalidatePath(`/product/${productId}`);
  revalidatePath("/shop");
  revalidatePath("/");
  return { success: true };
}
export async function uploadImageAction(dataUrl, fileName) {
  const res = await apiFetch("/upload", {
    method: "POST",
    body: JSON.stringify({ dataUrl, fileName }),
  });
  return res;
}
export async function toggleArchiveVendorProductAction(productId) {
  const res = await apiFetch(`/vendor/products/${encodeURIComponent(productId)}/archive`, {
    method: "PATCH",
  });
  revalidatePath("/vendor/products");
  revalidatePath("/shop");
  revalidatePath("/");
  return res;
}

export async function getVendorPayoutsAction() {
  const res = await apiFetch("/vendor/payouts");
  return Array.isArray(res) ? res : [];
}

export async function requestVendorPayoutAction(amount, method) {
  const res = await apiFetch("/vendor/payouts", {
    method: "POST",
    body: JSON.stringify({ amount, method }),
  });
  revalidatePath("/vendor/earnings");
  return res;
}