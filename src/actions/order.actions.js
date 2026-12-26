"use server";

import { revalidatePath } from "next/cache";
import { getStore } from "@/data/store";
import { calculateOrderTotals } from "@/lib/pricing";
import { validateCheckoutInput } from "@/lib/validators";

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
  if (!cartItems || cartItems.length === 0) {
    return { success: false, message: "Your cart is empty." };
  }

  const check = validateCheckoutInput({ ...shippingAddress, paymentMethod });
  if (!check.valid) {
    return { success: false, errors: check.errors };
  }

  const store = getStore();

  const verifiedItems = [];
  for (const cartItem of cartItems) {
    const dbProduct = store.products.find((p) => p.id === cartItem.id);
    if (!dbProduct || dbProduct.status !== "published") {
      return { success: false, message: `${cartItem.name} is no longer available.` };
    }
    if (dbProduct.stock < cartItem.quantity) {
      return {
        success: false,
        message: `Only ${dbProduct.stock} left for ${dbProduct.name}.`,
      };
    }
    verifiedItems.push({
      productId: dbProduct.id,
      slug: dbProduct.slug,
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
        (c) => c.code.toUpperCase() === couponCode.trim().toUpperCase() && c.isActive
      )
    : null;

  const pricing = calculateOrderTotals({
    items: verifiedItems,
    deliveryZone: shippingAddress.deliveryZone,
    coupon,
    shippingConfig: store.settings,
  });

  for (const item of verifiedItems) {
    const prod = store.products.find((p) => p.id === item.productId);
    prod.stock -= item.quantity;
    prod.soldCount += item.quantity;
  }

  if (coupon) {
    coupon.usedCount += 1;
  }

  const orderId = `ORD-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  const initialStatus = paymentMethod === "COD" ? "Confirmed" : "Pending";

  const newOrder = {
    id: orderId,
    customerId: customer.id,
    customerName: shippingAddress.fullName,
    customerEmail: customer.email,
    shippingAddress,
    paymentMethod,
    paymentStatus: paymentMethod === "COD" ? "Unpaid (COD)" : "Paid (Sandbox)",
    status: initialStatus,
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
      ...(initialStatus === "Confirmed"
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

export async function updateVendorOrderStatusAction(vendorId, orderId, nextStatus) {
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
