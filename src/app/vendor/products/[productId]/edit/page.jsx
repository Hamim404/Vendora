import { notFound } from "next/navigation";
import { getVendorDashboardSnapshot } from "@/services/vendor";
import { getCategories } from "@/services/products";
import { EditProductForm } from "./EditProductForm";

export const metadata = { title: "Edit Product" };

export default async function EditProductPage({ params }) {
  const { productId } = await params;

  const [snapshot, categories] = await Promise.all([
    getVendorDashboardSnapshot(),
    getCategories(),
  ]);

  const product = snapshot?.products?.find((p) => p.id === productId);
  if (!product) notFound();

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Edit Product</h1>
        <p className="text-sm text-default-500 mt-1">
          Update pricing, inventory stock, status, or images
        </p>
      </div>

      <EditProductForm product={product} categories={categories} />
    </div>
  );
}
