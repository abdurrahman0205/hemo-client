# Hemo Dashboard Setup Instructions

Build the dashboard route structure and UI pages for my Next.js App Router blood donation platform **Hemo** using the **exact** code provided below.

## General Rules
1. Do NOT redesign or rewrite the UI—use the code below as-is.
2. Install any missing Shadcn UI components if not already installed:
   `card`, `button`, `input`, `label`, `badge`, `select`, `table`, `textarea`, `avatar`, `dropdown-menu`, `sonner`
3. Update all route links in `src/components/dashboard/DashboardSidebar.tsx` to match these exact **PascalCase** paths (no hyphens):
   - `/dashboard`
   - `/dashboard/Profile`
   - `/dashboard/MyDonationRequests`
   - `/dashboard/CreateDonationRequest`
   - `/dashboard/AllUsers`
   - `/dashboard/AllBloodDonationRequest`
4. Do NOT modify `src/app/dashboard/layout.tsx`, `src/app/globals.css`, or add role-based access guards yet.
5. Ensure zero TypeScript or import errors.

---

## File 1: `src/app/dashboard/page.tsx`

```tsx
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Droplet,
  Eye,
  Users,
  Wallet,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const RECENT_REQUESTS = [
  {
    id: "1",
    recipient: "Rahat Rahman",
    bloodGroup: "O+",
    location: "Dhaka, Mirpur",
    dateTime: "Dec 28, 2026 • 11:30 AM",
    status: "Pending",
  },
  {
    id: "2",
    recipient: "Sumaiya Akter",
    bloodGroup: "AB+",
    location: "Chattogram, Halishahar",
    dateTime: "Dec 26, 2026 • 09:15 AM",
    status: "In Progress",
  },
  {
    id: "3",
    recipient: "Kamrul Islam",
    bloodGroup: "B-",
    location: "Sylhet, Sadar",
    dateTime: "Dec 24, 2026 • 02:00 PM",
    status: "Done",
  },
];

export default function DashboardOverviewPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Welcome back, John Doe
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage your blood donation requests and platform activities here.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card className="border-border bg-card">
          <CardContent className="flex items-start justify-between p-5">
            <div>
              <p className="text-sm text-muted-foreground">Total Donors</p>
              <p className="mt-1 text-3xl font-bold text-foreground">1,248</p>
              <p className="mt-1 text-xs text-muted-foreground">+24 this week</p>
            </div>
            <Users className="h-5 w-5 text-[#9F1239]"/>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardContent className="flex items-start justify-between p-5">
            <div>
              <p className="text-sm text-muted-foreground">Total Funding</p>
              <p className="mt-1 text-3xl font-bold text-foreground">৳48,500</p>
              <p className="mt-1 text-xs text-muted-foreground">
                ৳6,200 this month
              </p>
            </div>
            <Wallet className="h-5 w-5 text-[#9F1239]"/>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardContent className="flex items-start justify-between p-5">
            <div>
              <p className="text-sm text-muted-foreground">
                Total Blood Requests
              </p>
              <p className="mt-1 text-3xl font-bold text-foreground">342</p>
              <p className="mt-1 text-xs text-muted-foreground">
                18 urgent pending
              </p>
            </div>
            <Droplet className="h-5 w-5 text-[#9F1239]"/>
          </CardContent>
        </Card>
      </div>

      {/* Recent Requests */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle>Recent Donation Requests</CardTitle>
          <CardDescription>
            Latest urgent blood requests submitted by donors and patients.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-xs uppercase">Recipient</TableHead>
                  <TableHead className="text-xs uppercase">
                    Blood Group
                  </TableHead>
                  <TableHead className="text-xs uppercase">Location</TableHead>
                  <TableHead className="text-xs uppercase">
                    Date &amp; Time
                  </TableHead>
                  <TableHead className="text-xs uppercase">Status</TableHead>
                  <TableHead className="text-right text-xs uppercase">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {RECENT_REQUESTS.map((req) => (
                  <TableRow className="border-border" key="{req.id}">
                    <TableCell className="font-medium">
                      {req.recipient}
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-[#9F1239] text-white hover:bg-[#9F1239]">
                        {req.bloodGroup}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {req.location}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {req.dateTime}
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
                          <CheckCircle2 className="h-3 w-3"/> Done
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button aria-label="View request" size="icon" variant="ghost">
                        <Eye className="h-4 w-4 text-muted-foreground"/>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <Button
            variant="outline"
            className="gap-2 border-[#9F1239]/60 text-rose-400 hover:bg-[#9F1239]/15"
            render={<Link href="/dashboard/MyDonationRequests"/>}
          >
            View All My Requests
            <ArrowRight className="h-4 w-4"/>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
```

