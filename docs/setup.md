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
| Número de WhatsApp | Gustavo Carlotti (comercial) | botões de WhatsApp e ícone no rodapé **ocultos** |
| LinkedIn, YouTube, TikTok | Augusto (conteúdo) | ícones **ocultos** |
| Razão social e CNPJ | sócios | política de privacidade com `[PREENCHER]` |
| Destino dos leads (Netlify Forms + e-mail?) | sócios | CLARA **não envia** (código pronto, desligado em `LEADS.netlify`) |
| Domínio principal (www ou raiz) | Gustavo Rodrigues (técnico), no deploy | sem canonical/og:url/sitemap/redirecionamento (ver checklist no PR) |
| Revisão jurídica da política | sócios + jurídico | não publicar antes |
| Tom do azul da marca | sócios | `DESIGN.md` registra o atual |
| Voltar com a seção de agentes MAX e CORE? | sócios | só a CLARA aparece; `max.png` e `core.png` ficam guardados |
| Destino dos hero-mobile/hero-ribbons | sócios + design | arquivos em espera, sem uso |
| `@c3.soutions` × URL `instagram.com/core3.solutions` | Augusto | usada a URL informada; confirmar o @ |
