"use client";

import { useState } from "react";
import { Button, Input } from "@heroui/react";
import { Lock, CheckCircle2, AlertCircle } from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function CustomerSecurityPage() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaved(false);

    if (newPassword !== confirmPassword) {
      setError("New passwords do not match.");
      return;
    }

    setSaving(true);
    const { error: changeErr } = await authClient.changePassword({
      currentPassword,
      newPassword,
      revokeOtherSessions: false,
    });
    setSaving(false);

    if (changeErr) {
      setError(changeErr.message || "Could not change password.");
      return;
    }

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Security & Password
        </h1>
        <p className="text-sm text-default-500 mt-1">
          Update your Better Auth account password
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-divider bg-content1 p-6 space-y-4"
      >
        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">
            Current Password
          </label>
          <Input
            type="password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">
            New Password (min 8 chars)
          </label>
          <Input
            type="password"
            minLength={8}
            required
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">
            Confirm New Password
          </label>
          <Input
            type="password"
            minLength={8}
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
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
            <span>Password updated successfully!</span>
          </p>
        )}

        <Button type="submit" variant="primary" isDisabled={saving}>
          <Lock className="h-4 w-4" />
          <span>{saving ? "Updating..." : "Update Password"}</span>
        </Button>
      </form>
    </div>
  );
}
