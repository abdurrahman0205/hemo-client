"use client";

import { useMemo, useState } from "react";
import { Shield, ShieldAlert, UserCheck, Ban, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { UserRole, UserStatus } from "@/lib/dashboardRole";

type DashboardUser = {
  _id: string;
  name: string;
  email: string;
  bloodGroup: string;
  district: string;
  role: UserRole;
  status: UserStatus;
};

const INITIAL_USERS: DashboardUser[] = [
  { _id: "u1", name: "Abdur Rahman", email: "abdur@hemo.test", bloodGroup: "O+", district: "Tangail", role: "admin", status: "active" },
  { _id: "u2", name: "Sadia Islam", email: "sadia@hemo.test", bloodGroup: "A+", district: "Dhaka", role: "volunteer", status: "active" },
  { _id: "u3", name: "Kamrul Islam", email: "kamrul@hemo.test", bloodGroup: "A-", district: "Dhaka", role: "donor", status: "active" },
  { _id: "u4", name: "Mahmudul Hasan", email: "mahmud@hemo.test", bloodGroup: "B-", district: "Tangail", role: "donor", status: "blocked" },
  { _id: "u5", name: "Nusrat Jahan", email: "nusrat@hemo.test", bloodGroup: "O-", district: "Chattogram", role: "donor", status: "active" },
  { _id: "u6", name: "Tariqul Islam", email: "tariq@hemo.test", bloodGroup: "AB+", district: "Khulna", role: "donor", status: "active" },
];

const ROLE_STYLES: Record<UserRole, string> = {
  admin: "bg-[#9F1239]/15 text-[#9F1239] dark:text-rose-400 border-[#9F1239]/30",
  volunteer: "bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/30",
  donor: "bg-zinc-500/15 text-zinc-700 dark:text-zinc-300 border-zinc-500/30",
};

const STATUS_STYLES: Record<UserStatus, string> = {
  active: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  blocked: "bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30",
};

export default function AllUsersPage() {
  const [users, setUsers] = useState<DashboardUser[]>(INITIAL_USERS);
  const [statusFilter, setStatusFilter] = useState<"all" | UserStatus>("all");

  const filteredUsers = useMemo(() => {
    if (statusFilter === "all") return users;
    return users.filter((u) => u.status === statusFilter);
  }, [users, statusFilter]);

  const toggleStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u._id === id
          ? { ...u, status: u.status === "active" ? "blocked" : "active" }
          : u
      )
    );
  };

  const changeRole = (id: string, newRole: UserRole) => {
    setUsers((prev) =>
      prev.map((u) => (u._id === id ? { ...u, role: newRole } : u))
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">All Users</h1>
          <p className="text-sm text-muted-foreground">Manage user roles and account status</p>
        </div>

        <div className="flex items-center gap-2">
          {(["all", "active", "blocked"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={cn(
                "cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium capitalize transition",
                statusFilter === tab
                  ? "border-hemo bg-hemo text-white"
                  : "border-border bg-card text-foreground hover:border-hemo/50"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <Card className="border-border bg-card overflow-hidden">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-muted/40 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-medium">User</th>
                  <th className="px-4 py-3 font-medium">Blood</th>
                  <th className="px-4 py-3 font-medium">Role</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-10 text-center text-muted-foreground">
                      No users found for &ldquo;{statusFilter}&rdquo;.
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((user) => (
                    <tr key={user._id} className="transition hover:bg-muted/20">
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#9F1239]/15 text-xs font-bold text-[#9F1239] dark:text-rose-400">
                            {user.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{user.name}</p>
                            <p className="text-xs text-muted-foreground">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="inline-flex rounded-md border border-[#9F1239]/30 bg-[#9F1239]/10 px-2 py-0.5 text-xs font-semibold text-[#9F1239] dark:text-rose-400">
                          {user.bloodGroup}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={cn("inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize", ROLE_STYLES[user.role])}>
                          {user.role === "admin" && <Shield className="h-3 w-3" />}
                          {user.role}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={cn("inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize", STATUS_STYLES[user.status])}>
                          {user.status === "active" ? <CheckCircle2 className="h-3 w-3" /> : <ShieldAlert className="h-3 w-3" />}
                          {user.status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex flex-wrap items-center justify-end gap-2">
                          <Button
                            onClick={() => toggleStatus(user._id)}
                            size="sm"
                            type="button"
                            variant="outline"
                            className={cn(
                              "h-8 cursor-pointer text-xs",
                              user.status === "active"
                                ? "border-red-500/40 text-red-500 hover:bg-red-500/10"
                                : "border-emerald-500/40 text-emerald-500 hover:bg-emerald-500/10"
                            )}
                          >
                            {user.status === "active" ? <><Ban className="mr-1 h-3.5 w-3.5" />Block</> : <><CheckCircle2 className="mr-1 h-3.5 w-3.5" />Unblock</>}
                          </Button>

                          {user.role === "donor" && (
                            <Button
                              onClick={() => changeRole(user._id, "volunteer")}
                              size="sm"
                              type="button"
                              variant="outline"
                              className="h-8 cursor-pointer border-sky-500/40 text-xs text-sky-600 dark:text-sky-400 hover:bg-sky-500/10"
                            >
                              <UserCheck className="mr-1 h-3.5 w-3.5" />
                              Make Volunteer
                            </Button>
                          )}

                          {user.role !== "admin" && (
                            <Button
                              onClick={() => changeRole(user._id, "admin")}
                              size="sm"
                              type="button"
                              className="h-8 cursor-pointer bg-hemo text-xs text-white hover:bg-[#881337]"
                            >
                              <Shield className="mr-1 h-3.5 w-3.5" />
                              Make Admin
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
