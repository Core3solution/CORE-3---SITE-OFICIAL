// Medições da Fase 3 (afordância, espaçamento, foco, alvos de toque), antes/depois.
// Uso: CHECK=scripts/checks/fase3.mjs node scripts/medir.mjs <rotulo> [pastaDoSite]
// Roda dentro do medir.mjs (1440×900 e 390×844); a varredura de larguras troca o viewport na mesma aba.
const TXT = { Enter: String.fromCharCode(13) };
const key = async (p, k, code, vk, mods = 0) => { for (const type of ['keyDown', 'keyUp']) await p.send('Input.dispatchKeyEvent', { type, key: k, code, modifiers: mods, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk, ...(type === 'keyDown' && TXT[k] ? { text: TXT[k] } : {}) }); };

// pedaço visível (px) do slide seguinte dentro da área do carrossel, com o slide 0 ativo
const PEEK = `(id => { const s = document.getElementById(id), v = s.querySelector('[data-hs-view]'), sl = [...s.querySelectorAll('[data-hs-slide]')];
  const vr = v.getBoundingClientRect(), vis = r => Math.max(0, Math.min(vr.right, innerWidth, r.right) - Math.max(vr.left, 0, r.left));
  const op = e => { let o = 1; for (let n = e; n && n !== document.body; n = n.parentElement) o *= +getComputedStyle(n).opacity; return +o.toFixed(2); };
  const bar = s.querySelector('[data-hs-bar]'), track = bar && bar.parentElement;
  const inner = s.querySelector('[data-hs-inner]');
  return { pin: !!s.style.height, zoom: +(inner.style.zoom || 1), peekPx: Math.round(vis(sl[1].getBoundingClientRect())), peekOp: op(sl[1]),
    barH: track ? +track.getBoundingClientRect().height.toFixed(1) : null, trackBg: track ? getComputedStyle(track).backgroundColor : null,
    nav: s.querySelectorAll('[data-hs-nav]').length, cursor: getComputedStyle(v).cursor }; })`;

async function sweep(p, sleep) {
  const out = {};
  for (const [w, h, mob] of [[390, 844, true], [820, 1180, true], [1024, 768, false], [1179, 900, false], [1180, 700, false], [1280, 800, false], [1366, 768, false], [1440, 900, false], [1536, 864, false], [1920, 1080, false]]) {
    await p.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: mob });
    await p.send('Emulation.setTouchEmulationEnabled', { enabled: mob });
    await p.send('Page.reload', {}); await sleep(2600);
    const r = {};
    for (const id of ['problemas', 'solucoes']) {
      await p.eval(`window.scrollTo(0, document.getElementById('${id}').getBoundingClientRect().top + scrollY - 64)`); await sleep(1400);
      r[id] = await p.eval(`${PEEK}('${id}')`);
    }
    out[`${w}x${h}`] = r;
  }
  return out;
}

// espaçamento dos cartões de Soluções: padding, gap, altura e o maior vão vertical entre filhos
const SPACE = `[...document.querySelectorAll('#solucoes [data-hs-slide] > article')].map(a => { const cs = getComputedStyle(a), z = +(a.closest('[data-hs-inner]').style.zoom || 1);
  const kids = [...a.children].filter(k => k.getBoundingClientRect().height > 0).map(k => k.getBoundingClientRect());
  let gapMax = 0; for (let i = 1; i < kids.length; i++) gapMax = Math.max(gapMax, kids[i].top - kids[i - 1].bottom);
  const r = a.getBoundingClientRect();
  return { id: a.id, w: Math.round(r.width), h: Math.round(r.height), pad: cs.paddingTop, gap: cs.rowGap, vaoMaxPx: Math.round(gapMax), zoom: z }; })`;

// alvos de toque menores que 44 px, contando a área de toque do ::after (Fase 3) e o zoom de Soluções
const TARGETS = `(() => { const out = []; for (const e of document.querySelectorAll('a[href], button, [role=tab], [role=radio], input, summary')) {
  const r = e.getBoundingClientRect(); if (!r.width || !r.height) continue; const cs = getComputedStyle(e); if (cs.visibility === 'hidden') continue;
  const af = getComputedStyle(e, '::after'), zi = e.closest('[data-hs-inner]'), z = zi ? (parseFloat(zi.style.zoom) || 1) : 1, hit = af.content !== 'none' && af.position === 'absolute';
  const w = hit ? Math.max(r.width, parseFloat(af.width) * z) : r.width, h = hit ? Math.max(r.height, parseFloat(af.height) * z) : r.height;
  if (w < 43.5 || h < 43.5) out.push(Math.round(w) + 'x' + Math.round(h) + ' ' + (e.getAttribute('aria-label') || e.textContent.trim().replace(/\\s+/g, ' ').slice(0, 26))); } return out; })()`;

