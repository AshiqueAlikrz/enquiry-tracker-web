"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const labels = { idle: "Copy reply", copied: "Copied", failed: "Couldn't copy" };

export function CopyButton({ text }: { text: string }) {
  const [status, setStatus] = useState<keyof typeof labels>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      // Browsers block the clipboard without HTTPS or permission.
      setStatus("failed");
    }
  }

  return (
    <Button size="lg" className="bg-ai px-3.5 hover:bg-ai/90" onClick={copy}>
      {status === "copied" ? <Check aria-hidden /> : <Copy aria-hidden />}
      <span aria-live="polite">{labels[status]}</span>
    </Button>
  );
}
