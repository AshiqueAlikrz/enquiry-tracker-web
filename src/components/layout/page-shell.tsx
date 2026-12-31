import type { ReactNode } from "react";
import { Brand } from "./brand";

/** The logo bar and soft gradient behind public pages. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col bg-[radial-gradient(60rem_36rem_at_85%_-10%,oklch(0.9_0.06_280/0.75),transparent_70%),radial-gradient(44rem_30rem_at_-5%_105%,oklch(0.93_0.04_262/0.7),transparent_70%)]">
      <header className="mx-auto flex w-full max-w-6xl px-5 pt-6 sm:px-8">
        <Brand />
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-5 py-10 sm:px-8 sm:py-14">
        {children}
      </main>
    </div>
  );
}
