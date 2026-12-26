"use server";

import { revalidatePath } from "next/cache";
import { getStore } from "@/data/store";
import { slugify } from "@/lib/format";
import { validateProductInput } from "@/lib/validators";

export async function createVendorProductAction(vendorId, formData) {
  const validation = validateProductInput(formData);
  if (!validation.valid) {
    return { success: false, errors: validation.errors };
  }

  const store = getStore();
  const vendor = store.vendors.find((v) => v.id === vendorId);
  const category = store.categories.find((c) => c.slug === formData.categorySlug);

  if (!vendor || !category) {
    return { success: false, message: "Invalid vendor or category." };
  }

  const baseSlug = slugify(formData.name);
  const uniqueSlug = `${baseSlug}-${Date.now().toString().slice(-4)}`;
  const primaryImage =
    formData.image?.trim() ||
    "https://unsplash.com";

  const newProduct = {
    id: `prod-${Date.now()}`,
    slug: uniqueSlug,
    name: formData.name.trim(),
    price: Number(formData.price),
    oldPrice: formData.oldPrice ? Number(formData.oldPrice) : null,
    stock: Number(formData.stock),
    rating: 0,
    reviewsCount: 0,
    soldCount: 0,
    category: category.name,
    categorySlug: category.slug,
    subCategory: formData.subCategory || category.subCategories[0] || "",
    vendorId: vendor.id,
    vendor: { id: vendor.id, name: vendor.name, slug: vendor.slug },
    status: formData.status || "published",
    images: [primaryImage],
    image: primaryImage,
    description: formData.description.trim(),
    specifications: formData.specifications || [],
    createdAt: new Date().toISOString(),
  };

  store.products.unshift(newProduct);

  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath(`/vendors/${vendor.slug}`);
  revalidatePath("/vendor/products");

  return { success: true, product: newProduct };
}

export async function updateVendorProductAction(vendorId, productId, formData) {
  const store = getStore();
  const index = store.products.findIndex(
    (p) => p.id === productId && p.vendorId === vendorId
  );
  if (index === -1) {
    return { success: false, message: "Product not found or access denied." };
  }

  const validation = validateProductInput(formData);
  if (!validation.valid) {
    return { success: false, errors: validation.errors };
  }

  const category = store.categories.find((c) => c.slug === formData.categorySlug);
  const existing = store.products[index];

  store.products[index] = {
    ...existing,
    name: formData.name.trim(),
    category: category ? category.name : existing.category,
    categorySlug: formData.categorySlug,
    price: Number(formData.price),
    oldPrice: formData.oldPrice ? Number(formData.oldPrice) : null,
    stock: Number(formData.stock),
    status: formData.status || existing.status,
    image: formData.image?.trim() || existing.image,
    images: formData.image?.trim() ? [formData.image.trim()] : existing.images,
    description: formData.description.trim(),
  };

  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath(`/product/${existing.slug}`);
  revalidatePath("/vendor/products");

  return { success: true };
}
