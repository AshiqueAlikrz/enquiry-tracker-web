import type { Metadata } from "next";
import { Suspense } from "react";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { isCategory } from "@/features/enquiries/categories";
import { EnquiryList } from "@/features/enquiries/components/enquiry-list";
import { EnquiryRowsSkeleton } from "@/features/enquiries/components/enquiry-rows";

export const metadata: Metadata = { title: "All enquiries", robots: { index: false } };

type EnquiriesPageProps = PageProps<"/admin">;

export default function EnquiriesPage({ searchParams }: EnquiriesPageProps) {
  return (
    <>
      <DashboardHeader
        title="All Enquiries"
        description="Newest first. Check each draft reply before you send it."
      />
      <Suspense fallback={<EnquiryRowsSkeleton />}>
        <CurrentEnquiries searchParams={searchParams} />
      </Suspense>
    </>
  );
}

/** Reads the URL inside Suspense, so the heading shows at once while the list loads. */
async function CurrentEnquiries({ searchParams }: Pick<EnquiriesPageProps, "searchParams">) {
  const { cursor, category } = await searchParams;
  const initialCategory = isCategory(category) ? category : undefined;
  return (
    <EnquiryList
      // Starts again when a link asks for a different category.
      key={initialCategory ?? "all"}
      cursor={typeof cursor === "string" ? cursor : undefined}
      initialCategory={initialCategory}
    />
  );
}
