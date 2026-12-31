"use client";

import { BookOpen, Inbox } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ROUTES } from "@/lib/constants";

const links = [
  { href: ROUTES.admin, label: "All Enquiries", icon: Inbox },
  { href: ROUTES.knowledge, label: "Business Info", icon: BookOpen },
];

export function DashboardNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="flex gap-1 lg:flex-col">
      {links.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          aria-current={pathname === href ? "page" : undefined}
          className="flex h-10 items-center gap-2.5 rounded-lg px-3 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=page]:bg-accent aria-[current=page]:text-accent-foreground"
        >
          <Icon aria-hidden className="size-4.5 max-sm:hidden" />
          {label}
        </Link>
      ))}
    </nav>
  );
}
