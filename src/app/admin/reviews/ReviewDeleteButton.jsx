"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@heroui/react";
import { Trash2 } from "lucide-react";
import { deleteReviewByAdminAction } from "@/actions/admin.actions";

export function ReviewDeleteButton({ reviewId }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  return (
    <Button
      size="sm"
      variant="secondary"
      isDisabled={busy}
      className="text-danger"
      onPress={async () => {
        setBusy(true);
        await deleteReviewByAdminAction(reviewId);
        setBusy(false);
        router.refresh();
      }}
    >
      <Trash2 className="h-3.5 w-3.5" />
      <span>Remove</span>
    </Button>
  );
}
