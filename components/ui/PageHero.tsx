import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Breadcrumb, type Crumb } from "./Breadcrumb";
import { Eyebrow } from "./Eyebrow";

/** Hero das páginas internas: Breadcrumb → Eyebrow → H1 → Lead → botões (+ visual opcional à direita). */
export function PageHero({
  crumbs,
  crumbLabel,
  eyebrow,
  title,
  lead,
  actions,
  visual,
  bordered = true,
}: {
  crumbs: Crumb[];
  crumbLabel: string;
  eyebrow: string;
  title: string;
  lead: string;
  actions?: ReactNode;
  visual?: ReactNode;
  bordered?: boolean;
}) {
  return (
    <section aria-labelledby="page-title" className={cn("hero-grid bg-surf", bordered && "border-b border-line")}>
      <div className="mx-auto flex max-w-[1200px] flex-col gap-7 px-5 pb-14 pt-10 lg:px-6 lg:pb-24 lg:pt-20">
        <Breadcrumb items={crumbs} label={crumbLabel} />
        <div className="flex flex-wrap items-end gap-12">
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-5">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1
              id="page-title"
              className="hero-title m-0 max-w-[820px] font-display text-[34px] font-bold leading-[1.04] tracking-[-0.035em] text-heading lg:text-[54px]"
            >
              {title}
            </h1>
            <p className="hero-step-1 m-0 max-w-[640px] text-[17px] leading-[1.65] text-mut lg:text-[19px]">{lead}</p>
            {/* Sem botões, a linha continua ocupando o espaço (como no design). */}
            <div className="hero-step-2 flex flex-wrap gap-3 pt-1">{actions}</div>
          </div>
          {visual ? <div className="hero-step-3 min-w-0 flex-[1_1_380px]">{visual}</div> : null}
        </div>
      </div>
    </section>
  );
}
