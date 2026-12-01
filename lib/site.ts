import type { Metadata } from "next";
import { getPathname } from "@/i18n/navigation";
import { htmlLang, routing, type AppPathname, type Locale } from "@/i18n/routing";

/** Domínio público. Defina NEXT_PUBLIC_SITE_URL antes de publicar (ver .env.example). */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

export function localizedPath(href: AppPathname, locale: Locale): string {
  return getPathname({ href, locale });
}

export function absoluteUrl(href: AppPathname, locale: Locale): string {
  const path = localizedPath(href, locale);
  return `${siteUrl}${path === "/" ? "" : path}` || siteUrl;
}

/** Metadata comum: título "Página — Keelcode Tech", canonical, hreflang e Open Graph. */
export function pageMetadata({
  href,
  locale,
  title,
  description,
  absoluteTitle = false,
}: {
  href: AppPathname;
  locale: Locale;
  title: string;
  description: string;
  absoluteTitle?: boolean;
}): Metadata {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[htmlLang[l]] = absoluteUrl(href, l);
  languages["x-default"] = absoluteUrl(href, routing.defaultLocale);

  const fullTitle = absoluteTitle ? title : `${title} — Keelcode Tech`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: absoluteUrl(href, locale), languages },
    openGraph: {
      type: "website",
      siteName: "Keelcode Tech",
      locale: locale === "pt" ? "pt_BR" : "en_US",
      alternateLocale: locale === "pt" ? ["en_US"] : ["pt_BR"],
      url: absoluteUrl(href, locale),
      title: fullTitle,
      description,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Keelcode Tech" }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/og-image.png"],
    },
  };
}
