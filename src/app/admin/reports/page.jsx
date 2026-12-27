import { getAdminSnapshot } from "@/services/admin";
import { formatCurrency } from "@/lib/format";
import { ExportCsvButton } from "./ExportCsvButton";

export const metadata = { title: "Sales Reports" };

export default async function AdminReportsPage() {
  const { orders, vendors, kpis } = await getAdminSnapshot();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Sales & Commission Reports
          </h1>
          <p className="text-sm text-default-500 mt-1">
            Export platform-wide transaction data in CSV format
          </p>
        </div>
        <ExportCsvButton orders={orders} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-divider bg-content1 p-5">
          <p className="text-xs text-default-500">Net GMV (USD)</p>
          <p className="text-2xl font-bold mt-1">
            {formatCurrency(kpis.totalRevenue)}
          </p>
        </div>
        <div className="rounded-2xl border border-divider bg-content1 p-5">
          <p className="text-xs text-default-500">Total Orders</p>
          <p className="text-2xl font-bold mt-1">{kpis.totalOrders}</p>
        </div>
        <div className="rounded-2xl border border-divider bg-content1 p-5">
          <p className="text-xs text-default-500">Active Shops</p>
          <p className="text-2xl font-bold mt-1">{vendors.length}</p>
        </div>
      </div>
    </div>
  );
}
