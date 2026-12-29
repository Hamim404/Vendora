"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input } from "@heroui/react";
import { Store, CheckCircle2, AlertCircle } from "lucide-react";
import { updateVendorShopSettingsAction } from "@/actions/account.actions";

export function VendorSettingsForm({ vendor }) {
  const router = useRouter();
  const [name, setName] = useState(vendor?.name || "");
  const [location, setLocation] = useState(vendor?.location || "");
  const [contactPhone, setContactPhone] = useState(vendor?.contactPhone || "");
  const [description, setDescription] = useState(vendor?.description || "");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const handleSave = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    const res = await updateVendorShopSettingsAction({
      name,
      location,
      contactPhone,
      description,
    });
    setSaving(false);

    if (!res.success) {
      setError(res.message || "Failed to update shop.");
      return;
    }

    setSaved(true);
    router.refresh();
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <form
      onSubmit={handleSave}
      className="rounded-2xl border border-divider bg-content1 p-6 space-y-4"
    >
      <div className="space-y-1">
        <label className="text-xs font-medium text-default-600">
          Storefront Name
        </label>
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">
            Location
          </label>
          <Input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">
            Support Phone
          </label>
          <Input
            value={contactPhone}
            onChange={(e) => setContactPhone(e.target.value)}
            className="w-full"
          />
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-xs font-medium text-default-600">
          Store Bio
        </label>
        <textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full rounded-xl border border-divider bg-background p-3 text-sm outline-none focus:border-primary"
        />
      </div>

      {error && (
        <p className="flex items-center gap-1.5 text-xs font-medium text-danger">
          <AlertCircle className="h-4 w-4" />
          <span>{error}</span>
        </p>
      )}

      {saved && (
        <p className="flex items-center gap-1.5 text-xs font-medium text-success">
          <CheckCircle2 className="h-4 w-4" />
          <span>Storefront settings saved to MongoDB!</span>
        </p>
      )}

      <Button type="submit" variant="primary" isDisabled={saving}>
        <Store className="h-4 w-4" />
        <span>{saving ? "Saving..." : "Save Shop Profile"}</span>
      </Button>
    </form>
  );
}
