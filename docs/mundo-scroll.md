# docs/mundo-scroll.md — "mundo atravessando a página" (branch `design-mundo-scroll`)

Estado em 03/12/2026: **Fases 0 a 5 concluídas** (2 = mundo, variação B, escolhida pelos sócios em 02/12/2026; 3 = componentes; 4 = persona; 5 = verificação).
Próximo passo: FPS e toque em aparelho real (iPhone e Android) e as decisões dos sócios listadas em Pendências.

## Fase 0 — linha de base (medida, `main` em 3a5a7c9)
Comando: `REDUCE=1 SHOTS=1 node scripts/medir.mjs base site` + FPS com `scripts/prototipo-mundo.mjs base <pasta>`.

| Métrica | 1440×900 | 390×844 |
|---|---|---|
| Transferido (cache desligado) | 674,5 KB (60 req.) | 651,2 KB (58 req.) |
| CLS de carga | 0,0023 | 0 |
| CLS de rolagem (total) | 0,0059 | **0,0713** (`#mercado`, 0,0574 — já existe hoje) |
| FPS médio na rolagem inteira | 60,6–80,6 | 89,5–90 |
| FPS p1 (pior 1%) | 11–30 | 83–88 |
| Console / exceções / falhas / CSP | vazio | vazio |

FPS medido no Chrome headless desta máquina (renderização por software, rAF ~90 Hz). Em 1440 a 1ª rodada sempre é a pior (página fria) e a variação entre rodadas é maior que a diferença entre as variações: **serve para achar regressão grosseira, não para escolher A/B/C**. Confirmar em aparelho real.

## Fatos conferidos no código
| Fato informado | Resultado |
|---|---|
| `#c3horizon` em `#inicio` com `overflow:hidden` | **Confirmado** (o wrapper decorativo também tem `overflow:hidden`). |
| 2ª instância no mobile com `width:240%` | **Confirmado, com diferenças**: filtro `brightness(0.95)` (não 1.02), `bottom:-4%`, `translateX(-50%)`, e fica **dentro do bloco de conteúdo `z-index:2`**. Só uma das duas existe no DOM por vez (`sc-if`, corte em 820 px), então o arquivo baixa uma vez só. |
| Fundos opacos por seção | **Confirmado, com correção**: são **três** seções brancas — Soluções `#FFF`, Segmentos `#FFF`+radial, Dúvidas `#FFF`+radial. Escuras: hero `#000`, Problemas (gradiente, `isolation:isolate`), Operação, Diagnóstico, rodapé `#000`+radial. |
| Cabeçalho sticky z50 com `backdrop-filter`; pontinhos fixed z40 | **Confirmado**. Pontinhos só ≥1180 px. Há também o toast fixed z80. |
| Filtro caro; `c3glow` anima só opacidade | **Confirmado** (0,78→1, 7 s, alternate). E `#inicio[data-paused] *` pausa o glow quando o hero sai da tela. |

## Achado técnico que define a camada
Testado ao pixel (1440, reduced motion, topo):
- Camada **por cima do conteúdo** (z-index acima das seções): o `screen` clareia texto e cobre o mockup do hero → **~300 mil pixels diferentes no topo** (máx. 130 níveis). Descartado.
- Mundo dentro de um **wrapper** com `transform`/`will-change`: muda a rasterização do filtro+blend → 236–299 mil pixels diferentes (máx. 11–130). Descartado.
- **A própria `<img>` virando `position:fixed; z-index:-1`**, com os fundos das seções escuras passados para `::before` (`z-index:-2`) e as seções transparentes: **0 pixel diferente** no topo e em todas as posições com reduced motion (resíduo de 1 nível no rodapé, onde o fundo foi para `::before`).

