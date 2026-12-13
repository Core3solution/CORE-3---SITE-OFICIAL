# Redesign R2: registro de andamento

Registro curto para retomar o trabalho se a sessão for interrompida. Branch `redesign-r2` (criada de `lancamento-v1`).
Referências visuais: `design/referencias-r2/` (pranchas escolhidas em 09/12/2026; ver `LEIA-ME.md` da pasta). Quando prancha e prompt divergem, vale o prompt.

## 13/12/2026: trilhos do celular assentam por JS (teste do Gustavo no iPhone)
- **Sintoma:** Hero, Operação e telas de Segmentos paravam no meio do slide no Safari do iPhone.
- **Correção (`site/app.js`):** em todo `[data-trilho]`, sem dedo no trilho, o JS rola suave até o slide mais próximo no `scrollend` ou após 80 ms sem `scroll` (o debounce fica mesmo havendo `scrollend`: no Chrome ele não disparou depois do encaixe). Tocar no trilho cancela a espera e o destino de um toque em aba ou seta.
- **Armadilha:** `site/dc-lite.js` usa `el.__st` para reconhecer nós; gravar outra coisa nesse nome faz o trilho ser recriado e voltar ao slide 1.
- **Prova:** `scripts/checks/assenta-cel.mjs` (360 e 390, toque emulado, `scroll-snap` desligado para imitar o iOS). Antes, os 7 trilhos paravam 122 a 132 px fora do slide; depois, 0. Só o iPhone confirma: assentamento no fim do impulso real, sem tranco, e junto com a barra do Safari recolhendo.

## ESTADO NA PARADA (12/12/2026, noite: M2 com todas as seções no site; parada para o relatório e o teste no iPhone)
- **12/12, noite:** decisões em `docs/mobile-decisoes.md` (`659e678`); "digitando…" ~400 ms (`f8fbfa4`); Operação B-2 (`4b16f33`); Segmentos B (`38fc41a`); menu, FAQ e rodapé (commit "Mobile M2: menu, FAQ e rodapé…"). Desktop 0 diferenças em cada um.
- **Textos novos que não entraram (aguardam aprovação):** "Etapas da Marina", "Etapa N, <nome>", "Quadro de oportunidades: Marina está em <grupo>" (Operação); "Tela anterior" / "Próxima tela" (setas de Segmentos: usam a legenda da tela de destino).
- **Pendente de decisão:** rótulos novos do rodapé também no desktop (quebra o "0 diferenças"); exceção dos 12 px nos recortes de Soluções (são imagens: subir o selo "Novo" e o aviso do topo da Trama Moda exige recapturar a demo com nome novo); Operação no menu; `viewport-fit=cover`.

