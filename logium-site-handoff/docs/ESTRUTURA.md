# ESTRUTURA.md — Arquitetura do site Logium Tech

## Stack
- **Next.js 15** (App Router, React Server Components) + **TypeScript** (strict).
- **Tailwind CSS v4**, com os tokens de `docs/tokens.css` colados em `app/globals.css`.
- **next-intl** para PT (padrão) e EN, com rotas traduzidas.
- **next-themes** para o tema claro/escuro (`attribute="class"`, `defaultTheme="system"`, `enableSystem`, `disableTransitionOnChange`).
- **next/font/google** para Space Grotesk (500/600/700), Inter (400/500/600) e JetBrains Mono (500), expostas como `--font-space-grotesk`, `--font-inter` e `--font-jetbrains-mono`.
- **lucide-react** para ícones (traço 1.8).
- **zod** + **Server Action** no formulário de contato. O envio de e-mail fica atrás de uma interface (`lib/mailer.ts`): implemente com **Resend** quando `RESEND_API_KEY` existir; sem a chave, só registre no log do servidor e responda sucesso. Variáveis em `.env.example`.

## Rotas

Português é o idioma padrão e fica sem prefixo. Inglês usa `/en`.

| Página | PT | EN |
|---|---|---|
| Início | `/` | `/en` |
| Serviços | `/servicos` | `/en/services` |
| Landing pages | `/servicos/landing-pages` | `/en/services/landing-pages` |
| Sites institucionais | `/servicos/sites-institucionais` | `/en/services/business-websites` |
| Sistemas sob medida | `/servicos/sistemas-sob-medida` | `/en/services/custom-systems` |
| Projetos | `/projetos` | `/en/work` |
| Case GAUSS Capacity Planning | `/projetos/gauss-capacity-planning` | `/en/work/gauss-capacity-planning` |
| Sobre | `/sobre` | `/en/about` |
| Contato / Orçamento | `/contato` | `/en/contact` |

- Configuração do next-intl: `localePrefix: 'as-needed'` e o objeto `pathnames` com o mapa acima.
- O seletor PT | EN leva para a página equivalente no outro idioma, sem voltar para a home.
- Gere `hreflang` (pt-BR, en, x-default), `sitemap.xml` e `robots.txt`.

## Estrutura de pastas sugerida
```
app/
  [locale]/
    layout.tsx            # fontes, ThemeProvider, NextIntlClientProvider, Header, Footer
    page.tsx              # Início
    servicos/page.tsx
    servicos/[slug]/page.tsx   # as 3 páginas de serviço, geradas a partir de content/services.ts
    projetos/page.tsx
    projetos/[slug]/page.tsx   # case GCP
    sobre/page.tsx
    contato/page.tsx
    contato/actions.ts         # server action + zod
  globals.css
  sitemap.ts  robots.ts  opengraph-image (ou /public/og-image.png)
components/
  layout/Header.tsx  MobileMenu.tsx  ServicesDropdown.tsx  ThemeToggle.tsx  LocaleSwitch.tsx  Footer.tsx  SkipLink.tsx
  ui/Button.tsx  ArrowLink.tsx  Eyebrow.tsx  SectionHeading.tsx  Section.tsx  Card.tsx  IconTile.tsx  Checklist.tsx
     Steps.tsx  Faq.tsx  Chips.tsx  ImagePlaceholder.tsx  Breadcrumb.tsx  CtaBand.tsx  PageHero.tsx
  brand/Logo.tsx  logo-paths.ts
  visuals/DashboardMockup.tsx  WireframeLanding.tsx  WireframeSite.tsx
  sections/ServicesGrid.tsx  ProjectRows.tsx  CommitmentsGrid.tsx  ComparisonTable.tsx  ContactForm.tsx
content/              # dados tipados: services.ts, projects.ts, process.ts, commitments.ts, faq.ts
messages/pt.json  messages/en.json
public/  favicon.ico, favicon.svg, apple-touch-icon.png, icon-192.png, icon-512.png, icon-maskable-512.png, og-image.png, logo/*.svg
```

## Componentes: especificação

### Header
- Altura de cerca de 72px, fundo --bg e borda inferior --line. Container de 1200px com padding 14px 24px.
- **≥1024px:** logo à esquerda; no centro, a nav com gap de 32px e texto 15px/500 em --ink2; à direita, o botão de tema, o seletor de idioma e o botão "Pedir orçamento" (44px de altura).
- O item "Serviços" tem um ChevronDown de 16px e abre um dropdown acessível com os 3 serviços (por teclado: Enter/Espaço abre, Esc fecha, setas navegam).
- **<1024px:** logo + botão de tema + botão "Menu" (44×44, ícone Menu). O menu abre um painel em tela cheia ou drawer com os links, os serviços, o idioma e "Pedir orçamento". Prenda o foco dentro do painel, feche com Esc e use `aria-expanded` no botão.
- O conteúdo quebra linha (`flex-wrap`) para nunca gerar rolagem lateral.

