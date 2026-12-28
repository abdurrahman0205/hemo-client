import { requireUser } from "@/lib/core/server";

export default async function DashboardPage() {
  const user = await requireUser();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Welcome back, {user.name}
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage your blood donation requests and profile from here.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="text-sm text-muted-foreground">Role</p>
          <p className="mt-1 text-xl font-semibold capitalize text-foreground">
            {(user as { role?: string }).role || "donor"}
          </p>
        </div>

        <div className="rounded-lg border border-border bg-card p-4">
          <p className="text-sm text-muted-foreground">Recent Requests</p>
          <p className="mt-1 text-xl font-semibold text-foreground">—</p>
        </div>

        <div className="rounded-lg border border-border bg-card p-4">
          <p className="text-sm text-muted-foreground">Status</p>
          <p className="mt-1 text-xl font-semibold text-hemo dark:text-rose-400">
            Active
          </p>
        </div>
      </div>
    </div>
  );
}
