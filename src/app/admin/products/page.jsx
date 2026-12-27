import { getAdminSnapshot } from "@/services/admin";
import { formatCurrency } from "@/lib/format";
import { ProductModerationButton } from "./ProductModerationButton";

export const metadata = { title: "Moderate Products" };

export default async function AdminProductsPage() {
  const { products } = await getAdminSnapshot();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          All Products ({products.length})
        </h1>
        <p className="text-sm text-default-500 mt-1">
          Moderate catalog listings across all vendors
        </p>
      </div>

      <div className="rounded-2xl border border-divider bg-content1 overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="border-b border-divider text-xs uppercase text-default-500 bg-background/50">
            <tr>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Seller</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3">Visibility</th>
              <th className="px-4 py-3 text-right">Moderation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-divider">
            {products.map((p) => (
              <tr key={p.id}>
                <td className="px-4 py-3 font-semibold">{p.name}</td>
                <td className="px-4 py-3 text-xs text-default-500">
                  {p.vendor.name}
                </td>
                <td className="px-4 py-3 font-bold">
                  {formatCurrency(p.price)}
                </td>
                <td className="px-4 py-3 text-xs">{p.stock}</td>
                <td className="px-4 py-3">
                  <span
                    className={`badge badge-sm text-white ${
                      p.status === "published"
                        ? "badge-success"
                        : "badge-warning"
                    }`}
                  >
                    {p.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <ProductModerationButton product={p} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
