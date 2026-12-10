// Mede em que progresso o trilho com pin (Problemas e Soluções) troca de cartão quando a rolagem é de roda de mouse
// ou de trackpad (inércia), simulada com eventos reais do Chrome (Input.dispatchMouseEvent, mouseWheel).
// Uso: CHECK=scripts/checks/salto-problemas.mjs node scripts/medir.mjs salto
// Para cada cenário devolve: progresso no fim da entrada (antes do snap), cartões exibidos durante o gesto,
// progresso e cartão depois que tudo assenta, e o primeiro progresso em que o cartão mudou.
export default async (p, { width, sleep }) => {
  const ev = s => p.eval(s);
  const pinned = await ev(`!!(window.ScrollTrigger && ScrollTrigger.getAll().some(t => t.trigger && t.trigger.id === 'problemas' && t.vars && t.vars.snap))`);
  if (!pinned) return { width, pinned: false, nota: 'sem pin nesta largura: trilho com deslize lateral nativo, nada a medir' };
  await ev(`
    window.__st = id => (window.ScrollTrigger.getAll().find(t => t.trigger && t.trigger.id === id && t.vars && t.vars.snap) || null);
    window.__idx = id => { const b = document.querySelector('#' + id + ' [data-hs-bar]');
      /* Soluções (R2) não tem mais barra: o cartão exibido é a aba marcada */
      if (!b) return [...document.querySelectorAll('#' + id + ' [role=group] button')].findIndex(x => x.getAttribute('aria-pressed') === 'true');
      const m =/scaleX\\(([\\d.]+)\\)/.exec(b.style.transform); const n = document.querySelectorAll('#' + id + ' [data-hs-slide]').length; return Math.round(parseFloat(m[1]) * n) - 1; };
    window.__rec = []; window.__on = false;
    (function loop() { if (window.__on) { const id = window.__id, t = __st(id); window.__rec.push([Math.round(performance.now()), Math.round(scrollY), t ? +t.progress.toFixed(4) : null, __idx(id)]); } requestAnimationFrame(loop); })();
  `);
  const wheel = (dy) => p.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: Math.round(width / 2), y: 450, deltaX: 0, deltaY: dy });
  // cenários: entrada na seção vindo de cima (o caso relatado) e um gesto já dentro dela
  const notches = (k, gap = 110) => Array.from({ length: k }, () => [100, gap]);
  const trackpad = (total) => { const out = []; let d = 42, sum = 0; while (sum < total && d >= 1) { out.push([Math.round(d), 16]); sum += Math.round(d); d *= 0.955; } return out; };
  const scen = [
    { nome: 'roda: entra com 5 entalhes (topo da seção a 500 px)', id: 'problemas', from: 500, seq: notches(5) },
    { nome: 'roda: entra com 6 entalhes (topo da seção a 500 px)', id: 'problemas', from: 500, seq: notches(6) },
    { nome: 'roda: entra com 8 entalhes rápidos (topo a 500 px)', id: 'problemas', from: 500, seq: notches(8, 40) },
    { nome: 'trackpad: inércia que cruza o início do pin (topo a 400 px)', id: 'problemas', from: 400, seq: trackpad(700) },
    { nome: 'trackpad: inércia longa (topo a 400 px)', id: 'problemas', from: 400, seq: trackpad(1200) },
    { nome: 'roda: 1 entalhe parado no cartão 1', id: 'problemas', from: 64, seq: notches(1) },
    { nome: 'trackpad: gesto curto parado no cartão 1', id: 'problemas', from: 64, seq: trackpad(160) },
    { nome: 'roda: entra em Soluções com 5 entalhes (topo a 500 px)', id: 'solucoes', from: 500, seq: notches(5) },
    { nome: 'roda: 1 entalhe para cima no cartão 2', id: 'problemas', at: 1 / 3, seq: notches(1).map(([d, g]) => [-d, g]) },
    { nome: 'roda: entra por baixo com 5 entalhes (400 px depois do fim)', id: 'problemas', at: 1, extra: 400, seq: notches(5).map(([d, g]) => [-d, g]) },
    { nome: 'aba: clique em "03 Atendimento" a partir do cartão 2', id: 'problemas', at: 1 / 3, seq: [], acao: `document.querySelectorAll('#problemas [role=group] button')[2].click()` },
  ];
  const out = [];
  for (const s of scen) {
    await ev(`(() => { const t = __st('${s.id}'); if (t && t.getTween && t.getTween(true)) t.getTween(true).kill(); const sec = document.getElementById('${s.id}'); window.scrollTo(0, ${s.at != null ? `t.start + ${s.at} * (t.end - t.start) + ${s.extra || 0}` : `sec.getBoundingClientRect().top + scrollY - ${s.from}`}); })()`);
    await sleep(1500);
    const start = await ev(`(() => { const t = __st('${s.id}'); return { y: Math.round(scrollY), startY: Math.round(t.start), len: Math.round(t.end - t.start), idx: __idx('${s.id}') }; })()`);
    await ev(`window.__id = '${s.id}'; window.__rec = []; window.__on = true;`);
    for (const [dy, gap] of s.seq) { await wheel(dy); await sleep(gap); }
    if (s.acao) { await ev(s.acao); await sleep(300); }
    const endInput = await ev(`(() => { const t = __st('${s.id}'); return { y: Math.round(scrollY), progress: +t.progress.toFixed(4), idx: __idx('${s.id}') }; })()`);
    await sleep(2200);
    await ev(`window.__on = false`);
    const rec = await ev(`window.__rec`);
    const fim = rec[rec.length - 1] || [];
    const trocas = []; for (let i = 1; i < rec.length; i++) if (rec[i][3] !== rec[i - 1][3]) trocas.push({ ms: rec[i][0] - rec[0][0], progresso: rec[i][2], de: rec[i - 1][3] + 1, para: rec[i][3] + 1 });
    out.push({ cenario: s.nome, eventos: s.seq.length, deltaTotal: s.seq.reduce((a, [d]) => a + d, 0), inicio: { distAntesDoPin: start.startY - start.y, cartao: start.idx + 1, len: start.len },
      fimDaEntrada: { progresso: endInput.progress, cartao: endInput.idx + 1 }, assentou: { progresso: fim[2], cartao: fim[3] + 1 }, trocas });
  }
  return { width, pinned: true, cenarios: out };
};
