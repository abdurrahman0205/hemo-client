import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, MapPin, AlertCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const donorAvatars = [
  { src: "/avatars/donor-1.jpg", fallback: "D1" },
  { src: "/avatars/donor-2.jpg", fallback: "D2" },
  { src: "/avatars/donor-3.jpg", fallback: "D3" },
  { src: "/avatars/donor-4.jpg", fallback: "D4" },
];

const Banner = () => {
  return (
    <section className="w-full overflow-hidden border-b border-border bg-white dark:bg-[#0d0a0c]">
      {/* Container only */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-border lg:my-8 lg:grid-cols-12">
          {/* Left Column: Deep Crimson Gradient */}
          <div className="bg-hemo-gradient flex flex-col justify-center px-6 py-12 text-white sm:px-8 lg:col-span-6 lg:py-16">
            <Badge
              variant="outline"
              className="mb-5 w-fit gap-2 rounded-full border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium tracking-wide text-rose-100"
            >
              <span className="h-2 w-2 rounded-full bg-rose-400" />
              Emergency Blood Network
            </Badge>

            <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Be the Reason Someone Lives Tomorrow
            </h1>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-rose-100/90 sm:text-base">
              Join Hemo to donate blood, find local emergency requests, and save
              lives in your community today.
            </p>

            {/* Dual CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/register"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "bg-white font-semibold text-[#7A1328] hover:bg-rose-50"
                )}
              >
                Join as a Donor
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>

              <Link
                href="/search"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "border-white/40 bg-white/10 font-semibold text-white hover:bg-white/20 hover:text-white"
                )}
              >
                Search Donors
              </Link>
            </div>

            <Separator className="mt-8 bg-white/15" />

            {/* Social Proof Strip */}
            <div className="mt-5 flex items-center gap-3">
              <div className="flex -space-x-2.5">
                {donorAvatars.map((item, idx) => (
                  <Avatar
                    key={item.src}
                    className="h-8 w-8 border-2 border-[#5c0e1e]"
                  >
                    <AvatarImage src={item.src} alt={`Donor ${idx + 1}`} />
                    <AvatarFallback className="bg-rose-200 text-[10px] font-semibold text-[#7A1328]">
                      {item.fallback}
                    </AvatarFallback>
                  </Avatar>
                ))}
              </div>
              <p className="text-xs text-rose-100/90 sm:text-sm">
                Over <span className="font-semibold text-white">124,000 lives</span>{" "}
                saved this year
              </p>
            </div>
          </div>

          {/* Right Column: Illustration + Floating Urgent Card */}
          <div className="relative flex min-h-[340px] items-center justify-center bg-white p-5 sm:p-8 lg:col-span-6 lg:min-h-[460px] dark:bg-[#140e11]">
            <div className="relative h-[280px] w-full overflow-hidden rounded-xl border border-border bg-background sm:h-[340px]">
              <Image
                src="/images/blood-donation-hero.png"
                alt="Medical blood donation illustration"
                fill
                priority
                className="object-cover"
              />
            </div>

            {/* Floating Urgent Request Card */}
            <Card className="absolute bottom-4 left-4 right-4 z-10 max-w-xs border-border bg-card shadow-xl sm:bottom-6 sm:left-6 sm:right-auto">
              <CardContent className="p-3.5">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#9F1239] text-base font-bold text-white">
                    O-
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1 text-[10px] font-bold tracking-wider text-[#B91C1C]">
                      <AlertCircle className="h-3 w-3" />
                      URGENT REQUEST
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-foreground sm:text-sm">
                      Type O- Negative • 2 Units Needed
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground">
                      <MapPin className="h-3 w-3 shrink-0 text-[#9F1239]" />
                      St. Jude Medical Center • 4.2 km
                    </p>
                  </div>
                </div>

                <Separator className="my-2.5" />

                <div className="flex items-center justify-between gap-2">
                  <Badge
                    variant="secondary"
                    className="gap-1 rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-semibold text-[#B91C1C] dark:bg-red-950/50 dark:text-rose-300"
                  >
                    <Clock className="h-2.5 w-2.5" />
                    Needed in 4 hrs
                  </Badge>

                  <Link
                    href="/donation-requests"
                    className={cn(
                      buttonVariants({ size: "sm" }),
                      "h-7 bg-[#9F1239] px-2.5 text-[11px] text-white hover:bg-[#7A1328]"
                    )}
                  >
                    Respond
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
