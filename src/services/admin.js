import { getStore } from "@/data/store";

export async function getAdminSnapshot() {
  const store = getStore();

  const totalRevenue = store.orders
    .filter((o) => !["Cancelled", "Refunded"].includes(o.status))
    .reduce((sum, o) => sum + o.total, 0);

  return {
    users: store.users,
    vendors: store.vendors,
    vendorApplications: store.vendorApplications,
    categories: store.categories,
    products: store.products,
    orders: store.orders,
    coupons: store.coupons,
    refundRequests: store.refundRequests,
    reviews: store.reviews.map((r) => ({
      ...r,
      productName:
        store.products.find((p) => p.id === r.productId)?.name ||
        "Unknown Product",
    })),
    auditLogs: store.auditLogs,
    settings: store.settings,
    kpis: {
      totalUsers: store.users.length,
      approvedVendors: store.vendors.filter((v) => v.status === "approved")
        .length,
      pendingApplications: store.vendorApplications.filter(
        (a) => a.status === "Pending",
      ).length,
      totalProducts: store.products.length,
      totalOrders: store.orders.length,
      totalRevenue,
      openRefunds: store.refundRequests.filter((r) => r.status === "Pending")
        .length,
    },
  };
}
