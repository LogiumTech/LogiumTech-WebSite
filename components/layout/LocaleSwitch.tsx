"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing, type AppPathname, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";

/** Rota atual (interna) ou a Início, se a página não estiver no mapa de rotas. */
export function useCurrentPathname(): AppPathname {
  const pathname = usePathname();
  return (pathname in routing.pathnames ? pathname : "/") as AppPathname;
}

/** Pílula PT | EN do cabeçalho: leva para a página equivalente no outro idioma. */
export function LocaleSwitch({ className }: { className?: string }) {
  const t = useTranslations("common.locale");
  const locale = useLocale() as Locale;
  const pathname = useCurrentPathname();

  return (
    <div
      role="group"
      aria-label={t("label")}
      className={cn("flex rounded-full border border-line2 p-[3px] text-[13px] font-semibold", className)}
    >
      {routing.locales.map((l) =>
        l === locale ? (
          <span
            key={l}
            aria-current="true"
            lang={l === "pt" ? "pt-BR" : "en"}
            title={l === "pt" ? t("ptFull") : t("enFull")}
            className="rounded-full bg-heading px-3 py-1.5 leading-none text-bg"
          >
            {t(l)}
          </span>
        ) : (
          <Link
            key={l}
            href={pathname}
            locale={l}
            lang={l === "pt" ? "pt-BR" : "en"}
            hrefLang={l === "pt" ? "pt-BR" : "en"}
            aria-label={l === "pt" ? t("ptFull") : t("enFull")}
            className="relative rounded-full px-3 py-1.5 leading-none text-mut no-underline after:absolute after:-inset-y-[10px] after:inset-x-0 after:content-[''] hover:text-heading"
          >
            {t(l)}
          </Link>
        ),
      )}
    </div>
  );
}

/** "Português · English" do rodapé. */
export function FooterLocaleLinks() {
  const t = useTranslations("common");
  const locale = useLocale() as Locale;
  const pathname = useCurrentPathname();

  return (
    <nav aria-label={t("footer.languages")} className="flex items-center gap-1.5">
      {routing.locales.map((l, i) => (
        <span key={l} className="flex items-center gap-1.5">
          {i > 0 ? <span aria-hidden="true">·</span> : null}
          <Link
            href={pathname}
            locale={l}
            lang={l === "pt" ? "pt-BR" : "en"}
            hrefLang={l === "pt" ? "pt-BR" : "en"}
            aria-current={l === locale ? "true" : undefined}
            className="relative text-on-dark-mut no-underline after:absolute after:-inset-y-[14px] after:inset-x-0 after:content-[''] hover:text-white"
          >
            {l === "pt" ? t("locale.ptFull") : t("locale.enFull")}
          </Link>
        </span>
      ))}
    </nav>
  );
}
