"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { cn } from "@/lib/cn";

export type FaqItem = { q: string; a: string };

/**
 * Uma pergunta: <details>/<summary> nativos. Depois da hidratação, abrir e fechar anima a altura
 * da resposta (a única animação de altura do site). Antes disso, ou sem JS, funciona como <details> comum.
 */
function FaqRow({ item }: { item: FaqItem }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Se a pessoa abriu antes da hidratação, mantém aberto
    if (ref.current?.open) setOpen(true);
  }, []);

  const onSummaryClick = (e: MouseEvent<HTMLElement>) => {
    if (!mounted) return;
    e.preventDefault();
    if (!open) {
      if (ref.current) ref.current.open = true;
      setOpen(true);
    } else {
      setOpen(false);
      if (reduce && ref.current) ref.current.open = false;
    }
  };

  const answer = <p className="m-0 max-w-[680px] pb-[22px] text-base leading-[1.65] text-mut">{item.a}</p>;

  return (
    <details ref={ref} data-hydrated={mounted || undefined} className="border-b border-line2">
      <summary
        onClick={onSummaryClick}
        className="flex min-h-[88px] items-center justify-between gap-4 py-[22px] font-display text-[19px] font-semibold text-heading"
      >
        {item.q}
        <span
          className={cn(
            "faq-plus font-sans text-2xl font-normal text-acct transition-transform duration-200 motion-reduce:transition-none",
            open && "rotate-45",
          )}
          aria-hidden="true"
        >
          +
        </span>
      </summary>
      {mounted ? (
        <motion.div
          initial={false}
          animate={{ height: open ? "auto" : 0 }}
          transition={{ duration: reduce ? 0 : 0.26, ease: [0, 0, 0.2, 1] }}
          onAnimationComplete={() => {
            if (!open && ref.current) ref.current.open = false;
          }}
          className="overflow-hidden"
        >
          {answer}
        </motion.div>
      ) : (
        answer
      )}
    </details>
  );
}

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div data-reveal className="max-w-[860px] border-t border-line2">
      {items.map((item) => (
        <FaqRow key={item.q} item={item} />
      ))}
    </div>
  );
}
