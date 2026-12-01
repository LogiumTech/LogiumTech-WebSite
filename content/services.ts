import { CodeXml, Globe, PanelTop, type LucideIcon } from "lucide-react";
import type { AppPathname } from "@/i18n/routing";

export type ServiceSlug = "landing-pages" | "sites-institucionais" | "sistemas-sob-medida";

export type Service = {
  slug: ServiceSlug;
  href: AppPathname;
  icon: LucideIcon;
  /** Visual do hero da página do serviço */
  visual: "wireframe-landing" | "wireframe-site" | "mockup";
  /** Tecnologias exibidas em "Prazo e investimento" */
  stack: string[];
};

export const services: Service[] = [
  {
    slug: "landing-pages",
    href: "/servicos/landing-pages",
    icon: PanelTop,
    visual: "wireframe-landing",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
  },
  {
    slug: "sites-institucionais",
    href: "/servicos/sites-institucionais",
    icon: Globe,
    visual: "wireframe-site",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "CMS headless", "Vercel"],
  },
  {
    slug: "sistemas-sob-medida",
    href: "/servicos/sistemas-sob-medida",
    icon: CodeXml,
    visual: "mockup",
    stack: [
      "Next.js",
      "TypeScript",
      "C# · ASP.NET Core",
      "Entity Framework",
      "Node.js · Fastify",
      "SQL Server",
      "PostgreSQL",
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
