import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

export function Checklist({ items, single = false }: { items: string[]; single?: boolean }) {
  return (
    <ul
      data-reveal
      className={cn(
        "m-0 grid list-none gap-x-10 gap-y-4 p-0",
        single ? "grid-cols-1" : "grid-cols-[repeat(auto-fit,minmax(240px,1fr))]",
      )}
    >
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-base leading-[1.55] text-ink">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-[6px] bg-tint text-acct">
            <Check size={16} strokeWidth={2.2} aria-hidden="true" />
          </span>
          <span className="min-w-0 [overflow-wrap:anywhere]">{item}</span>
        </li>
      ))}
    </ul>
  );
}
