import Link from "next/link";
import { ArrowRight, HeartPulse, Droplet, Building2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

const steps = [
  {
    id: 1,
    title: "1. Request Blood",
    description:
      "Post verified emergency blood requests with hospital location and blood group to instantly notify nearby eligible donors.",
    linkText: "View active requests",
    href: "/donation-requests",
    icon: HeartPulse,
  },
  {
    id: 2,
    title: "2. Rapid Matching",
    description:
      "Our location-based network matches compatible donors across districts and upazilas so help arrives in minutes.",
    linkText: "Become a donor",
    href: "/register",
    icon: Droplet,
  },
  {
    id: 3,
    title: "3. Direct Handover",
    description:
      "Connect directly at the designated hospital with transparent request tracking from pending to completed.",
    linkText: "How it works",
    href: "/donation-requests",
    icon: Building2,
  },
];

const stats = [
  { value: "142,000+", label: "Registered Donors" },
  { value: "2,840+", label: "Active Requests Filled" },
  { value: "12 min", label: "Avg. Response Time" },
  { value: "৳4.2M+", label: "Community Funding Raised" },
];

const Featured = () => {
  return (
    <section id="impact" className="w-full bg-background py-16 sm:py-20">
      {/* Container only */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <Badge
            variant="secondary"
            className="rounded-full bg-rose-100 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#9F1239] dark:bg-rose-950/60 dark:text-rose-300"
          >
            OUR IMPACT
          </Badge>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Every Donation Creates a Ripple of Hope
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            How our network brings emergency donors to those in urgent need.
          </p>
        </div>

        {/* 3 Equal-Height Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map(({ id, title, description, linkText, href, icon: Icon }) => (
            <Card
              key={id}
              className="flex h-full flex-col border-border bg-card transition hover:border-[#9F1239]/40 hover:shadow-md"
            >
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-[#9F1239] dark:bg-rose-950/50 dark:text-rose-300">
                  <Icon className="h-6 w-6" />
                </div>
                <CardTitle className="mt-4 text-xl text-foreground">
                  {title}
                </CardTitle>
              </CardHeader>

              <CardContent className="flex-1">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </CardContent>

              <CardFooter>
                <Link
                  href={href}
                  className={cn(
                    buttonVariants({ variant: "link" }),
                    "h-auto p-0 font-semibold text-[#9F1239] hover:text-[#7A1328] dark:text-rose-400 dark:hover:text-rose-300"
                  )}
                >
                  {linkText}
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* 4-Column Stat Strip */}
        <Card className="mt-12 border-border bg-card">
          <CardContent className="grid grid-cols-2 gap-6 p-6 sm:p-8 lg:grid-cols-4">
            {stats.map((item) => (
              <div key={item.label} className="text-center">
                <p className="text-2xl font-bold tracking-tight text-[#7A1328] sm:text-3xl dark:text-rose-400">
                  {item.value}
                </p>
                <p className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">
                  {item.label}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Featured;
