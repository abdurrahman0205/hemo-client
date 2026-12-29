"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Eye, Pencil, Search, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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

const ALL_REQUESTS = [
  {
    id: "1",
    recipient: "Rahat Rahman",
    bloodGroup: "O+",
    location: "Dhaka Medical College Hospital, Dhaka",
    dateTime: "Dec 30, 2026 • 11:30 AM",
    donorInfo: "Pending assignment",
    status: "Pending" as RequestStatus,
  },
  {
    id: "2",
    recipient: "Sumaiya Akter",
    bloodGroup: "AB+",
    location: "Chittagong General Hospital, Halishahar",
    dateTime: "Dec 28, 2026 • 09:15 AM",
    donorInfo: "Tanvir Alam (Volunteer)",
    status: "In Progress" as RequestStatus,
  },
  {
    id: "3",
    recipient: "Kamrul Islam",
    bloodGroup: "B-",
    location: "Sylhet Sadar Hospital, Sylhet",
    dateTime: "Dec 24, 2026 • 02:00 PM",
    donorInfo: "Asif Hasan (Donor)",
    status: "Done" as RequestStatus,
  },
  {
    id: "4",
    recipient: "Nusrat Jahan",
    bloodGroup: "A+",
    location: "Rajshahi Medical Hospital, Boalia",
    dateTime: "Dec 20, 2026 • 04:45 PM",
    donorInfo: "Canceled by Requester",
    status: "Canceled" as RequestStatus,
  },
  {
    id: "5",
    recipient: "Tahmid Hassan",
    bloodGroup: "B+",
    location: "Tangail General Hospital, Sadar",
    dateTime: "Dec 18, 2026 • 10:00 AM",
    donorInfo: "Pending assignment",
    status: "Pending" as RequestStatus,
  },
];

const BLOOD_GROUPS = ["All", "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function AllBloodDonationRequestPage() {
  const [search, setSearch] = useState("");
  const [bloodGroup, setBloodGroup] = useState("All");
  const [status, setStatus] = useState("All");

  const filtered = useMemo(() => {
    return ALL_REQUESTS.filter((r) => {
      const matchSearch =
        r.recipient.toLowerCase().includes(search.toLowerCase()) ||
        r.location.toLowerCase().includes(search.toLowerCase());
      const matchGroup = bloodGroup === "All" || r.bloodGroup === bloodGroup;
      const matchStatus = status === "All" || r.status === status;
      return matchSearch && matchGroup && matchStatus;
    });
  }, [search, bloodGroup, status]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            All Blood Donation Requests
          </h1>
          <Badge className="text-muted-foreground" variant="outline">
            {ALL_REQUESTS.length} Requests
          </Badge>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative w-full sm:w-56">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search recipient or hospital..."
              value={search}
              className="pl-9"
            />
          </div>

          <Select
            onValueChange={(v) => v && setBloodGroup(v)}
            value={bloodGroup}
          >
            <SelectTrigger className="w-36">
              <SelectValue placeholder="All Blood Groups" />
            </SelectTrigger>
            <SelectContent>
              {BLOOD_GROUPS.map((g) => (
                <SelectItem key={g} value={g}>
                  {g === "All" ? "All Blood Groups" : g}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select onValueChange={(v) => v && setStatus(v)} value={status}>
            <SelectTrigger className="w-36">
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
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="text-xs uppercase">Recipient</TableHead>
              <TableHead className="text-xs uppercase">Blood Group</TableHead>
              <TableHead className="text-xs uppercase">Location</TableHead>
              <TableHead className="text-xs uppercase">
                Date &amp; Time
              </TableHead>
              <TableHead className="text-xs uppercase">Donor Info</TableHead>
              <TableHead className="text-xs uppercase">Status</TableHead>
              <TableHead className="text-right text-xs uppercase">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((req) => (
              <TableRow className="border-border" key={req.id}>
                <TableCell className="font-medium text-foreground">
                  {req.recipient}
                </TableCell>
                <TableCell>
                  <Badge className="bg-[#9F1239] text-white hover:bg-[#9F1239]">
                    {req.bloodGroup}
                  </Badge>
                </TableCell>
                <TableCell className="max-w-[220px] text-muted-foreground">
                  {req.location}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {req.dateTime}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {req.donorInfo}
                </TableCell>
                <TableCell>
                  {req.status === "Pending" && (
                    <Badge className="border border-amber-500/30 bg-amber-500/15 text-amber-400">
                      Pending
                    </Badge>
                  )}
                  {req.status === "In Progress" && (
                    <Badge className="border border-blue-500/30 bg-blue-500/15 text-blue-400">
                      In Progress
                    </Badge>
                  )}
                  {req.status === "Done" && (
                    <Badge className="gap-1 border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" /> Done
                    </Badge>
                  )}
                  {req.status === "Canceled" && (
                    <Badge className="border border-zinc-600/40 bg-zinc-700/30 text-zinc-400">
                      Canceled
                    </Badge>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button aria-label="View" size="icon" variant="ghost">
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    </Button>
                    <Button aria-label="Edit" size="icon" variant="ghost">
                      <Pencil className="h-4 w-4 text-muted-foreground" />
                    </Button>
                    <Button aria-label="Delete" size="icon" variant="ghost">
                      <Trash2 className="h-4 w-4 text-muted-foreground hover:text-rose-400" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className="flex items-center justify-between border-t border-border px-4 py-3 text-xs text-muted-foreground">
          <span>
            Showing {filtered.length} of {ALL_REQUESTS.length} requests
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
