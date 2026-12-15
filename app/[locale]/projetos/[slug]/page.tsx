import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { Checklist } from "@/components/ui/Checklist";
import { CtaBand } from "@/components/ui/CtaBand";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SideGrid } from "@/components/ui/Section";
import { bodyClass, SectionHeading } from "@/components/ui/SectionHeading";
import { gcpProductUrl } from "@/content/projects";
import { routing, type Locale } from "@/i18n/routing";
import { count, getT } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

// Por enquanto só existe o case do GAUSS Capacity Planning (experiência do fundador na Nexus).
const CASE_SLUGS = ["gauss-capacity-planning"] as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => CASE_SLUGS.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getT();
  return pageMetadata({
    href: "/projetos/gauss-capacity-planning",
    locale,
    title: t("meta.case.title"),
    description: t("case.hero.lead"),
  });
}

export default async function CasePage({ params }: Props) {
  const { locale, slug } = await params;
  if (!(CASE_SLUGS as readonly string[]).includes(slug)) notFound();
  setRequestLocale(locale);
  const t = await getT("case");
  const tc = await getT("common");

  const facts = count(t, "facts").map((i) => ({ label: t(`facts.${i}.label`), value: t(`facts.${i}.value`) }));
  const work = count(t, "work.items").map((i) => t(`work.items.${i}`));

  return (
    <>
      <PageHero
        crumbs={[
          { label: tc("breadcrumb.home"), href: "/" },
          { label: tc("nav.projects"), href: "/projetos" },
          { label: t("hero.title") },
        ]}
        crumbLabel={tc("breadcrumb.label")}
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        lead={t("hero.lead")}
        actions={
          <>
            <Button href={gcpProductUrl}>{t("hero.primary")}</Button>
            <Button href="/projetos" variant="secondary">
              {t("hero.secondary")}
            </Button>
          </>
        }
      />

      <Section divider={false} label={t("overviewLabel")} innerClassName="gap-8">
        <div data-reveal>
          <ImagePlaceholder label={t("image")} className="h-[462px]" />
        </div>
        <dl data-reveal className="m-0 grid grid-cols-1 gap-x-8 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col gap-1.5 border-t border-line py-5">
              <dt className="text-[13px] font-semibold uppercase tracking-[0.06em] text-mut">{f.label}</dt>
              <dd className="m-0 text-base text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section labelledBy="h-context">
        <SideGrid>
          <SectionHeading id="h-context" eyebrow={t("context.eyebrow")} title={t("context.title")} />
          <div className="flex max-w-[680px] flex-col gap-5">
            <p className={`${bodyClass} max-w-[680px]`}>{t("context.text")}</p>
          </div>
        </SideGrid>
      </Section>

      <Section labelledBy="h-work">
        <SideGrid>
          <SectionHeading id="h-work" eyebrow={t("work.eyebrow")} title={t("work.title")} />
          <div className="flex max-w-[680px] flex-col gap-5">
            <p className={`${bodyClass} max-w-[680px]`}>{t("work.text")}</p>
            <Checklist items={work} single />
          </div>
        </SideGrid>
      </Section>

      <Section labelledBy="h-learn">
        <SideGrid>
          <SectionHeading id="h-learn" eyebrow={t("learn.eyebrow")} title={t("learn.title")} />
          <div className="flex max-w-[680px] flex-col gap-5">
            <p className={`${bodyClass} max-w-[680px]`}>{t("learn.text")}</p>
          </div>
        </SideGrid>
      </Section>

      <CtaBand
        title={t("cta.title")}
        text={t("cta.text")}
        primaryLabel={tc("cta.quote")}
        secondaryLabel={tc("cta.seeProjects")}
      />
    </>
  );
}
