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
import { getDistricts, getUpazilasByDistrict } from "@/lib/bdLocations";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function CreateDonationRequestPage() {
  const [bloodGroup, setBloodGroup] = useState("");
  const [district, setDistrict] = useState("");
  const [upazila, setUpazila] = useState("");

  const districts = getDistricts();
  const upazilas = getUpazilasByDistrict(district);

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
                  <Input
                    className="pr-9"
                    defaultValue="John Doe"
                    disabled
                    id="requesterName"
                  />
                  <Lock className="pointer-events-none absolute right-3 top-2.5 h-4 w-4 text-muted-foreground" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="requesterEmail">Requester Email</Label>
                <div className="relative">
                  <Input
                    className="pr-9"
                    defaultValue="johndoe@example.com"
                    disabled
                    id="requesterEmail"
                    type="email"
                  />
                  <Lock className="pointer-events-none absolute right-3 top-2.5 h-4 w-4 text-muted-foreground" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="recipientName">Recipient Name</Label>
                <Input
                  id="recipientName"
                  name="recipientName"
                  placeholder="Enter recipient's full name"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bloodGroup">Blood Group</Label>
                <Select
                  onValueChange={(value) => value && setBloodGroup(value)}
                  value={bloodGroup}
                >
                  <SelectTrigger className="w-full" id="bloodGroup">
                    <SelectValue placeholder="Select blood group" />
                  </SelectTrigger>
                  <SelectContent>
                    {BLOOD_GROUPS.map((group) => (
                      <SelectItem key={group} value={group}>
                        {group}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="district">Recipient District</Label>
                <Select
                  onValueChange={(value) => {
                    if (!value) return;
                    setDistrict(value);
                    setUpazila("");
                  }}
                  value={district}
                >
                  <SelectTrigger className="w-full" id="district">
                    <SelectValue placeholder="Select district" />
                  </SelectTrigger>
                  <SelectContent>
                    {districts.map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="upazila">Recipient Upazila</Label>
                <Select
                  disabled={!district}
                  onValueChange={(value) => value && setUpazila(value)}
                  value={upazila}
                >
                  <SelectTrigger className="w-full" id="upazila">
                    <SelectValue placeholder="Select upazila" />
                  </SelectTrigger>
                  <SelectContent>
                    {upazilas.map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="hospitalName">Hospital Name</Label>
                <Input
                  id="hospitalName"
                  name="hospitalName"
                  placeholder="e.g. Dhaka Medical College Hospital"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="donationDate">Donation Date</Label>
                <Input id="donationDate" name="donationDate" required type="date" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fullAddress">Full Address</Label>
                <Input
                  id="fullAddress"
                  name="fullAddress"
                  placeholder="Enter detailed hospital or donation address"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="donationTime">Donation Time</Label>
                <Input id="donationTime" name="donationTime" required type="time" />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="requestMessage">Request Message / Reason</Label>
                <Textarea
                  id="requestMessage"
                  name="requestMessage"
                  placeholder="Provide brief details about the patient's condition, required units, contact number, or any specific requirements..."
                  required
                  rows={4}
                />
              </div>
            </div>

            {/* Footer actions */}
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 rounded-md border border-amber-500/20 bg-amber-500/10 px-3 py-2 text-xs text-amber-400">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span>
                  Ensure all contact details and hospital location are accurate.
                </span>
              </div>

              <Button
                className="gap-2 bg-[#9F1239] text-white hover:bg-[#881337]"
                type="submit"
              >
                <Droplet className="h-4 w-4" />
                Request Blood
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
