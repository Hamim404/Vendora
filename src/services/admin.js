import { apiFetchRaw } from "@/lib/api-client";

export async function getAdminSnapshot() {
  return apiFetchRaw("/admin/snapshot");
}
