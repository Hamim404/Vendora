import { getStore } from "@/data/store";

export async function getUserAddresses(userId) {
  const store = getStore();
  return store.addresses.filter((a) => a.userId === userId);
}

export async function getUserNotifications(userId) {
  const store = getStore();
  return store.notifications
    .filter((n) => n.userId === userId)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function getProductsByIds(ids = []) {
  const store = getStore();
  const idSet = new Set(ids);
  return store.products.filter((p) => idSet.has(p.id) && p.status === "published");
}

export async function getUserVendorApplication(userId) {
  const store = getStore();
  return store.vendorApplications.find((a) => a.userId === userId) || null;
}
