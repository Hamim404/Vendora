import { getAdminSnapshot } from "@/services/admin";
import { formatDate } from "@/lib/format";
import { UserBlockButton } from "./UserBlockButton";
import { UsersSearchTable } from "./UsersSearchTable";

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
         <UsersSearchTable users={users} />
      </div>
    </div>
  );
}
