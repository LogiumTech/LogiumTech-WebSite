import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ComparisonTable } from "@/components/sections/ComparisonTable";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SideGrid } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Steps } from "@/components/ui/Steps";
import type { Locale } from "@/i18n/routing";
import { count, getT } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getT();
  return pageMetadata({
    href: "/servicos",
    locale,
    title: t("meta.services.title"),
    description: t("servicesPage.hero.lead"),
  });
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getT("servicesPage");
  const tc = await getT("common");

  const rows = count(t, "compare.rows").map((i) => ({
    label: t(`compare.rows.${i}.label`),
    cells: count(t, `compare.rows.${i}.cells`).map((j) => t(`compare.rows.${i}.cells.${j}`)),
  }));
  const columns = count(t, "compare.columns").map((i) => t(`compare.columns.${i}`));
  const steps = count(tc, "process").map((i) => ({ title: tc(`process.${i}.title`), text: tc(`process.${i}.text`) }));

  return (
    <>
      <PageHero
        crumbs={[{ label: tc("breadcrumb.home"), href: "/" }, { label: tc("nav.services") }]}
        crumbLabel={tc("breadcrumb.label")}
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        lead={t("hero.lead")}
        actions={
          <>
            <Button href="/contato">{tc("cta.quote")}</Button>
            <Button href="#comparar" variant="secondary">
              {t("hero.secondary")}
            </Button>
          </>
        }
      />

      <Section divider={false} labelledBy="h-list">
        {/* Título só para leitores de tela: mantém a ordem H1 → H2 → H3 */}
        <h2 id="h-list" className="sr-only">
          {t("listLabel")}
        </h2>
        <ServicesGrid />
      </Section>

      <Section bg="surf" id="comparar" labelledBy="h-compare">
        <SectionHeading id="h-compare" eyebrow={t("compare.eyebrow")} title={t("compare.title")} />
        <ComparisonTable caption={t("compare.title")} columns={columns} rows={rows} />
      </Section>

      <Section labelledBy="h-process">
        <SideGrid>
          <SectionHeading id="h-process" eyebrow={t("process.eyebrow")} title={t("process.title")} />
          <Steps steps={steps} />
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
