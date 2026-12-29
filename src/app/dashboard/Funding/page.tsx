"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Calendar, Plus, Search, Users, Wallet } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Contribution {
  id: string;
  name: string;
  email: string;
  amount: number;
  method: "SSLCommerz" | "Stripe";
  date: string;
}

const MOCK_CONTRIBUTIONS: Contribution[] = [
  {
    id: "1",
    name: "Ayesha Rahman",
    email: "ayesha@example.com",
    amount: 1000,
    method: "SSLCommerz",
    date: "Dec 28, 2026",
  },
  {
    id: "2",
    name: "Arif Hossain",
    email: "arif.hossain@example.com",
    amount: 500,
    method: "Stripe",
    date: "Dec 26, 2026",
  },
  {
    id: "3",
    name: "Kamrul Islam",
    email: "kamrul@example.com",
    amount: 2500,
    method: "SSLCommerz",
    date: "Dec 24, 2026",
  },
  {
    id: "4",
    name: "Sarah Akter",
    email: "sarah@example.com",
    amount: 1000,
    method: "Stripe",
    date: "Dec 21, 2026",
  },
  {
    id: "5",
    name: "Tanvir Ahmed",
    email: "tanvir@example.com",
    amount: 500,
    method: "SSLCommerz",
    date: "Dec 18, 2026",
  },
];

export default function DashboardFundingPage() {
  const [search, setSearch] = useState("");
  const [methodFilter, setMethodFilter] = useState("All");

  const filtered = useMemo(() => {
    return MOCK_CONTRIBUTIONS.filter((item) => {
      const matchSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.email.toLowerCase().includes(search.toLowerCase());
      const matchMethod =
        methodFilter === "All" || item.method === methodFilter;
      return matchSearch && matchMethod;
    });
  }, [search, methodFilter]);

  const totalAmount = useMemo(
    () => MOCK_CONTRIBUTIONS.reduce((sum, item) => sum + item.amount, 0),
    []
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Funding Summary
          </h1>
          <p className="text-sm text-muted-foreground">
            Overview of community funds raised to support blood donation operations.
          </p>
        </div>

        <Button
          className="gap-1.5 self-start bg-[#9F1239] text-white hover:bg-[#881337] sm:self-auto"
          render={<Link href="/funding" />}
        >
          <Plus className="h-4 w-4" />
          Give Fund
        </Button>
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card className="border-border bg-card">
          <CardContent className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Total Raised</p>
                <p className="mt-1 text-3xl font-bold text-foreground">
                  ৳{totalAmount.toLocaleString()}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  All-time contributions
                </p>
              </div>
              <Wallet className="h-5 w-5 shrink-0 text-[#9F1239]" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardContent className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Contributors</p>
                <p className="mt-1 text-3xl font-bold text-foreground">
                  {MOCK_CONTRIBUTIONS.length}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Verified supporters
                </p>
              </div>
              <Users className="h-5 w-5 shrink-0 text-[#9F1239]" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardContent className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">This Month</p>
                <p className="mt-1 text-3xl font-bold text-foreground">
                  ৳{totalAmount.toLocaleString()}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  December 2026
                </p>
              </div>
              <Calendar className="h-5 w-5 shrink-0 text-[#9F1239]" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <h2 className="text-lg font-semibold text-foreground">
            Recent Contributions
          </h2>
          <Badge variant="outline" className="text-muted-foreground">
            {filtered.length} Records
          </Badge>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative w-full sm:w-56">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search contributor..."
              className="pl-9"
            />
          </div>

          <Select
            value={methodFilter}
            onValueChange={(v) => v && setMethodFilter(v)}
          >
            <SelectTrigger className="w-40">
              <SelectValue placeholder="All Methods" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Methods</SelectItem>
              <SelectItem value="SSLCommerz">SSLCommerz</SelectItem>
              <SelectItem value="Stripe">Stripe</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="text-xs uppercase">Contributor</TableHead>
              <TableHead className="text-xs uppercase">Email</TableHead>
              <TableHead className="text-xs uppercase">Amount</TableHead>
              <TableHead className="text-xs uppercase">Method</TableHead>
              <TableHead className="text-right text-xs uppercase">Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length > 0 ? (
              filtered.map((item) => (
                <TableRow key={item.id} className="border-border">
                  <TableCell>
                    <div className="flex items-center gap-2.5">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-zinc-800 text-xs text-white">
                          {item.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium text-foreground">
                        {item.name}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {item.email}
                  </TableCell>
                  <TableCell className="font-semibold text-foreground">
                    ৳{item.amount.toLocaleString()}
                  </TableCell>
                  <TableCell>
                    {item.method === "SSLCommerz" ? (
                      <Badge className="border border-[#9F1239]/40 bg-[#9F1239]/15 text-rose-400">
                        SSLCommerz
                      </Badge>
                    ) : (
                      <Badge className="border border-indigo-500/30 bg-indigo-500/15 text-indigo-400">
                        Stripe
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground">
                    {item.date}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="py-8 text-center text-sm text-muted-foreground"
                >
                  No matching contributions found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        <div className="flex items-center justify-between border-t border-border px-4 py-3 text-xs text-muted-foreground">
          <span>
            Showing {filtered.length} of {MOCK_CONTRIBUTIONS.length} records
          </span>
          <div className="flex items-center gap-2">
            <Button disabled size="sm" variant="outline">
              Previous
            </Button>
            <Button disabled size="sm" variant="outline">
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
