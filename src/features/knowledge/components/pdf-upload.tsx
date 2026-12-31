"use client";

import { FileUp } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Notice } from "@/components/common/notice";
import { InputField } from "@/components/forms/form-field";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { errorMessage } from "@/lib/store/error-message";
import { useUploadFileMutation } from "../knowledge-api";

// The API has the same limit.
const MAX_BYTES = 4 * 1024 * 1024;

export function PdfUpload() {
  const [uploadFile, { isLoading, isSuccess, error, reset }] = useUploadFileMutation();
  const [tooLarge, setTooLarge] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const file = new FormData(form).get("file");
    if (!(file instanceof File)) return;

    setTooLarge(file.size > MAX_BYTES);
    if (file.size > MAX_BYTES) return reset();
    const result = await uploadFile(file);
    if (!result.error) form.reset();
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border bg-card p-5 sm:p-6">
      <FieldGroup>
        <h2 className="text-lg font-semibold tracking-tight">Upload a PDF</h2>
        <InputField
          label="PDF file"
          name="file"
          type="file"
          accept="application/pdf,.pdf"
          className="h-11 bg-card px-3.5 py-2 shadow-xs"
          required
        />
        <Notice
          message={tooLarge ? "Choose a PDF smaller than 4 MB." : error && errorMessage(error)}
        />
        <Button type="submit" size="lg" className="h-11" disabled={isLoading} aria-busy={isLoading}>
          {isLoading ? <Spinner aria-hidden /> : <FileUp aria-hidden />}
          Upload PDF
        </Button>
        <p role="status" className="text-sm text-muted-foreground">
          {isSuccess
            ? "Uploaded. The AI will use it for new enquiries."
            : "Up to 4 MB and about 20 pages of text. Scanned pages can't be read. The same file name replaces the old file."}
        </p>
      </FieldGroup>
    </form>
  );
}
