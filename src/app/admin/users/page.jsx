import { getAdminSnapshot } from "@/services/admin";
import { formatDate } from "@/lib/format";
import { UserBlockButton } from "./UserBlockButton";

export const metadata = { title: "Manage Users" };

export default async function AdminUsersPage() {
  const { users } = await getAdminSnapshot();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Users ({users.length})
        </h1>
        <p className="text-sm text-default-500 mt-1">
          Inspect user roles and block or restore compromised accounts
        </p>
      </div>

      <div className="rounded-2xl border border-divider bg-content1 overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="border-b border-divider text-xs uppercase text-default-500 bg-background/50">
            <tr>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Roles</th>
              <th className="px-4 py-3">Joined</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-divider">
            {users.map((u) => (
              <tr key={u.id}>
                <td className="px-4 py-3">
                  <p className="font-semibold">{u.name}</p>
                  <p className="text-xs text-default-400">{u.email}</p>
                </td>
                <td className="px-4 py-3 text-xs capitalize">
                  {u.roles.join(", ")}
                </td>
                <td className="px-4 py-3 text-xs text-default-500">
                  {formatDate(u.createdAt)}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`badge badge-sm text-white ${
                      u.status === "blocked" ? "badge-error" : "badge-success"
                    }`}
                  >
                    {u.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <UserBlockButton user={u} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
