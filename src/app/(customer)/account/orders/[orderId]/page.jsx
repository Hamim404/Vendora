import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getOrderById } from "@/services/orders";
import { OrderStatusTimeline } from "@/components/orders/OrderStatusTimeline";
import { InvoicePrint } from "@/components/orders/InvoicePrint";
import { OrderCustomerActions } from "./OrderCustomerActions";

async function OrderDetailContent({ params }) {
  const { orderId } = await params;
  const order = await getOrderById(orderId);
  if (!order) notFound();

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
        <Link
          href="/account/orders"
          className="inline-flex items-center gap-1.5 text-sm text-default-500 hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to My Orders</span>
        </Link>

        <OrderCustomerActions order={order} />
      </div>

      {/* Status Timeline (daisyUI steps) */}
      <div className="rounded-2xl border border-divider bg-content1 p-6 print:hidden">
        <h2 className="text-base font-bold mb-4">Delivery Progress</h2>
        <OrderStatusTimeline
          currentStatus={order.status}
          timeline={order.timeline}
        />
      </div>

      {/* Printable Invoice */}
      <InvoicePrint order={order} />
    </div>
  );
}

export default function CustomerOrderDetailPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="h-96 rounded-2xl bg-default-200 animate-pulse" />
      }
    >
      <OrderDetailContent params={params} />
    </Suspense>
  );
}
