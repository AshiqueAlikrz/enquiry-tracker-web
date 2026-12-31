import Link from "next/link";
import { PageHeading } from "@/components/layout/page-heading";
import { PageShell } from "@/components/layout/page-shell";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";

export default function NotFound() {
  return (
    <PageShell>
      <PageHeading title="Page not found" description="This page doesn't exist." />
      <Link href={ROUTES.home} className={buttonVariants({ size: "lg", className: "h-11 px-5" })}>
        Go to the enquiry form
      </Link>
    </PageShell>
  );
}
