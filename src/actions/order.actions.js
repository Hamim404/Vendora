"use server";

import { revalidatePath } from "next/cache";
import { apiFetch } from "@/lib/api-client";
import { validateShippingAddress } from "@/lib/validators";

export async function validateCouponAction(code, subtotal) {
  const res = await apiFetch("/coupons/validate", {
    method: "POST",
    body: JSON.stringify({ code, subtotal }),
  });
  return {
    valid: Boolean(res.valid),
    message: res.message,
    coupon: res.coupon,
  };
}

export async function placeOrderAction({
  cartItems,
  shippingAddress,
  couponCode,
  paymentMethod,
}) {
  const addrCheck = validateShippingAddress(shippingAddress);
  if (!addrCheck.valid) {
    return { success: false, errors: addrCheck.errors };
  }

  const res = await apiFetch("/orders", {
    method: "POST",
    body: JSON.stringify({
      cartItems,
      shippingAddress,
      couponCode,
      paymentMethod,
    }),
  });

  if (!res.ok || !res.success) {
    return { success: false, message: res.message || "Could not place order." };
  }

  revalidatePath("/shop");
  revalidatePath("/");
  revalidatePath("/account/orders");
  revalidatePath("/vendor/orders");
  revalidatePath("/vendor/dashboard");
  revalidatePath("/admin/orders");

  return { success: true, order: res.order };
}

export async function updateVendorOrderStatusAction(
  _vendorId,
  orderId,
  nextStatus,
) {
  const res = await apiFetch(
    `/vendor/orders/${encodeURIComponent(orderId)}/status`,
    {
      method: "PATCH",
      body: JSON.stringify({ nextStatus }),
    },
  );

  if (!res.ok || !res.success) {
    return { success: false, message: res.message };
  }

  revalidatePath("/vendor/orders");
  revalidatePath(`/vendor/orders/${orderId}`);
  revalidatePath("/account/orders");
  revalidatePath(`/account/orders/${orderId}`);
  return { success: true };
}
