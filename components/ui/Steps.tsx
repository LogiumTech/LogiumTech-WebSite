"use client";

import { motion, useReducedMotion, useScroll } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

export type Step = { title: string; text: string };

/**
 * Lista de etapas. Uma linha vertical entre os números e os textos liga as etapas e vai se
 * desenhando (scaleY) conforme a página rola. Com movimento reduzido, a linha já aparece inteira.
 */
export function Steps({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });

  useEffect(() => setMounted(true), []);

  return (
    <ol ref={ref} className="relative m-0 list-none border-b border-line p-0">
      {/* Linha decorativa: base em --line e progresso em --acct */}
      <span aria-hidden="true" className="pointer-events-none absolute bottom-7 left-[81px] top-7 w-px bg-line" />
      {mounted ? (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-7 left-[81px] top-7 w-px origin-top bg-acct"
          style={{ scaleY: reduce ? 1 : scrollYProgress }}
        />
      ) : null}
      {steps.map((step, i) => (
        <li
          key={step.title}
          data-reveal
          style={{ "--i": i } as CSSProperties}
          className="grid grid-cols-[72px_minmax(0,1fr)] gap-5 border-t border-line py-7"
        >
          <span
            className="font-display text-[36px] font-bold leading-none text-acct lg:text-[48px]"
            aria-hidden="true"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="flex flex-col gap-2">
            <h3 className="m-0 font-display text-[21px] font-bold text-heading">{step.title}</h3>
            <p className="m-0 text-base leading-[1.6] text-mut">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
