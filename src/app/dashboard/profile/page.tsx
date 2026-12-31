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
import { getDistricts, getUpazilasByDistrict } from "@/lib/bdLocations";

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

  const districts = getDistricts();
  const upazilas = getUpazilasByDistrict(draft.district);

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
                  <AvatarImage alt={profile.name} src={profile.avatar} />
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
                <Button
                  className="gap-2 self-start sm:self-auto"
                  onClick={handleEdit}
                  type="button"
                  variant="outline"
                >
                  <Pencil className="h-4 w-4" />
                  Edit Profile
                </Button>
              ) : (
                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <Button
                    className="gap-1.5"
                    onClick={handleCancel}
                    type="button"
                    variant="outline"
                  >
                    <X className="h-4 w-4" />
                    Cancel
                  </Button>
                  <Button
                    className="gap-1.5 bg-[#9F1239] text-white hover:bg-[#881337]"
                    type="submit"
                  >
                    <Save className="h-4 w-4" />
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
                <Input
                  disabled={!isEditing}
                  id="fullName"
                  onChange={(e) =>
                    setDraft({ ...draft, name: e.target.value })
                  }
                  value={isEditing ? draft.name : profile.name}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  disabled
                  id="email"
                  readOnly
                  type="email"
                  value={profile.email}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bloodGroup">Blood Group</Label>
                <Select
                  disabled={!isEditing}
                  onValueChange={(value) =>
                    value &&
                    setDraft({ ...draft, bloodGroup: value })
                  }
                  value={isEditing ? draft.bloodGroup : profile.bloodGroup}
                >
                  <SelectTrigger className="w-full" id="bloodGroup">
                    <div className="flex items-center gap-2">
                      <Droplet className="h-4 w-4 text-[#9F1239]" />
                      <SelectValue placeholder="Select blood group" />
                    </div>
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
                <Label htmlFor="district">District</Label>
                <Select
                  disabled={!isEditing}
                  onValueChange={(value) =>
                    value &&
                    setDraft({ ...draft, district: value, upazila: "" })
                  }
                  value={isEditing ? draft.district : profile.district}
                >
                  <SelectTrigger className="w-full" id="district">
                    <SelectValue placeholder="Select district" />
                  </SelectTrigger>
                  <SelectContent>
                    {districts.map((district) => (
                      <SelectItem key={district} value={district}>
                        {district}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="upazila">Upazila</Label>
                <Select
                  disabled={!isEditing || !draft.district}
                  onValueChange={(value) =>
                    value && setDraft({ ...draft, upazila: value })
                  }
                  value={isEditing ? draft.upazila : profile.upazila}
                >
                  <SelectTrigger className="w-full" id="upazila">
                    <SelectValue placeholder="Select upazila" />
                  </SelectTrigger>
                  <SelectContent>
                    {upazilas.map((upazila) => (
                      <SelectItem key={upazila} value={upazila}>
                        {upazila}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="joinedDate">Joined Date</Label>
                <Input
                  disabled
                  id="joinedDate"
                  readOnly
                  value={profile.joinedDate}
                />
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
