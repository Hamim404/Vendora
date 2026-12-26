"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Input } from "@heroui/react";
import { User, Mail, Lock } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || password.length < 6) return;
    router.push(`/auth/verify-email?email=${encodeURIComponent(email.trim())}`);
  };

  return (
    <div className="rounded-2xl border border-divider bg-content1 p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="space-y-1 text-center">
        <h1 className="text-2xl font-bold tracking-tight">Create an Account</h1>
        <p className="text-sm text-default-500">
          Join Vendora to track orders, save wishlists, and become a seller
        </p>
      </div>

      <form onSubmit={handleRegister} className="space-y-4">
        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">Full Name</label>
          <div className="relative flex items-center">
            <User className="h-4 w-4 text-default-400 absolute left-3 pointer-events-none" />
            <Input
              required
              placeholder="Sadia Afrin"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="pl-9 w-full"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">Email Address</label>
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
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">Password (min 6 chars)</label>
          <div className="relative flex items-center">
            <Lock className="h-4 w-4 text-default-400 absolute left-3 pointer-events-none" />
            <Input
              type="password"
              minLength={6}
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-9 w-full"
            />
          </div>
        </div>

        <Button type="submit" variant="primary" className="w-full">
          Create Account
        </Button>
      </form>

      <p className="text-center text-xs text-default-500">
        Already have an account?{" "}
        <Link href="/auth/login" className="text-primary font-semibold hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
