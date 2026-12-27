import { cookies } from "next/headers";

const API_URL = process.env.API_URL || "http://localhost:5000/api";
const INTERNAL_API_SECRET = process.env.INTERNAL_API_SECRET || "";

export async function apiFetch(path, options = {}) {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore.toString();

  const headers = {
    "Content-Type": "application/json",
    ...(cookieHeader ? { Cookie: cookieHeader } : {}),
    ...(options.internal ? { "x-internal-secret": INTERNAL_API_SECRET } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
    cache: "no-store",
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    return {
      ok: false,
      status: res.status,
      message: data?.message || `API Error (${res.status})`,
      ...data,
    };
  }

  return { ok: true, status: res.status, ...data };
}

export async function apiFetchRaw(path) {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore.toString();

  const res = await fetch(`${API_URL}${path}`, {
    headers: cookieHeader ? { Cookie: cookieHeader } : {},
    cache: "no-store",
  });

  if (!res.ok) return null;
  return res.json();
}
