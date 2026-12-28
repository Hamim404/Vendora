import Link from "next/link";
import { Button } from "@heroui/react";
import { getAdminSnapshot } from "@/services/admin";
import { formatCurrency, formatDate } from "@/lib/format";
import { AdminOrderStatusSelect } from "./AdminOrderStatusSelect";

export const metadata = { title: "Platform Orders" };

export default async function AdminOrdersPage() {
  const { orders } = await getAdminSnapshot();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          All Orders ({orders.length})
        </h1>
        <p className="text-sm text-default-500 mt-1">
          Full visibility across customer orders, payment states, and delivery
          statuses
        </p>
      </div>

      <div className="rounded-2xl border border-divider bg-content1 overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="border-b border-divider text-xs uppercase text-default-500 bg-background/50">
            <tr>
              <th className="px-4 py-3">Order ID</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Payment</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Invoice</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-divider">
            {orders.map((o) => (
              <tr key={o.id}>
                <td className="px-4 py-3 font-mono font-bold text-xs">
                  {o.id}
                </td>
                <td className="px-4 py-3">
                  <p className="font-medium">{o.customerName}</p>
                  <p className="text-xs text-default-400">{o.customerEmail}</p>
                </td>
                <td className="px-4 py-3 text-xs text-default-500">
                  {formatDate(o.createdAt)}
                </td>
                <td className="px-4 py-3 text-xs">
                  {o.paymentMethod} • {o.paymentStatus}
                </td>
                <td className="px-4 py-3 font-bold">
                  {formatCurrency(o.total)}
                </td>
                <td className="px-4 py-3">
                  <AdminOrderStatusSelect
                    orderId={o.id}
                    currentStatus={o.status}
                  />
                </td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/account/orders/${o.id}`}>
                    <Button size="sm" variant="secondary">
                      View
                    </Button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
