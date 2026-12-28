"use server";

import { revalidatePath } from "next/cache";
import { apiFetch } from "@/lib/api-client";

export async function toggleUserBlockAction(email) {
  const res = await apiFetch(
    `/admin/users/${encodeURIComponent(email)}/toggle-block`,
    {
      method: "PATCH",
    },
  );
  revalidatePath("/admin/users");
  revalidatePath("/admin/activity-log");
  return { success: Boolean(res.success), message: res.message };
}

export async function reviewVendorApplicationAction(appId, decision) {
  const res = await apiFetch(
    `/admin/applications/${encodeURIComponent(appId)}/review`,
    {
      method: "POST",
      body: JSON.stringify({ decision }),
    },
  );
  revalidatePath("/admin/vendors");
  revalidatePath("/admin/dashboard");
  revalidatePath("/vendors");
  revalidatePath("/");
  return { success: Boolean(res.success) };
}

export async function updateVendorStatusAndCommissionAction(
  vendorId,
  status,
  commissionRate,
) {
  await apiFetch(`/admin/vendors/${encodeURIComponent(vendorId)}`, {
    method: "PATCH",
    body: JSON.stringify({ status, commissionRate }),
  });
  revalidatePath("/admin/vendors");
  revalidatePath("/vendors");
  revalidatePath("/shop");
  revalidatePath("/");
  return { success: true };
}

export async function addCategoryAction(name, subCategoriesRaw) {
  await apiFetch("/admin/categories", {
    method: "POST",
    body: JSON.stringify({ name, subCategoriesRaw }),
  });
  revalidatePath("/admin/categories");
  revalidatePath("/shop");
  revalidatePath("/");
  return { success: true };
}

export async function deleteCategoryAction(categoryId) {
  await apiFetch(`/admin/categories/${encodeURIComponent(categoryId)}`, {
    method: "DELETE",
  });
  revalidatePath("/admin/categories");
  revalidatePath("/shop");
  revalidatePath("/");
  return { success: true };
}

export async function toggleProductVisibilityAction(productId) {
  await apiFetch(`/admin/products/${encodeURIComponent(productId)}/toggle`, {
    method: "PATCH",
  });
  revalidatePath("/admin/products");
  revalidatePath("/shop");
  revalidatePath("/");
  return { success: true };
}

export async function createCouponAction(data) {
  await apiFetch("/admin/coupons", {
    method: "POST",
    body: JSON.stringify(data),
  });
  revalidatePath("/admin/coupons");
  revalidatePath("/offers");
  revalidatePath("/");
  return { success: true };
}

export async function toggleCouponActiveAction(couponId) {
  await apiFetch(`/admin/coupons/${encodeURIComponent(couponId)}/toggle`, {
    method: "PATCH",
  });
  revalidatePath("/admin/coupons");
  revalidatePath("/offers");
  return { success: true };
}

export async function resolveRefundRequestAction(refundId, decision) {
  await apiFetch(`/admin/refunds/${encodeURIComponent(refundId)}/resolve`, {
    method: "POST",
    body: JSON.stringify({ decision }),
  });
  revalidatePath("/admin/refunds");
  revalidatePath("/admin/orders");
  revalidatePath("/account/orders");
  return { success: true };
}

export async function deleteReviewByAdminAction(reviewId) {
  await apiFetch(`/admin/reviews/${encodeURIComponent(reviewId)}`, {
    method: "DELETE",
  });
  revalidatePath("/admin/reviews");
  revalidatePath("/shop");
  return { success: true };
}

export async function updatePlatformSettingsAction(data) {
  await apiFetch("/admin/settings", {
    method: "PATCH",
    body: JSON.stringify(data),
  });
  revalidatePath("/admin/settings");
  revalidatePath("/checkout");
  return { success: true };
}
export async function editCategoryAction(categoryId, name, subCategoriesRaw) {
  await apiFetch(`/admin/categories/${encodeURIComponent(categoryId)}`, {
    method: "PATCH",
    body: JSON.stringify({ name, subCategoriesRaw }),
  });
  revalidatePath("/admin/categories");
  revalidatePath("/shop");
  revalidatePath("/");
  return { success: true };
}

export async function adminUpdateOrderStatusAction(orderId, nextStatus) {
  await apiFetch(`/admin/orders/${encodeURIComponent(orderId)}/status`, {
    method: "PATCH",
    body: JSON.stringify({ nextStatus }),
  });
  revalidatePath("/admin/orders");
  revalidatePath("/account/orders");
  return { success: true };
}

export async function updateTaxAndPoliciesAction(taxRate, policies) {
  await apiFetch("/admin/settings/policies", {
    method: "PATCH",
    body: JSON.stringify({ taxRate, policies }),
  });
  revalidatePath("/admin/settings");
  revalidatePath("/policies/[policySlug]");
  return { success: true };
}

export async function getReportsBreakdownAction() {
  return apiFetch("/admin/reports/breakdown");
}
