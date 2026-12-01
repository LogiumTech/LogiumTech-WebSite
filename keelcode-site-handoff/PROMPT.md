# Prompt para o Claude Code

> **Como usar:** crie uma pasta vazia para o projeto e copie para dentro dela a pasta inteira `keelcode-site-handoff/` (ela tem `docs/`, `logo/` e `referencias/`). Abra o Claude Code nessa pasta e cole o texto abaixo, da linha "---" até o fim.

---

Você vai construir o site institucional da **Keelcode Tech**, uma software house de São Paulo que faz sites, landing pages e sistemas web sob medida para pequenos negócios no Brasil e empresas no exterior. O design já está **aprovado e fechado**. Seu trabalho é implementá-lo com fidelidade: mesma estrutura, mesmos textos, mesmas cores, mesma tipografia e mesmos espaçamentos. Não redesenhe, não "melhore" a copy e não adicione seções.

## Material de referência (leia tudo antes de escrever código)
Tudo está em `keelcode-site-handoff/`:
1. `docs/ESTRUTURA.md`: stack, rotas PT/EN, estrutura de pastas, especificação de cada componente, tabela de ícones e as **regras de conteúdo que não podem mudar**.
2. `docs/DESIGN.md`: design system (tokens de cor claro/escuro, tipografia, espaçamento, grids, raios, sombras e componentes).
3. `docs/tokens.css`: tokens prontos para o `app/globals.css` (Tailwind v4 + tema escuro por classe).
4. `docs/CONTEUDO.md`: **todo o texto de todas as 9 páginas**, na ordem, com rotas, botões, campos e placeholders. É a fonte da verdade da copy.
5. `docs/CHECKLIST.md`: critérios de aceite. O trabalho só termina quando todos estiverem cumpridos.
6. `referencias/imagens/`: 36 imagens de página inteira, com as 9 páginas × desktop/mobile × claro/escuro. Nome: `NN-pagina--{desktop|mobile}-{claro|escuro}.jpg`. **Abra e olhe as imagens de cada página antes de implementá-la.**
7. `referencias/html/`: as mesmas páginas em HTML estático (abra o `index.html`). Use para conferir medidas, cores e estrutura no DevTools. São referência e **não** devem ser copiadas como código.
8. `logo/`: SVGs do logo (símbolo e completo, para fundo claro e escuro, com o wordmark já em curvas), favicons, ícones de app e a imagem OG em `logo/png/`.

## Stack obrigatória
Next.js 15 (App Router) + TypeScript strict + Tailwind CSS v4 + next-intl (PT padrão sem prefixo, EN em `/en`, rotas traduzidas) + next-themes (claro/escuro, padrão = sistema) + next/font/google (Space Grotesk, Inter, JetBrains Mono) + lucide-react + zod com Server Action no formulário. Gerenciador: npm. Deploy alvo: Vercel.

## Como trabalhar
1. Leia os 5 documentos e veja as imagens. Depois me mostre um **plano curto** com a ordem de implementação e qualquer dúvida real antes de começar.
2. Implemente em etapas, rodando `npm run build` ao fim de cada uma:
   - **a.** Setup: projeto, Tailwind v4 com `tokens.css`, fontes, next-themes, next-intl com as rotas e `pathnames`.
   - **b.** Layout global: Header (dropdown de Serviços, menu mobile, botão de tema, seletor de idioma), Footer e SkipLink.
   - **c.** Componentes de UI e visuais: Logo, DashboardMockup, wireframes, Card, Steps, Checklist, Faq, CtaBand, PageHero, Breadcrumb, ComparisonTable.
   - **d.** As 9 páginas em PT, com o conteúdo em `content/*.ts` + `messages/pt.json`. As 3 páginas de serviço saem de um único template.
   - **e.** Formulário de contato: Server Action, zod, honeypot, estados e `lib/mailer.ts` com Resend opcional.
   - **f.** Versão EN completa (`messages/en.json`), traduzindo o `CONTEUDO.md` com o glossário que está no fim dele.
   - **g.** SEO: metadata por página, hreflang, sitemap, robots, OG, favicons, manifest e JSON-LD Organization.
3. **Verificação visual:** com o Playwright, tire screenshots de página inteira de cada rota em 390px e 1440px, nos temas claro e escuro, e compare lado a lado com `referencias/imagens/`. Corrija as diferenças de layout, espaçamento, cor e tipografia até bater.
4. Confira a ausência de rolagem horizontal em 360–1440px e a navegação só por teclado, e rode o Lighthouse mobile.
5. No fim, percorra o `docs/CHECKLIST.md` item por item e me entregue um resumo do que foi feito, do que ficou como placeholder e de como rodar o projeto.

## Regras que não podem ser quebradas
- O texto é **exatamente** o do `CONTEUDO.md`. Placeholders entre [colchetes] continuam visíveis.
- Os projetos GAUSS Capacity Planning, Gauss Academy e o site da Nexus Advanced Analytics aparecem **só como experiência do fundador na Nexus**, nunca como cases ou clientes da Keelcode.
- Não invente números, depoimentos, logos de clientes nem preços.
- Nos componentes, use só os tokens de cor do tema, nunca hex soltos (exceção: primary #1E6FD9 / hover #185DB8 e rodapé #071A33).
- Sem gradientes, glassmorphism ou emoji. Ícones só do lucide-react, com traço 1.8.
- Contraste mínimo de 4.5:1 nos dois temas. Foco visível. Alvos de toque com pelo menos 44px.
- Se alguma coisa nas referências parecer contraditória, me pergunte antes de decidir.
