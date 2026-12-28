"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { adminUpdateOrderStatusAction } from "@/actions/admin.actions";

const STATUSES = [
  "Pending",
  "Confirmed",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

export function AdminOrderStatusSelect({ orderId, currentStatus }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  const handleChange = async (e) => {
    const nextStatus = e.target.value;
    setBusy(true);
    await adminUpdateOrderStatusAction(orderId, nextStatus);
    setBusy(false);
    router.refresh();
  };

  return (
    <select
      disabled={busy}
      value={currentStatus}
      onChange={handleChange}
      className="rounded-xl border border-divider bg-background px-2.5 py-1 text-xs font-medium outline-none focus:border-primary"
    >
      {STATUSES.map((st) => (
        <option key={st} value={st}>
          {st}
        </option>
      ))}
    </select>
  );
}
