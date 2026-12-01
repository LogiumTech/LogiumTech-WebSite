import type { Locale } from "@/i18n/routing";

/**
 * Dados de contato. Enquanto estiverem entre [colchetes], os links apontam para a página de contato.
 * Ao preencher, informe também o href (ex.: "mailto:contato@keelcode.com.br", "https://wa.me/5511900000000").
 */
type ContactItem = { label: string; href: string | null };

export const contact: Record<
  Locale,
  { email: ContactItem; whatsapp: ContactItem; linkedin: ContactItem; hours: string }
> = {
  pt: {
    email: { label: "[contato@seudominio.com]", href: null },
    whatsapp: { label: "[WhatsApp com DDD]", href: null },
    linkedin: { label: "[LinkedIn]", href: null },
    hours: "[horário de atendimento]",
  },
  en: {
    email: { label: "[contact@yourdomain.com]", href: null },
    whatsapp: { label: "[WhatsApp with country code]", href: null },
    linkedin: { label: "[LinkedIn]", href: null },
    hours: "[business hours]",
  },
};
