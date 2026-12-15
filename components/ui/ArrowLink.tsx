import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { SmartLink, type Href } from "./SmartLink";

export function ArrowLink({ href, children }: { href: Href; children: ReactNode }) {
  return (
    <SmartLink
      href={href}
      className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-acct no-underline hover:text-heading"
    >
      {children}
      <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" className="arrow-nudge" />
    </SmartLink>
  );
}
