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

## Decisões e suposições
- "Fundos decorativos dos títulos" = o fundo e a borda das pílulas. Os brilhos radiais das seções não foram mexidos na Fase 2 (a transição B, na Fase 7, trata dos fundos).
- O tamanho maior dos títulos (prancha 09) foi aplicado já na Fase 2 a todos os h2 de seção. Custo medido no trilho com pin: zoom de Soluções a 1440×900 foi de 0,93 para 0,92; a 1180×600 já estava no mínimo (0,68) antes.
- Não há Playwright no repositório: as medições e capturas usam o Chrome via CDP (`scripts/medir.mjs`), que também gera WebP. Nada foi instalado.

## Pendências
- FAQ em 4 linhas a 1440/1280 px com o teto de 44 px (ver Fechamento da R1). Decidir: aceitar, ou dar 360 px à coluna do título (ex.: bases 360/400/220), o que faz as três colunas quebrarem abaixo de ~1281 px em vez de ~1208 px.
- `scripts/checks/verificacao.mjs` falha no fluxo da CLARA depois do reload (caixa de consentimento não encontrada). Já falhava em `c5b2dc5`, antes da L1; o `clara.mjs` sozinho passa. Investigar na Fase 8.
