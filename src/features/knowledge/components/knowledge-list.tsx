"use client";

import { BookOpen, Trash2 } from "lucide-react";
import type { ReactNode } from "react";
import { Notice } from "@/components/common/notice";
import { Button } from "@/components/ui/button";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { errorMessage } from "@/lib/store/error-message";
import {
  useDeleteFileMutation,
  useDeleteKnowledgeMutation,
  useGetKnowledgeQuery,
} from "../knowledge-api";
import type { KnowledgeEntry, KnowledgeFile } from "../types/knowledge";

export function KnowledgeList() {
  const { data, error } = useGetKnowledgeQuery(undefined, { refetchOnMountOrArgChange: true });

  if (!data) return error ? <Notice message={errorMessage(error)} /> : <KnowledgeListSkeleton />;
  if (data.items.length + data.files.length === 0) return <NoKnowledge />;

  return (
    <div className="space-y-3">
      <Notice message={error && errorMessage(error)} />
      <ul className="divide-y overflow-hidden rounded-2xl border bg-card">
        {data.files.map((file) => (
          <FileRow key={file.name} file={file} />
        ))}
        {data.items.map((entry) => (
          <EntryRow key={entry.id} entry={entry} />
        ))}
      </ul>
    </div>
  );
}

function FileRow({ file: { name, parts } }: { file: KnowledgeFile }) {
  const [deleteFile, state] = useDeleteFileMutation();
  return (
    <Row title={name} onDelete={() => deleteFile(name)} {...state}>
      PDF, saved in {parts} {parts === 1 ? "part" : "parts"}
    </Row>
  );
}

function EntryRow({ entry: { id, title, content } }: { entry: KnowledgeEntry }) {
  const [deleteKnowledge, state] = useDeleteKnowledgeMutation();
  return (
    <Row title={title} onDelete={() => deleteKnowledge(id)} {...state}>
      {content}
    </Row>
  );
}

type RowProps = {
  title: string;
  children: ReactNode;
  onDelete: () => void;
  isLoading: boolean;
  error?: unknown;
};

function Row({ title, children, onDelete, isLoading, error }: RowProps) {
  function confirmDelete() {
    if (window.confirm(`Delete "${title}"? The AI will stop using it.`)) onDelete();
  }

  return (
    <li className="space-y-3 px-4 py-4 sm:px-5">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1 space-y-1">
          <h3 className="font-medium break-words">{title}</h3>
          <p className="text-sm leading-relaxed break-words whitespace-pre-wrap text-muted-foreground">
            {children}
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon-lg"
          className="text-muted-foreground hover:text-destructive"
          aria-label={`Delete ${title}`}
          disabled={isLoading}
          onClick={confirmDelete}
        >
          {isLoading ? <Spinner aria-hidden /> : <Trash2 aria-hidden />}
        </Button>
      </div>
      <Notice message={error ? errorMessage(error) : undefined} />
    </li>
  );
}

function NoKnowledge() {
  return (
    <Empty className="rounded-2xl border bg-card py-16">
      <EmptyHeader>
        <EmptyMedia
          variant="icon"
          className="size-12 rounded-full bg-accent text-accent-foreground [&_svg:not([class*='size-'])]:size-5"
        >
          <BookOpen aria-hidden />
        </EmptyMedia>
        <EmptyTitle className="text-lg font-semibold">No information yet</EmptyTitle>
        <EmptyDescription>
          Upload a PDF, or type your prices, hours and policies, so the AI can use them in its replies.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}

function KnowledgeListSkeleton() {
  return (
    <div role="status" aria-label="Loading information" className="divide-y rounded-2xl border bg-card">
      {[0, 1, 2].map((row) => (
        <div key={row} className="space-y-2.5 px-5 py-5">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-3.5" />
        </div>
      ))}
    </div>
  );
}
