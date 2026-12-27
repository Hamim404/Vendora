import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata = { title: "About Vendora" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10 space-y-6">
      <Breadcrumbs items={[{ label: "About Us" }]} />
      <h1 className="text-3xl font-bold tracking-tight">
        About Vendora Marketplace
      </h1>
      <p className="text-default-600 leading-relaxed">
        Vendora connects independent artisans, electronics specialists, and
        local creators with buyers around the world. Every merchant undergoes
        manual verification before publishing products, ensuring transparent
        pricing, reliable fulfillment, and 7-day buyer refund protection.
      </p>
    </div>
  );
}
