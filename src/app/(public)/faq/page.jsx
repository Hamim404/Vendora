import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata = { title: "Frequently Asked Questions" };

const FAQS = [
  {
    q: "How do I qualify for free delivery?",
    a: "Orders with a discounted subtotal of $50 or more automatically receive free shipping.",
  },
  {
    q: "Which payment methods are supported?",
    a: "You can pay securely in USD via Stripe (Visa, Mastercard, Apple Pay) or choose Cash on Delivery.",
  },
  {
    q: "How does the 7-day refund policy work?",
    a: "Once an order is marked Delivered, you can request a refund within 7 days from My Account → Orders.",
  },
  {
    q: "How can I sell my products on Vendora?",
    a: "Open My Account → Become a Seller and submit your shop details. Once approved by an admin, your Seller Center unlocks immediately.",
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10 space-y-6">
      <Breadcrumbs items={[{ label: "FAQ" }]} />
      <h1 className="text-3xl font-bold tracking-tight">
        Frequently Asked Questions
      </h1>
      <div className="space-y-4">
        {FAQS.map((item) => (
          <div
            key={item.q}
            className="rounded-2xl border border-divider bg-content1 p-5 space-y-1.5"
          >
            <h2 className="font-bold text-base">{item.q}</h2>
            <p className="text-sm text-default-600">{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
