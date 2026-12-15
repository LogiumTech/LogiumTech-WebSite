"use client";

import { Bell, CircleDollarSign, ClipboardList, LayoutDashboard, Plus, Users } from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type Status = "new" | "doing" | "done";
type RowText = { time: string; service: string; client: string };

export type DemoText = {
  caption: string;
  panel: string;
  menu: string[];
  title: string;
  newOrder: string;
  kpis: string[];
  status: Record<Status, string>;
  toast: string;
  toastDetail: string;
  rows: RowText[];
  incoming: RowText;
  week: string;
  days: string[];
};

const menuIcons = [LayoutDashboard, ClipboardList, Users, CircleDollarSign];
const BASE_STATUS: Status[] = ["done", "doing", "doing", "new"];
const WEEK = [9, 14, 11, 16, 12, 6, 0];
const TODAY = 4;
const WEEK_MAX = 16;
const EASE = [0, 0, 0.2, 1] as const;

/**
 * Linha do tempo do loop (ms desde o início do ciclo) → etapa.
 * 0 base · 1 aviso de novo pedido · 2 pedido entra na lista · 3 aviso some
 * 4 "Em andamento" · 5 "Concluído" · 6 esmaece para recomeçar
 */
const TIMELINE: Array<[number, number]> = [
  [1, 800],
  [2, 1500],
  [3, 2900],
  [4, 3600],
  [5, 5600],
  [6, 8400],
  [0, 8800],
];
const CYCLE_MS = 9000;
const TYPE_MS = 28;

// "Novo" com texto neutro e ponto no acento, para não se confundir com o verde de "Concluído"
const statusClass: Record<Status, string> = {
  new: "text-ink2",
  doing: "text-warn",
  done: "text-ok",
};
const dotClass: Record<Status, string> = {
  new: "bg-acct",
  doing: "bg-current",
  done: "bg-current",
};

