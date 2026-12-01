"use client";

import { useLocale, useTranslations } from "next-intl";
import { terms } from "@/content/terms";
import type { Locale } from "@/i18n/routing";

type Values = Record<string, string | number>;

/** Versão para componentes cliente do getT (injeta os prazos de content/terms.ts). */
export function useT(namespace?: string) {
  const locale = useLocale() as Locale;
  const t = useTranslations(namespace as never);
  const tf = (key: string, values?: Values): string =>
    (t as unknown as (k: string, v?: Values) => string)(key, { ...terms[locale], ...values });
  const raw = <T = unknown>(key: string): T => (t as unknown as { raw: (k: string) => T }).raw(key);
  return Object.assign(tf, { raw, locale });
}
