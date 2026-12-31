"use client";

import { SearchX } from "lucide-react";
import { useState } from "react";
import { Notice } from "@/components/common/notice";
import { Button } from "@/components/ui/button";
import { errorMessage } from "@/lib/store/error-message";
import type { Category } from "../categories";
import type { Enquiry } from "../types/enquiry";
import { useEnquiryPage } from "../use-enquiry-page";
import { EnquiryFilters } from "./enquiry-filters";
import { EnquiryRows, EnquiryRowsSkeleton } from "./enquiry-rows";
import { ListPagination } from "./list-pagination";
import { NoEnquiries } from "./no-enquiries";

function matches({ name, email, phone, message }: Enquiry, search: string) {
  const term = search.trim().toLowerCase();
  return [name, email, phone, message].some((text) => text?.toLowerCase().includes(term));
}

type EnquiryListProps = { cursor?: string; initialCategory?: Category };

/** One page of enquiries. The API has no search, so the filters only cover the loaded page. */
export function EnquiryList({ cursor, initialCategory }: EnquiryListProps) {
  const { page, error } = useEnquiryPage(cursor);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(initialCategory);

  if (!page) return error ? <Notice message={errorMessage(error)} /> : <EnquiryRowsSkeleton />;

  const { items, nextCursor } = page;
  if (items.length === 0) return <NoEnquiries />;

  const shown = items.filter(
    (enquiry) => (!category || enquiry.intent === category) && matches(enquiry, search),
  );
  const hasOtherPages = !!cursor || !!nextCursor;

  function clearFilters() {
    setSearch("");
    setCategory(undefined);
  }

  return (
    <div className="space-y-5">
      <Notice message={error && errorMessage(error)} />
      <EnquiryFilters
        search={search}
        onSearch={setSearch}
        category={category}
        onCategory={setCategory}
      />
      <p role="status" className="text-sm text-muted-foreground">
        Showing {shown.length} of {items.length}
        {hasOtherPages && " on this page. Search and filters cover this page only."}
      </p>
      {shown.length === 0 && (
        <NoEnquiries
          icon={SearchX}
          title="No matches"
          description={
            hasOtherPages
              ? "Nothing on this page matches. Clear the filters, or try another page."
              : "No enquiry matches your search and filters."
          }
        >
          <Button variant="outline" size="lg" className="px-4" onClick={clearFilters}>
            Clear filters
          </Button>
        </NoEnquiries>
      )}
      <div hidden={shown.length === 0}>
        <EnquiryRows items={shown} loaded={items} />
      </div>
      <ListPagination isFirstPage={!cursor} nextCursor={nextCursor} category={category} />
    </div>
  );
}
