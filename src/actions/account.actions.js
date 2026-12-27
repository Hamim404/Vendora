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

export async function cancelCustomerOrderAction(_customerId, orderId) {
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

export async function requestOrderRefundAction(_customerId, orderId, reason) {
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
