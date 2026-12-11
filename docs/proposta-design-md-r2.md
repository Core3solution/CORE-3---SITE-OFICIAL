# Proposta de atualização do DESIGN.md (redesign R2)

> **Proposta, não aplicada.** O `DESIGN.md` não foi alterado. Só entra depois da aprovação do Gustavo (e dos sócios, por ser decisão de marca).

## Resumo do que muda e por quê
- O `DESIGN.md` descreve o site de 02/12/2026. A R2 (Fases 2 a 7, branch `redesign-r2`) mudou títulos, hero, Problemas, Soluções, Operação, Segmentos e as divisas entre seções. Sem esta atualização, o documento que protege a identidade passa a proteger coisas que não existem mais.
- **Desatualizado, confirmado lendo o código:**
  - Linha 29: o selo em pílula acima dos títulos saiu de todo o site (prancha 09). No lugar ficou um rótulo em texto simples.
  - Linha 24: o h1 do hero não tem mais o gradiente metálico. É branco sólido.
  - Linha 35: o pin agora exige altura >= 700 px, não 600.
  - Linha 37: o parallax do hero continua, mas o "mockup" antigo não existe mais. Agora sobem o texto e o palco do ecossistema, e o palco só a partir de 1180 px.
  - Linha 39: os keyframes c3in, c3pop, c3bar, c3float, c3drift, c3sweep, c3tw e c3blink foram apagados (Fases 5 e 7). Os que existem hoje são outros.
- **Entra:** o que o código entregue faz, com valores lidos em `site/index.html` e `site/app.js`. Isso inclui pontos de quebra, a regra do pin, o fio nas divisas, as abas de Segmentos, a Operação presa por sticky e as superfícies escuras dos cartões novos.
- **Não entra:** o que ainda depende de decisão (lista no fim).
- As contagens de cores foram refeitas em 10/12/2026 sobre `site/index.html` + `site/app.js`. O template agora está no `index.html` e as seções antigas saíram, por isso os números caem.

## Diff proposto

### Cabeçalho
```diff
 # DESIGN.md — identidade visual da CORE 3
 
 > **Identidade em revisão: preto, branco e azul; tom de azul ainda não decidido.**
 >
-> Tudo abaixo descreve o que **está no código hoje** (`site/index.html`, incluindo o template da Home em `<template id="tpl-home">`), medido em 02/12/2026.
+> Tudo abaixo descreve o que **está no código hoje** (`site/index.html`, incluindo o template da Home em `<template id="tpl-home">`, e `site/app.js`), medido em 10/12/2026, depois do redesign R2 (referências em `design/referencias-r2/`).
 > São **decisões de marca**: nenhuma skill, agente ou revisão automática troca cor, fonte, raio ou animação **sem pedido explícito** dos sócios.
```

### Cores
```diff
-## Cores (contagem de ocorrências no template + index.html)
+## Cores (contagem de ocorrências em index.html + app.js)
 | Papel | Valor | Uso |
 |---|---|---|
-| Fundo escuro | `#000000` (63×), `#03070C`, `#05090E`, `#0D1218`, `#080B10` | hero, operação, diagnóstico, rodapé, campos |
-| Texto / fundo claro | `#FFFFFF` (169×) | texto em seções escuras; fundo das seções Soluções, Segmentos, Dúvidas |
-| **Azul ciano (destaque)** | `#22D3EE` (85×) | foco, seleção, barra de progresso, opções escolhidas, botões da CLARA |
+| Fundo escuro | `#000000` (30×), `#03070C`, `#05080A`, `#05090E`, `#0D1218` | hero, Problemas, Operação (`#05080A`), diagnóstico, rodapé, campos |
+| Superfícies escuras (cartões R2) | `#0B0F12`, `#0E1317`, `#10161A`, `#141B20`, `#1A2126`, `#06090B` | cartões de Problemas ("hoje" `#0B0F12`, "como resolvemos" `#0E1317`), painel da Operação, camadas do hero, painel de Segmentos (`#06090B`); `#10161A`–`#1A2126` para cenas e itens internos |
+| Cartão em destaque | `#0E2A33` com borda `#22D3EE` | ficha da Marina no quadro da Operação, célula marcada no quadro do hero |
+| Texto / fundo claro | `#FFFFFF` (103×) | texto em seções escuras; fundo das seções Soluções, Segmentos, Dúvidas |
+| Superfícies claras | `#F4F5F6`, bordas `#E1E4E7` / `#DDE1E4` | telas claras de Segmentos e linhas da lista de abas; cartões de Soluções (ver "não entra": a variante de fundo ainda não foi escolhida) |
+| **Azul ciano (destaque)** | `#22D3EE` (106×) | foco, seleção, linha de progresso das abas, opções escolhidas, botões da CLARA, fio das divisas, setas e numeração |
 | Ciano claro | `#67E8F9`, `#A5F3FC` | texto do selo, hover do botão principal, gradientes |
