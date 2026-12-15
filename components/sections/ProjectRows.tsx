import Image from "next/image";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import type { Href } from "@/components/ui/SmartLink";
import { projects } from "@/content/projects";
import { getT } from "@/lib/i18n";
import { cn } from "@/lib/cn";

/** Projetos da experiência do fundador (imagem 5fr + texto 7fr). */
export async function ProjectRows({ homeOnly = false }: { homeOnly?: boolean }) {
  const t = await getT("common.projects");
  const list = homeOnly ? projects.filter((p) => p.onHome) : projects;

  return (
    <div>
      {list.map((p, i) => {
        const href = (typeof p.href === "string" ? p.href : p.href.external) as Href;
        return (
          <article
            key={p.key}
            data-reveal
            aria-labelledby={`project-${p.key}`}
            className={cn(
              "grid grid-cols-1 items-center gap-10 py-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]",
              i > 0 && "border-t border-line",
            )}
          >
            {p.image ? (
              <Image
                src={p.image.src}
                width={p.image.width}
                height={p.image.height}
                alt={t(`${p.key}.image`)}
                sizes="(min-width: 1024px) 460px, 100vw"
                className="h-[262px] w-full rounded-[14px] border border-line object-cover"
              />
            ) : (
              <ImagePlaceholder label={t(`${p.key}.image`)} className="h-[262px]" />
            )}
            <div className="flex max-w-[600px] flex-col gap-3">
              <span className="font-mono text-xs font-medium text-acct">{t(`${p.key}.tag`)}</span>
              <h3
                id={`project-${p.key}`}
                className="m-0 font-display text-[28px] font-bold tracking-[-0.015em] text-heading"
              >
                {t(`${p.key}.title`)}
              </h3>
              <p className="m-0 text-base leading-[1.65] text-mut">{t(`${p.key}.text`)}</p>
              <ArrowLink href={href}>{t(`${p.key}.link`)}</ArrowLink>
            </div>
          </article>
        );
      })}
    </div>
  );
}
