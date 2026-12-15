import type { AppPathname } from "@/i18n/routing";

/**
 * Projetos que a Logium desenvolveu para os seus clientes.
 * Os prints ficam em public/projetos/ (1440px, WebP) e são exibidos com next/image.
 */
export type Project = {
  key: "gcp" | "academy" | "nexus";
  href: AppPathname | { external: string };
  image?: { src: string; width: number; height: number; position?: string };
  /** Aparece na seção "Experiência" da Início */
  onHome: boolean;
};

export const projects: Project[] = [
  {
    key: "gcp",
    href: { external: "https://gausscapacityplanning.com/" },
    // A tela de login tem uma foto à esquerda; o enquadramento puxa para o logo e o formulário
    image: { src: "/projetos/gauss-capacity-planning.webp", width: 1440, height: 694, position: "78% center" },
    onHome: true,
  },
  {
    key: "academy",
    href: { external: "https://gaussacademy.com.br/" },
    image: { src: "/projetos/gauss-academy.webp", width: 1440, height: 694 },
    onHome: true,
  },
  {
    key: "nexus",
    href: { external: "https://www.nexusaa.com.br/" },
    image: { src: "/projetos/nexus.webp", width: 1440, height: 694, position: "center top" },
    onHome: false,
  },
];

