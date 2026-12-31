import { EnquiryForm } from "./enquiry-form";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-lg space-y-6 px-4 py-12">
      <h1 className="text-2xl font-semibold">Send us an enquiry</h1>
      <EnquiryForm />
    </main>
  );
}
