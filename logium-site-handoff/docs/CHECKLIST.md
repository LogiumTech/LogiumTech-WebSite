# CHECKLIST.md — Critérios de aceite

O site só está pronto quando todos os itens abaixo estiverem marcados.

## Fidelidade ao design
- [ ] Cada página bate com `referencias/imagens/NN-pagina--{desktop|mobile}-{claro|escuro}.jpg`: mesma ordem de seções, textos, hierarquia, espaçamentos, cores e tipografia.
- [ ] Todo texto está igual ao `docs/CONTEUDO.md`, sem "melhorias" de copy.
- [ ] Fontes Space Grotesk / Inter / JetBrains Mono carregadas via `next/font`, sem fallback visível.
- [ ] Logo, favicons e imagem OG vindos de `logo/`.
- [ ] Nenhum hex solto nos componentes: só tokens (`bg-bg`, `text-heading`, `border-line` etc.), exceto o primary e o rodapé, que são fixos.

## Tema
- [ ] Na primeira visita, o tema segue o sistema do visitante.
- [ ] O botão sol/lua alterna o tema e a escolha continua valendo depois de recarregar e ao trocar de página.
- [ ] O tema não pisca ao carregar e não há erro de hidratação.
- [ ] Todo texto tem contraste de pelo menos 4.5:1 (3:1 para ≥ 24px) **nos dois temas**.

## Idiomas
- [ ] Todas as rotas PT e EN da tabela em `ESTRUTURA.md` funcionam.
- [ ] O seletor PT | EN leva para a página equivalente no outro idioma.
- [ ] `hreflang`, `<html lang>` e os metadados estão corretos em cada idioma.
- [ ] O EN segue o glossário do `CONTEUDO.md`.

## Responsivo
- [ ] Nenhuma rolagem horizontal em 360, 375, 390, 768, 1024, 1280 e 1440px.
- [ ] Abaixo de 1024px, o header usa o menu mobile, as grades viram 1 coluna e a sidebar do mockup some.
- [ ] A tabela comparativa rola dentro do próprio container no mobile.

## Acessibilidade
- [ ] É possível navegar no site inteiro só com o teclado: skip link, dropdown de serviços, menu mobile (foco preso dentro do painel, Esc fecha), FAQ, formulário e botão de tema.
- [ ] O anel de foco aparece em todos os elementos interativos nos dois temas.
- [ ] Área de toque de pelo menos 44×44 em todos os controles.
- [ ] Os ícones decorativos têm `aria-hidden`; os botões só com ícone têm `aria-label`; os placeholders de imagem têm `role="img"` + `aria-label`.
- [ ] Os headings seguem uma hierarquia correta (um H1 por página).
- [ ] O formulário tem labels visíveis, erros anunciados (`aria-describedby` / `aria-live`) e estados de envio, sucesso e erro.

## Qualidade
- [ ] `npm run build` passa sem erros nem warnings de TypeScript ou ESLint.
- [ ] Lighthouse (mobile) ≥ 95 em Performance, Accessibility, Best Practices e SEO.
- [ ] Imagens com `next/image` quando existirem prints reais.
- [ ] `.env.example` documentado. O site funciona sem `RESEND_API_KEY` (o envio só é registrado no log).
- [ ] O README do projeto explica como rodar, onde editar textos, prazos e placeholders, e como fazer deploy na Vercel.

## Placeholders a preencher depois (manter visíveis entre colchetes)
- [contato@seudominio.com], [WhatsApp com DDD], [LinkedIn], [horário de atendimento]
- [Print do GAUSS Capacity Planning], [Print da Gauss Academy], [Print do site da Nexus], [Print principal do GAUSS Capacity Planning]
- Case GCP: parágrafo de contexto e parágrafo de aprendizados
- Domínio final (para sitemap, canonical e OG)
