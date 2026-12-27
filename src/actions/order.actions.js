"use server";

import { revalidatePath } from "next/cache";
import { apiFetch } from "@/lib/api-client";
import { stripe } from "@/lib/stripe";
import { validateShippingAddress } from "@/lib/validators";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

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

  // 1. Create order in Express + MongoDB Atlas (atomically reserves stock per FR-24)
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

  const order = res.order;
  let checkoutUrl = null;

  // 2. If STRIPE is chosen, create a hosted Stripe Checkout Session in USD (FR-16)
  if (paymentMethod === "STRIPE") {
    try {
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        payment_method_types: ["card"],
        customer_email: order.customerEmail,
        metadata: { orderId: order.id },
        line_items: [
          {
            price_data: {
              currency: "usd",
              product_data: {
                name: `Vendora Order ${order.id}`,
                description: `${order.items.length} item(s) — Delivery & discounts included`,
              },
              unit_amount: Math.round(order.total * 100), // USD cents
            },
            quantity: 1,
          },
        ],
        success_url: `${APP_URL}/checkout/success?orderId=${encodeURIComponent(order.id)}`,
        cancel_url: `${APP_URL}/checkout/fail?orderId=${encodeURIComponent(order.id)}&reason=cancelled`,
      });

      checkoutUrl = session.url;
    } catch (err) {
      // Roll back reserved stock on Express if Stripe session creation fails
      await apiFetch(`/orders/${encodeURIComponent(order.id)}/payment-status`, {
        method: "POST",
        internal: true,
        body: JSON.stringify({ status: "FAILED" }),
      });
      return {
        success: false,
        message: err.message || "Unable to initialize Stripe payment session.",
      };
    }
  }

  revalidatePath("/shop");
  revalidatePath("/");
  revalidatePath("/account/orders");
  revalidatePath("/vendor/orders");
  revalidatePath("/vendor/dashboard");
  revalidatePath("/admin/orders");

  return { success: true, order, checkoutUrl };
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
