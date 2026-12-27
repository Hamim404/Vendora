"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input } from "@heroui/react";
import { Plus } from "lucide-react";
import {
  createCouponAction,
  toggleCouponActiveAction,
} from "@/actions/admin.actions";
import { formatCurrency } from "@/lib/format";

export function CouponManagerClient({ coupons }) {
  const router = useRouter();
  const [form, setForm] = useState({
    code: "",
    type: "percentage",
    value: "15",
    minOrderAmount: "30",
    maxDiscount: "20",
    expiresAt: "2027-12-31",
  });
  const [busy, setBusy] = useState(false);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.code.trim()) return;
    setBusy(true);
    await createCouponAction(form);
    setBusy(false);
    setForm({ ...form, code: "" });
    router.refresh();
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleCreate}
        className="rounded-2xl border border-divider bg-content1 p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3"
      >
        <Input
          required
          placeholder="Code (e.g. SAVE15)"
          value={form.code}
          onChange={(e) => setForm({ ...form, code: e.target.value })}
          className="uppercase"
        />
        <select
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
          className="rounded-xl border border-divider bg-background px-3 py-2 text-sm outline-none"
        >
          <option value="percentage">Percentage (%)</option>
          <option value="fixed">Fixed ($)</option>
        </select>
        <Input
          type="number"
          min="1"
          placeholder="Value"
          value={form.value}
          onChange={(e) => setForm({ ...form, value: e.target.value })}
        />
        <Input
          type="number"
          min="0"
          placeholder="Min Order ($)"
          value={form.minOrderAmount}
          onChange={(e) => setForm({ ...form, minOrderAmount: e.target.value })}
        />
        <Input
          type="date"
          value={form.expiresAt}
          onChange={(e) => setForm({ ...form, expiresAt: e.target.value })}
        />
        <Button type="submit" variant="primary" isDisabled={busy}>
          <Plus className="h-4 w-4" />
          <span>Create</span>
        </Button>
      </form>

      <div className="rounded-2xl border border-divider bg-content1 overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="border-b border-divider text-xs uppercase text-default-500 bg-background/50">
            <tr>
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3">Discount</th>
              <th className="px-4 py-3">Min Spend</th>
              <th className="px-4 py-3">Used</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-divider">
            {coupons.map((c) => (
              <tr key={c.id}>
                <td className="px-4 py-3 font-mono font-bold">{c.code}</td>
                <td className="px-4 py-3">
                  {c.type === "percentage"
                    ? `${c.value}%`
                    : formatCurrency(c.value)}
                </td>
                <td className="px-4 py-3 text-xs">
                  {formatCurrency(c.minOrderAmount)}
                </td>
                <td className="px-4 py-3 text-xs">
                  {c.usedCount} / {c.usageLimit}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`badge badge-sm text-white ${
                      c.isActive ? "badge-success" : "badge-neutral"
                    }`}
                  >
                    {c.isActive ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <Button
                    size="sm"
                    variant="secondary"
                    onPress={async () => {
                      await toggleCouponActiveAction(c.id);
                      router.refresh();
                    }}
                  >
                    {c.isActive ? "Disable" : "Enable"}
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
