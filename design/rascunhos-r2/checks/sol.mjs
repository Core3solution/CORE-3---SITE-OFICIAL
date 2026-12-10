// Soluções B: capturas de cada cartão, zoom, transbordos e imagens
export default async (p, { width, shot, sleep }) => {
  const ev = s => p.eval(s);
  const out = {};
  await ev(`(() => { const e = document.getElementById('solucoes'); scrollTo(0, e.getBoundingClientRect().top + scrollY - 64); })()`); await sleep(1600);
  for (let i = 0; i < 4; i++) {
    await ev(`(() => { const b = [...document.querySelectorAll('#solucoes [aria-label="Escolher solução"] button')][${i}]; b && b.click(); })()`); await sleep(1900);
    await shot('sol' + i);
    out['c' + i] = await ev(`(() => { const a = document.querySelectorAll('#solucoes [data-hs-slide] > article')[${i}]; const r = a.getBoundingClientRect(); const bad = [...a.querySelectorAll('*')].filter(e => { const x = e.getBoundingClientRect(); return x.width && (x.right > r.right + 1 || x.left < r.left - 1); }).slice(0, 4).map(e => e.tagName + '.' + (e.textContent || '').trim().slice(0, 24)); return { w: Math.round(r.width), h: Math.round(r.height), bad, scrollOver: a.scrollHeight > a.clientHeight + 1 }; })()`);
  }
  out.zoom = await ev(`document.querySelector('#solucoes [data-hs-inner]').style.zoom || '1'`);
  out.fundo = await ev(`document.getElementById('solucoes').dataset.fundo`);
  out.imgs = await ev(`[...document.querySelectorAll('#solucoes img[src*="demos/"]')].map(i => i.currentSrc.split('/').pop() + ':' + i.naturalWidth + ':' + i.loading)`);
  // troca de aba do cartão Sites
  await ev(`(() => { const b = [...document.querySelectorAll('#solucoes [aria-label="Escolher solução"] button')][0]; b && b.click(); })()`); await sleep(1500);
  await ev(`[...document.querySelectorAll('#solucoes [aria-label="Tipo de site"] button')][2].click()`); await sleep(1200);
  await shot('sol0-catalogo');
  out.trocaSite = await ev(`[...document.querySelectorAll('#sol-sites img')].map(i => i.currentSrc.split('/').pop() + ':' + i.complete + ':' + i.alt)`);
  return out;
};
