import { ChevronRight } from "lucide-react";
import { Fragment } from "react";
import { Link } from "@/i18n/navigation";
import type { AppPathname } from "@/i18n/routing";

export type Crumb = { label: string; href?: AppPathname };

export function Breadcrumb({ items, label }: { items: Crumb[]; label: string }) {
  return (
    <nav aria-label={label}>
      <ol className="m-0 flex list-none flex-wrap items-center gap-2 p-0 text-sm">
        {items.map((item, i) => (
          <Fragment key={item.label}>
            {i > 0 ? (
              <li aria-hidden="true" className="flex text-crumb">
                <ChevronRight size={14} strokeWidth={1.8} />
              </li>
            ) : null}
            <li className="flex">
              {item.href ? (
                <Link href={item.href} className="relative text-mut no-underline after:absolute after:-inset-y-[14px] after:inset-x-0 after:content-[''] hover:text-heading">
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" className="font-semibold text-heading">
                  {item.label}
                </span>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
