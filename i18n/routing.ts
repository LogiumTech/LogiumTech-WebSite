import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["pt", "en"],
  defaultLocale: "pt",
  localePrefix: "as-needed",
  // Sem detecção pelo navegador: PT é sempre o padrão em "/".
  localeDetection: false,
  pathnames: {
    "/": "/",
    "/servicos": { pt: "/servicos", en: "/services" },
    "/servicos/landing-pages": { pt: "/servicos/landing-pages", en: "/services/landing-pages" },
    "/servicos/sites-institucionais": {
      pt: "/servicos/sites-institucionais",
      en: "/services/business-websites",
    },
    "/servicos/sistemas-sob-medida": {
      pt: "/servicos/sistemas-sob-medida",
      en: "/services/custom-systems",
    },
    "/projetos": { pt: "/projetos", en: "/work" },
    "/projetos/gauss-capacity-planning": {
      pt: "/projetos/gauss-capacity-planning",
      en: "/work/gauss-capacity-planning",
    },
    "/sobre": { pt: "/sobre", en: "/about" },
    "/contato": { pt: "/contato", en: "/contact" },
  },
});

export type Locale = (typeof routing.locales)[number];
export type AppPathname = keyof typeof routing.pathnames;

export const htmlLang: Record<Locale, string> = { pt: "pt-BR", en: "en" };
