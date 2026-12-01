import Link from "next/link";

// 404 de caminhos fora das rotas localizadas (ex.: um arquivo inexistente).
export default function GlobalNotFound() {
  return (
    <html lang="pt-BR">
      <body style={{ fontFamily: "system-ui, sans-serif", padding: 40, color: "#0F172A" }}>
        <h1>404</h1>
        <p>
          <Link href="/" style={{ color: "#1D5DB8" }}>
            Keelcode Tech
          </Link>
        </p>
      </body>
    </html>
  );
}