-| Ciano escuro | `#0E7490` (32×) | destaque sobre fundo branco (contraste) |
-| Azul céu | `#0EA5E9` (12×) | fim de gradiente `#A5F3FC → #22D3EE → #0EA5E9` nos mockups |
+| Ciano escuro | `#0E7490` (22×) | destaque sobre fundo branco (contraste 5,36:1), rótulo de seção no claro, foco em Soluções/Segmentos/FAQ, fim do fio |
+| Azul céu | `#0EA5E9` (1×) | fim de gradiente `#A5F3FC → #22D3EE → #0EA5E9` (avatar da CLARA no hero) |
 | Texto sobre ciano | `#02131A` | botões/opções preenchidos de ciano |
-| Cinzas | `#D1D1D1` (58×), `#6B6B6B` (33×), `#9A9A9A`, `#C7D0DA`, `#B4BCC6`, `#8FA3B5`, `#1A1A1A` | texto secundário, bordas, legendas |
+| Cinzas | `#D1D1D1` (24×), `#6B6B6B` (8×), `#C7D0DA`, `#B4BCC6`, `#8FA3B5`, `#1A1A1A` | texto secundário, bordas, legendas |
+| Cinzas R2 | `#A3AAB1`, `#8B929A`, `#7B828A`, `#C8CDD2`, `#D6DADE`; no claro `#6B7178` (aba não escolhida) e `#0A0A0A` (aba escolhida) | texto secundário dos cartões novos, etapas inativas da Operação, notas "Exemplo ilustrativo" |
 | Brilhos | `rgba(34,211,238,0.06–0.6)` | halos, bordas ativas, sombras |
 
 Hover de botão branco → fundo `#22D3EE` + texto `#02131A` (regra global em `index.html`). Seleção de texto: `#22D3EE`.
+Ciano é acento, não superfície: aba ativa e bolha de resposta não são preenchidas de ciano (revisão da Fase 4).
```

### Tipografia
```diff
 ## Tipografia
-- **Orbitron** 500–900 (Google Fonts): títulos `h1`/`h2`, marca "CORE 3", números. H1 do hero 800, com gradiente metálico.
+- **Orbitron** 500–900 (Google Fonts): títulos `h1`/`h2`, marca "CORE 3", números, abas de Segmentos. H1 do hero 800, **branco sólido** (o gradiente metálico deixava "próximo nível" cinza): `clamp(30px,9vw,40px)` abaixo de 820 px, `clamp(40px,5.2vw,52px)` de 820 a 1179, `clamp(44px,4.2vw,60px)` a partir de 1180.
+- **Títulos de seção (h2)**: Orbitron 800, `clamp(28px,3.6vw,44px)`, entrelinha 1.06–1.08, `letter-spacing:-0.01em`, `text-wrap:balance` (prancha 09). Em Soluções com pin e altura < 760 px o título fica menor (até 34 px).
+- **Rótulo de seção** (`.c3-rotulo-secao`, acima do h2): Inter 12 px, 600, caixa alta, `letter-spacing:0.16em`, `#22D3EE` no escuro e `#0E7490` no claro. Sem fundo, sem borda, sem ponto. O hero não tem rótulo.
 - **Inter** 400–700: todo o resto. Peso mais usado 600; tamanhos mais usados 12–15 px.
 - Carregadas via `fonts.googleapis.com` com `display=swap` e `preconnect`.
```

### Formas
```diff
 ## Formas
