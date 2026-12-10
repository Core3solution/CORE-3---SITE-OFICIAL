# docs/setup.md — ferramentas, versões e pendências

Atualizado em 02/12/2026 (branch `lancamento-2026-12-02`).

## Fonte da verdade
Desde 02/12/2026 a pasta `site/` é a versão atual do site, copiada do artefato publicado do Claude Design "CORE 3 — Tecnologia que impulsiona seu negócio" (versão `1796224494-48f7`). As mudanças seguintes foram feitas direto em `site/`. O export antigo (`project/`) e o script que recriava `site/` a partir dele (`build.mjs`) foram removidos do repositório. Esta nota veio do `site/README.md`, que saiu da pasta publicada para não ir ao ar em `/README.md`.

## Ferramentas usadas
| Ferramenta | Versão | Para quê |
|---|---|---|
| Python | 3.14.3 | servidor local: `python -m http.server 8080 --directory site` |
| Node.js | 24.14.0 | `node --check` e `scripts/medir.mjs` (sem dependências; usa `WebSocket` nativo) |
| Google Chrome | instalado em `C:/Program Files/Google/Chrome/` | medição headless via DevTools Protocol (`scripts/medir.mjs`) |
| Git | 2.x (Git Bash) | versionamento |

Não disponíveis nesta máquina/sessão: **Chrome DevTools MCP** (substituído por `scripts/medir.mjs`, que usa o mesmo protocolo) e **`gh` CLI** (PR aberto pela web).

## Skills instaladas (escopo do projeto, só Claude Code)
Instaladas em `.claude/skills/` com `--copy` (sem symlink). Servem para **revisar**; mudança visual só com pedido (ver `DESIGN.md`).

O npm da máquina aponta para um mirror interno inacessível (`npm config get registry` → `cmc-cd-mirror.rnd.huawei.com`). Os comandos abaixo usaram `--registry=https://registry.npmjs.org` **só na linha de comando**; a configuração global não foi alterada.

| Skill | Origem | Versão/commit | Comando |
|---|---|---|---|
| improve-animations, review-animations, animation-performance, remove-animations, fix-layout-shift, mobile-native, break-ui, learn-taste | `emilkowalski/skills` | `f2a50de` | `npx --registry=https://registry.npmjs.org -y skills@1.10.0 add emilkowalski/skills --skill <nomes> --agent claude-code --copy -y` |
| web-design-guidelines | `vercel-labs/agent-skills` | `5a37a63` | `npx … skills@1.10.0 add vercel-labs/agent-skills --skill web-design-guidelines --agent claude-code --copy -y` |
| impeccable (+ 5 agentes em `.claude/agents/`) | `impeccable` (npm, pbakaus/impeccable) | 4.13.0, engine 0.1.34 | `DO_NOT_TRACK=1 npx … impeccable@4.13.0 install --project --providers=claude-code --no-hooks -y` |

- `skills-lock.json` registra origem, commit e hash das skills da CLI `skills` (restaurar com `npx skills install`). O impeccable não entra nesse lock.
- **Hook do impeccable: recusado** (`--no-hooks`).
- **Telemetria do impeccable vem ligada por padrão.** Os comandos rodaram com `DO_NOT_TRACK=1`. Para desligar de vez, cada pessoa roda `npx impeccable telemetry off`.
- O impeccable também instala um binário **fora do projeto**: `~/.impeccable/bin/0.1.34/impeccable.exe` (nível de usuário).
- Descoberta pelo Claude Code, em 02/12/2026: os arquivos ficam em `.claude/skills/<nome>/SKILL.md` e, na mesma sessão que instalou, a lista de skills só apareceu depois de algum tempo. Foram listadas **8 de 10**: impeccable, improve-animations, animation-performance, remove-animations, fix-layout-shift, mobile-native, break-ui e web-design-guidelines, mais os 5 agentes do impeccable. **`review-animations` e `learn-taste` não apareceram na lista** (a pasta existe em `.claude/skills/`); conferir com `/skills` numa sessão nova.
- Arquivo estranho vindo do upstream: `.claude/skills/fix-layout-shift/Untitled` (46 bytes de texto). Inofensivo; mantido para bater com o hash do lock.

