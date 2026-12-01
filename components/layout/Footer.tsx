import { LogoMark } from "@/components/brand/LogoMark";
import { SmartLink, type Href } from "@/components/ui/SmartLink";
import { contact } from "@/content/contact";
import { services } from "@/content/services";
import { Link } from "@/i18n/navigation";
import type { AppPathname } from "@/i18n/routing";
import { getT } from "@/lib/i18n";
import { FooterLocaleLinks } from "./LocaleSwitch";

const linkClass =
  "flex min-h-11 items-center text-[15px] text-on-dark no-underline [overflow-wrap:anywhere] hover:text-white";
const titleClass = "m-0 text-[13px] font-semibold uppercase tracking-[0.06em] text-on-dark-mut";

export async function Footer() {
  const t = await getT("common");
  const c = contact[t.locale];

  const company: Array<[AppPathname, string]> = [
    ["/sobre", t("nav.about")],
    ["/projetos", t("nav.projects")],
    ["/contato", t("nav.contact")],
  ];
  const talk = [c.email, c.whatsapp, c.linkedin];

  return (
    <footer className="border-t border-on-dark-line bg-footer text-on-dark">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-12 px-5 py-16 lg:px-6 lg:py-[104px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))]">
          <div className="flex max-w-[340px] flex-col gap-4">
            <Link href="/" aria-label={t("logoLabel")} className="relative flex items-center gap-2.5 self-start no-underline after:absolute after:-inset-y-2 after:inset-x-0 after:content-['']">
              <LogoMark size={28} onDark />
              <span className="font-display text-[19px] font-bold text-white">Keelcode Tech</span>
            </Link>
            <p className="m-0 text-[15px] leading-[1.6] text-on-dark-mut">{t("footer.tagline")}</p>
          </div>

          <div className="flex flex-col">
            <h2 className={titleClass}>{t("footer.services")}</h2>
            {services.map((s) => (
              <Link key={s.slug} href={s.href} className={linkClass}>
                {t(`services.${s.slug}.title`)}
              </Link>
            ))}
          </div>

          <div className="flex flex-col">
            <h2 className={titleClass}>{t("footer.company")}</h2>
            {company.map(([href, label]) => (
              <Link key={href} href={href} className={linkClass}>
                {label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col">
            <h2 className={titleClass}>{t("footer.talk")}</h2>
            {talk.map((item) => (
              <SmartLink key={item.label} href={(item.href ?? "/contato") as Href} className={linkClass}>
                {item.label}
              </SmartLink>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-3 border-t border-on-dark-line pt-6 text-sm text-on-dark-mut">
          <span>{t("footer.copyright", { year: new Date().getFullYear() })}</span>
          <FooterLocaleLinks />
        </div>
      </div>
    </footer>
  );
}
