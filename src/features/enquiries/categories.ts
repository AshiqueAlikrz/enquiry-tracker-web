import { CalendarDays, type LucideIcon, MessageCircle, Tag, TriangleAlert } from "lucide-react";
import type { Enquiry } from "./types/enquiry";

export type Category = NonNullable<Enquiry["intent"]>;
type CategoryStyle = { label: string; icon: LucideIcon; className: string };

/** The name, icon and colour of each category, the same everywhere it appears. */
export const categories: Record<Category, CategoryStyle> = {
  pricing: { label: "Pricing", icon: Tag, className: "bg-blue-100 text-blue-800" },
  booking: { label: "Booking", icon: CalendarDays, className: "bg-purple-100 text-purple-800" },
  complaint: { label: "Complaint", icon: TriangleAlert, className: "bg-red-100 text-red-800" },
  other: { label: "Other", icon: MessageCircle, className: "bg-zinc-200/70 text-zinc-700" },
};

export const categoryKeys = Object.keys(categories) as Category[];

export const isCategory = (value: unknown): value is Category =>
  typeof value === "string" && Object.hasOwn(categories, value);
