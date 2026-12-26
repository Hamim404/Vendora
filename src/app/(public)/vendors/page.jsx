import Link from "next/link";
import { Card, Button } from "@heroui/react";
import { Star, MapPin, Store } from "lucide-react";
import { getApprovedVendors } from "@/services/products";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata = { title: "Verified Vendors" };

export default async function VendorsDirectoryPage() {
  const vendors = await getApprovedVendors();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 space-y-8">
      <Breadcrumbs items={[{ label: "Vendors" }]} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Verified Sellers</h1>
          <p className="text-sm text-default-500 mt-1">
            Browse independent shops reviewed and approved by Vendora
          </p>
        </div>
        <Link href="/account/become-seller">
          <Button variant="primary" size="sm">
            <Store className="h-4 w-4" />
            <span>Become a Seller</span>
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vendors.map((vendor) => (
          <Card key={vendor.id} className="overflow-hidden border border-divider/70">
            <div className="h-32 w-full bg-default-100">
              <img src={vendor.banner} alt={vendor.name} className="h-full w-full object-cover" />
            </div>
            <Card.Content className="p-5 space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src={vendor.logo}
                  alt={vendor.name}
                  className="h-12 w-12 rounded-xl object-cover border border-divider"
                />
                <div>
                  <h2 className="font-bold text-base">{vendor.name}</h2>
                  <div className="flex items-center gap-3 text-xs text-default-500 mt-0.5">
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

              <p className="text-sm text-default-500 line-clamp-2">{vendor.description}</p>

              <Link href={`/vendors/${vendor.slug}`} className="block">
                <Button variant="secondary" size="sm" className="w-full">
                  Visit Storefront
                </Button>
              </Link>
            </Card.Content>
          </Card>
        ))}
      </div>
    </div>
  );
}
