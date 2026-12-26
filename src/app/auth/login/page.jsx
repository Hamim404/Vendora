"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button, Input } from "@heroui/react";
import { Mail, Lock, AlertCircle, Store, ShieldCheck, User } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

function LoginForm() {
  const { switchDemoRole } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorParam = searchParams.get("error");
  const nextUrl = searchParams.get("next") || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setFormError("");
    const normalized = email.trim().toLowerCase();

    if (normalized.includes("admin")) {
      switchDemoRole("admin");
      router.push(nextUrl === "/" ? "/admin/dashboard" : nextUrl);
    } else if (normalized.includes("vendor") || normalized.includes("craft")) {
      switchDemoRole("vendor");
      router.push(nextUrl === "/" ? "/vendor/dashboard" : nextUrl);
    } else if (normalized) {
      switchDemoRole("customer");
      router.push(nextUrl);
    } else {
      setFormError("Please enter your email and password.");
    }
  };

  return (
    <div className="rounded-2xl border border-divider bg-content1 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="space-y-1 text-center">
        <h1 className="text-2xl font-bold tracking-tight">Welcome Back</h1>
        <p className="text-sm text-default-500">
          Sign in to manage your orders, wishlist, or seller shop
        </p>
      </div>

      {(errorParam === "blocked" || formError) && (
        <div className="rounded-xl border border-danger/40 bg-danger/10 p-3 flex items-center gap-2 text-xs text-danger">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>
            {errorParam === "blocked"
              ? "Your account has been suspended by an administrator."
              : formError}
          </span>
        </div>
      )}

      <form onSubmit={handleLogin} className="space-y-4">
        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">Email Address</label>
          <div className="relative flex items-center">
            <Mail className="h-4 w-4 text-default-400 absolute left-3 pointer-events-none" />
            <Input
              type="email"
              required
              placeholder="customer@vendora.bd"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-9 w-full"
            />
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-default-600">Password</label>
            <Link
              href="/auth/forgot-password"
              className="text-xs text-primary hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative flex items-center">
            <Lock className="h-4 w-4 text-default-400 absolute left-3 pointer-events-none" />
            <Input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-9 w-full"
            />
          </div>
        </div>

        <Button type="submit" variant="primary" className="w-full">
          Sign In
        </Button>
      </form>

      {/* One-Click Demo Access */}
      <div className="border-t border-divider pt-4 space-y-2.5">
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-default-400">
          One-Click Demo Access
        </p>
        <div className="grid grid-cols-3 gap-2">
          <Button
            size="sm"
            variant="secondary"
            onPress={() => {
              switchDemoRole("customer");
              router.push("/account/orders");
            }}
          >
            <User className="h-3.5 w-3.5" />
            <span>Customer</span>
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onPress={() => {
              switchDemoRole("vendor");
              router.push("/vendor/dashboard");
            }}
          >
            <Store className="h-3.5 w-3.5" />
            <span>Vendor</span>
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onPress={() => {
              switchDemoRole("admin");
              router.push("/admin/dashboard");
            }}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Admin</span>
          </Button>
        </div>
      </div>

      <p className="text-center text-xs text-default-500">
        Don’t have an account?{" "}
        <Link href="/auth/register" className="text-primary font-semibold hover:underline">
          Create one
        </Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="h-96 rounded-2xl bg-default-200 animate-pulse" />}>
      <LoginForm />
    </Suspense>
  );
}
