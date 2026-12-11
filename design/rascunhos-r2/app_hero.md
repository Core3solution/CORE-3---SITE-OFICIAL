# Hero A: o que muda em `site/app.js`

Rascunho. Nada foi aplicado em `site/`. Os trechos abaixo foram aplicados numa cópia de `site/` e medidos (ver `hero-notas.md`). Âncoras por texto, não por número de linha (o arquivo está sendo editado em paralelo).

## 1. `renderVals` (dentro do `return { ... }` de `renderVals`)

### 1.1 Sai: a linha dos valores do layout antigo do hero

Apagar, por inteiro, a linha que começa em `heroAlign: isMobile ? 'center' : 'left', ...` e termina em `... heroPadTop: isMobile ? '28px' : 'clamp(36px,5.5vw,68px)',`. Ela contém (todos só usados pelo hero antigo; o template novo não usa nenhum):

`heroAlign, heroJustify, heroMx, heroMl, heroBleed, heroPadBot, motionOk, heroWaDir, heroWaAlign, heroH1Sz, heroH1Max, heroWaFs, heroWaWs, heroEyeSz, heroEyeLs, heroBtnDir, heroBtnAlign, heroBtnW, heroBtnMt, heroPadTop`

(`motionOk` já não era usado em nenhum lugar do template. O alinhamento, os tamanhos e a largura dos botões agora vêm do CSS do hero, com `@media` em 560, 820 e 1180 px.)

### 1.2 Entra: dois valores novos, no lugar da linha apagada

```js
      /* Hero A (R2): falas reais da CLARA (as mesmas do diagnóstico) e os quatro segmentos reais, para o hero não ficar defasado */
      heroClara: { oi: CQ[0][0].t, q: CQ[0][1].t, ans: this.CHALLENGES[0], ok: 'Recebemos sua solicitação.' },
      heroCrm: this.SEGS.slice(0, 4).map((t, i) => ({ t, cells: [['b', 'b', ''], ['b', '', 'b'], ['hi', 'b', ''], ['', 'b', 'b']][i].map(k => ({ k })) })),
```

- `CQ` já é definido antes do `return` (const `CQ = [ [{ t: 'Oi! Eu sou a CLARA. ...' }, { t: 'Qual é o principal desafio ...', b: 1 }], ... ]`). Se mudarem a ordem e o `CQ` passar a ser declarado depois do `return`, os dois valores quebram.
- `oi` = "Oi! Eu sou a CLARA. Vou fazer algumas perguntas rápidas para entender a sua empresa."; `q` = "Qual é o principal desafio do seu negócio hoje?"; `ans` = "Perco oportunidades de venda" (`CHALLENGES[0]`).
- `ok` é o começo da mensagem final real do diagnóstico ("Recebemos sua solicitação. Nossa equipe vai entrar em contato ..."). É o único texto fixo.
- `heroCrm`: os quatro rótulos vêm de `SEGS` (Clínicas e Saúde, Imobiliárias, Comércios, Prestadores de Serviços). `cells` só desenha o quadro: `'b'` = barra cinza (um cartão qualquer, sem número nem nome), `'hi'` = o contato novo (ciano, na coluna Novo contato da linha Comércios), `''` = célula vazia. Não há contagem nem valor.

### 1.3 Fica como está (o template novo ainda usa)

`isMobile`, `notMobile` (camadas decorativas do fundo), `showCue`, `hasWhats`, `waHref`, `openDiagTop`.

## 2. `setupFlow()`: parallax do palco só em tela larga

O texto continua com o parallax de antes (todas as larguras). O palco (`[data-hero-vis]`) passa a subir e esmaecer só a partir de 1180 px: abaixo disso ele fica embaixo do texto (hero com ~1200 a 1500 px de altura) e esmaecer ao rolar atrapalharia a leitura.

Trocar:

```js
    if (hv) g.to(hv, { y: -120, opacity: 0.35, ease: 'none', scrollTrigger: { ...sc } });
```

por:

```js
    if (hv && window.innerWidth >= 1180) g.to(hv, { y: -120, opacity: 0.35, ease: 'none', scrollTrigger: { ...sc } });
```

(`setupFlow` roda uma vez só, como antes; se alguém redimensionar de celular para desktop sem recarregar, o palco fica sem parallax. Sem prejuízo.)

## 3. Limpeza opcional (código que já estava morto antes deste hero)

Não é necessária para o hero funcionar; fica a critério de quem aplicar.

- `heroParallax: this.heroParallax,` no `return`, o campo `heroParallax = React.createRef();` e a linha em `handleScroll` que escreve `this.heroParallax.current.style.transform`: o template não usa o `ref` (0 ocorrências), então a linha de `handleScroll` nunca faz nada.

## 4. O que NÃO muda

- `setupWorld()` / `world()`: continuam achando `#inicio img[src*="hero-horizon"]` (a camada decorativa do desktop, `#c3horizon`, preservada pelo gerador). No celular essa imagem não existe mais no hero (antes ela ficava dentro do bloco do mockup); `setupWorld` já faz `if (this.reduce || !img) return;`, então o "mundo atravessando a página" simplesmente não liga no celular. Ver dúvida 1 em `hero-notas.md`.
- `heroIO` (`#inicio[data-paused]`): continua pausando as animações do hero fora da tela; as animações novas (`animation` em CSS) são pausadas pela regra global `#inicio[data-paused] *{animation-play-state:paused !important}`.
- Reduced motion: `this.reduce` continua pulando GSAP; o CSS global `*{animation:none !important}` deixa todas as camadas paradas e visíveis.
