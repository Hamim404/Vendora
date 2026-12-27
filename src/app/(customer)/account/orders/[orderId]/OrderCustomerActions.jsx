"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input } from "@heroui/react";
import { useAuth } from "@/context/AuthContext";
import {
  cancelCustomerOrderAction,
  requestOrderRefundAction,
} from "@/actions/account.actions";

export function OrderCustomerActions({ order }) {
  const { user } = useAuth();
  const router = useRouter();
  const [reason, setReason] = useState("");
  const [showRefundForm, setShowRefundForm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  const canCancel = ["Pending", "Confirmed", "Processing"].includes(
    order.status,
  );
  const canRefund = order.status === "Delivered";

  const handleCancel = async () => {
    setBusy(true);
    const res = await cancelCustomerOrderAction(
      user?.id || order.customerId,
      order.id,
    );
    setBusy(false);
    if (!res.success) setMsg(res.message);
    else router.refresh();
  };

  const handleRefund = async (e) => {
    e.preventDefault();
    if (!reason.trim()) return;
    setBusy(true);
    const res = await requestOrderRefundAction(
      user?.id || order.customerId,
      order.id,
      reason,
    );
    setBusy(false);
    if (!res.success) setMsg(res.message);
    else {
      setShowRefundForm(false);
      router.refresh();
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        {canCancel && (
          <Button
            size="sm"
            variant="secondary"
            isDisabled={busy}
            onPress={handleCancel}
            className="text-danger"
          >
            Cancel Order
          </Button>
        )}
        {canRefund && (
          <Button
            size="sm"
            variant="secondary"
            onPress={() => setShowRefundForm((v) => !v)}
          >
            Request Refund
          </Button>
        )}
      </div>

      {showRefundForm && (
        <form onSubmit={handleRefund} className="flex gap-2 pt-1">
          <Input
            placeholder="Reason for refund (within 7 days)..."
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            required
          />
          <Button type="submit" size="sm" variant="primary" isDisabled={busy}>
            Submit
          </Button>
        </form>
      )}

      {msg && <p className="text-xs text-danger">{msg}</p>}
    </div>
  );
}
