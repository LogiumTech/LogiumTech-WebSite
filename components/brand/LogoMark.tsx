import { cn } from "@/lib/cn";

/**
 * Símbolo "K de código": barra + chevron "<".
 * Padrão: barra em --heading e chevron em --acct (azul no claro, #6AA8FF no escuro).
 * `onDark` fixa as cores para fundos escuros fixos (rodapé).
 */
export function LogoMark({ size = 30, onDark = false, className }: { size?: number; onDark?: boolean; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false" className={cn("shrink-0", className)}>
      <rect x="10" y="8" width="9" height="48" rx="4.5" className={onDark ? "fill-white" : "fill-heading"} />
      <path
        d="M50 12 L27 32 L50 52"
        fill="none"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={onDark ? "stroke-primary-light" : "stroke-acct"}
      />
    </svg>
  );
}
