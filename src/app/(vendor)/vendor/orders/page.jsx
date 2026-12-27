import Link from "next/link";
import { Button } from "@heroui/react";
import { Eye, ClipboardList } from "lucide-react";
import { getVendorDashboardSnapshot } from "@/services/vendor";
import { formatCurrency, formatDate } from "@/lib/format";

export const metadata = { title: "Vendor Orders" };

export default async function VendorOrdersPage() {
  const { subOrders } = await getVendorDashboardSnapshot("v-1");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Store Orders ({subOrders.length})
        </h1>
        <p className="text-sm text-default-500 mt-1">
          View customer shipping details and update fulfillment status for your
          items
        </p>
      </div>

      {subOrders.length === 0 ? (
        <div className="rounded-2xl border border-divider bg-content1 p-12 text-center space-y-2">
          <ClipboardList className="h-10 w-10 text-default-400 mx-auto" />
          <p className="font-semibold">No orders received yet</p>
        </div>
      ) : (
        <div className="rounded-2xl border border-divider bg-content1 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-divider text-xs uppercase text-default-500 bg-background/50">
              <tr>
                <th className="px-4 py-3">Order ID</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Items</th>
                <th className="px-4 py-3">Your Total</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-divider">
              {subOrders.map((order) => (
                <tr key={order.id} className="hover:bg-default-100/40">
                  <td className="px-4 py-3 font-mono font-bold text-xs">
                    {order.id}
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium">{order.customerName}</p>
                    <p className="text-xs text-default-400">
                      {order.shippingAddress?.city}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-xs text-default-500">
                    {formatDate(order.createdAt)}
                  </td>
                  <td className="px-4 py-3 text-xs">
                    {order.items.length} item(s)
                  </td>
                  <td className="px-4 py-3 font-bold">
                    {formatCurrency(order.grossTotal)}
                  </td>
                  <td className="px-4 py-3">
                    <span className="badge badge-primary badge-sm">
                      {order.subOrderStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link href={`/vendor/orders/${order.id}`}>
                      <Button size="sm" variant="secondary">
                        <Eye className="h-3.5 w-3.5" />
                        <span>Manage</span>
                      </Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
