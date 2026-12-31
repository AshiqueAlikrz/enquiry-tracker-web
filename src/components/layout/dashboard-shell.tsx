import type { ReactNode } from "react";
import { Brand } from "./brand";
import { DashboardNav } from "./dashboard-nav";

type DashboardShellProps = {
  /** Shown at the end of the navigation. */
  navAction: ReactNode;
  children: ReactNode;
};

/** The admin frame: a sidebar on large screens, which becomes a top bar on small ones. */
export function DashboardShell({ navAction, children }: DashboardShellProps) {
  return (
    <div className="min-h-svh lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
      <aside className="sticky top-0 z-20 flex flex-col gap-3 border-b bg-card px-4 pt-4 pb-3 lg:h-svh lg:gap-8 lg:border-r lg:border-b-0 lg:p-5">
        <Brand />
        <div className="flex items-center justify-between gap-1 lg:flex-1 lg:flex-col lg:items-stretch">
          <DashboardNav />
          {navAction}
        </div>
      </aside>
      <main className="mx-auto w-full max-w-6xl space-y-8 px-4 py-8 sm:px-8 lg:px-10 lg:py-10">
        {children}
      </main>
    </div>
  );
}
