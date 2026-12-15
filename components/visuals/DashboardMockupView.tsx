"use client";

import { Calendar, CircleDollarSign, Scissors, User } from "lucide-react";
import { animate, useInView } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/cn";

type Row = { time: string; service: string; pro: string; status: string };

export type MockupText = {
  caption: string;
  panel: string;
  menu: string[];
  today: string;
  newBooking: string;
  rows: Row[];
  costs: string;
  bars: string[];
};

const menuIcons = [Calendar, User, Scissors, CircleDollarSign];
const BARS = [
  { value: 62, className: "bg-primary" },
  { value: 34, className: "bg-primary-light" },
  { value: 46, className: "bg-slate" },
];
const TYPE_MS = 28;

/**
 * Painel de exemplo (barbearia). Quando entra na tela, uma vez: as barras crescem (scaleX), os
 * percentuais contam de 0 até o valor e a legenda é digitada com cursor piscando.
 * Sem `html.motion-ok` (sem JS ou com movimento reduzido), tudo já aparece no estado final.
 */
export function DashboardMockupView({ text }: { text: MockupText }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [phase, setPhase] = useState<"pending" | "run" | "static">("pending");
  const [nums, setNums] = useState<number[]>(BARS.map((b) => b.value));
  const [typed, setTyped] = useState(text.caption.length + 3);

  const caption = `// ${text.caption}`;
  // "Aguardando"/"Pending" é sempre o 3º status; os demais são confirmados.
  const pendingStatus = text.rows[2]?.status;

  useEffect(() => {
    if (!document.documentElement.classList.contains("motion-ok")) setPhase("static");
  }, []);

  const started = useRef(false);

  useEffect(() => {
    // Roda uma vez só. Não depende de `phase`: mudar a fase não pode refazer o efeito,
    // senão a limpeza pararia as animações no meio.
    if (started.current || !inView) return;
    if (!document.documentElement.classList.contains("motion-ok")) return;
    started.current = true;
    setNums(BARS.map(() => 0));
    setTyped(0);
    setPhase("run");

    const controls = BARS.map((b, i) =>
      animate(0, b.value, {
        duration: 0.9,
        delay: 0.15 + i * 0.12,
        ease: "easeOut",
        onUpdate: (v) => setNums((prev) => prev.map((n, j) => (j === i ? Math.round(v) : n))),
      }),
    );
    let count = 0;
    let timer: number | undefined;
    const start = window.setTimeout(() => {
      timer = window.setInterval(() => {
        count += 1;
        setTyped(count);
        if (count >= caption.length) window.clearInterval(timer);
      }, TYPE_MS);
    }, 500);
    return () => {
      controls.forEach((c) => c.stop());
      window.clearTimeout(start);
      window.clearInterval(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <figure
      ref={ref}
      className={cn("m-0 flex min-w-0 flex-col gap-3", phase === "pending" && "mock-pending", phase === "run" && "mock-run")}
    >
      <div
        role="img"
        aria-label={text.caption}
        className="flex min-h-[380px] overflow-hidden rounded-[14px] border border-line bg-bg shadow-[0_24px_60px_var(--shadow)]"
      >
        <div className="hidden w-[184px] shrink-0 flex-col gap-1 border-r border-line bg-surf px-2.5 py-4 lg:flex">
          <div className="px-3 pb-3 pt-1 text-xs font-semibold text-mut">{text.panel}</div>
          {text.menu.map((item, i) => {
            const Icon = menuIcons[i];
            return (
              <div
                key={item}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-3 py-[9px] text-[13px] font-medium",
                  i === 0 ? "bg-chip text-ink" : "text-mut",
                )}
              >
                {Icon ? <Icon size={16} strokeWidth={1.8} aria-hidden="true" /> : null}
                {item}
              </div>
            );
          })}
        </div>

        <div className="flex min-w-0 flex-auto flex-col">
          <div className="flex items-center justify-between gap-3 px-3.5 py-4">
            <span className="font-display text-[17px] font-semibold text-ink">{text.today}</span>
            <span className="rounded-lg bg-primary px-3 py-[7px] text-xs font-semibold text-white">{text.newBooking}</span>
          </div>
          {text.rows.map((row) => (
            <div
              key={row.time}
              className="grid grid-cols-[56px_minmax(0,1fr)_auto] items-center gap-3 border-t border-line px-3.5 py-3"
            >
              <span className="font-mono text-[13px] font-medium text-mut">{row.time}</span>
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="text-sm font-semibold text-ink">{row.service}</span>
                <span className="text-xs text-mut">{row.pro}</span>
              </span>
              <span className={cn("text-xs font-semibold", row.status === pendingStatus ? "text-warn" : "text-ok")}>
                {row.status}
              </span>
            </div>
          ))}
          <div className="m-3.5 flex flex-col gap-2.5 rounded-[10px] border border-line p-3.5">
            <span className="text-xs font-semibold text-mut">{text.costs}</span>
            <div className="flex flex-col gap-2">
              {text.bars.map((label, i) => (
                <div key={label} className="flex items-center gap-2.5">
                  <span className="w-[92px] shrink-0 text-xs text-mut">{label}</span>
                  <span className="flex min-w-0 flex-1 items-center gap-2.5">
                    <span
                      className={cn("mock-bar h-2 rounded", BARS[i]?.className)}
                      style={{ width: `${BARS[i]?.value}%`, "--i": i } as CSSProperties}
                    />
                    <span className="mock-num w-8 shrink-0 font-mono text-[11px] font-medium tabular-nums text-mut">
                      {nums[i]}%
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <figcaption className="font-mono text-[13px] font-medium text-mut">
        <span className="sr-only">{caption}</span>
        <span aria-hidden="true">
          {Array.from(caption).map((ch, i) => (
            <span key={i}>
              <span className="type-char" style={phase === "run" && i >= typed ? { opacity: 0 } : undefined}>
                {ch}
              </span>
              {phase !== "static" && i === Math.min(typed, caption.length) - 1 ? <span className="type-caret" /> : null}
            </span>
          ))}
        </span>
      </figcaption>
    </figure>
  );
}
