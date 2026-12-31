import { type LucideIcon, Mail, Phone } from "lucide-react";
import type { Enquiry } from "../types/enquiry";

export function ContactLinks({ email, phone }: Pick<Enquiry, "email" | "phone">) {
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 text-muted-foreground">
      {email && (
        <ContactLink icon={Mail} href={`mailto:${encodeURIComponent(email)}`} text={email} />
      )}
      {phone && (
        <ContactLink icon={Phone} href={`tel:${phone.replace(/[^\d+]/g, "")}`} text={phone} />
      )}
    </div>
  );
}

type ContactLinkProps = { icon: LucideIcon; href: string; text: string };

function ContactLink({ icon: Icon, href, text }: ContactLinkProps) {
  return (
    <a
      href={href}
      className="inline-flex min-w-0 items-center gap-1.5 rounded-sm outline-none hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <Icon aria-hidden className="size-4 shrink-0" />
      <span className="min-w-0 break-all">{text}</span>
    </a>
  );
}
