import { cookies } from "next/headers";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import ThemeToggle from "@/components/navbar/ThemeToggle"; // adjust import name if different
import ProfileMenu from "@/components/navbar/ProfileMenu";   // adjust import name if different

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const defaultOpen = cookieStore.get("sidebar_state")?.value !== "false";

  return (
    <div className="dashboard-layout">
      <SidebarProvider defaultOpen={defaultOpen}>
        <DashboardSidebar />
        <main className="w-full min-h-screen bg-background">
          <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-border bg-background/80 px-4 backdrop-blur">
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              <span className="text-sm font-medium text-muted-foreground">
                Dashboard
              </span>
            </div>

            <div className="flex items-center gap-3">
              <ThemeToggle />
              <ProfileMenu />
            </div>
          </header>
          <div className="p-4 md:p-6">{children}</div>
        </main>
      </SidebarProvider>
    </div>
  );
}
