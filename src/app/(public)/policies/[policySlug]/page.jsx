import { Suspense } from "react";
import { notFound } from "next/navigation";
import { apiFetchRaw } from "@/lib/api-client";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

const DEFAULT_POLICIES = {
  shipping: {
    title: "Shipping & Delivery Policy",
    body: "Standard Metro delivery is $2 and Nationwide/International delivery is $5. Orders of $50 or more qualify for free shipping. Tracking updates appear in real time inside My Account → Orders.",
  },
  "return-refund": {
    title: "Return & Refund Policy",
    body: "Customers may cancel any order prior to shipment for an automatic stock release. Delivered items are eligible for a refund request within 7 calendar days of delivery.",
  },
  privacy: {
    title: "Privacy Policy",
    body: "Vendora collects only the contact, shipping, and order data required to fulfill purchases and protect accounts. Payment card details are processed directly by Stripe and never stored on Vendora servers.",
  },
  terms: {
    title: "Terms & Conditions",
    body: "All vendors must list accurate stock counts, authentic product descriptions, and fulfill confirmed orders promptly. Vendora reserves the right to suspend storefronts that violate buyer trust standards.",
  },
};

async function PolicyContent({ params }) {
  const { policySlug } = await params;
  const fallback = DEFAULT_POLICIES[policySlug];
  if (!fallback) notFound();

  const remote = await apiFetchRaw(
    `/policies/${encodeURIComponent(policySlug)}`,
  );
  const bodyText = remote?.content?.trim() ? remote.content : fallback.body;

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10 space-y-6">
      <Breadcrumbs items={[{ label: fallback.title }]} />
      <h1 className="text-3xl font-bold tracking-tight">{fallback.title}</h1>
      <p className="text-default-600 leading-relaxed whitespace-pre-line">
        {bodyText}
      </p>
    </div>
  );
}

export default function PolicyPage({ params }) {
  return (
    <Suspense
      fallback={<div className="mx-auto max-w-3xl p-10 h-60 animate-pulse" />}
    >
      <PolicyContent params={params} />
    </Suspense>
  );
}
