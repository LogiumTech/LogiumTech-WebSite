import { ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";
import { IconTile } from "@/components/ui/IconTile";
import { services } from "@/content/services";
import { Link } from "@/i18n/navigation";
import { getT } from "@/lib/i18n";

/** Os 3 serviços em cards clicáveis (o card inteiro é o link). */
export async function ServicesGrid() {
  const t = await getT("common");
  return (
    <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 lg:grid-cols-3">
      {services.map((s, i) => (
        <li key={s.slug} data-reveal style={{ "--i": i } as CSSProperties} className="flex">
          <Link
            href={s.href}
            className="group flex w-full flex-col gap-4 rounded-[14px] border border-line bg-bg p-8 text-inherit no-underline transition-[border-color,transform] duration-200 ease-out hover:border-acct motion-safe:hover:-translate-y-0.5"
          >
            <IconTile icon={s.icon} />
            <h3 className="m-0 font-display text-[22px] font-bold tracking-[-0.015em] text-heading">
              {t(`services.${s.slug}.title`)}
            </h3>
            <p className="m-0 grow text-base leading-[1.6] text-mut">{t(`services.${s.slug}.text`)}</p>
            <span className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-line pt-4">
              <span className="text-sm text-mut">{t(`services.${s.slug}.time`)}</span>
              <span className="flex items-center gap-1.5 whitespace-nowrap text-[15px] font-semibold text-acct group-hover:underline">
                {t("learnMore")}
                <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" className="arrow-nudge" />
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
