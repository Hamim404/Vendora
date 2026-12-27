"use client";

import { useState } from "react";
import { Button, Input } from "@heroui/react";
import { Lock, CheckCircle2 } from "lucide-react";

export default function CustomerSecurityPage() {
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newPw.length < 6) {
      setStatus({
        type: "error",
        text: "New password must be at least 6 characters.",
      });
      return;
    }
    if (newPw !== confirmPw) {
      setStatus({ type: "error", text: "New passwords do not match." });
      return;
    }
    setCurrentPw("");
    setNewPw("");
    setConfirmPw("");
    setStatus({ type: "success", text: "Password updated successfully!" });
  };

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Security & Password
        </h1>
        <p className="text-sm text-default-500 mt-1">
          Update your password to keep your account protected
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
          <div className="relative flex items-center">
            <Lock className="h-4 w-4 text-default-400 absolute left-3 pointer-events-none" />
            <Input
              type="password"
              required
              value={currentPw}
              onChange={(e) => setCurrentPw(e.target.value)}
              className="pl-9 w-full"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">
            New Password
          </label>
          <div className="relative flex items-center">
            <Lock className="h-4 w-4 text-default-400 absolute left-3 pointer-events-none" />
            <Input
              type="password"
              required
              value={newPw}
              onChange={(e) => setNewPw(e.target.value)}
              className="pl-9 w-full"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">
            Confirm New Password
          </label>
          <div className="relative flex items-center">
            <Lock className="h-4 w-4 text-default-400 absolute left-3 pointer-events-none" />
            <Input
              type="password"
              required
              value={confirmPw}
              onChange={(e) => setConfirmPw(e.target.value)}
              className="pl-9 w-full"
            />
          </div>
        </div>

        {status && (
          <p
            className={`text-xs font-medium flex items-center gap-1.5 ${
              status.type === "error" ? "text-danger" : "text-success"
            }`}
          >
            {status.type === "success" && <CheckCircle2 className="h-4 w-4" />}
            <span>{status.text}</span>
          </p>
        )}

        <Button type="submit" variant="primary">
          Change Password
        </Button>
      </form>
    </div>
  );
}
