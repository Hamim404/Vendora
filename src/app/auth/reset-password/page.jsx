"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input } from "@heroui/react";
import { Lock } from "lucide-react";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    router.push("/auth/login");
  };

  return (
    <div className="rounded-2xl border border-divider bg-content1 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="space-y-1 text-center">
        <h1 className="text-2xl font-bold tracking-tight">Choose New Password</h1>
        <p className="text-sm text-default-500">Enter a strong new password for your account</p>
      </div>

      {error && <p className="text-xs text-danger text-center">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative flex items-center">
          <Lock className="h-4 w-4 text-default-400 absolute left-3 pointer-events-none" />
          <Input
            type="password"
            required
            placeholder="New password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="pl-9 w-full"
          />
        </div>
        <div className="relative flex items-center">
          <Lock className="h-4 w-4 text-default-400 absolute left-3 pointer-events-none" />
          <Input
            type="password"
            required
            placeholder="Confirm new password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className="pl-9 w-full"
          />
        </div>
        <Button type="submit" variant="primary" className="w-full">
          Update Password
        </Button>
      </form>
    </div>
  );
}