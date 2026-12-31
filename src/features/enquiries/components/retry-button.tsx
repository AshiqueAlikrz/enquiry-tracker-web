"use client";

import { RotateCw } from "lucide-react";
import { Notice } from "@/components/common/notice";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { errorMessage } from "@/lib/store/error-message";
import { useRetryDraftMutation } from "../enquiries-api";

export function RetryButton({ id }: { id: string }) {
  const [retryDraft, { isLoading, error }] = useRetryDraftMutation();
  return (
    <div className="space-y-2">
      <Button
        variant="outline"
        size="lg"
        className="border-ai-border bg-card px-3.5 text-ai hover:bg-card hover:border-ai hover:text-ai"
        disabled={isLoading}
        aria-busy={isLoading}
        onClick={() => retryDraft(id)}
      >
        {isLoading ? <Spinner aria-hidden /> : <RotateCw aria-hidden />}
        Retry AI
      </Button>
      <Notice message={error && errorMessage(error)} />
    </div>
  );
}