---

## File 2: `src/app/dashboard/Profile/page.tsx`

```tsx
"use client";

import { useState } from "react";
import { Pencil, Save, X, Droplet } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "John Doe",
    email: "johndoe@example.com",
    role: "Donor",
    status: "Active",
    bloodGroup: "O+",
    district: "Dhaka",
    upazila: "Dhanmondi",
    joinedDate: "October 14, 2024",
    avatar: "",
  });

  const [draft, setDraft] = useState(profile);

  const handleEdit = () => {
    setDraft(profile);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setDraft(profile);
    setIsEditing(false);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile(draft);
    setIsEditing(false);
    toast.success("Profile updated");
  };

  return (
    <div className="mx-auto max-w-3xl">
      <Card className="border-border bg-card">
        <CardHeader className="border-b border-border pb-4">
          <CardTitle className="text-xl font-semibold text-foreground">
            Profile Information
          </CardTitle>
        </CardHeader>

        <CardContent className="pt-6">
          <form onSubmit={handleSave} className="space-y-6">
            {/* Top user row */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16 ring-2 ring-[#9F1239]">
                  <AvatarImage alt="{profile.name}" src="{profile.avatar}"/>
                  <AvatarFallback className="bg-zinc-800 text-lg font-semibold text-white">
                    {profile.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                <div className="space-y-1.5">
                  <h2 className="text-xl font-semibold text-foreground">
                    {profile.name}
                  </h2>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-[#9F1239] text-white hover:bg-[#9F1239]">
                      {profile.role}
                    </Badge>
                    <Badge className="border border-emerald-500/30 bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/20">
                      {profile.status}
                    </Badge>
                  </div>
                </div>
              </div>

              {!isEditing ? (
                <Button className="gap-2 self-start sm:self-auto" onClick="{handleEdit}" type="button" variant="outline">
                  <Pencil className="h-4 w-4"/>
                  Edit Profile
                </Button>
              ) : (
                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <Button className="gap-1.5" onClick="{handleCancel}" type="button" variant="outline">
                    <X className="h-4 w-4"/>
                    Cancel
                  </Button>
                  <Button className="gap-1.5 bg-[#9F1239] text-white hover:bg-[#881337]" type="submit">
                    <Save className="h-4 w-4"/>
                    Save Changes
                  </Button>
                </div>
              )}
            </div>

            <p className="text-sm text-muted-foreground">
              {isEditing
                ? "Edit mode enabled. Update your details and click Save Changes."
                : "Your profile information is currently read-only. Click Edit Profile to make changes."}
            </p>

            {/* Form grid */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input : ? draft.name id="fullName" onChange="{(e)" profile.name} value="{isEditing"> setDraft({ ...draft, name: e.target.value })}
                  disabled={!isEditing}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input disabled id="email" readOnly type="email" value="{profile.email}"/>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bloodGroup">Blood Group</Label>
                <Select : ? draft.bloodGroup onValueChange="{(value)" profile.bloodGroup} value="{isEditing">
                    value && setDraft({ ...draft, bloodGroup: value })
                  }
                  disabled={!isEditing}
                >
                  <SelectTrigger className="w-full" id="bloodGroup">
                    <div className="flex items-center gap-2">
                      <Droplet className="h-4 w-4 text-[#9F1239]"/>
                      <SelectValue placeholder="Select blood group"/>
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    {BLOOD_GROUPS.map((group) => (
                      <SelectItem key="{group}" value="{group}">
                        {group}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="district">District</Label>
                <Input : ? draft.district id="district" onChange="{(e)" profile.district} value="{isEditing">
                    setDraft({ ...draft, district: e.target.value })
                  }
                  disabled={!isEditing}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="upazila">Upazila</Label>
                <Input : ? draft.upazila id="upazila" onChange="{(e)" profile.upazila} value="{isEditing">
                    setDraft({ ...draft, upazila: e.target.value })
                  }
                  disabled={!isEditing}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="joinedDate">Joined Date</Label>
                <Input disabled id="joinedDate" readOnly value="{profile.joinedDate}"/>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
```

