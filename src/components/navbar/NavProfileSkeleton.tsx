import { Skeleton } from "@/components/ui/skeleton";

export function NavProfileSkeleton() {
  return (
    <div className="flex items-center gap-2.5">
      <Skeleton className="hidden h-4 w-24 sm:block" />
      <Skeleton className="h-9 w-9 rounded-full" />
      <Skeleton className="h-9 w-9 rounded-lg" />
    </div>
  );
}
