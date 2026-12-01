# DESIGN.md — Keelcode Tech

Estilo clean e corporativo, com sotaque técnico. Base: o logo "K de código" (barra + "<").
O site tem **tema claro e escuro**, e o visitante alterna entre eles pelo botão de sol/lua no cabeçalho.
As referências de tom são Linear, Vercel e Stripe: só a sensação, nada copiado.

> As cores, fontes e medidas abaixo são as do design aprovado. Os valores prontos para colar estão em `docs/tokens.css`.

## Cor: tokens semânticos (claro / escuro)
Nos componentes, use sempre o token e nunca o hex direto.

| Token | Claro | Escuro | Papel |
|---|---|---|---|
| --bg | #FFFFFF | #08162B | Fundo da página, cards, formulário, mockup |
| --surf | #F6F7F9 | #0D1E38 | Seções alternadas, hero das páginas internas, faixa do mockup |
| --band | #0B2545 | #0F2A4F | Faixa de chamada final (CTA) |
| --heading | #0B2545 | #F1F5F9 | Títulos, logo, texto forte, botão secundário |
| --strong | #0B2545 | #CBD5E1 | Blocos sólidos dos esboços (wireframes) |
| --ink | #0F172A | #E2E8F0 | Texto principal |
| --ink2 | #334155 | #CBD5E1 | Labels de formulário e itens de menu |
| --mut | #475569 | #A3B1C6 | Texto secundário (≥ 4.5:1 nos dois temas) |
| --line | #E2E8F0 | #1E3354 | Bordas e divisórias |
| --line2 | #CBD5E1 | #334A6E | Bordas de campos, botão secundário, botão de tema |
| --tint | #E8F0FC | #12305A | Fundo dos ícones (quadrado de 44px) |
| --ph | #E8EDF4 | #12305A | Placeholders de imagem |
| --chip | #EEF2F7 | #12305A | Item ativo do menu lateral do mockup |
| --acct | #1D5DB8 | #6AA8FF | Links, rótulos mono, números de etapa, ícones |
| --ok / --warn | #15803D / #B45309 | #86EFAC / #FCD34D | Status no mockup |
| --shadow | rgba(11,37,69,.12) | rgba(0,0,0,.45) | Sombra dos prints e esboços |
| primary (fixo) | #1E6FD9 | #1E6FD9 | Fundo do botão principal, sempre com texto branco. Hover #185DB8 |
| primary-light (fixo) | #6AA8FF | #6AA8FF | Destaques sobre fundo escuro (faixa CTA, rodapé) |
| rodapé (fixo) | #071A33 | #071A33 | Fundo do rodapé (texto #CBD5E1, títulos #94A3B8, divisória #1E3354) |

