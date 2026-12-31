import Link from "next/link";
import { Button } from "@heroui/react";
import { Star, MapPin } from "lucide-react";
import { getAllApprovedVendors } from "@/services/products";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { VendorAvatar, VendorBanner } from "@/components/vendor/VendorBrandVisuals";

export const metadata = { title: "Verified Vendors" };

export default async function VendorsDirectoryPage() {
  const vendors = await getAllApprovedVendors();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 space-y-8">
      <Breadcrumbs items={[{ label: "Vendors" }]} />

      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          Verified Vendors ({vendors.length})
        </h1>
        <p className="text-sm text-default-500 mt-1">
          Explore independent shops vetted and approved by Vendora
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vendors.map((vendor) => (
          <div
            key={vendor.id}
            className="overflow-hidden rounded-2xl border border-divider bg-content1 flex flex-col justify-between"
          >
            <div>
              <div className="h-32 w-full bg-default-100">
                <VendorBanner name={vendor.name} banner={vendor.banner} />
              </div>
              <div className="p-5 flex items-start gap-3.5">
                <VendorAvatar name={vendor.name} logo={vendor.logo} size="md" />
                <div className="space-y-1">
                  <h2 className="font-bold text-base">{vendor.name}</h2>
                  <div className="flex items-center gap-3 text-xs text-default-500">
                    <span className="flex items-center gap-1 font-medium text-foreground">
                      <Star className="h-3.5 w-3.5 fill-warning text-warning" />
                      {vendor.rating}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {vendor.location}
                    </span>
                  </div>
                  <p className="text-xs text-default-500 line-clamp-2 pt-1">
                    {vendor.description}
                  </p>
                </div>
              </div>
            </div>

            <div className="px-5 pb-5">
              <Link href={`/vendors/${vendor.id}`}>
                <Button variant="secondary" size="sm" className="w-full">
                  Visit Storefront
                </Button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
