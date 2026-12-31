import { baseApi } from "@/lib/store/base-api";
import type { EnquiryPage } from "./types/enquiry";

const enquiriesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getEnquiries: build.query<EnquiryPage, string | undefined>({
      query: (cursor) => ({ url: "/enquiries", params: { cursor } }),
      providesTags: ["Enquiry"],
    }),
    /** Runs the AI step again, then reloads the list. */
    retryDraft: build.mutation<null, string>({
      query: (id) => ({ url: `/enquiries/${encodeURIComponent(id)}/triage`, method: "POST" }),
      invalidatesTags: ["Enquiry"],
    }),
  }),
});

export const { useGetEnquiriesQuery, useRetryDraftMutation } = enquiriesApi;
