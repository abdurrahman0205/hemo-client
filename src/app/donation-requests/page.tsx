"use client";

import { useEffect, useMemo, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import DonationRequestCard, {
  type BloodRequest,
} from "@/components/cards/DonationRequestCard";
import { getData } from "@/lib/core/client";

const BLOOD_GROUPS = ["All", "O-", "O+", "A+", "A-", "B+", "B-", "AB+", "AB-"];

const DonationRequestsPage = () => {
  const [requests, setRequests] = useState<BloodRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedGroup, setSelectedGroup] = useState("All");
  const [sortBy, setSortBy] = useState("soonest");

  useEffect(() => {
    const loadRequests = async () => {
      try {
        const data = await getData(`${process.env.BASE_API_URL}/donation-request`);
        setRequests(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to fetch donation requests:", err);
      } finally {
        setLoading(false);
      }
    };

    loadRequests();
  }, []);

  const filteredRequests = useMemo(() => {
    const filtered = requests.filter(
      (req) => selectedGroup === "All" || req.bloodGroup === selectedGroup
    );

    if (sortBy === "soonest") {
      return [...filtered].sort((a, b) =>
        a.donationDate.localeCompare(b.donationDate)
      );
    }
    return filtered;
  }, [requests, selectedGroup, sortBy]);

  return (
    <section className="w-full bg-background py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Page Heading */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Blood Donation Requests
          </h1>
          <p className="mt-1 text-sm text-muted-foreground sm:text-base">
            All blood donation requests from the community
          </p>
        </div>

        {/* Filter Bar */}
        <Card className="mb-8 border-border bg-card">
          <CardContent className="flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-sm text-muted-foreground">
              Showing{" "}
              <span className="font-semibold text-foreground">
                {filteredRequests.length}
              </span>{" "}
              request{filteredRequests.length !== 1 ? "s" : ""}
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
                      "cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition",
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
                  className="h-8 cursor-pointer rounded-md border border-input bg-background px-2 text-xs text-foreground dark:bg-[#161013]"
                >
                  <option value="soonest">Soonest Date</option>
                  <option value="default">Default Order</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Loading / Empty / Grid */}
        {loading ? (
          <p className="py-16 text-center text-sm text-muted-foreground">
            Loading donation requests...
          </p>
        ) : filteredRequests.length === 0 ? (
          <Card className="border-dashed border-border bg-card">
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <p className="text-sm font-medium text-foreground">
                No requests found for {selectedGroup}.
              </p>
              <button
                type="button"
                onClick={() => setSelectedGroup("All")}
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "mt-4 cursor-pointer"
                )}
              >
                Show All Requests
              </button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredRequests.map((req) => (
              <DonationRequestCard key={req._id} request={req} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default DonationRequestsPage;
