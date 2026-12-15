"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { services } from "@/content/services";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

/**
 * "Serviços" do menu desktop. Botão de divulgação com os 3 serviços.
 * Teclado: Enter/Espaço abre, ↓/↑ navegam, Home/End vão ao primeiro/último, Esc fecha e devolve o foco.
 */
export function ServicesDropdown() {
  const t = useTranslations("common");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const linkRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  // Fecha ao navegar
  useEffect(() => setOpen(false), [pathname]);

  const focusLink = (index: number) => {
    const links = linkRefs.current.filter(Boolean) as HTMLAnchorElement[];
    if (!links.length) return;
    links[(index + links.length) % links.length]?.focus();
  };

  const onButtonKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      setOpen(true);
      requestAnimationFrame(() => focusLink(e.key === "ArrowDown" ? 0 : -1));
    } else if (e.key === "Escape" && open) {
      setOpen(false);
    }
  };

  const onMenuKey = (e: KeyboardEvent<HTMLUListElement>) => {
    const links = linkRefs.current.filter(Boolean) as HTMLAnchorElement[];
    const current = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      focusLink(current + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      focusLink(current - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      focusLink(0);
    } else if (e.key === "End") {
      e.preventDefault();
      focusLink(-1);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      buttonRef.current?.focus();
    }
  };

  return (
    <div
      ref={rootRef}
      className="relative"
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={onButtonKey}
        className={cn(
          "flex min-h-11 cursor-pointer items-center gap-1 border-0 bg-transparent p-0 font-sans text-[15px] font-medium text-ink2 hover:text-heading",
        )}
      >
        {t("nav.services")}
        <ChevronDown
          size={16}
          strokeWidth={1.8}
          aria-hidden="true"
          className={cn("text-mut transition-transform motion-reduce:transition-none", open && "rotate-180")}
        />
      </button>
      <AnimatePresence>
      {open ? (
      <motion.ul
        key="menu"
        id={id}
        onKeyDown={onMenuKey}
        initial={reduce ? false : { opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.18, ease: [0, 0, 0.2, 1] }}
        style={{ x: "-50%", transformOrigin: "top center" }}
        className="absolute left-1/2 top-full z-50 m-0 mt-2 w-[280px] list-none rounded-[14px] border border-line bg-bg p-2 shadow-[0_16px_40px_var(--shadow)]"
      >
        {services.map((s, i) => {
          const Icon = s.icon;
          return (
            <li key={s.slug}>
              <Link
                ref={(el) => {
                  linkRefs.current[i] = el;
                }}
                href={s.href}
                aria-current={pathname === s.href ? "page" : undefined}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center gap-3 rounded-[10px] px-3 py-2 text-[15px] font-medium text-ink2 no-underline hover:bg-surf hover:text-heading aria-[current=page]:text-heading"
              >
                <Icon size={18} strokeWidth={1.8} aria-hidden="true" className="text-acct" />
                {t(`services.${s.slug}.title`)}
              </Link>
            </li>
          );
        })}
      </motion.ul>
      ) : null}
      </AnimatePresence>
    </div>
  );
}
