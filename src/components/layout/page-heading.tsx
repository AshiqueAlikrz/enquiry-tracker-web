import { cn } from "@/lib/utils";

type PageHeadingProps = { title: string; description: string; className?: string };

export function PageHeading({ title, description, className }: PageHeadingProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <h1 className="font-heading text-3xl font-semibold tracking-tight text-balance">{title}</h1>
      <p className="max-w-prose text-pretty text-muted-foreground">{description}</p>
    </div>
  );
}
