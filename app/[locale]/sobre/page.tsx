import { Eye, Handshake, Layers, Target } from "lucide-react";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { setRequestLocale } from "next-intl/server";
import { CommitmentsGrid } from "@/components/sections/CommitmentsGrid";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Checklist } from "@/components/ui/Checklist";
import { CtaBand } from "@/components/ui/CtaBand";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { IconTile } from "@/components/ui/IconTile";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SideGrid } from "@/components/ui/Section";
import { bodyClass, h2Class, SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale } from "@/i18n/routing";
import { count, getT } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getT();
  return pageMetadata({
    href: "/sobre",
    locale,
    title: t("meta.about.title"),
    description: t("about.hero.lead"),
  });
}

const purposeIcons = [Target, Eye, Layers];
const valueIcons = [Target, Layers, Eye, Handshake];

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getT("about");
  const tc = await getT("common");

  const facts = count(t, "who.facts").map((i) => ({ label: t(`who.facts.${i}.label`), value: t(`who.facts.${i}.value`) }));
  const purpose = count(t, "purpose.items").map((i) => ({
    icon: purposeIcons[i] ?? Target,
    title: t(`purpose.items.${i}.title`),
    text: t(`purpose.items.${i}.text`),
  }));
  const values = count(t, "values.items").map((i) => ({
    icon: valueIcons[i] ?? Target,
    title: t(`values.items.${i}.title`),
    text: t(`values.items.${i}.text`),
  }));
  const model = count(t, "model.items").map((i) => t(`model.items.${i}`));

  return (
    <>
      <PageHero
        crumbs={[{ label: tc("breadcrumb.home"), href: "/" }, { label: tc("nav.about") }]}
        crumbLabel={tc("breadcrumb.label")}
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        lead={t("hero.lead")}
        actions={
          <>
            <Button href="/contato">{t("hero.primary")}</Button>
            <Button href="/servicos" variant="secondary">
              {t("hero.secondary")}
            </Button>
          </>
        }
      />

      <Section divider={false} labelledBy="h-who">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="flex max-w-[600px] flex-col gap-[18px]">
            <Eyebrow>{t("who.eyebrow")}</Eyebrow>
            <h2 id="h-who" className={h2Class}>
              {t("who.title")}
            </h2>
            <p className={`${bodyClass} max-w-[600px]`}>{t("who.p1")}</p>
            <p className={`${bodyClass} max-w-[600px]`}>{t("who.p2")}</p>
          </div>
          <dl data-reveal className="m-0 grid grid-cols-1 gap-x-8 border-b border-line lg:grid-cols-2">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col gap-1.5 border-t border-line py-[18px]">
                <dt className="text-[13px] font-semibold uppercase tracking-[0.06em] text-mut">{f.label}</dt>
                <dd className="m-0 font-display text-[17px] font-semibold text-heading">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section bg="surf" labelledBy="h-purpose">
        <SectionHeading id="h-purpose" eyebrow={t("purpose.eyebrow")} title={t("purpose.title")} />
        <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 lg:grid-cols-3">
          {purpose.map(({ icon, title, text }, i) => (
            <li key={title} data-reveal style={{ "--i": i } as CSSProperties} className="flex">
              <Card className="w-full">
                <IconTile icon={icon} />
                <h3 className="m-0 font-display text-[22px] font-bold tracking-[-0.015em] text-heading">{title}</h3>
                <p className="m-0 text-base leading-[1.65] text-mut">{text}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="h-values">
        <SectionHeading id="h-values" eyebrow={t("values.eyebrow")} title={t("values.title")} />
        <CommitmentsGrid items={values} />
      </Section>

      <Section bg="surf" labelledBy="h-model">
        <SideGrid>
          <SectionHeading id="h-model" eyebrow={t("model.eyebrow")} title={t("model.title")} />
          <div className="flex max-w-[680px] flex-col gap-5">
            <p className={`${bodyClass} max-w-[680px]`}>{t("model.p1")}</p>
            <p className={`${bodyClass} max-w-[680px]`}>{t("model.p2")}</p>
            <Checklist items={model} />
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
