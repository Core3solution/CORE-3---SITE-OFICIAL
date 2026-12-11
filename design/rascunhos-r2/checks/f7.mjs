// Fase 7: Hero A (controles na primeira tela, mundo no celular) e Transição B (divisas achadas, fio desenhando e acendendo)
export default async (p, { width, shot, sleep }) => {
  const ev = s => p.eval(s); const out = {};
  await ev('scrollTo(0,0)'); await sleep(4200); await shot('hero');
  out.hero = await ev(`(() => { const b = [...document.querySelectorAll('#inicio button, #inicio a')].filter(e => e.offsetParent).map(e => [e.textContent.trim().slice(0, 18), Math.round(e.getBoundingClientRect().bottom)]); return { h: Math.round(document.getElementById('inicio').getBoundingClientRect().height), vh: innerHeight, ctaDentro: b.length && b.find(x => /Solicitar/.test(x[0]))[1] <= innerHeight, ctl: b, mundoImg: !!document.querySelector('#inicio img[src*="hero-horizon"]') }; })()`);
  out.fios = await ev(`(() => { const f = [...document.querySelectorAll('.c3-fio')]; return { n: f.length, divisas: document.querySelectorAll('.c3-divisa').length, x: f[0] && Math.round(f[0].getBoundingClientRect().left), invade: f.filter(e => { const r = e.getBoundingClientRect(); return [...document.querySelectorAll('[data-hs-view]')].some(v => { const q = v.getBoundingClientRect(); return r.bottom > q.top + 1 && r.top < q.bottom - 1 && r.left >= q.left && r.left <= q.right; }); }).length, ys: (window.__c3fy = f.map(e => Math.round(e.querySelector('b').getBoundingClientRect().top + 5.5 + scrollY))) }; })()`);
  // cada divisa: rola até ela ficar a 50% da tela e mede o fio
  out.estados = [];
  for (let i = 0; i < out.fios.n; i++) {
    for (const k of [0.95, 0.5]) {
      await ev(`scrollTo(0, window.__c3fy[${i}] - innerHeight * ${k})`); await sleep(650);
      const r = await ev(`(() => { const f = document.querySelectorAll('.c3-fio')[${i}]; const sec = document.elementsFromPoint(innerWidth / 2, Math.max(70, Math.min(innerHeight - 2, window.__c3fy[${i}] - scrollY + 10))).find(e => e.tagName === 'SECTION' || e.tagName === 'FOOTER'); return { p: +getComputedStyle(f).getPropertyValue('--p') || f.style.getPropertyValue('--p'), aceso: f.hasAttribute('data-aceso'), abaixo: sec ? sec.id : '?' }; })()`);
      out.estados.push([i, k, r.p, r.aceso, r.abaixo]);
      if (k === 0.5 && i < 2) await shot('fio' + i);
    }
  }
  return out;
};
