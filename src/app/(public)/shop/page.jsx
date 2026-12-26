import { Suspense } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import { PackageSearch } from "lucide-react";
import { getProducts, getCategories } from "@/services/products";
import { ProductCard } from "@/components/product/ProductCard";
import { FilterSidebar } from "@/components/product/FilterSidebar";
import { PaginationBar } from "@/components/ui/PaginationBar";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata = {
  title: "Shop All Products",
  description:
    "Browse, filter, and search verified products across all categories on Vendora.",
};

function ProductGridFallback() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
      {Array.from({ length: 6 }).map((_, idx) => (
        <div
          key={idx}
          className="h-80 rounded-2xl bg-default-200 animate-pulse"
        />
      ))}
    </div>
  );
}

async function FilteredProductGrid({ searchParams }) {
  const { items, totalItems, totalPages, currentPage } = await getProducts({
    q: searchParams.q || "",
    category: searchParams.category || "",
    minPrice: Number(searchParams.minPrice) || 0,
    maxPrice: Number(searchParams.maxPrice) || Infinity,
    minRating: Number(searchParams.minRating) || 0,
    inStockOnly: searchParams.inStock === "1",
    sort: searchParams.sort || "newest",
    page: Number(searchParams.page) || 1,
  });

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-divider bg-content1 p-12 text-center space-y-4">
        <PackageSearch className="h-12 w-12 text-default-400 mx-auto" />
        <h2 className="text-lg font-bold">No matching products found</h2>
        <p className="text-sm text-default-500 max-w-md mx-auto">
          Try clearing your active filters or searching with a broader keyword.
        </p>
        <Link href="/shop">
          <Button variant="primary" size="sm">
            Clear All Filters
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <>
      <p className="text-xs text-default-500 mb-4">
        Showing{" "}
        <span className="font-semibold text-foreground">{items.length}</span> of{" "}
        <span className="font-semibold text-foreground">{totalItems}</span>{" "}
        products
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <PaginationBar currentPage={currentPage} totalPages={totalPages} />
    </>
  );
}

export default async function ShopPage({ searchParams }) {
  const resolvedParams = await searchParams;
  const categories = await getCategories();
  const currentSort = resolvedParams.sort || "newest";

  const buildSortHref = (sortKey) => {
    const params = new URLSearchParams();
    Object.entries(resolvedParams).forEach(([k, v]) => {
      if (v) params.set(k, String(v));
    });
    params.set("sort", sortKey);
    params.set("page", "1");
    return `/shop?${params.toString()}`;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <Breadcrumbs items={[{ label: "Shop" }]} />

      {/* Header & Sort Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            {resolvedParams.q
              ? `Search results for "${resolvedParams.q}"`
              : "Explore Marketplace"}
          </h1>
          <p className="text-sm text-default-500 mt-1">
            Filter by category, price range, rating, or stock availability
          </p>
        </div>

        {/* Sort Pills */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-default-500 mr-1">Sort:</span>
          {[
            { key: "newest", label: "Newest" },
            { key: "popular", label: "Popular" },
            { key: "price-asc", label: "Price: Low → High" },
            { key: "price-desc", label: "Price: High → Low" },
          ].map((opt) => (
            <Link key={opt.key} href={buildSortHref(opt.key)}>
              <Button
                size="sm"
                variant={currentSort === opt.key ? "primary" : "secondary"}
              >
                {opt.label}
              </Button>
            </Link>
          ))}
        </div>
      </div>

      {/* Sidebar + Suspense Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        <div className="lg:col-span-1">
          <FilterSidebar categories={categories} />
        </div>

        <div className="lg:col-span-3">
          <Suspense
            key={JSON.stringify(resolvedParams)}
            fallback={<ProductGridFallback />}
          >
            <FilteredProductGrid searchParams={resolvedParams} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
