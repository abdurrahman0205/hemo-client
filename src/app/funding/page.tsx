"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Heart, Landmark, Lock, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const PRESET_AMOUNTS = [200, 500, 1000, 2500];

const INITIAL_CONTRIBUTIONS = [
  { id: "1", name: "Ayesha Rahman", amount: 1000, date: "Dec 28, 2026", method: "SSLCommerz" },
  { id: "2", name: "Arif Hossain", amount: 500, date: "Dec 26, 2026", method: "Stripe" },
  { id: "3", name: "Kamrul Islam", amount: 2500, date: "Dec 24, 2026", method: "SSLCommerz" },
  { id: "4", name: "Sarah Akter", amount: 1000, date: "Dec 21, 2026", method: "Stripe" },
  { id: "5", name: "Tanvir Ahmed", amount: 500, date: "Dec 18, 2026", method: "SSLCommerz" },
];

export default function FundingPage() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(500);
  const [customAmount, setCustomAmount] = useState<string>("500");
  const [message, setMessage] = useState("");
  const [contributions, setContributions] = useState(INITIAL_CONTRIBUTIONS);
  const [totalFund, setTotalFund] = useState(48500);

  const handlePresetSelect = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount(amount.toString());
  };

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setCustomAmount(val);
    const num = parseInt(val, 10);
    setSelectedAmount(PRESET_AMOUNTS.includes(num) ? num : null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = parseInt(customAmount, 10);
    if (!amountNum || amountNum <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }

    const newContrib = {
      id: (contributions.length + 1).toString(),
      name: "Abdur Rahman",
      amount: amountNum,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      method: "SSLCommerz",
    };

    setContributions([newContrib, ...contributions]);
    setTotalFund((prev) => prev + amountNum);
    setMessage("");
    toast.success(`Thank you! ৳${amountNum} successfully contributed.`);
  };

  return (
    <div className="min-h-screen bg-background text-foreground py-10">
      <div className="container max-w-6xl mx-auto px-4 md:px-6 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-border pb-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
              Community Funding
              <Sparkles className="h-5 w-5 text-rose-500 fill-rose-500" />
            </h1>
            <p className="text-muted-foreground mt-1 text-sm md:text-base">
              Every contribution helps keep lifesaving work moving. Support blood donation operations.
            </p>
          </div>
          <Button
            variant="outline"
            className="gap-2 border-border text-foreground hover:bg-muted self-start md:self-auto"
            render={<Link href="/dashboard" />}
          >
            Go to Dashboard <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Give a Fund Form */}
          <Card className="lg:col-span-5 border-border bg-card">
            <CardHeader>
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <Heart className="h-4 w-4 text-[#9F1239] fill-[#9F1239]" />
                Give a Fund
              </CardTitle>
              <CardDescription>
                Choose an amount to donate and support our community.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-2.5">
                  {PRESET_AMOUNTS.map((amt) => {
                    const isSelected = selectedAmount === amt;
                    return (
                      <Button
                        key={amt}
                        type="button"
                        variant={isSelected ? "default" : "outline"}
                        className={`h-11 font-medium transition-all ${isSelected
                            ? "bg-[#9F1239] hover:bg-[#881337] text-white"
                            : "border-border hover:bg-muted text-muted-foreground"
                          }`}
                        onClick={() => handlePresetSelect(amt)}
                      >
                        ৳{amt}
                      </Button>
                    );
                  })}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="customAmount">Custom Amount (BDT)</Label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-muted-foreground font-medium text-sm">
                      ৳
                    </span>
                    <Input
                      id="customAmount"
                      type="number"
                      value={customAmount}
                      onChange={handleCustomChange}
                      className="pl-8"
                      placeholder="Enter amount"
                      required
                      min="10"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Note / Message (Optional)</Label>
                  <Textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Leave a brief message or dedication..."
                    rows={3}
                    className="resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full h-11 bg-[#9F1239] text-white hover:bg-[#881337] gap-2 font-medium"
                >
                  <Heart className="h-4 w-4 fill-white" /> Donate Now
                </Button>

                <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground pt-1">
                  <Lock className="h-3.5 w-3.5" />
                  <span>Secured via SSLCommerz / Stripe</span>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Right: Total Banner & Recent Contributions Table */}
          <div className="lg:col-span-7 space-y-6">
            <Card className="border-[#9F1239]/20 bg-gradient-to-r from-[#9F1239]/15 to-[#881337]/5">
              <CardContent className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 shrink-0 rounded-full bg-[#9F1239]/20 flex items-center justify-center text-[#9F1239]">
                      <Landmark className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-rose-400 uppercase tracking-wider">
                        Total community contributions
                      </p>
                      <p className="text-3xl font-extrabold text-foreground mt-0.5">
                        ৳{totalFund.toLocaleString()}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {contributions.length} contributions • Raised by people like you
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant="outline"
                    className="self-start sm:self-center border-rose-500/30 text-rose-400 bg-rose-500/5"
                  >
                    Goal: Support 100+ camps
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-lg font-semibold">
                      Recent Contributions
                    </CardTitle>
                    <CardDescription>
                      Thank you to our community donors for your vital support.
                    </CardDescription>
                  </div>
                  <Badge variant="outline" className="text-xs text-muted-foreground">
                    {contributions.length} total
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto rounded-md border border-border">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-border bg-muted/30">
                        <TableHead className="text-xs uppercase font-semibold">
                          Contributor
                        </TableHead>
                        <TableHead className="text-xs uppercase font-semibold">
                          Amount
                        </TableHead>
                        <TableHead className="text-xs uppercase font-semibold">
                          Payment
                        </TableHead>
                        <TableHead className="text-xs uppercase font-semibold">
                          Date
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {contributions.map((c) => (
                        <TableRow key={c.id} className="border-border">
                          <TableCell className="font-medium text-foreground">
                            <div className="flex items-center gap-2.5">
                              <Avatar className="h-7 w-7">
                                <AvatarFallback className="bg-zinc-800 text-[10px] text-white">
                                  {c.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <span>{c.name}</span>
                            </div>
                          </TableCell>
                          <TableCell className="font-semibold text-foreground">
                            ৳{c.amount.toLocaleString()}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant="outline"
                              className="text-[10px] py-0 px-2 font-normal text-muted-foreground"
                            >
                              {c.method}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-muted-foreground text-sm">
                            {c.date}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground mt-4">
                  <span>
                    Showing 1-{contributions.length} of {contributions.length} contributions
                  </span>
                  <div className="flex gap-1.5">
                    <Button disabled size="sm" variant="outline">
                      Previous
                    </Button>
                    <Button disabled size="sm" variant="outline">
                      Next
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
