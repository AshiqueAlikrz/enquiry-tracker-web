import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { categories, type Category, categoryKeys } from "../categories";

type EnquiryFiltersProps = {
  search: string;
  onSearch: (search: string) => void;
  category?: Category;
  onCategory: (category?: Category) => void;
};

export function EnquiryFilters({ search, onSearch, category, onCategory }: EnquiryFiltersProps) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="relative lg:w-80">
        <Search
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          type="search"
          aria-label="Search this page of enquiries"
          placeholder="Search name, contact or message"
          value={search}
          onChange={(event) => onSearch(event.target.value)}
          className="h-10 bg-card pl-10"
        />
      </div>
      <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-1.5">
        <FilterButton label="All" active={!category} onClick={() => onCategory(undefined)} />
        {categoryKeys.map((key) => (
          <FilterButton
            key={key}
            label={categories[key].label}
            active={category === key}
            onClick={() => onCategory(key)}
          />
        ))}
      </div>
    </div>
  );
}

type FilterButtonProps = { label: string; active: boolean; onClick: () => void };

function FilterButton({ label, active, onClick }: FilterButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className="h-9 cursor-pointer rounded-full border bg-card px-3.5 text-sm font-medium text-muted-foreground transition-colors outline-none hover:border-input hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background"
    >
      {label}
    </button>
  );
}
