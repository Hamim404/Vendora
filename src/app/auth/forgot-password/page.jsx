"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, Input } from "@heroui/react";
import { Mail, CheckCircle2 } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="rounded-2xl border border-divider bg-content1 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="space-y-1 text-center">
        <h1 className="text-2xl font-bold tracking-tight">Reset Password</h1>
        <p className="text-sm text-default-500">
          Enter your account email and we will send a password reset link
        </p>
      </div>

      {sent ? (
        <div className="rounded-xl border border-success/40 bg-success/10 p-4 text-center space-y-3">
          <CheckCircle2 className="h-7 w-7 text-success mx-auto" />
          <p className="text-sm font-medium">
            Reset link sent to <span className="font-semibold">{email}</span>
          </p>
          <Link href="/auth/reset-password" className="block">
            <Button size="sm" variant="primary">
              Open Reset Password Screen
            </Button>
          </Link>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (email.trim()) setSent(true);
          }}
          className="space-y-4"
        >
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
          <Button type="submit" variant="primary" className="w-full">
            Send Reset Link
          </Button>
        </form>
      )}
    </div>
  );
}