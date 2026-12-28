"use client";

import { useState } from "react";
import { Input } from "@heroui/react";
import { Search } from "lucide-react";
import { formatDate } from "@/lib/format";
import { UserBlockButton } from "./UserBlockButton";

export function UsersSearchTable({ users }) {
  const [query, setQuery] = useState("");

  const filtered = users.filter((u) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      u.name?.toLowerCase().includes(q) ||
      u.email?.toLowerCase().includes(q) ||
      (u.roles || []).join(",").toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-4">
      <div className="relative max-w-sm flex items-center">
        <Search className="h-4 w-4 text-default-400 absolute left-3 pointer-events-none" />
        <Input
          placeholder="Search by name, email, or role..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-9 w-full"
        />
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
            {filtered.map((u) => (
              <tr key={u.id}>
                <td className="px-4 py-3">
                  <p className="font-semibold">{u.name}</p>
                  <p className="text-xs text-default-400">{u.email}</p>
                </td>
                <td className="px-4 py-3 text-xs capitalize">
                  {(u.roles || ["customer"]).join(", ")}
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
                    {u.status || "active"}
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