---

## File 3: `src/app/dashboard/CreateDonationRequest/page.tsx`

```tsx
"use client";

import { useState } from "react";
import { AlertTriangle, Droplet, Lock } from "lucide-react";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const DISTRICTS = [
  "Dhaka",
  "Tangail",
  "Chattogram",
  "Sylhet",
  "Rajshahi",
  "Khulna",
];
const UPAZILAS = [
  "Dhanmondi",
  "Mirpur",
  "Tangail Sadar",
  "Halishahar",
  "Sylhet Sadar",
  "Boalia",
];

export default function CreateDonationRequestPage() {
  const [bloodGroup, setBloodGroup] = useState("");
  const [district, setDistrict] = useState("");
  const [upazila, setUpazila] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.success("Donation request created (mock)");
  };

  return (
    <div className="mx-auto max-w-3xl">
      <Card className="border-border bg-card">
        <CardHeader className="border-b border-border pb-4">
          <CardTitle className="text-xl font-semibold text-foreground">
            Create Donation Request
          </CardTitle>
          <CardDescription>
            Fill in the details below to request urgent blood donation.
          </CardDescription>
        </CardHeader>

        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="requesterName">Requester Name</Label>
                <div className="relative">
                  <Input className="pr-9" defaultValue="John Doe" disabled id="requesterName"/>
                  <Lock className="pointer-events-none absolute right-3 top-2.5 h-4 w-4 text-muted-foreground"/>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="requesterEmail">Requester Email</Label>
                <div className="relative">
                  <Input className="pr-9" defaultValue="johndoe@example.com" disabled id="requesterEmail" type="email"/>
                  <Lock className="pointer-events-none absolute right-3 top-2.5 h-4 w-4 text-muted-foreground"/>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="recipientName">Recipient Name</Label>
                <Input id="recipientName" name="recipientName" placeholder="Enter recipient's full name" required/>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bloodGroup">Blood Group</Label>
                <Select onValueChange="{(value)" value="{bloodGroup}"> value && setBloodGroup(value)}
                >
                  <SelectTrigger className="w-full" id="bloodGroup">
                    <SelectValue placeholder="Select blood group"/>
                  </SelectTrigger>
                  <SelectContent>
                    {BLOOD_GROUPS.map((group) => (
                      <SelectItem key="{group}" value="{group}">
                        {group}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="district">Recipient District</Label>
                <Select onValueChange="{(value)" value="{district}"> value && setDistrict(value)}
                >
                  <SelectTrigger className="w-full" id="district">
                    <SelectValue placeholder="Select district"/>
                  </SelectTrigger>
                  <SelectContent>
                    {DISTRICTS.map((item) => (
                      <SelectItem key="{item}" value="{item}">
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="upazila">Recipient Upazila</Label>
                <Select onValueChange="{(value)" value="{upazila}"> value && setUpazila(value)}
                >
                  <SelectTrigger className="w-full" id="upazila">
                    <SelectValue placeholder="Select upazila"/>
                  </SelectTrigger>
                  <SelectContent>
                    {UPAZILAS.map((item) => (
                      <SelectItem key="{item}" value="{item}">
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="hospitalName">Hospital Name</Label>
                <Input id="hospitalName" name="hospitalName" placeholder="e.g. Dhaka Medical College Hospital" required/>
              </div>

              <div className="space-y-2">
                <Label htmlFor="donationDate">Donation Date</Label>
                <Input id="donationDate" name="donationDate" required type="date"/>
              </div>

              <div className="space-y-2">
                <Label htmlFor="fullAddress">Full Address</Label>
                <Input id="fullAddress" name="fullAddress" placeholder="Enter detailed hospital or donation address" required/>
              </div>

              <div className="space-y-2">
                <Label htmlFor="donationTime">Donation Time</Label>
                <Input id="donationTime" name="donationTime" required type="time"/>
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="requestMessage">Request Message / Reason</Label>
                <Textarea id="requestMessage" name="requestMessage" placeholder="Provide brief details about the patient's condition, required units, contact number, or any specific requirements..." required rows="{4}"/>
              </div>
            </div>

            {/* Footer actions */}
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 rounded-md border border-amber-500/20 bg-amber-500/10 px-3 py-2 text-xs text-amber-400">
                <AlertTriangle className="h-4 w-4 shrink-0"/>
                <span>
                  Ensure all contact details and hospital location are accurate.
                </span>
              </div>

              <Button className="gap-2 bg-[#9F1239] text-white hover:bg-[#881337]" type="submit">
                <Droplet className="h-4 w-4"/>
                Request Blood
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
```