## O que foi feito (branch `lancamento-2026-12-02`)
- Base do agente: `AGENTS.md`, `CLAUDE.md`, `PRODUCT.md`, `DESIGN.md`, `docs/`; `tools/` → `archive/tools/` (removido depois, ver "Limpeza de estrutura"); skills instaladas (acima).
- P0: envelope duplicado removido do `index.html` (página idêntica ao pixel); contatos reais ligados e os sem dado ocultos; CLARA com envio via Netlify Forms pronto e **desligado**; `privacidade.html` com `[PREENCHER]`; 7 ícones ciano que davam 404.
- P1: metadados de compartilhamento + `og-image.jpg` + `apple-touch-icon`; `robots.txt`; `<noscript>`; C2PA removido dos SVGs (514 KB → 32 KB); width/height em todas as `<img>` e lazy só abaixo da 1ª tela; campos da CLARA com 16 px no celular; scripts com `defer`; `netlify.toml` (cabeçalhos, cache, CSP Report-Only) e `404.html`.
- Medição final × `main`: transferido 1.021,6 → 677,3 KB (1440 px) e 908,0 → 651,2 KB (390 px); erros de console 5 → 0; requisições com falha 5 → 0.
- Ferramentas de verificação: `scripts/medir.mjs`, `scripts/checks/`, `scripts/servidor-teste.py` (ver `docs/quality.md`).

## Estrutura de pastas (após a limpeza, branch `limpeza-estrutura`)
```
.
├── site/               publicado pela Netlify (fonte da verdade)
│   ├── index.html, app.js, dc-lite.js, privacidade.html, 404.html, __forms.html, robots.txt
│   └── assets/         imagens, hero/, icons/ (cy/, cyd/), vendor/, pagina.css
├── docs/               setup.md, quality.md, deploy.md
├── scripts/            medir.mjs, checks/, servidor-teste.py
├── .claude/            skills e agentes de revisão (skills-lock.json na raiz)
└── AGENTS.md, CLAUDE.md, PRODUCT.md, DESIGN.md, README.md, netlify.toml, .gitignore
```
**Regra:** nada de backup nem versão antiga no repositório; versão é commit; asset novo só entra se for usado. Exceções: o logo oficial (`c3-logo-full.png`) e arquivos já planejados em `docs/deploy.md` (ex.: `og-image.jpg`).

## Limpeza de estrutura (branch `limpeza-estrutura`, 02/12/2026)
- Removidos: `project/` (export antigo do Claude Design, ~13,5 MB, exceto 4 uploads), `archive/tools/`, `site/README.md` (nota movida para "Fonte da verdade") e 21 ícones sem uso (20 em `icons/` + `cyd/check.svg`).
- README da raiz trocado por um curto; `PRODUCT.md` e `DESIGN.md` corrigidos (MAX e CORE não aparecem no site); `__forms.html` ganhou `link rel=icon` (acabou o 404 de `/favicon.ico`).
- Mantidos por decisão dos sócios: `c3-logo-full.png` (logo oficial, previsto no JSON-LD de `docs/deploy.md`), `og-image.jpg`, `apple-touch-icon.png`, `max.png`, `core.png`, `info.svg`, `linkedin.svg`, `youtube.svg`, `social-tiktok.svg`.
- **Em espera (aguardam o design):** `assets/hero/hero-mobile.webp` e `assets/hero/hero-ribbons.webp`. Nada no site os referencia; decidir entre usar e remover.
- **`chats/` e `project/uploads/` saíram da versão atual (02/12/2026, branch `remove-chats-uploads`)** por decisão de Gustavo. Continuam no histórico do Git: `git show cdc74cf:chats/chat1.md` ou `git checkout cdc74cf -- chats project/uploads`. Os 4 uploads são `…763329-0` (prancha de identidade) e `…237280-0`, `…246021-0`, `…271893-0` (referências da escultura cromada; a licença da `…246021-0` é desconhecida). Gustavo guarda uma cópia local para subir ao Drive depois.
- Verificação (`REDUCE=1 SHOTS=1 node scripts/medir.mjs`, 1440 e 390 px): 0 requisições com falha, 0 erros de console, 0 exceções; 29 capturas idênticas ao pixel às de antes da limpeza (única exceção: `1440-s05.png` varia de forma intermitente, e variou também rodando o site antigo). Transferido: 674,5 → 675,1 KB (1440) e 651,2 → 651,2 KB (390). O CLS de carga em 390 px oscila entre 0 e 0,011 de uma rodada para outra, também no site antigo (ver `docs/quality.md`).

## Próximo passo
1. Sócios revisam o PR e decidem: destino dos leads, domínio principal, dados de razão social/CNPJ/DPO, texto da política (jurídico).
2. Com os dados: preencher a política, ligar `LEADS.netlify`, aplicar os trechos de domínio de `docs/deploy.md`.
3. Gustavo Rodrigues segue `docs/deploy.md` (Netlify + Registro.br). Não publicar antes do item 2.
4. Achados P1 das revisões (lista no PR) — os que não mexem no visual podem entrar num PR seguinte; os que mexem precisam de pedido.

