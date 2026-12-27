"use client";

import { useState } from "react";
import { Button, Input } from "@heroui/react";
import { Store, CheckCircle2 } from "lucide-react";

export default function VendorSettingsPage() {
  const [name, setName] = useState("Dhaka Tech Hub");
  const [location, setLocation] = useState("Elephant Road, Dhaka");
  const [phone, setPhone] = useState("01812000002");
  const [description, setDescription] = useState(
    "Authorized gadgets, mechanical keyboards, and audio gear with official warranty.",
  );
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Shop Settings</h1>
        <p className="text-sm text-default-500 mt-1">
          Update your public storefront profile and support contact info
        </p>
      </div>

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
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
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

        {saved && (
          <p className="flex items-center gap-1.5 text-xs font-medium text-success">
            <CheckCircle2 className="h-4 w-4" />
            <span>Storefront settings saved!</span>
          </p>
        )}

        <Button type="submit" variant="primary">
          <Store className="h-4 w-4" />
          <span>Save Shop Profile</span>
        </Button>
      </form>
    </div>
  );
}
