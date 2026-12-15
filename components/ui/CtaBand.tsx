import type { CSSProperties } from "react";
import { Button } from "./Button";

/** Faixa de chamada final (fundo --band, texto claro fixo). */
export function CtaBand({
  title,
  text,
  primaryLabel,
  secondaryLabel,
}: {
  title: string;
  text: string;
  primaryLabel: string;
  secondaryLabel: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="bg-band">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-8 px-5 py-16 lg:px-6 lg:py-[104px]">
        <div data-reveal className="flex min-w-0 flex-[1_1_520px] flex-col gap-[14px]">
          <h2
            id="cta-title"
            className="m-0 font-display text-[30px] font-bold leading-[1.1] tracking-[-0.025em] text-white lg:text-[42px]"
          >
            {title}
          </h2>
          <p className="m-0 max-w-[640px] text-[17px] leading-[1.65] text-on-dark">{text}</p>
        </div>
        <div data-reveal style={{ "--i": 1 } as CSSProperties} className="flex flex-wrap gap-3">
          <Button href="/contato">{primaryLabel}</Button>
          <Button href="/projetos" variant="onBand">
            {secondaryLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
