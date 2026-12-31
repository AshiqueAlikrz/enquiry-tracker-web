import type { ReactNode } from "react";
import { Brand } from "./brand";

type AuthShellProps = { statement: string; children: ReactNode };

/** A dark branded panel on one side, and a form on the other. */
export function AuthShell({ statement, children }: AuthShellProps) {
  return (
    <div className="flex min-h-svh flex-col lg:grid lg:grid-cols-2">
      <div className="relative isolate flex flex-col justify-between gap-16 overflow-hidden bg-panel bg-[radial-gradient(40rem_32rem_at_90%_0%,oklch(0.48_0.21_274/0.85),transparent_70%),radial-gradient(34rem_28rem_at_0%_100%,oklch(0.45_0.17_293/0.55),transparent_70%)] px-5 py-6 text-panel-foreground sm:px-10 lg:p-12">
        <Bubbles />
        <Brand />
        <p className="hidden max-w-md text-4xl leading-[1.15] font-semibold tracking-tight text-balance lg:block">
          {statement}
        </p>
      </div>
      <main className="flex flex-1 items-start justify-center bg-card px-5 py-12 sm:px-10 sm:py-20 lg:items-center lg:p-12">
        <div className="w-full max-w-sm space-y-8">{children}</div>
      </main>
    </div>
  );
}

/** Decoration: an enquiry and its reply, as two large speech bubbles. */
function Bubbles() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 520 420"
      fill="none"
      className="absolute top-24 -right-10 -z-10 hidden w-[85%] lg:block"
    >
      <path
        d="M150 20h320a34 34 0 0 1 34 34v116a34 34 0 0 1-34 34H214l-50 42v-42h-14a34 34 0 0 1-34-34V54a34 34 0 0 1 34-34Z"
        fill="white"
        fillOpacity="0.07"
        stroke="white"
        strokeOpacity="0.22"
      />
      <path
        d="M54 176h270a34 34 0 0 1 34 34v104a34 34 0 0 1-34 34h-14v42l-50-42H54a34 34 0 0 1-34-34V210a34 34 0 0 1 34-34Z"
        fill="oklch(0.31 0.06 278)"
        stroke="white"
        strokeOpacity="0.35"
      />
      <g stroke="white" strokeWidth="10" strokeLinecap="round">
        <path d="M166 76h250M166 112h180" strokeOpacity="0.2" />
        <path d="M66 232h220M66 268h244M66 304h120" strokeOpacity="0.45" />
      </g>
    </svg>
  );
}
