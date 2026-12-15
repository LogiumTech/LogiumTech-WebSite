# Logium Tech: site institucional

Next.js 15 (App Router) + TypeScript strict + Tailwind CSS v4 + next-intl (PT/EN) + next-themes + zod.
O design aprovado e o material de referência estão em `logium-site-handoff/`.

## Como rodar

```bash
npm install
cp .env.example .env.local   # opcional em desenvolvimento
npm run dev                  # http://localhost:3000
```

Build de produção:

```bash
npm run build
npm start
```

Requisitos: Node 20 ou mais novo.

## Variáveis de ambiente (`.env.example`)

| Variável | Para que serve |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Domínio final, sem barra no fim. Usado em canonical, hreflang, sitemap, robots, Open Graph e JSON-LD. Na Vercel, sem essa variável, o site usa o domínio de produção do projeto. |
| `RESEND_API_KEY` | Opcional. Com a chave, o formulário de contato envia e-mail pelo Resend. Sem ela, o pedido só é registrado no log do servidor e o visitante vê a mensagem de sucesso. |
| `CONTACT_TO_EMAIL` | Quem recebe os pedidos (obrigatório se houver `RESEND_API_KEY`). |
| `CONTACT_FROM_EMAIL` | Remetente verificado no Resend (obrigatório se houver `RESEND_API_KEY`). |

## Onde editar

| O quê | Onde |
|---|---|
| Textos das páginas (PT e EN) | `messages/pt.json` e `messages/en.json` |
| Prazos e compromissos (1 dia útil, 3 dias úteis, 1 a 2 semanas, 2 a 4 semanas, 30 dias) | `content/terms.ts` (as mensagens usam `{resp}`, `{prop}`, `{lpTime}`, `{siteTime}` e `{adj}`) |
| E-mail, WhatsApp, LinkedIn e horário de atendimento | `content/contact.ts` (preencha `label` e `href`) |
| Serviços (ícone, rota, visual, tecnologias) | `content/services.ts` |
| Projetos (links e prints) | `content/projects.ts` |
| Chips de tecnologia da Início e de Projetos | `content/stack.ts` |
| Rotas PT/EN | `i18n/routing.ts` (`pathnames`) |
| Cores, fontes e raios | `app/globals.css` (tokens do tema claro e escuro) |
| Logo, favicons, ícones e imagem OG | Gere de novo com `python scripts/logo/generate.py` e `node scripts/logo/render.mjs` (saída em `logium-site-handoff/logo/` e `public/`) |

### Placeholders que continuam visíveis entre [colchetes]

- `[contato@seudominio.com]`, `[WhatsApp com DDD]`, `[LinkedIn]`, `[horário de atendimento]` → `content/contact.ts`
- `[Print do GAUSS Capacity Planning]`, `[Print da Gauss Academy]`, `[Print do site da Nexus]` → coloque as imagens em `public/projetos/` e preencha `image` em `content/projects.ts` (passam a usar `next/image`)
- `[Print principal do GAUSS Capacity Planning]` → `case.image` em `messages/*.json` e o `ImagePlaceholder` em `app/[locale]/projetos/[slug]/page.tsx`
- Parágrafos de contexto e de aprendizados do case GCP → `case.context.text` e `case.learn.text` em `messages/*.json`
- Domínio final → `NEXT_PUBLIC_SITE_URL`

## Estrutura

```
app/[locale]/            páginas (Início, servicos, servicos/[slug], projetos, projetos/[slug], sobre, contato)
app/[locale]/contato/    actions.ts (Server Action) e schema.ts (zod)
app/sitemap.ts robots.ts manifest.ts
components/layout/       Header, ServicesDropdown, MobileMenu, ThemeToggle, LocaleSwitch, Footer, SkipLink
components/ui/           Button, ArrowLink, Eyebrow, SectionHeading, Section, Card, IconTile, Checklist, Steps,
                         Faq, Chips, ImagePlaceholder, Breadcrumb, PageHero, CtaBand
components/brand/        Logo (símbolo "Órbita" + wordmark em curvas), logo-paths.ts (gerado)
components/visuals/      DashboardMockup, WireframeLanding, WireframeSite
components/sections/     ServicesGrid, ProjectRows, CommitmentsGrid, ComparisonTable, ContactForm
content/                 dados tipados (serviços, projetos, prazos, contato, stack)
lib/                     i18n (injeta os prazos), mailer (Resend opcional), site (URLs e metadata)
messages/                pt.json e en.json
scripts/                 verificação visual e de acessibilidade (ver abaixo)
```

As 3 páginas de serviço saem de um único template (`app/[locale]/servicos/[slug]/page.tsx`).

## Verificação

Com o site rodando em `http://localhost:3100` (`npm run build && npx next start -p 3100`):

```bash
node scripts/screenshots.mjs                 # screenshots 390/1440, claro/escuro → screenshots/
python scripts/heights.py                    # altura de cada página x referência
python scripts/compare.py 01-inicio--desktop-claro   # referência e site lado a lado
node scripts/sections.mjs Home / 1440        # altura de cada seção x HTML de referência
node scripts/checks.mjs                      # rolagem lateral, tema, idiomas, teclado, alvos de toque, formulário
node scripts/a11y.mjs                        # axe WCAG 2.1 AA (inclui contraste) nos dois temas
node scripts/copy-check.mjs                  # textos do CONTEUDO.md presentes nas páginas
node scripts/motion-check.mjs                # com movimento reduzido e sem JS, nada fica escondido
node scripts/record-home.mjs claro 1440      # vídeo (WebM) da Início rolando → screenshots/video/
```

Os scripts usam o Playwright (`npx playwright install chromium` na primeira vez).

## Deploy na Vercel

1. Suba o repositório para o GitHub (ou GitLab/Bitbucket).
2. Na Vercel, clique em **Add New → Project** e importe o repositório. O framework (Next.js) é detectado sozinho, sem configuração extra.
3. Em **Settings → Environment Variables**, defina `NEXT_PUBLIC_SITE_URL` com o domínio final e, se quiser enviar e-mails, `RESEND_API_KEY`, `CONTACT_TO_EMAIL` e `CONTACT_FROM_EMAIL`.
4. Em **Settings → Domains**, conecte o domínio. Depois, faça um novo deploy para o sitemap e o canonical usarem a URL certa.
