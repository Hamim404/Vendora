"use server";

import { revalidatePath } from "next/cache";
import { apiFetch } from "@/lib/api-client";

export async function getCustomerAccountSnapshotAction(
  _userId,
  wishlistIds = [],
) {
  const query = wishlistIds.length
    ? `?wishlist=${encodeURIComponent(wishlistIds.join(","))}`
    : "";
  const res = await apiFetch(`/account/snapshot${query}`);
  return {
    orders: res.orders || [],
    addresses: res.addresses || [],
    notifications: res.notifications || [],
    wishlistProducts: res.wishlistProducts || [],
    vendorApplication: res.vendorApplication || null,
  };
}

export async function submitProductReviewAction({
  productId,
  rating,
  comment,
}) {
  const res = await apiFetch("/reviews", {
    method: "POST",
    body: JSON.stringify({ productId, rating, comment }),
  });
  if (!res.ok || !res.success) {
    return { success: false, message: res.message };
  }
  revalidatePath(`/product/${productId}`);
  revalidatePath("/shop");
  return { success: true };
}

export async function cancelCustomerOrderAction(orderId) {
  const res = await apiFetch(`/orders/${encodeURIComponent(orderId)}/cancel`, {
    method: "POST",
  });
  if (!res.ok || !res.success) {
    return { success: false, message: res.message };
  }
  revalidatePath("/account/orders");
  revalidatePath(`/account/orders/${orderId}`);
  revalidatePath("/vendor/orders");
  revalidatePath("/shop");
  return { success: true };
}

export async function requestOrderRefundAction(orderId, reason) {
  const res = await apiFetch(`/orders/${encodeURIComponent(orderId)}/refund`, {
    method: "POST",
    body: JSON.stringify({ reason }),
  });
  if (!res.ok || !res.success) {
    return { success: false, message: res.message };
  }
  revalidatePath("/account/orders");
  revalidatePath(`/account/orders/${orderId}`);
  revalidatePath("/admin/refunds");
  return { success: true };
}

export async function saveCustomerAddressAction(_userId, addressData) {
  const res = await apiFetch("/account/addresses", {
    method: "POST",
    body: JSON.stringify(addressData),
  });
  revalidatePath("/account/addresses");
  revalidatePath("/checkout");
  return { success: Boolean(res.success), address: res.address };
}

export async function deleteCustomerAddressAction(_userId, addressId) {
  await apiFetch(`/account/addresses/${encodeURIComponent(addressId)}`, {
    method: "DELETE",
  });
  revalidatePath("/account/addresses");
  return { success: true };
}

export async function submitVendorApplicationAction(_userId, formData) {
  const res = await apiFetch("/account/become-seller", {
    method: "POST",
    body: JSON.stringify(formData),
  });
  if (!res.ok || !res.success) {
    return { success: false, message: res.message };
  }
  revalidatePath("/account/become-seller");
  revalidatePath("/admin/vendors");
  return { success: true };
}

export async function updateCustomerProfileAction({ name, phone }) {
  const res = await apiFetch("/account/profile", {
    method: "PATCH",
    body: JSON.stringify({ name, phone }),
  });
  revalidatePath("/account/profile");
  return { success: Boolean(res.success), message: res.message };
}

export async function updateVendorShopSettingsAction(data) {
  const res = await apiFetch("/vendor/settings", {
    method: "PATCH",
    body: JSON.stringify(data),
  });
  revalidatePath("/vendor/settings");
  revalidatePath("/vendor/dashboard");
  revalidatePath("/vendors");
  return { success: Boolean(res.success), message: res.message };
}

export async function submitContactInquiryAction(data) {
  const res = await apiFetch("/contact", {
    method: "POST",
    body: JSON.stringify(data),
  });
  return { success: Boolean(res.success), message: res.message };
}
