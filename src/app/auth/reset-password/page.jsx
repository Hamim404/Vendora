"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button, Input } from "@heroui/react";
import { Lock, AlertCircle, CheckCircle2 } from "lucide-react";
import { authClient } from "@/lib/auth-client";

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const handleReset = async (e) => {
    e.preventDefault();
    setError("");

    if (!token) {
      setError("Missing or invalid reset token in URL.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    const { error: resetErr } = await authClient.resetPassword({
      newPassword,
      token,
    });
    setSubmitting(false);

    if (resetErr) {
      setError(resetErr.message || "Reset link expired or invalid.");
      return;
    }

    setDone(true);
    setTimeout(() => router.push("/auth/login"), 1500);
  };

  return (
    <div className="rounded-2xl border border-divider bg-content1 p-6 sm:p-8 space-y-5 shadow-sm">
      <div className="space-y-1 text-center">
        <h1 className="text-2xl font-bold tracking-tight">Reset Password</h1>
        <p className="text-sm text-default-500">Choose a strong new password</p>
      </div>

      {error && (
        <div className="rounded-xl border border-danger/40 bg-danger/10 p-3 flex items-center gap-2 text-xs text-danger">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {done ? (
        <div className="rounded-xl border border-success/40 bg-success/10 p-4 flex items-center gap-2 text-xs text-success font-medium">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>Password reset! Redirecting to login...</span>
        </div>
      ) : (
        <form onSubmit={handleReset} className="space-y-4">
          <div className="relative flex items-center">
            <Lock className="h-4 w-4 text-default-400 absolute left-3 pointer-events-none" />
            <Input
              type="password"
              minLength={8}
              required
              placeholder="New password (min 8 chars)"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="pl-9 w-full"
            />
          </div>
          <div className="relative flex items-center">
            <Lock className="h-4 w-4 text-default-400 absolute left-3 pointer-events-none" />
            <Input
              type="password"
              minLength={8}
              required
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="pl-9 w-full"
            />
          </div>
          <Button
            type="submit"
            variant="primary"
            className="w-full"
            isDisabled={submitting}
          >
            {submitting ? "Updating..." : "Set New Password"}
          </Button>
        </form>
      )}

      <p className="text-center text-xs text-default-500">
        <Link
          href="/auth/login"
          className="text-primary font-semibold hover:underline"
        >
          Back to Sign In
        </Link>
      </p>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="h-72 rounded-2xl bg-default-200 animate-pulse" />
      }
    >
      <ResetPasswordForm />
    </Suspense>
  );
}
