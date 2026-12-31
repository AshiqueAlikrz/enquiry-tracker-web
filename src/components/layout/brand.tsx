import { Inbox } from "lucide-react";
import { BRAND } from "@/lib/constants";

/** The logo and name. The name takes the text colour around it. */
export function Brand() {
  return (
    <div className="flex items-center gap-2.5 text-[1.0625rem] font-semibold tracking-tight">
      <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
        <Inbox aria-hidden className="size-4.5" />
      </span>
      {BRAND.name}
    </div>
  );
}
