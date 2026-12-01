import { Button } from "@/components/ui/Button";
import { getT } from "@/lib/i18n";

export default async function NotFound() {
  const t = await getT("common");
  return (
    <section aria-labelledby="page-title" className="bg-surf">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start gap-7 px-5 pb-14 pt-10 lg:px-6 lg:pb-24 lg:pt-20">
        <div className="font-mono text-[13px] font-medium text-acct">404</div>
        <h1
          id="page-title"
          className="m-0 font-display text-[34px] font-bold leading-[1.04] tracking-[-0.035em] text-heading lg:text-[54px]"
        >
          {t("notFound.title")}
        </h1>
        <Button href="/">{t("notFound.back")}</Button>
      </div>
    </section>
  );
}
