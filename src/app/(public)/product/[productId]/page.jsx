import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Star, Store, ShieldCheck, Truck, RotateCcw } from "lucide-react";
import { getProductById } from "@/services/products";
import { getStore } from "@/data/store";
import { formatCurrency } from "@/lib/format";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductPurchaseBox } from "@/components/product/ProductPurchaseBox";
import { ProductReviews } from "@/components/product/ProductReviews";
import { ProductCard } from "@/components/product/ProductCard";

export async function generateMetadata({ params }) {
  const { productId } = await params;
  const data = await getProductById(productId);
  if (!data) return { title: "Product Not Found" };

  return {
    title: data.product.name,
    description: data.product.description,
    openGraph: {
      title: `${data.product.name} — ${formatCurrency(data.product.price)}`,
      description: data.product.description,
    },
  };
}

async function ProductContent({ params }) {
  const { productId } = await params;
  const data = await getProductById(productId);
  if (!data) notFound();

  const { product, reviews, related } = data;
  const store = getStore();
  const hasDeliveredPurchase = store.orders.some(
    (o) =>
      o.status === "Delivered" &&
      o.items.some((i) => i.productId === product.id)
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 space-y-14">
      <Breadcrumbs
        items={[
          { label: "Shop", href: "/shop" },
          { label: product.category, href: `/shop?category=${product.categorySlug}` },
          { label: product.name },
        ]}
      />
      {/* ... keep the rest of your existing JSX inside here ... */}
    </div>
  );
}

export default function ProductDetailPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
          <div className="h-96 rounded-2xl bg-default-200 animate-pulse" />
        </div>
      }
    >
      <ProductContent params={params} />
    </Suspense>
  );
}
