import Link from "next/link";
import Image from "next/image";
import { Button } from "@heroui/react";
import { Plus, Pencil } from "lucide-react";
import { getVendorDashboardSnapshot } from "@/services/vendor";
import { formatCurrency } from "@/lib/format";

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
        <table className="w-full text-sm text-left">
          <thead className="border-b border-divider text-xs uppercase text-default-500 bg-background/50">
            <tr>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-divider">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-default-100/40">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-divider">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    </div>
                    <span className="font-semibold line-clamp-1">{product.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs text-default-500">{product.category}</td>
                <td className="px-4 py-3 font-bold">{formatCurrency(product.price)}</td>
                <td className="px-4 py-3">
                  <span
                    className={`badge badge-sm ${
                      product.stock > 0 ? "badge-success text-white" : "badge-error text-white"
                    }`}
                  >
                    {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                  </span>
                </td>
                <td className="px-4 py-3 capitalize text-xs">{product.status}</td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/vendor/products/${product.id}/edit`}>
                    <Button size="sm" variant="secondary">
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </Button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