-- **Selo em pílula** (eyebrow acima dos títulos): `border-radius:999px`, fundo `rgba(34,211,238,0.10–0.12)`, borda `rgba(34,211,238,0.35)` ou `rgba(103,232,249,0.4)`, texto `#67E8F9` 800 maiúsculo com `letter-spacing:0.07em`, ponto ciano de 7–8 px com brilho. Em fundo branco a versão usa `#0E7490`.
-- Raios: `999px` (botões, pílulas, 64×), `50%` (avatares/ícones redondos), `10–16px` (campos, cards), `20–24px` (painéis grandes, CLARA), `2px` (barras).
+- **Títulos sem pílula** (prancha 09): nenhum título de seção usa selo em pílula com fundo, borda ou ponto. Ver "Rótulo de seção" em Tipografia.
+- Raios: `999px` (botões, 44×), `50%` (avatares/ícones redondos, ponto do fio), `8–16px` (campos, cenas e itens internos dos cartões), `20px` (cartões de Problemas), `24px` (painel da Operação, CLARA), `28px` (painel de Segmentos), `2px` (barras e linha de progresso).
+- Cartões escuros: borda de 1 px `rgba(255,255,255,0.08–0.14)`. O lado "como resolvemos" de Problemas usa borda `rgba(34,211,238,0.35)`.
 - Botões: primário branco (ou gradiente metálico no hero) com texto preto; secundário transparente com borda branca/ciano; ação da CLARA em ciano.
+- **Abas**: as fileiras de abas (Problemas, Soluções) têm uma linha de 2 px que marca o progresso, no lugar das pílulas, da barra larga e do "01 / 04". Trocar de aba não muda o peso da fonte (evita deslocar as vizinhas). Em Segmentos as abas são uma lista tipográfica (`role=tablist`, tabindex móvel, setas nos dois eixos, Home/End). A partir de 1180 px é uma coluna com linhas de 1 px `#DDE1E4` e a escolhida em `#0A0A0A`, com número em `#0E7490`. Abaixo de 1180 px é uma fileira horizontal com sublinhado de 2 px, degradê nas pontas e rolagem até a aba escolhida.
+- **Avisos de exemplo**: telas com empresa, pessoa ou dado fictício levam "Exemplo ilustrativo" (ou "Dados ilustrativos" no quadro da Operação), uma vez por bloco.
```

### Nova seção: Pontos de quebra (entre Formas e Animação)
```diff
 - Botões: primário branco (ou gradiente metálico no hero) com texto preto; secundário transparente com borda branca/ciano; ação da CLARA em ciano.
 
+## Pontos de quebra
+- **Largura**:
+  - < 820 px: celular (`isMobile`). Problemas vira cartão único com "hoje" em cima; a jornada de Anúncios vira linha do tempo vertical; as telas de Segmentos viram carrossel com deslize; os CTAs ocupam a largura toda.
+  - 820–1179 px: em Problemas, o texto de "hoje" fica ao lado da cena; sem setas no trilho.
+  - **1180 px**: hero em duas colunas (texto 560 px + palco); setas sobre os trilhos; pontos de navegação; lista de Segmentos ao lado das telas; parallax do palco do hero.
+  - 1024 px: limite da Operação presa. De 1024 a 1279 px, a ficha fica em cima e o quadro embaixo.
+  - Ajustes finos a 560 px (botões do hero em linha), 400 px (CTA de Problemas em duas linhas equilibradas) e 380 px (linhas reservadas em Segmentos).
+- **Altura**: 700 px (mínimo para pin e para Operação presa); 760 px (abaixo disso, Soluções com pin fica compacta e some a dica da Operação); 720 px (seta "Role para explorar" do hero).
+- Mudanças de layout entre abas ou etapas não podem mudar a altura do bloco. Por isso, em Segmentos os quatro "dias" ficam na mesma célula da grade, e na Operação o quadro tem três vagas fixas por coluna.
+
 ## Animação
```

### Animação
```diff
 ## Animação
 - **GSAP + ScrollTrigger** (vendorizados em `site/assets/vendor/`):
