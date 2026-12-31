"use client";

import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatDate, formatTime } from "../format";
import type { Enquiry } from "../types/enquiry";
import { ContactLinks } from "./contact-links";
import { CustomerAvatar } from "./customer-avatar";
import { DraftReply } from "./draft-reply";
import { TagBadge } from "./tag-badge";

type EnquirySheetProps = { enquiry?: Enquiry; open: boolean; onClose: () => void };

/** The full enquiry and its draft reply, in a panel that slides in from the right. */
export function EnquirySheet({ enquiry, open, onClose }: EnquirySheetProps) {
  return (
    <Dialog.Root open={open && !!enquiry} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-panel/40 transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
        <Dialog.Popup className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xl flex-col bg-card shadow-2xl transition-transform duration-300 ease-out outline-none data-ending-style:translate-x-full data-starting-style:translate-x-full motion-reduce:transition-none">
          {enquiry && <EnquiryDetail enquiry={enquiry} />}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function EnquiryDetail({ enquiry }: { enquiry: Enquiry }) {
  const { id, name, email, phone, message, intent, draftReply, aiStatus, createdAt } = enquiry;
  return (
    <>
      <div className="flex items-start gap-3 border-b px-5 py-4 sm:px-7 sm:py-5">
        <CustomerAvatar name={name} />
        <div className="min-w-0 flex-1">
          <Dialog.Title className="text-lg leading-snug font-semibold break-words">{name}</Dialog.Title>
          <time dateTime={createdAt} className="text-sm text-muted-foreground">
            {formatDate(createdAt)}, {formatTime(createdAt)}
          </time>
        </div>
        <Dialog.Close render={<Button variant="ghost" size="icon-lg" aria-label="Close" />}>
          <X aria-hidden />
        </Dialog.Close>
      </div>
      <div className="flex-1 space-y-7 overflow-y-auto px-5 py-6 sm:px-7">
        <section aria-labelledby="message-heading" className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h3 id="message-heading" className="font-semibold">
              Message
            </h3>
            <TagBadge intent={intent} aiStatus={aiStatus} />
          </div>
          <p className="text-[0.9375rem] leading-relaxed break-words whitespace-pre-wrap">{message}</p>
          <div className="pt-1 text-sm">
            <ContactLinks email={email} phone={phone} />
          </div>
        </section>
        <DraftReply id={id} aiStatus={aiStatus} draftReply={draftReply} />
      </div>
    </>
  );
}
