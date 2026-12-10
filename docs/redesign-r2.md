# Redesign R2: registro de andamento

Registro curto para retomar o trabalho se a sessão for interrompida. Branch `redesign-r2` (criada de `lancamento-v1`).
Referências visuais: `design/referencias-r2/` (pranchas escolhidas em 09/12/2026; ver `LEIA-ME.md` da pasta). Quando prancha e prompt divergem, vale o prompt.

## Fase 0: L1 (09/12/2026)
- Commits na `lancamento-v1`: `7fe1e10` política provisória, `2b562a4` leads e contatos (inclui A = link alternativo segue o canal), `7e4406c` domínio e SEO (inclui og:image:width/height/alt e JSON-LD sem CNPJ e sem endereço), `9214950` resumo da CLARA a 390 px.
- Todos os trechos do stage couberam no commit certo; nada precisou ser juntado.
- Medido no resumo da CLARA: a 390 px as colunas passaram de 242/0 px (linha de até 1.499 px de altura) para 116/126 px (máx. 139 px); a 1440 px de 259/283 para 227/314 px.
- A linha "Revisão jurídica da política | sócios + jurídico | não publicar antes" continua no `docs/setup.md`, sem alteração.

## Fase 1: prévia na Netlify
- `gh` não está instalado nesta máquina: o PR foi aberto pelo Gustavo no GitHub (#6, `redesign-r2` → `main`, sem merge).
- Projeto Netlify `core3-site-oficial` (time CORE 3 SOLUÇÕES): repositório ligado, branch `main`, sem build, publish `site`, Forms ativado.

## Fase 2: R1, correções gerais
- Títulos: pílulas com bolinha removidas de todos os rótulos de seção (hero, Problemas, Soluções, Operação, "Por que conectar importa" no bloco de mercado, Segmentos, Diagnóstico/CLARA, FAQ). O rótulo virou texto simples em caixa alta (12 px, 600, 0.16em; ciano `#22D3EE` no escuro, `#0E7490` no claro), sem fundo nem borda. Os h2 passaram para Orbitron 800, `clamp(28px,3.6vw,52px)`, entrelinha 1.06, como na prancha 09 (teto baixado para 44 px no fechamento da R1).
- Contadores (79% / 31% / 17%): contam uma vez e mantêm o valor; o observador desliga depois da contagem; com prefers-reduced-motion mostram o valor final direto. Medido: antes voltavam a 0/0/0 ao sair da tela e recontavam; depois ficam em 79/31/17.
- Salto em Problemas: medido com `scripts/checks/salto-problemas.mjs` (roda e trackpad simulados via CDP). Causa: o `snapTo` numérico do GSAP 3.15 é direcional e soma inércia; qualquer entrada que passasse do início do pin (bastavam 64 px, progresso 0,03, com o cartão 1 na tela) assentava em 0,333 = cartão 2, cerca de 1,3 s depois. O `Math.round` do onUpdate não era a causa. Correção: `snapTo` em função, sem inércia; gesto que começa fora da seção para no primeiro cartão do lado por onde entrou (a menos que passe um passo inteiro); gesto que começa dentro anda um cartão no sentido da rolagem; abas/setas vão exatamente ao cartão pedido. O início do gesto vem de eventos da pessoa (roda, toque, tecla, ponteiro), não do scroll do próprio snap. Depois: 11 de 11 cenários corretos, em duas execuções, sem piscar.
- Snap sem gesto recente (nenhuma entrada da pessoa há mais de 1 s, ex.: arrastar a barra de rolagem): vai ao cartão mais próximo.
- Revisão de leitura (subagente): sem bloqueios; achou a pílula do bloco de mercado (corrigida). Teclado no trilho com pin: PageDown/PageUp/seta andam um cartão (antes pulavam dois). Contraste dos rótulos: `#22D3EE` 11,2:1 em `#03070C`; `#0E7490` 5,36:1 em branco.
- Gestão: rótulo "Oferta principal" (no cartão Sites) e botão "Ocultar detalhes/Ver detalhes do módulo" removidos; a lista do módulo fica sempre visível. `assets/icons/plus.svg` e `minus.svg` ficaram sem uso e saíram.
- Hero: quadriculados (desktop e celular) removidos; h1 em branco sólido (o degradê metálico deixava "próximo nível" cinza).

## Fechamento da R1 (respostas do Gustavo às perguntas da Fase 2)
- Quadriculado de fundo de Problemas removido (mesmo motivo do hero). Os brilhos radiais e as duas linhas curvas ficam.
- Rótulos de seção voltaram a ter a classe `c3-rotulo-secao` (perdida na Fase 2) e entram no mesmo fade dos títulos; onde o bloco usa `data-rv` (Operação, Diagnóstico), o rótulo já entra junto com o bloco.
- Teto dos h2 baixado de 52 para 44 px: `clamp(28px,3.6vw,44px)`.
- Medido (linhas do h2, 1440 px): antes Operação 3 e FAQ 4. Com 44 px Operação continuou em 3 no bloco de 720 px; precisava de 780 px, então o bloco do título passou para 800 px e o parágrafo ficou em 720 px: Operação voltou a 2 linhas (1440 e 1280). O FAQ continua em 4 linhas a 1440 e 1280: a coluna do título tem 312 px reais (três colunas flexíveis, 260/400/260 de base) e precisaria de 360 px; aumentar o `max-width` não muda nada, e rebalancear as colunas muda a largura em que o layout quebra (de ~1208 para ~1281 px). Não mexido; pendência abaixo.
- Outras larguras (linhas): 1024 px (36,9 px) Problemas 3, Soluções 3, Operação 2, FAQ 3; 820 px tudo em 1–3; 390 px (28 px) Soluções 3, Operação 3, FAQ 2. Sem erros no console.

## Fase 3: sites-demo e capturas
- `design/demos/` (não publicado): Vértice Contabilidade (institucional), Norte Climatização (serviços), Trama Moda (catálogo com pedido pelo WhatsApp), Grão Café (cardápio digital). Empresas fictícias, cada uma com paleta e fonte próprias (Fraunces, Manrope, Playfair Display, DM Serif), sem fotos: ilustrações em SVG. Sem telefone, endereço nem número de clientes; preços de produto e cardápio são fictícios, só para a tela parecer real.
- `scripts/capturar-demos.mjs` (Chrome via CDP, sem dependências) gera `site/assets/demos/demo-{institucional,servicos,catalogo,cardapio}-{1440,390}-v1.webp`. Pesos: desktop 46–76 KB (meta 120), celular 27–37 KB (meta 60), todos na qualidade 86. Para mudar uma demo: editar, rodar com `v2` e trocar os nomes no template (cache de 1 ano).
- As imagens entram no cartão Sites na Fase 4 (abas Institucional / Serviços / Catálogo / Cardápio), com `loading="lazy"`, width/height e a etiqueta "Exemplo ilustrativo com empresa fictícia.". Até lá ficam no repositório sem uso, dentro da mesma branch.

## Fase 4: Soluções B (trilho contínuo)
- Mesmo pin/ScrollTrigger (com a correção de salto da Fase 2). Cabeçalho: título + abas "01 Sites · 02 Anúncios · 03 Atendimento · 04 Gestão" com linha superior que marca o progresso (substituem as pílulas, a barra e o "01 / 04").
- Cartões de larguras diferentes: Sites até 1160 px, Anúncios 860, Atendimento 600, Gestão 1060.
- Sites: notebook + celular com as capturas da Fase 3 (`loading="lazy"`, width/height, alt com o nome da empresa fictícia) e abas Institucional / Serviços / Catálogo / Cardápio. As outras capturas só são baixadas quando a pessoa passa o mouse, foca ou toca nas abas. Saíram as telas desenhadas em HTML (Aurora Arquitetura, Lar em Ordem, Lume Casa) e os dados `SVC`, `CAT`, `ADS_PATHS`, `solAds`.
- Anúncios: jornada fixa Anúncio → Página de destino (captura da Norte no celular) → Contato ("Vi o anúncio. Vocês instalam split?" / "Instalamos! Posso agendar uma visita?") → Oportunidade ("Instalação de split · Origem: Google · Etapa: orçamento"). Abaixo de 820 px vira linha do tempo vertical.
- Atendimento: conversa + 4 checks em 2 colunas (Mensagem recebida, Solicitação registrada, Agenda atualizada, Equipe avisada), acesos pela simulação que já existia. "Exemplo ilustrativo" passou para o cabeçalho da conversa.
- Gestão: o mesmo painel, sem "Ocultar detalhes"; selo "Dados ilustrativos" → "Exemplo ilustrativo".
- Fundo: `?fundo=claro` (padrão) e `?fundo=grafite`, por variáveis CSS (`--sc-*`) e `data-fundo` na seção. Em grafite, Sites, Anúncios e Gestão ficam #06090B e Atendimento branco, como na prancha. Depois da escolha, sai a outra variante (CSS, `this.fundo`, `data-fundo`).
- Telas baixas com pin (altura < 760 px): cabeçalho e cartões compactos (título até 34 px, abas de 36 px, notebook até 470 px de coluna, sem o parágrafo de Anúncios). Zoom do trilho medido: 1440×900 0,96 (antes 0,92); 1366×657 0,83; 1180×600 0,75 (antes 0,68 com o cartão cortado, agora sem corte). No modo compacto, os textos pequenos da jornada sobem para 13 px e somem a linha da busca e a "Origem". 1024×768 (sem pin): cartões de 498 px de altura (antes da correção das colunas, 937).
- Celular (mobile-native): fileira de abas com `overscroll-behavior-x: contain` e rolagem até a aba ativa; `user-select: none` em botões (rótulo não é selecionado no toque longo). Precisa de teste em aparelho real: deslize do carrossel e da fileira de abas.
- Medido sem erros de console, sem requisições com falha; Tab passa por 15 controles de Soluções sem foco perdido (`scripts/checks/fase3.mjs`). CLS: 1440 0,0028; 390 0,068.
- Revisão de acabamento (impeccable-finish-reviewer), aplicada: a simulação do Atendimento anuncia um status só no fim (antes, cada check virava aviso de leitor de tela); listas com `role="list"` e resumo da conversa para leitor de tela; 18 px entre título e abas no modo compacto; seta direita de Soluções afastada dos pontos de navegação; no celular o CTA de Anúncios fica antes da jornada, botões em largura total e dica "Deslize para o lado para trocar de serviço"; bolha de resposta e aba ativa sem ciano chapado (ciano só como acento); captura da página de destino com fade embaixo; painel de Gestão sem área morta.
- Discordância registrada (revisor x prancha 04): o revisor pediu esmaecer os cartões vizinhos do trilho. A prancha mostra os vizinhos opacos, então ficou como a prancha (o esmaecimento continua só em Problemas).
- Gestão: os números do painel ("+12%", "92%", "R$ 280", "128") já existiam antes da R2 e estão marcados como exemplo. Não mexidos; pergunta no relatório final.

## Decisões e suposições
- "Fundos decorativos dos títulos" = o fundo e a borda das pílulas. Os brilhos radiais das seções não foram mexidos na Fase 2 (a transição B, na Fase 7, trata dos fundos).
- O tamanho maior dos títulos (prancha 09) foi aplicado já na Fase 2 a todos os h2 de seção. Custo medido no trilho com pin: zoom de Soluções a 1440×900 foi de 0,93 para 0,92; a 1180×600 já estava no mínimo (0,68) antes.
- Não há Playwright no repositório: as medições e capturas usam o Chrome via CDP (`scripts/medir.mjs`), que também gera WebP. Nada foi instalado.

## Pendências
- FAQ em 4 linhas a 1440/1280 px com o teto de 44 px (ver Fechamento da R1). Decidir: aceitar, ou dar 360 px à coluna do título (ex.: bases 360/400/220), o que faz as três colunas quebrarem abaixo de ~1281 px em vez de ~1208 px.
- `scripts/checks/verificacao.mjs` falha no fluxo da CLARA depois do reload (caixa de consentimento não encontrada). Já falhava em `c5b2dc5`, antes da L1; o `clara.mjs` sozinho passa. Investigar na Fase 8.
