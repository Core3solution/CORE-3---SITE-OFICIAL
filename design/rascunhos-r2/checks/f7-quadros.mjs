// Fase 7: tiras de quadros para a revisão de movimento (entrada do hero e o fio cruzando a divisa Problemas -> Soluções)
export default async (p, { shot, sleep }) => {
  const ev = s => p.eval(s);
  await ev('scrollTo(0,0)'); await p.send('Page.reload', {}); const t0 = Date.now();
  for (const ms of [150, 400, 700, 1000, 1400, 1800, 2400, 3200, 4200]) { const w = ms - (Date.now() - t0); if (w > 0) await sleep(w); await shot('hero-' + String(ms).padStart(4, '0')); }
  const y = await ev(`(() => { const f = document.querySelector('.c3-fio'); return f ? Math.round(f.querySelector('b').getBoundingClientRect().top + 5.5 + scrollY) : -1; })()`);
  const out = { fioY: y, quadros: [] };
  for (const k of [1.0, 0.9, 0.8, 0.7, 0.62, 0.55, 0.45, 0.35]) { await ev(`window.scrollTo({ top: ${y} - innerHeight * ${k}, behavior: 'instant' })`); await sleep(420); await shot('fio-' + String(Math.round(k * 100)).padStart(3, '0')); out.quadros.push([k, await ev(`(() => { const f = document.querySelector('.c3-fio'); return [f.style.getPropertyValue('--p'), f.hasAttribute('data-aceso')]; })()`)]); }
  return out;
};
