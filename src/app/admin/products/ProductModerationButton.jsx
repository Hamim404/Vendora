"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@heroui/react";
import { toggleProductVisibilityAction } from "@/actions/admin.actions";

export function ProductModerationButton({ product }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const isPublished = product.status === "published";

  return (
    <Button
      size="sm"
      variant={isPublished ? "secondary" : "primary"}
      isDisabled={busy}
      onPress={async () => {
        setBusy(true);
        await toggleProductVisibilityAction(product.id);
        setBusy(false);
        router.refresh();
      }}
    >
      {isPublished ? "Unlist" : "Publish"}
    </Button>
  );
}
