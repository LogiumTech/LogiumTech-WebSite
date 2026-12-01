import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="font-mono text-[13px] font-medium text-acct">{children}</div>;
}
