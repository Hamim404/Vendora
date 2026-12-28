"use client";

import { useState, useEffect } from "react";
import { Button, Input } from "@heroui/react";
import { formatCurrency, formatDate } from "@/lib/format";
import {
  getVendorPayoutsAction,
  requestVendorPayoutAction,
} from "@/actions/product.actions";

export function PayoutHistoryClient({ maxAvailable }) {
  const [payouts, setPayouts] = useState([]);
  const [amount, setAmount] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let ignore = false;
    getVendorPayoutsAction().then((list) => {
      if (!ignore) setPayouts(list);
    });
    return () => {
      ignore = true;
    };
  }, []);

  const handleRequest = async (e) => {
    e.preventDefault();
    setBusy(true);
    const res = await requestVendorPayoutAction(
      Number(amount),
      "Stripe Connect / Bank",
    );
    setBusy(false);
    if (res.success && res.payout) {
      setPayouts((prev) => [res.payout, ...prev]);
      setAmount("");
    }
  };

  return (
    <div className="space-y-4 border-t border-divider pt-6">
      <h2 className="font-bold text-lg">Payout History & Withdrawals</h2>
      <form onSubmit={handleRequest} className="flex flex-wrap gap-3">
        <Input
          type="number"
          min="1"
          max={Math.max(1, maxAvailable)}
          step="0.01"
          required
          placeholder="Amount (USD $)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-48"
        />
        <Button
          type="submit"
          variant="primary"
          isDisabled={busy || maxAvailable <= 0}
        >
          {busy ? "Processing..." : "Request Payout"}
        </Button>
      </form>

      {payouts.length > 0 && (
        <div className="rounded-2xl border border-divider bg-content1 divide-y divide-divider">
          {payouts.map((p) => (
            <div
              key={p.id}
              className="p-4 flex items-center justify-between text-sm"
            >
              <div>
                <p className="font-bold">{formatCurrency(p.amount)}</p>
                <p className="text-xs text-default-500">
                  {p.method} • {formatDate(p.createdAt)}
                </p>
              </div>
              <span className="badge badge-success badge-sm text-white">
                {p.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
