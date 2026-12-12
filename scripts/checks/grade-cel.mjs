// Grade do celular (exigências 2, 3 e 4 da M2, 11/12/2026): mede cada seção abaixo de 820 px.
//   CHECK=scripts/checks/grade-cel.mjs node design/rascunhos-r2/par.mjs grade 360,390,412x915
//   M=20 (margem lateral alvo, px); SECOES=inicio,problemas (só essas)
//   ANTES='<js>' roda na página antes de medir (ex.: tocar numa aba para medir outro estado)
// Mede por seção:
//  - vazios: faixas verticais sem nada visível (texto, imagem, controle, borda ou fundo de caixa) maiores que 40 px,
//    entre o primeiro e o último elemento da seção, com o que fica acima e abaixo. A borda de baixo de um cartão conta
//    como "algo": cartão mais alto que o conteúdo aparece como vazio entre o último texto e a borda.
//  - topo/base: do topo da seção ao primeiro elemento e do último ao fim (espaçamento vertical entre seções);
//  - h2: tamanho e entrelinha (escala dos títulos);
//  - bordas: borda esquerda do texto de cada título, parágrafo e botão visível (fora de aria-hidden), e o desvio da margem M;
//  - planeta: rolando a página, se a camada fixa do "mundo" fica visível por cima de algum texto (seção e texto).
// Só conta o que está dentro da tela na horizontal (slides fora da tela não entram).
export default async (p, { width, sleep }) => {
  if (width >= 820) return null;
  const M = Number(process.env.M || 20), SEC = process.env.SECOES || '';
  await p.eval('window.scrollTo(0,0)'); await sleep(400);
  /* a faixa do planeta no fim do hero entra com fade: espera ela aparecer, senão a faixa conta como vazia */
  for (let i = 0; i < 20 && await p.eval(`(() => { const i = document.querySelector('.c3-hb-planeta img'); return !!i && +getComputedStyle(i).opacity < 0.9; })()`); i++) await sleep(200);
  if (process.env.ANTES) { await p.eval(process.env.ANTES); await sleep(1200); await p.eval('window.scrollTo(0,0)'); await sleep(300); }
  const mk = SEC => `(() => { const M = ${M}, vw = document.documentElement.clientWidth, sy = scrollY, SEC = ${JSON.stringify(SEC)};
    const secs = [...document.querySelectorAll('main section[id], body > section[id], footer')].filter(s => s.offsetHeight > 0 && (!SEC || SEC.split(',').includes(s.id || 'rodape')));
    const tr = a => a.toFixed ? Math.round(a) : a;
    const vis = el => { for (let e = el; e && e !== document.body; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < 0.05) return false; } return true; };
    const nome = el => { const t = (el.innerText || el.textContent || '').trim().replace(/\\s+/g, ' '); return el.localName + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/)[0] : '') + (t ? ' "' + t.slice(0, 34) + '"' : ''); };
    const visivel = e => { const q = e.getBoundingClientRect(); let t = q.top, b = q.bottom; for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) { const o = getComputedStyle(a); if (o.overflowY !== 'visible' || o.overflowX !== 'visible') { const w = a.getBoundingClientRect(); t = Math.max(t, w.top); b = Math.min(b, w.bottom); } } return { width: q.width, height: Math.max(0, b - t) }; };
    const fundoLayer = (el, sr) => { for (let e = el; e && e !== document.body; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.position === 'absolute' || cs.position === 'fixed') { const r = visivel(e); if (r.width >= sr.width * 0.8 && r.height >= sr.height * 0.5) return true; } if (e.matches('section,footer')) break; } return false; };
    const corOk = c => { const m = /rgba?\\(([^)]+)\\)/.exec(c); if (!m) return false; const v = m[1].split(',').map(Number); return v.length < 4 || v[3] > 0.04; };
    return secs.map(sec => { const sr = sec.getBoundingClientRect(), top = sr.top + sy, bot = sr.bottom + sy, ink = [];
      const add = (a, b, el, tipo) => { if (b - a < 0.5) return; ink.push([a + sy, b + sy, el, tipo]); };
      const dentro = r => r.width > 0 && r.right > 1 && r.left < vw - 1;
      // texto
      const w = document.createTreeWalker(sec, NodeFilter.SHOW_TEXT); let n;
      while ((n = w.nextNode())) { if (!n.nodeValue.trim()) continue; const el = n.parentElement; if (!vis(el)) continue;
        const rg = document.createRange(); rg.selectNodeContents(n); for (const r of rg.getClientRects()) if (dentro(r)) add(r.top, r.bottom, el, 'texto'); }
      // mídia e controles; caixas (fundo ou borda) contam pelas bordas de cima e de baixo, e inteiras se forem baixas
      for (const el of sec.querySelectorAll('*')) { const r = el.getBoundingClientRect(); if (!dentro(r) || r.height < 1) continue;
        const tag = el.localName, midia = /^(img|svg|video|canvas|input|textarea|select|picture)$/.test(tag) && !(tag === 'svg' && el.parentElement.closest('svg'));
        if (!midia && !/^(div|span|a|button|li|ul|ol|p|figure|article|details|summary|label|i|b|aside|nav|header|footer|form|section)$/.test(tag)) continue;
        if (!vis(el) || fundoLayer(el, sr)) continue;
        if (midia) { let t = r.top, b = r.bottom; /* recorta pelo overflow dos ancestrais (a imagem de um recorte passa da caixa) */
          for (let e = el.parentElement; e && e !== sec.parentElement; e = e.parentElement) { const o = getComputedStyle(e); if (o.overflowY !== 'visible' || o.overflowX !== 'visible') { const q = e.getBoundingClientRect(); t = Math.max(t, q.top); b = Math.min(b, q.bottom); } }
          if (b > t) add(t, b, el, 'midia'); continue; }
        const cs = getComputedStyle(el), bw = parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth);
        const caixa = corOk(cs.backgroundColor) || cs.backgroundImage !== 'none' || (bw > 0 && corOk(cs.borderTopColor)) || (parseFloat(cs.borderLeftWidth) > 0 && corOk(cs.borderLeftColor) && r.height <= 60);
        if (!caixa) continue;
        if (r.width >= sr.width * 0.98 && r.height >= sr.height * 0.9) continue; /* o invólucro da própria seção não é caixa */
        if (r.height <= 60) add(r.top, r.bottom, el, 'caixa'); else { add(r.top, r.top + 1, el, 'topo da caixa'); add(r.bottom - 1, r.bottom, el, 'base da caixa'); }
      }
      ink.sort((a, b) => a[0] - b[0]);
      const vazios = []; let fim = null, quem = null;
      for (const [a, b, el, tipo] of ink) { if (fim != null && a - fim > 40) vazios.push({ de: tr(fim - top), ate: tr(a - top), px: tr(a - fim), acima: quem, abaixo: tipo + ': ' + nome(el) }); if (fim == null || b > fim) { fim = b; quem = tipo + ': ' + nome(el); } }
      const h2 = sec.querySelector('h2'), h2cs = h2 && getComputedStyle(h2);
      // bordas esquerdas: títulos, parágrafos e botões visíveis, fora de aria-hidden
      const bordas = [];
      for (const el of sec.querySelectorAll('h1,h2,h3,h4,p,button,a,summary,label,li')) { if (el.closest('[aria-hidden="true"]') || !vis(el)) continue;
        const r = el.getBoundingClientRect(); if (!dentro(r) || r.height < 4 || r.left < -1 || r.right > vw + 1) continue;
        if (/^(p|li|label)$/.test(el.localName) && el.parentElement.closest('button,a')) continue;
        const cs = getComputedStyle(el); let x;
        const caixa = /^(button|a|summary)$/.test(el.localName) && (corOk(cs.backgroundColor) || parseFloat(cs.borderLeftWidth) > 0);
        if (caixa) x = r.left; else { /* só os nós de texto: a caixa de uma imagem ou faixa que sangra até a borda não é texto */ const rs = [], tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let t; while ((t = tw.nextNode())) { if (!t.nodeValue.trim() || !vis(t.parentElement)) continue; const rg = document.createRange(); rg.selectNodeContents(t); rs.push(...[...rg.getClientRects()].filter(q => q.width > 0)); } /* ícones, números e selos à frente do texto também marcam a borda; faixas e mídias de ponta a ponta, não */ for (const d of el.querySelectorAll('*')) { if (!vis(d)) continue; const q = d.getBoundingClientRect(), dc = getComputedStyle(d); if (q.width < 1 || q.height < 1 || (q.left <= 1 && q.width >= vw - 2)) continue; if (/^(img|svg)$/.test(d.localName) || corOk(dc.backgroundColor) || (parseFloat(dc.borderLeftWidth) > 0 && corOk(dc.borderLeftColor))) rs.push(q); } if (!rs.length) continue; x = Math.min(...rs.map(q => q.left)); }
        const centro = cs.textAlign === 'center' || (Math.abs((r.left + r.right) / 2 - vw / 2) < 2 && r.width < vw - 2 * M - 4);
        bordas.push({ el: nome(el), x: tr(x), desvio: tr(x - M), tipo: caixa ? 'caixa' : 'texto', centro: centro || undefined, y: tr(r.top + sy - top) });
      }
      /* trilhos (deslize): altura do trilho menos a altura de cada slide = vazio embaixo daquele slide quando ele está na tela */
      const trilhos = [...sec.querySelectorAll('*')].filter(e => getComputedStyle(e).scrollSnapType.startsWith('x') && e.children.length > 1 && e.getBoundingClientRect().height > 0)
        .map(t => { const cs = getComputedStyle(t), h = t.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom); return { trilho: nome(t).slice(0, 40), sobraPorSlide: [...t.children].map(c => tr(h - c.offsetHeight)) }; });
      return { secao: sec.id || 'rodape', top: tr(top), altura: tr(sr.height), topo: ink.length ? tr(ink[0][0] - top) : null, base: ink.length ? tr(bot - Math.max(...ink.map(i => i[1]))) : null, ultimo: ink.length ? (q => q[3] + ': ' + nome(q[2]))(ink.reduce((a, b) => b[1] > a[1] ? b : a)) : null,
        h2: h2 ? { fs: h2cs.fontSize, lh: h2cs.lineHeight, x: tr(h2.getBoundingClientRect().left) } : null,
        vazios, trilhos, bordas, desviados: bordas.filter(b => Math.abs(b.desvio) > 1 && !b.centro).length, total: bordas.length };
    }); })()`;
  const secoes = await p.eval(mk(SEC));
  // trilhos com data-trilho (altura que acompanha o slide): leva cada slide para a tela e mede a sobra embaixo dele
  const trilhos = await p.eval(`[...document.querySelectorAll('[data-trilho]')].filter(t => t.getBoundingClientRect().height).map(t => t.dataset.trilho)`);
  const sobraAtiva = {};
  for (const k of trilhos) { sobraAtiva[k] = [];
    const n = await p.eval(`document.querySelector('[data-trilho="${k}"]').children.length`);
    for (let i = 0; i < n; i++) {
      await p.eval(`(() => { const t = document.querySelector('[data-trilho="${k}"]'); t.style.scrollBehavior = 'auto'; t.scrollLeft = t.children[${i}].offsetLeft; })()`); await sleep(700);
      sobraAtiva[k].push(await p.eval(`(() => { const t = document.querySelector('[data-trilho="${k}"]'), cs = getComputedStyle(t), s = t.children[${i}]; return Math.round(t.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - s.offsetHeight); })()`));
    }
    await p.eval(`(() => { const t = document.querySelector('[data-trilho="${k}"]'); t.scrollLeft = 0; t.style.scrollBehavior = ''; })()`); await sleep(500);
  }
  // planeta: rola de meia em meia tela e vê se a camada fixa do mundo está visível sobre texto
  const H = await p.eval('innerHeight'), total = await p.eval('document.documentElement.scrollHeight');
  const planeta = [];
  for (let y = 0; y < total; y += Math.round(H / 2)) {
    await p.eval(`window.scrollTo(0, ${y})`); await sleep(140);
    const r = await p.eval(`(() => { const w = [...document.querySelectorAll('body > img')].find(i => /hero-horizon/.test(i.src) && getComputedStyle(i).position === 'fixed');
      if (!w) return null; const cs = getComputedStyle(w); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < 0.05) return null;
      const wr = w.getBoundingClientRect(), hits = {};
      const tw = document.createTreeWalker(document.querySelector('main') || document.body, NodeFilter.SHOW_TEXT); let n;
      while ((n = tw.nextNode())) { if (!n.nodeValue.trim()) continue; const el = n.parentElement, s = el.closest('section[id]'); if (!s || /rgb\\(/.test(getComputedStyle(s).backgroundColor)) continue; /* seção com fundo opaco (as brancas) cobre a camada */ const rg = document.createRange(); rg.selectNodeContents(n);
        for (const q of rg.getClientRects()) if (q.width && q.bottom > Math.max(0, wr.top) && q.top < Math.min(innerHeight, wr.bottom) && q.right > wr.left && q.left < wr.right && q.top < innerHeight && q.bottom > 64) { (hits[s.id] = hits[s.id] || new Set()).add(n.nodeValue.trim().slice(0, 30)); break; } }
      return { op: +(+cs.opacity).toFixed(2), wr: [Math.round(wr.top), Math.round(wr.bottom)], hits: Object.fromEntries(Object.entries(hits).map(([k, v]) => [k, [...v].slice(0, 4)])) }; })()`);
    if (r && Object.keys(r.hits).length) planeta.push({ y, ...r });
  }
  // estados que só aparecem com toque: cada problema (B) e cada exemplo de Soluções aberto; mede de novo só a seção
  const estados = [];
  if (await p.eval(`!!document.querySelector('.c3-pc-aba')`)) for (let i = 1; i < 4; i++) {
    await p.eval(`document.querySelectorAll('.c3-pc-aba')[${i}].click()`); await sleep(1000);
    const [r] = await p.eval(mk('problemas')); estados.push({ estado: 'problema ' + (i + 1), ...r });
  }
  if (await p.eval(`!!document.querySelector('.c3-pc-aba')`)) { await p.eval(`document.querySelectorAll('.c3-pc-aba')[0].click()`); await sleep(800); }
  if (await p.eval(`!!document.querySelector('.c3-sm-ver')`)) for (let i = 0; i < 4; i++) {
    await p.eval(`document.querySelectorAll('.c3-sm-ver')[${i}].click()`); await sleep(500);
    await p.eval(`document.getElementById('solm-${i}').scrollIntoView()`); await sleep(800);
    const [r] = await p.eval(mk('solucoes')); estados.push({ estado: 'soluções, exemplo ' + (i + 1) + ' aberto', ...r });
    await p.eval(`document.querySelectorAll('.c3-sm-ver')[${i}].click()`); await sleep(300);
  }
  await p.eval('window.scrollTo(0,0)');
  return { M, secoes, estados, sobraAtiva, planeta };
};
