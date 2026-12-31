import { initials } from "../format";

export function CustomerAvatar({ name }: { name: string }) {
  return (
    <span
      aria-hidden
      className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-[0.8125rem] font-semibold text-accent-foreground"
    >
      {initials(name)}
    </span>
  );
}
