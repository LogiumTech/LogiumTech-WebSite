import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { SmartLink, type Href } from "./SmartLink";

type Variant = "primary" | "secondary" | "onBand";

const base =
  // 48px de área interna + 1px de borda em cima e embaixo, como no design.
  "inline-flex min-h-[50px] items-center gap-2 rounded-[10px] border px-6 text-base font-semibold no-underline transition-[color,background-color,border-color,transform] duration-200 ease-out motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98]";

const variants: Record<Variant, string> = {
  primary: "border-primary bg-primary text-white hover:border-primary-hover hover:bg-primary-hover",
  secondary: "border-line2 bg-transparent text-heading hover:border-primary",
  onBand: "border-band-line bg-transparent text-white hover:border-primary-light",
};

export function buttonClass(variant: Variant = "primary", extra?: string) {
  return cn(base, variants[variant], extra);
}

export function Button({
  href,
  variant = "primary",
  className,
  children,
}: {
  href: Href;
  variant?: Variant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <SmartLink href={href} className={buttonClass(variant, className)}>
      {children}
    </SmartLink>
  );
}

export function ButtonRow({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("flex flex-wrap gap-3", className)}>{children}</div>;
}
