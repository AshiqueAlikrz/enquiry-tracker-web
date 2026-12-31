import { CircleAlert, CircleCheck, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { categories } from "../categories";
import type { Enquiry } from "../types/enquiry";

const tags = {
  ...categories,
  pending: { label: "Pending", icon: Clock, className: "bg-amber-100 text-amber-900" },
  failed: { label: "AI failed", icon: CircleAlert, className: "bg-orange-100 text-orange-900" },
  done: { label: "Done", icon: CircleCheck, className: "bg-secondary text-secondary-foreground" },
};

/** Shows the intent, or the AI status while there is no intent yet. */
export function TagBadge({ intent, aiStatus }: Pick<Enquiry, "intent" | "aiStatus">) {
  const { label, icon: Icon, className } = tags[intent ?? aiStatus];
  return (
    <Badge className={cn("h-6 gap-1.5 px-2.5", className)}>
      <Icon aria-hidden />
      {label}
    </Badge>
  );
}
