export default async (p, { width, sleep }) => {
  await sleep(300);
  return p.eval(`(() => [...document.querySelectorAll('main section h2')].map(h => { const cs = getComputedStyle(h); const lh = parseFloat(cs.lineHeight); return { sec: h.closest('section').id, fs: cs.fontSize, linhas: Math.round(h.getBoundingClientRect().height / lh), rot: !!(h.previousElementSibling && h.previousElementSibling.classList.contains('c3-rotulo-secao')), rv: h.previousElementSibling ? h.previousElementSibling.getAttribute('data-c3r') : null }; }))()`);
};
