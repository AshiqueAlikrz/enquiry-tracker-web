import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { SubmitButton } from "@/components/submit-button";
import { logOut } from "./actions";
import { getEnquiries } from "./data";
import { EnquiryCard } from "./enquiry-card";

export const metadata: Metadata = { title: "Enquiries admin", robots: { index: false } };

type SearchParams = PageProps<"/admin">["searchParams"];

export default function AdminPage({ searchParams }: PageProps<"/admin">) {
  return (
    <main className="mx-auto max-w-3xl space-y-6 px-4 py-12">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Enquiries</h1>
        <form action={logOut}>
          <SubmitButton>Sign out</SubmitButton>
        </form>
      </div>
      <Suspense fallback={<p>Loading enquiries…</p>}>
        <EnquiryList searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function EnquiryList({ searchParams }: { searchParams: SearchParams }) {
  const { cursor } = await searchParams;
  const result = await getEnquiries(typeof cursor === "string" ? cursor : undefined);

  if (!result.ok) return <p role="alert">{result.message}</p>;
  const { items, nextCursor } = result.data;
  if (items.length === 0) return <p>No enquiries yet.</p>;

  return (
    <>
      <ul className="space-y-4">
        {items.map((enquiry) => (
          <EnquiryCard key={enquiry.id} enquiry={enquiry} />
        ))}
      </ul>
      <nav className="flex gap-4 text-sm underline">
        {cursor && <Link href="/admin">Newest</Link>}
        {nextCursor && <Link href={{ query: { cursor: nextCursor } }}>Older</Link>}
      </nav>
    </>
  );
}
