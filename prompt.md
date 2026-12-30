# Task: Add Hemo Dashboard Action Pages + Funding (Stripe UI) Using the Exact Code Below

## Strict Instructions
- Create or update **only** the exact files listed below using the provided code.
- **Do NOT** rebuild or redesign existing public pages (`/`, `/donation-requests`, `/search-donors`, auth pages), existing dashboard layout styling, or the backend.
- **Do NOT** add real API calls, MongoDB mutations, Stripe secret keys, or new npm packages yet—everything uses local dummy `useState` so I can test the UI and wire the backend later.
- In `src/app/dashboard/layout.tsx`, **only** ensure sidebar links exist for `/dashboard/all-users` (admin only) and `/dashboard/all-blood-donation-request` (admin & volunteer), plus `/funding` if helpful, without changing the existing sidebar design.
- After creating the files, run `npx tsc --noEmit` to verify zero TypeScript errors and list every file created/modified.

---

## File 1: `src/lib/dashboardRole.ts`
Create this file with the exact code below:

```ts
export type UserRole = "admin" | "volunteer" | "donor";
export type UserStatus = "active" | "blocked";

export const CURRENT_USER = {
  name: "Abdur Rahman",
  email: "abdur@hemo.test",
  role: "admin" as UserRole, // change to "volunteer" or "donor" to test role UI
  status: "active" as UserStatus,
};
```

---

## File 2: `src/app/dashboard/all-users/page.tsx`
Create/replace this file with the exact code below:

```tsx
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
                          {user.role === "admin" && <Shield className="h-3 w-3"/>}
                          {user.role}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={cn("inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize", STATUS_STYLES[user.status])}>
                          {user.status === "active" ? <CheckCircle2 className="h-3 w-3"/> : <ShieldAlert className="h-3 w-3"/>}
                          {user.status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex flex-wrap items-center justify-end gap-2">
                          <Button onClick="{()" size="sm" type="button" variant="outline"> toggleStatus(user._id)}
                            className={cn(
                              "h-8 cursor-pointer text-xs",
                              user.status === "active"
                                ? "border-red-500/40 text-red-500 hover:bg-red-500/10"
                                : "border-emerald-500/40 text-emerald-500 hover:bg-emerald-500/10"
                            )}
                          >
                            {user.status === "active" ? <><Ban className="mr-1 h-3.5 w-3.5"/>Block</> : <><CheckCircle2 className="mr-1 h-3.5 w-3.5"/>Unblock</>}
                          </Button>

                          {user.role === "donor" && (
                            <Button onClick="{()" size="sm" type="button" variant="outline"> changeRole(user._id, "volunteer")}
                              className="h-8 cursor-pointer border-sky-500/40 text-xs text-sky-600 dark:text-sky-400 hover:bg-sky-500/10"
                            >
                              <UserCheck className="mr-1 h-3.5 w-3.5"/>
                              Make Volunteer
                            </Button>
                          )}

                          {user.role !== "admin" && (
                            <Button onClick="{()" size="sm" type="button"> changeRole(user._id, "admin")}
                              className="h-8 cursor-pointer bg-hemo text-xs text-white hover:bg-[#881337]"
                            >
                              <Shield className="mr-1 h-3.5 w-3.5"/>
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
```

---

## File 3: `src/app/dashboard/all-blood-donation-request/page.tsx`
Create/replace this file with the exact code below:

```tsx
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Eye, Pencil, Trash2, Check, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { CURRENT_USER } from "@/lib/dashboardRole";

type RequestStatus = "pending" | "inprogress" | "done" | "canceled";

type DonationRequestItem = {
  _id: string;
  recipientName: string;
  district: string;
  upazila: string;
  bloodGroup: string;
  donationDate: string;
  donationTime: string;
  status: RequestStatus;
  donorName?: string | null;
  donorEmail?: string | null;
};

const INITIAL_REQUESTS: DonationRequestItem[] = [
  { _id: "req-1", recipientName: "Halima Khatun", district: "Tangail", upazila: "Tangail Sadar", bloodGroup: "O-", donationDate: "2026-12-30", donationTime: "03:00 PM", status: "pending" },
  { _id: "req-2", recipientName: "Salma Begum", district: "Dhaka", upazila: "Mirpur", bloodGroup: "A-", donationDate: "2026-12-30", donationTime: "04:30 PM", status: "inprogress", donorName: "Kamrul Islam", donorEmail: "kamrul@hemo.test" },
  { _id: "req-3", recipientName: "Anwar Hossain", district: "Sylhet", upazila: "Sylhet Sadar", bloodGroup: "B+", donationDate: "2026-12-31", donationTime: "12:00 PM", status: "inprogress", donorName: "Ayesha Siddika", donorEmail: "ayesha@hemo.test" },
  { _id: "req-4", recipientName: "Tanvir Ahmed", district: "Rajshahi", upazila: "Boalia", bloodGroup: "AB-", donationDate: "2026-12-26", donationTime: "01:15 PM", status: "done", donorName: "Imran Hossain", donorEmail: "imran@hemo.test" },
  { _id: "req-5", recipientName: "Delwar Hossain", district: "Dhaka", upazila: "Savar", bloodGroup: "A+", donationDate: "2026-12-27", donationTime: "06:00 PM", status: "canceled" },
];

const STATUS_STYLES: Record<RequestStatus, string> = {
  pending: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
  inprogress: "bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/30",
  done: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  canceled: "bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30",
};

const ITEMS_PER_PAGE = 5;

export default function AllBloodDonationRequestPage() {
  const [requests, setRequests] = useState<DonationRequestItem[]>(INITIAL_REQUESTS);
  const [statusFilter, setStatusFilter] = useState<"all" | RequestStatus>("all");
  const [page, setPage] = useState(1);

  const isAdmin = CURRENT_USER.role === "admin";

  const filteredRequests = useMemo(() => {
    if (statusFilter === "all") return requests;
    return requests.filter((r) => r.status === statusFilter);
  }, [requests, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredRequests.length / ITEMS_PER_PAGE));
  const paginatedRequests = filteredRequests.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const updateStatus = (id: string, status: RequestStatus) => {
    setRequests((prev) => prev.map((r) => (r._id === id ? { ...r, status } : r)));
  };

  const handleDelete = (id: string) => {
    if (!window.confirm("Delete this donation request?")) return;
    setRequests((prev) => prev.filter((r) => r._id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">All Blood Donation Requests</h1>
          <p className="text-sm text-muted-foreground">
            {isAdmin ? "Manage, edit, delete, or update status for all requests" : "View and update status for blood donation requests"}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(["all", "pending", "inprogress", "done", "canceled"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => { setStatusFilter(tab); setPage(1); }}
              className={cn(
                "cursor-pointer rounded-full border px-3 py-1 text-xs font-medium capitalize transition",
                statusFilter === tab ? "border-hemo bg-hemo text-white" : "border-border bg-card text-foreground hover:border-hemo/50"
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
                  <th className="px-4 py-3 font-medium">Recipient</th>
                  <th className="px-4 py-3 font-medium">Location</th>
                  <th className="px-4 py-3 font-medium">Date & Time</th>
                  <th className="px-4 py-3 font-medium">Blood</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Donor</th>
                  <th className="px-4 py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {paginatedRequests.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-10 text-center text-muted-foreground">No requests found.</td>
                  </tr>
                ) : (
                  paginatedRequests.map((req) => (
                    <tr key={req._id} className="transition hover:bg-muted/20">
                      <td className="px-4 py-3.5 font-medium text-foreground">{req.recipientName}</td>
                      <td className="px-4 py-3.5 text-muted-foreground">{req.upazila}, {req.district}</td>
                      <td className="px-4 py-3.5 text-xs text-muted-foreground">
                        <div>{req.donationDate}</div>
                        <div>{req.donationTime}</div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="inline-flex rounded-md border border-[#9F1239]/30 bg-[#9F1239]/10 px-2 py-0.5 text-xs font-semibold text-[#9F1239] dark:text-rose-400">
                          {req.bloodGroup}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={cn("inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize", STATUS_STYLES[req.status])}>
                          {req.status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-muted-foreground">
                        {req.status === "inprogress" || req.status === "done" ? (
                          <div>
                            <div className="font-medium text-foreground">{req.donorName || "—"}</div>
                            <div>{req.donorEmail || ""}</div>
                          </div>
                        ) : "—"}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex flex-wrap items-center justify-end gap-1.5">
                          {req.status === "inprogress" && (
                            <>
                              <Button onClick="{()" size="sm" type="button" variant="outline"> updateStatus(req._id, "done")} className="h-7 cursor-pointer border-emerald-500/40 px-2 text-xs text-emerald-500 hover:bg-emerald-500/10">
                                <Check className="mr-1 h-3 w-3"/> Done
                              </Button>
                              <Button onClick="{()" size="sm" type="button" variant="outline"> updateStatus(req._id, "canceled")} className="h-7 cursor-pointer border-red-500/40 px-2 text-xs text-red-500 hover:bg-red-500/10">
                                <X className="mr-1 h-3 w-3"/> Cancel
                              </Button>
                            </>
                          )}
                          <Link "h-7 "outline", "sm" className="{cn(buttonVariants({" href="{`/donation-requests/${req._id}`}" px-2 size: text-xs")} title="View" variant: }),>
                            <Eye className="h-3.5 w-3.5"/>
                          </Link>
                          {isAdmin && (
                            <>
                              <Link "h-7 "outline", "sm" className="{cn(buttonVariants({" href="{`/dashboard/update-donation-request/${req._id}`}" px-2 size: text-xs")} title="Edit" variant: }),>
                                <Pencil className="h-3.5 w-3.5"/>
                              </Link>
                              <Button onClick="{()" size="sm" type="button" variant="outline"> handleDelete(req._id)} className="h-7 cursor-pointer border-red-500/40 px-2 text-xs text-red-500 hover:bg-red-500/10" title="Delete">
                                <Trash2 className="h-3.5 w-3.5"/>
                              </Button>
                            </>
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

      {totalPages > 1 && (
        <div className="flex items-center justify-end gap-2">
          <Button 1} disabled="{page" onClick="{()" size="sm" type="button" variant="outline"> setPage((p) => p - 1)} className="cursor-pointer">Previous</Button>
          <span className="text-xs text-muted-foreground">Page {page} of {totalPages}</span>
          <Button disabled="{page" onClick="{()" size="sm" totalPages} type="button" variant="outline"> setPage((p) => p + 1)} className="cursor-pointer">Next</Button>
        </div>
      )}
    </div>
  );
}
```