### Camada proposta
- **Onde**: a mesma `<img id="c3horizon">` (sem wrapper, sem 2ª cópia no desktop). Em `scrollY=0` nada muda; ao rolar, ganha `position:fixed; z-index:-1` na mesma posição em que estava e passa a mover só com `transform` (e `opacity` na B).
- **Abaixo do texto**: todo conteúdo pinta depois de `z-index:-1`, então nada perde contraste por cobertura; o `screen` só clareia o **fundo**.
- **Acima dos fundos escuros**: fundos de hero/Problemas/Operação/Diagnóstico/rodapé vão para `::before` com `z-index:-2` (mesmo gradiente, mesma cor).
- **Seções brancas** continuam opacas e cobrem o mundo naturalmente.
- **Cabeçalho (z50) e pontinhos (z40)** ficam por cima sempre; o blur do cabeçalho passa a desfocar o mundo atrás dele.
- **`pointer-events:none`** e `aria-hidden`: nada clicável por cima.
- **Mobile**: a imagem fica onde está até aparecer inteira (≈188 px de rolagem) e só então viaja. No protótipo isso usou um clone (mesmo arquivo, sem novo download) porque a original está dentro do bloco `z-index:2`; **na Fase 2 vou tentar instância única** tirando a `<img>` desse bloco e provar ao pixel; se não der, explico.
- **Reduced motion**: o mundo fica parado na posição do hero (comprovado: 0 pixel de diferença em todas as posições).

## As três variações (protótipo, capturas em `core3-medicoes/design-mundo-scroll/fase1-variacoes-v3/`)
| | Movimento | O que as capturas mostram | FPS 1440 (médio / p1) | FPS 390 |
|---|---|---|---|---|
| Base | — | — | 60,6–77,7 / 11–44 | ~90 / 83–88 |
| **A** | desce `0,5×altura` ao longo da página, opacidade 1 | some atrás das seções brancas; em 1440 aparece em Problemas e já saiu da tela em Operação (precisa calibrar a descida) | 43,7–70,3 / 7–23 | ~90 / 87 |
| **B** | desce `0,15×altura`; opacidade ligada à seção escura (hero 1; Problemas 0,85; Operação 0,7; Diagnóstico 0,55) | aparece em Problemas e Operação, apagado sobre branco; a mais "controlada" | 56,9–74,2 / 11–30 | ~90 / 85–88 |
| **C** | deriva lenta e "se põe" quando o rodapé entra | em 1440 aparece em Problemas/Operação; o "pôr do sol" atrás do rodapé **ainda não aparece** nas capturas (sai da tela antes) — precisa calibrar | 47–79 / 7–41 | ~90 / 86–88 |

Leitura honesta: as três ficam dentro do ruído da base no headless; nenhuma mostrou queda clara de FPS no celular. A diferença real de custo vem da B (anima `opacity` além de `transform` numa camada com filtro+blend). Uma rodada de C em 1440 saiu com a tela corrompida (renderização do headless) e foi repetida: no repeteco, topo idêntico.

## Regra de ouro (scrollY=0), resultados do protótipo
- Reduced motion, A: **0 pixel** diferente em 1440 e 390 (topo e volta ao topo).
- Sem reduced motion, com animações congeladas em t=5 s: A 1440 = 0; B 1440 = 11 px (1 nível); C 1440 = 4.121 px (1 nível); 390 = 0 a 42 px (1 nível). Base contra base = 0.
- **Na implementação** a troca de camadas só acontece **depois** do primeiro scroll, para o topo ficar idêntico por construção (sem os resíduos de 1 nível).

## Fase 2 — implementação da variação B
**Onde**: `site/app.js` (métodos `setupWorld`, `world`, `worldOff` da Home, fora da linha 1) e `site/index.html` (regras `html.c3w` e keyframe `c3glow`). Linha 1 do `app.js` intacta.

Decisões (diferentes do plano, com motivo):
- **Opacidade via `--c3wo` dentro do `c3glow`.** Fato: a animação `c3glow` anima `opacity` e sobrepõe a opacidade inline; no protótipo a opacidade da B **não tinha efeito real**. O keyframe passou a `calc(0.78 * var(--c3wo,1))` → `var(--c3wo,1)`: sem a variável, o valor é o mesmo de antes.
- **Camadas por classe `c3w` no `<html>`**, não por estilo inline nas seções. Entra só depois do 1º scroll e sai ao voltar ao topo. Os fundos vão para `::before` via `--c3wbg` (copiado do estilo da própria seção, sem duplicar gradientes).
- **Mobile com clone** (mesmo arquivo, sem novo download), anexado ao `body` e com `display:none` enquanto ocioso. Não tentei a instância única: tirar a `<img>` do bloco `z-index:2` mexe no layout do hero mobile, e o ganho é só um nó a menos.
- **Sem ScrollTrigger**: usa o laço `scroll`+`rAF` que a página já tem (`handleScroll`). É recalculado no mesmo ponto de `setupHScroll` (resize, fontes, load).
- Quando a opacidade calculada fica < 0,005, a imagem recebe `visibility:hidden` (não compõe a camada à toa). O clone pausa o brilho junto com o hero (`data-paused`).

