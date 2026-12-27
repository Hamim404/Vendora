import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getStore } from "@/data/store";
import { EditProductForm } from "./EditProductForm";

async function EditProductLoader({ params }) {
  const { productId } = await params;
  const store = getStore();
  const product = store.products.find(
    (p) => p.id === productId && p.vendorId === "v-1",
  );
  if (!product) notFound();

  return <EditProductForm product={product} categories={store.categories} />;
}

export default function VendorEditProductPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="h-96 rounded-2xl bg-default-200 animate-pulse" />
      }
    >
      <EditProductLoader params={params} />
    </Suspense>
  );
}
