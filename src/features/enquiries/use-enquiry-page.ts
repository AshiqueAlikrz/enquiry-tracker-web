"use client";

import { useState } from "react";
import { useGetEnquiriesQuery } from "./enquiries-api";
import type { EnquiryPage } from "./types/enquiry";

const POLL_MS = 5_000;

const hasPending = (page?: EnquiryPage) =>
  page?.items.some((enquiry) => enquiry.aiStatus === "pending") ?? false;

/** Loads one page of enquiries, and keeps checking while the AI is working on any of them. */
export function useEnquiryPage(cursor?: string) {
  const [polling, setPolling] = useState(false);
  // currentData, unlike data, is empty while a different page loads.
  const { currentData, error } = useGetEnquiriesQuery(cursor, {
    refetchOnMountOrArgChange: true,
    pollingInterval: polling ? POLL_MS : 0,
    skipPollingIfUnfocused: true,
  });
  const shouldPoll = hasPending(currentData);
  if (polling !== shouldPoll) setPolling(shouldPoll);

  return { page: currentData, error };
}
