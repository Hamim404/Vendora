import Link from "next/link";
import {
  Users,
  Store,
  Box,
  DollarSign,
  RotateCcw,
  FileText,
} from "lucide-react";
import { getAdminSnapshot } from "@/services/admin";
import { formatCurrency, formatDate } from "@/lib/format";

export const metadata = { title: "Admin Dashboard" };

export default async function AdminDashboardPage() {
  const { kpis, auditLogs, vendorApplications } = await getAdminSnapshot();

  const cards = [
    {
      label: "Total Revenue",
      value: formatCurrency(kpis.totalRevenue),
      icon: DollarSign,
      href: "/admin/reports",
    },
    {
      label: "Approved Vendors",
      value: kpis.approvedVendors,
      icon: Store,
      href: "/admin/vendors",
    },
    {
      label: "Pending Vendor Apps",
      value: kpis.pendingApplications,
      icon: Users,
      href: "/admin/vendors",
    },
    {
      label: "Total Products",
      value: kpis.totalProducts,
      icon: Box,
      href: "/admin/products",
    },
    {
      label: "Open Refund Requests",
      value: kpis.openRefunds,
      icon: RotateCcw,
      href: "/admin/refunds",
    },
    {
      label: "Audit Events",
      value: auditLogs.length,
      icon: FileText,
      href: "/admin/activity-log",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Platform Overview</h1>
        <p className="text-sm text-default-500 mt-1">
          Monitor marketplace revenue, vendor onboarding, refunds, and
          governance logs
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Link
              key={c.label}
              href={c.href}
              className="rounded-2xl border border-divider bg-content1 p-5 flex items-center justify-between hover:border-primary/50 transition-colors"
            >
              <div>
                <p className="text-xs text-default-500">{c.label}</p>
                <p className="text-2xl font-bold mt-1">{c.value}</p>
              </div>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </span>
            </Link>
          );
        })}
      </div>

      {/* Recent Audit Logs */}
      <div className="rounded-2xl border border-divider bg-content1 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-base">Recent Admin Activity</h2>
          <Link
            href="/admin/activity-log"
            className="text-xs text-primary hover:underline"
          >
            Full Audit Log
          </Link>
        </div>

        <div className="space-y-2.5">
          {auditLogs.slice(0, 6).map((log) => (
            <div
              key={log.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 rounded-xl border border-divider/70 bg-background px-4 py-2.5 text-xs"
            >
              <div>
                <span className="font-semibold text-foreground">
                  {log.action}:{" "}
                </span>
                <span className="text-default-600">{log.target}</span>
              </div>
              <span className="text-default-400">
                {log.adminName} • {formatDate(log.at)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
