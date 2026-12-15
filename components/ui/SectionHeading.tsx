import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";

export const h2Class =
  "m-0 font-display text-[30px] font-bold leading-[1.1] tracking-[-0.025em] text-heading lg:text-[42px]";

export const bodyClass = "m-0 max-w-[640px] text-[17px] leading-[1.65] text-mut";

export function SectionHeading({
  id,
  eyebrow,
  title,
  text,
}: {
  id: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  text?: ReactNode;
}) {
  return (
    <div data-reveal className="flex max-w-[700px] flex-col gap-[14px]">
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 id={id} className={h2Class}>
        {title}
      </h2>
      {text ? <p className={bodyClass}>{text}</p> : null}
    </div>
  );
}
