export function SkipLink({ label }: { label: string }) {
  return (
    <a
      href="#conteudo"
      className="absolute -left-[9999px] top-2 z-[100] rounded-lg bg-primary px-3.5 py-2.5 font-semibold text-white no-underline focus:left-4"
    >
      {label}
    </a>
  );
}
