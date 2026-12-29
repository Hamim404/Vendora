"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import { MailCheck, CheckCircle2 } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useAuth } from "@/context/AuthContext";

export default function VerifyEmailPage() {
  const { user } = useAuth();
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleResend = async () => {
    if (!user?.email) return;
    setSending(true);
    await authClient.sendVerificationEmail({
      email: user.email,
      callbackURL: "/",
    });
    setSending(false);
    setSent(true);
  };

  return (
    <div className="rounded-2xl border border-divider bg-content1 p-6 sm:p-8 space-y-5 text-center shadow-sm">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <MailCheck className="h-6 w-6" />
      </div>

      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Verify Your Email</h1>
        <p className="text-sm text-default-500">
          Email verification is required before placing orders on Vendora.
        </p>
      </div>

      {user?.email && !user?.emailVerified && (
        <Button
          variant="primary"
          className="w-full"
          isDisabled={sending || sent}
          onPress={handleResend}
        >
          {sent
            ? "Verification Link Sent!"
            : sending
              ? "Sending..."
              : `Send Link to ${user.email}`}
        </Button>
      )}

      {sent && (
        <p className="flex items-center justify-center gap-1.5 text-xs text-success font-medium">
          <CheckCircle2 className="h-4 w-4" />
          <span>Check your inbox (or dev server console) to verify.</span>
        </p>
      )}

      <Link
        href="/shop"
        className="block text-xs text-primary font-semibold hover:underline"
      >
        Continue Browsing Storefront →
      </Link>
    </div>
  );
}
