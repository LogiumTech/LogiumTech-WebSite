import type { LucideIcon } from "lucide-react";
import type { CSSProperties } from "react";
import { IconTile } from "@/components/ui/IconTile";

export type IconItem = { icon: LucideIcon; title: string; text: string };

/** 4 colunas (Compromissos / Valores): tile de ícone + H3 de 20px + texto. */
export function CommitmentsGrid({ items }: { items: IconItem[] }) {
  return (
    <ul className="m-0 grid list-none grid-cols-1 gap-10 p-0 lg:grid-cols-4">
      {items.map(({ icon, title, text }, i) => (
        <li key={title} data-reveal style={{ "--i": i } as CSSProperties} className="flex flex-col gap-3">
          <IconTile icon={icon} />
          <h3 className="m-0 font-display text-xl font-bold tracking-[-0.015em] text-heading">{title}</h3>
          <p className="m-0 text-base leading-[1.6] text-mut">{text}</p>
        </li>
      ))}
    </ul>
  );
}
