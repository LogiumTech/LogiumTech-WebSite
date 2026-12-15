import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Card({
  size = "md",
  className,
  children,
}: {
  size?: "sm" | "md";
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-[14px] rounded-[14px] border border-line bg-bg transition-colors duration-200 hover:border-acct",
        size === "sm" ? "p-7" : "p-8",
        className,
      )}
    >
      {children}
    </div>
  );
}