Verificação: `node scripts/checks/mundo-scroll.mjs <main exportada>/site site <saída> fps`.
| Medida | 1440 | 390 |
|---|---|---|
| Topo (scrollY=0), novo × base | 4 px, 1 nível | 61 px, 1 nível |
| Ruído base × base (mesmo comando) | até 44.434 px, 4 níveis | 0 |
| Reduced motion, 8 posições, novo × base | 0–6 px, 1 nível (muda de lugar a cada rodada) | 0–2 px, 1 nível |
| Opacidade calculada (Problemas / Operação / Diagnóstico) | 0,85 / 0,70 / 0,55 × brilho | igual |
| FPS médio / p1 (3 rodadas; headless a ~180 Hz) | base 147–179 / 22–175 · novo 175–179 / 90–175 | 180 / 175 nos dois |
| Console, exceções, rolagem lateral | vazio, 0 | vazio, 0 |

Leitura: no topo e com reduced motion a página é a mesma (diferenças dentro do ruído e de 1 nível). Pela classe `c3w` dá para provar por construção que a camada só existe depois do 1º scroll. FPS sem regressão no headless, **o que não substitui aparelho real**.

## Fase 3 — componentes, afordância e espaçamento (03/12/2026)
Medição: `CHECK=scripts/checks/fase3.mjs node scripts/medir.mjs <rotulo> site` (antes = f332062, depois = este branch).

| Medida | Antes | Depois |
|---|---|---|
| Slide seguinte visível, Problemas, modo trava (1180×700 / 1280×800 / 1366×768 / 1440×900) | 0 / 0 / 13 / 49 px | 135 / 139 / 93 / 82 px |
| Slide seguinte visível, carrossel, Problemas (390 / 820 / 1024 / 1179) | 24 / 16 / 21 / 24 px | 40 / 111 / 99 / 89 px |
| Opacidade dos vizinhos em Soluções | 0,1 | 0,2 (igual a Problemas; decisão do sócio) |
| Barra de progresso | 2 px, trilho a 8% | 4 px, trilho a 16–18%, contador 01 / 04 |
| Setas (≥820 px, só mouse) / cursor | 0 / auto | 2 / grab (+ arrasto com mouse e trackpad lateral) |
| Vão antes do botão, Soluções › Anúncios (1440 / 390) | 150 / 236 px | 7 / 8 px |
| Tab em controle apagado, fora da tela ou de slide inativo (1440: Problemas, Soluções) | 6 de 7, 14 de 18 | 0 de 7, 0 de 18 |
| Idem em 390 | 1 de 7, 2 de 18 | 0 de 7, 0 de 18 |
| Operação 390: legenda só com o nome do passo / vão círculo→linha | aparece / 62 px | some quando vazia / 0 px |
| Controles com área de toque < 44 px (1440 / 390 com toque) | 60 / 36 | 20 / 0 |
| CLS (`medir.mjs`, 1440 / 390) | 0,0295 / 0,0978 | 0,0292 / 0,0701 |

**Zoom de Soluções** no modo trava (`[data-hs-inner]`, 0,68–1), em 1440 de largura: altura 1000 → 1; 900 → 0,95; 850 → 0,88; **800 → 0,81; 768 → 0,76; 750 → 0,74; ≤700 → 0,68 (piso)**. Cai abaixo de 0,8 com altura útil menor que ~790 px. Quem define a altura é o slide Atendimento (~588 px naturais), seguido de Sites (~555–582).
**Defeito (não corrigido)**: com altura ≤700 o piso 0,68 não basta e o topo dos cartões é cortado (1440×650: precisa de 443 px, tem 391). Um notebook 1366×768 tem viewport real de ~1366×640, então cai aqui. Proposta: subir a altura mínima do modo trava de 600 para ~760 px; abaixo disso entra o carrossel (sem zoom, texto em tamanho real, com setas e arrasto). Muda o limite documentado no DESIGN.md, por isso é decisão dos sócios.