---

## File 4: `src/app/dashboard/MyDonationRequests/page.tsx`

```tsx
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
          <CheckCircle2 className="h-3 w-3"/>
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
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground"/>
            <Input onChange="{(e)" placeholder="Search recipient..." value="{search}"> setSearch(e.target.value)}
              className="pl-9"
            />
          </div>

          <Select onValueChange="{(value)" value="{statusFilter}"> value && setStatusFilter(value)}
          >
            <SelectTrigger className="w-40">
              <SelectValue placeholder="All Statuses"/>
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
            render={<Link href="/dashboard/CreateDonationRequest"/>}
          >
            <Plus className="h-4 w-4"/>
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
                <TableRow className="border-border" key="{req.id}">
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
                    <StatusBadge status="{req.status}"/>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button aria-label="View request" className="h-8 w-8 text-muted-foreground hover:text-foreground" size="icon" variant="ghost">
                        <Eye className="h-4 w-4"/>
                      </Button>
                      <Button aria-label="Edit request" className="h-8 w-8 text-muted-foreground hover:text-foreground" size="icon" variant="ghost">
                        <Pencil className="h-4 w-4"/>
                      </Button>
                      <Button aria-label="Delete request" className="h-8 w-8 text-muted-foreground hover:text-rose-400" size="icon" variant="ghost">
                        <Trash2 className="h-4 w-4"/>
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell className="py-8 text-center text-sm text-muted-foreground" colSpan="{6}">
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
```

---

## File 5: `src/app/dashboard/AllUsers/page.tsx`

