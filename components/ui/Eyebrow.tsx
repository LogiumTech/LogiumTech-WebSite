import type { ReactNode } from "react";

/** Rótulo de seção: JetBrains Mono, maiúsculas e espaçado, na cor de acento. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="font-mono text-[13px] font-medium uppercase tracking-[0.12em] text-acct">{children}</div>;
}
