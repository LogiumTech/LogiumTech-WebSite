import { getLocale, getTranslations } from "next-intl/server";
import { terms } from "@/content/terms";
import type { Locale } from "@/i18n/routing";

type Values = Record<string, string | number>;

/** Tradutor do servidor que já injeta os prazos de content/terms.ts ({resp}, {prop}, ...). */
export async function getT(namespace?: string) {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations(namespace as never);
  const tf = (key: string, values?: Values): string =>
    (t as unknown as (k: string, v?: Values) => string)(key, { ...terms[locale], ...values });
  const raw = <T = unknown>(key: string): T => (t as unknown as { raw: (k: string) => T }).raw(key);
  return Object.assign(tf, { raw, locale });
}

export type TFn = Awaited<ReturnType<typeof getT>>;

/** Quantidade de itens de uma lista nas mensagens. */
export function count(t: TFn, key: string): number[] {
  const list = t.raw<unknown[]>(key);
  return Array.isArray(list) ? list.map((_, i) => i) : [];
}