```tsx
"use client";

import { useMemo, useState } from "react";
import { MoreHorizontal, Plus, Search } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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

type UserRole = "Admin" | "Volunteer" | "Donor";
type UserStatus = "Active" | "Blocked";

interface MockUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  joined: string;
}

const INITIAL_USERS: MockUser[] = [
  {
    id: "1",
    name: "Arif Hossain",
    email: "arif.hossain@example.com",
    role: "Admin",
    status: "Active",
    joined: "Oct 12, 2024",
  },
  {
    id: "2",
    name: "Sarah Islam",
    email: "sarah.islam@example.com",
    role: "Volunteer",
    status: "Active",
    joined: "Nov 05, 2024",
  },
  {
    id: "3",
    name: "Tanvir Ahmed",
    email: "tanvir.ahmed@example.com",
    role: "Donor",
    status: "Active",
    joined: "Jan 18, 2025",
  },
  {
    id: "4",
    name: "Nusrat Jahan",
    email: "nusrat.jahan@example.com",
    role: "Donor",
    status: "Blocked",
    joined: "Feb 20, 2025",
  },
  {
    id: "5",
    name: "Kamrul Hasan",
    email: "kamrul.hasan@example.com",
    role: "Volunteer",
    status: "Active",
    joined: "Mar 02, 2025",
  },
];

export default function AllUsersPage() {
  const [users, setUsers] = useState<MockUser[]>(INITIAL_USERS);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchSearch =
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase());
      const matchRole = roleFilter === "All" || u.role === roleFilter;
      const matchStatus = statusFilter === "All" || u.status === statusFilter;
      return matchSearch && matchRole && matchStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  const toggleStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === "Active" ? "Blocked" : "Active" }
          : u
      )
    );
    toast.success("User status updated (mock)");
  };

  const changeRole = (id: string, role: UserRole) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, role } : u)));
    toast.success(`Role updated to ${role} (mock)`);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            All Users
          </h1>
          <Badge className="text-muted-foreground" variant="outline">
            {users.length} Users
          </Badge>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative w-full sm:w-56">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground"/>
            <Input onChange="{(e)" placeholder="Search users..." value="{search}"> setSearch(e.target.value)}
              className="pl-9"
            />
          </div>

          <Select onValueChange="{(v)" value="{roleFilter}"> v && setRoleFilter(v)}
          >
            <SelectTrigger className="w-36">
              <SelectValue placeholder="All Roles"/>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Roles</SelectItem>
              <SelectItem value="Admin">Admin</SelectItem>
              <SelectItem value="Volunteer">Volunteer</SelectItem>
              <SelectItem value="Donor">Donor</SelectItem>
            </SelectContent>
          </Select>

          <Select onValueChange="{(v)" value="{statusFilter}"> v && setStatusFilter(v)}
          >
            <SelectTrigger className="w-40">
              <SelectValue placeholder="All Status"/>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">Active &amp; Blocked</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Blocked">Blocked</SelectItem>
            </SelectContent>
          </Select>

          <Button className="gap-1.5 bg-[#9F1239] text-white hover:bg-[#881337]">
            <Plus className="h-4 w-4"/>
            Add User
          </Button>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="text-xs uppercase">User</TableHead>
              <TableHead className="text-xs uppercase">Email</TableHead>
              <TableHead className="text-xs uppercase">Role</TableHead>
              <TableHead className="text-xs uppercase">Status</TableHead>
              <TableHead className="text-xs uppercase">Joined</TableHead>
              <TableHead className="text-right text-xs uppercase">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.map((u) => (
              <TableRow className="border-border" key="{u.id}">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-zinc-800 text-xs text-white">
                        {u.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium text-foreground">{u.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{u.email}</TableCell>
                <TableCell>
                  {u.role === "Admin" && (
                    <Badge className="border border-[#9F1239]/40 bg-[#9F1239]/20 text-rose-400">
                      Admin
                    </Badge>
                  )}
                  {u.role === "Volunteer" && (
                    <Badge className="border border-indigo-500/30 bg-indigo-500/15 text-indigo-400">
                      Volunteer
                    </Badge>
                  )}
                  {u.role === "Donor" && (
                    <Badge className="text-muted-foreground" variant="outline">
                      Donor
                    </Badge>
                  )}
                </TableCell>
                <TableCell>
                  {u.status === "Active" ? (
                    <Badge className="border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
                      Active
                    </Badge>
                  ) : (
                    <Badge className="border border-rose-500/30 bg-rose-500/15 text-rose-400">
                      Blocked
                    </Badge>
                  )}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {u.joined}
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={<Button size="icon" variant="ghost"/>}
                    >
                      <MoreHorizontal className="h-4 w-4"/>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick="{()"> toggleStatus(u.id)}
                        className="text-rose-400 focus:text-rose-400"
                      >
                        {u.status === "Active" ? "Block User" : "Unblock User"}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick="{()"> changeRole(u.id, "Volunteer")}
                      >
                        Make Volunteer
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick="{()"> changeRole(u.id, "Admin")}>
                        Make Admin
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
```

---

## File 6: `src/app/dashboard/AllBloodDonationRequest/page.tsx`

```tsx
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
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground"/>
            <Input onChange="{(e)" placeholder="Search recipient or hospital..." value="{search}"> setSearch(e.target.value)}
              className="pl-9"
            />
          </div>

          <Select onValueChange="{(v)" value="{bloodGroup}"> v && setBloodGroup(v)}
          >
            <SelectTrigger className="w-36">
              <SelectValue placeholder="All Blood Groups"/>
            </SelectTrigger>
            <SelectContent>
              {BLOOD_GROUPS.map((g) => (
                <SelectItem key="{g}" value="{g}">
                  {g === "All" ? "All Blood Groups" : g}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select onValueChange="{(v)" value="{status}"> v && setStatus(v)}>
            <SelectTrigger className="w-36">
              <SelectValue placeholder="All Statuses"/>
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
              <TableRow className="border-border" key="{req.id}">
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
                      <CheckCircle2 className="h-3 w-3"/> Done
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
                      <Eye className="h-4 w-4 text-muted-foreground"/>
                    </Button>
                    <Button aria-label="Edit" size="icon" variant="ghost">
                      <Pencil className="h-4 w-4 text-muted-foreground"/>
                    </Button>
                    <Button aria-label="Delete" size="icon" variant="ghost">
                      <Trash2 className="h-4 w-4 text-muted-foreground hover:text-rose-400"/>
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
```
