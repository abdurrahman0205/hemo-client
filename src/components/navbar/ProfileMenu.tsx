"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ProfileMenu = () => {
  // পরে এখানে Better Auth useSession() দিয়ে check করবেন:
  // logged in থাকলে → Funding link + Avatar Dropdown (Dashboard, Logout)
  // logged out থাকলে → নিচের Sign In এবং Register বাটন দেখাবে

  return (
    <div className="flex items-center gap-2">
      <Link
        href="/sign-in"
        className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
      >
        Sign In
      </Link>
      <Link
        href="/sign-up"
        className={cn(
          buttonVariants({ size: "sm" }),
          "bg-hemo text-white hover:bg-hemo-dark"
        )}
      >
        Register
      </Link>
    </div>
  );
};

export default ProfileMenu;