**Parada anterior (12/12, tarde: M2 parada depois da CLARA A, esperando o teste do teclado no iPhone)**
**Tudo na branch `redesign-r2` (PR #6), com push. Nada foi mesclado; `main` e `lancamento-v1` intocadas.**

- **M2 no site:** Hero B (`70f736e`), planeta só no hero (`7b8e1ec`), Problemas B (`4aed663`), Soluções B (`1bbd106`), correções do vídeo do iPhone (`33972b8`), Emenda B (`5eb479b`) e CLARA A com teclado (commit "Mobile M2: CLARA A…"). Checagem da grade `scripts/checks/grade-cel.mjs` (`8324a55`).
- **Esperando do Gustavo:** testar no iPhone a CLARA com o teclado (abrir pelo convite, campos com "Próximo", erro de nome, autorização fora de vista, telefone colado e preenchido pelo iOS, Voltar do aparelho), o slide 4 e o balão do Hero (causa provável corrigida, só o aparelho confirma) e a Emenda B.
- **Decididas em 12/12 (ver `docs/mobile-decisoes.md`):** "digitando…" em ~400 ms no celular (medido 399-410 ms a 390; desktop 1150 ms, igual à base; `scripts/checks/digitando.mjs`); "Suas respostas (N)" não entra; botão do convite "Solicitar diagnóstico"; "Fechar diagnóstico" só para leitor de tela.
- **Rodapé (só proposta, nada mudou):** links de Soluções com os 4 nomes da seção e tirar o "Dúvidas" repetido.
- **Próximo passo:** Operação B (prancha 04, B-2 se aprovada), Segmentos B, FAQ/rodapé/menu. Em cada seção: `grade-cel.mjs` (0 vazios > 40 px e 0 bordas fora dos 20 px) e `desktop-igual.mjs` contra a base.
- Base para comparar o desktop: `git archive 5c6e0d8 site` em `%TEMP%/core3-base/5c6e0d8` (refazer se o TEMP for limpo).

**Histórico (10/12, M0 e M1):**
- **M0 concluída:** `075ec92` (planeta pelo nome, some o retângulo preto) e `4021758` (sem o fio abaixo de 820 px; WhatsApp do hero com 44 px de toque). Desktop provado igual ao `156ff5f` a 1440 e 1024.
- **M1** (concluída depois, em `af5f81d`). Na parada de 10/12 já existia:
  - auditoria das 7 frentes feita (resultado só no diário do workflow, fora do repositório: `~/.claude/projects/c--Users-Gustavo-CORE-3---SITE-OFICIAL/b1791e13-4a74-49ac-ad57-37a7f8d88cff/subagents/workflows/wf_ccfc7262-8d4/journal.jsonl`);
  - pranchas `design/referencias-mobile/01-hero.html` a `07-faq-rodape-menu.html` escritas (Hero e CLARA com A/B);
  - revisão adversarial: **04 Operação e 07 FAQ/rodapé/menu aprovadas**; **05 Segmentos reprovada**, correção interrompida no meio (o arquivo pode estar parcialmente corrigido); **01, 02, 03 e 06 sem revisão concluída**;
  - ferramenta `design/referencias-mobile/ferramentas/medir-prancha.mjs` (mede cada `[data-quadro]` e gera prints WebP).
- **Falta na M1:** terminar as revisões (01, 02, 03, 06) e a correção da 05; eu mesmo olhar cada prancha; gerar os prints 390 em WebP (`node design/referencias-mobile/ferramentas/medir-prancha.mjs design/referencias-mobile/NN-x.html design/referencias-mobile/prints`); criar `design/referencias-mobile/index.html` e `LEIA-ME.md`; tabelas da auditoria por seção e uma linha de recomendação por seção; commit e push; subir o servidor; **parar e esperar a escolha do Gustavo**.
- **Próximo passo exato:** retomar o workflow com `Workflow({scriptPath: "<sessão>/workflows/scripts/mobile-m1-auditoria-pranchas-wf_ccfc7262-8d4.js", resumeFromRunId: "wf_ccfc7262-8d4"})` (só funciona na mesma sessão; em sessão nova, ler o `journal.jsonl` acima e rodar só as revisões de 01, 02, 03, 06 e a revisão/correção da 05). Depois, os itens de "Falta na M1" acima. Servidor para o celular: `python -m http.server 8080 --bind 0.0.0.0 --directory .` na raiz e abrir `http://192.168.15.9:8080/design/referencias-mobile/` (o Wi-Fi do PC está como rede **Pública** no Windows; mudar para Privada antes).

**Desktop (Fases 5 a 8, já concluídas):**
- Fase 5 `cf82bc6`: Problemas fechada (pin só com altura >= 700 px; setas só a partir de 1180 px).
- Fase 6 `85fe28c`: Operação B e Segmentos B.
- Fase 7 `265a96c`: Hero A (ecossistema da própria CORE 3) e Transição B (fio ciano nas divisas).
- Fase 8 (commit "Fase 8: …"): revisão final, `verificacao.mjs` corrigido, CLS da CLARA, cabeçalho a 820 px e proposta do DESIGN.md em `docs/proposta-design-md-r2.md` (não aplicada).

Prévia: https://deploy-preview-6--core3-site-oficial.netlify.app (atualiza sozinha com o push).

**Próximo passo, do Gustavo:**
1. Abrir a prévia no celular de verdade e no desktop.
2. Responder as Pendências (fim deste arquivo) e as "Decisões tomadas sem o usuário".
3. Aprovar ou não a proposta do DESIGN.md.
4. Só então decidir o merge (nenhum merge foi feito).

**Como medir** (na raiz do repositório; nada a instalar):
- `CHECK=<check.mjs> node design/rascunhos-r2/par.mjs <rotulo> [larguras]` roda um Chrome e um servidor por largura em paralelo (1440, 1366, 1180, 1024, 820, 390 e 360, ou `LxA`; `OFF=20` para rodar dois de uma vez; `REDUCE=1` para movimento reduzido). Saída em `%TEMP%/core3-medicoes/<rotulo>/`.
- Verificação completa (menu, Tab, CLARA depois do reload): `CHECK=scripts/checks/verificacao.mjs`.
- Checks das fases em `design/rascunhos-r2/checks/` (`f6.mjs`, `f7.mjs`, `f7-quadros.mjs`, `f8-cab.mjs`, `prob.mjs` etc.).
- No servidor local o envio da CLARA dá 501 (o servidor não aceita POST); o envio real é pelo Netlify Forms. Não é erro do site.
- `design/rascunhos-r2/gen_prob.py`, `gen_f6.py` e `gen_hero.py` já foram aplicados: **não rodar de novo**, apagariam as correções posteriores.

## MOBILE: redesenho abaixo de 820 px (a partir de 10/12/2026)
Regras: toda mudança fica em `@media (max-width: 819.98px)` ou no ramo `isMobile` do app.js; o desktop (>= 820 px) não muda. Prints em `design/referencias-mobile/prints/`.

### Mobile M2: implementação das pranchas escolhidas (a partir de 11/12/2026)
Escolha do Gustavo (11/12): Hero B, Problemas B, Soluções B, Operação B (quadro de oportunidades sempre visível e acompanhando a etapa, proposta antes), Segmentos B, CLARA A, prancha 07 como está. Os "menores" das revisões entram, menos o CTA novo da Operação; texto que não existe no site precisa de aprovação antes. Ordem: Hero → Problemas → Soluções → Operação → Segmentos → CLARA → FAQ/rodapé/menu, um commit e um push por seção, parando depois do Hero para o teste no iPhone.
Regra das variantes B: slide com a largura inteira, indicador de posição, nada do próximo slide aparecendo; deslize e abas funcionando; sem animação de troca com movimento reduzido; 44 px nas abas e setas.
Prova do desktop a cada seção: `scripts/checks/desktop-igual.mjs` (retrato de cada elemento, com posição e estilo calculado, a 1440 e 1024 com movimento reduzido, comparado com o `af5f81d`). Controle: duas rodadas do mesmo site dão 0 diferenças.

- **Hero B.** Abaixo de 820 px o palco de quatro camadas e a legenda saem (`display:none`); entram as abas 1-4 (botões de 48 px, `aria-current="step"`), os pontos com "N / 4" e o trilho com `scroll-snap` (slide = largura da tela, o seguinte começa 20 px fora dela). O bloco novo fica dentro do `sc-if isMobile` que já existia (o do planeta): o desktop não ganha nenhum nó. Aba tocada rola com `smooth` (com movimento reduzido, direto); o deslize atualiza a aba e os pontos por um ouvinte de scroll em captura (`heroSync`). Sem animação de entrada no celular.
  - Textos: só os que já existem (legenda, parágrafo para leitor de tela, anúncio, falas da CLARA, quadro de oportunidades). O "deslize" da prancha ficou de fora (texto novo).
  - Planeta: a regra global `img{max-width:100%}` limitava a imagem a 100% da largura (o planeta nunca teve os 240%); agora `max-width:none`, faixa de 150 px, como na prancha. O clone do "mundo" copia o estilo inline e continua igual.
  - WhatsApp a 14 px, sempre em 2 linhas (`max-width:17em`): em uma linha na fonte reserva e duas na Inter, ele empurrava o trilho 20 px quando a fonte chegava (CLS 0,0323 → 0,0153 a 390; base 0,0155).
  - Medido (`scripts/checks/hero-b-cel.mjs`, 390 / 360 / 412): hero 1692 → 1006 / 1020 / 990 px (1,19 a 1,21 tela); um slide visível em todo passo, sobra 0; deslize por toque 1→2→1 sem rolar a página; aba 3 → passo 3; com movimento reduzido a aba chega ao passo em menos de 40 ms; mudar a altura da janela (barra do Safari) não troca o passo; texto < 14 px: 0; botões de 52 px; sem estouro lateral.
  - Desktop: 1440 com 1062 elementos e 1024 com 1032, 0 diferenças. `verificacao.mjs` a 390, 360, 768 e 1440: menu, Tab (as abas entram depois do WhatsApp), CLARA de ponta a ponta; único erro é o 501 do POST no servidor local.
  - Print: `design/referencias-mobile/prints/m2-hero-antes-depois.webp`.
  - **Precisa do iPhone:** deslize do trilho (headless só valida com eventos de toque sintéticos), a camada fixa do planeta (M0) e o toque nas abas.

- **Exigências do Gustavo depois do teste no iPhone (11/12), valem para toda a M2:** (1) CLARA com teclado: folha presa à área visível real, sem rolagem aninhada, campo e pergunta à vista, Voltar e Enviar acima do teclado, print antes de implementar; (2) nenhuma caixa, slide ou cartão mais alto que o conteúdo, vazios > 40 px reportados a 360/390/412; (3) grade única: uma margem lateral, texto de cartão na mesma borda, mesmo espaçamento e escala de títulos, tabela de desvios por seção; (4) planeta não passa atrás de texto no celular.
- **Grade (decisão, para aprovar):** margem única de **20 px** (`--cel-m`); faixas de exemplo (recortes de site, painel, oportunidade) vão de ponta a ponta e o texto delas fica na mesma linha de 20 px; bolhas e pílulas contam como ilustração. Seções com **52 px** em cima e embaixo (o hero também, por `hsPadY`). h2 28 px em todas; h3 do celular Inter 22 px. Medido com `scripts/checks/grade-cel.mjs` (`CHECK=scripts/checks/grade-cel.mjs node design/rascunhos-r2/par.mjs <rotulo> 360,390,412x915`).
- **Trilhos com a altura do slide da vez:** `data-trilho="<chave do estado>"` + `trGo` / `trSync` / `trAltura` (ResizeObserver) no app.js, para Hero B e Problemas B. Antes, o slide mais baixo ficava com o vazio do mais alto (até 206 px).
- **Planeta só no hero:** abaixo de 820 px o `setupWorld` não cria mais a camada fixa; o planeta fica na faixa de 150 px que fecha o hero. Antes passava atrás de texto em Problemas, Operação (79/31/17) e Diagnóstico; depois, em nenhuma seção. O código do clone fica (volta com uma linha).
- **Problemas B.** Abas 01-04 (2×2, 48 px, `aria-pressed`), "Problema N de 4" com pontos, trilho com os 4 problemas (`inert` nos de fora), cada um com hoje → "Como resolvemos" → exemplo → CTA, e "Anterior / Próximo: <nome>" no fim (traz as abas de volta à tela). Busca de Clientes estática. Legenda "Vértice Contabilidade. Exemplo ilustrativo." vem da prancha aprovada.
  - Medido (`scripts/checks/prob-b-cel.mjs`): seção de 1694 a 1954 px (2,0 a 2,3 telas); sobra 0 em todos os slides; um slide visível; deslize por toque 1→2→1 sem rolar a página; sem texto < 14 px, alvo < 44 px ou estouro. Prints `prints/m2-problemas-1..4.webp`.
- **Soluções B.** Quatro serviços empilhados sobre o branco, sem cartão; "Ver exemplo" (`aria-expanded`) abre o exemplo no lugar: Sites com tipo de site (troca a imagem), Anúncios com a jornada de 4 passos, Atendimento já no estado final com "Simular de novo" (sem disparo automático), Gestão com os 6 módulos. Links `#sol-*` do rodapé abrem e rolam até o serviço. O "Ver como fica no computador" ficou de fora.
  - Medido (`scripts/checks/sol-b-cel.mjs`): fechada 1,5 tela; Sites aberto 2,5; Anúncios aberto 3,2 (a prancha já previa passar de 2,5); Atendimento 2,2; Gestão 2,4. Prints `prints/m2-solucoes-*.webp`.
- **Correções do vídeo do iPhone (12/12, etapa 1).**
  - Hero, títulos em alturas diferentes (causa medida): o trilho tinha altura fixa (`trAltura`) e `overflow-x:auto`, o que deixa o `overflow-y` em `auto`; nos slides 1-3 sobravam 17-23 px de rolagem vertical, que um deslize na diagonal no iPhone usa. Agora `overflow-y:hidden` (como já era em Problemas); o título fica a 584 px nos 4 passos.
  - Hero, slide 4 parando ~20 px à esquerda e balão do slide 3 na borda: o Chrome não reproduz (fim da rolagem = início do slide 4, balão a 20 px). Causa provável, só o iPhone confirma: o `gap:20px` do trilho em contêiner com snap no WebKit. Problemas, que para certo no vídeo, não tem `gap`. O Hero passou a usar a mesma estrutura (slide de 100% com o próprio padding de 20 px, sem `gap`). Passos agora em 0/390/780/1170 a 390.
  - Problemas 4: "Próximo" desabilitado virou "Ver soluções" (rola até `#solucoes`).
  - Atendimento: durante a simulação o botão mostra "Simulando..." com `aria-disabled` (o foco fica no botão; `simulateAuto` ignora o toque) e volta a "Simular de novo".
  - Texto < 14 px nos recortes de site (print de 390 px de ponta a ponta: tamanho na tela = demo × largura/390), só medido: Trama Moda, aviso do topo 12 px (11,1 a 360), número do carrinho 12 px, chips Todas/Vestidos/Blusas/Calças/Acessórios 13 px (12 a 360), selo "Novo" 11,5 px em caixa alta (10,6 a 360); Grão Café, descrição "Curto e encorpado…" 13 px (12 a 360).
- **Emenda B (aprovada em 12/12, etapa 2).** Abaixo de 820 px o `setupFio` não cria mais o degradê nem o fio: em cada divisa escuro/claro entra só um `.c3-traco` (traço ciano de 40 px na margem de 20 px, no último pixel antes da divisa, com o ponto de 9 px). O ponto acende uma vez quando a divisa passa de 60% da tela (opacidade e escala, 0,35 s) e continua aceso se as divisas forem refeitas; com movimento reduzido, aceso desde o início. Medido a 390: 6 divisas (Soluções, Operação, Segmentos, Diagnóstico, FAQ, Contato), apagadas ao carregar, nenhuma acesa a 70% da tela, todas a 50%, voltar não apaga; 0 degradês. Desktop: 0 diferenças a 1440 e 1024.
- **CLARA A com teclado (etapa 3, 12/12; prancha 06-A + protótipo 09 aprovados).** Abaixo de 820 px a seção vira convite (rótulo, título, retrato com selo, os 3 fatos, "Solicitar diagnóstico", etapas) e a conversa abre numa folha de tela cheia (`role=dialog`). O wrapper do desktop sai com `display:none!important` (classe `c3-dg-desk`); o bloco novo é o último filho da seção, dentro de `sc-if isMobile`: o desktop não ganha nó.
  - Folha: altura e topo = `visualViewport` (variáveis `--fl-h`/`--fl-y` no `<html>`; teclado em `html[data-c3-tec]`). O dc-lite reescreve o `style` e os atributos da folha a cada render, por isso nada disso fica no próprio elemento. Página travada (`body` fixo, volta ao mesmo ponto com `scroll-behavior` desligado na hora), resto da página `inert`, `history.pushState` (o Voltar do aparelho fecha), Esc e X fecham, Tab preso. `handleScroll` e `onResize` param enquanto a folha está aberta (com o body fixo, `scrollY` = 0) e rodam de novo ao fechar; passou para 820 px ou mais, a folha fecha. Meta viewport com `interactive-widget=resizes-visual` (no Android o teclado encolhe só a área visível, como no iOS).
  - Passo 5: pergunta presa no topo do miolo com degradê; o campo em foco é levado para baixo da pergunta **e do degradê** (`flFoco`; antes o rótulo ficava sob o degradê) e acima do rodapé; os campos começam 16 px abaixo da pergunta. Enter anda para o próximo campo; no e-mail (`enterkeyhint="send"`) envia. Telefone com `type="tel"`, `inputmode="tel"` e máscara (00) 00000-0000 / (00) 0000-0000 que aceita "+55…", o preenchimento do iOS e "0" de longa distância, com o cursor no mesmo dígito. E-mail com `type="email"`. Erro de campo embaixo do campo (`aria-invalid`, ícone), com foco nele; autorização fora de vista ao enviar: o miolo rola até ela e o erro aparece embaixo; erro sem campo no topo do rodapé, com foco no grupo que falta. Fim na folha: confirmação, e o resumo (7 linhas) com rótulo em cima e valor embaixo, na largura inteira.
  - Envio: o mesmo `dNext` → `finishDiag` → `leadData` do desktop; os nomes dos campos do Netlify Forms não mudam (o check compara o POST com `site/__forms.html`: 18 campos, 0 faltando, 0 sobrando).
  - Medido (`scripts/checks/clara-a-cel.mjs`, 390/360/412, e 390 com movimento reduzido): 0 falhas; convite 668/668/644 px (0,79/0,90/0,70 tela), topo 52; nenhum texto < 14 px (fora as etiquetas de 12 px em caixa alta), nenhum alvo < 44 px, só o miolo rola, nada fora da tela. Com o teclado (497/400/500 px de área visível): folha com a altura da área visível, rodapé acima do teclado, rótulo do telefone inteiro abaixo da pergunta, folha acompanha o offsetTop de 100 px. Fechar pelo X, pelo Voltar e pelo Esc: página no mesmo ponto, foco de volta no botão, sem `inert` sobrando. Hero e Segmentos abrem a folha sem rolar a página. `verificacao.mjs` abaixo de 820 px passou a deixar o fluxo da CLARA para o `clara-a-cel.mjs`. Desktop: 0 diferenças a 1440 e 1024.
  - **Só o iPhone confirma:** altura real do teclado e da barra de preenchimento; se a folha acompanha o deslize do Safari sem tremer; travamento do body sem pulo; o Voltar por gesto; o teclado numérico e o preenchimento automático do telefone.
- **Operação B-2 (12/12; prancha 04, quadro B-2).** Abaixo de 820 px a lista de passos, a dica e o painel do desktop saem (`display:none!important`); entra o bloco `.c3-om` (último filho de `.c3-op-esq`, dentro de `sc-if isMobile`): Marina, nota, abas 1-5 (48 px, `aria-pressed`, nome da etapa só para leitor de tela, com o texto que já existe), trilho com o texto da etapa (`data-trilho="omStep"`, deslize e abas dão no mesmo estado), quadro de oportunidades sempre à mostra (faixa de ponta a ponta, texto real), "Etapa anterior / Próxima etapa" (desligados nas pontas) e "Fluxo ilustrativo…". A Marina entra em Novo contato na etapa 3, vai a Proposta na 4 e a Fechado na 5 (como no desktop); o grupo dela fica com o título em ciano e o cartão entra com opacidade e 6 px (200 ms; sem animação com movimento reduzido). Nas etapas 1 e 2 a vaga dela em Novo contato fica reservada (invisível): o quadro e os botões não se movem em nenhuma troca. Mercado em linhas "número + frase" (38 px), título do bloco em 20 px e a fonte (14 px) colada aos números; a fonte do desktop, que junta as duas frases, fica escondida no celular e uma cópia só com a fonte entra no fim (sem texto novo).
  - Desvios da prancha: quadro de ponta a ponta em vez de cartão com borda (regra da grade: texto na margem de 20 px; o ponto da Marina fica na margem); entre itens do quadro 4 px e grupos com 10 px (prancha 6 e 12) e mercado a 36 px do fluxo (prancha 48), para não passar de 40 px de vazio; todos os slides com a altura do mais alto (sobra 0 medida), para os botões não andarem.
  - Textos novos da prancha que **não** entraram (aguardam aprovação): "Etapas da Marina" (rótulo das abas), "Etapa N, <nome>" (no lugar, o leitor ouve "N. <nome>" com textos que já existem) e "Quadro de oportunidades: Marina está em <grupo>".
  - Medido (`scripts/checks/op-b-cel.mjs`, 360/390/412 e 390 com movimento reduzido): seção 1501/1479/1458 px (1,78/1,75/1,59 tela; antes 1560 a 390); quadro com a mesma altura nas 5 etapas; topo dos botões igual nas 5; um slide visível; sobra 0; deslize por toque 1→2→1 sem rolar a página; aba 4 → Proposta; "Próxima etapa" → Gestão/Fechado; texto < 14 px só o "M" decorativo do avatar (12 px, `aria-hidden`, como na prancha); alvos < 44: 0; estouro 0. Grade: 0/24 desvios, 0 vazios, topo 52, base 54 (os 52 px até a caixa do texto; os 2 px a mais são a entrelinha da última linha). Desktop: 0 diferenças a 1440 e 1024. Prints `prints/m2-operacao-1,3,4,5.webp`.
  - **Só o iPhone confirma:** deslize do trilho da etapa sem puxar a página na diagonal; toque nas abas de 48 px de largura ~66 px; a entrada do cartão sem tremer.
- **Segmentos B (12/12; prancha 05, quadro B).** Só CSS no `@media` do celular sobre o DOM do desktop, mais um `sc-if isMobile` como último filho de cada dia (pontos, "n / 3", setas de 44 px): o desktop não ganha nó. Os 4 segmentos em lista vertical (Orbitron 20, linhas de 56 px, `aria-orientation` vertical também no celular), "Seu segmento não está aqui?" logo abaixo, o painel preto sai (o branco da seção é a superfície), "Um dia na …" em Inter 22, intro, nota "Exemplo ilustrativo" antes das telas, as 3 telas num trilho (`data-trilho="sgT0..3"`, uma por vez, altura da tela da vez) e o CTA preto de 52 px no fim. A dica "Deslize para ver as três telas" sai (o contador e as setas fazem esse papel). Trocar de segmento volta à tela 1.
  - Telas: faixa de ponta a ponta com o texto na margem de 20 px (a prancha tinha cartão com padding: texto a 40 px e altura esticada à tela mais alta, até 90 px vazios em Clínicas). Nada com cara de controle: opções em texto com a escolhida preenchida, "Confirmar horário"/"Enviar pedido"/"Fazer pedido" como rodapé da tela, selos como texto com ✓, linhas com fio. Marca em 12 px caixa alta (exceção dos mockups); o resto de 15 a 18 px.
  - Setas: o nome é a legenda da tela de destino (ex.: "Confirmação por mensagem"), sem texto novo; "Tela anterior" / "Próxima tela" da prancha não entraram. A seta "→" do CTA passa a branca no celular (a cor da classe `c3-fundo-branco`, #0E7490, ficava com pouco contraste no preto).
  - Medido (`scripts/checks/seg-b-cel.mjs`, 360/390/412 e 390 com movimento reduzido): seção de 1045 a 1230 px conforme segmento e tela (1,24 a 1,66 tela; antes 986 com 15 textos < 14 px e vizinha cortada); em todas as 12 telas: uma visível, nenhuma cortada, sobra 0, nenhuma aba cortada (menor 56 px), texto < 14 px 0, alvos < 44 px 0, estouro 0; deslize por toque 1→2→1 sem rolar a página; seta próxima → 2 / 3. Grade (`grade-cel.mjs` com `ANTES` tocando cada aba): 0/13 desvios, 0 vazios, topo/base 52/52 nos 4 segmentos e nas 3 larguras. Desktop: 0 diferenças a 1440 e 1024. Prints `prints/m2-segmentos-*.webp`.
  - **Só o iPhone confirma:** deslize do trilho das telas e da página na diagonal; a troca de altura do trilho entre telas (transição de 0,25 s) sem tremer.
- **Menu, FAQ e rodapé (12/12; prancha 07).**
  - Menu (só existe no celular): camada de tela cheia abaixo do cabeçalho (`100dvh - 64`, fundo #03070C), links de 22 px em linhas de 56 px, a seção atual com `aria-current` e o traço ciano, "Fale com a Clara" e os atalhos WhatsApp e E-mail no pé (com a safe-area). A página atrás fica travada como na folha da CLARA (body fixo; o cabeçalho passa a `fixed` enquanto o menu está aberto, porque o `overflow:hidden` no `html` tirava o sticky do cabeçalho) e volta ao mesmo ponto. Foco no 1º link, Tab preso entre o botão e o menu, Esc fecha e devolve o foco, link fecha e rola até a seção, "Fale com a Clara" solta a trava antes de abrir a folha. Botão com `aria-controls`.
  - FAQ: perguntas começam fechadas no celular (`faq` = -1 abaixo de 820 px; o desktop continua com a 1 aberta), lista com fios de 1 px no branco, linha inteira de 64 px, pergunta a 17 px e resposta a 16/1,6, +/− em CSS. Ao abrir uma pergunta com outra aberta acima, a tocada fica no mesmo lugar da tela. "Ainda com dúvidas?" sem o cartão preto, WhatsApp preto e e-mail em contorno, 52 px. Classes novas no template (`c3-fq-*`) só servem ao CSS do celular.
  - Rodapé: o do desktop sai no celular (`c3-ft-desk`); entra um bloco próprio (último filho, `sc-if isMobile`) com 4 grupos recolhíveis (`details`, fechados), links de 44 px a 16 px, ícones de 48 px com 12 px entre eles (Instagram, WhatsApp e o e-mail), copyright e Política a 14 px, safe-area no pé. **Proposta aprovada aplicada só no celular:** Soluções com "Sites profissionais", "Anúncios e tráfego pago", "Atendimento e digitalização" e "Gestão empresarial" (cada um abre o seu serviço em Soluções), um só "Dúvidas" (Atendimento). O rodapé do desktop continua com os rótulos antigos para manter 0 diferenças; levar a proposta ao desktop é decisão pendente.
  - Trilhos da Operação e de Segmentos com `tabindex="-1"`: sem nada focável dentro, o Chrome punha o trilho na ordem de Tab (as abas, setas e botões já o movem).
  - Medido (`scripts/checks/fim-cel.mjs`, 360/390/412 e 390 com movimento reduzido): menu a 64 px com a altura da tela, cobre a página, foco no 1º link, linhas de 56 px, pé acima da safe-area, Tab e Shift+Tab presos, Esc volta ao mesmo ponto (1200 → 1200) com o foco no botão, link "Dúvidas" leva o FAQ a 64 px; FAQ com 0 abertas no início, linhas de 64 px, abrir a 3 com a 2 aberta deixa a 3 no lugar (0-1 px); rodapé com 4 grupos fechados, 1 "Dúvidas", ícones de 48 px, links de 44 px, grupo aberto continua aberto depois de rolar, "Gestão empresarial" abre o serviço e rola até ele (72 px); texto < 14 px 0, alvos < 44 px 0, estouro 0. Grade: FAQ 0/15 desvios, 0 vazios, 52/52; rodapé 2/33 (o 2º e o 3º ícone da fileira, a 80 e 140 px), 0 vazios, 53/54. Desktop: 0 diferenças a 1440 e 1024. `verificacao.mjs` a 390 e 360 sem exceção e sem `div` na ordem de Tab. Prints `prints/m2-menu.webp`, `m2-faq.webp`, `m2-rodape.webp`.
  - **Só o iPhone confirma:** menu com `100dvh` e as barras do Safari, trava sem pulo e volta ao mesmo ponto, safe-area do pé (precisa de `viewport-fit=cover` na meta do viewport, que o site não tem: sem ela o `env()` vale 0), `details` do rodapé no WebKit.
- **Grade, antes (`5c6e0d8`) → depois, a 360/390/412** (desvios = bordas a mais de 1 px dos 20 px, sem contar texto centralizado):

| Seção | Desvios antes | Desvios depois | Vazios > 40 px antes | depois | Topo/base antes → depois |
|---|---|---|---|---|---|
| Hero | 0/9 | 0/9 | 50 (só 360) | 0 | 24/0 → 24/0 |
| Problemas (os 4) | 6/10 | 0/19 | 50 (390) | 0 | 40/40 → 52/52 |
| Soluções (fechada e cada exemplo) | 7/15 | 0/18 a 0/31 | 146 a 176 | 0 | 40/40 → 52/52 |
| Operação (B-2, etapa 1) | 5/9 | 0/24 | 64 | 0 | 52/54 → 52/54 |
| Segmentos (B, os 4) | 0/8 | 0/13 | 73 (92 a 412) | 0 | 52/62 → 52/52 |
| Diagnóstico (ainda antiga) | 9-10/18 | igual | 0 | 0 | 52/52 |
| FAQ (prancha 07) | 8/15 | 0/15 | 0 | 0 | 52/52 → 52/52 |
| Rodapé (prancha 07) | 17/34 | 2/33 (ícones 2 e 3 da fileira) | 0 | 0 | 41/28 → 53/54 |

  - O que falta nas seções antigas: Operação, passos a 42 px e vazio de 64 px nas colunas vazias do quadro; Segmentos, 73-92 px entre "10h" e "Confirmar horário" no mockup; Diagnóstico, itens e opções a 37 px; FAQ, perguntas a 39 px (padding do cartão); rodapé, topo 41 e base 28. Entram nas próximas seções da M2.
- **CLARA com teclado (protótipo, prancha 09).** Folha com `height` = `visualViewport.height` e `translate` = `visualViewport.offsetTop` (o teclado do iOS não muda a janela, só a área visível); página travada por trás (`position:fixed` no body, volta ao mesmo ponto ao fechar); só o miolo rola; com o teclado o cabeçalho vira uma linha (sem avatar, 79 → 56 px), a pergunta fica presa no topo do miolo com um degradê embaixo, o campo em foco vai para logo abaixo dela; rodapé com "← Voltar" e "Enviar solicitação" sempre acima do teclado; `enterkeyhint` next/done; `interactive-widget=resizes-visual`.
  - Teste (`design/referencias-mobile/ferramentas/teclado-sim.mjs`): `visualViewport` falso no Chrome; 390 (797 → 497 px), 360 (720 → 400), 412 (839 → 500) e pior caso de 380 px; teclado fechado, foco no nome, erro "Informe seu nome." com teclado, foco no telefone, foco no e-mail com o Safari deslizando (offsetTop 100). 19 estados passam.
  - **Só o aparelho confirma:** altura real do teclado e da barra de acessórios (e da barra de preenchimento automático / senhas); se o iOS desliza a tela ao focar (offsetTop) e se a folha acompanha sem tremer; barras do Safari aparecendo e sumindo; travamento do body sem pulo de rolagem; efeito elástico nas pontas do miolo; girar o aparelho com o teclado aberto; teclado numérico do telefone; Chrome do iPhone (WebKit, mesmo comportamento esperado).

### Mobile M0: bugs objetivos (sem redesenho)
- **Bug 6, retângulo preto com o planeta (causa encontrada).** O `setupWorld` pegava a primeira imagem `hero-horizon` do `#inicio`. No desktop é o `#c3horizon` (a faixa); no celular, desde a Fase 7, passou a ser a arte do mini-site da CORE 3 dentro do notebook (104×59 px, fundo preto, sem `screen`). O código clonava essa arte e a prendia como camada fixa da página: era o retângulo. Ao mesmo tempo, o "mundo" do celular deixou de funcionar e a arte sumia do mini-site.
  - Correção: o planeta é escolhido pelo nome (`#c3horizon` no desktop, `img[data-mundo]` no celular).
  - Medido (emulação de iPhone 13: 390×844, DPR 3, UA do Safari iOS): a camada fixa passou de 104 px sem blend para a faixa de 390 px com `screen`; a arte do mini-site volta a aparecer.
  - O Chromium pinta a camada atrás dos cartões. O Safari a mostrou por cima dos títulos, e isso não se reproduz no Chromium: **confirmar no iPhone**.
  - Prints: `m0-planeta-antes-depois.webp` (camada destacada em vermelho só para o diagnóstico) e `m0-mundo-problemas-antes-depois.webp`.
- **Bug 7, fio e traços na borda.**
  - O fio fica 40 px antes da margem no desktop; no celular a margem é de 20 px. Ele ficava a 8 px da borda, com o ponto e o halo até 19,5 px (colado no texto), e passava por cima dos trilhos e do logo do rodapé. Abaixo de 820 px o fio sai e fica o degradê da divisa. Print: `m0-fio-antes-depois.webp`.
  - Os traços verticais medidos na borda direita são as bordas dos cartões seguintes dos carrosséis (Problemas, Soluções), cortados com texto truncado, e a fileira de abas cortada a seco. Isso é o item 4 do diagnóstico (carrossel) e se resolve na M2, com o cartão na largura inteira. Não mexido no M0.
- **Bug 9, alvos de toque.**
  - A regra da Fase 3 (`::after` invisível de 44 px, `index.html:396-397`) já dava 44 px às opções da CLARA, "← Voltar", abas, Instagram, WhatsApp e "Política". Os links empilhados do rodapé ganham 44 px no toque desde a regra `(hover:none) and (pointer:coarse)`.
  - Medido por teste de toque ponto a ponto (`elementFromPoint`): 25 de 27 controles com 44 px efetivos. O único abaixo de verdade era o WhatsApp do hero (32 px), que ganhou o mesmo `::after` (há 20 px livres acima e abaixo). Depois: 26 de 27; o restante ("Clientes" de Gestão) estava fora da tela no trilho e tem o mesmo CSS dos irmãos, que passam.
- **Desktop sem mudança:** comparado com o `156ff5f`. Mesmos 1036 (1440) e 1006 (1024) elementos, com a mesma posição e estilo; as únicas diferenças de 1 px estão dentro de animações em andamento do hero. O "mundo" do desktop tem o mesmo estilo nas duas versões. Os prints ao pixel com movimento reduzido variam tanto entre duas rodadas do próprio `156ff5f` quanto entre `156ff5f` e M0.
- `verificacao.mjs` a 390, 360 e 1440: menu, Tab, CLARA de ponta a ponta, sem estouro, sem exceções; o único erro é o 501 do POST no servidor local.
- **Decisão sem o usuário:** tirar o fio no celular (reversível). Descartado: manter e mover (não há margem livre de 40 px a 390). A prancha da M1 pode propor um fio próprio do celular.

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

## Fase 5: Problemas (pranchas 02 e 03)
- Um cartão por problema (Presença, Clientes, Atendimento, Gestão), com os títulos externos "Como sua empresa está hoje" e "Como resolvemos" e uma seta ciano entre os dois lados. O lado "hoje" tem uma cena (busca, mensagens soltas, planilhas); o lado "como resolvemos" tem título, texto, três benefícios, um visual "Exemplo ilustrativo." e o CTA, que abre a CLARA como antes.
- Clientes: título e resposta do prompt; a busca alterna "dentista / imobiliária / conserto de ar-condicionado / restaurante perto de mim" (CSS, só opacidade e transform, 10 s); com movimento reduzido fica só a primeira. Resultados "Concorrente A/B/C" e "Sua empresa · não aparece"; do lado da solução, anúncio "Sua empresa · Patrocinado" e a conversa "Vi seu anúncio. Vocês atendem na minha região?" / "Atendemos! Posso te enviar um orçamento?".
- Presença usa a captura da Vértice (Fase 3) no notebook; Atendimento e Gestão, conversa e painel desenhados, sem números.
- Cabeçalho como a prancha: título à esquerda, abas à direita com uma linha de 2 px de progresso embaixo (saiu a barra larga com "01 / 04"). As abas mantêm o peso da fonte ao trocar (antes a troca de peso mexia a largura e empurrava as vizinhas: CLS 0,13 → 0,07 a 390, igual à Fase 4).
- Abaixo de 1180 px (sem pin) cada problema vira um cartão só, "hoje" em cima e "como resolvemos" embaixo; de 820 a 1179 px o texto de "hoje" fica ao lado da cena. Abaixo de 820 px: sem lista de benefícios nem linhas de check, cena de Clientes lado a lado (anúncio → conversa), CTA em largura total, "Deslize para o próximo →" com pontos. O próximo cartão espia na borda.
- Medido: sem erros; nada transborda dos cartões; zoom do trilho 1440×900 1,0, 1366×657 0,90, 1180×600 0,81 (sem corte); 1024 cartões de 596 px; 820 688 px; 390 940 px; 360 964 px. Salto: 11 de 11 cenários corretos. Teclado: os 4 CTAs recebem foco sempre no cartão ativo e visível. Trocar de aba não gera deslocamento (1440, 390, 390 com movimento reduzido).
- Saiu o código dos cartões antigos (pcard, probHover, ADS_DEST/adsDest, problemSol, probV*, leadRows, autoSeq, hubMods, continueProblem, probCount, probZoom etc.), os keyframes que só eles usavam (c3cyc, c3blink, c3dash, c3inOnce, c3popOnce, c3barOnce, c3wob) e 7 ícones que ficaram sem uso.
- `scripts/checks/salto-problemas.mjs` lia a barra de progresso de Soluções, que saiu na Fase 4: agora lê a aba marcada quando não há barra.
- **Fechamento (10/12/2026), com as decisões do Gustavo sobre os itens 5 e 8 do revisor:**
  - Pin de Problemas e Soluções só com altura >= 700 px (antes 600). 1366×657 e 1180×600 viram trilho horizontal comum, com snap nativo e sem pin; 1180×700 continua com pin (zoom 0,97 em Problemas e 0,93 em Soluções).
  - Setas sobre o trilho só a partir de 1180 px. Entre 820 e 1179 px a navegação é pelas abas, pelo arrasto e pelo teclado; a regra provisória da seta direita perto da borda saiu.
  - CTA de Problemas até 400 px: quebra em duas linhas equilibradas. Antes ficava em uma linha só e, a 360 px, "Quero colocar minha empresa no digital →" passava 3 px da borda do cartão e o texto saía do botão.
- Medido no fechamento (7 larguras em paralelo, `design/rascunhos-r2/par.mjs`):
  - Cartões: sem transbordo em nenhuma largura. Aba ativa sempre visível.
  - Alturas: 1440 458 px; 1366×657 464 (sem pin); 1180×700 442; 1024 652; 820 743; 390 971; 360 996.
  - Zoom: 1440 1,0; 1180×700 0,97.
  - Salto (`salto-problemas.mjs`): 11 de 11 corretos a 1440×900 e 1180×700. A 1180×700, a inércia longa assenta no cartão 2 porque a entrada passou um passo inteiro (progresso 0,343), como manda a regra.
  - Teclado (`fase3.mjs`): Problemas 4 focos e Soluções 15 focos, nenhum fora da tela, a 1440 e a 390.
  - Console e rede: sem erros.

## Fase 6: Operação B e Segmentos B (pranchas 06 e 07)
- Template de `design/rascunhos-r2/gen_f6.py` e CSS de `css_f6.css` aplicados. Saem do app.js: `FLOW*`, `flowNodes`, `flowLinks`, `adsChips`, `cubeSize`, `mBus*`, `mSpine`, `mFoot*`, `flowTicks`, `benefits` (lista e campo dos segmentos), `segList*` e o componente `GlassCube`, usado só pelo cubo antigo de Operação. O `dc-lite.js` ganhou `onkeydown`.
- **Operação:** cinco etapas (Anúncio, Site, Atendimento, Vendas, Gestão) com a ficha da Marina, cliente fictícia da Norte Climatização. O quadro "Oportunidades" tem casos genéricos de climatização (Carlos · higienização, Ana · conserto, Paulo · instalação, Lúcia · manutenção). A Marina entra no quadro na etapa 3 (Novo contato), vai para Proposta na 4 e para Fechado na 5.
  - Com tela >= 1024×700 e sem movimento reduzido, o bloco fica preso por CSS sticky (200vh de rolagem, uma etapa a cada 40vh). Sem isso fica tudo à mostra, no estado final.
  - Cada coluna do quadro tem sempre três vagas (as vazias ficam invisíveis, com o mesmo texto da ficha), para a altura não mudar quando a ficha anda. Antes do ajuste, a 1024 px o quadro crescia 21 px na etapa 3.
  - O bloco de mercado (79/31/17, com a fonte) fica embaixo, numa linha só.
- **Segmentos:** abas em lista tipográfica (`role=tablist`, tabindex móvel; setas nos dois eixos, Home e End) e "Um dia na/no ..." com três telas por segmento: Clínica Viva, Prisma Imóveis, Trama Moda e Norte Climatização, todas fictícias e marcadas como exemplo ilustrativo.
  - A lista fica ao lado das telas só a partir de 1180 px (o rascunho usava 1024, mas a 1024 as telas ficavam com 125 px e cortavam o conteúdo). Abaixo disso, as abas ficam em fileira horizontal e a fileira rola até a aba escolhida.
  - Abaixo de 820 px, as três telas viram carrossel com deslize.
  - A troca de aba mantém o fade das telas que já existia (`animSeg`, agora nas telas visíveis).
- Medido (7 larguras em paralelo, `design/rascunhos-r2/checks/f6.mjs`):
  - Console e rede: sem erros.
  - Operação: presa a 1440×900, 1180×700 e 1024×768; etapas 1→5 em ordem; quadro de altura constante (315 px; 336 px a 1024). A grade cabe na tela presa em todas as larguras.
  - Segmentos: nenhuma tela corta conteúdo; o teclado das abas está correto em todas as larguras.
- **CLS na rolagem rápida do `medir.mjs`:**
  - Antes (commit da Fase 5, 6 execuções a 390): 0,07 a 0,137. Vinha todo dos botões da lista antiga de Operação (até 0,063 cada) e do `#mercado`.
  - Depois: 390 de 0,013 a 0,021 em 4 de 6 execuções, 360 0,015–0,023, 1440 0,003, 1366 0,026, 1180 0,014, 1024 0,012, 820 0,033.
  - Em 2 de 6 execuções a 390 aparece 0,13 de uma fonte só: o painel de respostas da CLARA (`[data-chat-panel]` em `#diagnostico`) cresce de 81 para 368 px 1,3 s depois de o chat entrar na tela (comportamento existente; a Fase 6 só mudou o momento em que a rolagem automática passa ali). Ver Pendências / Fase 8.
- **Revisões (impeccable-finish-reviewer e impeccable-motion-reviewer, Opus), aplicadas:**
  - **Quadro transbordava de 1024 a 1279 px**, com colunas de ~60 px e o texto saindo dos cartões. Correção: nessa faixa, a ficha fica em cima (linha do tempo em duas colunas) e o quadro embaixo. O check passou a medir o transbordo do quadro: zero em todas as larguras. A 360, "higienização" e "manutenção" vazavam e foram trocadas por "limpeza" e "revisão".
  - **Painel de Segmentos mudava de altura a cada aba** (até 58 px a 360). Correção:
    - os quatro "dias" ficam na mesma célula de grade e só o escolhido aparece (os outros com `visibility:hidden`);
    - o CTA fica sempre embaixo do texto de abertura, com rótulo curto ("Diagnóstico para clínicas / imobiliárias / comércios / prestadores");
    - no celular, duas linhas reservadas para o CTA; até 380 px, também para o rótulo "Um dia no ..." e quatro para o texto.
    - Depois: altura constante nas quatro abas em todas as larguras (1440 593 px, 1180 583, 1024 556, 820 565, 390 625, 360 681).
  - **Operação:**
    - etapas futuras da ficha com opacidade 0,5, como a prancha (antes 0,32, ~1,6:1);
    - etapa ativa em 600 quando o bloco está preso;
    - a dica "Ao rolar..." some com altura < 760 px (ficava sobre o planeta);
    - cor do título da coluna e da linha do tempo com transição de 0,3 s;
    - margem de 8% de etapa nas fronteiras, para um vaivém de poucos px não trocar a etapa;
    - voltando pela rolagem, a ficha da Marina só reaparece (0,2 s, sem subir).
  - **Avisos de "ilustrativo" que se repetiam:** o quadro diz "Dados ilustrativos" (como a prancha) e a nota da ficha diz "Exemplo ilustrativo: Marina e a Norte Climatização são fictícias.".
  - **Segmentos abaixo de 1180 px:**
    - a fileira de abas sangra até a borda, com degradê nas pontas (antes era cortada seco);
    - o convite "Seu segmento não está aqui?" vai para depois do painel, e as abas ficam coladas ao painel que controlam;
    - a seta "→" não fica mais sozinha na linha;
    - a fileira rola até a aba certa (a conta usava `offsetLeft` com a referência errada);
    - clicar na aba já escolhida não repete a animação.
- **Revisões não aplicadas:**
  - **Pelo teclado, as etapas 2 e 4 não aparecem paradas:** o PageDown anda ~87vh e cada etapa tem 40vh. A lista e o texto para leitor de tela mostram as cinco etapas; alongar o trecho preso mudaria o ritmo aprovado.
  - **Sugestões "de teto" do revisor de acabamento:** a Marina atravessando as colunas (FLIP), ícones nas miniaturas de Prisma e Trama, e o "17%" alinhado à esquerda (o alinhamento à direita é do contador da R1). Ficam como ideias.
- Medição: `scripts/medir.mjs` aceita `DBG` (porta de depuração), `ONLY` (só as larguras pedidas) e `PRE` (script injetado antes da página). Ele também registra seção, classe e posição de cada deslocamento. `design/rascunhos-r2/par.mjs` roda um Chrome e um servidor (`srv.py`, fila de 256 conexões) por largura. Com o `http.server` padrão, a fila de 5 recusava pedidos com 7 Chromes ao mesmo tempo, e isso gerava falsos `ERR_CONNECTION_REFUSED`.

## Fase 7: Hero A e Transição B (pranchas 01 e 08)
- **Hero A:** rascunho em `design/rascunhos-r2/gen_hero.py`, `css_hero.css` e `app_hero.md` (feito em paralelo por um subagente, que travou antes das notas; medição e ajustes feitos aqui).
  - As quatro camadas são da própria CORE 3:
    1. anúncio "Patrocinado · core3solution.com.br" (domínio oficial do `netlify.toml`);
    2. o site da CORE 3 num notebook, com a foto real do planeta;
    3. a CLARA no celular, com as falas reais do diagnóstico (`CQ[0]`, `CHALLENGES[0]`, "Recebemos sua solicitação.");
    4. o quadro "Oportunidades" por segmento (os 4 segmentos reais), sem números: só barras, marcado "Exemplo ilustrativo".
  - O h1, o texto, os botões e o WhatsApp são os de antes. O eyebrow saiu do hero (a prancha não tem) e virou o título do anúncio. A legenda "1 Atrai · 2 Apresenta · 3 Atende · 4 Organiza" liga o texto às camadas.
  - No celular, a faixa do planeta continua fechando o hero; o `setupWorld` precisa dela para o "mundo" que atravessa a página (o rascunho tinha tirado).
  - Abaixo de 1180 px o palco fica embaixo do texto: cada camada só começa a animar quando aparece (IntersectionObserver, `data-espera`/`data-on`). O palco tem parallax só a partir de 1180 px.
  - Sai do app.js o que só o hero antigo usava (`heroAlign`… `heroPadTop`, `motionOk`) e o `heroParallax`, que já estava morto.
- **Transição B:** em cada uma das 6 divisas escuro/claro (Problemas→Soluções, Soluções→Operação, Operação→Segmentos, Segmentos→Diagnóstico, Diagnóstico→FAQ, FAQ→rodapé):
  - o escuro se dissolve em 40 px no lado claro;
  - um fio ciano de 1 px, a 40 px antes da margem do conteúdo, se desenha com a rolagem (`clip-path`, o degradê fica parado);
  - o ponto acende quando o traço chega à divisa.
  - As divisas são achadas pela cor do texto de cada seção: o fundo das seções escuras muda com o "mundo" do hero e enganava a primeira versão (a 1440 e 1180 só achava 1 divisa). Posições recalculadas quando a página muda de altura (ResizeObserver).
  - Com movimento reduzido, o fio fica inteiro e aceso.
- **Limpeza:** 7 ícones sem uso apagados (box, check, compass, globe, social-tiktok, cy/check, cy/globe) e 7 keyframes sem uso (c3in, c3pop, c3bar, c3float, c3drift, c3sweep, c3tw). `hero-mobile.webp` e `hero-ribbons.webp` ficam: estão "em espera" no `docs/setup.md`.
- **Revisões (acabamento e movimento, Opus), aplicadas:**
  - fio sem invadir os trilhos de Problemas e Soluções (o trecho do lado do trilho encurta; medido: 0 fios sobre trilho em 7 larguras);
  - ponto que acende junto com o núcleo claro do traço (antes acendia com o traço ainda ~80 px acima);
  - atrasos da entrada encurtados, sem sobreposição (camadas 0,1/0,4/0,7/1,0 s; falas 1,5/2,1/2,7 s; tudo assentado em ~4 s, antes ~4,6 s);
  - o pulso da célula em destaque roda 3 vezes e para (antes era infinito);
  - a mini-tela sem eyebrow e com a foto do planeta (antes, um planeta desenhado em CSS);
  - legenda 1–4 legível sobre o planeta;
  - "Exemplo ilustrativo" uma vez só;
  - título do anúncio equilibrado.
- **Medido (7 larguras):**
  - sem erros nem falhas de rede;
  - CTA principal na primeira tela em todas (390: até y=338; 360: 332);
  - CLS 1440 0,003, 1366 0,021, 1180 0,003, 1024 0,022, 820 0,017, 390 0,018, 360 0,039 (o maior é o painel da CLARA, ver Fase 8);
  - 6 divisas e fio correto em todas.

## Fase 8: revisão final (10/12/2026)
- **`verificacao.mjs` (falhava a 390 depois do reload):** a causa estava no `scripts/checks/clara.mjs`, não no site. Ele clicava na primeira opção 1,8 s depois do `scrollIntoView`, mas as opções só aparecem depois da rolagem suave e da "digitação" da CLARA. Agora espera a opção ficar visível (até 6 s). Passa nas 7 larguras.
- **CLS do painel da CLARA:** as opções da etapa ficam montadas e invisíveis (`visibility:hidden`) enquanto a CLARA digita. Antes saíam da página (`display:none`), e o painel crescia de 81 para 368 px 1,3 s depois, sem toque do usuário (0,13–0,17 no celular quando acontecia). Agora o painel já tem a altura final.
  - As opções têm a opacidade zerada antes de aparecer (`chatOptsPrep`), sem clarão de um quadro (achado da revisão de movimento; medido quadro a quadro a 1440 e 390).
  - A primeira digitação também rola a conversa até a pergunta (achado da revisão de acabamento: a 390 a pergunta ficava abaixo da área visível).
- **Cabeçalho de 820 a 899 px:** a marca e o botão não quebram mais (`nowrap`). Os espaços ficam menores só nessa faixa, para tudo caber dentro da margem (a 820 o botão termina em 787 = 820 − 33 de margem). Acima de 899, nada muda.
- **Revisão de acabamento (Opus), aplicada:**
  - "Role para explorar" escondido abaixo de 1180 px (caía sobre o quadro do CRM a 820); foco com cantos arredondados;
  - anel de foco inteiro nas abas de Soluções e nas opções da CLARA (antes cortado pela rolagem do contêiner);
  - lista ao lado da foto da CLARA com `text-wrap:balance` (sem palavra sozinha na linha);
  - selo "CLARA · CORE 3" numa linha só no celular;
  - topo do FAQ igual ao do Diagnóstico (`clamp(52px,6vw,88px)`; era cerca de 12% menor);
  - link "Seu segmento não está aqui?" sublinhado, como na prancha 07.
- **Revisão de acabamento, não aplicada (pendência, decisão do Gustavo):**
  - tirar os rótulos de seção em caixa alta, que a prancha 09 não tem;
  - máscara no fim do trilho, embaixo dos pontos de navegação fixos (a 1440 eles ficam sobre a borda do cartão seguinte);
  - opções da CLARA e "← Voltar" com 44 px no celular (hoje 40) e links do rodapé com mais área (hoje 16 px de altura e 25 de passo). Passam no mínimo de 24 px do WCAG 2.5.8;
  - coluna do título do FAQ (já estava pendente).
  - Também, item da Soluções desktop: na prancha 04 o CTA fica no canto superior direito do cartão; no site fica embaixo da lista. Não confirmado se foi adaptação; fica para revisão.
- **Revisão de movimento (Opus):** sem quadros da página inteira não deu veredito geral (Hero e fio já foram revisados com quadros na Fase 7). Aplicado o único achado concreto (clarão da CLARA). Pendente: a animação da busca de Problemas (`c3q4`, 10 s infinita, só opacidade e transform) continua rodando fora da tela; pausar por IntersectionObserver como no hero.
- **Proposta do DESIGN.md:** `docs/proposta-design-md-r2.md`, **não aplicada**. Diff seção por seção contra o DESIGN.md atual: linhas 24, 29, 35, 37 e 39 desatualizadas, pontos de quebra, pin, Operação, fio e Segmentos. Lista o que não entra por estar pendente.
- **Medido (`verificacao.mjs`, 7 larguras, depois de todas as correções):**
  - sem exceções nem falhas de rede; o único erro de console é o 501 do POST no servidor local;
  - sem estouro horizontal; 0 elementos invisíveis depois de rolar;
  - menu do celular, Tab e o fluxo inteiro da CLARA depois do reload passam;
  - CLS: 1440 0,003; 1366 0,007; 1180 0,004; 1024 0,006; 820 0,002; 390 0,019; 360 0,014 (antes da Fase 8, 390 chegava a 0,13–0,17 quando o painel da CLARA crescia na tela).

## DECISÕES TOMADAS SEM O USUÁRIO
(Modo autônomo, 10/12/2026. Em cada uma, a opção conservadora, a descartada e o motivo.)
- **M2 (11-12/12), margem de 20 px:** descartado 16 px (o texto do hero hoje mede 20 px, não ~16; e 16 deixa as abas 2×2 apertadas a 360). Descartado 24 px (tira 8 px de linha a 360).
- **M2, planeta:** limitado ao hero. Descartado: apagar a camada só onde há texto (mais código e o planeta piscaria entre seções).
- **M2, Atendimento (Soluções B):** começa no estado final, sem disparo automático; "Simular de novo" refaz. Descartado: tocar sozinho ao abrir (mexe o layout enquanto a pessoa lê).
- **M2, Soluções B:** sem o "Ver como fica no computador" (prancha A-1-2); h3 em Inter 22 como em Problemas. Descartado: h3 em Orbitron.
- **M2, Problemas B:** um contador só ("Problema N de 4") e "Próximo: <nome>" no fim do slide. Descartado: repetir abas embaixo.
- **M2, textos do celular duplicados no template:** o bloco do celular repete os textos do desktop dentro do `sc-if isMobile` (como no Hero B), para o desktop não mudar. Custo: ao trocar um texto, trocar nos dois lugares.
- **Fase 5, zoom de Soluções em telas de 1280–1366 px com altura de 768–800 px:** a varredura mostra zoom 0,78 a 1366×768 e 0,83 a 1280×800 (o modo compacto só vale abaixo de 760 px). **Mantido como está.** Descartado: estender o modo compacto até 800 px de altura. Motivo: a decisão aprovada só fala da altura abaixo de 700 px, e mudar o modo compacto mexe no visual de Soluções. Fica como pendência.
- **Fase 6, Operação no celular e em telas baixas:** tudo à mostra no estado final (cinco etapas acesas, a Marina em "Fechado"). Descartado: avançar etapas pela rolagem sem prender o bloco. Motivo: no celular a lista fica longe do quadro e a troca por rolagem era a causa do CLS da lista antiga.
- **Fase 6, quadro de oportunidades:** casos genéricos de climatização para combinar com a Marina da Norte. Descartado: manter os casos de reforma da prancha (banheiro, sala, fachada). Motivo: o prompt pede casos genéricos e sem nicho de arquitetura/reforma.
- **Fase 6, Segmentos entre 1024 e 1179 px:** uma coluna. Descartado: manter as duas colunas do rascunho a partir de 1024. Motivo: as telas ficavam com 125 px e cortavam o conteúdo.
- **Fase 6, CTA de Segmentos embaixo do texto:** a prancha 07 põe o CTA à direita do texto de abertura. Descartado: CTA ao lado. Motivo: com rótulos de tamanhos diferentes, a quebra mudava de aba para aba e o painel pulava (medido: 26 px a 1440 e 93 px a 1180).
- **Fase 6, revisão de movimento item 7 (teclado e etapas 2/4):** não aplicado (ver Fase 6).
- **Fase 6, CLS do painel da CLARA:** não mexido nesta fase. Descartado: reservar a altura do painel desde o início. Motivo: muda o visual aprovado da conversa enquanto a CLARA "digita"; fica para a Fase 8, com a investigação do `verificacao.mjs`.
- **Fase 7, fio por divisa (não uma linha pela página inteira):** o revisor pediu uma linha de base contínua de cima a baixo. Descartado: a linha contínua, porque cruzaria os trilhos de Problemas e Soluções (que sangram até a borda) em todas as larguras. Cada divisa tem o seu trecho, que encurta do lado do trilho.
- **Fase 7, faixa do planeta no celular:** mantida no fim do hero. Descartado: o rascunho sem ela, que desligava o "mundo" no celular (funcionalidade existente).
- **Fase 7, eyebrow do hero:** sai do hero, como na prancha 01, e o texto vira o título do anúncio. Descartado: manter o eyebrow em cima do h1.
- **Fase 7, cabeçalho quebrando a 820 px** ("CORE / 3", "Fale com a / Clara"): já era assim; fica para a Fase 8.
- **Fase 8, CLARA:** as opções ficam reservadas (invisíveis) durante o 1,15 s da digitação. Visualmente, nesse intervalo a conversa fica com a altura final em vez de ocupar o espaço das opções. Descartado: (a) manter como estava (CLS 0,13–0,17 no celular, acima do limite de 0,1); (b) reservar uma altura fixa, que não serve porque cada etapa tem uma altura diferente.
- **Fase 8, "Role para explorar":** escondido abaixo de 1180 px. Descartado: mudar a posição da dica, porque abaixo de 1180 o palco fica embaixo do texto e a própria página já convida a rolar.
- **Fase 8, cabeçalho de 820 a 899 px:** espaços menores só nessa faixa. Descartado: tirar a seta do botão ou mudar o ponto de quebra do menu do celular (muda o visual ou o comportamento em mais larguras).
- **Fase 5, CTA a 360 px:** quebra em duas linhas com `text-wrap: balance`. Descartado: diminuir a fonte, que já está em 14 px. Motivo: é a menor mudança que conserta o transbordo sem perder legibilidade.

## Decisões e suposições
- "Fundos decorativos dos títulos" = o fundo e a borda das pílulas. Os brilhos radiais das seções não foram mexidos na Fase 2 (a transição B, na Fase 7, trata dos fundos).
- O tamanho maior dos títulos (prancha 09) foi aplicado já na Fase 2 a todos os h2 de seção. Custo medido no trilho com pin: zoom de Soluções a 1440×900 foi de 0,93 para 0,92; a 1180×600 já estava no mínimo (0,68) antes.
- Não há Playwright no repositório: as medições e capturas usam o Chrome via CDP (`scripts/medir.mjs`), que também gera WebP. Nada foi instalado.

## Pendências
- **M2 (12/12):** aprovar a margem de 20 px, o espaçamento de 52 px, o h3 do celular em Inter 22 e o planeta só no hero; aprovar a CLARA com teclado (prancha 09) antes de implementar.
- Zoom de Soluções com pin a 1366×768 (0,78) e 1280×800 (0,83). Ver "Decisões tomadas sem o usuário".
- FAQ: título em 4 linhas a 1440/1280 px com o teto de 44 px (ver Fechamento da R1). Decidir: aceitar, ou dar mais largura à coluna do título (ex.: `minmax(380px,1.1fr)` a partir de 1180 px).
- Rótulos de seção em caixa alta: a prancha 09 não os tem. Decidir: tirar ou manter.
- Pontos de navegação fixos sobre a borda do cartão seguinte nos trilhos a 1440. Proposta: máscara de 64 px no fim do trilho a partir de 1180 px.
- Alvos de toque no celular: opções da CLARA e "← Voltar" com 40 px de altura; links do rodapé com 16 px. Passam no WCAG 2.5.8 (24 px), mas ficam abaixo de 44 px.
- Soluções desktop: CTA do cartão embaixo da lista; na prancha 04 ele fica no canto superior direito.
- `c3q4` (busca de Problemas) roda fora da tela; pausar por IntersectionObserver.
- Números do painel de Gestão; variante de fundo de Soluções (`?fundo=claro` ou `?fundo=grafite`).
- Aprovar ou não a proposta do DESIGN.md (`docs/proposta-design-md-r2.md`).
- Prévia no Netlify e teste no celular de verdade antes de qualquer merge.
