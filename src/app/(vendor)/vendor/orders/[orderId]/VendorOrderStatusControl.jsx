"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@heroui/react";
import { updateVendorOrderStatusAction } from "@/actions/order.actions";

const ALLOWED_TRANSITIONS = ["Confirmed", "Processing", "Shipped", "Delivered"];

export function VendorOrderStatusControl({ vendorId, orderId, currentStatus }) {
  const router = useRouter();
  const [status, setStatus] = useState(currentStatus);
  const [saving, setSaving] = useState(false);

  const handleUpdate = async () => {
    setSaving(true);
    await updateVendorOrderStatusAction(vendorId, orderId, status);
    setSaving(false);
    router.refresh();
  };

  if (["Cancelled", "Refunded"].includes(currentStatus)) {
    return (
      <span className="badge badge-error text-white">
        Order {currentStatus}
      </span>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="rounded-xl border border-divider bg-background px-3 py-2 text-sm outline-none focus:border-primary"
      >
        {ALLOWED_TRANSITIONS.map((st) => (
          <option key={st} value={st}>
            {st}
          </option>
        ))}
      </select>
      <Button
        size="sm"
        variant="primary"
        isDisabled={saving || status === currentStatus}
        onPress={handleUpdate}
      >
        {saving ? "Updating..." : "Update Status"}
      </Button>
    </div>
  );
}
