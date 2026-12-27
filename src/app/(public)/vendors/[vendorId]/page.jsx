import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Star, MapPin, Mail, Phone } from "lucide-react";
import { getVendorById, getProducts } from "@/services/products";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ProductCard } from "@/components/product/ProductCard";
import Image from "next/image";

async function VendorStorefrontContent({ params }) {
  const { vendorId } = await params;
  const vendor = await getVendorById(vendorId);
  if (!vendor) notFound();

  const { items: products } = await getProducts({ vendorId: vendor.id });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 space-y-8">
      <Breadcrumbs
        items={[{ label: "Vendors", href: "/vendors" }, { label: vendor.name }]}
      />

      <div className="overflow-hidden rounded-2xl border border-divider bg-content1">
        <div className="relative h-44 sm:h-56 w-full bg-default-100">
          <Image
            src={vendor.banner}
            alt={vendor.name}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <Image
              src={vendor.logo}
              alt={vendor.name}
              width={80}
              height={80}
              className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl object-cover border-2 border-background shadow-md shrink-0"
            />
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold">{vendor.name}</h1>
                <span className="badge badge-success badge-sm text-white">
                  Verified
                </span>
              </div>
              <p className="text-sm text-default-500 max-w-2xl">
                {vendor.description}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-default-500 pt-1">
                <span className="flex items-center gap-1 font-medium text-foreground">
                  <Star className="h-3.5 w-3.5 fill-warning text-warning" />
                  {vendor.rating} Rating
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {vendor.location}
                </span>
                <span className="flex items-center gap-1">
                  <Mail className="h-3.5 w-3.5" />
                  {vendor.contactEmail}
                </span>
                <span className="flex items-center gap-1">
                  <Phone className="h-3.5 w-3.5" />
                  {vendor.contactPhone}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="space-y-5">
        <h2 className="text-xl font-bold">
          Products by {vendor.name} ({products.length})
        </h2>
        {products.length === 0 ? (
          <p className="text-sm text-default-500">
            This seller hasn’t published any products yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default function VendorStorefrontPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
          <div className="h-80 rounded-2xl bg-default-200 animate-pulse" />
        </div>
      }
    >
      <VendorStorefrontContent params={params} />
    </Suspense>
  );
}
