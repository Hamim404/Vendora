import Link from "next/link";
import { Button, Card } from "@heroui/react";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Sparkles,
  Store,
  Tag,
  Star,
  MapPin,
} from "lucide-react";
import {
  getProducts,
  getCategories,
  getApprovedVendors,
  getActiveCoupons,
} from "@/services/products";
import { ProductCard } from "@/components/product/ProductCard";
import { FadeIn } from "@/components/motion/FadeIn";
import { StaggerGrid, StaggerItem } from "@/components/motion/StaggerContainer";

export default async function HomePage() {
  const [newestData, popularData, categories, vendors, coupons] =
    await Promise.all([
      getProducts({ sort: "newest", page: 1 }),
      getProducts({ sort: "popular", page: 1 }),
      getCategories(),
      getApprovedVendors(),
      getActiveCoupons(),
    ]);

  const newArrivals = newestData.items.slice(0, 4);
  const bestSellers = popularData.items.slice(0, 4);

  return (
    <div className="space-y-16 pb-8">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-divider bg-content1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <FadeIn className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-divider bg-background px-3.5 py-1.5 text-xs font-medium">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                <span>Verified Multi-Vendor Marketplace</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
                Shop Direct From Independent Sellers You Can Trust.
              </h1>

              <p className="text-base sm:text-lg text-default-500 max-w-xl leading-relaxed">
                Compare authentic gadgets, artisan handloom fashion, and everyday essentials across verified shops with secure online payment or Cash on Delivery.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link href="/shop">
                  <Button variant="primary" size="lg" className="rounded-full px-6">
                    <span>Explore Shop</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/account/become-seller">
                  <Button variant="secondary" size="lg" className="rounded-full px-6">
                    <Store className="h-4 w-4" />
                    <span>Open Your Shop</span>
                  </Button>
                </Link>
              </div>

              {/* Trust Highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-divider/70 text-xs text-default-500">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-success shrink-0" />
                  <span>Admin-Approved Vendors</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4 text-primary shrink-0" />
                  <span>Free Delivery Over $50</span>
                </div>
                <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                  <Tag className="h-4 w-4 text-warning shrink-0" />
                  <span>7-Day Easy Refund Protection</span>
                </div>
              </div>
            </FadeIn>

            {/* Hero Feature Visual */}
            <FadeIn delay={0.12} className="relative">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-divider shadow-lg bg-default-100">
                <img
                  src="https://unsplash.com"
                  alt="Vendora Marketplace Showcase"
                  className="h-full w-full object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 2. Offers / Promo Code Strip */}
      {coupons.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6">
          <FadeIn>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-primary/25 bg-primary/5 px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shrink-0">
                  <Tag className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-sm sm:text-base">
                    Save extra on your first order with code{" "}
                    <span className="badge badge-primary font-mono ml-1">
                      {coupons[0].code}
                    </span>
                  </p>
                  <p className="text-xs text-default-500">{coupons[0].description}</p>
                </div>
              </div>
              <Link href="/offers">
                <Button variant="ghost" size="sm">
                  <span>View All Offers</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </FadeIn>
        </section>
      )}

      {/* 3. Featured Categories */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Shop by Category</h2>
            <p className="text-sm text-default-500 mt-1">
              Browse curated collections across top departments
            </p>
          </div>
          <Link href="/shop" className="text-sm font-medium text-primary hover:underline">
            All Categories
          </Link>
        </div>

        <StaggerGrid className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <StaggerItem key={cat.id}>
              <Link href={`/shop?category=${cat.slug}`}>
                <Card className="h-full border border-divider/70 hover:border-primary/50 transition-colors cursor-pointer">
                  <Card.Content className="p-4 flex flex-col justify-between gap-3">
                    <span className="font-semibold text-sm">{cat.name}</span>
                    <span className="text-xs text-default-400">
                      {cat.subCategories.slice(0, 2).join(" • ")}
                    </span>
                  </Card.Content>
                </Card>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* 4. New Arrivals */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">New Arrivals</h2>
            <p className="text-sm text-default-500 mt-1">
              Freshly listed products from verified sellers
            </p>
          </div>
          <Link
            href="/shop?sort=newest"
            className="text-sm font-medium text-primary hover:underline flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {newArrivals.map((product) => (
            <StaggerItem key={product.id}>
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* 5. Best Sellers */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Best Sellers</h2>
            <p className="text-sm text-default-500 mt-1">
              Most ordered items loved by Vendora shoppers
            </p>
          </div>
          <Link
            href="/shop?sort=popular"
            className="text-sm font-medium text-primary hover:underline flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {bestSellers.map((product) => (
            <StaggerItem key={product.id}>
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* 6. Top Vendors */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Top Verified Vendors</h2>
            <p className="text-sm text-default-500 mt-1">
              Explore official storefronts from independent merchants
            </p>
          </div>
          <Link
            href="/vendors"
            className="text-sm font-medium text-primary hover:underline flex items-center gap-1"
          >
            <span>All Vendors</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

   <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {vendors.map((vendor) => (
            <StaggerItem key={vendor.id}>
              <Card className="overflow-hidden border border-divider/70">
                <div className="h-32 w-full overflow-hidden bg-default-100">
                  <img
                    src={vendor.banner}
                    alt={vendor.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <Card.Content className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <img
                        src={vendor.logo}
                        alt={vendor.name}
                        className="h-12 w-12 rounded-xl object-cover border border-divider"
                      />
                      <div>
                        <h3 className="font-bold text-base">{vendor.name}</h3>
                        <div className="flex items-center gap-3 text-xs text-default-500 mt-1">
                          <span className="flex items-center gap-1">
                            <Star className="h-3.5 w-3.5 fill-warning text-warning" />
                            {vendor.rating}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" />
                            {vendor.location}
                          </span>
                        </div>
                      </div>
                    </div>

                    <Link href={`/vendors/${vendor.slug}`}>
                      <Button variant="secondary" size="sm">
                        Visit Shop
                      </Button>
                    </Link>
                  </div>
                  <p className="text-sm text-default-500 mt-3 line-clamp-2">
                    {vendor.description}
                  </p>
                </Card.Content>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>
    </div>
  );
}