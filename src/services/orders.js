import { getStore } from "@/data/store";

export async function getCustomerOrders(customerId, statusFilter = "ALL") {
  const store = getStore();
  let orders = store.orders.filter((o) => o.customerId === customerId);
  if (statusFilter !== "ALL") {
    orders = orders.filter((o) => o.status === statusFilter);
  }
  return orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function getOrderById(orderId) {
  const store = getStore();
  return store.orders.find((o) => o.id === orderId) || null;
}

export async function getVendorSubOrders(vendorId) {
  const store = getStore();
  return store.orders
    .filter((o) => o.items.some((item) => item.vendorId === vendorId))
    .map((order) => {
      const vendorItems = order.items.filter((i) => i.vendorId === vendorId);
      const vendorTotal = vendorItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
      return {
        ...order,
        items: vendorItems,
        vendorTotal,
        subOrderStatus: vendorItems[0]?.subOrderStatus || order.status,
      };
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}
