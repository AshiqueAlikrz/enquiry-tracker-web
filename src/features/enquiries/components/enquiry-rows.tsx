"use client";

import { ChevronRight, Sparkles } from "lucide-react";
import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate, formatTime } from "../format";
import type { Enquiry } from "../types/enquiry";
import { CustomerAvatar } from "./customer-avatar";
import { EnquirySheet } from "./enquiry-sheet";
import { TagBadge } from "./tag-badge";

type EnquiryRowsProps = {
  /** The rows to show. */
  items: Enquiry[];
  /** Everything loaded, so an open enquiry stays open when a filter hides its row. */
  loaded: Enquiry[];
};

/** A list of enquiries. Selecting one opens it in full. */
export function EnquiryRows({ items, loaded }: EnquiryRowsProps) {
  const [selectedId, setSelectedId] = useState<string>();
  // Separate from the id, so the panel keeps its content while it slides away.
  const [open, setOpen] = useState(false);

  function select(id: string) {
    setSelectedId(id);
    setOpen(true);
  }

  return (
    <>
      <ul className="divide-y overflow-hidden rounded-2xl border bg-card">
        {items.map((enquiry) => (
          <EnquiryRow key={enquiry.id} enquiry={enquiry} onSelect={() => select(enquiry.id)} />
        ))}
      </ul>
      <EnquirySheet
        enquiry={loaded.find((enquiry) => enquiry.id === selectedId)}
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}

const draftStatus = {
  pending: "The draft reply is being written.",
  failed: "The AI step failed. Open to retry.",
};

function EnquiryRow({ enquiry, onSelect }: { enquiry: Enquiry; onSelect: () => void }) {
  const { name, email, phone, message, intent, draftReply, aiStatus, createdAt } = enquiry;
  return (
    <li className="group relative grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 px-4 py-4 transition-colors hover:bg-muted/60 has-[button:focus-visible]:bg-muted/60 sm:px-5 md:grid-cols-[auto_minmax(0,11rem)_minmax(0,1fr)_7rem_6.5rem_auto] md:gap-x-4">
      <CustomerAvatar name={name} />
      <div className="min-w-0">
        {/* The button's ::after covers the row, so all of it can be clicked. */}
        <button
          type="button"
          onClick={onSelect}
          aria-haspopup="dialog"
          className="block max-w-full cursor-pointer truncate text-left font-medium outline-none after:absolute after:inset-0 focus-visible:after:ring-3 focus-visible:after:ring-ring/50 focus-visible:after:ring-inset"
        >
          {name}
        </button>
        <p className="truncate text-sm text-muted-foreground">{email ?? phone}</p>
      </div>
      <div className="min-w-0 space-y-1.5 text-sm leading-relaxed max-md:order-1 max-md:col-span-full">
        <p className="line-clamp-2 break-words">{message}</p>
        <p className="flex items-start gap-1.5 text-muted-foreground">
          <Sparkles aria-hidden className="mt-1 size-3.5 shrink-0 text-ai" />
          <span className="sr-only">Draft reply:</span>
          <span className="line-clamp-2 min-w-0 break-words">
            {aiStatus === "done" ? draftReply : draftStatus[aiStatus]}
          </span>
        </p>
      </div>
      <div>
        <TagBadge intent={intent} aiStatus={aiStatus} />
      </div>
      <time
        dateTime={createdAt}
        className="text-xs leading-relaxed text-muted-foreground max-md:order-2 max-md:col-span-full"
      >
        {formatDate(createdAt)} <span className="md:block">{formatTime(createdAt)}</span>
      </time>
      <ChevronRight
        aria-hidden
        className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 max-md:hidden"
      />
    </li>
  );
}

export function EnquiryRowsSkeleton() {
  return (
    <div role="status" aria-label="Loading enquiries" className="divide-y rounded-2xl border bg-card">
      {[0, 1, 2, 3].map((row) => (
        <div key={row} className="flex items-center gap-4 px-5 py-5">
          <Skeleton className="size-10 rounded-full" />
          <div className="w-32 space-y-2">
            <Skeleton className="h-3.5" />
            <Skeleton className="h-3 w-3/4" />
          </div>
          <Skeleton className="h-3.5 flex-1" />
          <Skeleton className="h-6 w-20 rounded-full max-md:hidden" />
        </div>
      ))}
    </div>
  );
}
