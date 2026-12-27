"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import { Button, Input } from "@heroui/react";
import { MapPin, Plus, Trash2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import {
  getCustomerAccountSnapshotAction,
  saveCustomerAddressAction,
  deleteCustomerAddressAction,
} from "@/actions/account.actions";

const emptySubscribe = () => () => {};

export default function CustomerAddressesPage() {
  const { user } = useAuth();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [addresses, setAddresses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    label: "Home",
    fullName: "",
    phone: "",
    street: "",
    city: "",
    deliveryZone: "INSIDE_DHAKA",
    isDefault: false,
  });

  const refreshAddresses = async () => {
    if (!user?.id) return;
    const res = await getCustomerAccountSnapshotAction(user.id);
    setAddresses(res.addresses);
  };

  useEffect(() => {
    if (!user?.id) return;
    let ignore = false;

    getCustomerAccountSnapshotAction(user.id).then((res) => {
      if (!ignore) {
        setAddresses(res.addresses);
      }
    });

    return () => {
      ignore = true;
    };
  }, [user?.id]);

  const reloadAddresses = async () => {
    if (!user?.id) return;
    const res = await getCustomerAccountSnapshotAction(user.id);
    setAddresses(res.addresses);
  };
  if (!mounted) {
    return <div className="h-72 rounded-2xl bg-default-200 animate-pulse" />;
  }

  const handleAdd = async (e) => {
    e.preventDefault();
    setSaving(true);
    await saveCustomerAddressAction(user.id, form);
    setSaving(false);
    setShowForm(false);
    setForm({
      label: "Home",
      fullName: "",
      phone: "",
      street: "",
      city: "",
      deliveryZone: "INSIDE_DHAKA",
      isDefault: false,
    });
    refreshAddresses();
  };

  const handleDelete = async (id) => {
    await deleteCustomerAddressAction(user.id, id);
    refreshAddresses();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Address Book</h1>
          <p className="text-sm text-default-500 mt-1">
            Save shipping addresses for faster one-click checkout
          </p>
        </div>
        <Button
          size="sm"
          variant="primary"
          onPress={() => setShowForm((s) => !s)}
        >
          <Plus className="h-4 w-4" />
          <span>Add Address</span>
        </Button>
      </div>

      {showForm && (
        <form
          onSubmit={handleAdd}
          className="rounded-2xl border border-divider bg-content1 p-6 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input
              placeholder="Label (Home / Office)"
              value={form.label}
              onChange={(e) => setForm({ ...form, label: e.target.value })}
              required
            />
            <Input
              placeholder="Recipient Name"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              required
            />
            <Input
              placeholder="Phone (017XXXXXXXX)"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              required
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input
              placeholder="Street / House Address"
              value={form.street}
              onChange={(e) => setForm({ ...form, street: e.target.value })}
              required
            />
            <Input
              placeholder="City / District"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              required
            />
            <select
              value={form.deliveryZone}
              onChange={(e) =>
                setForm({ ...form, deliveryZone: e.target.value })
              }
              className="rounded-xl border border-divider bg-background px-3 py-2 text-sm outline-none"
            >
              <option value="INSIDE_DHAKA">Metro Delivery ($2)</option>
              <option value="OUTSIDE_DHAKA">
                Nationwide / International ($5)
              </option>
            </select>
          </div>
          <label className="flex items-center gap-2 text-xs cursor-pointer">
            <input
              type="checkbox"
              checked={form.isDefault}
              onChange={(e) =>
                setForm({ ...form, isDefault: e.target.checked })
              }
              className="accent-primary"
            />
            <span>Set as default shipping address</span>
          </label>
          <Button type="submit" size="sm" variant="primary" isDisabled={saving}>
            {saving ? "Saving..." : "Save Address"}
          </Button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {addresses.map((addr) => (
          <div
            key={addr.id}
            className="rounded-2xl border border-divider bg-content1 p-5 flex items-start justify-between gap-4"
          >
            <div className="space-y-1 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="font-bold">{addr.label}</span>
                {addr.isDefault && (
                  <span className="badge badge-primary badge-xs">Default</span>
                )}
              </div>
              <p className="font-medium pt-1">{addr.fullName}</p>
              <p className="text-default-500 text-xs">{addr.phone}</p>
              <p className="text-default-600 text-xs">
                {addr.street}, {addr.city}
              </p>
            </div>
            <Button
              isIconOnly
              size="sm"
              variant="ghost"
              aria-label="Delete address"
              onPress={() => handleDelete(addr.id)}
              className="text-danger"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
