export function ComparisonTable({
  caption,
  columns,
  rows,
}: {
  caption: string;
  columns: string[];
  rows: Array<{ label: string; cells: string[] }>;
}) {
  return (
    // tabIndex permite rolar a tabela pelo teclado quando ela é mais larga que a tela.
    <div
      data-reveal
      className="overflow-x-auto rounded-[14px] border border-line bg-bg"
      tabIndex={0}
      role="region"
      aria-label={caption}
    >
      <table className="w-full min-w-[720px] border-collapse">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <td className="border-b-2 border-heading px-5 py-4" />
            {columns.map((col) => (
              <th
                key={col}
                scope="col"
                className="border-b-2 border-heading px-5 py-4 text-left font-display text-[17px] font-bold text-heading"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => {
            const last = i === rows.length - 1;
            const border = last ? "" : "border-b border-line";
            return (
              <tr key={row.label}>
                <th
                  scope="row"
                  className={`whitespace-nowrap px-5 py-[18px] text-left align-top text-sm font-semibold text-mut ${border}`}
                >
                  {row.label}
                </th>
                {row.cells.map((cell, j) => (
                  <td key={j} className={`px-5 py-[18px] align-top text-[15px] leading-[1.55] text-ink ${border}`}>
                    {cell}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
