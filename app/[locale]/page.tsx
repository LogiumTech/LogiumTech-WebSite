import { Eye, Handshake, Shield, Target } from "lucide-react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { CommitmentsGrid } from "@/components/sections/CommitmentsGrid";
import { ProjectRows } from "@/components/sections/ProjectRows";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Button } from "@/components/ui/Button";
import { Chips } from "@/components/ui/Chips";
import { CtaBand } from "@/components/ui/CtaBand";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section, SideGrid } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Steps, type Step } from "@/components/ui/Steps";
import { DashboardMockup } from "@/components/visuals/DashboardMockup";
import { mainStack } from "@/content/stack";
import type { Locale } from "@/i18n/routing";
import { count, getT } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getT("meta");
  return pageMetadata({
    href: "/",
    locale,
    title: t("home.title"),
    description: t("home.description"),
    absoluteTitle: true,
  });
}

const commitmentIcons = [Target, Shield, Eye, Handshake];

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getT("home");
  const tc = await getT("common");

  const steps: Step[] = count(tc, "process").map((i) => ({
    title: tc(`process.${i}.title`),
    text: tc(`process.${i}.text`),
  }));
  const commitments = count(t, "commitments.items").map((i) => ({
    icon: commitmentIcons[i] ?? Target,
    title: t(`commitments.items.${i}.title`),
    text: t(`commitments.items.${i}.text`),
  }));

  return (
    <>
      <section aria-labelledby="page-title">
        <div className="hero-grid">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-5 pb-14 pt-10 lg:px-6 lg:pb-24 lg:pt-20">
          <Eyebrow>{t("hero.eyebrow")}</Eyebrow>
          <h1
            id="page-title"
            className="hero-title m-0 max-w-[960px] font-display text-[38px] font-bold leading-[1.02] tracking-[-0.04em] text-heading lg:text-[64px]"
          >
            {t("hero.title")}
          </h1>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <p className="hero-step-1 m-0 min-w-0 max-w-[620px] flex-[1_1_420px] text-[17px] leading-[1.6] text-mut lg:text-[19px]">
              {t("hero.lead")}
            </p>
            <div className="hero-step-2 flex flex-col gap-2.5">
              <div className="flex flex-wrap gap-3">
                <Button href="/contato">{tc("cta.quote")}</Button>
                <Button href="/servicos" variant="secondary">
                  {t("hero.secondary")}
                </Button>
              </div>
              <span className="text-sm text-mut">{t("hero.note")}</span>
            </div>
          </div>
        </div>
        </div>
        <div className="border-y border-line bg-surf">
          <div className="hero-step-3 mx-auto max-w-[1200px] px-6 py-14">
            <DashboardMockup />
          </div>
        </div>
      </section>

      <Section divider={false} labelledBy="h-services">
        <SectionHeading id="h-services" eyebrow={t("services.eyebrow")} title={t("services.title")} text={t("services.text")} />
        <ServicesGrid />
      </Section>

      <Section bg="surf" labelledBy="h-process">
        <SideGrid>
          <SectionHeading id="h-process" eyebrow={t("process.eyebrow")} title={t("process.title")} />
          <Steps steps={steps} />
        </SideGrid>
      </Section>

      <Section labelledBy="h-work" innerClassName="gap-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="h-work" eyebrow={t("work.eyebrow")} title={t("work.title")} text={t("work.text")} />
          <ArrowLink href="/projetos">{t("work.all")}</ArrowLink>
        </div>
        <ProjectRows homeOnly />
      </Section>

      <Section bg="surf" labelledBy="h-commitments">
        <SectionHeading id="h-commitments" eyebrow={t("commitments.eyebrow")} title={t("commitments.title")} />
        <CommitmentsGrid items={commitments} />
      </Section>

      <Section labelledBy="h-stack">
        <SideGrid>
          <SectionHeading id="h-stack" eyebrow={t("stack.eyebrow")} title={t("stack.title")} text={t("stack.text")} />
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
