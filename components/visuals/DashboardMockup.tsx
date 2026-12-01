import { Calendar, CircleDollarSign, Scissors, User } from "lucide-react";
import { getT } from "@/lib/i18n";
import { cn } from "@/lib/cn";

type Row = { time: string; service: string; pro: string; status: string };

const menuIcons = [Calendar, User, Scissors, CircleDollarSign];
const bars = [
  { width: "62%", className: "bg-primary" },
  { width: "34%", className: "bg-primary-light" },
  { width: "46%", className: "bg-slate" },
];

/** Painel de exemplo (barbearia). A sidebar só aparece a partir de 1024px. */
export async function DashboardMockup() {
  const t = await getT("common.mockup");
  const rows = t.raw<Row[]>("rows");
  const menu = t.raw<string[]>("menu");
  const barLabels = t.raw<string[]>("bars");
  // "Aguardando"/"Pending" é sempre o 3º status; os demais são confirmados.
  const pendingStatus = rows[2]?.status;

  return (
    <figure className="m-0 flex min-w-0 flex-col gap-3">
      <div
        role="img"
        aria-label={t("caption")}
        className="flex min-h-[380px] overflow-hidden rounded-[14px] border border-line bg-bg shadow-[0_24px_60px_var(--shadow)]"
      >
        <div className="hidden w-[184px] shrink-0 flex-col gap-1 border-r border-line bg-surf px-2.5 py-4 lg:flex">
          <div className="px-3 pb-3 pt-1 text-xs font-semibold text-mut">{t("panel")}</div>
          {menu.map((item, i) => {
            const Icon = menuIcons[i];
            const active = i === 0;
            return (
              <div
                key={item}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-3 py-[9px] text-[13px] font-medium",
                  active ? "bg-chip text-ink" : "text-mut",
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
            <span className="font-display text-[17px] font-semibold text-ink">{t("today")}</span>
            <span className="rounded-lg bg-primary px-3 py-[7px] text-xs font-semibold text-white">{t("newBooking")}</span>
          </div>
          {rows.map((row) => (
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
            <span className="text-xs font-semibold text-mut">{t("costs")}</span>
            <div className="flex flex-col gap-2">
              {barLabels.map((label, i) => (
                <div key={label} className="flex items-center gap-2.5">
                  <span className="w-[92px] shrink-0 text-xs text-mut">{label}</span>
                  <span className={cn("h-2 rounded", bars[i]?.className)} style={{ width: bars[i]?.width }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <figcaption className="font-mono text-[13px] font-medium text-mut">{`// ${t("caption")}`}</figcaption>
    </figure>
  );
}