-  - Problemas e Soluções: rolagem horizontal "travada" (pin + snap) a partir de 1180 px de largura e 600 px de altura; abaixo disso, carrossel com `scroll-snap`.
+  - Problemas e Soluções: rolagem horizontal "travada" (pin + snap) **só com largura >= 1180 px e altura >= 700 px**, sem movimento reduzido. Abaixo disso, trilho horizontal comum com `scroll-snap` nativo.
+    - Cada cartão ocupa `max(480px, 80vh)` de rolagem. O trilho anda em 0,95 s `expo.inOut`. O snap é em função e sem inércia (0,3–0,7 s, `power2.inOut`): um gesto anda um cartão; abas e setas vão exatamente ao cartão pedido.
+    - O trilho reduz por `zoom` para caber na altura (mínimo 0,68 no código).
+    - Problemas esmaece os vizinhos (opacidade 0,2, escala 0,95); Soluções mantém os vizinhos opacos (prancha 04).
+    - Soluções tem cartões de larguras diferentes: Sites até 1160 px, Anúncios 860, Atendimento 600, Gestão 1060.
   - `[data-rv]`: entrada em lote (`ScrollTrigger.batch`, `expo.out`, 0,95 s).
-  - Hero: parallax com `scrub` (texto e mockup sobem e esmaecem).
-  - Segmentos e opções da CLARA: entrada em cascata curta.
+  - Hero: parallax com `scrub: 0.6`. O texto sobe 70 px e vai a opacidade 0,15; o palco do ecossistema sobe 120 px e vai a 0,35, só a partir de 1180 px.
+  - Segmentos (troca de aba: telas visíveis, 0,42 s `expo.out`, cascata 0,05 s) e opções da CLARA: entrada em cascata curta.
+- **Operação** (CSS `position:sticky`, sem GSAP): com tela >= 1024×700 e sem movimento reduzido, o bloco fica preso por 200vh de rolagem, uma etapa a cada 40vh, com margem de 8% de etapa nas fronteiras. Etapas futuras ficam com opacidade 0,5; a cor das etapas e colunas muda em 0,3 s. Sem essas condições, tudo aparece no estado final.
+- **Hero, ecossistema em 4 camadas** (anúncio, site, CLARA, quadro): `c3rise` 0,9 s com atrasos 0,1 / 0,4 / 0,7 / 1,0 s; falas da CLARA (`c3msg`) a 1,5 / 2,1 / 2,7 s; tudo assentado em ~4 s. A célula em destaque pulsa 3 vezes e para. As camadas flutuam de leve (`c3hfl`, 7–9 s, alternado). Abaixo de 1180 px cada camada só anima quando aparece (`data-espera` / `data-on`).
+- **Transição entre seções (fio, prancha 08)**: em cada divisa escuro/claro:
+  - o escuro se dissolve em 40 px no lado claro (`#05080A` → transparente);
+  - um fio ciano de 1 px, 40 px antes da margem do conteúdo, se desenha com a rolagem (`clip-path`, degradê `#22D3EE` → `#0E7490` parado). Tem até 140 px de cada lado e encurta para não invadir os trilhos de Problemas e Soluções;
+  - um ponto de 11 px acende quando o traço chega à divisa (0,35 s, halo de 6 px).
+  - É um trecho por divisa, não uma linha contínua. As posições são recalculadas quando a página muda de altura.
-- **CSS**: reveals `[data-c3r]` via IntersectionObserver (0,6 s, `cubic-bezier(.23,1,.32,1)`); keyframes `c3*` (float, glow, drift, sweep, blink, pop, bar…); mensagens da CLARA com `c3msg` e "digitando…".
+- **CSS**: reveals `[data-c3r]` via IntersectionObserver (0,6 s, `cubic-bezier(.23,1,.32,1)`), que também cobrem os rótulos de seção. Keyframes em uso: `c3rise`, `c3msg`, `c3type` ("digitando…"), `c3glow`, `c3cue`, `c3q4` (busca de Problemas alternando quatro segmentos, 10 s, só opacidade e transform), `c3hfl`, `c3hfade`, `c3hpulse` e `c3opv`.
+- Contadores (79% / 31% / 17%): contam uma vez e mantêm o valor.
-- Hero pausa as animações fora da tela (`#inicio[data-paused]`).
-- **Reduced motion**: `@media (prefers-reduced-motion: reduce)` zera transições/animações CSS, e o JS lê `matchMedia` para pular GSAP, pin, contagem e digitação.
+- Hero pausa as animações fora da tela (`#inicio[data-paused]`).
+- Só `transform` e `opacity` animam nas peças novas (hero, busca de Problemas, fio).
+- **Reduced motion**: `@media (prefers-reduced-motion: reduce)` zera transições/animações CSS, e o JS lê `matchMedia` para pular GSAP, pin, Operação presa, contagem e digitação. O fio fica inteiro e aceso, e as camadas do hero aparecem paradas.
```

### Imagens e ícones
```diff
 ## Imagens e ícones
 - Ícones Lucide em SVG (`assets/icons/`), recoloridos por `filter: invert(1)`; versões ciano prontas em `icons/cy/` e `icons/cyd/`.
 - Personagem **CLARA** em PNG (`clara.png`, no diagnóstico). `max.png` e `core.png` (MAX e CORE) estão guardados, mas **não aparecem no site hoje**; voltar com eles é decisão pendente dos sócios.
