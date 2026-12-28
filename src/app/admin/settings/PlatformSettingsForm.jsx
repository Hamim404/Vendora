"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input } from "@heroui/react";
import { CheckCircle2 } from "lucide-react";
import {
  updatePlatformSettingsAction,
  updateTaxAndPoliciesAction,
} from "@/actions/admin.actions";

export function PlatformSettingsForm({ initialSettings }) {
  const router = useRouter();
  const [form, setForm] = useState(initialSettings || {});
  const [taxRate, setTaxRate] = useState(String(initialSettings?.taxRate ?? 0));
  const [policies, setPolicies] = useState({
    shipping: initialSettings?.policies?.shipping || "",
    "return-refund": initialSettings?.policies?.["return-refund"] || "",
    privacy: initialSettings?.policies?.privacy || "",
    terms: initialSettings?.policies?.terms || "",
  });
  const [saved, setSaved] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    await Promise.all([
      updatePlatformSettingsAction(form),
      updateTaxAndPoliciesAction(taxRate, policies),
    ]);
    setSaved(true);
    router.refresh();
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <form
      onSubmit={handleSave}
      className="rounded-2xl border border-divider bg-content1 p-6 space-y-6 max-w-3xl"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">
            Platform Name
          </label>
          <Input
            value={form.siteName || ""}
            onChange={(e) => setForm({ ...form, siteName: e.target.value })}
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">
            Support Email
          </label>
          <Input
            value={form.supportEmail || ""}
            onChange={(e) => setForm({ ...form, supportEmail: e.target.value })}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">
            Metro Delivery ($)
          </label>
          <Input
            type="number"
            value={form.INSIDE_DHAKA ?? 2}
            onChange={(e) => setForm({ ...form, INSIDE_DHAKA: e.target.value })}
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">
            Nationwide / Intl ($)
          </label>
          <Input
            type="number"
            value={form.OUTSIDE_DHAKA ?? 5}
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
            value={form.FREE_DELIVERY_THRESHOLD ?? 50}
            onChange={(e) =>
              setForm({ ...form, FREE_DELIVERY_THRESHOLD: e.target.value })
            }
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">
            Platform Tax (%)
          </label>
          <Input
            type="number"
            min="0"
            max="50"
            step="0.1"
            value={taxRate}
            onChange={(e) => setTaxRate(e.target.value)}
          />
        </div>
      </div>

      {/* Storefront Policy Editors */}
      <div className="border-t border-divider pt-5 space-y-4">
        <h2 className="font-bold text-base">Storefront Policies Editor</h2>
        {[
          { key: "shipping", label: "Shipping & Delivery Policy" },
          { key: "return-refund", label: "Return & Refund Policy" },
          { key: "privacy", label: "Privacy Policy" },
          { key: "terms", label: "Terms & Conditions" },
        ].map((item) => (
          <div key={item.key} className="space-y-1">
            <label className="text-xs font-medium text-default-600">
              {item.label}
            </label>
            <textarea
              rows={2}
              placeholder={`Custom ${item.label} text (leave blank for default)...`}
              value={policies[item.key]}
              onChange={(e) =>
                setPolicies({ ...policies, [item.key]: e.target.value })
              }
              className="w-full rounded-xl border border-divider bg-background p-2.5 text-xs outline-none focus:border-primary"
            />
          </div>
        ))}
      </div>

      {saved && (
        <p className="flex items-center gap-1.5 text-xs font-medium text-success">
          <CheckCircle2 className="h-4 w-4" />
          <span>Shipping, tax, and policy settings saved!</span>
        </p>
      )}

      <Button type="submit" variant="primary">
        Save All Settings
      </Button>
    </form>
  );
}
