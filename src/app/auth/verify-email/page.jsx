"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@heroui/react";
import { MailCheck, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "your email";
  const { switchDemoRole } = useAuth();
  const router = useRouter();
  const [verified, setVerified] = useState(false);

  const handleSimulateVerify = () => {
    setVerified(true);
    switchDemoRole("customer");
    setTimeout(() => router.push("/shop"), 1000);
  };

  return (
    <div className="rounded-2xl border border-divider bg-content1 p-8 text-center space-y-5 shadow-sm">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
        {verified ? (
          <CheckCircle2 className="h-7 w-7 text-success" />
        ) : (
          <MailCheck className="h-7 w-7" />
        )}
      </div>

      <div className="space-y-1.5">
        <h1 className="text-xl font-bold">
          {verified ? "Email Verified!" : "Verify Your Email Address"}
        </h1>
        <p className="text-sm text-default-500">
          {verified
            ? "Redirecting you to the marketplace..."
            : `We sent a verification link to ${email}. Email verification is required before placing your first order.`}
        </p>
      </div>

      {!verified && (
        <Button variant="primary" onPress={handleSimulateVerify} className="w-full">
          Simulate Clicking Verification Link
        </Button>
      )}
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="h-64 rounded-2xl bg-default-200 animate-pulse" />}>
      <VerifyEmailContent />
    </Suspense>
  );
}