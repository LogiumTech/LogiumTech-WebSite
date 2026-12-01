import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Seção de página: fundo por token, divisória superior opcional e container de 1200px. */
export function Section({
  bg = "bg",
  divider = true,
  labelledBy,
  label,
  id,
  className,
  innerClassName,
  children,
}: {
  bg?: "bg" | "surf";
  divider?: boolean;
  labelledBy?: string;
  label?: string;
  id?: string;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      aria-label={label}
      className={cn(bg === "surf" ? "bg-surf" : "bg-bg", divider && "border-t border-line", className)}
    >
      <div
        className={cn(
          "mx-auto flex max-w-[1200px] flex-col px-5 py-16 lg:px-6 lg:py-[104px]",
          !innerClassName?.includes("gap-") && "gap-12",
          innerClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}

/** Grade "side": título à esquerda (360px) e conteúdo à direita. */
export function SideGrid({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[360px_minmax(0,1fr)]">{children}</div>
  );
}
