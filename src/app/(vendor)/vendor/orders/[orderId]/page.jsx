import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin } from "lucide-react";
import { getVendorDashboardSnapshot } from "@/services/vendor";
import { formatCurrency } from "@/lib/format";
import { OrderStatusTimeline } from "@/components/orders/OrderStatusTimeline";
import { VendorOrderStatusControl } from "./VendorOrderStatusControl";

async function VendorOrderContent({ params }) {
  const { orderId } = await params;
  const { vendor, subOrders } = await getVendorDashboardSnapshot("v-1");
  const order = subOrders.find((o) => o.id === orderId);
  if (!order) notFound();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Link
          href="/vendor/orders"
          className="inline-flex items-center gap-1.5 text-sm text-default-500 hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Orders</span>
        </Link>

        <VendorOrderStatusControl
          vendorId={vendor.id}
          orderId={order.id}
          currentStatus={order.subOrderStatus}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Items & Timeline */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl border border-divider bg-content1 p-6 space-y-4">
            <h1 className="text-lg font-bold">Order {order.id} — Your Items</h1>
            <div className="divide-y divide-divider">
              {order.items.map((item, idx) => (
                <div
                  key={idx}
                  className="py-3 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-divider">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{item.name}</p>
                      <p className="text-xs text-default-500">
                        {formatCurrency(item.price)} × {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="font-bold text-sm">
                    {formatCurrency(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex justify-between border-t border-divider pt-3 font-bold">
              <span>Sub-Order Gross Total</span>
              <span className="text-primary">
                {formatCurrency(order.grossTotal)}
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-divider bg-content1 p-6">
            <h2 className="font-bold text-base mb-4">Fulfillment Timeline</h2>
            <OrderStatusTimeline
              currentStatus={order.subOrderStatus}
              timeline={order.timeline}
            />
          </div>
        </div>

        {/* Customer Shipping Info */}
        <div className="rounded-2xl border border-divider bg-content1 p-6 space-y-3 h-fit">
          <div className="flex items-center gap-2 font-bold text-base">
            <MapPin className="h-4 w-4 text-primary" />
            <span>Delivery Address</span>
          </div>
          <div className="text-sm space-y-1">
            <p className="font-semibold">{order.shippingAddress?.fullName}</p>
            <p className="text-default-500 text-xs">
              {order.shippingAddress?.phone}
            </p>
            <p className="text-default-600 text-xs pt-1">
              {order.shippingAddress?.street}, {order.shippingAddress?.city}
            </p>
            <p className="text-xs text-default-400 pt-2">
              Payment: {order.paymentMethod} ({order.paymentStatus})
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function VendorOrderDetailPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="h-96 rounded-2xl bg-default-200 animate-pulse" />
      }
    >
      <VendorOrderContent params={params} />
    </Suspense>
  );
}
