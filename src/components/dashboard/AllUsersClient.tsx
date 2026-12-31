"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Shield,
  ShieldAlert,
  UserCheck,
  Ban,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { UserRole, UserStatus } from "@/lib/dashboardRole";

export type DashboardUser = {
  _id: string;
  name: string;
  email: string;
  bloodGroup?: string;
  district?: string;
  image?: string;
  role: UserRole;
  status: UserStatus;
};

const ROLE_STYLES: Record<UserRole, string> = {
  admin: "bg-[#9F1239]/15 text-[#9F1239] dark:text-rose-400 border-[#9F1239]/30",
  volunteer: "bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/30",
  donor: "bg-zinc-500/15 text-zinc-700 dark:text-zinc-300 border-zinc-500/30",
};

const STATUS_STYLES: Record<UserStatus, string> = {
  active:
    "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  blocked: "bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30",
};

export default function AllUsersClient({
  allUsers,
}: {
  allUsers: DashboardUser[];
}) {
  const router = useRouter();
  const [users, setUsers] = useState<DashboardUser[]>(allUsers);
  const [statusFilter, setStatusFilter] = useState<"all" | UserStatus>("all");
  const [busyId, setBusyId] = useState<string | null>(null);

  const apiBase = process.env.NEXT_PUBLIC_BASE_API_URL ?? "";

  const filteredUsers = useMemo(() => {
    if (statusFilter === "all") return users;
    return users.filter((u) => u.status === statusFilter);
  }, [users, statusFilter]);

  const toggleStatus = async (user: DashboardUser) => {
    const nextStatus: UserStatus =
      user.status === "active" ? "blocked" : "active";

    setBusyId(user._id);
    try {
      const res = await fetch(
        `${apiBase}/YOUR_UPDATE_USER_STATUS_ENDPOINT/${user._id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ status: nextStatus }),
        }
      );

      if (!res.ok) throw new Error("Failed to update user status");

      setUsers((prev) =>
        prev.map((u) => (u._id === user._id ? { ...u, status: nextStatus } : u))
      );
      toast.success(`User marked as ${nextStatus}`);
      router.refresh();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not update status"
      );
    } finally {
      setBusyId(null);
    }
  };

  const changeRole = async (id: string, newRole: UserRole) => {
    setBusyId(id);
    try {
      const res = await fetch(
        `${apiBase}/YOUR_UPDATE_USER_ROLE_ENDPOINT/${id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ role: newRole }),
        }
      );

      if (!res.ok) throw new Error("Failed to update user role");

      setUsers((prev) =>
        prev.map((u) => (u._id === id ? { ...u, role: newRole } : u))
      );
      toast.success(`Role updated to ${newRole}`);
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not update role");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            All Users
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage user roles and account status
          </p>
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

      <Card className="overflow-hidden border-border bg-card">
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
                    <td
                      colSpan={5}
                      className="px-4 py-10 text-center text-muted-foreground"
                    >
                      No users found for &ldquo;{statusFilter}&rdquo;.
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((user) => {
                    const isBusy = busyId === user._id;
                    return (
                      <tr
                        key={user._id}
                        className="transition hover:bg-muted/20"
                      >
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#9F1239]/15 text-xs font-bold text-[#9F1239] dark:text-rose-400">
                              {user.name
                                .split(" ")
                                .map((n) => n[0])
                                .slice(0, 2)
                                .join("")}
                            </div>
                            <div>
                              <p className="font-medium text-foreground">
                                {user.name}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {user.email}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="inline-flex rounded-md border border-[#9F1239]/30 bg-[#9F1239]/10 px-2 py-0.5 text-xs font-semibold text-[#9F1239] dark:text-rose-400">
                            {user.bloodGroup || "—"}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={cn(
                              "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize",
                              ROLE_STYLES[user.role]
                            )}
                          >
                            {user.role === "admin" && (
                              <Shield className="h-3 w-3" />
                            )}
                            {user.role}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={cn(
                              "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize",
                              STATUS_STYLES[user.status]
                            )}
                          >
                            {user.status === "active" ? (
                              <CheckCircle2 className="h-3 w-3" />
                            ) : (
                              <ShieldAlert className="h-3 w-3" />
                            )}
                            {user.status}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex flex-wrap items-center justify-end gap-2">
                            <Button
                              disabled={isBusy}
                              onClick={() => toggleStatus(user)}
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
                              {isBusy ? (
                                <Loader2 className="mr-1 h-3.5 w-3.5 animate-spin" />
                              ) : user.status === "active" ? (
                                <>
                                  <Ban className="mr-1 h-3.5 w-3.5" />
                                  Block
                                </>
                              ) : (
                                <>
                                  <CheckCircle2 className="mr-1 h-3.5 w-3.5" />
                                  Unblock
                                </>
                              )}
                            </Button>

                            {user.role === "donor" && (
                              <Button
                                disabled={isBusy}
                                onClick={() =>
                                  changeRole(user._id, "volunteer")
                                }
                                size="sm"
                                type="button"
                                variant="outline"
                                className="h-8 cursor-pointer border-sky-500/40 text-xs text-sky-600 hover:bg-sky-500/10 dark:text-sky-400"
                              >
                                <UserCheck className="mr-1 h-3.5 w-3.5" />
                                Make Volunteer
                              </Button>
                            )}

                            {user.role !== "admin" && (
                              <Button
                                disabled={isBusy}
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
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
