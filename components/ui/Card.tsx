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
        "flex min-w-0 flex-col gap-[14px] rounded-[14px] border border-line bg-bg transition-[border-color,transform] duration-200 ease-out hover:border-acct motion-safe:hover:-translate-y-0.5",
        size === "sm" ? "p-7" : "p-8",
        className,
      )}
    >
      {children}
    </div>
  );
}
