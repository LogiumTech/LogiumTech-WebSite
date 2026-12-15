import type { Locale } from "@/i18n/routing";

/**
 * Dados de contato. Enquanto estiverem entre [colchetes], os links apontam para a página de contato.
 * Ao preencher, informe também o href (ex.: "mailto:contato@logiumtech.com", "https://wa.me/5511900000000").
 */
type ContactItem = { label: string; href: string | null };

/** E-mail de contato e suporte (também usado no JSON-LD). */
export const CONTACT_EMAIL = "suporte@logiumtech.com";

export const contact: Record<
  Locale,
  { email: ContactItem; whatsapp: ContactItem; linkedin: ContactItem; hours: string }
> = {
  pt: {
    email: { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
    whatsapp: { label: "[WhatsApp com DDD]", href: null },
    linkedin: { label: "[LinkedIn]", href: null },
    hours: "[horário de atendimento]",
  },
  en: {
    email: { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
    whatsapp: { label: "[WhatsApp with country code]", href: null },
    linkedin: { label: "[LinkedIn]", href: null },
    hours: "[business hours]",
  },
};
