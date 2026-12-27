"use server";

import { revalidatePath } from "next/cache";
import { getStore } from "@/data/store";
import { slugify } from "@/lib/format";

function logAdminAction(store, action, target) {
  store.auditLogs.unshift({
    id: `log-${Date.now()}-${Math.floor(Math.random() * 100)}`,
    adminName: "Tariqul Islam (Admin)",
    action,
    target,
    at: new Date().toISOString(),
  });
}

export async function toggleUserBlockAction(userId) {
  const store = getStore();
  const user = store.users.find((u) => u.id === userId);
  if (!user || user.roles.includes("admin")) {
    return { success: false, message: "Cannot modify admin account." };
  }

  user.status = user.status === "blocked" ? "active" : "blocked";
  logAdminAction(
    store,
    user.status === "blocked" ? "Blocked User" : "Unblocked User",
    `${user.name} (${user.email})`,
  );

  revalidatePath("/admin/users");
  revalidatePath("/admin/activity-log");
  return { success: true };
}

export async function reviewVendorApplicationAction(appId, decision) {
  const store = getStore();
  const app = store.vendorApplications.find((a) => a.id === appId);
  if (!app) return { success: false, message: "Application not found." };

  app.status = decision === "approve" ? "Approved" : "Rejected";

  if (decision === "approve") {
    const newVendorId = `v-${Date.now().toString().slice(-4)}`;
    store.vendors.unshift({
      id: newVendorId,
      ownerUserId: app.userId,
      name: app.shopName,
      slug: app.shopSlug || slugify(app.shopName),
      status: "approved",
      commissionRate: 10,
      rating: 5.0,
      location: app.location,
      contactEmail: app.applicantEmail,
      contactPhone: app.contactPhone,
      description: app.description,
      banner: "https://unsplash.com",
      logo: "https://unsplash.com",
      joinedAt: new Date().toISOString().slice(0, 10),
    });

    const user = store.users.find((u) => u.id === app.userId);
    if (user && !user.roles.includes("vendor")) {
      user.roles.push("vendor");
      user.vendorId = newVendorId;
    }

    logAdminAction(
      store,
      "Approved Vendor Application",
      `${app.shopName} (${newVendorId})`,
    );
  } else {
    logAdminAction(store, "Rejected Vendor Application", app.shopName);
  }

  revalidatePath("/admin/vendors");
  revalidatePath("/admin/dashboard");
  revalidatePath("/vendors");
  revalidatePath("/");
  return { success: true };
}

export async function updateVendorStatusAndCommissionAction(
  vendorId,
  status,
  commissionRate,
) {
  const store = getStore();
  const vendor = store.vendors.find((v) => v.id === vendorId);
  if (!vendor) return { success: false };

  vendor.status = status;
  vendor.commissionRate = Math.min(
    50,
    Math.max(0, Number(commissionRate) || 10),
  );

  logAdminAction(
    store,
    "Updated Vendor Policy",
    `${vendor.name} -> Status: ${status}, Commission: ${vendor.commissionRate}%`,
  );

  revalidatePath("/admin/vendors");
  revalidatePath("/vendors");
  revalidatePath("/shop");
  revalidatePath("/");
  return { success: true };
}

export async function addCategoryAction(name, subCategoriesRaw) {
  const store = getStore();
  if (!name?.trim()) return { success: false };

  const subCategories = subCategoriesRaw
    ? subCategoriesRaw
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : ["General"];

  store.categories.push({
    id: `cat-${Date.now()}`,
    name: name.trim(),
    slug: slugify(name),
    subCategories,
  });

  logAdminAction(store, "Created Category", name.trim());
  revalidatePath("/admin/categories");
  revalidatePath("/shop");
  revalidatePath("/");
  return { success: true };
}

export async function deleteCategoryAction(categoryId) {
  const store = getStore();
  const target = store.categories.find((c) => c.id === categoryId);
  store.categories = store.categories.filter((c) => c.id !== categoryId);
  if (target) logAdminAction(store, "Deleted Category", target.name);

  revalidatePath("/admin/categories");
  revalidatePath("/shop");
  revalidatePath("/");
  return { success: true };
}

export async function toggleProductVisibilityAction(productId) {
  const store = getStore();
  const product = store.products.find((p) => p.id === productId);
  if (!product) return { success: false };

  product.status = product.status === "published" ? "unlisted" : "published";
  logAdminAction(
    store,
    `Set Product ${product.status}`,
    `${product.name} (${product.id})`,
  );

  revalidatePath("/admin/products");
  revalidatePath("/shop");
  revalidatePath("/");
  return { success: true };
}

