"use client";

import { useEffect } from "react";
import { PageHeading } from "@/components/layout/page-heading";
import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";

type ErrorPageProps = { error: unknown; retry: () => void };

export default function ErrorPage({ error, retry }: ErrorPageProps) {
  useEffect(() => console.error(error), [error]);
  return (
    <PageShell>
      <PageHeading title="Something went wrong" description="Please try again in a moment." />
      <Button size="lg" className="h-11 px-5" onClick={retry}>
        Try again
      </Button>
    </PageShell>
  );
}
