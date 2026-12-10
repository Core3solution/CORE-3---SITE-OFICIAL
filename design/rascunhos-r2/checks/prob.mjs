// Problemas (Fase 5): capturas de cada cartão, zoom, transbordos, busca alternando e alturas
export default async (p, { width, shot, sleep }) => {
  const ev = s => p.eval(s);
  const out = {};
  await ev(`(() => { const e = document.getElementById('problemas'); scrollTo(0, e.getBoundingClientRect().top + scrollY - 64); })()`); await sleep(1600);
  for (let i = 0; i < 4; i++) {
    await ev(`(() => { const b = [...document.querySelectorAll('#problemas [aria-label="Escolher problema"] button')][${i}]; b && b.click(); })()`); await sleep(1900);
    await shot('prob' + i);
    out['c' + i] = await ev(`(() => { const a = document.querySelectorAll('#problemas .c3-pb')[${i}]; const r = a.getBoundingClientRect(); const bad = [...a.querySelectorAll('*')].filter(e => { const x = e.getBoundingClientRect(); return x.width && (x.right > r.right + 1 || x.left < r.left - 1); }).slice(0, 4).map(e => e.tagName + '.' + (e.className || '') + ':' + (e.textContent || '').trim().slice(0, 24)); const h = a.querySelector('.c3-pb-hoje').getBoundingClientRect(), s = a.querySelector('.c3-pb-sol').getBoundingClientRect(); const v = document.querySelector('#problemas [data-hs-view]').getBoundingClientRect(); const h2 = document.querySelector('#problemas h2').getBoundingClientRect(); const row = document.querySelector('#problemas [data-hs-abas]'), ab = row.querySelector('[aria-pressed="true"]').getBoundingClientRect(), rb = row.getBoundingClientRect(); return { alinh: Math.round(r.left - h2.left), abaVisivel: ab.left >= rb.left - 1 && ab.right <= rb.right + 1, w: Math.round(r.width), h: Math.round(r.height), hoje: [Math.round(h.width), Math.round(h.height)], sol: [Math.round(s.width), Math.round(s.height)], cortado: r.bottom > v.bottom + 1, bad }; })()`);
  }
  out.zoom = await ev(`document.querySelector('#problemas [data-hs-inner]').style.zoom || '1'`);
  out.busca = await ev(`[...document.querySelectorAll('#problemas .c3-pb-q > span')].map(s => getComputedStyle(s).opacity + ':' + getComputedStyle(s).animationName)`);
  out.h3 = await ev(`[...document.querySelectorAll('#problemas h3')].filter(h => h.offsetParent).length`);
  out.foco = await ev(`(() => { const b = [...document.querySelectorAll('#problemas button')].filter(b => b.offsetParent); return b.length; })()`);
  return out;
};
