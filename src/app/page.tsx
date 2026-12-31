import { PageShell } from "@/components/layout/page-shell";
import { EnquiryForm } from "@/features/enquiries/components/enquiry-form";
import { categories } from "@/features/enquiries/categories";
import { BRAND } from "@/lib/constants";
import { cn } from "@/lib/utils";

const topics = [
  { ...categories.pricing, label: "Pricing" },
  { ...categories.booking, label: "Bookings" },
  { ...categories.complaint, label: "Complaints" },
  { ...categories.other, label: "Anything else" },
];

export default function HomePage() {
  return (
    <PageShell>
      <div className="grid items-center gap-10 lg:min-h-[calc(100svh-11rem)] lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="space-y-6 lg:space-y-10">
          <div className="space-y-5">
            <h1 className="text-[2.625rem] leading-[1.05] font-semibold tracking-[-0.035em] text-balance sm:text-6xl xl:text-7xl">
              How Can We Help You Today?
            </h1>
            <p className="max-w-md text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
              {BRAND.description}
            </p>
          </div>
          <Topics />
        </div>
        <div className="rounded-3xl border border-foreground/6 bg-card p-5 shadow-raised sm:p-8">
          <EnquiryForm />
        </div>
      </div>
    </PageShell>
  );
}

function Topics() {
  return (
    <div className="hidden space-y-4 lg:block">
      <h2 className="text-sm text-muted-foreground">What you can ask about</h2>
      <ul className="grid max-w-md grid-cols-2 gap-x-6 gap-y-4 font-medium">
        {topics.map(({ icon: Icon, label, className }) => (
          <li key={label} className="flex items-center gap-3">
            <span className={cn("grid size-9 place-items-center rounded-lg", className)}>
              <Icon aria-hidden className="size-4.5" />
            </span>
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}
