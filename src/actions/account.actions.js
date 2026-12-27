"use server";

import { revalidatePath } from "next/cache";
import { getStore } from "@/data/store";
import { slugify } from "@/lib/format";
import { LIMITS } from "@/lib/constants";

export async function submitProductReviewAction({
  productId,
  userId,
  userName,
  rating,
  comment,
}) {
  const store = getStore();
  const product = store.products.find((p) => p.id === productId);
  if (!product) {
    return { success: false, message: "Product not found." };
  }

  // FR-25: Must have a Delivered order containing this product
  const hasDeliveredOrder = store.orders.some(
    (o) =>
      o.customerId === userId &&
      o.status === "Delivered" &&
      o.items.some((i) => i.productId === productId)
  );

  if (!hasDeliveredOrder) {
    return {
      success: false,
      message: "Only customers with a delivered order for this item can submit a review.",
    };
  }

  const alreadyReviewed = store.reviews.some(
    (r) => r.productId === productId && r.userId === userId
  );
  if (alreadyReviewed) {
    return {
      success: false,
      message: "You have already reviewed this product.",
    };
  }

  const newReview = {
    id: `rev-${Date.now()}`,
    productId,
    userId,
    userName,
    rating: Math.min(5, Math.max(1, Number(rating) || 5)),
    comment: comment.trim(),
    createdAt: new Date().toISOString(),
  };

  store.reviews.unshift(newReview);

  // Recalculate product rating & review count
  const productReviews = store.reviews.filter((r) => r.productId === productId);
  const avg =
    productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length;
  product.rating = Number(avg.toFixed(1));
  product.reviewsCount = productReviews.length;

  revalidatePath(`/product/${productId}`);
  revalidatePath("/shop");

  return { success: true };
}

export async function cancelCustomerOrderAction(customerId, orderId) {
  const store = getStore();
  const order = store.orders.find(
    (o) => o.id === orderId && o.customerId === customerId
  );

  if (!order) {
    return { success: false, message: "Order not found." };
  }

  // FR-20: Cancellation allowed only before shipping
  const cancellableStatuses = ["Pending", "Confirmed", "Processing"];
  if (!cancellableStatuses.includes(order.status)) {
    return {
      success: false,
      message: "Orders that have already shipped or been delivered cannot be cancelled.",
    };
  }

  // Restore stock
  for (const item of order.items) {
    const prod = store.products.find((p) => p.id === item.productId);
    if (prod) {
      prod.stock += item.quantity;
      prod.soldCount = Math.max(0, prod.soldCount - item.quantity);
    }
    item.subOrderStatus = "Cancelled";
  }

  order.status = "Cancelled";
  order.timeline.push({
    status: "Cancelled",
    note: "Cancelled by customer prior to shipment",
    at: new Date().toISOString(),
  });

  revalidatePath("/account/orders");
  revalidatePath(`/account/orders/${orderId}`);
  revalidatePath("/vendor/orders");
  revalidatePath("/shop");

  return { success: true };
}

export async function requestOrderRefundAction(customerId, orderId, reason) {
  const store = getStore();
  const order = store.orders.find(
    (o) => o.id === orderId && o.customerId === customerId
  );

  if (!order || order.status !== "Delivered") {
    return { success: false, message: "Only delivered orders are eligible for a refund." };
  }

  // FR-27: Check 7-day refund window
  const deliveredStep = [...order.timeline]
    .reverse()
    .find((t) => t.status === "Delivered");
  const deliveredDate = new Date(deliveredStep?.at || order.createdAt);
  const diffDays = (Date.now() - deliveredDate.getTime()) / (1000 * 60 * 60 * 24);

  if (diffDays > LIMITS.REFUND_WINDOW_DAYS) {
    return {
      success: false,
      message: "The 7-day return & refund window for this order has expired.",
    };
  }

  order.status = "Refund Requested";
  order.timeline.push({
    status: "Refund Requested",
    note: `Refund requested: ${reason}`,
    at: new Date().toISOString(),
  });

  store.refundRequests.unshift({
    id: `ref-${Date.now()}`,
    orderId: order.id,
    customerId,
    customerName: order.customerName,
    amount: order.total,
    reason: reason.trim(),
    status: "Pending",
    createdAt: new Date().toISOString(),
  });

  revalidatePath("/account/orders");
  revalidatePath(`/account/orders/${orderId}`);
  revalidatePath("/admin/refunds");

  return { success: true };
}

export async function saveCustomerAddressAction(userId, addressData) {
  const store = getStore();

  if (addressData.isDefault) {
    store.addresses.forEach((a) => {
      if (a.userId === userId) a.isDefault = false;
    });
  }

  const newAddress = {
    id: `addr-${Date.now()}`,
    userId,
    label: addressData.label || "Home",
    fullName: addressData.fullName.trim(),
    phone: addressData.phone.trim(),
    street: addressData.street.trim(),
    city: addressData.city.trim(),
    deliveryZone: addressData.deliveryZone || "INSIDE_DHAKA",
    isDefault: Boolean(addressData.isDefault),
  };

  store.addresses.unshift(newAddress);
  revalidatePath("/account/addresses");
  revalidatePath("/checkout");

  return { success: true, address: newAddress };
}

export async function deleteCustomerAddressAction(userId, addressId) {
  const store = getStore();
  store.addresses = store.addresses.filter(
    (a) => !(a.id === addressId && a.userId === userId)
  );
  revalidatePath("/account/addresses");
  return { success: true };
}

export async function submitVendorApplicationAction(userId, formData) {
  const store = getStore();
  const existing = store.vendorApplications.find(
    (app) => app.userId === userId && app.status === "Pending"
  );
  if (existing) {
    return {
      success: false,
      message: "You already have a pending seller application under review.",
    };
  }

  const application = {
    id: `app-${Date.now()}`,
    userId,
    applicantName: formData.applicantName,
    applicantEmail: formData.applicantEmail,
    shopName: formData.shopName.trim(),
    shopSlug: slugify(formData.shopName),
    location: formData.location.trim(),
    contactPhone: formData.contactPhone.trim(),
    description: formData.description.trim(),
    status: "Pending",
    createdAt: new Date().toISOString(),
  };

  store.vendorApplications.unshift(application);
  revalidatePath("/account/become-seller");
  revalidatePath("/admin/vendors");

  return { success: true };
}


export async function getCustomerAccountSnapshotAction(userId, wishlistIds = []) {
  const store = getStore();
  return {
    orders: store.orders
      .filter((o) => o.customerId === userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    addresses: store.addresses.filter((a) => a.userId === userId),
    notifications: store.notifications
      .filter((n) => n.userId === userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    wishlistProducts: store.products.filter(
      (p) => wishlistIds.includes(p.id) && p.status === "published"
    ),
    vendorApplication:
      store.vendorApplications.find((a) => a.userId === userId) || null,
  };
}