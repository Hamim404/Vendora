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

  // Check if any delivered order exists in demo store for this product (FR-25)
  const store = getStore();
  const hasDeliveredPurchase = store.orders.some(
    (o) =>
      o.status === "Delivered" &&
      o.items.some((i) => i.productId === product.id),
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 space-y-14">
      <Breadcrumbs
        items={[
          { label: "Shop", href: "/shop" },
          {
            label: product.category,
            href: `/shop?category=${product.categorySlug}`,
          },
          { label: product.name },
        ]}
      />

      {/* Top Product Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <ProductGallery images={product.images} name={product.name} />

        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/vendors/${product.vendorId}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary hover:bg-primary/20 transition-colors"
            >
              <Store className="h-3.5 w-3.5" />
              <span>{product.vendor.name}</span>
            </Link>

            {product.stock > 0 ? (
              <span className="badge badge-success badge-sm text-white">
                In Stock
              </span>
            ) : (
              <span className="badge badge-error badge-sm text-white">
                Out of Stock
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            {product.name}
          </h1>

          {/* Rating Summary */}
          <div className="flex items-center gap-3 text-sm">
            <div className="flex items-center gap-1 font-semibold">
              <Star className="h-4 w-4 fill-warning text-warning" />
              <span>{product.rating || "New"}</span>
            </div>
            <span className="text-default-400">•</span>
            <span className="text-default-500">{reviews.length} Reviews</span>
            <span className="text-default-400">•</span>
            <span className="text-default-500">{product.soldCount} Sold</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 border-y border-divider py-4">
            <span className="text-3xl font-bold text-foreground">
              {formatCurrency(product.price)}
            </span>
            {product.oldPrice && (
              <span className="text-base text-default-400 line-through">
                {formatCurrency(product.oldPrice)}
              </span>
            )}
          </div>

          <p className="text-sm sm:text-base text-default-600 leading-relaxed">
            {product.description}
          </p>

          <ProductPurchaseBox product={product} />

          {/* Delivery & Buyer Guarantees */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-divider text-xs text-default-500">
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-primary shrink-0" />
              <span>$2 Metro / $5 Nationwide</span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw className="h-4 w-4 text-success shrink-0" />
              <span>7-Day Refund Policy</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-warning shrink-0" />
              <span>Verified Seller Guarantee</span>
            </div>
          </div>
        </div>
      </div>

      {/* Specifications & Reviews */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 border-t border-divider pt-10">
        <div className="lg:col-span-1 space-y-4">
          <h2 className="text-lg font-bold">Specifications</h2>
          {product.specifications?.length > 0 ? (
            <div className="rounded-2xl border border-divider overflow-hidden">
              <table className="w-full text-sm">
                <tbody>
                  {product.specifications.map((spec, idx) => (
                    <tr
                      key={idx}
                      className="border-b border-divider last:border-0"
                    >
                      <td className="bg-content1 px-4 py-2.5 font-medium text-default-500 w-2/5">
                        {spec.label}
                      </td>
                      <td className="px-4 py-2.5">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-sm text-default-500">
              Standard manufacturer specifications.
            </p>
          )}
        </div>

        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-bold">
            Customer Reviews ({reviews.length})
          </h2>
          <ProductReviews
            productId={product.id}
            initialReviews={reviews}
            canReview={hasDeliveredPurchase}
          />
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="space-y-6 border-t border-divider pt-10">
          <h2 className="text-xl font-bold">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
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

