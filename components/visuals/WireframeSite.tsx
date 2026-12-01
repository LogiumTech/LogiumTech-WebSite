/** Esboço decorativo de um site institucional (hero da página de serviço). */
export function WireframeSite() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col gap-3 rounded-[14px] border border-line bg-bg p-6 shadow-[0_16px_40px_var(--shadow)]"
    >
      <div className="flex items-center justify-between">
        <div className="h-3.5 w-[70px] rounded-[7px] bg-strong" />
        <div className="flex gap-2">
          <div className="h-2 w-8 rounded bg-line" />
          <div className="h-2 w-8 rounded bg-line" />
          <div className="h-2 w-8 rounded bg-line" />
        </div>
      </div>
      <div className="h-24 rounded-[10px] bg-strong" />
      <div className="grid grid-cols-3 gap-2.5">
        <div className="h-16 rounded-lg border border-line bg-surf" />
        <div className="h-16 rounded-lg border border-line bg-surf" />
        <div className="h-16 rounded-lg border border-line bg-surf" />
      </div>
    </div>
  );
}