## Pendências (dados reais e decisões)
| Pendência | Responsável | Efeito enquanto falta |
|---|---|---|
| Número de WhatsApp | Gustavo Carlotti (comercial) | **resolvido** em 08/12/2026: `5511959443337`, exibido como (11) 95944-3337; botões e ícone do rodapé visíveis |
| LinkedIn, YouTube, TikTok | Augusto (conteúdo) | ícones **ocultos** |
| Razão social e CNPJ | sócios | política **provisória** desde 08/12/2026 (branch `lancamento-v1`): CORE 3 como projeto em formação, sem CNPJ, sem encarregado indicado; atualizar quando a empresa for constituída |
| Destino dos leads (Netlify Forms + e-mail?) | sócios | **resolvido** em 08/12/2026: Netlify Forms com aviso por e-mail, `LEADS.netlify = true`; falta ligar *Form detection* e a notificação no painel (`docs/deploy.md`, passo 2) |
| Domínio principal (www ou raiz) | Gustavo Rodrigues (técnico), no deploy | **decidido** em 08/12/2026: `https://www.core3solution.com.br`; canonical, og:url, og:image, robots e `sitemap.xml` aplicados; a raiz redireciona pelo painel do Netlify (a regra do `netlify.toml` continua comentada). og:image:width/height/alt e JSON-LD `Organization` (e-mail, WhatsApp, Instagram; sem CNPJ e sem endereço) aplicados em 09/12/2026 |
| Revisão jurídica da política | sócios + jurídico | não publicar antes |
| Tom do azul da marca | sócios | `DESIGN.md` registra o atual |
| Voltar com a seção de agentes MAX e CORE? | sócios | só a CLARA aparece; `max.png` e `core.png` ficam guardados |
| Destino dos hero-mobile/hero-ribbons | sócios + design | arquivos em espera, sem uso |
| `@c3.soutions` × URL `instagram.com/core3.solutions` | Augusto | usada a URL informada; confirmar o @ |

## Pendências técnicas conhecidas (branch `organizacao-template`, 05/12/2026)
Levantadas nas Fases 1 a 4B; só as marcadas como "Corrigido" foram resolvidas. FATO = medido ou conferido no código; SUPOSIÇÃO = ainda sem medida.

**Padrão do dc-lite:** o diff compara os filhos por posição. Todo `sc-if`/`sc-for` que possa mudar de tamanho em tempo de execução e venha ANTES de um bloco que precisa continuar sendo o mesmo nó (com observer, ScrollTrigger, ref ou estado de animação) fica dentro de um contêiner permanente `<div style="display:contents">` (sem papel e sem outro estilo). Exemplos: os `sc-if` `showDots` e `menuVisible` em `site/index.html`.

