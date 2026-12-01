import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import type { AppPathname } from "@/i18n/routing";

export type Href = AppPathname | `#${string}` | `http${string}` | `mailto:${string}` | `tel:${string}`;

type Props = Omit<ComponentProps<"a">, "href"> & { href: Href; children: ReactNode };

/** Link interno traduzido (next-intl) para rotas do site; <a> comum para âncoras e links externos. */
export function SmartLink({ href, children, ...rest }: Props) {
  if (href.startsWith("/")) {
    return (
      <Link href={href as AppPathname} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}
