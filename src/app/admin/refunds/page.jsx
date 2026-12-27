import { getAdminSnapshot } from "@/services/admin";
import { formatCurrency, formatDate } from "@/lib/format";
import { RefundDecisionButtons } from "./RefundDecisionButtons";

export const metadata = { title: "Refund Requests" };

export default async function AdminRefundsPage() {
  const { refundRequests } = await getAdminSnapshot();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Refund Requests ({refundRequests.length})
        </h1>
        <p className="text-sm text-default-500 mt-1">
          Review 7-day return & refund claims submitted by buyers
        </p>
      </div>

      {refundRequests.length === 0 ? (
        <div className="rounded-2xl border border-divider bg-content1 p-12 text-center text-sm text-default-500">
          No refund requests in the queue.
        </div>
      ) : (
        <div className="space-y-4">
          {refundRequests.map((req) => (
            <div
              key={req.id}
              className="rounded-2xl border border-divider bg-content1 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-sm">
                    {req.orderId}
                  </span>
                  <span className="badge badge-warning badge-sm">
                    {req.status}
                  </span>
                </div>
                <p className="text-xs text-default-500">
                  Customer: {req.customerName} • Amount:{" "}
                  {formatCurrency(req.amount)} • {formatDate(req.createdAt)}
                </p>
                <p className="text-sm text-default-600 pt-1">
                  Reason: {req.reason}
                </p>
              </div>
              <RefundDecisionButtons refund={req} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
