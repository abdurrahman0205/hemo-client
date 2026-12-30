"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { HeartHandshake, CreditCard, ShieldCheck, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { CURRENT_USER } from "@/lib/dashboardRole";

type FundRecord = {
  _id: string;
  donorName: string;
  donorEmail: string;
  amount: number;
  date: string;
  status: "paid";
};

const PRESET_AMOUNTS = [5, 10, 25, 50];

const INITIAL_FUNDS: FundRecord[] = [
  { _id: "f1", donorName: "Abdur Rahman", donorEmail: "abdur@hemo.test", amount: 25, date: "2026-12-28", status: "paid" },
  { _id: "f2", donorName: "Sadia Islam", donorEmail: "sadia@hemo.test", amount: 50, date: "2026-12-26", status: "paid" },
  { _id: "f3", donorName: "Kamrul Islam", donorEmail: "kamrul@hemo.test", amount: 10, date: "2026-12-24", status: "paid" },
  { _id: "f4", donorName: "Nusrat Jahan", donorEmail: "nusrat@hemo.test", amount: 15, date: "2026-12-20", status: "paid" },
];

export default function FundingPage() {
  const router = useRouter();
  const [funds] = useState<FundRecord[]>(INITIAL_FUNDS);
  const [selectedAmount, setSelectedAmount] = useState<number>(10);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const finalAmount = customAmount ? Number(customAmount) : selectedAmount;
  const totalRaised = funds.reduce((sum, item) => sum + item.amount, 0);

  const handleCheckout = async () => {
    if (!finalAmount || finalAmount < 1) return;
    setLoading(true);

    try {
      const res = await fetch("/api/checkout_sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: finalAmount,
          donorName: CURRENT_USER.name,
          donorEmail: CURRENT_USER.email,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.url) {
        throw new Error(data.error || "Could not create checkout session");
      }

      window.location.href = data.url;
    } catch (err) {
      console.error("Stripe checkout error:", err);
      alert("পেমেন্ট শুরু করতে সমস্যা হয়েছে। কনসোল চেক করো।");
    } finally {
      setLoading(false);
    }
  };



  return (
    <section className="w-full bg-background py-10 sm:py-14">
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Support Hemo Funding
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Your contribution keeps emergency blood matching and community outreach running.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl border border-[#9F1239]/30 bg-[#9F1239]/10 px-4 py-2 text-sm font-semibold text-[#9F1239] dark:text-rose-400">
            <DollarSign className="h-4 w-4" />
            Total Raised: ${totalRaised.toLocaleString()}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Donate / Stripe Checkout Box */}
          <Card className="border-border bg-card lg:col-span-1">
            <CardContent className="space-y-5 p-6">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#9F1239]/15 text-[#9F1239] dark:text-rose-400">
                  <HeartHandshake className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-foreground">Give a Fund</h2>
                  <p className="text-xs text-muted-foreground">Secured by Stripe Checkout</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {PRESET_AMOUNTS.map((amount) => {
                  const isActive = !customAmount && selectedAmount === amount;
                  return (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => { setSelectedAmount(amount); setCustomAmount(""); }}
                      className={cn(
                        "cursor-pointer rounded-lg border py-2.5 text-sm font-semibold transition",
                        isActive
                          ? "border-hemo bg-hemo text-white"
                          : "border-border bg-background text-foreground hover:border-hemo/50"
                      )}
                    >
                      ${amount}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Or enter custom amount (USD)</label>
                <Input
                  min={1}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  placeholder="e.g. 15"
                  type="number"
                  value={customAmount}
                  className="bg-background"
                />
              </div>

              <div className="rounded-lg border border-border bg-muted/30 p-3 text-xs text-muted-foreground">
                Donating as <span className="font-medium text-foreground">{CURRENT_USER.name}</span> ({CURRENT_USER.email})
              </div>

              <Button
                type="button"
                disabled={loading || !finalAmount || finalAmount < 1}
                onClick={handleCheckout}
                className="w-full cursor-pointer bg-hemo text-white hover:bg-[#881337]"
              >
                <CreditCard className="mr-2 h-4 w-4" />
                {loading ? "Redirecting to Stripe..." : `Donate $${finalAmount || 0}`}
              </Button>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                Demo mode — redirects to /funding/success
              </p>
            </CardContent>
          </Card>

          {/* Funding History Table */}
          <Card className="border-border bg-card overflow-hidden lg:col-span-2">
            <CardContent className="p-0">
              <div className="border-b border-border px-5 py-4">
                <h2 className="text-base font-semibold text-foreground">Recent Contributions</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-border bg-muted/40 text-xs uppercase text-muted-foreground">
                    <tr>
                      <th className="px-5 py-3 font-medium">Donor</th>
                      <th className="px-5 py-3 font-medium">Amount</th>
                      <th className="px-5 py-3 font-medium">Date</th>
                      <th className="px-5 py-3 text-right font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {funds.map((fund) => (
                      <tr key={fund._id} className="transition hover:bg-muted/20">
                        <td className="px-5 py-3.5">
                          <div className="font-medium text-foreground">{fund.donorName}</div>
                          <div className="text-xs text-muted-foreground">{fund.donorEmail}</div>
                        </td>
                        <td className="px-5 py-3.5 font-semibold text-foreground">${fund.amount}</td>
                        <td className="px-5 py-3.5 text-xs text-muted-foreground">{fund.date}</td>
                        <td className="px-5 py-3.5 text-right">
                          <span className="inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium capitalize text-emerald-600 dark:text-emerald-400">
                            {fund.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