export async function createCouponAction(data) {
  const store = getStore();
  if (!data.code?.trim()) return { success: false };

  const code = data.code.trim().toUpperCase();
  store.coupons.unshift({
    id: `cpn-${Date.now()}`,
    code,
    description:
      data.description?.trim() ||
      `${data.type === "percentage" ? `${data.value}%` : `$${data.value}`} off`,
    type: data.type || "percentage",
    value: Number(data.value) || 10,
    minOrderAmount: Number(data.minOrderAmount) || 0,
    maxDiscount: Number(data.maxDiscount) || 50,
    usageLimit: Number(data.usageLimit) || 100,
    usedCount: 0,
    expiresAt: data.expiresAt || "2027-12-31",
    isActive: true,
  });

  logAdminAction(store, "Created Coupon", code);
  revalidatePath("/admin/coupons");
  revalidatePath("/offers");
  revalidatePath("/");
  return { success: true };
}

export async function toggleCouponActiveAction(couponId) {
  const store = getStore();
  const cpn = store.coupons.find((c) => c.id === couponId);
  if (!cpn) return { success: false };

  cpn.isActive = !cpn.isActive;
  logAdminAction(
    store,
    cpn.isActive ? "Activated Coupon" : "Deactivated Coupon",
    cpn.code,
  );

  revalidatePath("/admin/coupons");
  revalidatePath("/offers");
  return { success: true };
}

export async function resolveRefundRequestAction(refundId, decision) {
  const store = getStore();
  const req = store.refundRequests.find((r) => r.id === refundId);
  if (!req) return { success: false };

  req.status = decision === "approve" ? "Approved" : "Rejected";
  const order = store.orders.find((o) => o.id === req.orderId);

  if (order) {
    if (decision === "approve") {
      order.status = "Refunded";
      order.paymentStatus = "Refunded";
      for (const item of order.items) {
        const prod = store.products.find((p) => p.id === item.productId);
        if (prod) prod.stock += item.quantity;
        item.subOrderStatus = "Refunded";
      }
      order.timeline.push({
        status: "Refunded",
        note: "Refund approved and processed by Admin",
        at: new Date().toISOString(),
      });
    } else {
      order.status = "Delivered";
      order.timeline.push({
        status: "Delivered",
        note: "Refund request declined by Admin",
        at: new Date().toISOString(),
      });
    }
  }

  logAdminAction(
    store,
    decision === "approve" ? "Approved Refund" : "Rejected Refund",
    `Order ${req.orderId} ($${req.amount})`,
  );

  revalidatePath("/admin/refunds");
  revalidatePath("/admin/orders");
  revalidatePath("/account/orders");
  return { success: true };
}

export async function deleteReviewByAdminAction(reviewId) {
  const store = getStore();
  const rev = store.reviews.find((r) => r.id === reviewId);
  if (!rev) return { success: false };

  store.reviews = store.reviews.filter((r) => r.id !== reviewId);
  const product = store.products.find((p) => p.id === rev.productId);
  if (product) {
    const remaining = store.reviews.filter((r) => r.productId === product.id);
    product.reviewsCount = remaining.length;
    product.rating = remaining.length
      ? Number(
          (
            remaining.reduce((s, r) => s + r.rating, 0) / remaining.length
          ).toFixed(1),
        )
      : 0;
  }

  logAdminAction(store, "Moderated / Removed Review", `Review ${reviewId}`);
  revalidatePath("/admin/reviews");
  revalidatePath("/shop");
  return { success: true };
}

export async function updatePlatformSettingsAction(data) {
  const store = getStore();
  store.settings = {
    ...store.settings,
    siteName: data.siteName || store.settings.siteName,
    supportEmail: data.supportEmail || store.settings.supportEmail,
    supportPhone: data.supportPhone || store.settings.supportPhone,
    INSIDE_DHAKA: Number(data.INSIDE_DHAKA) || 2,
    OUTSIDE_DHAKA: Number(data.OUTSIDE_DHAKA) || 5,
    FREE_DELIVERY_THRESHOLD: Number(data.FREE_DELIVERY_THRESHOLD) || 50,
  };

  logAdminAction(
    store,
    "Updated Platform Settings",
    "Shipping & General Config",
  );
  revalidatePath("/admin/settings");
  revalidatePath("/checkout");
  return { success: true };
}
