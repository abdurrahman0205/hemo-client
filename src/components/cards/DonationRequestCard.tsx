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

export type BloodRequest = {
  id: string;
  _id?: string;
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

type DonationRequestCardProps = {
  request: BloodRequest;
  featured?: boolean;
};

const DonationRequestCard = ({
  request,
  featured = false,
}: DonationRequestCardProps) => {
  if (featured) {
    return (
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
              ● {request.status}
            </Badge>
          </div>

          <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-white/70 bg-white/10 text-3xl font-bold tracking-tight text-white">
            {request.bloodGroup}
          </div>

          <div>
            <h2 className="text-2xl font-bold leading-snug text-white">
              {request.recipientName}
            </h2>
            <p className="mt-1 text-sm text-rose-100/90">
              Needs {request.bloodGroup} blood donation
            </p>
          </div>
        </CardHeader>

        <CardContent className="space-y-3 text-sm text-rose-50/90">
          <p className="flex items-start gap-2">
            <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-rose-200" />
            <span>{request.hospitalName}</span>
          </p>
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rose-200" />
            <span>
              {request.upazila}, {request.district}
            </span>
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-rose-200" />
              {request.donationDate}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-rose-200" />
              {request.donationTime}
            </span>
          </div>

          <p className="pt-2 text-xs leading-relaxed text-rose-100/85">
            {request.requestMessage}
          </p>
        </CardContent>

        <CardFooter className="pt-4">
          <Link
            href={`/donation-requests/${request.id}`}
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
    );
  }

  return (
    <Card className="flex h-full flex-col border-border bg-card transition hover:border-hemo/40 hover:shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <Badge
          variant="secondary"
          className="rounded-full bg-rose-50 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-hemo uppercase dark:bg-rose-950/60 dark:text-rose-300"
        >
          {request.status}
        </Badge>

        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-hemo text-sm font-bold text-white">
          {request.bloodGroup}
        </div>
      </CardHeader>

      <CardContent className="flex-1 space-y-2">
        <h3 className="text-base font-semibold text-foreground">
          {request.recipientName}
        </h3>

        <div className="space-y-1 text-xs text-muted-foreground">
          <p className="flex items-center gap-1.5">
            <Building2 className="h-3.5 w-3.5 shrink-0 text-hemo dark:text-rose-400" />
            <span className="truncate">{request.hospitalName}</span>
          </p>
          <p className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-hemo dark:text-rose-400" />
            <span>
              {request.upazila}, {request.district}
            </span>
          </p>
          <p className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-hemo dark:text-rose-400" />
            <span>
              {request.donationDate} • {request.donationTime}
            </span>
          </p>
        </div>

        <p className="line-clamp-2 pt-1 text-xs leading-relaxed text-muted-foreground">
          {request.requestMessage}
        </p>
      </CardContent>

      <CardFooter className="pt-2">
        <Link
          href={`/donation-requests/${request.id}`}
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
  );
};

export default DonationRequestCard;
