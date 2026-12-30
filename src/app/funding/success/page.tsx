"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

function FundingSuccessContent() {
  const searchParams = useSearchParams();
  const amount = searchParams.get("amount") || "0";
  const sessionId = searchParams.get("session_id") || "demo_session";

  return (
    <Card className="w-full max-w-md border-border bg-card text-center">
      <CardContent className="space-y-5 p-8">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Thank You for Your Support!
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Your donation of{" "}
            <span className="font-semibold text-foreground">${amount}</span> has
            been recorded.
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Session ID: {sessionId}
          </p>
        </div>
        <div className="flex items-center justify-center gap-3 pt-2">
          <Link
            href="/funding"
            className={cn(buttonVariants({ variant: "outline" }))}
          >
            Back to Funding
          </Link>
          <Link
            href="/dashboard"
            className={cn(
              buttonVariants(),
              "bg-hemo text-white hover:bg-[#881337]"
            )}
          >
            Go to Dashboard
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

export default function FundingSuccessPage() {
  return (
    <section className="flex min-h-[70vh] w-full items-center justify-center bg-background px-4 py-12">
      <Suspense
        fallback={
          <div className="text-sm text-muted-foreground">
            Loading payment status...
          </div>
        }
      >
        <FundingSuccessContent />
      </Suspense>
    </section>
  );
}
