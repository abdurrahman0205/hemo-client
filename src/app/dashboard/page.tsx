import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Droplet,
  Eye,
  Users,
  Wallet,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const RECENT_REQUESTS = [
  {
    id: "1",
    recipient: "Rahat Rahman",
    bloodGroup: "O+",
    location: "Dhaka, Mirpur",
    dateTime: "Dec 28, 2026 • 11:30 AM",
    status: "Pending",
  },
  {
    id: "2",
    recipient: "Sumaiya Akter",
    bloodGroup: "AB+",
    location: "Chattogram, Halishahar",
    dateTime: "Dec 26, 2026 • 09:15 AM",
    status: "In Progress",
  },
  {
    id: "3",
    recipient: "Kamrul Islam",
    bloodGroup: "B-",
    location: "Sylhet, Sadar",
    dateTime: "Dec 24, 2026 • 02:00 PM",
    status: "Done",
  },
];

export default function DashboardOverviewPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Welcome back, John Doe
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage your blood donation requests and platform activities here.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Card className="border-border bg-card">
          <CardContent className="flex items-start justify-between p-5">
            <div>
              <p className="text-sm text-muted-foreground">Total Donors</p>
              <p className="mt-1 text-3xl font-bold text-foreground">1,248</p>
              <p className="mt-1 text-xs text-muted-foreground">+24 this week</p>
            </div>
            <Users className="h-5 w-5 text-[#9F1239]" />
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardContent className="flex items-start justify-between p-5">
            <div>
              <p className="text-sm text-muted-foreground">Total Funding</p>
              <p className="mt-1 text-3xl font-bold text-foreground">৳48,500</p>
              <p className="mt-1 text-xs text-muted-foreground">
                ৳6,200 this month
              </p>
            </div>
            <Wallet className="h-5 w-5 text-[#9F1239]" />
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardContent className="flex items-start justify-between p-5">
            <div>
              <p className="text-sm text-muted-foreground">
                Total Blood Requests
              </p>
              <p className="mt-1 text-3xl font-bold text-foreground">342</p>
              <p className="mt-1 text-xs text-muted-foreground">
                18 urgent pending
              </p>
            </div>
            <Droplet className="h-5 w-5 text-[#9F1239]" />
          </CardContent>
        </Card>
      </div>

      {/* Recent Requests */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle>Recent Donation Requests</CardTitle>
          <CardDescription>
            Latest urgent blood requests submitted by donors and patients.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-xs uppercase">Recipient</TableHead>
                  <TableHead className="text-xs uppercase">
                    Blood Group
                  </TableHead>
                  <TableHead className="text-xs uppercase">Location</TableHead>
                  <TableHead className="text-xs uppercase">
                    Date &amp; Time
                  </TableHead>
                  <TableHead className="text-xs uppercase">Status</TableHead>
                  <TableHead className="text-right text-xs uppercase">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {RECENT_REQUESTS.map((req) => (
                  <TableRow className="border-border" key={req.id}>
                    <TableCell className="font-medium">
                      {req.recipient}
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-[#9F1239] text-white hover:bg-[#9F1239]">
                        {req.bloodGroup}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {req.location}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {req.dateTime}
                    </TableCell>
                    <TableCell>
                      {req.status === "Pending" && (
                        <Badge className="border border-amber-500/30 bg-amber-500/15 text-amber-400">
                          Pending
                        </Badge>
                      )}
                      {req.status === "In Progress" && (
                        <Badge className="border border-blue-500/30 bg-blue-500/15 text-blue-400">
                          In Progress
                        </Badge>
                      )}
                      {req.status === "Done" && (
                        <Badge className="gap-1 border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
                          <CheckCircle2 className="h-3 w-3" /> Done
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        aria-label="View request"
                        size="icon"
                        variant="ghost"
                      >
                        <Eye className="h-4 w-4 text-muted-foreground" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <Button
            variant="outline"
            className="gap-2 border-[#9F1239]/60 text-rose-400 hover:bg-[#9F1239]/15"
            render={<Link href="/dashboard/my-donation-requests" />}
          >
            View All My Requests
            <ArrowRight className="h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
