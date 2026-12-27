import { getAdminSnapshot } from "@/services/admin";
import { formatDate } from "@/lib/format";

export const metadata = { title: "Admin Activity Log" };

export default async function AdminActivityLogPage() {
  const { auditLogs } = await getAdminSnapshot();

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Audit & Activity Log
        </h1>
        <p className="text-sm text-default-500 mt-1">
          Immutable log of administrative approvals, suspensions, refunds, and
          settings changes
        </p>
      </div>

      <div className="space-y-3">
        {auditLogs.map((log) => (
          <div
            key={log.id}
            className="rounded-2xl border border-divider bg-content1 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
          >
            <div>
              <span className="font-bold">{log.action}</span>
              <span className="text-default-500"> — {log.target}</span>
            </div>
            <span className="text-xs text-default-400">
              {log.adminName} • {formatDate(log.at)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
