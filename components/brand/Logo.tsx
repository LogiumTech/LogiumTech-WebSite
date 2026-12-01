import { LogoMark } from "./LogoMark";

/** Logo completo: símbolo de 30px + "Keelcode" / "TECH". */
export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark size={30} />
      <span className="flex flex-col gap-0.5">
        <span className="font-display text-xl font-bold leading-none tracking-[-0.03em] text-heading">Keelcode</span>
        <span className="text-[8px] font-semibold leading-none tracking-[0.42em] text-mut">TECH</span>
      </span>
    </span>
  );
}