### Logo ("Órbita")
Um L com uma órbita aberta e um elétron, referência ao "-ium" de elemento químico. Não redesenhe: use os SVGs abaixo (viewBox 0 0 64 64).
- **Símbolo completo** (de 40px para cima):
  - Órbita: `<path d="M4 36 C4 16 28 2 48 9">`, stroke ACENTO, largura 3, pontas arredondadas.
  - L: `<path d="M24 20 V48 H44">`, stroke BARRA, largura 9, pontas e cantos arredondados.
  - Elétron: `<circle cx="54" cy="12" r="5.5">`, fill ACENTO.
- **Símbolo simplificado** (32px ou menos: favicon, ícone de app, avatar): `<path d="M18 10 V48 H42">` (largura 10, BARRA) + `<circle cx="47" cy="16" r="8">` (ACENTO).
- **Cores:** fundo claro → BARRA #0B1F22 e ACENTO #0F766E; fundo escuro (#071416, rodapé) → #F1F5F9 e #2DD4BF; verde-petróleo (#0F766E) → branco e branco. No site, BARRA = --heading e ACENTO = --acct.
- **Logo completo:** símbolo + wordmark, alinhados pelo centro visual do símbolo, com 16px entre eles na escala de um símbolo de 60px. "Logium" em Space Grotesk 700, 34px, tracking -0.02em, cor BARRA; "TECH" em Inter 600, 11px, tracking 0.34em, cor ACENTO, 5px abaixo de "Logium".
- **No site:** header com o logo completo de 40px no desktop e 32px no mobile (símbolo simplificado); rodapé com a versão escura de 40px. Componente `components/brand/Logo.tsx`, com os contornos do wordmark em `logo-paths.ts`.
- Arquivos prontos em `logo/` (SVG) e `logo/png/` (ícones, favicons e OG), gerados por `scripts/logo/generate.py` e `scripts/logo/render.mjs`.

### PageHero (páginas internas)
- Fundo --surf e borda inferior --line.
- Ordem: Breadcrumb → Eyebrow → H1 (54/34) → Lead → botões.
- Opcionalmente, um visual à direita (esboço) com `flex 1 1 380px`, alinhado à base.

### Hero da Início
- Fundo --bg. Eyebrow + H1 de 64px em largura total (max 960px).
- Abaixo, uma linha com lead à esquerda (max 620px) e, à direita, os botões + "Resposta em até 1 dia útil." (14px, --mut).
- Logo depois, uma faixa --surf (com bordas --line em cima e embaixo, padding 56px) contendo o `DashboardMockup`.

### DashboardMockup (visual principal; aparece na Início e em Sistemas)
- Painel com fundo --bg, borda --line, raio 14, altura mínima de 380px e sombra `0 24px 60px var(--shadow)`. Tem `role="img"` e `aria-label` igual à legenda.
- **Sidebar** (só ≥1024px): 184px de largura, fundo --surf e borda direita.
  - Título "Barbearia · Painel" (12px/600, --mut).
  - Itens com ícone de 16px: Agenda (ativo, fundo --chip, texto --ink), Clientes, Serviços, Financeiro.
- **Conteúdo:**
  - Topo: "Agenda de hoje" (Space Grotesk 17px/600) e o selo "Novo horário" (fundo primary, texto branco 12px, raio 8).
  - 4 linhas em grid `56px 1fr auto`, cada uma com horário em mono 13px, serviço (14px/600) + profissional (12px --mut) e status (12px/600, --ok ou --warn):
    - 09:00 · Corte + barba · Profissional A · Confirmado
    - 10:30 · Corte · Profissional B · Confirmado
    - 11:15 · Barba · Profissional A · Aguardando
    - 14:00 · Corte infantil · Profissional C · Confirmado
  - Card "Custos do mês" com 3 barras de 8px:
    - Aluguel: 62%, primary
    - Produtos: 34%, #2DD4BF
    - Comissões: 46%, --mut
- Legenda abaixo do painel em mono 13px --mut: "// Exemplo: sistema de gestão para barbearia".
- Versão EN: Barbershop · Dashboard / Schedule, Clients, Services, Finance / Today's schedule / New booking / Haircut + beard, Haircut, Beard, Kids haircut / Barber A·B·C / Confirmed, Pending / Costs this month: Rent, Products, Commissions.

### Esboços (wireframes) das páginas de serviço
- Decorativos (`aria-hidden`), com fundo --bg, borda --line, raio 14, padding 24 e sombra `0 16px 40px var(--shadow)`.
- **Landing pages:** barras empilhadas com 10px de altura e raio 5:
  - 30% em --line
  - 85% e 62% em --strong, com 20px de altura
  - 70% em --line
  - Duas "pílulas" de 36px: 120px em primary e 100px em --line2
- **Sites:** linha de nav (bloco de 70×14 em --strong + três de 32×8 em --line), um bloco de 96px em --strong e uma grade de 3 células de 64px (fundo --surf, borda --line).
- Confira o desenho exato nas imagens `03-…` e `04-…`.

### Demais componentes
- **ServicesGrid:** 3 cards clicáveis (o link é o card inteiro).
  - Conteúdo: tile de ícone, H3, texto que ocupa o espaço livre e um rodapé do card com borda superior.
  - No rodapé: o prazo (14px --mut) à esquerda e "Saiba mais →" (15px/600 primary, sem quebra de linha) à direita.