## Fase 4 — persona (`scripts/checks/persona.mjs`, Fast 3G, cache desligado, entradas reais)
| | 1440 (mouse): base → branch | 390 (toque): base → branch |
|---|---|---|
| Arrastar com mouse | não anda → anda | — → anda |
| Deslizar com o dedo | modo trava: o toque rola a página | anda → anda |
| Dá para descobrir que arrasta | 49 px de pista → 66 px + 2 setas + barra 4 px + cursor grab | 24 px → 40 px + barra 4 px |
| FPS mínimo (janela de 500 ms) / pior quadro | 15,3 / 361 ms → 61–71 / 183–256 ms | 98 / 150 ms → 89–95 / 44–50 ms |
| Segmento, CLARA até o fim, exceções | ok, ok, 0 → ok, ok, 0 | ok, ok, 0 → ok, ok, 0 |
| CLS da sessão (Fast 3G, rolando) | 0,254 → 0,247 | 0,59–0,67 → 0,63–0,65 (já existe na base) |

Achado em base e branch: chegando em Problemas pela roda do mouse em 1440, o snap direcional do ScrollTrigger para no **slide 2** (o slide 1 passa num relance).

## Fase 5 — verificação
- `mundo-scroll.mjs` contra a main: topo (scrollY=0) com 123 px de 1 nível (1440) e 29 px de 1 nível (390); `c3w` entra e sai nos mesmos pontos; reduced motion sem camada; FPS igual ou melhor; console e overflow vazios. As diferenças com reduced motion abaixo do hero vêm do conteúdo alterado de propósito (barra, larguras, Operação); o horizonte é idêntico.
- Revisão de movimento e mobile (animation-performance, review-animations, fix-layout-shift, mobile-native) achou 3 bugs deste branch, confirmados e corrigidos: um gesto de trackpad avançava 3 slides (01→04; agora 01→02), soltar o arrasto voltava ao slide antigo antes de andar, dois cliques rápidos na seta andavam um slide (agora dois). Nenhum layout shift novo.
- `verificacao.mjs` ganhou `tabCarrossel`. O passo final da CLARA dentro dele falha às vezes também na base (intermitente, pré-existente, não investigado).

## Pendências
- [x] **Sócios**: escolhida a B (02/12/2026). Ajustar a descida (hoje 0,15 × altura) só se pedirem.
- [x] Fase 2: implementada e verificada (seção acima).
- [x] Fases 3–5: concluídas (seções acima).
- [ ] **Sócios**: subir a altura mínima do modo trava de 600 para ~760 px? (zoom < 0,8 e topo cortado em notebooks; ver Fase 3).
- [ ] **Sócios**: o snap direcional deixa o slide 1 de Problemas passar num relance ao chegar pela roda (base e branch). Trocar por snap ao mais próximo muda a sensação da animação aprovada.
- [ ] Pontinhos laterais (23 px, passo de 35 px) e links do rodapé com mouse (16 px) seguem abaixo de 44 px: só desktop/mouse; chegar a 44 exige mudar o espaçamento deles.
- [ ] Não validado: toque, inércia e hover em aparelho real; recálculo de estilo por quadro em `world()` e a variável `--c3wo` no `c3glow` (a revisão aponta possível custo; pedir gravação de Performance num celular); resize só de altura no celular (barra de endereço) recalcula o mundo.
- [ ] Fora do escopo: o formulário da CLARA não é `<form>` (sem `name`, Enter não envia, erro só no rodapé); o aviso fecha sozinho em 6 s sem pausar; CLS de rolagem em 390 (`#mercado`, LI da Operação) já existe na main.
- [ ] FPS em aparelho real (iPhone e Android) antes de aprovar.
