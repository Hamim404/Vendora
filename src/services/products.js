import { apiFetchRaw } from "@/lib/api-client";

export async function getHomePageData() {
  const [categories, vendors, allRes, activeCoupons] = await Promise.all([
    apiFetchRaw("/categories"),
    apiFetchRaw("/vendors"),
    apiFetchRaw("/products?sort=newest&page=1"),
    apiFetchRaw("/coupons/active"),
  ]);

  const allPublished = allRes?.items || [];
  const featuredProducts = [...allPublished]
    .sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0))
    .slice(0, 8);
  const newArrivals = allPublished.slice(0, 8);

  return {
    categories: categories || [],
    vendors: vendors || [],
    featuredProducts,
    newArrivals,
    activeCoupons: activeCoupons || [],
  };
}

export async function getProducts(filters = {}) {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.category) params.set("category", filters.category);
  if (filters.minPrice) params.set("minPrice", String(filters.minPrice));
  if (filters.maxPrice) params.set("maxPrice", String(filters.maxPrice));
  if (filters.minRating) params.set("minRating", String(filters.minRating));
  if (filters.inStockOnly) params.set("inStockOnly", "1");
  if (filters.sort) params.set("sort", filters.sort);
  if (filters.page) params.set("page", String(filters.page));
  if (filters.vendorId) params.set("vendorId", filters.vendorId);

  const data = await apiFetchRaw(`/products?${params.toString()}`);
  return data || { items: [], totalItems: 0, totalPages: 1, currentPage: 1 };
}

export async function getProductById(productId) {
  return apiFetchRaw(`/products/${encodeURIComponent(productId)}`);
}

export async function getAllApprovedVendors() {
  return (await apiFetchRaw("/vendors")) || [];
}

export async function getVendorById(vendorId) {
  return apiFetchRaw(`/vendors/${encodeURIComponent(vendorId)}`);
}
