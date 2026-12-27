import { getStore } from "@/data/store";

export async function getVendorDashboardSnapshot(vendorId) {
  const store = getStore();
  const vendor = store.vendors.find((v) => v.id === vendorId) || store.vendors[0];
  if (!vendor) return null;

  const products = store.products.filter((p) => p.vendorId === vendor.id);
  const productIds = new Set(products.map((p) => p.id));

  const subOrders = store.orders
    .filter((o) => o.items.some((i) => i.vendorId === vendor.id))
    .map((order) => {
      const items = order.items.filter((i) => i.vendorId === vendor.id);
      const grossTotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
      return {
        ...order,
        items,
        grossTotal,
        subOrderStatus: items[0]?.subOrderStatus || order.status,
      };
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const activeOrders = subOrders.filter((o) => o.subOrderStatus !== "Cancelled");
  const grossSales = activeOrders.reduce((s, o) => s + o.grossTotal, 0);
  const commissionAmount = Number(
    ((grossSales * (vendor.commissionRate || 10)) / 100).toFixed(2)
  );
  const netEarnings = Number((grossSales - commissionAmount).toFixed(2));
  const pendingOrdersCount = subOrders.filter((o) =>
    ["Pending", "Confirmed", "Processing"].includes(o.subOrderStatus)
  ).length;

  const reviews = store.reviews
    .filter((r) => productIds.has(r.productId))
    .map((r) => ({
      ...r,
      productName: products.find((p) => p.id === r.productId)?.name || "Product",
    }));

  const monthlySales = [
    { label: "Jul", value: 420 },
    { label: "Aug", value: 680 },
    { label: "Sep", value: 590 },
    { label: "Oct", value: 840 },
    { label: "Nov", value: 1120 },
    { label: "Dec", value: Math.max(950, Math.round(grossSales)) },
  ];

  return {
    vendor,
    products,
    subOrders,
    reviews,
    kpis: {
      totalProducts: products.length,
      pendingOrders: pendingOrdersCount,
      grossSales,
      commissionRate: vendor.commissionRate,
      commissionAmount,
      netEarnings,
    },
    monthlySales,
  };
}
