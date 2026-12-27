import { apiFetchRaw } from "@/lib/api-client";

export async function getOrderById(orderId) {
  return apiFetchRaw(`/orders/${encodeURIComponent(orderId)}`);
}
