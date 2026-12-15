import { Clock, Mail, MessageCircle } from "lucide-react";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { setRequestLocale } from "next-intl/server";
import { ContactForm } from "@/components/sections/ContactForm";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import type { Href } from "@/components/ui/SmartLink";
import { SmartLink } from "@/components/ui/SmartLink";
import { Steps } from "@/components/ui/Steps";
import { contact } from "@/content/contact";
import type { Locale } from "@/i18n/routing";
import { count, getT } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getT();
  return pageMetadata({
    href: "/contato",
    locale,
    title: t("meta.contact.title"),
    description: t("contact.hero.lead"),
  });
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getT("contact");
  const tc = await getT("common");
  const c = contact[locale];

  const steps = count(t, "next.items").map((i) => ({ title: t(`next.items.${i}.title`), text: t(`next.items.${i}.text`) }));
  const directLinks = [
    { icon: Mail, item: c.email },
    { icon: MessageCircle, item: c.whatsapp },
  ];

  return (
    <>
      <PageHero
        crumbs={[{ label: tc("breadcrumb.home"), href: "/" }, { label: tc("nav.contact") }]}
        crumbLabel={tc("breadcrumb.label")}
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        lead={t("hero.lead")}
      />

      <Section divider={false} label={t("sectionLabel")}>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div data-reveal className="min-w-0">
            <ContactForm />
          </div>
          <aside data-reveal style={{ "--i": 1 } as CSSProperties} aria-labelledby="h-next" className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h2 id="h-next" className="m-0 font-display text-2xl font-bold text-heading">
                {t("next.title")}
              </h2>
              <Steps steps={steps} />
            </div>
            <div className="flex flex-col gap-3">
              <h2 className="m-0 font-display text-xl font-bold text-heading">{t("direct.title")}</h2>
              <ul className="m-0 flex list-none flex-col gap-1 p-0">
                {directLinks.map(({ icon: Icon, item }) => (
                  <li key={item.label}>
                    <SmartLink
                      href={(item.href ?? "#conteudo") as Href}
                      className="flex min-h-11 items-center gap-3 text-base text-heading no-underline [overflow-wrap:anywhere] hover:text-acct"
                    >
                      <Icon size={18} strokeWidth={1.8} aria-hidden="true" className="shrink-0 text-acct" />
                      {item.label}
                    </SmartLink>
                  </li>
                ))}
                <li className="flex min-h-11 items-center gap-3 text-base text-ink">
                  <Clock size={18} strokeWidth={1.8} aria-hidden="true" className="shrink-0 text-acct" />
                  {t("direct.hours", { hours: c.hours })}
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
