import type { Enquiry } from "./data";
import { RetryForm } from "./retry-form";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "UTC",
});

const statusText = {
  pending: "The AI is still working on this. Reload in a few seconds.",
  failed: "The AI step failed. The enquiry itself is saved.",
};

export function EnquiryCard({ enquiry }: { enquiry: Enquiry }) {
  const { id, name, email, phone, message, intent, draftReply, aiStatus, createdAt } = enquiry;
  return (
    <li className="space-y-3 rounded-lg border border-neutral-200 bg-white p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-semibold break-words">{name}</h2>
        <time dateTime={createdAt} className="text-sm text-neutral-600">
          {dateFormat.format(new Date(createdAt))} UTC
        </time>
      </div>
      <p className="text-sm break-words text-neutral-600">
        {[email, phone].filter(Boolean).join(" · ")}
      </p>
      <p className="break-words whitespace-pre-wrap">{message}</p>
      <div className="space-y-2 rounded-md bg-neutral-100 p-3 text-sm">
        <span className="inline-block rounded bg-neutral-900 px-2 py-0.5 text-xs font-medium text-white">
          {intent ?? aiStatus}
        </span>
        {aiStatus === "done" ? (
          <p className="break-words whitespace-pre-wrap">{draftReply}</p>
        ) : (
          <>
            <p>{statusText[aiStatus]}</p>
            <RetryForm id={id} />
          </>
        )}
      </div>
    </li>
  );
}
