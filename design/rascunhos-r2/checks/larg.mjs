export default async (p, { width, sleep }) => {
  if (width < 1000) return null;
  return p.eval(`(() => { const r = {}; for (const id of ['faq','operacao']) { const h = document.querySelector('#' + id + ' h2'), box = h.parentElement, lh = parseFloat(getComputedStyle(h).lineHeight), mw = box.style.maxWidth; const res = []; for (let w = 300; w <= 1000; w += 20) { box.style.maxWidth = w + 'px'; box.style.flex = '0 0 ' + w + 'px'; res.push(w + ':' + Math.round(h.getBoundingClientRect().height / lh)); } box.style.maxWidth = mw; box.style.flex = ''; r[id] = res.join(' '); } return r; })()`);
};
