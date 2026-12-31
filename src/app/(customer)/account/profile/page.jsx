"use client";

import { useState } from "react";
import { Button, Input } from "@heroui/react";
import { User, CheckCircle2, AlertCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { updateCustomerProfileAction } from "@/actions/account.actions";

function ProfileForm({ user, refetchSession }) {
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const handleSave = async (e) => {
    e.preventDefault();
    setError("");
    setSaved(false);
    setSaving(true);

    const res = await updateCustomerProfileAction({ name, phone });
    setSaving(false);

    if (!res.success) {
      setError(res.message || "Could not update profile.");
      return;
    }

    await refetchSession();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <form
      onSubmit={handleSave}
      className="rounded-2xl border border-divider bg-content1 p-6 space-y-4"
    >
      <div className="space-y-1">
        <label className="text-xs font-medium text-default-600">
          Full Name
        </label>
        <Input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full"
        />
      </div>

      <div className="space-y-1">
        <label className="text-xs font-medium text-default-600">
          Email Address
        </label>
        <Input
          value={user?.email || ""}
          disabled
          readOnly
          className="w-full opacity-75"
        />
      </div>

      <div className="space-y-1">
        <label className="text-xs font-medium text-default-600">
          Phone Number
        </label>
        <Input
          placeholder="+880 17XX-XXXXXX"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full"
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
          <span>Profile updated in MongoDB!</span>
        </p>
      )}

      <Button type="submit" variant="primary" isDisabled={saving}>
        <User className="h-4 w-4" />
        <span>{saving ? "Saving..." : "Save Changes"}</span>
      </Button>
    </form>
  );
}

export default function CustomerProfilePage() {
  const { user, isLoading, refetchSession } = useAuth();

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">My Profile</h1>
        <p className="text-sm text-default-500 mt-1">
          Update your personal contact details
        </p>
      </div>

      {isLoading ? (
        <div className="h-64 rounded-2xl bg-default-200 animate-pulse" />
      ) : (
        <ProfileForm
          key={user?.id || "guest"}
          user={user}
          refetchSession={refetchSession}
        />
      )}
    </div>
  );
}
