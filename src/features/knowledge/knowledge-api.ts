import { baseApi } from "@/lib/store/base-api";
import type { KnowledgeEntry, NewKnowledgeEntry } from "./types/knowledge";

const knowledgeApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getKnowledge: build.query<{ items: KnowledgeEntry[] }, void>({
      query: () => "/knowledge",
      providesTags: ["Knowledge"],
    }),
    addKnowledge: build.mutation<{ id: number }, NewKnowledgeEntry>({
      query: (body) => ({ url: "/knowledge", method: "POST", body }),
      invalidatesTags: ["Knowledge"],
    }),
    deleteKnowledge: build.mutation<null, number>({
      query: (id) => ({ url: `/knowledge/${id}`, method: "DELETE" }),
      invalidatesTags: ["Knowledge"],
    }),
  }),
});

export const { useGetKnowledgeQuery, useAddKnowledgeMutation, useDeleteKnowledgeMutation } =
  knowledgeApi;
