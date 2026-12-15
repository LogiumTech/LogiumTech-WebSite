import { cn } from "@/lib/cn";
import { LOGIUM_PATH, LOGO_HEIGHT, LOGO_WIDTH, TECH_DY, TECH_PATH, WORDMARK_X, WORDMARK_Y } from "./logo-paths";

/**
 * Logo "Órbita": símbolo + wordmark em curvas (gerado por scripts/logo/generate.py).
 * Cores: BARRA = --heading e ACENTO = --acct, que seguem o tema (#0B1F22/#0F766E no claro,
 * #F1F5F9/#2DD4BF no escuro). `onDark` fixa a versão escura (rodapé).
 * Abaixo de 40px de altura, o símbolo usa a versão simplificada (sem a órbita).
 */
type Tone = { bar: string; accent: string; barFill: string; accentFill: string };

const TONES: Record<"theme" | "onDark", Tone> = {
  theme: { bar: "stroke-heading", accent: "stroke-acct", barFill: "fill-heading", accentFill: "fill-acct" },
  onDark: {
    bar: "stroke-on-dark-heading",
    accent: "stroke-primary-light",
    barFill: "fill-on-dark-heading",
    accentFill: "fill-primary-light",
  },
};

/** Símbolo completo (40px ou mais). O elétron tem a classe `logo-electron` para a animação. */
export function SymbolFull({ tone = "theme" }: { tone?: keyof typeof TONES }) {
  const c = TONES[tone];
  return (
    <>
      <path className={c.accent} d="M4 36 C4 16 28 2 48 9" strokeWidth="3" strokeLinecap="round" />
      <path className={c.bar} d="M24 20 V48 H44" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <circle className={cn(c.accentFill, "logo-electron")} cx="54" cy="12" r="5.5" />
    </>
  );
}

/** Símbolo simplificado (32px ou menos): só o L com o elétron. */
export function SymbolSmall({ tone = "theme" }: { tone?: keyof typeof TONES }) {
  const c = TONES[tone];
  return (
    <>
      <path className={c.bar} d="M18 10 V48 H42" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <circle className={c.accentFill} cx="47" cy="16" r="8" />
    </>
  );
}

function LogoSvg({ height, tone, small }: { height: number; tone: keyof typeof TONES; small: boolean }) {
  const c = TONES[tone];
  const s = LOGO_HEIGHT / 64;
  return (
    <svg
      viewBox={`0 0 ${LOGO_WIDTH} ${LOGO_HEIGHT}`}
      height={height}
      width={(LOGO_WIDTH / LOGO_HEIGHT) * height}
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="block shrink-0 overflow-visible"
    >
      <g transform={`scale(${s})`}>{small ? <SymbolSmall tone={tone} /> : <SymbolFull tone={tone} />}</g>
      <g transform={`translate(${WORDMARK_X} ${WORDMARK_Y})`}>
        <path className={c.barFill} d={LOGIUM_PATH} />
        <path className={c.accentFill} transform={`translate(0 ${TECH_DY})`} d={TECH_PATH} />
      </g>
    </svg>
  );
}

/**
 * Logo do cabeçalho: 40px no desktop e 32px (símbolo simplificado) abaixo de 1024px.
 * `srSuffix` completa o nome acessível do link (ex.: "página inicial").
 */
export function Logo({ srSuffix, className }: { srSuffix?: string; className?: string }) {
  return (
    <span className={cn("flex items-center", className)}>
      <span className="lg:hidden">
        <LogoSvg height={32} tone="theme" small />
      </span>
      <span className="hidden lg:block">
        <LogoSvg height={40} tone="theme" small={false} />
      </span>
      <span className="sr-only">
        Logium Tech{srSuffix ? `, ${srSuffix}` : ""}
      </span>
    </span>
  );
}

/** Logo completo na versão escura, para fundos escuros fixos (rodapé). */
export function LogoOnDark({ height = 40 }: { height?: number }) {
  return <LogoSvg height={height} tone="onDark" small={height < 40} />;
}
