import { Suspense } from "react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Skeleton } from "@/components/ui/skeleton";
import { LogoutButton } from "@/features/auth/components/logout-button";
import { StoreProvider } from "@/lib/store/store-provider";

// This layout is only a frame. The API checks the admin's token on every request for data.
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell navAction={<LogoutButton />}>
      {/* The store makes a random id, which Next.js won't prerender outside Suspense. */}
      <Suspense fallback={<PageSkeleton />}>
        <StoreProvider>{children}</StoreProvider>
      </Suspense>
    </DashboardShell>
  );
}

function PageSkeleton() {
  return (
    <div role="status" aria-label="Loading" className="space-y-8">
      <Skeleton className="h-16 w-64" />
      <Skeleton className="h-96 rounded-2xl" />
    </div>
  );
}
