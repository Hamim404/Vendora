import { DollarSign, Percent, Wallet } from "lucide-react";
import { getVendorDashboardSnapshot } from "@/services/vendor";
import { formatCurrency } from "@/lib/format";
import { PayoutHistoryClient } from "./PayoutHistoryClient";

export const metadata = { title: "Earnings & Payouts" };

export default async function VendorEarningsPage() {
  const { kpis } = await getVendorDashboardSnapshot("v-1");

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Earnings & Commission
        </h1>
        <p className="text-sm text-default-500 mt-1">
          Transparent breakdown of gross sales, platform commission, and net
          payout
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-2xl border border-divider bg-content1 p-6 space-y-2">
          <div className="flex items-center gap-2 text-xs text-default-500">
            <DollarSign className="h-4 w-4 text-primary" />
            <span>Total Gross Sales</span>
          </div>
          <p className="text-2xl font-bold">
            {formatCurrency(kpis.grossSales)}
          </p>
        </div>

        <div className="rounded-2xl border border-divider bg-content1 p-6 space-y-2">
          <div className="flex items-center gap-2 text-xs text-default-500">
            <Percent className="h-4 w-4 text-warning" />
            <span>Platform Fee ({kpis.commissionRate}%)</span>
          </div>
          <p className="text-2xl font-bold text-warning">
            -{formatCurrency(kpis.commissionAmount)}
          </p>
        </div>

        <div className="rounded-2xl border border-success/40 bg-success/10 p-6 space-y-2">
          <div className="flex items-center gap-2 text-xs text-success font-medium">
            <Wallet className="h-4 w-4" />
            <span>Net Seller Earnings</span>
          </div>
          <p className="text-2xl font-bold text-success">
            {formatCurrency(kpis.netEarnings)}
          </p>
        </div>
      </div>
      <PayoutHistoryClient maxAvailable={kpis.netEarnings} />
    </div>
  );
}
