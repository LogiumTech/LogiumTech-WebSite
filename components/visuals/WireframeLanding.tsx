/** Esboço decorativo de uma landing page (hero da página de serviço). */
export function WireframeLanding() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col gap-3 rounded-[14px] border border-line bg-bg p-6 shadow-[0_16px_40px_var(--shadow)]"
    >
      <div className="h-2.5 w-[30%] rounded-[5px] bg-line" />
      <div className="h-5 w-[85%] rounded-[10px] bg-strong" />
      <div className="h-5 w-[62%] rounded-[10px] bg-strong" />
      <div className="h-2.5 w-[70%] rounded-[5px] bg-line" />
      <div className="flex gap-2.5 pt-1.5">
        <div className="h-9 w-[120px] rounded-[18px] bg-primary" />
        <div className="h-9 w-[100px] rounded-[18px] bg-line2" />
      </div>
    </div>
  );
}
