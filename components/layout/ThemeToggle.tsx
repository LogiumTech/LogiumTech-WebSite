"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Botão sol/lua. A escolha fica salva (localStorage, via next-themes) e vale mais que o tema do sistema. */
export function ThemeToggle() {
  const t = useTranslations("common.theme");
  const { resolvedTheme, setTheme } = useTheme();
  // false no servidor e na hidratação; true depois de montar (evita divergência de hidratação).
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? t("toLight") : t("toDark")}
      aria-pressed={isDark}
      className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[10px] border border-line2 bg-transparent text-heading transition-colors hover:border-primary"
    >
      {/* O ícone segue a classe .dark (aplicada antes do primeiro paint), então não pisca. */}
      <Moon size={19} strokeWidth={1.8} aria-hidden="true" className="dark:hidden" />
      <Sun size={19} strokeWidth={1.8} aria-hidden="true" className="hidden dark:block" />
    </button>
  );
}
