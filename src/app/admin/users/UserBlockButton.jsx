"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@heroui/react";
import { toggleUserBlockAction } from "@/actions/admin.actions";

export function UserBlockButton({ user }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  if ((user.roles || []).includes("admin")) {
    return <span className="text-xs text-default-400">Protected</span>;
  }

  const isBlocked = user.status === "blocked";

  return (
    <Button
      size="sm"
      variant={isBlocked ? "primary" : "secondary"}
      isDisabled={busy}
      className={isBlocked ? "" : "text-danger"}
      onPress={async () => {
        setBusy(true);
        await toggleUserBlockAction(user.email);
        setBusy(false);
        router.refresh();
      }}
    >
      {isBlocked ? "Unblock" : "Block"}
    </Button>
  );
}
