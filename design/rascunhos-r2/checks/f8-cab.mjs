// Fase 8: cabeçalho numa linha só (marca, links e botão) e sem estouro.
export default async (p, { sleep, shot }) => {
  await p.eval('window.scrollTo(0,0)'); await sleep(300);
  const r = await p.eval(`(() => { const h = document.querySelector('header > div'); const lh = e => Math.round(e.getBoundingClientRect().height / parseFloat(getComputedStyle(e).lineHeight === 'normal' ? 1.2 * parseFloat(getComputedStyle(e).fontSize) : getComputedStyle(e).lineHeight));
    const itens = [...h.querySelectorAll('a, button')].map(e => { const b = e.getBoundingClientRect(); return { t: (e.textContent.trim() || e.getAttribute('aria-label')).slice(0, 18), l: Math.round(b.left), r: Math.round(b.right), h: Math.round(b.height) }; });
    return { hH: Math.round(h.getBoundingClientRect().height), sw: h.scrollWidth - h.clientWidth, itens }; })()`);
  if (shot) await shot('cab');
  return r;
};
