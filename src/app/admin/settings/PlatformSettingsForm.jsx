"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input } from "@heroui/react";
import { CheckCircle2 } from "lucide-react";
import { updatePlatformSettingsAction } from "@/actions/admin.actions";

export function PlatformSettingsForm({ initialSettings }) {
  const router = useRouter();
  const [form, setForm] = useState(initialSettings);
  const [saved, setSaved] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    await updatePlatformSettingsAction(form);
    setSaved(true);
    router.refresh();
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <form
      onSubmit={handleSave}
      className="rounded-2xl border border-divider bg-content1 p-6 space-y-4 max-w-2xl"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">
            Platform Name
          </label>
          <Input
            value={form.siteName}
            onChange={(e) => setForm({ ...form, siteName: e.target.value })}
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">
            Support Email
          </label>
          <Input
            value={form.supportEmail}
            onChange={(e) => setForm({ ...form, supportEmail: e.target.value })}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">
            Metro Delivery ($)
          </label>
          <Input
            type="number"
            value={form.INSIDE_DHAKA}
            onChange={(e) => setForm({ ...form, INSIDE_DHAKA: e.target.value })}
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">
            Nationwide / Intl ($)
          </label>
          <Input
            type="number"
            value={form.OUTSIDE_DHAKA}
            onChange={(e) =>
              setForm({ ...form, OUTSIDE_DHAKA: e.target.value })
            }
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">
            Free Shipping Over ($)
          </label>
          <Input
            type="number"
            value={form.FREE_DELIVERY_THRESHOLD}
            onChange={(e) =>
              setForm({ ...form, FREE_DELIVERY_THRESHOLD: e.target.value })
            }
          />
        </div>
      </div>

      {saved && (
        <p className="flex items-center gap-1.5 text-xs font-medium text-success">
          <CheckCircle2 className="h-4 w-4" />
          <span>Platform settings updated!</span>
        </p>
      )}

      <Button type="submit" variant="primary">
        Save Platform Configuration
      </Button>
    </form>
  );
}
