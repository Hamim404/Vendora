import { Suspense } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import { CheckCircle2, Package, ShoppingBag } from "lucide-react";
import { getOrderById } from "@/services/orders";
import { formatCurrency } from "@/lib/format";

export const metadata = { title: "Order Confirmed" };

async function SuccessContent({ searchParams }) {
  const { orderId } = await searchParams;
  const order = orderId ? await getOrderById(orderId) : null;

  return (
    <div className="rounded-2xl border border-divider bg-content1 p-8 text-center space-y-6 shadow-sm">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/15 text-success">
        <CheckCircle2 className="h-9 w-9" />
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">
          Order Placed Successfully!
        </h1>
        <p className="text-sm text-default-500">
          Thank you for shopping with Vendora. Your order is now being prepared
          by the seller.
        </p>
      </div>

      {order && (
        <div className="rounded-xl border border-divider bg-background p-4 text-left space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-default-500">Order Reference:</span>
            <span className="font-mono font-bold">{order.id}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-default-500">Payment Method:</span>
            <span className="font-medium">{order.paymentMethod}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-default-500">Payment Status:</span>
            <span className="badge badge-success badge-sm text-white">
              {order.paymentStatus}
            </span>
          </div>
          <div className="flex justify-between border-t border-divider pt-2 font-bold">
            <span>Total Amount:</span>
            <span className="text-primary">{formatCurrency(order.total)}</span>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
        <Link href={order ? `/account/orders/${order.id}` : "/account/orders"}>
          <Button variant="primary">
            <Package className="h-4 w-4" />
            <span>Track My Order</span>
          </Button>
        </Link>
        <Link href="/shop">
          <Button variant="secondary">
            <ShoppingBag className="h-4 w-4" />
            <span>Continue Shopping</span>
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage({ searchParams }) {
  return (
    <div className="mx-auto max-w-xl px-4 py-16">
      <Suspense
        fallback={
          <div className="h-80 rounded-2xl bg-default-200 animate-pulse" />
        }
      >
        <SuccessContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
