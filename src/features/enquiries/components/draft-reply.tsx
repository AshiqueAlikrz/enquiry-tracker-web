import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import type { Enquiry } from "../types/enquiry";
import { CopyButton } from "./copy-button";
import { RetryButton } from "./retry-button";

const statusText = {
  pending: "The AI is still working on this. This page updates by itself.",
  failed: "The AI step failed. The enquiry itself is saved.",
};

type DraftReplyProps = Pick<Enquiry, "id" | "aiStatus" | "draftReply">;

export function DraftReply({ id, aiStatus, draftReply }: DraftReplyProps) {
  return (
    <section
      aria-labelledby="draft-heading"
      className="space-y-4 rounded-2xl border border-ai-border bg-ai-surface p-4 sm:p-5"
    >
      <div className="flex items-center gap-2.5">
        <span className="grid size-8 place-items-center rounded-lg bg-ai text-white">
          <Sparkles aria-hidden className="size-4" />
        </span>
        <h3 id="draft-heading" className="font-semibold">
          AI Suggested Reply
        </h3>
        <Badge variant="outline" className="ml-auto h-6 border-ai-border bg-card px-2.5 text-ai">
          Draft
        </Badge>
      </div>
      {aiStatus === "done" ? (
        <>
          <p className="rounded-xl border border-ai-border/70 bg-card p-4 text-[0.9375rem] leading-relaxed break-words whitespace-pre-wrap">
            {draftReply}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">Check this draft before you send it.</p>
            {draftReply && <CopyButton text={draftReply} />}
          </div>
        </>
      ) : (
        <>
          {aiStatus === "pending" && (
            <div aria-hidden className="space-y-2.5 rounded-xl border border-ai-border/70 bg-card p-4">
              <Skeleton className="h-3.5 w-1/3 bg-ai-border/60" />
              <Skeleton className="h-3.5 w-full bg-ai-border/60" />
              <Skeleton className="h-3.5 w-4/5 bg-ai-border/60" />
            </div>
          )}
          <p className="text-sm text-muted-foreground">{statusText[aiStatus]}</p>
          <RetryButton id={id} />
        </>
      )}
    </section>
  );
}