Regras:
- No máximo uma cor de destaque (o azul primary).
- Sem gradientes, sem glassmorphism e sem emoji.
- Texto sempre com contraste mínimo de 4.5:1 nos dois temas.
- A faixa CTA (--band) usa texto branco (#FFFFFF), lead #CBD5E1 e botão secundário com borda #334A6E e texto branco.

## Tema
- **Padrão:** segue o sistema do visitante (`prefers-color-scheme`).
- **Botão sol/lua:** grava a escolha (o `next-themes` usa localStorage) e ela vale mais que o padrão do sistema.
- **Sem flash:** a classe do tema é aplicada antes do primeiro paint (`next-themes` com `attribute="class"`).
- **Formulários:** `color-scheme: dark` no tema escuro.

## Tipografia (via `next/font/google`)
- Títulos: **Space Grotesk** 700 (H1, H2, H3) e 600 em casos pontuais.
- Texto: **Inter** 400/500/600.
- Rótulos técnicos (eyebrows, números, chips, legendas): **JetBrains Mono** 500.

| Uso | Desktop | Mobile | Detalhes |
|---|---|---|---|
| H1 da Início | 64px | 38px | line-height 1.02, tracking -0.04em, max-width 960px |
| H1 das internas | 54px | 34px | line-height 1.04, tracking -0.035em, max-width 820px |
| H2 de seção | 42px | 30px | line-height 1.1, tracking -0.025em |
| H3 de card | 22px | 22px | tracking -0.015em (20 ou 19px em grades de 3 e 4 colunas) |
| Lead | 19px | 17px | line-height 1.6, cor --mut, max-width 620–640px |
| Corpo | 16–17px | 16–17px | line-height 1.6–1.65, cor --mut |
| Pequeno | 14px | 14px | |
| Rótulo mono | 13px | 13px | cor --acct |
| Número de etapa | 48px | 36px | Space Grotesk 700, cor --acct |

## Espaçamento e grid
- Escala de 4px: 4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 56, 64, 80, 104.
- Container: até 1200px, margem lateral de 24px (20px no mobile).
- Seção: 104px de respiro vertical no desktop e 64px no mobile.
- Hero das internas: 80px em cima e 96px embaixo no desktop; 40px e 56px no mobile.
- Breakpoint principal em **1024px**: abaixo dele, todas as grades viram 1 coluna e o header vira o mobile. As grades de checklist usam `auto-fit minmax(240px, 1fr)`.
- Grades usadas:
  - **split:** 5fr / 7fr (imagem + texto)
  - **splitR:** 7fr / 5fr (formulário + lateral)
  - **side:** 360px / 1fr (título à esquerda, conteúdo à direita)
  - **cols3 / cols4**
  - **rodapé:** 2fr + 3 × 1fr

## Forma e profundidade
- Raio: 6px (chips), 10px (botões, campos, tile de ícone), 14px (cards, painéis, mockup, imagens), 999px (seletor de idioma).
- Bordas de 1px em --line. Divisórias de seção com `border-top: 1px solid var(--line)`.
- Sombra só no mockup e nos esboços: `0 24px 60px var(--shadow)` no mockup e `0 16px 40px var(--shadow)` nos esboços.

## Componentes
- **Botão principal:** fundo primary e texto branco 16px/600, com 48px de altura, padding 0 24px e raio 10. Hover #185DB8.
- **Botão secundário:** transparente, com borda 1px --line2, texto --heading e o mesmo tamanho. Hover: borda primary.
- **Link com seta:** 15px/600 na cor --acct, com o ícone ArrowRight de 16px e altura mínima de 44px.
- **Foco:** `outline: 3px solid #1E6FD9; outline-offset: 2px`. No escuro, a cor muda para #6AA8FF.
- **Botão de tema:** 44×44, borda --line2 e raio 10, com o ícone Moon (claro) ou Sun (escuro) de 19px.
- **Seletor de idioma:** pílula com borda --line2 e padding 3px. O idioma ativo tem fundo --heading e texto --bg; o inativo, texto --mut.
- **Card:** fundo --bg, borda --line, raio 14 e padding 32px (28px nos cards menores), com 14–16px entre os itens.
- **Tile de ícone:** 44×44, raio 10, fundo --tint e ícone de 22px em --acct (primary no claro).
- **Checklist:** marcador de 24×24, raio 6, fundo --tint e ícone Check de 16px com traço 2.2.
- **Etapas:** lista ordenada, cada item em grid 72px / 1fr, com borda superior --line. Número grande + H3 + texto.
- **Chips de tecnologia:** mono 13px, fundo --surf, borda --line, raio 6 e padding 6px 10px.
- **FAQ:** `<details>`/`<summary>` nativos. Pergunta em Space Grotesk 19px/600, sinal "+" que gira 45° quando abre, resposta 16px em --mut e divisórias --line2.
- **Placeholder de imagem:** fundo --ph, borda --line, raio 14, texto centralizado em --mut.
- **Breadcrumb:** 14px, com ChevronRight de 14px (#94A3B8) entre os itens. O item atual fica em --heading/600 com `aria-current="page"`.

## Imagens e ícones
- Ícones da biblioteca **lucide-react**, com traço 1.8 (tabela em `ESTRUTURA.md`). Sem emoji.
- Visual principal: o **mockup do painel de barbearia** (componente `DashboardMockup`), sempre com a legenda "// Exemplo: …".
- Nada de ilustrações abstratas, blobs ou fotos de banco de imagens.
