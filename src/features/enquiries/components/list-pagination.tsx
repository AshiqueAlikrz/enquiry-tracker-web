import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { Category } from "../categories";

// cn() lets the outline border replace the base transparent one.
const linkStyle = cn(buttonVariants({ variant: "outline", size: "lg" }), "bg-card px-4");

type ListPaginationProps = {
  isFirstPage: boolean;
  nextCursor: string | null;
  /** Kept in the links, so the filter stays on between pages. */
  category?: Category;
};

export function ListPagination({ isFirstPage, nextCursor, category }: ListPaginationProps) {
  const filter = category && { category };
  return (
    <nav aria-label="Pages" className="flex justify-between gap-2">
      {!isFirstPage && (
        <Link href={{ pathname: ROUTES.admin, query: filter }} className={linkStyle}>
          <ArrowLeft aria-hidden />
          Newest
        </Link>
      )}
      {nextCursor && (
        <Link
          href={{ pathname: ROUTES.admin, query: { ...filter, cursor: nextCursor } }}
          className={cn(linkStyle, "ml-auto")}
        >
          Older
          <ArrowRight aria-hidden />
        </Link>
      )}
    </nav>
  );
}
