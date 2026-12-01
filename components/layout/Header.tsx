"use client";

import { useTranslations } from "next-intl";
import { Logo } from "@/components/brand/Logo";
import { Link, usePathname } from "@/i18n/navigation";
import type { AppPathname } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { LocaleSwitch } from "./LocaleSwitch";
import { MobileMenu } from "./MobileMenu";
import { ServicesDropdown } from "./ServicesDropdown";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const t = useTranslations("common");
  const pathname = usePathname();

  const navLink = (href: AppPathname, label: string) => {
    const active = pathname === href || pathname.startsWith(`${href}/`);
    return (
      <Link
        href={href}
        aria-current={pathname === href ? "page" : undefined}
        className={cn(
          "flex min-h-11 items-center no-underline hover:text-heading",
          active ? "text-heading" : "text-ink2",
        )}
      >
        {label}
      </Link>
    );
  };

  return (
    <header className="border-b border-line bg-bg">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-4 gap-y-3 px-6 py-3.5">
        <Link href="/" aria-label={t("logoLabel")} className="flex min-h-11 items-center no-underline">
          <Logo />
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
            className="hidden min-h-11 items-center rounded-[10px] bg-primary px-[18px] text-[15px] font-semibold text-white no-underline transition-colors hover:bg-primary-hover lg:flex"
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
