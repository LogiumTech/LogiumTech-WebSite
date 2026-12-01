import type { Locale } from "@/i18n/routing";

/**
 * Prazos e compromissos usados nos textos do site.
 * Troque aqui e o valor muda em todas as páginas (as mensagens usam {resp}, {prop}, {lpTime}, {siteTime} e {adj}).
 */
export const terms: Record<Locale, Record<"resp" | "prop" | "lpTime" | "siteTime" | "adj", string>> = {
  pt: {
    /** Tempo de resposta a um contato */
    resp: "1 dia útil",
    /** Prazo para enviar a proposta */
    prop: "3 dias úteis",
    /** Prazo típico de uma landing page */
    lpTime: "1 a 2 semanas",
    /** Prazo típico de um site institucional */
    siteTime: "2 a 4 semanas",
    /** Período de ajustes inclusos depois da entrega */
    adj: "30 dias",
  },
  en: {
    resp: "1 business day",
    prop: "3 business days",
    lpTime: "1 to 2 weeks",
    siteTime: "2 to 4 weeks",
    adj: "30 days",
  },
};
