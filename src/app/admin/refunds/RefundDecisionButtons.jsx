"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@heroui/react";
import { resolveRefundRequestAction } from "@/actions/admin.actions";

export function RefundDecisionButtons({ refund }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  if (refund.status !== "Pending") {
    return <span className="text-xs text-default-400">{refund.status}</span>;
  }

  const handleDecision = async (decision) => {
    setBusy(true);
    await resolveRefundRequestAction(refund.id, decision);
    setBusy(false);
    router.refresh();
  };

  return (
    <div className="flex justify-end gap-2">
      <Button
        size="sm"
        variant="primary"
        isDisabled={busy}
        onPress={() => handleDecision("approve")}
      >
        Approve Refund
      </Button>
      <Button
        size="sm"
        variant="secondary"
        isDisabled={busy}
        className="text-danger"
        onPress={() => handleDecision("reject")}
      >
        Reject
      </Button>
    </div>
  );
}
