"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, Input } from "@heroui/react";
import { Mail, CheckCircle2, AlertCircle } from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const { error: resetErr } = await authClient.forgetPassword({
      email: email.trim(),
      redirectTo: "/auth/reset-password",
    });

    setSubmitting(false);
    if (resetErr) {
      setError(resetErr.message || "Could not send reset link.");
      return;
    }
    setSent(true);
  };

  return (
    <div className="rounded-2xl border border-divider bg-content1 p-6 sm:p-8 space-y-5 shadow-sm">
      <div className="space-y-1 text-center">
        <h1 className="text-2xl font-bold tracking-tight">Forgot Password</h1>
        <p className="text-sm text-default-500">
          Enter your email to receive a password reset link
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-danger/40 bg-danger/10 p-3 flex items-center gap-2 text-xs text-danger">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {sent ? (
        <div className="rounded-xl border border-success/40 bg-success/10 p-4 flex items-center gap-2.5 text-xs text-success font-medium">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>
            Reset link generated! Check your email (or server terminal in dev
            mode).
          </span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative flex items-center">
            <Mail className="h-4 w-4 text-default-400 absolute left-3 pointer-events-none" />
            <Input
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-9 w-full"
            />
          </div>
          <Button
            type="submit"
            variant="primary"
            className="w-full"
            isDisabled={submitting}
          >
            {submitting ? "Sending..." : "Send Reset Link"}
          </Button>
        </form>
      )}

      <p className="text-center text-xs text-default-500">
        Remembered your password?{" "}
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
