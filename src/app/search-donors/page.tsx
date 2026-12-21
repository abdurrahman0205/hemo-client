"use client";

import { useMemo, useState } from "react";
import { MapPin, Phone, Search, RotateCcw } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import BangladeshMap from "@/components/shared/BangladeshMap";

type Donor = {
  id: string;
  name: string;
  bloodGroup: string;
  district: string;
  upazila: string;
  lastDonated: string;
  phone: string;
  available: boolean;
};

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

// Demo donor data (replace with backend API fetch later)
const DEMO_DONORS: Donor[] = [
  {
    id: "1",
    name: "Rafsan Ahmed",
    bloodGroup: "O+",
    district: "Tangail",
    upazila: "Tangail Sadar",
    lastDonated: "4 months ago",
    phone: "01711-000111",
    available: true,
  },
  {
    id: "2",
    name: "Tania Sultana",
    bloodGroup: "A+",
    district: "Tangail",
    upazila: "Tangail Sadar",
    lastDonated: "6 months ago",
    phone: "01711-000222",
    available: true,
  },
  {
    id: "3",
    name: "Ariful Islam",
    bloodGroup: "O+",
    district: "Tangail",
    upazila: "Mirzapur",
    lastDonated: "5 months ago",
    phone: "01711-000333",
    available: true,
  },
  {
    id: "4",
    name: "Sadia Afrin",
    bloodGroup: "O-",
    district: "Tangail",
    upazila: "Tangail Sadar",
    lastDonated: "7 months ago",
    phone: "01711-000444",
    available: true,
  },
  {
    id: "5",
    name: "Nayeem Hasan",
    bloodGroup: "B+",
    district: "Tangail",
    upazila: "Tangail Sadar",
    lastDonated: "3 months ago",
    phone: "01711-000555",
    available: true,
  },
  {
    id: "6",
    name: "Imran Hossain",
    bloodGroup: "AB+",
    district: "Dhaka",
    upazila: "Dhanmondi",
    lastDonated: "4 months ago",
    phone: "01711-000666",
    available: true,
  },
  {
    id: "7",
    name: "Nusrat Jahan",
    bloodGroup: "B-",
    district: "Dhaka",
    upazila: "Mirpur",
    lastDonated: "8 months ago",
    phone: "01711-000777",
    available: true,
  },
  {
    id: "8",
    name: "Sajid Ahmed",
    bloodGroup: "O-",
    district: "Tangail",
    upazila: "Kalihati",
    lastDonated: "5 months ago",
    phone: "01711-000888",
    available: true,
  },
];

const selectClassName =
  "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring dark:bg-[#161013]";

