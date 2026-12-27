"use client";

import { useState, useSyncExternalStore } from "react";
import { Button, Input } from "@heroui/react";
import { User, Phone, Mail, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const emptySubscribe = () => () => {};

export default function AccountProfilePage() {
  const { user } = useAuth();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState("01614000004");
  const [saved, setSaved] = useState(false);

  if (!mounted) {
    return <div className="h-64 rounded-2xl bg-default-200 animate-pulse" />;
  }

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">My Profile</h1>
        <p className="text-sm text-default-500 mt-1">
          Manage your personal details and contact preferences
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="rounded-2xl border border-divider bg-content1 p-6 space-y-5"
      >
        <div className="flex items-center gap-4 border-b border-divider pb-5">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
            {(name || user?.name || "U").slice(0, 2).toUpperCase()}
          </div>
          <div>
            <p className="font-bold text-base">{name || user?.name}</p>
            <p className="text-xs text-default-500">
              Active Roles: {user?.roles?.join(", ") || "customer"}
            </p>
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">
            Full Name
          </label>
          <div className="relative flex items-center">
            <User className="h-4 w-4 text-default-400 absolute left-3 pointer-events-none" />
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="pl-9 w-full"
              required
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">
            Email Address
          </label>
          <div className="relative flex items-center">
            <Mail className="h-4 w-4 text-default-400 absolute left-3 pointer-events-none" />
            <Input
              value={user?.email || ""}
              disabled
              className="pl-9 w-full opacity-70"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-default-600">
            Phone Number
          </label>
          <div className="relative flex items-center">
            <Phone className="h-4 w-4 text-default-400 absolute left-3 pointer-events-none" />
            <Input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="pl-9 w-full"
            />
          </div>
        </div>

        {saved && (
          <div className="flex items-center gap-2 text-xs font-medium text-success">
            <CheckCircle2 className="h-4 w-4" />
            <span>Profile details updated!</span>
          </div>
        )}

        <Button type="submit" variant="primary">
          Save Changes
        </Button>
      </form>
    </div>
  );
}
