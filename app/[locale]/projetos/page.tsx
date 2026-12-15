import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ProjectRows } from "@/components/sections/ProjectRows";
import { Button } from "@/components/ui/Button";
import { Chips } from "@/components/ui/Chips";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SideGrid } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { mainStack } from "@/content/stack";
import type { Locale } from "@/i18n/routing";
import { getT } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getT();
  return pageMetadata({
    href: "/projetos",
    locale,
    title: t("meta.projects.title"),
    description: t("projectsPage.hero.lead"),
  });
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getT("projectsPage");
  const tc = await getT("common");

  return (
    <>
      <PageHero
        crumbs={[{ label: tc("breadcrumb.home"), href: "/" }, { label: tc("nav.projects") }]}
        crumbLabel={tc("breadcrumb.label")}
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        lead={t("hero.lead")}
        actions={<Button href="/contato">{tc("cta.quote")}</Button>}
      />

      <Section divider={false} labelledBy="h-list" innerClassName="gap-0">
        {/* Título só para leitores de tela: mantém a ordem H1 → H2 → H3 */}
        <h2 id="h-list" className="sr-only">
          {t("listLabel")}
        </h2>
        <ProjectRows eagerFirst />
      </Section>

      <Section bg="surf" labelledBy="h-stack">
        <SideGrid>
          <SectionHeading id="h-stack" eyebrow={t("stack.eyebrow")} title={t("stack.title")} />
          <Chips items={mainStack} />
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
