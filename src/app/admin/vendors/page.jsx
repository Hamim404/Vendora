import { getAdminSnapshot } from "@/services/admin";
import {
  ApplicationDecisionButtons,
  VendorPolicyRowForm,
} from "./VendorAdminControls";

export const metadata = { title: "Manage Vendors" };

export default async function AdminVendorsPage() {
  const { vendors, vendorApplications } = await getAdminSnapshot();
  const pendingApps = vendorApplications.filter((a) => a.status === "Pending");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Vendors & Onboarding
        </h1>
        <p className="text-sm text-default-500 mt-1">
          Approve seller applications, suspend shops, and configure per-vendor
          commission rates
        </p>
      </div>

      {/* Pending Applications */}
      {pendingApps.length > 0 && (
        <div className="rounded-2xl border border-warning/40 bg-warning/5 p-6 space-y-4">
          <h2 className="font-bold text-base">
            Pending Seller Applications ({pendingApps.length})
          </h2>
          <div className="space-y-3">
            {pendingApps.map((app) => (
              <div
                key={app.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-divider bg-content1 p-4"
              >
                <div>
                  <p className="font-bold text-sm">{app.shopName}</p>
                  <p className="text-xs text-default-500">
                    Applicant: {app.applicantName} ({app.applicantEmail}) •{" "}
                    {app.location}
                  </p>
                  <p className="text-xs text-default-600 mt-1">
                    {app.description}
                  </p>
                </div>
                <ApplicationDecisionButtons appId={app.id} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Active / Suspended Vendors Table */}
      <div className="rounded-2xl border border-divider bg-content1 overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="border-b border-divider text-xs uppercase text-default-500 bg-background/50">
            <tr>
              <th className="px-4 py-3">Shop</th>
              <th className="px-4 py-3">Location</th>
              <th className="px-4 py-3">Current Status</th>
              <th className="px-4 py-3 text-right">Commission (%) & Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-divider">
            {vendors.map((v) => (
              <tr key={v.id}>
                <td className="px-4 py-3">
                  <p className="font-semibold">{v.name}</p>
                  <p className="text-xs text-default-400">{v.contactEmail}</p>
                </td>
                <td className="px-4 py-3 text-xs text-default-500">
                  {v.location}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`badge badge-sm text-white ${
                      v.status === "approved" ? "badge-success" : "badge-error"
                    }`}
                  >
                    {v.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <VendorPolicyRowForm vendor={v} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
