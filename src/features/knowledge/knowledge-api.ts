import { baseApi } from "@/lib/store/base-api";
import type { Knowledge, KnowledgeFile, NewKnowledgeEntry } from "./types/knowledge";

const knowledgeApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getKnowledge: build.query<Knowledge, void>({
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
    uploadFile: build.mutation<KnowledgeFile, File>({
      query: (file) => ({
        url: "/knowledge/files",
        method: "PUT",
        params: { name: file.name },
        headers: { "content-type": "application/pdf" },
        body: file,
      }),
      invalidatesTags: ["Knowledge"],
    }),
    deleteFile: build.mutation<null, string>({
      query: (name) => ({ url: "/knowledge/files", method: "DELETE", params: { name } }),
      invalidatesTags: ["Knowledge"],
    }),
  }),
});

export const {
  useGetKnowledgeQuery,
  useAddKnowledgeMutation,
  useDeleteKnowledgeMutation,
  useUploadFileMutation,
  useDeleteFileMutation,
} = knowledgeApi;
