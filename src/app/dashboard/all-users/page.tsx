import { requireRole, authFetch } from "@/lib/core/server";
import AllUsersClient, { type DashboardUser } from "@/components/dashboard/AllUsersClient";

export default async function AllUsersPage() {
  // Strictly admin-only (redirects donor/volunteer to /unauthorized)
  await requireRole("admin");

  // Replace with your real backend endpoint that returns users from MongoDB
  const res = await authFetch(
    `${process.env.BASE_API_URL}/users`
  );

  const json = res.ok ? await res.json() : [];
  const users: DashboardUser[] = Array.isArray(json)
    ? json
    : json?.data ?? json?.users ?? [];

  return <AllUsersClient allUsers={users} />;
}
