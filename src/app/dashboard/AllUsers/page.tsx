"use client";

import { useMemo, useState } from "react";
import { MoreHorizontal, Plus, Search } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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

type UserRole = "Admin" | "Volunteer" | "Donor";
type UserStatus = "Active" | "Blocked";

interface MockUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  joined: string;
}

const INITIAL_USERS: MockUser[] = [
  {
    id: "1",
    name: "Arif Hossain",
    email: "arif.hossain@example.com",
    role: "Admin",
    status: "Active",
    joined: "Oct 12, 2024",
  },
  {
    id: "2",
    name: "Sarah Islam",
    email: "sarah.islam@example.com",
    role: "Volunteer",
    status: "Active",
    joined: "Nov 05, 2024",
  },
  {
    id: "3",
    name: "Tanvir Ahmed",
    email: "tanvir.ahmed@example.com",
    role: "Donor",
    status: "Active",
    joined: "Jan 18, 2025",
  },
  {
    id: "4",
    name: "Nusrat Jahan",
    email: "nusrat.jahan@example.com",
    role: "Donor",
    status: "Blocked",
    joined: "Feb 20, 2025",
  },
  {
    id: "5",
    name: "Kamrul Hasan",
    email: "kamrul.hasan@example.com",
    role: "Volunteer",
    status: "Active",
    joined: "Mar 02, 2025",
  },
];

export default function AllUsersPage() {
  const [users, setUsers] = useState<MockUser[]>(INITIAL_USERS);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchSearch =
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase());
      const matchRole = roleFilter === "All" || u.role === roleFilter;
      const matchStatus = statusFilter === "All" || u.status === statusFilter;
      return matchSearch && matchRole && matchStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  const toggleStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === "Active" ? "Blocked" : "Active" }
          : u
      )
    );
    toast.success("User status updated (mock)");
  };

  const changeRole = (id: string, role: UserRole) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, role } : u)));
    toast.success(`Role updated to ${role} (mock)`);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            All Users
          </h1>
          <Badge className="text-muted-foreground" variant="outline">
            {users.length} Users
          </Badge>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative w-full sm:w-56">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users..."
              value={search}
              className="pl-9"
            />
          </div>

          <Select
            onValueChange={(v) => v && setRoleFilter(v)}
            value={roleFilter}
          >
            <SelectTrigger className="w-36">
              <SelectValue placeholder="All Roles" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Roles</SelectItem>
              <SelectItem value="Admin">Admin</SelectItem>
              <SelectItem value="Volunteer">Volunteer</SelectItem>
              <SelectItem value="Donor">Donor</SelectItem>
            </SelectContent>
          </Select>

          <Select
            onValueChange={(v) => v && setStatusFilter(v)}
            value={statusFilter}
          >
            <SelectTrigger className="w-40">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">Active &amp; Blocked</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Blocked">Blocked</SelectItem>
            </SelectContent>
          </Select>

          <Button className="gap-1.5 bg-[#9F1239] text-white hover:bg-[#881337]">
            <Plus className="h-4 w-4" />
            Add User
          </Button>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="text-xs uppercase">User</TableHead>
              <TableHead className="text-xs uppercase">Email</TableHead>
              <TableHead className="text-xs uppercase">Role</TableHead>
              <TableHead className="text-xs uppercase">Status</TableHead>
              <TableHead className="text-xs uppercase">Joined</TableHead>
              <TableHead className="text-right text-xs uppercase">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.map((u) => (
              <TableRow className="border-border" key={u.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-zinc-800 text-xs text-white">
                        {u.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium text-foreground">{u.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{u.email}</TableCell>
                <TableCell>
                  {u.role === "Admin" && (
                    <Badge className="border border-[#9F1239]/40 bg-[#9F1239]/20 text-rose-400">
                      Admin
                    </Badge>
                  )}
                  {u.role === "Volunteer" && (
                    <Badge className="border border-indigo-500/30 bg-indigo-500/15 text-indigo-400">
                      Volunteer
                    </Badge>
                  )}
                  {u.role === "Donor" && (
                    <Badge className="text-muted-foreground" variant="outline">
                      Donor
                    </Badge>
                  )}
                </TableCell>
                <TableCell>
                  {u.status === "Active" ? (
                    <Badge className="border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
                      Active
                    </Badge>
                  ) : (
                    <Badge className="border border-rose-500/30 bg-rose-500/15 text-rose-400">
                      Blocked
                    </Badge>
                  )}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {u.joined}
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      render={<Button size="icon" variant="ghost" />}
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={() => toggleStatus(u.id)}
                        className="text-rose-400 focus:text-rose-400"
                      >
                        {u.status === "Active" ? "Block User" : "Unblock User"}
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => changeRole(u.id, "Volunteer")}
                      >
                        Make Volunteer
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => changeRole(u.id, "Admin")}>
                        Make Admin
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
