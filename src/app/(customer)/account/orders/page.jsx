"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import { Package, Eye } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { formatCurrency, formatDate } from "@/lib/format";
import { getCustomerAccountSnapshotAction } from "@/actions/account.actions";

const emptySubscribe = () => () => {};

export default function CustomerOrdersPage() {
  const { user } = useAuth();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [orders, setOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) return;
    getCustomerAccountSnapshotAction(user.id).then((res) => {
      setOrders(res.orders);
      setLoading(false);
    });
  }, [user?.id]);

  if (!mounted || loading) {
    return <div className="h-80 rounded-2xl bg-default-200 animate-pulse" />;
  }

  const filtered =
    statusFilter === "ALL"
      ? orders
      : orders.filter((o) => o.status === statusFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">My Orders</h1>
          <p className="text-sm text-default-500 mt-1">
            Track delivery status, download invoices, or request refunds
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            "ALL",
            "Pending",
            "Confirmed",
            "Shipped",
            "Delivered",
            "Cancelled",
          ].map((st) => (
            <Button
              key={st}
              size="sm"
              variant={statusFilter === st ? "primary" : "secondary"}
              onPress={() => setStatusFilter(st)}
            >
              {st}
            </Button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-divider bg-content1 p-12 text-center space-y-3">
          <Package className="h-10 w-10 text-default-400 mx-auto" />
          <p className="font-semibold">No orders found</p>
          <Link href="/shop">
            <Button size="sm" variant="primary">
              Start Shopping
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((order) => (
            <div
              key={order.id}
              className="rounded-2xl border border-divider bg-content1 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono font-bold text-sm">
                    {order.id}
                  </span>
                  <span className="badge badge-primary badge-sm">
                    {order.status}
                  </span>
                </div>
                <p className="text-xs text-default-500">
                  Placed on {formatDate(order.createdAt)} • {order.items.length}{" "}
                  item(s) • {order.paymentMethod}
                </p>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4">
                <span className="font-bold text-base">
                  {formatCurrency(order.total)}
                </span>
                <Link href={`/account/orders/${order.id}`}>
                  <Button size="sm" variant="secondary">
                    <Eye className="h-3.5 w-3.5" />
                    <span>Details</span>
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
