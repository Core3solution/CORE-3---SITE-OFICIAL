// Fase 6: Operação B (etapas por rolagem, quadro sem mudar de altura) e Segmentos B (abas, teclado, telas)
export default async (p, { width, shot, sleep }) => {
  const ev = s => p.eval(s); const out = {};
  const key = async (k, vk) => { for (const type of ['keyDown', 'keyUp']) await p.send('Input.dispatchKeyEvent', { type, key: k, code: k, windowsVirtualKeyCode: vk, nativeVirtualKeyCode: vk }); };
  out.op = await ev(`(() => { const t = document.querySelector('#operacao .c3-op-trilho'); return { preso: t.dataset.preso, h: t.offsetHeight }; })()`);
  const stepAt = async f => { await ev(`(() => { const t = document.querySelector('#operacao .c3-op-trilho'); const top = t.getBoundingClientRect().top + scrollY - 64; scrollTo(0, top + ${f} * Math.max(0, t.offsetHeight - (innerHeight - 64))); })()`); await sleep(700);
    return ev(`(() => { const q = document.querySelector('#operacao .c3-op-quadro').getBoundingClientRect(); const pn = document.querySelector('#operacao .c3-op-painel').getBoundingClientRect(); const cur = [...document.querySelectorAll('#operacao .c3-op-passo')].findIndex(l => l.getAttribute('aria-current') === 'step'); const m = [...document.querySelectorAll('#operacao .c3-op-col')].findIndex(c => c.querySelector('[data-m="true"]')); const g = document.querySelector('#operacao .c3-op-grade').getBoundingClientRect(); const P = document.querySelector('#operacao .c3-op-painel').getBoundingClientRect(); const vaza = [...document.querySelectorAll('#operacao .c3-op-card, #operacao .c3-op-col > span, #operacao .c3-op-linha span')].filter(c => c.scrollWidth > c.clientWidth + 1 || c.getBoundingClientRect().right > P.right + 1).map(c => c.textContent.trim().slice(0, 20)); return { vaza, cur: cur + 1, marinaCol: m, quadroH: Math.round(q.height), painelTop: Math.round(pn.top), cabe: g.top >= 63 && g.bottom <= innerHeight + 1, gradeH: Math.round(g.height) }; })()`); };
  out.etapas = [];
  for (const f of [0, 0.15, 0.35, 0.55, 0.75, 0.97]) { out.etapas.push(await stepAt(f)); if (f === 0.55) await shot('op'); }
  // Segmentos
  await ev(`document.getElementById('segmentos').scrollIntoView()`); await sleep(900);
  out.seg = [];
  for (let i = 0; i < 4; i++) {
    await ev(`document.getElementById('seg-tab-${i}').click()`); await sleep(700);
    await shot('seg' + i);
    out.seg.push(await ev(`(() => { const p = document.getElementById('seg-painel'); const R = p.getBoundingClientRect(); const vis = [...p.querySelectorAll('.c3-sg-dia[data-on="sim"]')]; const telas = vis[0] ? [...vis[0].querySelectorAll('.c3-sg-mock')] : []; const bad = telas.flatMap(m => { const r = m.getBoundingClientRect(); return [...m.children].filter(c => { const x = c.getBoundingClientRect(); return x.bottom > r.bottom + 1 || x.right > r.right + 1; }).map(c => c.textContent.trim().slice(0, 30)); }); return { dias: vis.length, sel: document.querySelector('[role=tab][aria-selected=true]').id, labelledby: p.getAttribute('aria-labelledby'), painelH: Math.round(R.height), telas: telas.map(m => Math.round(m.getBoundingClientRect().width)), cortado: bad }; })()`));
  }
  // teclado: foco na aba 0, setas e End/Home
  await ev(`document.getElementById('seg-tab-0').click(); document.getElementById('seg-tab-0').focus()`); await sleep(400);
  const seq = [];
  for (const [k, vk] of [['ArrowDown', 40], ['ArrowRight', 39], ['End', 35], ['Home', 36], ['ArrowUp', 38]]) { await key(k, vk); await sleep(350); seq.push(k + '>' + await ev(`document.activeElement.id + ':' + document.activeElement.getAttribute('aria-selected')`)); }
  out.teclado = seq;
  out.tabStops = await ev(`[...document.querySelectorAll('#segmentos [role=tab]')].map(b => b.tabIndex).join(',')`);
  return out;
};
