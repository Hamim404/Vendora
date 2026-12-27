import { apiFetchRaw } from "@/lib/api-client";

export async function getVendorDashboardSnapshot() {
  return apiFetchRaw("/vendor/snapshot");
}
