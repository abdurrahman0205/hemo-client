import { Calendar, Mail, MapPin } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

export type Donor = {
  id: string;
  name: string;
  email: string;
  bloodGroup: string;
  district: string;
  upazila: string;
  lastDonation?: string;
  available: boolean;
};

type DonorCardProps = {
  donor: Donor;
};

const DonorCard = ({ donor }: DonorCardProps) => {
  const initials = donor.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <Card className="flex h-full flex-col border-border bg-card transition hover:border-hemo/50 hover:shadow-md">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 p-5 pb-3">
        <div className="flex min-w-0 items-center gap-3">
          <Avatar className="h-11 w-11 shrink-0">
            <AvatarFallback className="bg-rose-50 text-xs font-bold text-hemo dark:bg-rose-950/60 dark:text-rose-300">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold leading-snug text-foreground">
              {donor.name}
            </h3>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-hemo dark:text-rose-400" />
              <span className="truncate">
                {donor.upazila}, {donor.district}
              </span>
            </p>
          </div>
        </div>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-hemo text-sm font-bold text-white shadow-sm">
          {donor.bloodGroup}
        </div>
      </CardHeader>

      <CardContent className="flex flex-1 items-center justify-between gap-2 px-5 py-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5 shrink-0 text-hemo dark:text-rose-400" />
          {donor.lastDonation ? `Last: ${donor.lastDonation}` : "No prior record"}
        </span>

        <Badge
          variant="outline"
          className={cn(
            "rounded-full px-2.5 py-0.5 text-[11px] font-medium",
            donor.available
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              : "border-border bg-muted text-muted-foreground"
          )}
        >
          ● {donor.available ? "Available" : "Resting"}
        </Badge>
      </CardContent>

      <CardFooter className="p-5 pt-3">
        <a
          href={`mailto:${donor.email}`}
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "w-full cursor-pointer gap-2 border-border font-medium text-hemo hover:border-hemo/50 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
          )}
        >
          <Mail className="h-4 w-4" />
          Contact Donor
        </a>
      </CardFooter>
    </Card>
  );
};

export default DonorCard;
