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
                              <Button
                                onClick={() => updateStatus(req._id, "done")}
                                size="sm"
                                type="button"
                                variant="outline"
                                className="h-7 cursor-pointer border-emerald-500/40 px-2 text-xs text-emerald-500 hover:bg-emerald-500/10"
                              >
                                <Check className="mr-1 h-3 w-3" /> Done
                              </Button>
                              <Button
                                onClick={() => updateStatus(req._id, "canceled")}
                                size="sm"
                                type="button"
                                variant="outline"
                                className="h-7 cursor-pointer border-red-500/40 px-2 text-xs text-red-500 hover:bg-red-500/10"
                              >
                                <X className="mr-1 h-3 w-3" /> Cancel
                              </Button>
                            </>
                          )}
                          <Link
                            href={`/donation-requests/${req._id}`}
                            className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-7 px-2 text-xs")}
                            title="View"
                          >
                            <Eye className="h-3.5 w-3.5" />
                          </Link>
                          {isAdmin && (
                            <>
                              <Link
                                href={`/dashboard/update-donation-request/${req._id}`}
                                className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-7 px-2 text-xs")}
                                title="Edit"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                              </Link>
                              <Button
                                onClick={() => handleDelete(req._id)}
                                size="sm"
                                type="button"
                                variant="outline"
                                className="h-7 cursor-pointer border-red-500/40 px-2 text-xs text-red-500 hover:bg-red-500/10"
                                title="Delete"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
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
          <Button disabled={page === 1} onClick={() => setPage((p) => p - 1)} size="sm" type="button" variant="outline" className="cursor-pointer">Previous</Button>
          <span className="text-xs text-muted-foreground">Page {page} of {totalPages}</span>
          <Button disabled={page === totalPages} onClick={() => setPage((p) => p + 1)} size="sm" type="button" variant="outline" className="cursor-pointer">Next</Button>
        </div>
      )}
    </div>
  );
}
