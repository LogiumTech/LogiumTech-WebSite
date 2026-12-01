import { cn } from "@/lib/cn";

export function ImagePlaceholder({ label, className }: { label: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "flex items-center justify-center rounded-[14px] border border-line bg-ph px-4 text-center text-sm text-mut",
        className,
      )}
    >
      {label}
    </div>
  );
}
