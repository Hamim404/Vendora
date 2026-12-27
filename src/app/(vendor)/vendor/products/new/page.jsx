"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Input } from "@heroui/react";
import { ArrowLeft, Save } from "lucide-react";
import { ImageUploader } from "@/components/ui/ImageUploader";
import { createVendorProductAction } from "@/actions/product.actions";

const CATEGORIES = [
  { slug: "electronics", name: "Electronics & Gadgets" },
  { slug: "mens-fashion", name: "Men's Fashion" },
  { slug: "womens-fashion", name: "Women's Fashion" },
  { slug: "home-living", name: "Home & Living" },
  { slug: "organic-groceries", name: "Organic & Groceries" },
];

export default function VendorNewProductPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    categorySlug: "electronics",
    price: "",
    oldPrice: "",
    stock: "10",
    status: "published",
    image: "",
    description: "",
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSaving(true);

    const res = await createVendorProductAction("v-1", form);
    setSaving(false);

    if (!res.success) {
      if (res.errors) setErrors(res.errors);
      return;
    }

    router.push("/vendor/products");
    router.refresh();
  };

  return (
    <div className="max-w-3xl space-y-6">
      <Link
        href="/vendor/products"
        className="inline-flex items-center gap-1.5 text-sm text-default-500 hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Products</span>
      </Link>

      <div>
        <h1 className="text-2xl font-bold tracking-tight">Add New Product</h1>
        <p className="text-sm text-default-500 mt-1">
          Published items appear immediately in the marketplace catalog
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-divider bg-content1 p-6 space-y-5"
      >
        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">
            Product Title
          </label>
          <Input
            required
            placeholder="e.g. Studio Wireless Mechanical Keyboard"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full"
          />
          {errors.name && <p className="text-xs text-danger">{errors.name}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-default-600">
              Category
            </label>
            <select
              value={form.categorySlug}
              onChange={(e) =>
                setForm({ ...form, categorySlug: e.target.value })
              }
              className="w-full rounded-xl border border-divider bg-background px-3 py-2 text-sm outline-none"
            >
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-default-600">
              Visibility Status
            </label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="w-full rounded-xl border border-divider bg-background px-3 py-2 text-sm outline-none"
            >
              <option value="published">Published (Live)</option>
              <option value="draft">Draft (Hidden)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-default-600">
              Sale Price (USD $)
            </label>
            <Input
              type="number"
              min="1"
              step="0.01"
              required
              placeholder="49"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="w-full"
            />
            {errors.price && (
              <p className="text-xs text-danger">{errors.price}</p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-default-600">
              Regular Price (Optional $)
            </label>
            <Input
              type="number"
              min="1"
              step="0.01"
              placeholder="65"
              value={form.oldPrice}
              onChange={(e) => setForm({ ...form, oldPrice: e.target.value })}
              className="w-full"
            />
            {errors.oldPrice && (
              <p className="text-xs text-danger">{errors.oldPrice}</p>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-default-600">
              Stock Quantity
            </label>
            <Input
              type="number"
              min="0"
              required
              value={form.stock}
              onChange={(e) => setForm({ ...form, stock: e.target.value })}
              className="w-full"
            />
            {errors.stock && (
              <p className="text-xs text-danger">{errors.stock}</p>
            )}
          </div>
        </div>

        <ImageUploader
          value={form.image}
          onChange={(url) => setForm({ ...form, image: url })}
        />

        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">
            Description
          </label>
          <textarea
            rows={4}
            required
            placeholder="Describe product features, warranty, and materials..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full rounded-xl border border-divider bg-background p-3 text-sm outline-none focus:border-primary"
          />
          {errors.description && (
            <p className="text-xs text-danger">{errors.description}</p>
          )}
        </div>

        <Button type="submit" variant="primary" isDisabled={saving}>
          <Save className="h-4 w-4" />
          <span>{saving ? "Publishing..." : "Save Product"}</span>
        </Button>
      </form>
    </div>
  );
}