- **Corrigido em c374ba3 (Fase 4A):** cruzar 1180 px recriava `<main>` e `<footer>` (o `sc-if showDots` ficava antes deles no `#app`), e os observers e ScrollTriggers da montagem ficavam presos aos nós antigos: CLARA parada em "digitando…", contadores em 0, parallax e pausa do hero desligados. Abrir ou fechar o menu móvel recriava a barra de progresso do cabeçalho (o `sc-if menuVisible` vinha antes dela), que voltava a 0 até a próxima rolagem. Os dois `sc-if` agora ficam num `<div style="display:contents">` fixo (FATO, medido em 390, 1100, 1179, 1180, 1181 e 1440 px).
- **Corrigido em 59d4791 (Fase 4B):** cruzar 820 px de largura ou 720 px de altura recriava a div de conteúdo do hero (com `[data-hero-copy]` e `[data-hero-vis]`), porque o `sc-if showCue` (botão de rolar) vinha antes dela no `section#inicio`; o parallax do `setupFlow` ficava preso aos nós antigos. O `sc-if showCue` agora fica num `<div style="display:contents">` fixo (FATO, medido nos giros 390 → 1440 → 390, 768 → 1024 → 768, 1024 → 768 → 1024, 900 → 800 → 900 e nas alturas 900 → 700 → 900 em 1440 e 900 → 700 em 1024). Os outros `sc-if` do hero (`notMobile` da camada decorativa e do `[data-hero-vis]`) não precisam do contêiner: depois deles só vem outro `sc-if`; e envolver o da camada decorativa tiraria os divs de `html.c3w #inicio>div[aria-hidden]>div` (z-index −2 → auto no modo mundo, medido em 1440×900, 1024×900 e 1440×700).
- **`[data-hero-vis]` sem parallax depois de voltar acima de 820 px** (FATO, medido no giro 1024 → 768 → 1024, igual na base): o bloco é removido de propósito abaixo de 820 px (`sc-if notMobile`) e criado de novo acima, e o `setupFlow` roda uma vez só, então o parallax fica no nó antigo.
- **Div do `opRef` em `#operacao` recriada ao cruzar 820 px** (FATO, conferido no template: o `sc-if notMobile` vem antes dela). Efeito não medido; o `handleScroll` lê `opRef.current` a cada quadro, então provavelmente se recupera na rolagem seguinte (SUPOSIÇÃO).
- **Reveal do rodapé preso depois de redimensionar com o menu móvel aberto** (defeito antigo, revelado pela correção c374ba3). FATO, medido em 390 → 1000 → 390 com o menu aberto e fechando o menu em seguida: o 2º `[data-rv]` de `#contato` fica invisível, com `start` do ScrollTrigger em 8180 e rolagem máxima em 8105; igual na base ao cruzar 820 px. Causa provável: as posições são calculadas com o menu aberto (página mais alta) e não são recalculadas ao fechar (SUPOSIÇÃO). Não corrigido: só aplicar se o teste em aparelho real mostrar o problema na prática. Variantes testadas em cópia (FATO, medido a 390 px; "Dúvidas" = tocar no link do menu móvel, que dispara rolagem suave):

  | Variante | Rodapé no defeito (2 reveals) | Link "Dúvidas" | Giro com menu aberto + link "Dúvidas" | `refresh` em uso normal |
  |---|---|---|---|---|
  | sem ajuste (base) | 0,98 / 0 | chega (scrollY 7390) | chega; rodapé 1 / 0 | 4 |
  | 2a: `ScrollTrigger.refresh()` ao fechar o menu | 0,98 / 0,95 | não rola (0) | não medido | 5 |
  | 2b: `refresh()` quando a altura da página muda (ResizeObserver) | 0,98 / 0,95 | para em 288 | não medido | 13 |
  | 2c: `refresh(true)` ao fechar o menu | 0,98 / 0,94 | para em 6605 | não medido | 5 |
  | 2d: `refresh(true)` só se houve recálculo com o menu aberto | 0,98 / 0,95 | chega (7390) | para em 6751 | 4 |
  | 2e: como a 2d, mas `refresh()` só depois de 200 ms sem rolagem | 0,98 / 0,95 | chega (7390) | chega; rodapé 1 / 1 | 4 |

  Recomendação, se for aplicar: a 2e (+12 linhas no `componentDidUpdate` de `site/app.js`), o menor ajuste que passou em todos os casos medidos; nela os reveals já executados continuam visíveis e, junto com o contêiner do hero, o parallax volta a funcionar nos giros com o menu aberto (FATO, medido em cópia). `ScrollTrigger.refresh()` no meio de uma rolagem suave a interrompe (FATO, variantes 2a a 2d). Rolagem por inércia em aparelho real solta eventos de scroll até parar, então a 2e esperaria do mesmo jeito (SUPOSIÇÃO, não testado em aparelho).
- **Botão "Perco oportunidades" da CLARA só aparece ~5,1 s depois do reload com o Google Fonts bloqueado** (FATO, medido em 390 px). O código da CLARA não espera fontes: o `document.fonts.ready` (`app.js:139`) só atrasa `setupFlow`/`setupHScroll`/`setupWorld`; as opções aparecem 1,3 s depois que o formulário fica 30% visível (`app.js:138`). Causa provável: `html{scroll-behavior:smooth}` (`index.html:25`) deixa o `scrollIntoView` animado (SUPOSIÇÃO, sem medida).
- **`verificacao.mjs` a 390 px: o passo da CLARA após o reload falha igual na base** (FATO): o teste clica ~4,8 s depois do reload e o botão aparece ~5,1 s. O passo do menu passa (Esc fecha, link fecha).
- **CLS da persona** (`scripts/checks/persona.mjs`, Fast 3G): ~0,25 em 1440 px e ~0,61 em 390 px, igual na base (FATO); causa não investigada.
- **`GlassCube` e `ChromeKnot`** são registrados (`app.js:784` e `:847`), mas nenhum `<dc-import>` do template os usa (FATO).
- **Regra 42 do CSS** (`:is(a,button).c3-contorno > span[aria-hidden]`) não casa nada com `LEADS.netlify = false`: só pegaria a seta do link "Enviar por e-mail" do erro de envio (FATO). A borda `rgba(255,255,255,0.35)` que fazia parte dela não existe em nenhum `a`/`button` (FATO). Mantidas de propósito.
- **`showToast()`** (`app.js:439`) não é chamado em lugar nenhum (FATO).
- **"Fale com a Clara" (cabeçalho) fica com fundo ciano preso depois de um toque** em notebook com tela de toque ou com caneta, porque o hover vem do `:hover` do CSS (decisão aprovada na Fase 2). FATO em emulação no Chrome; SUPOSIÇÃO em aparelho real (não testado).
- **`data-dc-static`** (dc-lite): limitações descritas no cabeçalho de `site/dc-lite.js` (recriação quando o bloco ou um ancestral muda de posição, `sc-for` por posição, `style-hover` ignorado) (FATO).