function Num({ value }: { value: number }) {
  return (
    <span className="relative inline-flex overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: "70%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-70%", opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="inline-block tabular-nums"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * Demo em loop de um painel de pedidos: chega um pedido, ele entra na lista, muda de status e os
 * números e o gráfico atualizam. Só transform e opacity. O loop pausa fora da tela; sem
 * `html.motion-ok` (sem JS ou com movimento reduzido) o painel fica parado no estado inicial.
 */
export function DashboardDemoView({ text }: { text: DemoText }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [active, setActive] = useState(false);
  const [step, setStep] = useState(0);
  const [typing, setTyping] = useState<"pending" | "run" | "static">("pending");
  const [typed, setTyped] = useState(Number.MAX_SAFE_INTEGER);
  const typedOnce = useRef(false);

  const caption = `// ${text.caption}`;

  useEffect(() => {
    const ok = document.documentElement.classList.contains("motion-ok");
    setActive(ok);
    if (!ok) setTyping("static");
  }, []);

  // Loop do painel (só enquanto visível)
  useEffect(() => {
    if (!active || !inView) {
      setStep(0);
      return;
    }
    const timers: number[] = [];
    const run = () => {
      for (const [s, t] of TIMELINE) timers.push(window.setTimeout(() => setStep(s), t));
      timers.push(window.setTimeout(run, CYCLE_MS));
    };
    run();
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [active, inView]);

  // Legenda digitada uma vez, com cursor piscando
  useEffect(() => {
    if (!active || !inView || typedOnce.current) return;
    typedOnce.current = true;
    setTyped(0);
    setTyping("run");
    let count = 0;
    const timer = window.setInterval(() => {
      count += 1;
      setTyped(count);
      if (count >= caption.length) window.clearInterval(timer);
    }, TYPE_MS);
    return () => window.clearInterval(timer);
  }, [active, inView, caption.length]);

  const incomingStatus: Status = step >= 5 ? "done" : step >= 4 ? "doing" : "new";
  const rows: Array<RowText & { id: string; status: Status }> = [
    ...(step >= 2 ? [{ id: "incoming", ...text.incoming, status: incomingStatus }] : []),
    ...text.rows.map((r, i) => ({ id: `r${i}`, ...r, status: BASE_STATUS[i] ?? "new" })),
  ].slice(0, 4);

  const kpiToday = step >= 2 ? 13 : 12;
  const kpiDoing = step >= 4 && step < 5 ? 4 : 3;
  const kpiDone = step >= 5 ? 9 : 8;
  const week = WEEK.map((v, i) => (i === TODAY ? kpiToday : v));

  return (
    <figure
      ref={ref}
      className={cn("m-0 flex min-w-0 flex-col gap-3", typing === "pending" && "mock-pending")}
    >
      <div
        role="img"
        aria-label={text.caption}
        className="relative flex min-h-[380px] overflow-hidden rounded-[14px] border border-line bg-bg shadow-[0_24px_60px_var(--shadow)]"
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

        <motion.div
          className="flex min-w-0 flex-auto flex-col gap-3.5 p-3.5"
          animate={{ opacity: step === 6 ? 0 : 1 }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          <div className="flex items-center justify-between gap-3 pt-0.5">
            <span className="font-display text-[17px] font-semibold text-ink">{text.title}</span>
            <motion.span
              className="flex items-center gap-1 rounded-lg bg-primary px-3 py-[7px] text-xs font-semibold text-white"
              animate={{ scale: step === 1 ? 0.96 : 1 }}
              transition={{ duration: 0.2, ease: EASE }}
            >
              <Plus size={13} strokeWidth={2.2} aria-hidden="true" />
              {text.newOrder}
            </motion.span>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {[kpiToday, kpiDoing, kpiDone].map((v, i) => (
              <div key={text.kpis[i]} className="flex min-w-0 flex-col gap-1 rounded-[10px] border border-line px-3 py-2.5">
                <span className="truncate text-[11px] font-medium text-mut">{text.kpis[i]}</span>
                <span className="font-display text-[22px] font-bold leading-none text-heading">
                  <Num value={v} />
                </span>
              </div>
            ))}
          </div>

          <ul className="relative m-0 flex list-none flex-col overflow-hidden rounded-[10px] border border-line p-0">
            <AnimatePresence mode="popLayout" initial={false}>
              {rows.map((row, i) => (
                <motion.li
                  key={row.id}
                  layout
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className={cn(
                    "grid grid-cols-[48px_minmax(0,1fr)_auto] items-center gap-3 bg-bg px-3 py-2.5",
                    i > 0 && "border-t border-line",
                  )}
                >
                  <span className="font-mono text-[12px] font-medium text-mut">{row.time}</span>
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="truncate text-[13px] font-semibold text-ink">{row.service}</span>
                    <span className="truncate text-[11px] text-mut">{row.client}</span>
                  </span>
                  <span className={cn("relative flex items-center gap-1.5 text-[11px] font-semibold", statusClass[row.status])}>
                    <span className={cn("size-1.5 rounded-full", dotClass[row.status])} aria-hidden="true" />
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={row.status}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25, ease: EASE }}
                        className="whitespace-nowrap"
                      >
                        {text.status[row.status]}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          <div className="flex flex-col gap-2 rounded-[10px] border border-line px-3 pb-2 pt-2.5">
            <span className="text-[11px] font-semibold text-mut">{text.week}</span>
            <div className="grid h-14 grid-cols-7 items-end gap-2">
              {week.map((v, i) => (
                <span key={text.days[i]} className="flex h-full items-end">
                  <span
                    className={cn(
                      "h-full w-full origin-bottom rounded-t-[4px] transition-transform duration-500 ease-out motion-reduce:transition-none",
                      i === TODAY ? "bg-primary" : "bg-line2",
                    )}
                    style={{ transform: `scaleY(${Math.max(v, 0.6) / WEEK_MAX})` }}
                  />
                </span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-2">
              {text.days.map((d, i) => (
                <span key={d} className={cn("text-center text-[10px]", i === TODAY ? "font-semibold text-ink" : "text-mut")}>
                  {d}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Aviso de novo pedido */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 top-14 flex max-w-[calc(100%-28px)] items-center gap-2.5 rounded-[10px] border border-line bg-bg px-3 py-2.5 shadow-[0_16px_40px_var(--shadow)]"
          initial={false}
          animate={step === 1 || step === 2 ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: -8, scale: 0.98 }}
          transition={{ duration: 0.25, ease: EASE }}
        >
          <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-tint text-acct">
            <Bell size={15} strokeWidth={1.8} />
          </span>
          <span className="flex min-w-0 flex-col gap-0.5">
            <span className="text-[12px] font-semibold text-ink">{text.toast}</span>
            <span className="truncate text-[11px] text-mut">{text.toastDetail}</span>
          </span>
        </motion.div>
      </div>

      <figcaption className="font-mono text-[13px] font-medium text-mut">
        <span className="sr-only">{caption}</span>
        <span aria-hidden="true">
          {Array.from(caption).map((ch, i) => (
            <span key={i}>
              <span className="type-char" style={typing === "run" && i >= typed ? { opacity: 0 } : undefined}>
                {ch}
              </span>
              {typing !== "static" && i === Math.min(typed, caption.length) - 1 ? <span className="type-caret" /> : null}
            </span>
          ))}
        </span>
      </figcaption>
    </figure>
  );
}