const SearchDonorsPage = () => {
  const [bloodGroup, setBloodGroup] = useState("");
  const [district, setDistrict] = useState("");
  const [upazila, setUpazila] = useState("");
  const [activeSort, setActiveSort] = useState("available");

  const districts = useMemo(
    () => Array.from(new Set(DEMO_DONORS.map((d) => d.district))),
    []
  );

  const upazilas = useMemo(() => {
    const list = district
      ? DEMO_DONORS.filter((d) => d.district === district)
      : DEMO_DONORS;
    return Array.from(new Set(list.map((d) => d.upazila)));
  }, [district]);

  const filteredDonors = useMemo(() => {
    return DEMO_DONORS.filter((donor) => {
      if (bloodGroup && donor.bloodGroup !== bloodGroup) return false;
      if (district && donor.district !== district) return false;
      if (upazila && donor.upazila !== upazila) return false;
      return true;
    });
  }, [bloodGroup, district, upazila]);

  const handleReset = () => {
    setBloodGroup("");
    setDistrict("");
    setUpazila("");
  };

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const selectedAreaLabel = upazila || district || "Bangladesh";

  return (
    <section className="w-full bg-background py-10 sm:py-12">
      {/* Container only */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Header + Filter + Donor Cards */}
          <div className="space-y-6 lg:col-span-7">
            {/* Heading */}
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Search Donors
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Find verified, available blood donors in your community
              </p>
            </div>

            {/* Filter Card */}
            <Card className="border-border bg-card">
              <CardContent className="space-y-4 p-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                  <div className="space-y-1 sm:col-span-3">
                    <label className="text-xs font-medium text-foreground">
                      Blood Group
                    </label>
                    <select
                      value={bloodGroup}
                      onChange={(e) => setBloodGroup(e.target.value)}
                      className={selectClassName}
                    >
                      <option value="">All Groups</option>
                      {BLOOD_GROUPS.map((group) => (
                        <option key={group} value={group}>
                          {group}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1 sm:col-span-4">
                    <label className="text-xs font-medium text-foreground">
                      District
                    </label>
                    <select
                      value={district}
                      onChange={(e) => {
                        setDistrict(e.target.value);
                        setUpazila("");
                      }}
                      className={selectClassName}
                    >
                      <option value="">All Districts</option>
                      {districts.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1 sm:col-span-4">
                    <label className="text-xs font-medium text-foreground">
                      Upazila
                    </label>
                    <select
                      value={upazila}
                      onChange={(e) => setUpazila(e.target.value)}
                      className={selectClassName}
                    >
                      <option value="">All Upazilas</option>
                      {upazilas.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-end sm:col-span-1">
                    <Button
                      type="button"
                      size="icon"
                      onClick={handleReset}
                      title="Reset filters"
                      className="h-9 w-full bg-hemo text-white hover:bg-hemo-dark sm:w-9"
                    >
                      {bloodGroup || district || upazila ? (
                        <RotateCcw className="h-4 w-4" />
                      ) : (
                        <Search className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                {/* Quick Blood Group Pills */}
                <div className="flex flex-wrap items-center gap-2">
                  {BLOOD_GROUPS.map((group) => {
                    const isActive = bloodGroup === group;
                    return (
                      <button
                        key={group}
                        type="button"
                        onClick={() =>
                          setBloodGroup(isActive ? "" : group)
                        }
                        className={`rounded-full border px-3 py-1 text-xs font-medium transition ${isActive
                            ? "border-hemo bg-hemo text-white"
                            : "border-border bg-background text-foreground hover:border-hemo/50"
                          }`}
                      >
                        {group}
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Results Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-foreground">
                {filteredDonors.length} Available Donor
                {filteredDonors.length !== 1 ? "s" : ""} in {selectedAreaLabel}
              </p>

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>Sort by:</span>
                <select
                  value={activeSort}
                  onChange={(e) => setActiveSort(e.target.value)}
                  className="h-8 rounded-md border border-input bg-card px-2 text-xs text-foreground"
                >
                  <option value="available">Most Available</option>
                  <option value="recent">Recently Active</option>
                </select>
              </div>
            </div>

            {/* 2-Column Donor Cards */}
            {filteredDonors.length === 0 ? (
              <Card className="border-dashed border-border bg-card">
                <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                  <p className="text-sm font-medium text-foreground">
                    No donors found matching your filters.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleReset}
                    className="mt-3"
                  >
                    Clear Filters
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {filteredDonors.map((donor) => (
                  <Card
                    key={donor.id}
                    className="flex h-full flex-col border-border bg-card transition hover:border-hemo/40 hover:shadow-sm"
                  >
                    <CardContent className="flex h-full flex-col p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-11 w-11 border border-border">
                            <AvatarFallback className="bg-rose-50 text-xs font-semibold text-hemo dark:bg-rose-950/60 dark:text-rose-300">
                              {getInitials(donor.name)}
                            </AvatarFallback>
                          </Avatar>

                          <div>
                            <h3 className="text-sm font-semibold text-foreground">
                              {donor.name}
                            </h3>
                            <p className="text-xs text-muted-foreground">
                              {donor.upazila}, {donor.district}
                            </p>
                          </div>
                        </div>

                        <Badge className="rounded-full bg-hemo px-2.5 py-0.5 text-xs font-bold text-white hover:bg-hemo">
                          {donor.bloodGroup}
                        </Badge>
                      </div>

                      <div className="mt-3 space-y-0.5 text-xs">
                        <p className="font-medium text-emerald-600 dark:text-emerald-400">
                          ● Available Now
                        </p>
                        <p className="text-muted-foreground">
                          Last Donated: {donor.lastDonated}
                        </p>
                      </div>

                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="mt-4 w-full gap-2 border-border text-xs font-medium hover:border-hemo/50 hover:text-hemo"
                        onClick={() => {
                          navigator.clipboard?.writeText(donor.phone);
                          alert(`Contact number copied: ${donor.phone}`);
                        }}
                      >
                        <Phone className="h-3.5 w-3.5" />
                        Contact Donor
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          
          {/* Right Column: Interactive Map Card */}
          <div className="lg:col-span-5">
            <Card className="sticky top-20 overflow-hidden border-border bg-card">
              <BangladeshMap
                selectedDistrict={district}
                selectedAreaLabel={selectedAreaLabel}
                donorCount={filteredDonors.length}
                onSelectDistrict={(selected) => {
                  setDistrict(selected);
                  setUpazila("");
                }}
              />
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SearchDonorsPage;
