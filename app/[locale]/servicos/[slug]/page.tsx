import { Clock, Handshake, Layers, Target } from "lucide-react";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Checklist } from "@/components/ui/Checklist";
import { Chips } from "@/components/ui/Chips";
import { CtaBand } from "@/components/ui/CtaBand";
import { Faq } from "@/components/ui/Faq";
import { IconTile } from "@/components/ui/IconTile";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SideGrid } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Steps } from "@/components/ui/Steps";
import { DashboardMockup } from "@/components/visuals/DashboardMockup";
import { WireframeLanding } from "@/components/visuals/WireframeLanding";
import { WireframeSite } from "@/components/visuals/WireframeSite";
import { getService, services } from "@/content/services";
import { routing, type Locale } from "@/i18n/routing";
import { count, getT } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => services.map((s) => ({ locale, slug: s.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  const t = await getT();
  return pageMetadata({
    href: service.href,
    locale,
    title: t(`meta.${slug}.title`),
    description: t(`service.${slug}.hero.lead`),
  });
}

/** Template único das 3 páginas de serviço (conteúdo em messages/*.json → "service.<slug>"). */
export default async function ServicePage({ params }: Props) {
  const { locale, slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  setRequestLocale(locale);

  const t = await getT(`service.${slug}`);
  const tc = await getT("common");
  const ts = await getT("service");

  const who = count(t, "who.items").map((i) => ({ title: t(`who.items.${i}.title`), text: t(`who.items.${i}.text`) }));
  const included = count(t, "included.items").map((i) => t(`included.items.${i}`));
  const steps = count(t, "steps.items").map((i) => ({
    title: t(`steps.items.${i}.title`),
    text: t(`steps.items.${i}.text`),
  }));
  const pricingIcons = [service.visual === "mockup" ? Layers : Clock, Target, Handshake];
  const pricing = count(t, "pricing.cards").map((i) => ({
    icon: pricingIcons[i] ?? Clock,
    label: t(`pricing.cards.${i}.label`),
    value: t(`pricing.cards.${i}.value`),
  }));
  const faq = count(t, "faq.items").map((i) => ({ q: t(`faq.items.${i}.q`), a: t(`faq.items.${i}.a`) }));

  const isSystems = service.visual === "mockup";
  const visual =
    service.visual === "wireframe-landing" ? <WireframeLanding /> : service.visual === "wireframe-site" ? <WireframeSite /> : null;

  return (
    <>
      <PageHero
        crumbs={[
          { label: tc("breadcrumb.home"), href: "/" },
          { label: tc("nav.services"), href: "/servicos" },
          { label: tc(`services.${slug}.title`) },
        ]}
        crumbLabel={tc("breadcrumb.label")}
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        lead={t("hero.lead")}
        bordered={!isSystems}
        visual={visual}
        actions={
          <>
            <Button href="/contato">{tc("cta.quote")}</Button>
            <Button href="#incluso" variant="secondary">
              {ts("includedCta")}
            </Button>
          </>
        }
      />

      {isSystems ? (
        <section aria-label={t("mockupLabel")} className="bg-surf">
          <div className="hero-step-3 mx-auto max-w-[1200px] px-6 pb-20 pt-2">
            <DashboardMockup />
          </div>
        </section>
      ) : null}

      <Section divider={isSystems} labelledBy="h-who">
        <SectionHeading id="h-who" eyebrow={t("who.eyebrow")} title={t("who.title")} />
        <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 lg:grid-cols-3">
          {who.map((item, i) => (
            <li key={item.title} data-reveal style={{ "--i": i } as CSSProperties} className="flex">
              <Card size="sm" className="w-full">
                <h3 className="m-0 font-display text-[19px] font-bold tracking-[-0.015em] text-heading">{item.title}</h3>
                <p className="m-0 text-[15px] leading-[1.6] text-mut">{item.text}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section bg="surf" id="incluso" labelledBy="h-included">
        <SideGrid>
          <SectionHeading id="h-included" eyebrow={t("included.eyebrow")} title={t("included.title")} text={t("included.text")} />
          <Checklist items={included} />
        </SideGrid>
      </Section>

      <Section labelledBy="h-steps">
        <SideGrid>
          <SectionHeading id="h-steps" eyebrow={t("steps.eyebrow")} title={t("steps.title")} />
          <Steps steps={steps} />
        </SideGrid>
      </Section>

      <Section bg="surf" labelledBy="h-pricing">
        <SectionHeading id="h-pricing" eyebrow={t("pricing.eyebrow")} title={t("pricing.title")} />
        <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 lg:grid-cols-3">
          {pricing.map(({ icon, label, value }, i) => (
            <li key={label} data-reveal style={{ "--i": i } as CSSProperties} className="flex">
              <Card size="sm" className="w-full">
                <div className="flex items-center gap-3">
                  <IconTile icon={icon} />
                  <span className="text-sm font-semibold text-mut">{label}</span>
                </div>
                <p className="m-0 font-display text-[22px] font-bold leading-[1.3] text-heading">{value}</p>
              </Card>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-[14px]">
          <h3 className="m-0 text-sm font-semibold text-ink">{t("pricing.tech")}</h3>
          <Chips items={service.stack} />
        </div>
      </Section>

      <Section labelledBy="h-faq">
        <SectionHeading id="h-faq" eyebrow={t("faq.eyebrow")} title={t("faq.title")} />
        <Faq items={faq} />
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
