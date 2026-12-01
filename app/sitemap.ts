import type { MetadataRoute } from "next";
import { htmlLang, routing, type AppPathname } from "@/i18n/routing";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = Object.keys(routing.pathnames) as AppPathname[];
  return paths.flatMap((href) =>
    routing.locales.map((locale) => ({
      url: absoluteUrl(href, locale),
      changeFrequency: "monthly" as const,
      priority: href === "/" ? 1 : href === "/contato" || href === "/servicos" ? 0.8 : 0.6,
      alternates: {
        languages: Object.fromEntries([
          ...routing.locales.map((l) => [htmlLang[l], absoluteUrl(href, l)]),
          ["x-default", absoluteUrl(href, routing.defaultLocale)],
        ]),
      },
    })),
  );
}