---

## File 4: `src/app/funding/page.tsx`
Create this file with the exact code below (Stripe Hosted Checkout ready UI with dummy funding history):

```tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { HeartHandshake, CreditCard, ShieldCheck, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { CURRENT_USER } from "@/lib/dashboardRole";

type FundRecord = {
  _id: string;
  donorName: string;
  donorEmail: string;
  amount: number;
  date: string;
  status: "paid";
};

const PRESET_AMOUNTS = [5, 10, 25, 50];

const INITIAL_FUNDS: FundRecord[] = [
  { _id: "f1", donorName: "Abdur Rahman", donorEmail: "abdur@hemo.test", amount: 25, date: "2026-12-28", status: "paid" },
  { _id: "f2", donorName: "Sadia Islam", donorEmail: "sadia@hemo.test", amount: 50, date: "2026-12-26", status: "paid" },
  { _id: "f3", donorName: "Kamrul Islam", donorEmail: "kamrul@hemo.test", amount: 10, date: "2026-12-24", status: "paid" },
  { _id: "f4", donorName: "Nusrat Jahan", donorEmail: "nusrat@hemo.test", amount: 15, date: "2026-12-20", status: "paid" },
];

export default function FundingPage() {
  const router = useRouter();
  const [funds] = useState<FundRecord[]>(INITIAL_FUNDS);
  const [selectedAmount, setSelectedAmount] = useState<number>(10);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const finalAmount = customAmount ? Number(customAmount) : selectedAmount;
  const totalRaised = funds.reduce((sum, item) => sum + item.amount, 0);

  const handleCheckout = () => {
    if (!finalAmount || finalAmount < 1) return;
    setLoading(true);

    // TODO: Replace this redirect with real backend Stripe Checkout call:
    // POST /payments/create-checkout-session { amount: finalAmount, email: CURRENT_USER.email }
    // window.location.href = data.url;
    setTimeout(() => {
      router.push(`/funding/success?amount=${finalAmount}&session_id=demo_session_123`);
    }, 600);
  };

  return (
    <section className="w-full bg-background py-10 sm:py-14">
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Support Hemo Funding
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Your contribution keeps emergency blood matching and community outreach running.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl border border-[#9F1239]/30 bg-[#9F1239]/10 px-4 py-2 text-sm font-semibold text-[#9F1239] dark:text-rose-400">
            <DollarSign className="h-4 w-4"/>
            Total Raised: ${totalRaised.toLocaleString()}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Donate / Stripe Checkout Box */}
          <Card className="border-border bg-card lg:col-span-1">
            <CardContent className="space-y-5 p-6">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#9F1239]/15 text-[#9F1239] dark:text-rose-400">
                  <HeartHandshake className="h-5 w-5"/>
                </div>
                <div>
                  <h2 className="text-base font-semibold text-foreground">Give a Fund</h2>
                  <p className="text-xs text-muted-foreground">Secured by Stripe Checkout</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {PRESET_AMOUNTS.map((amount) => {
                  const isActive = !customAmount && selectedAmount === amount;
                  return (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => { setSelectedAmount(amount); setCustomAmount(""); }}
                      className={cn(
                        "cursor-pointer rounded-lg border py-2.5 text-sm font-semibold transition",
                        isActive
                          ? "border-hemo bg-hemo text-white"
                          : "border-border bg-background text-foreground hover:border-hemo/50"
                      )}
                    >
                      ${amount}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Or enter custom amount (USD)</label>
                <Input min="{1}" onChange="{(e)" placeholder="e.g. 15" type="number" value="{customAmount}"> setCustomAmount(e.target.value)}
                  className="bg-background"
                />
              </div>

              <div className="rounded-lg border border-border bg-muted/30 p-3 text-xs text-muted-foreground">
                Donating as <span className="font-medium text-foreground">{CURRENT_USER.name}</span> ({CURRENT_USER.email})
              </div>

              <Button
                type="button"
                disabled={loading || !finalAmount || finalAmount < 1}
                onClick={handleCheckout}
                className="w-full cursor-pointer bg-hemo text-white hover:bg-[#881337]"
              >
                <CreditCard className="mr-2 h-4 w-4"/>
                {loading ? "Redirecting to Stripe..." : `Donate $${finalAmount || 0}`}
              </Button>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500"/>
                Demo mode — redirects to /funding/success
              </p>
            </CardContent>
          </Card>

          {/* Funding History Table */}
          <Card className="border-border bg-card overflow-hidden lg:col-span-2">
            <CardContent className="p-0">
              <div className="border-b border-border px-5 py-4">
                <h2 className="text-base font-semibold text-foreground">Recent Contributions</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-border bg-muted/40 text-xs uppercase text-muted-foreground">
                    <tr>
                      <th className="px-5 py-3 font-medium">Donor</th>
                      <th className="px-5 py-3 font-medium">Amount</th>
                      <th className="px-5 py-3 font-medium">Date</th>
                      <th className="px-5 py-3 text-right font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {funds.map((fund) => (
                      <tr key={fund._id} className="transition hover:bg-muted/20">
                        <td className="px-5 py-3.5">
                          <div className="font-medium text-foreground">{fund.donorName}</div>
                          <div className="text-xs text-muted-foreground">{fund.donorEmail}</div>
                        </td>
                        <td className="px-5 py-3.5 font-semibold text-foreground">${fund.amount}</td>
                        <td className="px-5 py-3.5 text-xs text-muted-foreground">{fund.date}</td>
                        <td className="px-5 py-3.5 text-right">
                          <span className="inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium capitalize text-emerald-600 dark:text-emerald-400">
                            {fund.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
```

---

## File 5: `src/app/funding/success/page.tsx`
Create this file with the exact code below:

```tsx
"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function FundingSuccessPage() {
  const searchParams = useSearchParams();
  const amount = searchParams.get("amount") || "0";
  const sessionId = searchParams.get("session_id") || "demo_session";

  return (
    <section className="flex min-h-[70vh] w-full items-center justify-center bg-background px-4 py-12">
      <Card className="w-full max-w-md border-border bg-card text-center">
        <CardContent className="space-y-5 p-8">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
            <CheckCircle2 className="h-8 w-8"/>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Thank You for Your Support!</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Your donation of <span className="font-semibold text-foreground">${amount}</span> has been recorded.
            </p>
            <p className="mt-1 text-xs text-muted-foreground">Session ID: {sessionId}</p>
          </div>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Link "outline" className="{cn(buttonVariants({" href="/funding" variant: }))}>
              Back to Funding
            </Link>
            <Link "bg-hemo className="{cn(buttonVariants()," hover:bg-[#881337]")} href="/dashboard" text-white>
              Go to Dashboard
            </Link>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
```
