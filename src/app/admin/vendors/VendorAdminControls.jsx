"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input } from "@heroui/react";
import {
  reviewVendorApplicationAction,
  updateVendorStatusAndCommissionAction,
} from "@/actions/admin.actions";

export function ApplicationDecisionButtons({ appId }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  const decide = async (decision) => {
    setBusy(true);
    await reviewVendorApplicationAction(appId, decision);
    setBusy(false);
    router.refresh();
  };

  return (
    <div className="flex gap-2">
      <Button
        size="sm"
        variant="primary"
        isDisabled={busy}
        onPress={() => decide("approve")}
      >
        Approve
      </Button>
      <Button
        size="sm"
        variant="secondary"
        isDisabled={busy}
        className="text-danger"
        onPress={() => decide("reject")}
      >
        Reject
      </Button>
    </div>
  );
}

export function VendorPolicyRowForm({ vendor }) {
  const router = useRouter();
  const [status, setStatus] = useState(vendor.status);
  const [commission, setCommission] = useState(String(vendor.commissionRate));
  const [busy, setBusy] = useState(false);

  const handleSave = async () => {
    setBusy(true);
    await updateVendorStatusAndCommissionAction(vendor.id, status, commission);
    setBusy(false);
    router.refresh();
  };

  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      <Input
        type="number"
        min="0"
        max="50"
        aria-label="Commission %"
        value={commission}
        onChange={(e) => setCommission(e.target.value)}
        className="w-20 text-xs"
      />
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="rounded-xl border border-divider bg-background px-2.5 py-1.5 text-xs outline-none"
      >
        <option value="approved">Approved</option>
        <option value="suspended">Suspended</option>
      </select>
      <Button
        size="sm"
        variant="primary"
        isDisabled={busy}
        onPress={handleSave}
      >
        Save
      </Button>
    </div>
  );
}