-- Fundo do hero em WebP: só `hero-horizon.webp` é usado. `hero-mobile.webp` e `hero-ribbons.webp` não são referenciados e ficam em espera, aguardando o design.
+- Fundo do hero em WebP: só `hero-horizon.webp` é usado (fundo do hero e foto do planeta na mini-tela do notebook do ecossistema). `hero-mobile.webp` e `hero-ribbons.webp` não são referenciados e ficam em espera, aguardando o design.
+- Telas desenhadas em HTML/CSS (hero, Problemas, Operação, Segmentos), sem imagem nova, com empresas fictícias marcadas como exemplo.
+- Capturas de sites-demo de empresas fictícias (`assets/demos/demo-{institucional,servicos,catalogo,cardapio}-{1440,390}-v1.webp`), no cartão Sites de Soluções e em Problemas/Anúncios. Usam `loading="lazy"` e width/height; as capturas das abas não escolhidas só baixam ao passar o mouse, focar ou tocar. Para trocar, gerar `v2` (cache de 1 ano).
```

## O que NÃO entra (provisório ou pendente de decisão)
- **Variante de fundo de Soluções** (`?fundo=claro`, padrão, ou `?fundo=grafite`, variáveis `--sc-*` e `data-fundo`). As cores dos cartões de Soluções só entram depois da escolha; a variante descartada sai do código.
- **Números do painel de Gestão** ("+12%", "92%", "R$ 280", "128"). Já existiam antes da R2 e estão marcados como exemplo; falta decisão.
- **Zoom de Soluções com pin a 1366×768 (0,78) e 1280×800 (0,83).** O modo compacto vale só abaixo de 760 px de altura. Estender esse modo, ou subir o zoom mínimo (o código tem 0,68), está pendente.
- **FAQ**: título em 4 linhas a 1440/1280 px com teto de 44 px. Também está pendente a largura da coluna do título (bases 360/400/220 mudariam a quebra para ~1281 px).
- **Fase 8, em andamento e sem commit:**
  - cabeçalho de 820 a 899 px com espaços menores (`.c3-cab`, `.c3-cab-nav`) e "CORE 3" / "Fale com a Clara" sem quebra;
  - painel de respostas da CLARA com as opções montadas e invisíveis durante a digitação (`ctlVis`), contra o CLS de 0,04–0,13 a 390 px.
  - Só registrar depois do commit e da medição.
- **Discordância revisor x prancha 04** (esmaecer os vizinhos em Soluções): ficou como a prancha. Registrado acima como fato, não como regra nova a defender.
- **Ideias de "teto" do revisor** (Marina atravessando as colunas com FLIP, ícones nas miniaturas de Prisma e Trama, "17%" alinhado à esquerda): não implementadas.
- **Teclado na Operação presa** (etapas 2 e 4 não aparecem paradas com PageDown): limitação conhecida, não é regra.
- **Tom de azul**: o aviso "tom de azul ainda não decidido" continua. A R2 não decidiu o tom.
- **Contraste a confirmar:** as etapas inativas da Operação (`#7B828A` sobre `#05080A`) e as notas em `#8B929A` não foram medidas na R2. Só os rótulos foram (11,2:1 e 5,36:1). Registrar sem número até medir.
