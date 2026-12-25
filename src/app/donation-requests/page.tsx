"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, Calendar, Clock, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type BloodRequest = {
  id: string;
  recipientName: string;
  bloodGroup: string;
  district: string;
  upazila: string;
  hospitalName: string;
  fullAddress: string;
  donationDate: string;
  donationTime: string;
  requestMessage: string;
  status: "pending" | "inprogress" | "done" | "canceled";
};

const BLOOD_GROUPS = ["All", "O-", "O+", "A+", "A-", "B+", "B-", "AB+", "AB-"];

// Demo pending requests (replace with backend API fetch later)
const DEMO_REQUESTS: BloodRequest[] = [
  {
    id: "req-1",
    recipientName: "Karima Begum",
    bloodGroup: "O-",
    district: "Tangail",
    upazila: "Tangail Sadar",
    hospitalName: "Tangail General Hospital",
    fullAddress: "Ward 4, Bed 14, Hospital Road, Tangail",
    donationDate: "2026-12-26",
    donationTime: "02:30 PM",
    requestMessage:
      "Emergency C-section. Family members are actively looking for an O- donor as soon as possible.",
    status: "pending",
  },
  {
    id: "req-2",
    recipientName: "Abdur Rahim",
    bloodGroup: "A+",
    district: "Tangail",
    upazila: "Mirzapur",
    hospitalName: "Kumudini Hospital",
    fullAddress: "Orthopedic Unit, Mirzapur, Tangail",
    donationDate: "2026-12-27",
    donationTime: "09:00 AM",
    requestMessage:
      "Scheduled orthopedic surgery tomorrow morning. Compatible donor needed.",
    status: "pending",
  },
  {
    id: "req-3",
    recipientName: "Sumaiya Akter",
    bloodGroup: "B-",
    district: "Tangail",
    upazila: "Tangail Sadar",
    hospitalName: "Sheikh Hasina Medical College",
    fullAddress: "Medicine Ward, Floor 3, Tangail",
    donationDate: "2026-12-26",
    donationTime: "08:00 PM",
    requestMessage:
      "Platelet count is low due to dengue. Urgently need B- whole blood.",
    status: "pending",
  },
  {
    id: "req-4",
    recipientName: "Farhan Tanvir",
    bloodGroup: "AB+",
    district: "Dhaka",
    upazila: "Dhanmondi",
    hospitalName: "Dhaka Medical College Hospital",
    fullAddress: "New Building, Floor 5, Dhaka",
    donationDate: "2026-12-28",
    donationTime: "10:30 AM",
    requestMessage:
      "Routine monthly thalassemia transfusion. Regular donor is unavailable.",
    status: "pending",
  },
  {
    id: "req-5",
    recipientName: "Mazharul Islam",
    bloodGroup: "O+",
    district: "Tangail",
    upazila: "Tangail Sadar",
    hospitalName: "Tangail General Hospital",
    fullAddress: "OT Complex, Tangail Sadar",
    donationDate: "2026-12-27",
    donationTime: "08:30 AM",
    requestMessage:
      "Heart surgery scheduled. One donor confirmed, one more donor needed.",
    status: "pending",
  },
];

