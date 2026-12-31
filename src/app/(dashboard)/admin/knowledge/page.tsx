import type { Metadata } from "next";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { KnowledgeForm } from "@/features/knowledge/components/knowledge-form";
import { KnowledgeList } from "@/features/knowledge/components/knowledge-list";
import { PdfUpload } from "@/features/knowledge/components/pdf-upload";

export const metadata: Metadata = { title: "Business info", robots: { index: false } };

export default function KnowledgePage() {
  return (
    <>
      <DashboardHeader
        title="Business Info"
        description="The AI uses these facts when it drafts replies. Only add what customers may see."
      />
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="space-y-6 xl:order-last">
          <PdfUpload />
          <KnowledgeForm />
        </div>
        <KnowledgeList />
      </div>
    </>
  );
}