- **Steps:** `<ol>`, cada `<li>` em grid 72px / 1fr com borda superior --line e padding de 28px, mais uma borda inferior na lista.
- **ProjectRows:** cada projeto é um `<article>` em grid split (5fr/7fr) com gap de 40px.
  - À esquerda, o placeholder de imagem com 260px de altura.
  - À direita: tag mono, H3 de 28px, texto e link com seta.
  - Separação entre projetos com borda superior --line.
- **CommitmentsGrid / Valores:** 4 colunas com gap de 40px, cada uma com tile de ícone + H3 de 20px + texto.
- **ComparisonTable:**
  - `<table>` com `min-width` de 720px dentro de um container com `overflow-x:auto`, borda --line e raio 14.
  - Cabeçalho com borda inferior de 2px em --heading.
  - A primeira coluna é `<th scope="row">` (14px/600, --mut).
- **CtaBand:**
  - Faixa --band com H2 branco e lead #CBD5E1 à esquerda.
  - À direita, "Pedir orçamento" (principal) e "Ver projetos" (secundário claro, com borda #24433F e texto branco).
- **ContactForm:**
  - Grupo "O que você precisa?" com 4 rádios no estilo card (2 colunas, borda --line2, raio 10, padding 16), `accent-color` primary e "Landing page" marcado por padrão.
  - Campos em 2 colunas: Nome*, E-mail*, Empresa (opcional), WhatsApp (opcional) e dois selects.
  - Textarea de 5 linhas. Embaixo, o aviso de privacidade à esquerda e o botão à direita.
  - Validação com zod (nome ≥ 2 caracteres, e-mail válido, mensagem ≥ 10 caracteres) e erros abaixo de cada campo em #B91C1C (claro) / #FCA5A5 (escuro), ligados com `aria-describedby`.
  - Estados: enviando (botão desabilitado com "Enviando…"), sucesso (mensagem "Pedido enviado! Respondemos em até 1 dia útil.") e erro.
  - Inclua um honeypot anti-spam.
- **Footer:**
  - Fundo #061416, padding igual ao das seções e borda superior #16302F.
  - Grid 2fr + 3 × 1fr, que vira 1 coluna no mobile.
  - Títulos das colunas em 13px/600, maiúsculas, tracking 0.06em e #94A3B8. Links em #CBD5E1 com 15px; os placeholders de e-mail podem quebrar a palavra (`overflow-wrap:anywhere`).

## Ícones (lucide-react)

| Uso | Ícone |
|---|---|
| Landing pages | `PanelTop` |
| Sites institucionais | `Globe` |
| Sistemas sob medida | `CodeXml` |
| Seta dos links | `ArrowRight` |
| E-mail | `Mail` |
| WhatsApp | `MessageCircle` |
| Menu mobile | `Menu` |
| Agenda / prazo | `Calendar` |
| Clientes | `User` |
| Serviços (barbearia) | `Scissors` |
| Financeiro | `CircleDollarSign` |
| Checklist | `Check` |
| Valor fechado / Transparência / Missão | `Target` |
| O código é seu | `Shield` |
| Você acompanha tudo / Comunicação / Visão | `Eye` |
| Suporte / Parceria | `Handshake` |
| Prazo / horário | `Clock` |
| Código sólido / O nome / prazo por etapa | `Layers` |
| São Paulo | `MapPin` |
| Breadcrumb | `ChevronRight` |
| Dropdown | `ChevronDown` |
| Tema | `Moon` / `Sun` |

## Conteúdo como dados
- Coloque os serviços, projetos, etapas, compromissos, FAQs e a tabela comparativa em `content/*.ts`, com as chaves de tradução em `messages/*.json`.
- Assim as 3 páginas de serviço saem de **um único template** (`servicos/[slug]`).

## SEO e metadados
- `generateMetadata` por página com título no formato "Página — Logium Tech" e uma description tirada do lead de cada página.
- Open Graph com `public/og-image.png` (1200×630).
- Favicons, `apple-touch-icon` e o manifest com os ícones de `logo/png`.
- JSON-LD `Organization` com nome, URL, logo, área atendida e idiomas.

## Regras de conteúdo que não podem mudar
1. **Os 3 projetos são da Nexus Advanced Analytics, o empregador atual do fundador.** Eles aparecem sempre como *experiência do fundador*, com a frase "Antes da Logium, o fundador desenvolveu estes produtos…", e **nunca** como cases ou clientes da Logium.
2. Não invente números, depoimentos, logos de clientes nem preços. O que não existe fica como placeholder entre [colchetes].
3. A página Sobre fala **da empresa**, não da pessoa do fundador. Não coloque nome, foto nem currículo dele ali.
4. Prazos e compromissos (1 dia útil, 3 dias úteis, 1 a 2 semanas, 2 a 4 semanas, entregas semanais, 30 dias de ajustes) estão no conteúdo. Centralize esses valores em `content/` para facilitar a troca.