const DonationRequestsPage = () => {
  const [selectedGroup, setSelectedGroup] = useState("All");
  const [sortBy, setSortBy] = useState("soonest");

  const pendingRequests = useMemo(() => {
    const filtered = DEMO_REQUESTS.filter(
      (req) =>
        req.status === "pending" &&
        (selectedGroup === "All" || req.bloodGroup === selectedGroup)
    );

    if (sortBy === "soonest") {
      return [...filtered].sort((a, b) =>
        a.donationDate.localeCompare(b.donationDate)
      );
    }
    return filtered;
  }, [selectedGroup, sortBy]);

  // First pending request becomes the highlighted spotlight card
  const featuredRequest = pendingRequests[0];
  const remainingRequests = pendingRequests.slice(1);

  return (
    <section className="w-full bg-background py-10 sm:py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Page Heading */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Blood Donation Requests
          </h1>
          <p className="mt-1 text-sm text-muted-foreground sm:text-base">
            Active pending requests from patients needing community assistance
          </p>
        </div>

        {/* Filter Bar */}
        <Card className="mb-8 border-border bg-card">
          <CardContent className="flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-sm text-muted-foreground">
              Showing{" "}
              <span className="font-semibold text-foreground">
                {pendingRequests.length}
              </span>{" "}
              active pending request{pendingRequests.length !== 1 ? "s" : ""}
            </p>

            <div className="flex flex-wrap items-center gap-2">
              {BLOOD_GROUPS.map((group) => {
                const isActive = selectedGroup === group;
                return (
                  <button
                    key={group}
                    type="button"
                    onClick={() => setSelectedGroup(group)}
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs font-medium transition",
                      isActive
                        ? "border-hemo bg-hemo text-white"
                        : "border-border bg-background text-foreground hover:border-hemo/50"
                    )}
                  >
                    {group}
                  </button>
                );
              })}

              <div className="ml-auto flex items-center gap-2 pl-2 text-xs text-muted-foreground">
                <span>Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="h-8 rounded-md border border-input bg-background px-2 text-xs text-foreground dark:bg-[#161013]"
                >
                  <option value="soonest">Soonest Date</option>
                  <option value="default">Default Order</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Empty State */}
        {!featuredRequest ? (
          <Card className="border-dashed border-border bg-card">
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <p className="text-sm font-medium text-foreground">
                No pending requests found for {selectedGroup}.
              </p>
              <button
                type="button"
                onClick={() => setSelectedGroup("All")}
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "mt-4"
                )}
              >
                Show All Requests
              </button>
            </CardContent>
          </Card>
        ) : (
          /* Asymmetric Bento Spotlight Layout */
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Column: Tall Featured Crimson Request Card */}
            <div className="lg:col-span-5">
              <Card className="bg-hemo-gradient flex h-full flex-col justify-between overflow-hidden border-white/10 text-white shadow-lg dark:border-rose-900/40">
                <CardHeader className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-semibold tracking-widest text-rose-200 uppercase">
                      Featured Request
                    </span>
                    <Badge
                      variant="outline"
                      className="rounded-full border-white/25 bg-white/10 text-[11px] font-medium text-white uppercase"
                    >
                      ● {featuredRequest.status}
                    </Badge>
                  </div>

                  {/* Large Blood Group Box */}
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-white/70 bg-white/10 text-3xl font-bold tracking-tight text-white">
                    {featuredRequest.bloodGroup}
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold leading-snug text-white">
                      {featuredRequest.recipientName}
                    </h2>
                    <p className="mt-1 text-sm text-rose-100/90">
                      Needs {featuredRequest.bloodGroup} blood donation
                    </p>
                  </div>
                </CardHeader>

                <CardContent className="space-y-3 text-sm text-rose-50/90">
                  <p className="flex items-start gap-2">
                    <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-rose-200" />
                    <span>{featuredRequest.hospitalName}</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rose-200" />
                    <span>
                      {featuredRequest.upazila}, {featuredRequest.district}
                    </span>
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-rose-200" />
                      {featuredRequest.donationDate}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-rose-200" />
                      {featuredRequest.donationTime}
                    </span>
                  </div>

                  <p className="pt-2 text-xs leading-relaxed text-rose-100/85">
                    {featuredRequest.requestMessage}
                  </p>
                </CardContent>

                <CardFooter className="pt-4">
                  <Link
                    href={`/donation-requests/${featuredRequest.id}`}
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "w-full bg-white font-semibold text-[#7A1328] hover:bg-rose-50"
                    )}
                  >
                    View Details
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </CardFooter>
              </Card>
            </div>

            {/* Right Column: 2-Column Grid of Other Pending Requests */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {remainingRequests.map((req) => (
                <Card
                  key={req.id}
                  className="flex h-full flex-col border-border bg-card transition hover:border-hemo/40 hover:shadow-sm"
                >
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                    <Badge
                      variant="secondary"
                      className="rounded-full bg-rose-50 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-hemo uppercase dark:bg-rose-950/60 dark:text-rose-300"
                    >
                      {req.status}
                    </Badge>

                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-hemo text-sm font-bold text-white">
                      {req.bloodGroup}
                    </div>
                  </CardHeader>

                  <CardContent className="flex-1 space-y-2">
                    <h3 className="text-base font-semibold text-foreground">
                      {req.recipientName}
                    </h3>

                    <div className="space-y-1 text-xs text-muted-foreground">
                      <p className="flex items-center gap-1.5">
                        <Building2 className="h-3.5 w-3.5 shrink-0 text-hemo dark:text-rose-400" />
                        <span className="truncate">{req.hospitalName}</span>
                      </p>
                      <p className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-hemo dark:text-rose-400" />
                        <span>
                          {req.upazila}, {req.district}
                        </span>
                      </p>
                      <p className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 shrink-0 text-hemo dark:text-rose-400" />
                        <span>
                          {req.donationDate} • {req.donationTime}
                        </span>
                      </p>
                    </div>

                    <p className="line-clamp-2 pt-1 text-xs leading-relaxed text-muted-foreground">
                      {req.requestMessage}
                    </p>
                  </CardContent>

                  <CardFooter className="pt-2">
                    <Link
                      href={`/donation-requests/${req.id}`}
                      className={cn(
                        buttonVariants({ variant: "link" }),
                        "h-auto p-0 text-xs font-semibold text-hemo hover:text-hemo-dark dark:text-rose-400 dark:hover:text-rose-300"
                      )}
                    >
                      View Details
                      <ArrowRight className="ml-1 h-3.5 w-3.5" />
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default DonationRequestsPage;
