"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { Link, usePathname } from "@/i18n/navigation";
import type { AppPathname } from "@/i18n/routing";
import { LocaleSwitch } from "./LocaleSwitch";
import { MobileMenu } from "./MobileMenu";
import { ServicesDropdown } from "./ServicesDropdown";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const t = useTranslations("common");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const navLink = (href: AppPathname, label: string) => {
    return (
      <Link
        href={href}
        aria-current={pathname === href ? "page" : undefined}
        className="flex min-h-11 items-center text-ink2 no-underline hover:text-heading"
      >
        {label}
      </Link>
    );
  };

  return (
    // Fixo no topo. Ao rolar, a camada de fundo aparece (fundo --bg + borda --line) e encolhe de 73
    // para 64px com scaleY, e o conteúdo sobe 4,5px: só transform e opacity, sem mudar o layout.
    <header data-scrolled={scrolled} className="group/header sticky top-0 z-40 h-[73px]">
      <div
        aria-hidden="true"
        className="absolute inset-0 origin-top border-b border-line bg-bg opacity-0 transition-[opacity,transform] duration-200 ease-out group-data-[scrolled=true]/header:scale-y-[0.8767] group-data-[scrolled=true]/header:opacity-100 motion-reduce:transition-none"
      />
      <div className="relative mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-4 gap-y-3 px-6 py-3.5 transition-transform duration-200 ease-out group-data-[scrolled=true]/header:-translate-y-[4.5px] motion-reduce:transition-none">
        <Link href="/" className="flex min-h-11 items-center no-underline">
          <Logo srSuffix={t("homeSuffix")} className="logo-animate" />
        </Link>

        <nav aria-label={t("nav.label")} className="hidden items-center gap-8 text-[15px] font-medium lg:flex">
          <ServicesDropdown />
          {navLink("/projetos", t("nav.projects"))}
          {navLink("/sobre", t("nav.about"))}
          {navLink("/contato", t("nav.contact"))}
        </nav>

        <div className="flex items-center gap-2 lg:gap-3">
          <ThemeToggle />
          <LocaleSwitch className="hidden lg:flex" />
          <Link
            href="/contato"
            className="hidden min-h-11 items-center rounded-[10px] bg-primary px-[18px] text-[15px] font-semibold text-white no-underline transition-[background-color,transform] duration-200 ease-out hover:bg-primary-hover motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] lg:flex"
          >
            {t("cta.quote")}
          </Link>
          <div className="lg:hidden">
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
