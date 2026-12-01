import "server-only";

export type QuoteRequest = {
  locale: string;
  type: string;
  name: string;
  email: string;
  company?: string;
  whatsapp?: string;
  when: string;
  source: string;
  message: string;
};

export interface Mailer {
  sendQuoteRequest(request: QuoteRequest): Promise<void>;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c);
}

function toText(r: QuoteRequest): string {
  return [
    `Tipo: ${r.type}`,
    `Nome: ${r.name}`,
    `E-mail: ${r.email}`,
    `Empresa: ${r.company || "-"}`,
    `WhatsApp: ${r.whatsapp || "-"}`,
    `Para quando: ${r.when}`,
    `Como conheceu: ${r.source}`,
    `Idioma do site: ${r.locale}`,
    "",
    r.message,
  ].join("\n");
}

/** Envia pelo Resend (API HTTP, sem SDK). Usado quando RESEND_API_KEY está definida. */
class ResendMailer implements Mailer {
  constructor(
    private apiKey: string,
    private to: string,
    private from: string,
  ) {}

  async sendQuoteRequest(r: QuoteRequest) {
    const text = toText(r);
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${this.apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: this.from,
        to: [this.to],
        reply_to: r.email,
        subject: `Pedido de orçamento: ${r.name}${r.company ? ` (${r.company})` : ""}`,
        text,
        html: `<pre style="font-family:system-ui,sans-serif;white-space:pre-wrap">${escapeHtml(text)}</pre>`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      throw new Error(`Resend respondeu ${res.status}: ${await res.text().catch(() => "")}`);
    }
  }
}

/** Sem chave do Resend: só registra no log do servidor. */
class LogMailer implements Mailer {
  async sendQuoteRequest(r: QuoteRequest) {
    console.info("[contato] Novo pedido de orçamento (RESEND_API_KEY não definida, e-mail não enviado):\n" + toText(r));
  }
}

export function getMailer(): Mailer {
  const apiKey = process.env.RESEND_API_KEY;
  if (apiKey) {
    const to = process.env.CONTACT_TO_EMAIL;
    const from = process.env.CONTACT_FROM_EMAIL;
    if (!to || !from) throw new Error("Defina CONTACT_TO_EMAIL e CONTACT_FROM_EMAIL para enviar com o Resend.");
    return new ResendMailer(apiKey, to, from);
  }
  return new LogMailer();
}
