"use server";

import { getMailer } from "@/lib/mailer";
import { contactSchema, type ContactFields, type ContactState } from "./schema";

const fieldsWithMessages: ContactFields[] = ["name", "email", "message"];

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const get = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value : "";
  };

  // Honeypot: robôs preenchem o campo escondido. Responde sucesso sem enviar nada.
  if (get("website").trim() !== "") {
    return { status: "success" };
  }

  const raw = {
    type: get("type"),
    name: get("name"),
    email: get("email"),
    company: get("company"),
    whatsapp: get("whatsapp"),
    when: get("when"),
    source: get("source"),
    message: get("message"),
  };

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const fields = Array.from(
      new Set(parsed.error.issues.map((issue) => issue.path[0]).filter((p): p is ContactFields => fieldsWithMessages.includes(p as ContactFields))),
    );
    if (fields.length === 0) return { status: "error" };
    return { status: "invalid", fields, values: raw };
  }

  try {
    const locale = get("locale") === "en" ? "en" : "pt";
    await getMailer().sendQuoteRequest({ ...parsed.data, locale });
    return { status: "success" };
  } catch (error) {
    console.error("[contato] Falha ao enviar o pedido de orçamento", error);
    return { status: "error" };
  }
}
