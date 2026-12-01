import type { LucideIcon } from "lucide-react";

export function IconTile({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="flex size-11 shrink-0 items-center justify-center rounded-[10px] bg-tint text-acct">
      <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
    </span>
  );
}
