import Link from "next/link";
import { Button } from "@heroui/react";
import { Box, ClipboardList, DollarSign, Percent, Plus } from "lucide-react";
import { getVendorDashboardSnapshot } from "@/services/vendor";
import { formatCurrency, formatDate } from "@/lib/format";
import { SalesChart } from "@/components/dashboard/SalesChart";

export const metadata = { title: "Vendor Dashboard" };

export default async function VendorDashboardPage() {
  const data = await getVendorDashboardSnapshot("v-1");
  const { vendor, kpis, subOrders, monthlySales } = data;

  const statCards = [
    {
      label: "Total Products",
      value: kpis.totalProducts,
      icon: Box,
      color: "text-primary bg-primary/10",
    },
    {
      label: "Pending Orders",
      value: kpis.pendingOrders,
      icon: ClipboardList,
      color: "text-warning bg-warning/10",
    },
    {
      label: "Gross Sales",
      value: formatCurrency(kpis.grossSales),
      icon: DollarSign,
      color: "text-success bg-success/10",
    },
    {
      label: `Net Earnings (${100 - kpis.commissionRate}%)`,
      value: formatCurrency(kpis.netEarnings),
      icon: Percent,
      color: "text-secondary bg-secondary/10",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{vendor.name}</h1>
          <p className="text-sm text-default-500 mt-1">
            Monitor store performance, fulfill orders, and manage catalog
          </p>
        </div>
        <Link href="/vendor/products/new">
          <Button variant="primary" size="sm">
            <Plus className="h-4 w-4" />
            <span>Add New Product</span>
          </Button>
        </Link>
      </div>
      {/* Low-Stock Alerts (stock <= 5) */}
      {data.products.filter((p) => p.status !== "archived" && p.stock <= 5)
        .length > 0 && (
        <div className="rounded-2xl border border-warning/40 bg-warning/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs sm:text-sm font-medium">
            ⚠️ Low-stock alert:{" "}
            <span className="font-bold">
              {
                data.products.filter(
                  (p) => p.status !== "archived" && p.stock <= 5,
                ).length
              }{" "}
              product(s)
            </span>{" "}
            have 5 or fewer units left.
          </p>
          <Link href="/vendor/products">
            <Button size="sm" variant="secondary">
              Restock Now
            </Button>
          </Link>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-divider bg-content1 p-5 flex items-center justify-between"
            >
              <div>
                <p className="text-xs text-default-500">{stat.label}</p>
                <p className="text-2xl font-bold mt-1">{stat.value}</p>
              </div>
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}
              >
                <Icon className="h-5 w-5" />
              </span>
            </div>
          );
        })}
      </div>

      {/* Sales Chart & Recent Sub-Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3">
          <SalesChart data={monthlySales} />
        </div>

        <div className="lg:col-span-2 rounded-2xl border border-divider bg-content1 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-base">Recent Orders</h2>
            <Link
              href="/vendor/orders"
              className="text-xs text-primary hover:underline"
            >
              View All
            </Link>
          </div>

          {subOrders.length === 0 ? (
            <p className="text-sm text-default-500 py-6 text-center">
              No orders yet.
            </p>
          ) : (
            <div className="space-y-3">
              {subOrders.slice(0, 5).map((order) => (
                <Link
                  key={order.id}
                  href={`/vendor/orders/${order.id}`}
                  className="flex items-center justify-between rounded-xl border border-divider/70 bg-background p-3 hover:border-primary transition-colors"
                >
                  <div>
                    <p className="font-mono font-bold text-xs">{order.id}</p>
                    <p className="text-[11px] text-default-500 mt-0.5">
                      {order.customerName} • {formatDate(order.createdAt)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-xs">
                      {formatCurrency(order.grossTotal)}
                    </p>
                    <span className="badge badge-primary badge-xs mt-1">
                      {order.subOrderStatus}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
