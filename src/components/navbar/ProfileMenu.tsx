"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ClipboardList,
  LayoutDashboard,
  LogIn,
  LogOut,
  Plus,
  User,
} from "lucide-react";
import { toast } from "sonner";
import { signOut, useSession } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { NavProfileSkeleton } from "./NavProfileSkeleton";

const NavProfile = () => {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  if (isPending) {
    return <NavProfileSkeleton />;
  }

  const handleSignOut = async () => {
    await signOut();
    toast.success("Signed out successfully");
    router.push("/");
    router.refresh();
  };

  return (
    <div>
      {session?.user ? (
        <div className="flex items-center gap-2.5">
          <DropdownMenu>
            <span className="hidden text-sm font-medium text-foreground sm:inline">
              {session.user.name}
            </span>

            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full"
                  aria-label="Open profile menu"
                >
                  <Avatar className="h-9 w-9 border border-border">
                    <AvatarImage
                      src={session.user.image || undefined}
                      alt={session.user.name || "User avatar"}
                    />
                    <AvatarFallback className="bg-muted text-sm font-medium text-foreground">
                      {session.user.name?.[0]?.toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              }
            />

            <DropdownMenuContent className="w-48 px-1.5 py-1.5" align="end">
              <DropdownMenuGroup>
                <DropdownMenuItem
                  className="cursor-pointer"
                  render={<Link href="/dashboard" />}
                >
                  <LayoutDashboard />
                  Dashboard
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="cursor-pointer"
                  render={<Link href="/dashboard/profile" />}
                >
                  <User />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="cursor-pointer"
                  render={<Link href="/dashboard/create-donation-request" />}
                >
                  <Plus />
                  Create Request
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="cursor-pointer"
                  render={<Link href="/dashboard/my-donation-requests" />}
                >
                  <ClipboardList />
                  My Requests
                </DropdownMenuItem>
              </DropdownMenuGroup>

              <DropdownMenuSeparator />

              <DropdownMenuItem
                onClick={handleSignOut}
                className="cursor-pointer text-destructive focus:text-destructive"
              >
                <LogOut />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            onClick={handleSignOut}
            variant="destructive"
            size="icon"
            className="h-9 w-9 rounded-lg"
            aria-label="Sign out"
          >
            <LogOut className="size-4" />
          </Button>
        </div>
      ) : (
        <Link href="/sign-in">
          <Button className="h-9 gap-2 rounded-lg bg-hemo px-4 text-white hover:bg-hemo-dark">
            <LogIn className="size-4" />
            Sign in
          </Button>
        </Link>
      )}
    </div>
  );
};

export default NavProfile;