// Tab a partir do 1º botão de abas da seção: onde o foco cai, com que opacidade e se o slide ativo acompanha.
// "ruins" = foco num controle apagado (<0,5), fora da tela ou num slide que não é o ativo. Usado também por verificacao.mjs.
export async function tabWalk(p, sleep, id) {
  await p.eval(`window.scrollTo(0, document.getElementById('${id}').getBoundingClientRect().top + scrollY - 64)`); await sleep(1500);
  await p.eval(`(() => { const s = document.getElementById('${id}'); const b = [...s.querySelectorAll('button[aria-pressed]')].filter(b => !b.closest('[data-hs-view]')); b[0].focus(); })()`);
  const seq = [];
  for (let k = 0; k < 24; k++) {
    await key(p, 'Tab', 'Tab', 9); await sleep(+(process.env.TABWAIT || 2500));
    const r = await p.eval(`(() => { const e = document.activeElement, s = document.getElementById('${id}'); if (!s.contains(e)) return null;
      const sl = e.closest('[data-hs-slide]'); if (!sl) return { fora: true };
      const all = [...s.querySelectorAll('[data-hs-slide]')], j = all.indexOf(sl);
      let o = 1; for (let n = e; n && n !== document.body; n = n.parentElement) o *= +getComputedStyle(n).opacity;
      const tabs = [...s.querySelectorAll('button[aria-pressed]')].filter(b => !b.closest('[data-hs-view]')), ativo = tabs.findIndex(b => b.getAttribute('aria-pressed') === 'true');
      const b = e.getBoundingClientRect(), dentro = b.left >= 0 && b.right <= innerWidth && b.top >= 64 && b.bottom <= innerHeight + 1;
      return { slide: j, ativo, op: +o.toFixed(2), naTela: dentro, el: e.textContent.trim().slice(0, 24), box: [b.left, b.top, b.right, b.bottom].map(Math.round), scrollLeft: Math.round(s.querySelector('[data-hs-view]').scrollLeft) }; })()`);
    if (r === null) break; if (!r.fora) seq.push(r);
  }
  const ruins = seq.filter(r => r.op < 0.5 || !r.naTela || r.slide !== r.ativo);
  return { focados: seq.length, ruins: ruins.length, exemplos: ruins.slice(0, 4) };
}

export default async (p, { width, sleep }) => {
  const r = {};
  if (width === 390) {
    // Operação: legenda abaixo da lista e ligação círculo → lista
    await p.eval(`document.getElementById('operacao').scrollIntoView()`); await sleep(1500);
    r.operacao = await p.eval(`(() => { const op = document.getElementById('operacao'); const ol = [...op.querySelectorAll('ol')].pop(); const cap = ol.nextElementSibling;
      const circ = [...op.querySelectorAll('img[src*="c3-symbol"]')].pop().parentElement.getBoundingClientRect();
      const bus = ol.previousElementSibling; const dot = [...bus.children].pop().getBoundingClientRect(); const v0 = bus.children[0].getBoundingClientRect();
      return { legendaVisivel: getComputedStyle(cap).display !== 'none' && cap.getBoundingClientRect().height > 0, legendaH: Math.round(cap.getBoundingClientRect().height), legendaTexto: cap.textContent.trim().replace(/\\s+/g, ' ').slice(0, 40),
        vaoCirculoLinhaPx: Math.round(v0.top - circ.bottom) }; })()`);
  }
  await p.eval(`window.scrollTo(0, document.getElementById('solucoes').getBoundingClientRect().top + scrollY - 64)`); await sleep(1500);
  r.solucoesEspaco = await p.eval(SPACE);
  r.tabProblemas = await tabWalk(p, sleep, 'problemas');
  r.tabSolucoes = await tabWalk(p, sleep, 'solucoes');
  // alvos: rola a página toda para montar tudo, depois conta
  const H = await p.eval('document.documentElement.scrollHeight');
  for (let y = 0; y < H; y += 600) { await p.eval(`window.scrollTo(0, ${y})`); await sleep(60); }
  r.alvosAbaixoDe44 = await p.eval(TARGETS);
  r.alvosAbaixoDe44N = r.alvosAbaixoDe44.length;
  if (width === 1440 && !process.env.NOSWEEP) r.larguras = await sweep(p, sleep);
  return r;
};
