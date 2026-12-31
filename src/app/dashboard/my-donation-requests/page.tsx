"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Eye, Pencil, Plus, Search, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type RequestStatus = "Pending" | "In Progress" | "Done" | "Canceled";

interface DonationRequest {
  id: string;
  recipient: string;
  bloodGroup: string;
  district: string;
  upazila: string;
  dateTime: string;
  status: RequestStatus;
}

const MOCK_REQUESTS: DonationRequest[] = [
  {
    id: "1",
    recipient: "Rahat Rahman",
    bloodGroup: "O+",
    district: "Dhaka",
    upazila: "Mirpur",
    dateTime: "Dec 30, 2026 • 11:30 AM",
    status: "Pending",
  },
  {
    id: "2",
    recipient: "Sumaiya Akter",
    bloodGroup: "AB+",
    district: "Chattogram",
    upazila: "Halishahar",
    dateTime: "Dec 28, 2026 • 09:15 AM",
    status: "In Progress",
  },
  {
    id: "3",
    recipient: "Kamrul Islam",
    bloodGroup: "B-",
    district: "Sylhet",
    upazila: "Sadar",
    dateTime: "Dec 24, 2026 • 02:00 PM",
    status: "Done",
  },
  {
    id: "4",
    recipient: "Nusrat Jahan",
    bloodGroup: "A+",
    district: "Rajshahi",
    upazila: "Boalia",
    dateTime: "Dec 20, 2026 • 04:45 PM",
    status: "Canceled",
  },
  {
    id: "5",
    recipient: "Tanvir Ahmed",
    bloodGroup: "O-",
    district: "Khulna",
    upazila: "Khalishpur",
    dateTime: "Dec 18, 2026 • 10:00 AM",
    status: "Done",
  },
];

function StatusBadge({ status }: { status: RequestStatus }) {
  switch (status) {
    case "Pending":
      return (
        <Badge className="border border-amber-500/30 bg-amber-500/15 text-amber-400 hover:bg-amber-500/15">
          Pending
        </Badge>
      );
    case "In Progress":
      return (
        <Badge className="border border-blue-500/30 bg-blue-500/15 text-blue-400 hover:bg-blue-500/15">
          In Progress
        </Badge>
      );
    case "Done":
      return (
        <Badge className="gap-1 border border-emerald-500/30 bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/15">
          <CheckCircle2 className="h-3 w-3" />
          Done
        </Badge>
      );
    case "Canceled":
      return (
        <Badge className="border border-zinc-600/40 bg-zinc-700/30 text-zinc-400 hover:bg-zinc-700/30">
          Canceled
        </Badge>
      );
  }
}

export default function MyDonationRequestsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredRequests = useMemo(() => {
    return MOCK_REQUESTS.filter((item) => {
      const matchesSearch = item.recipient
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  return (
    <div className="space-y-5">
      {/* Top toolbar */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            My Donation Requests
          </h1>
          <Badge className="text-muted-foreground" variant="outline">
            {MOCK_REQUESTS.length} Requests
          </Badge>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative w-full sm:w-56">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search recipient..."
              value={search}
              className="pl-9"
            />
          </div>

          <Select
            onValueChange={(value) => value && setStatusFilter(value)}
            value={statusFilter}
          >
            <SelectTrigger className="w-40">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Statuses</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="In Progress">In Progress</SelectItem>
              <SelectItem value="Done">Done</SelectItem>
              <SelectItem value="Canceled">Canceled</SelectItem>
            </SelectContent>
          </Select>

          <Button
            className="gap-1.5 bg-[#9F1239] text-white hover:bg-[#881337]"
            render={<Link href="/dashboard/create-donation-request" />}
          >
            <Plus className="h-4 w-4" />
            New Request
          </Button>
        </div>
      </div>

      {/* Table container */}
      <div className="overflow-hidden rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">
                Recipient
              </TableHead>
              <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">
                Blood Group
              </TableHead>
              <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">
                Location
              </TableHead>
              <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">
                Date &amp; Time
              </TableHead>
              <TableHead className="text-xs uppercase tracking-wider text-muted-foreground">
                Status
              </TableHead>
              <TableHead className="text-right text-xs uppercase tracking-wider text-muted-foreground">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredRequests.length > 0 ? (
              filteredRequests.map((req) => (
                <TableRow className="border-border" key={req.id}>
                  <TableCell className="font-medium text-foreground">
                    {req.recipient}
                  </TableCell>
                  <TableCell>
                    <Badge className="bg-[#9F1239] text-white hover:bg-[#9F1239]">
                      {req.bloodGroup}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {req.district}, {req.upazila}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {req.dateTime}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={req.status} />
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        aria-label="View request"
                        className="h-8 w-8 text-muted-foreground hover:text-foreground"
                        size="icon"
                        variant="ghost"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        aria-label="Edit request"
                        className="h-8 w-8 text-muted-foreground hover:text-foreground"
                        size="icon"
                        variant="ghost"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        aria-label="Delete request"
                        className="h-8 w-8 text-muted-foreground hover:text-rose-400"
                        size="icon"
                        variant="ghost"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  className="py-8 text-center text-sm text-muted-foreground"
                  colSpan={6}
                >
                  No matching donation requests found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        {/* Footer pagination */}
        <div className="flex items-center justify-between border-t border-border px-4 py-3 text-xs text-muted-foreground">
          <span>
            Showing {filteredRequests.length} of {MOCK_REQUESTS.length} requests
          </span>
          <div className="flex items-center gap-2">
            <Button disabled size="sm" variant="outline">
              Previous
            </Button>
            <Button disabled size="sm" variant="outline">
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
