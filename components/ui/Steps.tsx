export type Step = { title: string; text: string };

export function Steps({ steps }: { steps: Step[] }) {
  return (
    <ol className="m-0 list-none border-b border-line p-0">
      {steps.map((step, i) => (
        <li key={step.title} className="grid grid-cols-[72px_minmax(0,1fr)] gap-5 border-t border-line py-7">
          <span
            className="font-display text-[36px] font-bold leading-none text-acct lg:text-[48px]"
            aria-hidden="true"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="flex flex-col gap-2">
            <h3 className="m-0 font-display text-[21px] font-bold text-heading">{step.title}</h3>
            <p className="m-0 text-base leading-[1.6] text-mut">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
