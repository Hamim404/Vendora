"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button, Input } from "@heroui/react";
import { SlidersHorizontal, RotateCcw, Star } from "lucide-react";

export function FilterSidebar({ categories = [] }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");
  const [minRating, setMinRating] = useState(
    searchParams.get("minRating") || "",
  );
  const [inStockOnly, setInStockOnly] = useState(
    searchParams.get("inStock") === "1",
  );

  const applyFilters = (e) => {
    e?.preventDefault();
    const params = new URLSearchParams(searchParams.toString());

    if (category) params.set("category", category);
    else params.delete("category");

    if (minPrice) params.set("minPrice", minPrice);
    else params.delete("minPrice");

    if (maxPrice) params.set("maxPrice", maxPrice);
    else params.delete("maxPrice");

    if (minRating) params.set("minRating", minRating);
    else params.delete("minRating");

    if (inStockOnly) params.set("inStock", "1");
    else params.delete("inStock");

    params.set("page", "1");
    router.push(`/shop?${params.toString()}`);
  };

  const resetFilters = () => {
    setCategory("");
    setMinPrice("");
    setMaxPrice("");
    setMinRating("");
    setInStockOnly(false);
    router.push("/shop");
  };

  return (
    <aside className="rounded-2xl border border-divider bg-content1 p-5 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-base">
          <SlidersHorizontal className="h-4 w-4 text-primary" />
          <span>Filters</span>
        </div>
        <button
          type="button"
          onClick={resetFilters}
          className="flex items-center gap-1 text-xs text-default-500 hover:text-primary cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Reset</span>
        </button>
      </div>

      <form onSubmit={applyFilters} className="space-y-6">
        {/* Category */}
        <div className="space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-default-500">
            Category
          </h3>
          <div className="space-y-1.5">
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="radio"
                name="category"
                checked={category === ""}
                onChange={() => setCategory("")}
                className="accent-primary"
              />
              <span>All Categories</span>
            </label>
            {categories.map((cat) => (
              <label
                key={cat.id}
                className="flex items-center gap-2 text-sm cursor-pointer"
              >
                <input
                  type="radio"
                  name="category"
                  checked={category === cat.slug}
                  onChange={() => setCategory(cat.slug)}
                  className="accent-primary"
                />
                <span>{cat.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Range ($) */}
        <div className="space-y-2.5 border-t border-divider pt-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-default-500">
            Price Range ($)
          </h3>
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="number"
              min="0"
              placeholder="Min $"
              aria-label="Minimum price"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            />
            <Input
              type="number"
              min="0"
              placeholder="Max $"
              aria-label="Maximum price"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>
        </div>

        {/* Rating */}
        <div className="space-y-2.5 border-t border-divider pt-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-default-500">
            Minimum Rating
          </h3>
          <div className="space-y-1.5">
            {["", "4.5", "4", "3"].map((r) => (
              <label
                key={r || "any"}
                className="flex items-center gap-2 text-sm cursor-pointer"
              >
                <input
                  type="radio"
                  name="rating"
                  checked={minRating === r}
                  onChange={() => setMinRating(r)}
                  className="accent-primary"
                />
                {r ? (
                  <span className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-warning text-warning" />
                    <span>{r} & up</span>
                  </span>
                ) : (
                  <span>Any Rating</span>
                )}
              </label>
            ))}
          </div>
        </div>

        {/* Availability */}
        <div className="border-t border-divider pt-4">
          <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="accent-primary h-4 w-4"
            />
            <span>In Stock Only</span>
          </label>
        </div>

        <Button type="submit" variant="primary" className="w-full">
          Apply Filters
        </Button>
      </form>
    </aside>
  );
}
