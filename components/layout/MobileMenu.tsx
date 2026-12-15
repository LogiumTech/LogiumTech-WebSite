"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Logo } from "@/components/brand/Logo";
import { services } from "@/content/services";
import { Link, usePathname } from "@/i18n/navigation";
import type { AppPathname } from "@/i18n/routing";
import { LocaleSwitch } from "./LocaleSwitch";

const iconButton =
  "flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-[10px] border border-line2 bg-transparent text-heading hover:border-primary";

/** Menu do celular/tablet (< 1024px): painel em tela cheia, foco preso, Esc fecha. */
export function MobileMenu() {
  const t = useTranslations("common");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  // O portal só existe no cliente (document.body)
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const panelId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusables = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      );
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    // Fecha se a janela crescer para o layout desktop
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);

    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open, close]);

  const linkClass =
    "flex min-h-12 items-center border-b border-line font-display text-xl font-semibold text-heading no-underline hover:text-acct aria-[current=page]:text-acct";
  const subLinkClass =
    "flex min-h-11 items-center gap-3 pl-1 text-base font-medium text-ink2 no-underline hover:text-heading aria-[current=page]:text-acct";

  const navItem = (href: AppPathname, label: string) => (
    <li>
      <Link href={href} className={linkClass} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)}>
        {label}
      </Link>
    </li>
  );

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label={t("nav.openMenu")}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(true)}
        className={iconButton}
      >
        <Menu size={20} strokeWidth={1.8} aria-hidden="true" />
      </button>

      {mounted
        ? createPortal(
            <AnimatePresence>
            {open ? (
            <motion.div
              key="panel"
              initial={reduce ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0, 0, 0.2, 1] }}
              style={{ transformOrigin: "top right" }}
              ref={panelRef}
              id={panelId}
              role="dialog"
              aria-modal="true"
              aria-label={t("nav.menu")}
              className="fixed inset-0 z-[90] overflow-y-auto bg-bg lg:hidden"
            >
              <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-3.5">
                <Link
                  href="/"
                  className="flex min-h-11 items-center no-underline"
                  onClick={() => setOpen(false)}
                >
                  <Logo srSuffix={t("homeSuffix")} />
                </Link>
                <button ref={closeRef} type="button" aria-label={t("nav.closeMenu")} onClick={close} className={iconButton}>
                  <X size={20} strokeWidth={1.8} aria-hidden="true" />
                </button>
              </div>
              <nav aria-label={t("nav.label")} className="px-6 pb-10 pt-4">
                <ul className="m-0 list-none p-0">
                  <li className="border-b border-line pb-3">
                    <Link
                      href="/servicos"
                      className="flex min-h-12 items-center font-display text-xl font-semibold text-heading no-underline hover:text-acct aria-[current=page]:text-acct"
                      aria-current={pathname === "/servicos" ? "page" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      {t("nav.services")}
                    </Link>
                    <ul className="m-0 list-none p-0">
                      {services.map((s) => {
                        const Icon = s.icon;
                        return (
                          <li key={s.slug}>
                            <Link
                              href={s.href}
                              className={subLinkClass}
                              aria-current={pathname === s.href ? "page" : undefined}
                              onClick={() => setOpen(false)}
                            >
                              <Icon size={18} strokeWidth={1.8} aria-hidden="true" className="text-acct" />
                              {t(`services.${s.slug}.title`)}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                  {navItem("/projetos", t("nav.projects"))}
                  {navItem("/sobre", t("nav.about"))}
                  {navItem("/contato", t("nav.contact"))}
                </ul>
                <div className="mt-8 flex flex-col items-start gap-6">
                  <LocaleSwitch />
                  <Link
                    href="/contato"
                    onClick={() => setOpen(false)}
                    className="inline-flex min-h-12 items-center rounded-[10px] bg-primary px-6 text-base font-semibold text-white no-underline hover:bg-primary-hover"
                  >
                    {t("cta.quote")}
                  </Link>
                </div>
              </nav>
            </motion.div>
            ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </>
  );
}
