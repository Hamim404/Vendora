import Link from "next/link";
import Image from "next/image";
import { Button } from "@heroui/react";
import { Plus, Pencil } from "lucide-react";
import { getVendorDashboardSnapshot } from "@/services/vendor";
import { formatCurrency } from "@/lib/format";
import { VendorProductsClient } from "./VendorProductsClient";

export const metadata = { title: "Manage Products" };

export default async function VendorProductsPage() {
  const data = await getVendorDashboardSnapshot("v-1");
  const { products } = data;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">My Products ({products.length})</h1>
          <p className="text-sm text-default-500 mt-1">
            Create, edit, and manage stock for your storefront items
          </p>
        </div>
        <Link href="/vendor/products/new">
          <Button variant="primary" size="sm">
            <Plus className="h-4 w-4" />
            <span>Add Product</span>
          </Button>
        </Link>
      </div>

      <div className="rounded-2xl border border-divider bg-content1 overflow-x-auto">
        <VendorProductsClient initialProducts={products} />
      </div>
    </div>
  );
}
