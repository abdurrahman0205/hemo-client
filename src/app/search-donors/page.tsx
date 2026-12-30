"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Search, SlidersHorizontal, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import DonorCard, { type Donor } from "@/components/cards/DonorCard";
import { getDistricts, getUpazilasByDistrict } from "@/lib/bdLocations";

const BLOOD_GROUPS = ["All", "O-", "O+", "A+", "A-", "B+", "B-", "AB+", "AB-"];

// Demo donors (hemo-backend রেডি হলে API fetch দিয়ে রিপ্লেস করবে)
const DEMO_DONORS: Donor[] = [
  {
    id: "d-1",
    name: "Ayesha Rahman",
    email: "ayesha.rahman@example.com",
    bloodGroup: "O+",
    district: "Tangail",
    upazila: "Tangail Sadar",
    lastDonation: "Aug 14, 2026",
    available: true,
  },
  {
    id: "d-2",
    name: "Kamrul Islam",
    email: "kamrul.islam@example.com",
    bloodGroup: "B-",
    district: "Tangail",
    upazila: "Mirzapur",
    lastDonation: "Jul 02, 2026",
    available: true,
  },
  {
    id: "d-3",
    name: "Arif Hossain",
    email: "arif.hossain@example.com",
    bloodGroup: "AB+",
    district: "Chattogram",
    upazila: "Halishahar",
    lastDonation: "Dec 02, 2026",
    available: false,
  },
  {
    id: "d-4",
    name: "Nusrat Akter",
    email: "nusrat.akter@example.com",
    bloodGroup: "O-",
    district: "Dhaka",
    upazila: "Dhanmondi",
    available: true,
  },
  {
    id: "d-5",
    name: "Tanvir Ahmed",
    email: "tanvir.ahmed@example.com",
    bloodGroup: "A+",
    district: "Dhaka",
    upazila: "Mirpur",
    lastDonation: "Sep 19, 2026",
    available: true,
  },
  {
    id: "d-6",
    name: "Farjana Yasmin",
    email: "farjana.yasmin@example.com",
    bloodGroup: "B+",
    district: "Tangail",
    upazila: "Kalihati",
    lastDonation: "Nov 25, 2026",
    available: false,
  },
];

export default function SearchDonorsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("All");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedUpazila, setSelectedUpazila] = useState("");
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const districts = getDistricts();
  const upazilas = getUpazilasByDistrict(selectedDistrict);

  const handleDistrictChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedDistrict(e.target.value);
    setSelectedUpazila(""); // জেলা বদলালে উপজেলা রিসেট
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedGroup("All");
    setSelectedDistrict("");
    setSelectedUpazila("");
    setOnlyAvailable(false);
  };

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedGroup !== "All" ||
    selectedDistrict !== "" ||
    selectedUpazila !== "" ||
    onlyAvailable;

  const filteredDonors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return DEMO_DONORS.filter((donor) => {
      const matchQuery =
        !q ||
        donor.name.toLowerCase().includes(q) ||
        donor.district.toLowerCase().includes(q) ||
        donor.upazila.toLowerCase().includes(q);

      const matchGroup =
        selectedGroup === "All" || donor.bloodGroup === selectedGroup;

      const matchDistrict =
        !selectedDistrict || donor.district === selectedDistrict;

      const matchUpazila =
        !selectedUpazila || donor.upazila === selectedUpazila;

      const matchAvailability = !onlyAvailable || donor.available;

      return (
        matchQuery &&
        matchGroup &&
        matchDistrict &&
        matchUpazila &&
        matchAvailability
      );
    });
  }, [searchQuery, selectedGroup, selectedDistrict, selectedUpazila, onlyAvailable]);

  return (
    <section className="w-full bg-background py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Page Heading */}
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Search Blood Donors
            </h1>
            <p className="mt-1 text-sm text-muted-foreground sm:text-base">
              Find verified donors by blood group, district, and upazila
            </p>
          </div>

          <Badge
            variant="outline"
            className="self-start gap-1.5 border-border px-3 py-1 text-xs text-muted-foreground sm:self-auto"
          >
            <Users className="h-3.5 w-3.5 text-hemo dark:text-rose-400" />
            <span>
              <strong className="text-foreground">{filteredDonors.length}</strong>{" "}
              donor{filteredDonors.length !== 1 ? "s" : ""} found
            </span>
          </Badge>
        </div>

        {/* Filter Panel */}
        <Card className="mb-8 border-border bg-card">
          <CardContent className="space-y-5 p-5">
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <SlidersHorizontal className="h-4 w-4 text-hemo dark:text-rose-400" />
                Filter Donors
              </p>

              {hasActiveFilters && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleResetFilters}
                  className="h-8 cursor-pointer gap-1.5 text-xs text-muted-foreground hover:text-foreground"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Filters
                </Button>
              )}
            </div>

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
              {/* Search by Name / Area */}
              <div className="space-y-1.5 md:col-span-4">
                <Label htmlFor="donor-search" className="text-xs text-muted-foreground">
                  Name or Area
                </Label>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="donor-search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search donor name or location..."
                    className="pl-9"
                  />
                </div>
              </div>

              {/* District Select */}
              <div className="space-y-1.5 md:col-span-4">
                <Label htmlFor="district-select" className="text-xs text-muted-foreground">
                  District
                </Label>
                <select
                  id="district-select"
                  value={selectedDistrict}
                  onChange={handleDistrictChange}
                  className="h-9 w-full cursor-pointer rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-hemo/40 dark:bg-[#161013]"
                >
                  <option value="">All Districts</option>
                  {districts.map((district) => (
                    <option key={district} value={district}>
                      {district}
                    </option>
                  ))}
                </select>
              </div>

              {/* Upazila Select */}
              <div className="space-y-1.5 md:col-span-4">
                <Label htmlFor="upazila-select" className="text-xs text-muted-foreground">
                  Upazila
                </Label>
                <select
                  id="upazila-select"
                  value={selectedUpazila}
                  onChange={(e) => setSelectedUpazila(e.target.value)}
                  disabled={!selectedDistrict}
                  className="h-9 w-full cursor-pointer rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-hemo/40 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#161013]"
                >
                  <option value="">
                    {selectedDistrict ? "All Upazilas" : "Select a district first"}
                  </option>
                  {upazilas.map((upazila) => (
                    <option key={upazila} value={upazila}>
                      {upazila}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Blood Group Pills + Availability Toggle */}
            <div className="flex flex-col gap-3 border-t border-border pt-4 lg:flex-row lg:items-center lg:justify-between">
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
              </div>

              <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-foreground select-none">
                <input
                  type="checkbox"
                  checked={onlyAvailable}
                  onChange={(e) => setOnlyAvailable(e.target.checked)}
                  className="h-4 w-4 cursor-pointer rounded border-border accent-hemo"
                />
                Show only available donors
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Results Grid or Empty State */}
        {filteredDonors.length === 0 ? (
          <Card className="border-dashed border-border bg-card">
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <p className="text-sm font-medium text-foreground">
                No donors matched your current filters.
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Try changing the blood group, clearing the location filter, or showing resting donors.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleResetFilters}
                className="mt-4 cursor-pointer gap-1.5"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Clear All Filters
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredDonors.map((donor) => (
              <DonorCard key={donor.id} donor={donor} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
