"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { Button, Input } from "@heroui/react";
import { Store, CheckCircle2, Clock } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import {
  getCustomerAccountSnapshotAction,
  submitVendorApplicationAction,
} from "@/actions/account.actions";

const emptySubscribe = () => () => {};

export default function BecomeSellerPage() {
  const { user, hasRole } = useAuth();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [existingApp, setExistingApp] = useState(null);
  const [shopName, setShopName] = useState("");
  const [location, setLocation] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user?.id) return;
    getCustomerAccountSnapshotAction(user.id).then((res) =>
      setExistingApp(res.vendorApplication),
    );
  }, [user?.id]);

  if (!mounted) {
    return <div className="h-72 rounded-2xl bg-default-200 animate-pulse" />;
  }

  if (hasRole("vendor")) {
    return (
      <div className="max-w-xl rounded-2xl border border-success/40 bg-success/10 p-8 space-y-4">
        <CheckCircle2 className="h-9 w-9 text-success" />
        <h1 className="text-xl font-bold">
          You Are Already an Approved Seller!
        </h1>
        <p className="text-sm text-default-600">
          Your seller account is active. Open your Vendor Dashboard to list
          products and fulfill orders.
        </p>
        <Link href="/vendor/dashboard">
          <Button variant="primary">Go to Vendor Dashboard</Button>
        </Link>
      </div>
    );
  }

  if (existingApp) {
    return (
      <div className="max-w-xl rounded-2xl border border-warning/40 bg-warning/10 p-8 space-y-3">
        <Clock className="h-9 w-9 text-warning" />
        <h1 className="text-xl font-bold">Application Under Review</h1>
        <p className="text-sm text-default-600">
          Your application for{" "}
          <span className="font-semibold">{existingApp.shopName}</span> is
          currently{" "}
          <span className="badge badge-warning badge-sm">
            {existingApp.status}
          </span>
          . An admin will review it shortly.
        </p>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    const res = await submitVendorApplicationAction(user.id, {
      applicantName: user.name,
      applicantEmail: user.email,
      shopName,
      location,
      contactPhone,
      description,
    });
    setSubmitting(false);

    if (!res.success) {
      setError(res.message);
      return;
    }

    const snap = await getCustomerAccountSnapshotAction(user.id);
    setExistingApp(snap.vendorApplication);
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Become a Seller on Vendora
        </h1>
        <p className="text-sm text-default-500 mt-1">
          Submit your shop details for admin approval and start selling to
          thousands of buyers
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-divider bg-content1 p-6 space-y-4"
      >
        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">
            Shop Name
          </label>
          <Input
            required
            placeholder="e.g. Narsingdi Artisan Crafts"
            value={shopName}
            onChange={(e) => setShopName(e.target.value)}
            className="w-full"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-default-600">
              Business Location
            </label>
            <Input
              required
              placeholder="e.g. Dhaka / Narsingdi"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-default-600">
              Business Phone
            </label>
            <Input
              required
              placeholder="017XXXXXXXX"
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
              className="w-full"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">
            Shop Description
          </label>
          <textarea
            rows={4}
            required
            placeholder="Tell customers and admins about the products you sell..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-xl border border-divider bg-background p-3 text-sm outline-none focus:border-primary"
          />
        </div>

        {error && <p className="text-xs text-danger">{error}</p>}

        <Button type="submit" variant="primary" isDisabled={submitting}>
          <Store className="h-4 w-4" />
          <span>
            {submitting
              ? "Submitting Application..."
              : "Submit Seller Application"}
          </span>
        </Button>
      </form>
    </div>
  );
}
