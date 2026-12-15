"use client";

import { useEffect } from "react";
import { usePathname } from "@/i18n/navigation";

/**
 * Entrada no scroll: adiciona `.is-in` aos elementos com `data-reveal` quando eles entram na tela
 * (uma vez só). O estado inicial (opacidade 0, 16px abaixo) e a transição estão no globals.css e
 * só valem com `html.motion-ok`, então sem JS ou com movimento reduzido tudo aparece direto.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (!document.documentElement.classList.contains("motion-ok")) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    const scan = () => document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));
    scan();
    // Conteúdo que entra depois (navegação no cliente, portais)
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
