import { getStore } from "@/data/store";
import { LIMITS } from "@/lib/constants";

export async function getProducts({
  q = "",
  category = "",
  minPrice = 0,
  maxPrice = Infinity,
  minRating = 0,
  inStockOnly = false,
  sort = "newest",
  page = 1,
  vendorId = "",
} = {}) {
  const store = getStore();

  const approvedVendorIds = new Set(
    store.vendors.filter((v) => v.status === "approved").map((v) => v.id)
  );

  let list = store.products.filter(
    (p) => p.status === "published" && approvedVendorIds.has(p.vendorId)
  );

  if (q.trim()) {
    const query = q.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.vendor.name.toLowerCase().includes(query)
    );
  }

  if (category) {
    list = list.filter((p) => p.categorySlug === category);
  }

  if (vendorId) {
    list = list.filter((p) => p.vendorId === vendorId);
  }

  if (minPrice > 0) {
    list = list.filter((p) => p.price >= Number(minPrice));
  }

  if (maxPrice < Infinity && Number(maxPrice) > 0) {
    list = list.filter((p) => p.price <= Number(maxPrice));
  }

  if (minRating > 0) {
    list = list.filter((p) => p.rating >= Number(minRating));
  }

  if (inStockOnly) {
    list = list.filter((p) => p.stock > 0);
  }

  if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
  else if (sort === "popular") list.sort((a, b) => b.soldCount - a.soldCount);
  else list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const totalItems = list.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / LIMITS.PRODUCTS_PER_PAGE));
  const safePage = Math.min(Math.max(1, Number(page) || 1), totalPages);
  const start = (safePage - 1) * LIMITS.PRODUCTS_PER_PAGE;

  return {
    items: list.slice(start, start + LIMITS.PRODUCTS_PER_PAGE),
    totalItems,
    totalPages,
    currentPage: safePage,
  };
}

export async function getProductById(productId) {
  const store = getStore();
  const product = store.products.find(
    (p) => p.id === productId && p.status === "published"
  );
  if (!product) return null;

  const reviews = store.reviews.filter((r) => r.productId === product.id);
  const related = store.products
    .filter(
      (p) =>
        p.id !== product.id &&
        p.status === "published" &&
        p.categorySlug === product.categorySlug
    )
    .slice(0, 4);

  return { product, reviews, related };
}

export async function getCategories() {
  return getStore().categories;
}

export async function getApprovedVendors() {
  return getStore().vendors.filter((v) => v.status === "approved");
}

export async function getVendorById(vendorId) {
  const store = getStore();
  return store.vendors.find((v) => v.id === vendorId && v.status === "approved") || null;
}

export async function getActiveCoupons() {
  return getStore().coupons.filter((c) => c.isActive);
}

