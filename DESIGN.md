# DESIGN.md — identidade visual da CORE 3

> **Identidade em revisão: preto, branco e azul; tom de azul ainda não decidido.**
>
> Tudo abaixo descreve o que **está no código hoje** (`site/index.html`, incluindo o template da Home em `<template id="tpl-home">`), medido em 02/12/2026.
> São **decisões de marca**: nenhuma skill, agente ou revisão automática troca cor, fonte, raio ou animação **sem pedido explícito** dos sócios.

## Cores (contagem de ocorrências no template + index.html)
| Papel | Valor | Uso |
|---|---|---|
| Fundo escuro | `#000000` (63×), `#03070C`, `#05090E`, `#0D1218`, `#080B10` | hero, operação, diagnóstico, rodapé, campos |
| Texto / fundo claro | `#FFFFFF` (169×) | texto em seções escuras; fundo das seções Soluções, Segmentos, Dúvidas |
| **Azul ciano (destaque)** | `#22D3EE` (85×) | foco, seleção, barra de progresso, opções escolhidas, botões da CLARA |
| Ciano claro | `#67E8F9`, `#A5F3FC` | texto do selo, hover do botão principal, gradientes |
| Ciano escuro | `#0E7490` (32×) | destaque sobre fundo branco (contraste) |
| Azul céu | `#0EA5E9` (12×) | fim de gradiente `#A5F3FC → #22D3EE → #0EA5E9` nos mockups |
| Texto sobre ciano | `#02131A` | botões/opções preenchidos de ciano |
| Cinzas | `#D1D1D1` (58×), `#6B6B6B` (33×), `#9A9A9A`, `#C7D0DA`, `#B4BCC6`, `#8FA3B5`, `#1A1A1A` | texto secundário, bordas, legendas |
| Brilhos | `rgba(34,211,238,0.06–0.6)` | halos, bordas ativas, sombras |

Hover de botão branco → fundo `#22D3EE` + texto `#02131A` (regra global em `index.html`). Seleção de texto: `#22D3EE`.

## Tipografia
- **Orbitron** 500–900 (Google Fonts): títulos `h1`/`h2`, marca "CORE 3", números. H1 do hero 800, com gradiente metálico.
- **Inter** 400–700: todo o resto. Peso mais usado 600; tamanhos mais usados 12–15 px.
- Carregadas via `fonts.googleapis.com` com `display=swap` e `preconnect`.

## Formas
- **Selo em pílula** (eyebrow acima dos títulos): `border-radius:999px`, fundo `rgba(34,211,238,0.10–0.12)`, borda `rgba(34,211,238,0.35)` ou `rgba(103,232,249,0.4)`, texto `#67E8F9` 800 maiúsculo com `letter-spacing:0.07em`, ponto ciano de 7–8 px com brilho. Em fundo branco a versão usa `#0E7490`.
- Raios: `999px` (botões, pílulas, 64×), `50%` (avatares/ícones redondos), `10–16px` (campos, cards), `20–24px` (painéis grandes, CLARA), `2px` (barras).
- Botões: primário branco (ou gradiente metálico no hero) com texto preto; secundário transparente com borda branca/ciano; ação da CLARA em ciano.

## Animação
- **GSAP + ScrollTrigger** (vendorizados em `site/assets/vendor/`):
  - Problemas e Soluções: rolagem horizontal "travada" (pin + snap) a partir de 1180 px de largura e 600 px de altura; abaixo disso, carrossel com `scroll-snap`.
  - `[data-rv]`: entrada em lote (`ScrollTrigger.batch`, `expo.out`, 0,95 s).
  - Hero: parallax com `scrub` (texto e mockup sobem e esmaecem).
  - Segmentos e opções da CLARA: entrada em cascata curta.
- **CSS**: reveals `[data-c3r]` via IntersectionObserver (0,6 s, `cubic-bezier(.23,1,.32,1)`); keyframes `c3*` (float, glow, drift, sweep, blink, pop, bar…); mensagens da CLARA com `c3msg` e "digitando…".
- Hero pausa as animações fora da tela (`#inicio[data-paused]`).
- **Reduced motion**: `@media (prefers-reduced-motion: reduce)` zera transições/animações CSS, e o JS lê `matchMedia` para pular GSAP, pin, contagem e digitação.

## Imagens e ícones
- Ícones Lucide em SVG (`assets/icons/`), recoloridos por `filter: invert(1)`; versões ciano prontas em `icons/cy/` e `icons/cyd/`.
- Personagem **CLARA** em PNG (`clara.png`, no diagnóstico). `max.png` e `core.png` (MAX e CORE) estão guardados, mas **não aparecem no site hoje**; voltar com eles é decisão pendente dos sócios.
- Fundo do hero em WebP: só `hero-horizon.webp` é usado. `hero-mobile.webp` e `hero-ribbons.webp` não são referenciados e ficam em espera, aguardando o design.
