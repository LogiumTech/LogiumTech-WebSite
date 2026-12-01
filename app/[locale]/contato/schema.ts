import { z } from "zod";

export const projectTypes = ["landing-page", "site", "sistema", "nao-sei"] as const;
export const whenOptions = ["sem-pressa", "semanas", "1-mes", "data"] as const;
export const sourceOptions = ["indicacao", "google", "linkedin", "instagram", "outro"] as const;

export const contactSchema = z.object({
  type: z.enum(projectTypes),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().max(200).pipe(z.email()),
  company: z.string().trim().max(160).optional().default(""),
  whatsapp: z.string().trim().max(40).optional().default(""),
  when: z.enum(whenOptions),
  source: z.enum(sourceOptions),
  message: z.string().trim().min(10).max(5000),
});

export type ContactFields = "name" | "email" | "message";

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error" }
  | { status: "invalid"; fields: ContactFields[]; values: Record<string, string> };
