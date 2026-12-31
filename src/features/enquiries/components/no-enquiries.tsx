import { Inbox, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";

type NoEnquiriesProps = {
  icon?: LucideIcon;
  title?: string;
  description?: string;
  children?: ReactNode;
};

export function NoEnquiries({
  icon: Icon = Inbox,
  title = "No enquiries yet",
  description = "New enquiries will appear here.",
  children,
}: NoEnquiriesProps) {
  return (
    <Empty className="rounded-2xl border bg-card py-16">
      <EmptyHeader>
        <EmptyMedia
          variant="icon"
          className="size-12 rounded-full bg-accent text-accent-foreground [&_svg:not([class*='size-'])]:size-5"
        >
          <Icon aria-hidden />
        </EmptyMedia>
        <EmptyTitle className="text-lg font-semibold">{title}</EmptyTitle>
        <EmptyDescription>{description}</EmptyDescription>
      </EmptyHeader>
      {children && <EmptyContent>{children}</EmptyContent>}
    </Empty>
  );
}
