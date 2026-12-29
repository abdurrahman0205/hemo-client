import Link from "next/link";
import HemoLogo from "../shared/HemoLogo";
import ThemeToggle from "../navbar/ThemeToggle";
import ProfileMenu from "../navbar/ProfileMenu";


const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur-md main-navbar">
      {/* Container only */}
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        {/* Left: Logo */}
        <HemoLogo />

        {/* Center/Left Links (Static SSR links) */}
        <nav className="hidden items-center gap-6 md:flex">
          <Link
            href="/"
            className="text-sm font-medium text-foreground/80 transition hover:text-hemo dark:hover:text-rose-400"
          >
            Home
          </Link>
          <Link
            href="/donation-requests"
            className="text-sm font-medium text-foreground/80 transition hover:text-hemo dark:hover:text-rose-400"
          >
            Donation Requests
          </Link>
          <Link
            href="/search-donors"
            className="text-sm font-medium text-foreground/80 transition hover:text-hemo dark:hover:text-rose-400"
          >
            Search Donors
          </Link>
          <Link
            href="/funding"
            className="text-sm font-medium text-foreground/80 transition hover:text-hemo dark:hover:text-rose-400"
          >
            Funding
          </Link>
        </nav>

        {/* Right: Separate CSR Islands */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Dark / Light Mode Toggle (placeholder component) */}
          <ThemeToggle />

          {/* Auth / Profile area (Sign In, Register, or Avatar Dropdown) */}
          <ProfileMenu />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
