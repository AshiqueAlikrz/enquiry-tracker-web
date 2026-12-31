import { UserRound } from "lucide-react";
import { PageHeading } from "./page-heading";
import { Today } from "./today";

type DashboardHeaderProps = { title: string; description: string };

export function DashboardHeader(props: DashboardHeaderProps) {
  return (
    <header className="flex flex-col-reverse gap-5 sm:flex-row sm:items-start sm:justify-between">
      <PageHeading {...props} />
      <div className="flex shrink-0 items-center justify-between gap-4">
        <Today />
        <span
          role="img"
          aria-label="Signed in as admin"
          className="grid size-10 place-items-center rounded-full bg-foreground text-background"
        >
          <UserRound aria-hidden className="size-5" />
        </span>
      </div>
    </header>
  );
}
