"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import { Bell } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { formatDate } from "@/lib/format";
import { getCustomerAccountSnapshotAction } from "@/actions/account.actions";

const emptySubscribe = () => () => {};

export default function CustomerNotificationsPage() {
  const { user } = useAuth();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (!user?.id) return;
    getCustomerAccountSnapshotAction(user.id).then((res) =>
      setNotifications(res.notifications),
    );
  }, [user?.id]);

  if (!mounted) {
    return <div className="h-64 rounded-2xl bg-default-200 animate-pulse" />;
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Notifications</h1>
        <p className="text-sm text-default-500 mt-1">
          Order status updates, refund alerts, and marketplace messages
        </p>
      </div>

      {notifications.length === 0 ? (
        <div className="rounded-2xl border border-divider bg-content1 p-12 text-center space-y-2">
          <Bell className="h-9 w-9 text-default-400 mx-auto" />
          <p className="text-sm text-default-500">No notifications yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((item) => (
            <div
              key={item.id}
              className={`rounded-2xl border p-4 space-y-1 ${
                item.read
                  ? "border-divider bg-content1"
                  : "border-primary/40 bg-primary/5"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-semibold text-sm">{item.title}</h2>
                <span className="text-xs text-default-400">
                  {formatDate(item.createdAt)}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-default-600">
                {item.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
