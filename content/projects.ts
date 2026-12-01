import type { AppPathname } from "@/i18n/routing";

/**
 * Projetos desenvolvidos pelo fundador na Nexus Advanced Analytics (experiência, não clientes da Keelcode).
 * Quando houver prints reais, preencha `image` com o caminho em /public e eles passam a usar next/image.
 */
export type Project = {
  key: "gcp" | "academy" | "nexus";
  href: AppPathname | { external: string };
  image?: { src: string; width: number; height: number };
  /** Aparece na seção "Experiência" da Início */
  onHome: boolean;
};

export const projects: Project[] = [
  { key: "gcp", href: "/projetos/gauss-capacity-planning", onHome: true },
  { key: "academy", href: { external: "https://gaussacademy.com.br/" }, onHome: true },
  { key: "nexus", href: { external: "https://www.nexusaa.com.br/" }, onHome: false },
];

export const gcpProductUrl = "https://gausscapacityplanning.com/";
