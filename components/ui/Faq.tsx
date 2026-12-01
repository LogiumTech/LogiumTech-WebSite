export type FaqItem = { q: string; a: string };

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="max-w-[860px] border-t border-line2">
      {items.map((item) => (
        <details key={item.q} className="border-b border-line2">
          <summary className="flex min-h-11 items-center justify-between gap-4 py-[22px] font-display text-[19px] font-semibold text-heading">
            {item.q}
            <span
              className="faq-plus font-sans text-2xl font-normal leading-none text-acct transition-transform duration-200 motion-reduce:transition-none"
              aria-hidden="true"
            >
              +
            </span>
          </summary>
          <p className="m-0 max-w-[680px] pb-[22px] text-base leading-[1.65] text-mut">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
