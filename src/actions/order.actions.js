"use server";

import { revalidatePath } from "next/cache";
import { getStore } from "@/data/store";
import { calculateOrderTotals } from "@/lib/pricing";
import { validateCheckoutInput } from "@/lib/validators";

export async function validateCouponAction(code, subtotal) {
  const store = getStore();
  const coupon = store.coupons.find(
    (c) => c.code.toUpperCase() === String(code).trim().toUpperCase(),
  );

  if (!coupon || !coupon.isActive) {
    return { valid: false, message: "Invalid or inactive coupon code." };
  }
  if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) {
    return { valid: false, message: "This coupon has expired." };
  }
  if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
    return { valid: false, message: "Coupon usage limit reached." };
  }
  if (subtotal < (coupon.minOrderAmount || 0)) {
    return {
      valid: false,
      message: `Minimum order of $${coupon.minOrderAmount} required for this code.`,
    };
  }

  return { valid: true, coupon };
}

export async function placeOrderAction({
  customer,
  cartItems,
  shippingAddress,
  couponCode,
  paymentMethod,
}) {
  if (!customer?.id) {
    return { success: false, message: "Please log in to place an order." };
  }
  if (customer.emailVerified === false) {
    return {
      success: false,
      message:
        "Please verify your email address before placing your first order.",
    };
  }
  if (!cartItems || cartItems.length === 0) {
    return { success: false, message: "Your cart is empty." };
  }

  const check = validateCheckoutInput({ ...shippingAddress, paymentMethod });
  if (!check.valid) {
    return { success: false, errors: check.errors };
  }

  const store = getStore();

  // FR-14 & FR-24: Verify live stock & recalculate final price on the server
  const verifiedItems = [];
  for (const cartItem of cartItems) {
    const dbProduct = store.products.find((p) => p.id === cartItem.id);
    if (!dbProduct || dbProduct.status !== "published") {
      return {
        success: false,
        message: `${cartItem.name} is no longer available.`,
      };
    }
    if (dbProduct.stock < cartItem.quantity) {
      return {
        success: false,
        message: `Only ${dbProduct.stock} left for ${dbProduct.name}.`,
      };
    }
    verifiedItems.push({
      productId: dbProduct.id,
      name: dbProduct.name,
      price: dbProduct.price,
      quantity: cartItem.quantity,
      image: dbProduct.image,
      vendorId: dbProduct.vendorId,
      vendorName: dbProduct.vendor.name,
      subOrderStatus: paymentMethod === "COD" ? "Confirmed" : "Pending",
    });
  }

  const coupon = couponCode
    ? store.coupons.find(
        (c) =>
          c.code.toUpperCase() === couponCode.trim().toUpperCase() &&
          c.isActive,
      )
    : null;

  const pricing = calculateOrderTotals({
    items: verifiedItems,
    deliveryZone: shippingAddress.deliveryZone,
    coupon,
    shippingConfig: store.settings,
  });

  // Deduct stock atomically
  for (const item of verifiedItems) {
    const prod = store.products.find((p) => p.id === item.productId);
    prod.stock -= item.quantity;
    prod.soldCount += item.quantity;
  }

  if (coupon) {
    coupon.usedCount += 1;
  }

  const orderId = `ORD-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  const isCOD = paymentMethod === "COD";

  const newOrder = {
    id: orderId,
    customerId: customer.id,
    customerName: shippingAddress.fullName,
    customerEmail: customer.email,
    shippingAddress,
    paymentMethod,
    paymentStatus: isCOD ? "Unpaid (COD)" : "Awaiting Payment",
    status: isCOD ? "Confirmed" : "Pending",
    subtotal: pricing.subtotal,
    discount: pricing.discount,
    deliveryFee: pricing.deliveryFee,
    total: pricing.total,
    couponCode: coupon ? coupon.code : null,
    items: verifiedItems,
    timeline: [
      {
        status: "Pending",
        note: "Order placed by customer",
        at: new Date().toISOString(),
      },
      ...(isCOD
        ? [
            {
              status: "Confirmed",
              note: "Cash on Delivery confirmed",
              at: new Date().toISOString(),
            },
          ]
        : []),
    ],
    createdAt: new Date().toISOString(),
  };

  store.orders.unshift(newOrder);

  revalidatePath("/shop");
  revalidatePath("/account/orders");
  revalidatePath("/vendor/orders");
  revalidatePath("/vendor/dashboard");

  return { success: true, order: newOrder };
}

export async function confirmOnlinePaymentAction(orderId) {
  const store = getStore();
  const order = store.orders.find((o) => o.id === orderId);
  if (!order) return { success: false };

  if (order.paymentStatus !== "Paid") {
    order.paymentStatus = "Paid";
    order.status = "Confirmed";
    order.items.forEach((i) => {
      i.subOrderStatus = "Confirmed";
    });
    order.timeline.push({
      status: "Confirmed",
      note: "Online payment verified via SSLCommerz Sandbox",
      at: new Date().toISOString(),
    });
  }

  revalidatePath("/account/orders");
  revalidatePath("/vendor/orders");
  return { success: true };
}

export async function failOnlinePaymentAction(orderId) {
  const store = getStore();
  const order = store.orders.find((o) => o.id === orderId);
  if (!order) return { success: false };

  // FR-17: Restore reserved stock if online payment fails/cancels
  if (order.status !== "Cancelled") {
    for (const item of order.items) {
      const prod = store.products.find((p) => p.id === item.productId);
      if (prod) {
        prod.stock += item.quantity;
        prod.soldCount = Math.max(0, prod.soldCount - item.quantity);
      }
      item.subOrderStatus = "Cancelled";
    }
    order.paymentStatus = "Failed";
    order.status = "Cancelled";
    order.timeline.push({
      status: "Cancelled",
      note: "Online payment failed or cancelled; reserved stock restored",
      at: new Date().toISOString(),
    });
  }

  revalidatePath("/shop");
  revalidatePath("/account/orders");
  revalidatePath("/vendor/orders");
  return { success: true };
}

export async function updateVendorOrderStatusAction(
  vendorId,
  orderId,
  nextStatus,
) {
  const store = getStore();
  const order = store.orders.find((o) => o.id === orderId);
  if (!order) {
    return { success: false, message: "Order not found." };
  }

  const vendorItems = order.items.filter((i) => i.vendorId === vendorId);
  if (vendorItems.length === 0) {
    return { success: false, message: "Unauthorized access to this order." };
  }

  vendorItems.forEach((item) => {
    item.subOrderStatus = nextStatus;
  });

  order.status = nextStatus;
  order.timeline.push({
    status: nextStatus,
    note: `Updated to ${nextStatus} by ${vendorItems[0].vendorName}`,
    at: new Date().toISOString(),
  });

  revalidatePath("/account/orders");
  revalidatePath(`/account/orders/${orderId}`);
  revalidatePath("/vendor/orders");
  revalidatePath(`/vendor/orders/${orderId}`);

  return { success: true };
}
