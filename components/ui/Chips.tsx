export function Chips({ items }: { items: string[] }) {
  return (
    <ul data-reveal className="m-0 flex list-none flex-wrap gap-2 p-0">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-[6px] border border-line bg-surf px-2.5 py-1.5 font-mono text-[13px] font-medium text-heading"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
